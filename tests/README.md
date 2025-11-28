# Test & Diagnostic Scripts

This folder contains utility scripts for testing and debugging the Mistral proxy and API integration.

## Available Scripts

### Core Testing
- **test-proxy.js** — Tests the proxy health endpoint and `/api/ask` chat endpoint (RECOMMENDED)
- **mistral-probe.js** — Lists available Mistral models and their capabilities

### Deprecated (for reference only)
- **gemini-check.js** — Old Gemini API tester (no longer used)
- **service-check.js** — Old service account checker (no longer used)
- **sa-endpoint-check.js** — Old service account endpoint tester (no longer used)
- **endpoints-check.js** — Old multi-endpoint probe (no longer used)
- **fetch-test.js** — Generic fetch utility tester (no longer used)
- **test-server.js** — Generic server tester (no longer used)

## Usage

```bash
# Test proxy health and chat endpoint
node tests/test-proxy.js

# List available Mistral models
node tests/mistral-probe.js
```

## Requirements
- Node.js with packages: `express`, `dotenv`, `node-fetch`
- `.env` file with `MISTRAL_API_KEY` and `MISTRAL_API_BASE`
