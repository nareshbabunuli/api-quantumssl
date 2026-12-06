const BACKEND = process.env.PQC_BACKEND || 'https://roads-cow-justin-pearl.trycloudflare.com';
module.exports = async (req, res) => {
  try {
    const domain = req.query.domain || '';
    const r = await fetch(BACKEND + '/verify?domain=' + encodeURIComponent(domain));
    const text = await r.text();
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(r.status).send(text);
  } catch (e) {
    res.status(502).json({ error: 'backend_unreachable', backend: BACKEND, message: String(e) });
  }
};
