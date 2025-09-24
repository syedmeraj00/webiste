const fetch = require('node-fetch');
require('dotenv').config();
const key = process.env.GEMINI_API_KEY;
const tryEndpoints = [
  'https://generativelanguage.googleapis.com/v1/models/text-bison-001:generate',
  'https://generativelanguage.googleapis.com/v1beta2/models/text-bison-001:generate',
  'https://generativelanguage.googleapis.com/v1/models/text-bison:generate',
  'https://generativelanguage.googleapis.com/v1/models/text-bison-1:generate'
];
(async ()=>{
  for (const ep of tryEndpoints) {
    const url = (process.env.GEMINI_USE_API_KEY === 'true' && key) ? `${ep}?key=${key}` : ep;
    process.stdout.write('Calling ' + url.replace(/(key=)[^&]+/, '$1****') + ' ... ');
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: { text: 'hello' }, maxOutputTokens: 10 }) });
      const text = await r.text();
      console.log('status', r.status, 'body:', text ? text.slice(0,200) : '<empty>');
    } catch (e) {
      console.log('error', e.message || e);
    }
  }
})();
