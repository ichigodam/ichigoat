// Receives a visitor message, saves it, and forwards it to your Discord webhook.
export async function onRequestPost({request,env}){
  let b;try{b=await request.json()}catch{return new Response('bad',{status:400})}
  const user=String(b.user||'').trim().slice(0,32),text=String(b.msg||'').trim().slice(0,500);
  if(!user||!text)return new Response('bad',{status:400});
  const id=/^[a-z0-9]{8,24}$/.test(b.id||'')?b.id:crypto.randomUUID().replace(/-/g,'').slice(0,12);
  const c=(await env.CHATS.get('chat:'+id,'json'))||{user,msgs:[]};
  if(c.msgs.length>=60)return new Response('limit',{status:429});
  c.user=user;c.upd=Date.now();c.msgs.push({f:'v',t:text,at:Date.now()});
  await env.CHATS.put('chat:'+id,JSON.stringify(c));
  await fetch(env.DISCORD_WEBHOOK,{method:'POST',headers:{'content-type':'application/json'},
    body:JSON.stringify({username:'ichigoat.xyz chat',allowed_mentions:{parse:[]},content:`**${user}** (chat \`${id}\`): ${text}`.slice(0,1900)})});
  return Response.json({id});
}
