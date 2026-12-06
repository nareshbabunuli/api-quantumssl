# api-quantumssl — Vercel serverless proxy for the PQC backend
Static address: https://api-quantumssl.vercel.app
Backend (temporary, update PQC_BACKEND env var when the tunnel rotates):
https://roads-cow-justin-pearl.trycloudflare.com
Endpoints: GET /health, GET /verify?domain=..., POST /generate
This proxy does NO crypto itself — OpenSSL 3.5.10 on the VM does that.
Deploy: import this folder as a Vercel project named api-quantumssl, no framework, no build command.
