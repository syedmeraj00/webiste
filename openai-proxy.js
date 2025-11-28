require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');

const app = express();
const PORT = 3001;

// Middleware
app.use(express.json());
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

// Configuration
const MISTRAL_API_KEY = process.env.MISTRAL_API_KEY;
const MISTRAL_API_BASE = process.env.MISTRAL_API_BASE || 'https://api.mistral.ai';
const MISTRAL_MODEL = process.env.MISTRAL_MODEL || 'mistral-medium-2505';

if (!MISTRAL_API_KEY) {
    console.error('[ERROR] MISTRAL_API_KEY not set in .env');
    process.exit(1);
}

console.log('[INIT] API configured');
console.log(`[INIT] Model: ${MISTRAL_MODEL}`);

// Health endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok', model: MISTRAL_MODEL });
});

// Chat endpoint
app.post('/api/ask', async (req, res) => {
    try {
        const { message } = req.body;
        if (!message) return res.status(400).json({ error: 'message required' });

        const response = await fetch(`${MISTRAL_API_BASE}/v1/chat/completions`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${MISTRAL_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: MISTRAL_MODEL,
                messages: [{ role: 'user', content: message }],
                max_tokens: 1024,
                temperature: 0.7
            })
        });

        if (!response.ok) {
            return res.status(502).json({ error: `API error: ${response.status}` });
        }

        const data = await response.json();
        const answer = data.choices?.[0]?.message?.content || 'No response';
        res.json({ answer });
    } catch (err) {
        res.status(502).json({ error: err.message });
    }
});

// Start server
const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`[START] Proxy listening on port ${PORT}`);
    console.log(`[INFO] POST http://localhost:${PORT}/api/ask`);
    console.log(`[INFO] GET http://localhost:${PORT}/health`);
});

server.on('error', (err) => {
    console.error('[ERROR] Server failed to start:', err.message);
    process.exit(1);
});

// Keep process alive
process.on('SIGINT', () => {
    console.log('\n[SHUTDOWN] Received SIGINT');
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('[SHUTDOWN] Received SIGTERM');
    process.exit(0);
});

