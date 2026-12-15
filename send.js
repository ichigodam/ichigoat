// Receives a visitor message and forwards it to your Discord webhook.
// Needs ONE secret on Cloudflare Pages: DISCORD_WEBHOOK
export async function onRequestPost({ request, env }) {
  const json = (o, status = 200) => Response.json(o, { status });

  if (!env.DISCORD_WEBHOOK) return json({ error: 'DISCORD_WEBHOOK secret is not set' }, 500);

  let b;
  try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }

  const user = String(b.user || '').trim().slice(0, 32);
  const text = String(b.msg || '').trim().slice(0, 500);
  if (!user || !text) return json({ error: 'missing fields' }, 400);

  const res = await fetch(env.DISCORD_WEBHOOK, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      username: 'ichigoat.xyz chat',
      allowed_mentions: { parse: [] },          // visitors can't ping @everyone
      content: `**${user}**: ${text}`.slice(0, 1900),
    }),
  });

  if (!res.ok) return json({ error: 'discord rejected it', status: res.status }, 502);
  return json({ ok: 1 });
}

// Handy for testing: opening /api/send in a browser should say "alive"
export async function onRequestGet() { return new Response('send function alive'); }
