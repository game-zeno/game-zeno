module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  const raw = typeof req.query.url === 'string' ? req.query.url : '';
  let input;
  try { input = new URL(raw); } catch { return res.status(400).json({ error: 'A valid URL is required.' }); }
  const allowed = ['www.mediafire.com','mediafire.com','datanodes.to','www.datanodes.to','filekeeper.net','www.filekeeper.net','1drv.ms','1drv.com','onedrive.live.com','gofile.io','www.gofile.io','buzzheavier.com','www.buzzheavier.com'];
  if (!allowed.includes(input.hostname.toLowerCase())) return res.status(400).json({ error: 'Host not allowed.' });
  const headers = { 'User-Agent': 'Mozilla/5.0 (compatible; GameZenoFileInfo/1.0)', 'Accept': 'text/html,application/json,application/xml,*/*' };
  const result = { input: raw, host: input.hostname, status: null, finalUrl: null, contentType: null, contentLength: null, title: null, sizeCandidates: [], responseHead: '' };
  async function head(url) {
    return fetch(url, { method: 'HEAD', redirect: 'follow', headers, signal: AbortSignal.timeout(10000) });
  }
  async function get(url) {
    return fetch(url, { method: 'GET', redirect: 'follow', headers, signal: AbortSignal.timeout(12000) });
  }
  try {
    const host = input.hostname.toLowerCase();
    let target = raw;
    if (host === 'www.mediafire.com' || host === 'mediafire.com') {
      const m = input.pathname.match(/\/(?:file|download)\/([a-z0-9]+)/i);
      if (!m) return res.status(400).json({ error: 'Could not extract MediaFire quick key.' });
      target = 'https://www.mediafire.com/api/1.5/file/get_info.php?quick_key=' + encodeURIComponent(m[1]);
      headers.Accept = 'application/xml,text/xml,*/*';
    } else if (host.endsWith('datanodes.to') || host.endsWith('filekeeper.net')) {
      if (/\.js(?:\?|$)/i.test(input.pathname)) {
        target = raw;
      } else {
        const h = await head(raw);
        result.status = h.status; result.finalUrl = h.url; result.contentType = h.headers.get('content-type');
        result.contentLength = h.headers.get('content-length');
        if (h.ok && result.contentLength && !/text\/html/i.test(result.contentType || '')) {
          result.sizeCandidates = [result.contentLength + ' bytes'];
          return res.status(200).json(result);
        }
        target = raw;
      }
      if (host.endsWith('filekeeper.net')) {
        const id = input.pathname.split('/').filter(Boolean)[0];
        if (id) target = 'https://filekeeper.net/preview/' + encodeURIComponent(id);
      }
    } else if (host === '1drv.ms' || host === '1drv.com' || host === 'onedrive.live.com') {
      const shareId = 'u!' + Buffer.from(raw).toString('base64url');
      const metadata = await get('https://api.onedrive.com/v1.0/shares/' + shareId + '/driveItem');
      const json = await metadata.json().catch(() => ({}));
      result.status = metadata.status; result.finalUrl = metadata.url; result.contentType = metadata.headers.get('content-type');
      if (metadata.ok && Number.isFinite(Number(json.size))) {
        result.contentLength = String(json.size);
        result.sizeCandidates = [String(json.size) + ' bytes'];
        result.title = json.name || null;
      } else {
        const h = await head(raw);
        result.status = h.status; result.finalUrl = h.url; result.contentType = h.headers.get('content-type');
        result.contentLength = h.headers.get('content-length');
      }
      return res.status(200).json({ ...result, metadataResponse: json.error || null });
    } else if (host.endsWith('gofile.io')) {
      const m = input.pathname.match(/\/d\/([^/]+)/);
      if (m) target = 'https://gofile.io/d/' + encodeURIComponent(m[1]);
    } else if (host.endsWith('buzzheavier.com')) {
      const h = await head(raw);
      result.status = h.status; result.finalUrl = h.url; result.contentType = h.headers.get('content-type');
      result.contentLength = h.headers.get('content-length');
      return res.status(200).json(result);
    }
    const response = await get(target);
    const body = await response.text();
    result.status = response.status; result.finalUrl = response.url;
    result.contentType = response.headers.get('content-type');
    result.contentLength = response.headers.get('content-length');
    const title = body.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    result.title = title ? title[1].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,180) : null;
    const patterns = [
      /<size>\s*([^<]+)\s*<\/size>/ig,
      /["'](?:size|filesize|file_size|size_human|formatted_size|fileSize|fileSizeHuman|sizeFormatted|size_bytes)["']\s*:\s*["']?([^"',}\s<]+(?:\s*[KMGT]B)?)/ig,
      /(?:File size|File Size|Size|size)\s*[:<=>-]{1,8}\s*(\d+(?:\.\d+)?\s*(?:B|KB|MB|GB|TB))/ig,
      /data-(?:size|filesize)=["']([^"']+)/ig
    ];
    const found = [];
    for (const p of patterns) for (const m of body.matchAll(p)) found.push(m[1].trim());
    result.sizeCandidates = [...new Set(found)].slice(0,20);
    result.scriptSources = [...body.matchAll(/<script[^>]+src=["']([^"']+)/ig)].map(m => m[1]).slice(0,30);
    result.forms = [...body.matchAll(/<form[^>]*>/ig)].map(m => m[0]).slice(0,10);
    result.apiCandidates = [...body.matchAll(/.{0,120}(?:fetch\(|axios|XMLHttpRequest|\/api\/|check_files).{0,260}/ig)].map(m => m[0].replace(/\\s+/g,' ')).slice(0,20);
    const contexts = [];
    for (const term of ['file_size','filesize','sizeFormatted','size_human','File size','Size:','size_bytes','<size>','check_files','checkFiles','api/','axios.post']) {
      const i = body.toLowerCase().indexOf(term.toLowerCase());
      if (i >= 0) contexts.push(body.slice(Math.max(0,i-180),Math.min(body.length,i+500)).replace(/\s+/g,' '));
    }
    result.responseHead = (contexts.join(' | ') || body.slice(0,700)).slice(0,2000);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(200).json({ ...result, error: String(error && error.message || error) });
  }
};