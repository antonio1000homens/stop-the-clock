# Stop the Clock

A dependency-free fairground reaction game. Press Space or tap to start and stop one clock at a time. The winning windows are ±60°, ±30° and ±15° around noon. All three hits win the round.

## Speed setting

The player can adjust the speed between 100 and 720 degrees per second, in 10-degree increments. The default is 350°/s. The chosen speed is saved in browser local storage and cannot be changed during an active round. Reset speed restores the default. Future shared leaderboards should distinguish speed settings (or use a fixed ranked speed).

## Local development

Serve public/ using any static web server, e.g. `python3 -m http.server 8000 --directory public`. Run `node --test` (Node 22+ recommended).

## CI and deployment

GitHub Actions runs tests and syntax checks on pushes and pull requests with read-only permissions and no deployment secrets.

Deploy using Cloudflare Workers Builds native GitHub integration. In the Cloudflare dashboard select Workers & Pages → Create → Import a repository, authorize only this repository, and use Worker name **stop-the-clock**, production branch **master**, root directory repository root, build command `node --test && node --check public/app.mjs`, deploy command `npx wrangler deploy`. Disable non-production branch builds/previews for this public repository unless explicitly needed. Keep credentials in Cloudflare, never in source code. Enable the workers.dev URL if necessary. The Wrangler assets directory is public/; no source tests or configuration are served.

Production deployment happens after the Cloudflare build command passes. GitHub CI is an additional independent check. Consider requiring CI on master via branch protection.

## Future leaderboard

Add a Worker API and D1 binding; validate scores server-side, rate-limit submissions, and use nicknames. The existing game is purely local and has no accounts or database.
