const fetch = require('node-fetch');

async function waitForHealth(url, retries = 10, delay = 500) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return true;
    } catch {}
    await new Promise(r => setTimeout(r, delay));
  }
  return false;
}

async function run() {
  const healthUrl = 'http://127.0.0.1:3001/health';
  console.log('Waiting for /health...');
  const ok = await waitForHealth(healthUrl, 80, 250); // wait up to ~20s
  if (!ok) {
    console.error('Proxy health check failed (timeout). Start the proxy and try again.');
    process.exit(1);
  }
  console.log('/health OK, posting /api/ask...');
  try {
    const r = await fetch('http://127.0.0.1:3001/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'How to track sustainability?' })
    });
    console.log('/api/ask status:', r.status);
    console.log('/api/ask body:', await r.text());
  } catch (e) {
    console.error('/api/ask error:', e.message || e);
  }
}

run();
