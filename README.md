ICHIGOAT.XYZ - setup (chat -> Discord)

The chat needs a tiny backend, so host on CLOUDFLARE PAGES (free). GitHub Pages cannot run it.
1. Push this folder to your GitHub repo (functions/ must be at the repo root).
2. Cloudflare dashboard > Workers & Pages > Create > Pages > connect the repo. No build command, output folder: /
3. Pages project > Settings > Variables and Secrets > add a SECRET:
   DISCORD_WEBHOOK = your Discord webhook URL
4. Redeploy. Test: open ichigoat.xyz/api/send in a browser, it should say "send function alive".

IMPORTANT: never paste the webhook into index.html / script.js - anyone can read those files.
Opening index.html by double-clicking only previews the design; chat needs the deployed version.
