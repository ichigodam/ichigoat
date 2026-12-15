// Lets a visitor fetch their own conversation (including your replies).
export async function onRequestGet({request,env}){
  const id=new URL(request.url).searchParams.get('id')||'';
  if(!/^[a-z0-9]{8,24}$/.test(id))return Response.json({msgs:[]});
  const c=await env.CHATS.get('chat:'+id,'json');
  return Response.json({msgs:c?c.msgs:[]});
}
