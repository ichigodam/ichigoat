ICHIGOAT.XYZ - setup (chat + Discord + admin inbox)

The chat needs a small backend, so host on CLOUDFLARE PAGES (free):
1. Put this whole folder in a GitHub repo (or use Pages "Direct upload" with the folder).
2. Cloudflare dashboard > Workers & Pages > Create > Pages > connect the repo. No build command, output folder: /
3. Storage > KV > create a namespace (e.g. chats). In your Pages project > Settings > Bindings, add a KV binding named CHATS.
4. Settings > Variables and Secrets, add two SECRETS:
   DISCORD_WEBHOOK = your Discord webhook URL
   ADMIN_KEY       = your private admin key
5. Redeploy. Your inbox is at ichigoat.xyz/admin.html

IMPORTANT: never paste the webhook or admin key into index.html / script.js - anyone can read those files.
Opening index.html by double-clicking only previews the design; chat needs the deployed version.
