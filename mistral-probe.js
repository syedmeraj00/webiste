const fetch = require('node-fetch');
require('dotenv').config();

(async function(){
  const key = process.env.MISTRAL_API_KEY;
  if (!key) { console.error('Missing MISTRAL_API_KEY in .env'); process.exit(1); }

  const base = process.env.MISTRAL_API_BASE || 'https://api.mistral.ai';
  try {
    const res = await fetch(`${base}/v1/models`, { method: 'GET', headers: { Authorization: `Bearer ${key}` }, timeout: 20000 });
    const text = await res.text();
    console.log('status', res.status);
    try {
      const json = JSON.parse(text);
      console.log('models:', JSON.stringify(json, null, 2));
    } catch (e) {
      console.log('raw body:', text);
    }
  } catch (e) {
    console.error('probe error:', e.message || e);
  }
})();