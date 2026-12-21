module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  let urls;
  try { urls = JSON.parse(String(req.query.urls || '')); } catch { return res.status(400).json({ error: 'Pass URLs as JSON.' }); }
  if (!Array.isArray(urls) || urls.length < 1 || urls.length > 20) return res.status(400).json({ error: 'Provide 1 to 20 links.' });
  for (const raw of urls) {
    let u; try { u = new URL(raw); } catch { return res.status(400).json({ error: 'Invalid link: ' + String(raw).slice(0,100) }); }
    if (!['datanodes.to','www.datanodes.to'].includes(u.hostname.toLowerCase())) return res.status(400).json({ error: 'Only DataNodes links are accepted.' });
  }
  try {
    const agent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36';
    const pageUrl = 'https://datanodes.to/check_files';
    const first = await fetch(pageUrl, { headers: { 'User-Agent': agent, 'Accept': 'text/html,application/xhtml+xml' }, signal: AbortSignal.timeout(12000) });
    const html = await first.text();
    const token = html.match(/name=["']token["'][^>]*value=["']([^"']+)/i)?.[1]
      || html.match(/value=["']([^"']+)["'][^>]*name=["']token["']/i)?.[1];
    if (!first.ok || !token) return res.status(200).json({ stage: 'get_form', status:first.status, finalUrl:first.url, title:html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || null, snippet:html.slice(0,1600) });
    const cookieLines = typeof first.headers.getSetCookie === 'function' ? first.headers.getSetCookie() : [first.headers.get('set-cookie') || ''];
    const cookie = cookieLines.map(v => v.split(';')[0]).filter(Boolean).join('; ');
    const form = new URLSearchParams({ op:'check_files', token, list:urls.join('\n'), process:'Check URLs' });
    const second = await fetch(pageUrl, {
      method:'POST',
      redirect:'follow',
      headers:{
        'User-Agent':agent,
        'Accept':'text/html,application/xhtml+xml',
        'Content-Type':'application/x-www-form-urlencoded',
        'Origin':'https://datanodes.to',
        'Referer':pageUrl,
        ...(cookie ? { Cookie:cookie } : {})
      },
      body:form.toString(),
      signal:AbortSignal.timeout(20000)
    });
    const resultHtml = await second.text();
    const title = resultHtml.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.replace(/<[^>]+>/g,' ').trim() || null;
    const textOnly = resultHtml.replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<style[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
    const terms = [];
    for (const term of ['file not found','could not be found','Size','GB','MB','KB','deleted','expired']) {
      const i = resultHtml.toLowerCase().indexOf(term.toLowerCase());
      if (i >= 0) terms.push(resultHtml.slice(Math.max(0,i-450),Math.min(resultHtml.length,i+900)).replace(/\s+/g,' '));
    }
    return res.status(200).json({
      getStatus:first.status, postStatus:second.status, finalUrl:second.url, title, cookieNames:cookieLines.filter(Boolean).map(x=>x.split('=')[0]),
      inputCount:urls.length, pageText:textOnly.slice(0,5000), snippets:terms.slice(0,10),
      resultRows:[...resultHtml.matchAll(/<tr[\s\S]*?<\/tr>/gi)].map(m=>m[0].replace(/\s+/g,' ').slice(0,1800)).slice(0,30)
    });
  } catch (error) {
    return res.status(200).json({ error:String(error && error.message || error) });
  }
};