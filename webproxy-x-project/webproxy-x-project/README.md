# WebProxy X

A starter Node.js site with a game directory and a small server-side web-search endpoint.

## Run locally
1. Install Node.js 18 or newer.
2. In this folder, run `npm install`.
3. Run `npm start`.
4. Open `http://localhost:3000`.

## Deploy on Render
- Create a **Web Service** from this GitHub repository.
- Runtime: Node
- Build command: `npm install`
- Start command: `npm start`

## Important limitations
This project provides web search results and a game directory. It is not an unrestricted public web proxy. It does not fetch arbitrary URLs on behalf of visitors or bypass school, workplace, paywall, or website security restrictions. Many sites block iframe embedding. Keep the backend limited and do not turn it into an open proxy.
