const { GoogleAuth } = require('google-auth-library');
const fetch = require('node-fetch');
require('dotenv').config();

(async function(){
  const keyPath = process.env.GEMINI_SA_PATH || './sa.json';
  console.log('Using SA JSON at', keyPath);
  try {
    const auth = new GoogleAuth({ keyFilename: keyPath, scopes: ['https://www.googleapis.com/auth/cloud-platform'] });
    const client = await auth.getClient();
    const tokRes = await client.getAccessToken();
    const token = tokRes && tokRes.token;
    console.log('Access token length:', token ? token.length : 'no-token');

    const endpoints = [
      'https://generativelanguage.googleapis.com/v1beta2/models/text-bison-001:generate',
      'https://generativelanguage.googleapis.com/v1/models/text-bison-001:generate',
      'https://generativelanguage.googleapis.com/v1/models/text-bison:generate',
      'https://generativelanguage.googleapis.com/v1/models/text-bison-1:generate',
      'https://generativelanguage.googleapis.com/v1/models/chat-bison-001:generate'
    ];

    for (const ep of endpoints) {
      process.stdout.write('Calling ' + ep + ' ... ');
      try {
        const r = await fetch(ep, { method: 'POST', headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: { text: 'hello' }, maxOutputTokens: 10 }) });
        const text = await r.text();
        console.log('status', r.status, 'bodyLen', text ? text.length : 0, 'bodySnippet:', text ? text.slice(0,200) : '');
      } catch (e) {
        console.log('error', e.message || e);
      }
    }
  } catch (e) {
    console.error('token fetch error:', e && e.stack ? e.stack : e);
  }
})();
