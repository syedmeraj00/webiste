const fetch = require('node-fetch');
require('dotenv').config();

(async function(){
  const key = process.env.GEMINI_API_KEY;
  const url = process.env.GEMINI_API_URL || 'https://generativelanguage.googleapis.com/v1beta2/models/text-bison-001:generate';
  const full = (process.env.GEMINI_USE_API_KEY === 'true' || process.env.GEMINI_USE_API_KEY === 'True') && key ? `${url}?key=${key}` : url;
  console.log('Calling:', full.replace(/(key=)[^&]+/, '$1****'));
  try {
    const resp = await fetch(full, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: { text: 'test' }, maxOutputTokens: 10 }) });
    console.log('status', resp.status);
    const text = await resp.text();
    console.log('body', text.slice(0,200));
  } catch (e) {
    console.error('error', e && e.stack ? e.stack : e);
  }
})();
