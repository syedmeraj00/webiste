const fetch = require('node-fetch');
require('dotenv').config();

(async function(){
  const key = process.env.MISTRAL_API_KEY;
  if (!key) { console.error('Missing MISTRAL_API_KEY in .env'); process.exit(1); }

  const base = process.env.MISTRAL_API_BASE || 'https://api.mistral.ai';
  const url = `${base}/v1/models`;
  console.log('Probing URL:', url);
  try {
    const res = await fetch(url, { method: 'GET', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, timeout: 20000 });
    console.log('HTTP status:', res.status);
    const text = await res.text().catch(()=>'<no-body>');
    try {
      const json = JSON.parse(text);
      console.log('models:', JSON.stringify(json, null, 2));
    } catch (e) {
      console.log('raw body:', text);
    }
  } catch (e) {
    console.error('probe error:', e && e.message ? e.message : e);
  }
})();
