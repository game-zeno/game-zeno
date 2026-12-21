module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  const offset = Math.max(0, Number.parseInt(req.query.offset || '0', 10) || 0);
  const limit = Math.min(25, Math.max(1, Number.parseInt(req.query.limit || '25', 10) || 25));
  const supabaseUrl = 'https://yaqlpisehmpspwklbnmf.supabase.co';
  const publishableKey = 'sb_publishable_TSR7-SKfQ87KXJq1vrLJgw_wLyO-GQG';
  try {
    const q = new URL(supabaseUrl + '/rest/v1/games');
    q.searchParams.set('select','base_title,redirect_url');
    q.searchParams.set('redirect_url','ilike.*mediafire.com*');
    q.searchParams.set('order','base_title.asc');
    q.searchParams.set('limit',String(limit));
    q.searchParams.set('offset',String(offset));
    const listResponse = await fetch(q, {
      headers: { apikey: publishableKey, Authorization: 'Bearer ' + publishableKey },
      signal: AbortSignal.timeout(10000)
    });
    if (!listResponse.ok) throw new Error('Supabase catalogue read failed: HTTP ' + listResponse.status);
    const games = await listResponse.json();
    const results = await Promise.all(games.map(async game => {
      const m = String(game.redirect_url || '').match(/mediafire\.com\/(?:file|download)\/([a-z0-9]+)/i);
      if (!m) return { base_title: game.base_title, status: 'unrecognized_link', file_size_bytes: null };
      try {
        const u = 'https://www.mediafire.com/api/1.5/file/get_info.php?quick_key=' + encodeURIComponent(m[1]);
        const response = await fetch(u, {
          headers: { 'User-Agent': 'Mozilla/5.0 (compatible; GameZenoFileInfo/1.0)', Accept: 'application/xml,text/xml,*/*' },
          signal: AbortSignal.timeout(9000)
        });
        const xml = await response.text();
        const value = xml.match(/<size>\s*(\d+)\s*<\/size>/i)?.[1] || null;
        const filename = xml.match(/<filename>([\s\S]*?)<\/filename>/i)?.[1]?.replace(/&amp;/g,'&') || null;
        const ready = xml.match(/<ready>([^<]+)<\/ready>/i)?.[1] || null;
        const apiResult = xml.match(/<result>([^<]+)<\/result>/i)?.[1] || null;
        if (!response.ok || apiResult !== 'Success' || ready !== 'yes' || !value) {
          return { base_title: game.base_title, status: ready === 'no' ? 'not_ready' : 'unavailable', file_size_bytes: null };
        }
        const bytes = Number(value);
        return { base_title: game.base_title, status: 'ok', file_size_bytes: Number.isSafeInteger(bytes) ? bytes : null, filename };
      } catch (error) {
        return { base_title: game.base_title, status: 'error', file_size_bytes: null, detail: String(error && error.message || error).slice(0,120) };
      }
    }));
    return res.status(200).json({ offset, limit, totalReturned: games.length, results });
  } catch (error) {
    return res.status(500).json({ error: String(error && error.message || error) });
  }
};