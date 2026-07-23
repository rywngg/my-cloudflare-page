# my-cloudflare-page

A simple static site ready to deploy on [Cloudflare Pages](https://developers.cloudflare.com/pages/).

## Structure

```
index.html    # entry page
styles.css    # styling
main.js       # a little interactivity
```

## Deploy to Cloudflare Pages

### Option A — Git integration (recommended)
1. Go to the Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select this repository (`my-cloudflare-page`).
3. Build settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/`
4. Click **Save and Deploy**. Every push to `main` redeploys automatically.

### Option B — Wrangler CLI
```bash
npm install
npm run deploy
```

## Local preview
```bash
npm run dev
# or just open index.html in a browser
```
