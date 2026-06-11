# Vercel API Fix

This package fixes the Vercel serverless module error:

`Cannot find module '/var/task/src/app.ts' imported from /var/task/api/index.js`

Fix applied:
- `api/index.js` imports compiled backend output: `../dist-server/src/app.js`
- Backend TypeScript is compiled using `tsconfig.server.json`
- `package.json` build script runs: `tsc -p tsconfig.server.json && vite build`
- `api/index.ts` is not used.

After deploying, check:

`https://YOUR-DOMAIN.vercel.app/api/health`

It should return JSON, not a blank page or Vercel application error.
