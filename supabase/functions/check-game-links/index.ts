import { withSupabase } from "npm:@supabase/server@1";

const ADMIN = "gamezeno888@gmail.com";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};
const reply = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: CORS });

function parsePublicUrl(raw: string): URL | null {
  try {
    const u = new URL(raw);
    const h = u.hostname.toLowerCase();
    if (!["http:", "https:"].includes(u.protocol) || u.username || u.password) return null;
    if (
      h === "localhost" || h.endsWith(".localhost") || h.endsWith(".local") ||
      h === "127.0.0.1" || h === "0.0.0.0" || h === "169.254.169.254" ||
      h.startsWith("10.") || h.startsWith("192.168.") ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(h) || h.startsWith("[")
    ) return null;
    const ip = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    if (ip) {
      const a = Number(ip[1]), b = Number(ip[2]);
      if (ip[1] > 255 || ip[2] > 255 || ip[3] > 255 || ip[4] > 255) return null;
      if (a === 0 || a === 10 || a === 127 || a === 169 && b === 254 ||
          a === 172 && b >= 16 && b <= 31 || a === 192 && b === 168 ||
          a === 100 && b >= 64 && b <= 127) return null;
    }
    return u;
  } catch {
    return null;
  }
}

async function readBody(response: Response, limit = 120000): Promise<string> {
  if (!response.body) return "";
  const reader = response.body.getReader();
  const parts: Uint8Array[] = [];
  let total = 0;
  try {
    while (total < limit) {
      const chunk = await reader.read();
      if (chunk.done) break;
      const part = chunk.value.subarray(0, Math.max(0, limit - total));
      parts.push(part);
      total += part.length;
      if (total >= limit) break;
    }
  } finally {
    try { await reader.cancel(); } catch { /* response body already closed */ }
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    bytes.set(part, offset);
    offset += part.length;
  }
  return new TextDecoder().decode(bytes);
}

type Cookie = { name: string; value: string; domain: string; path: string; secure: boolean };

function storeCookies(response: Response, requestUrl: URL, jar: Cookie[]) {
  const headers = response.headers as Headers & { getSetCookie?: () => string[] };
  let lines: string[] = [];
  if (typeof headers.getSetCookie === "function") {
    lines = headers.getSetCookie();
  } else {
    const combined = response.headers.get("set-cookie") || "";
    lines = combined ? combined.split(/,(?=\s*[^;,=\s]+=)/) : [];
  }
  for (const line of lines) {
    const pieces = line.split(";").map((x) => x.trim());
    const first = pieces.shift() || "";
    const equals = first.indexOf("=");
    if (equals < 1) continue;
    const name = first.slice(0, equals).trim();
    const value = first.slice(equals + 1).trim();
    let domain = requestUrl.hostname.toLowerCase();
    let path = requestUrl.pathname.slice(0, requestUrl.pathname.lastIndexOf("/") + 1) || "/";
    let secure = false;
    let remove = false;
    for (const piece of pieces) {
      const [rawKey, ...rawValue] = piece.split("=");
      const key = rawKey.toLowerCase();
      const val = rawValue.join("=");
      if (key === "domain" && val) domain = val.replace(/^\./, "").toLowerCase();
      if (key === "path" && val.startsWith("/")) path = val;
      if (key === "secure") secure = true;
      if (key === "max-age" && Number(val) <= 0) remove = true;
    }
    if (!(requestUrl.hostname === domain || requestUrl.hostname.endsWith("." + domain))) continue;
    const index = jar.findIndex((c) => c.name === name && c.domain === domain && c.path === path);
    if (index >= 0) jar.splice(index, 1);
    if (!remove) jar.push({ name, value, domain, path, secure });
  }
}

function cookieHeader(url: URL, jar: Cookie[]): string {
  return jar
    .filter((c) =>
      (url.hostname === c.domain || url.hostname.endsWith("." + c.domain)) &&
      (url.pathname.startsWith(c.path) || c.path.endsWith("/") && url.pathname === c.path.slice(0, -1)) &&
      (!c.secure || url.protocol === "https:")
    )
    .map((c) => c.name + "=" + c.value)
    .join("; ");
}

async function getFinalPage(start: URL) {
  const jar: Cookie[] = [];
  let current = start;
  const maxRedirects = 8;
  const headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/json,text/plain,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Cache-Control": "no-cache",
  };
  for (let hop = 0; hop <= maxRedirects; hop++) {
    const allowed = parsePublicUrl(current.toString());
    if (!allowed) throw new Error("Redirect target is not a permitted public HTTP/HTTPS URL.");
    const cookie = cookieHeader(allowed, jar);
    const response = await fetch(allowed.toString(), {
      method: "GET",
      redirect: "manual",
      headers: cookie ? { ...headers, Cookie: cookie } : headers,
      signal: AbortSignal.timeout(15000),
    });
    storeCookies(response, allowed, jar);
    const location = response.headers.get("location");
    if ([301, 302, 303, 307, 308].includes(response.status) && location) {
      try { await response.body?.cancel(); } catch { /* redirect body is not needed */ }
      current = new URL(location, allowed);
      continue;
    }
    const contentType = (response.headers.get("content-type") || "").toLowerCase();
    const contentDisposition = response.headers.get("content-disposition") || "";
    const textual = /text\/|json|xml|javascript|xhtml/i.test(contentType);
    const body = textual ? await readBody(response) : "";
    if (!textual) {
      try { await response.body?.cancel(); } catch { /* binary content is not needed */ }
    }
    return {
      response,
      finalUrl: allowed.toString(),
      body,
      contentType,
      contentDisposition,
      redirects: hop,
    };
  }
  throw new Error("Destination exceeded the redirect limit.");
}

function cleanText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function normalize(value: string): string {
  return value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, " ").trim();
}

function classifyPage(
  game: { base_title: string; redirect_url: string },
  page: {
    response: Response;
    finalUrl: string;
    body: string;
    contentType: string;
    contentDisposition: string;
    redirects: number;
  },
) {
  const code = page.response.status;
  const raw = page.body;
  const visible = cleanText(raw);
  const searchable = normalize(visible + " " + raw);
  const start = new URL(game.redirect_url);
  const host = start.hostname.toLowerCase();
  const isDatanodes = host === "datanodes.to" || host.endsWith(".datanodes.to");
  const hasAttachment = /attachment/i.test(page.contentDisposition);
  const isBinary = !!page.contentType && !/text\/|json|xml|javascript|xhtml/i.test(page.contentType);

  const bodyEvidence = visible + " " + raw.slice(0, 80000);
  const missing = /(file|download|link|requested item|requested file).{0,80}(not found|does not exist|is not available|is unavailable|has been removed|was removed|has been deleted|is deleted|has expired|expired)/i.test(bodyEvidence) ||
    /(no such file|file not found|file has been deleted|file was removed|file is no longer available|download link expired|link has expired|content not found|requested file could not be found)/i.test(bodyEvidence);
  if (missing) {
    return { status: "not_found", detail: "The final page content explicitly says the file or link is missing, removed or expired." };
  }

  if ([401, 403, 429].includes(code) ||
      /(captcha|verify you are human|checking your browser|cloudflare|security challenge|automated requests? (are|is) blocked|enable javascript to continue)/i.test(visible + " " + raw.slice(0, 20000))) {
    return { status: "blocked", detail: "The host returned an anti-bot, CAPTCHA or access-block page; file availability could not be verified." };
  }

  if (isDatanodes) {
    const requestedId = decodeURIComponent(start.pathname.split("/").filter(Boolean)[0] || "");
    const title = normalize(game.base_title);
    const fileSlug = normalize(decodeURIComponent(start.pathname.split("/").filter(Boolean).at(-1) || ""));
    const nameMentioned = (!!title && searchable.includes(title)) ||
      (!!fileSlug && fileSlug.length > 5 && searchable.includes(fileSlug)) ||
      (!!requestedId && searchable.includes(normalize(requestedId)));
    const hasFileMetadata = /(file\s*(name|size|id|details)|filename|file_name|file_size|file_id|data-file-id|download[_-]?(button|file|url)|fileinfo|\.rar\b|\.zip\b|\.7z\b)/i.test(raw);
    const hasDownloadAction = /(download now|start download|download file|download button|href=["'][^"']*download)/i.test(raw + " " + visible);
    if ((hasAttachment || isBinary) && code >= 200 && code < 400) {
      return { status: "working", detail: "Datanodes returned a file response rather than an error page." };
    }
    if (nameMentioned && (hasFileMetadata || hasDownloadAction) && (code < 500 || code === 404)) {
      return { status: "working", detail: "The final Datanodes page contains this game's file identity and a file/download entry." };
    }
    if (code >= 500) {
      return { status: "server_error", detail: "Datanodes returned HTTP " + code + "; the page did not provide reliable file-availability evidence." };
    }
    return {
      status: "blocked",
      detail: "Datanodes redirected to " + new URL(page.finalUrl).pathname +
        " (HTTP " + code + "), but the returned page did not contain enough file-specific content to confirm this link. Needs manual review.",
    };
  }

  if (code === 404 || code === 410) {
    return { status: "not_found", detail: "Destination returned HTTP " + code + " and did not provide evidence that the requested file is available." };
  }
  if (code >= 500) return { status: "server_error", detail: "Destination returned HTTP " + code + "." };
  if (code >= 200 && code < 400) {
    return { status: "working", detail: "Destination returned a successful page response; final response content was inspected." };
  }
  return { status: "error", detail: "Unexpected HTTP response " + code + "." };
}

async function check(g: {
  base_title: string;
  redirect_url: string;
  link_status_override?: string | null;
  link_status_note?: string;
}) {
  const url = g.redirect_url;
  if (g.link_status_override) {
    return {
      base_title: g.base_title, status: g.link_status_override, checked_url: url,
      final_url: url, http_status: null,
      detail: g.link_status_note || "Manually set by admin; automated checks are skipped.",
      checked_at: new Date().toISOString(),
    };
  }
  const parsed = parsePublicUrl(url);
  if (!parsed) {
    return {
      base_title: g.base_title, status: "error", checked_url: url || "",
      final_url: null, http_status: null,
      detail: "No permitted public HTTP/HTTPS destination is configured.",
      checked_at: new Date().toISOString(),
    };
  }
  try {
    const page = await getFinalPage(parsed);
    const result = classifyPage(g, page);
    return {
      base_title: g.base_title, status: result.status, checked_url: url,
      final_url: page.finalUrl, http_status: page.response.status,
      detail: result.detail, checked_at: new Date().toISOString(),
    };
  } catch (e) {
    const timeout = e instanceof DOMException && e.name === "TimeoutError";
    return {
      base_title: g.base_title, status: timeout ? "timeout" : "error",
      checked_url: url, final_url: null, http_status: null,
      detail: timeout ? "Timed out while following redirects or reading the final page." :
        "Request failed: " + String(e).slice(0, 180),
      checked_at: new Date().toISOString(),
    };
  }
}

async function scan(games: Array<{ base_title: string; redirect_url: string; link_status_override?: string | null; link_status_note?: string }>) {
  const out: any[] = new Array(games.length);
  let cursor = 0;
  await Promise.all(Array.from({ length: Math.min(8, games.length) }, async () => {
    while (true) {
      const i = cursor++;
      if (i >= games.length) break;
      out[i] = await check(games[i]);
    }
  }));
  return out;
}

const handler = withSupabase({ auth: "user" }, async (req: Request, ctx: any) => {
  if ((ctx.userClaims?.email || "").toLowerCase() !== ADMIN) return reply({ error: "Not authorised." }, 403);
  if (req.method !== "POST") return reply({ error: "POST required." }, 405);
  const body = await req.json().catch(() => ({}));
  const offset = Math.max(0, Math.floor(Number(body.offset) || 0));
  const limit = Math.max(1, Math.min(40, Math.floor(Number(body.limit) || 40)));
  const { data: games, error, count } = await ctx.supabaseAdmin
    .from("games")
    .select("base_title,redirect_url,link_status_override,link_status_note", { count: "exact" })
    .order("base_title")
    .range(offset, offset + limit - 1);
  if (error) return reply({ error: error.message }, 500);
  const results = await scan(games || []);
  const { error: saveError } = await ctx.supabaseAdmin.from("link_checks").insert(results);
  if (saveError) return reply({ error: saveError.message }, 500);
  return reply({ offset, processed: results.length, total: count || 0, results });
});

export default {
  fetch: async (req: Request) => {
    if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
    try { return await handler(req); }
    catch (e) { return reply({ error: String(e).slice(0, 250) }, 500); }
  },
};
