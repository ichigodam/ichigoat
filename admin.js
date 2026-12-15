// Admin-only: list chats and reply. Needs the ADMIN_KEY environment variable.
export async function onRequestPost({request,env}){
  let b;try{b=await request.json()}catch{return new Response('bad',{status:400})}
  if(!env.ADMIN_KEY||b.key!==env.ADMIN_KEY)return new Response('no',{status:401});
  if(b.action==='reply'){
    const k='chat:'+b.id,c=await env.CHATS.get(k,'json');
    if(!c)return new Response('none',{status:404});
    c.msgs.push({f:'i',t:String(b.text||'').slice(0,500),at:Date.now()});c.upd=Date.now();
    await env.CHATS.put(k,JSON.stringify(c));return Response.json({ok:1});
  }
  const {keys}=await env.CHATS.list({prefix:'chat:'});
  const chats=(await Promise.all(keys.map(async k=>({id:k.name.slice(5),...(await env.CHATS.get(k.name,'json'))})))).sort((a,b)=>b.upd-a.upd);
  return Response.json({chats});
}
