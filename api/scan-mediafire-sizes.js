module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  const encoded = typeof req.query.rows === 'string' ? req.query.rows : '';
  let games;
  try { games = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')); }
  catch { return res.status(400).json({ error: 'Pass rows as base64url-encoded JSON.' }); }
  if (!Array.isArray(games) || games.length > 25) return res.status(400).json({ error: 'Provide between 1 and 25 games per batch.' });
  const results = await Promise.all(games.map(async game => {
    const title = String(game?.base_title || '').slice(0,120);
    let url;
    try { url = new URL(String(game?.redirect_url || '')); } catch { return { base_title:title, status:'invalid_url', file_size_bytes:null }; }
    if (!['www.mediafire.com','mediafire.com'].includes(url.hostname.toLowerCase())) return { base_title:title, status:'unsupported_host', file_size_bytes:null };
    const m = url.pathname.match(/\/(?:file|download)\/([a-z0-9]+)/i);
    if (!m) return { base_title:title, status:'unrecognized_link', file_size_bytes:null };
    try {
      const endpoint = 'https://www.mediafire.com/api/1.5/file/get_info.php?quick_key=' + encodeURIComponent(m[1]);
      const response = await fetch(endpoint, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; GameZenoFileInfo/1.0)', Accept: 'application/xml,text/xml,*/*' },
        signal: AbortSignal.timeout(9000)
      });
      const xml = await response.text();
      const value = xml.match(/<size>\s*(\d+)\s*<\/size>/i)?.[1] || null;
      const filename = xml.match(/<filename>([\s\S]*?)<\/filename>/i)?.[1]?.replace(/&amp;/g,'&') || null;
      const ready = xml.match(/<ready>([^<]+)<\/ready>/i)?.[1] || null;
      const apiResult = xml.match(/<result>([^<]+)<\/result>/i)?.[1] || null;
      if (!response.ok || apiResult !== 'Success' || ready !== 'yes' || !value) {
        return { base_title:title, status:ready === 'no' ? 'not_ready' : 'unavailable', file_size_bytes:null, filename };
      }
      const bytes = Number(value);
      return { base_title:title, status:'ok', file_size_bytes:Number.isSafeInteger(bytes) ? bytes : null, filename };
    } catch (error) {
      return { base_title:title, status:'error', file_size_bytes:null, detail:String(error && error.message || error).slice(0,120) };
    }
  }));
  return res.status(200).json({ totalReturned:games.length, results });
};