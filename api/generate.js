const BACKEND = process.env.PQC_BACKEND || 'https://roads-cow-justin-pearl.trycloudflare.com';
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  try {
    const r = await fetch(BACKEND + '/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(req.body || {}) });
    const text = await r.text();
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(r.status).send(text);
  } catch (e) {
    res.status(502).json({ error: 'backend_unreachable', backend: BACKEND, message: String(e) });
  }
};
