import express from 'express';
import fetch from 'node-fetch';
const app = express();
app.use(express.json());

app.get('/api/hello', (req, res) => res.json({ ok: true, msg: 'Hello from Bootcamp API!' }));

// Example: proxy to public API (TheCatAPI)
app.get('/api/cat', async (req, res) => {
  try {
    const r = await fetch('https://api.thecatapi.com/v1/images/search');
    const j = await r.json();
    res.json({ ok: true, data: j[0] });
  } catch (e) {
    res.status(502).json({ ok: false, error: String(e) });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, ()=>console.log('API running on', port));
