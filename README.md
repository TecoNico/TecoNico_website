# TecoNico website

React and Vite. Every page is written to its own HTML file at build time (`scripts/prerender.mjs`).

- `npm install`, then `npm run dev` to work on it
- `npm run build` checks types and writes the site to `dist/`
- Text lives in `src/content.ts`; contact details and page titles in `src/site.ts`
- `DEPLOY_HOST=<ssh host> scripts/publish.sh` builds, commits the result to the `live` branch and pushes it straight to the server, which serves `/var/www/teconico/site`

The TecoHome site that was here before is in the git history (commit d7e9d5b).
