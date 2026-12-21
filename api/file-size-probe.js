module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  const raw = typeof req.query.url === 'string' ? req.query.url : '';
  let input;
  try { input = new URL(raw); } catch { return res.status(400).json({ error: 'A valid URL is required.' }); }
  const allowed = ['www.mediafire.com','mediafire.com','datanodes.to','www.datanodes.to','filekeeper.net','www.filekeeper.net','1drv.ms','1drv.com','onedrive.live.com','gofile.io','www.gofile.io','buzzheavier.com','www.buzzheavier.com'];
  if (!allowed.includes(input.hostname.toLowerCase())) return res.status(400).json({ error: 'Host not allowed.' });
  const headers = { 'User-Agent': 'Mozilla/5.0 (compatible; GameZenoFileInfo/1.0)', 'Accept': 'text/html,application/json,application/xml,*/*' };
  const safeResult = { input: raw, host: input.hostname, status: null, finalUrl: null, contentType: null, contentLength: null, title: null, sizeCandidates: [], responseHead: '' };
  try {
    let target = raw;
    const host = input.hostname.toLowerCase();
    if (host === 'www.mediafire.com' || host === 'mediafire.com') {
      const m = input.pathname.match(/\/(?:file|download)\/([a-z0-9]+)/i);
      if (!m) return res.status(400).json({ error: 'Could not extract MediaFire quick key.' });
      target = 'https://www.mediafire.com/api/1.5/file/get_info.php?quick_key=' + encodeURIComponent(m[1]);
      headers.Accept = 'application/xml,text/xml,*/*';
    } else if (host.endsWith('datanodes.to')) {
      const id = input.pathname.split('/').filter(Boolean)[0];
      if (!id) return res.status(400).json({ error: 'Could not extract DataNodes file ID.' });
      target = 'https://datanodes.to/' + encodeURIComponent(id);
    } else if (host.endsWith('filekeeper.net')) {
      const id = input.pathname.split('/').filter(Boolean)[0];
      if (!id) return res.status(400).json({ error: 'Could not extract FileKeeper file ID.' });
      target = 'https://filekeeper.net/preview/' + encodeURIComponent(id);
    } else if (host === '1drv.ms') {
      const head = await fetch(raw, { method: 'HEAD', redirect: 'follow', headers, signal: AbortSignal.timeout(12000) });
      safeResult.status = head.status; safeResult.finalUrl = head.url; safeResult.contentType = head.headers.get('content-type');
      safeResult.contentLength = head.headers.get('content-length');
      return res.status(200).json(safeResult);
    } else if (host.endsWith('gofile.io')) {
      const m = input.pathname.match(/\/d\/([^/]+)/);
      if (m) target = 'https://gofile.io/d/' + encodeURIComponent(m[1]);
    } else if (host.endsWith('buzzheavier.com')) {
      const head = await fetch(raw, { method: 'HEAD', redirect: 'follow', headers, signal: AbortSignal.timeout(12000) });
      safeResult.status = head.status; safeResult.finalUrl = head.url; safeResult.contentType = head.headers.get('content-type');
      safeResult.contentLength = head.headers.get('content-length');
      return res.status(200).json(safeResult);
    }
    const response = await fetch(target, { method: 'GET', redirect: 'follow', headers, signal: AbortSignal.timeout(15000) });
    const text = await response.text();
    safeResult.status = response.status;
    safeResult.finalUrl = response.url;
    safeResult.contentType = response.headers.get('content-type');
    safeResult.contentLength = response.headers.get('content-length');
    const title = text.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    safeResult.title = title ? title[1].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,180) : null;
    const patterns = [
      /<size>\s*([^<]+)\s*<\/size>/ig,
      /["'](?:size|filesize|file_size|size_human|formatted_size|fileSize|fileSizeHuman|sizeFormatted)["']\s*:\s*["']?([^"',}\s<]+(?:\s*[KMGT]B)?)/ig,
      /(?:File size|File Size|Size|size)\s*[:<=>-]{1,8}\s*(\d+(?:\.\d+)?\s*(?:B|KB|MB|GB|TB))/ig,
      /data-(?:size|filesize)=["']([^"']+)/ig
    ];
    const found = [];
    for (const p of patterns) for (const m of text.matchAll(p)) found.push(m[1].trim());
    safeResult.sizeCandidates = [...new Set(found)].slice(0,20);
    const idx = text.search(/file.?size|filesize|sizeFormatted|size_human|<size>/i);
    safeResult.responseHead = (idx >= 0 ? text.slice(Math.max(0,idx-250),idx+650) : text.slice(0,900)).replace(/\s+/g,' ').slice(0,1000);
    return res.status(200).json(safeResult);
  } catch (error) {
    return res.status(200).json({ ...safeResult, error: String(error && error.message || error) });
  }
};