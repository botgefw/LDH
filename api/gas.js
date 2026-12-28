// api/gas.js (Vercel Serverless Function)
export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, message: 'Method not allowed' });
  }

  const targetUrl = process.env.GAS_WEB_APP_URL;
  if (!targetUrl) {
    return res.status(500).json({ ok: false, message: 'Missing GAS_WEB_APP_URL' });
  }

  try {
    const bodyText = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});
    const gasRes = await fetch(targetUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: bodyText
    });

    const text = await gasRes.text();
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.status(200).send(text);
  } catch (err) {
    return res.status(502).json({ ok: false, message: 'Proxy error: ' + err.message });
  }
}
