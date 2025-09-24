const fetch = require('node-fetch');
require('dotenv').config();

(async function(){
  const key = process.env.MISTRAL_API_KEY || process.argv[2];
  if (!key) {
    console.error('Missing MISTRAL_API_KEY in .env or as first argument.');
    process.exit(1);
  }

  const base = process.env.MISTRAL_API_BASE || 'https://api.mistral.ai';
  const endpoints = [
    `${base}/v1/models/mistral-7b-instruct:predict`,
    `${base}/v1/models/mistral-7b-instruct/generate`,
    `${base}/v1/models/mistral-7b:generate`,
    `${base}/v1/models/mistral-7b/completions`,
    `${base}/v1/models/mistral-large/completions`
  ];

  const headers = {
    'Authorization': `Bearer ${key}`,
    'Content-Type': 'application/json'
  };

  for (const url of endpoints) {
    try {
      console.log('Calling', url);
      const body = JSON.stringify({ input: 'Health check: hello', max_new_tokens: 16 });
      const res = await fetch(url, { method: 'POST', headers, body, timeout: 15000 });
      const text = await res.text();
      console.log(' status', res.status, ' bodyLen', text ? text.length : 0, ' bodySnippet:', (text || '').slice(0, 200));
    } catch (err) {
      console.log(' error calling', url, err && err.message ? err.message : err);
    }
  }
})();
