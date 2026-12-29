# AETHER OS — Liquid Glass Website (2027 Edition)

## Local Setup
1. Install Node.js (v18+ recommended).
2. Open a terminal inside the `aether-os` folder.
3. Run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL shown in your terminal.

## Production Build
Run:
```bash
npm run build
```
This generates the production-ready static site inside the `dist/` folder.

## Free Hosting on Cloudflare Pages
1. Push this folder to a GitHub repository.
2. Log in to Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git.
3. Select your repository and use these settings:
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Click Deploy. You get free HTTPS on a `*.pages.dev` subdomain.

## Free Hosting on Vercel
1. Push this folder to a GitHub repository.
2. Log in to Vercel -> Add New -> Project -> Import your repository.
3. Vercel automatically detects Vite (`npm run build`, output `dist`).
4. Click Deploy. You get free HTTPS on a `*.vercel.app` subdomain.

Note: Free hosting includes a platform subdomain. A custom `.com` domain must be purchased separately if you want one.
