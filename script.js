const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

// hero title: letters fly in one by one
let seen=false;try{seen=sessionStorage.getItem('intro')}catch(e){}
const skip=seen||matchMedia('(prefers-reduced-motion:reduce)').matches,off=skip?0:2.3;
$('#title').innerHTML=[...$('#title').textContent].map((c,i)=>`<span class="ch" style="animation-delay:${off+.15+i*.09}s">${c}</span>`).join('');
if(!skip){const iv=document.createElement('div');iv.className='intro';iv.innerHTML='<div class="p top"></div><div class="p bot"></div><div class="c"><b>0</b><span>ichigoat.xyz</span></div>';document.body.prepend(iv);document.body.style.overflow='hidden';
 let n=0;const t=setInterval(()=>{n+=Math.ceil(Math.random()*7);if(n>=100){n=100;clearInterval(t);setTimeout(()=>{iv.classList.add('go');document.body.style.overflow='';setTimeout(()=>iv.remove(),1100)},300)}iv.querySelector('b').textContent=n},45);
 try{sessionStorage.setItem('intro',1)}catch(e){}}
$('#yr').textContent=new Date().getFullYear();

// themes (saved in the browser)
const themes={blue:'#3b82f6',green:'#22c55e',violet:'#a855f7',crimson:'#ef4444',white:'#e5e7eb'};
const tb=$('#themes');
Object.entries(themes).forEach(([n,c])=>{const b=document.createElement('button');b.style.background=c;b.title=n;b.ariaLabel=n+' theme';b.onclick=()=>setTheme(n);tb.append(b)});
function setTheme(n){root.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}$$('button',tb).forEach(b=>b.classList.toggle('on',b.title==n))}
let saved='blue';try{saved=localStorage.getItem('theme')||'blue'}catch(e){}setTheme(saved);

// live UTC clock
const tick=()=>$('#clock').textContent=new Date().toISOString().slice(11,16)+' UTC';tick();setInterval(tick,15000);

// game tabs
const games={
 val:{n:'Valorant',id:'HisJett#goats',d:'5v5 tactical shooter. Dash onto site, hit clean Vandal headshots and clutch up rounds.',s:['Aggressive duelist / entry','Vandal + Jett Bladestorm']},
 mc:{n:'Minecraft',id:'Alern',d:'PvP, crystal fights and survival builds with a diamond sword in hand.',s:['PvP & survival','Diamond sword combos']}};
function showGame(k){const g=games[k];$('#game').innerHTML=`<h3>${g.n}</h3><p>${g.d}</p><div class="id"><span>${k=='val'?'Riot ID':'Username'}</span><code>${g.id}</code><button class="btn" id="copy">Copy</button></div><dl><dt>Playstyle</dt><dd>${g.s[0]}</dd><dt>Favorite</dt><dd>${g.s[1]}</dd></dl>`;
 $$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.g==k));
 $('#copy').onclick=()=>{navigator.clipboard?.writeText(g.id);toast('Copied '+g.id)}}
$$('#tabs button').forEach(b=>b.onclick=()=>showGame(b.dataset.g));showGame('val');

// toast
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2600)}

// chat: sends the message directly to Discord via webhook
const HOOK='https://discord.com/api/webhooks/1581991367180165180/EaId2pkLgfbHEXH7KRc9jLlWzeODeURfP1dci5dLNbA0OjiW2b9tapWI2c3sqQB-wMO7';
const log=$('#log'),form=$('#form');let cu='',last=0;
try{cu=localStorage.getItem('cu')||''}catch(e){}
if(cu)form.user.value=cu;

function bubble(t,sender='You'){
 const d=document.createElement('div');
 d.className='b '+(sender==='You'?'v':'i');
 const s=document.createElement('small');
 s.textContent=sender;
 d.append(s,t);
 $('.empty',log)?.remove();
 log.append(d);
 log.scrollTop=log.scrollHeight;
}

form.onsubmit=async e=>{
 e.preventDefault();
 if(Date.now()-last<5000)return toast('Slow down a little!');
 const btn=form.querySelector('button'),msg=form.msg.value.trim(),user=form.user.value.trim();
 if(!user||!msg)return toast('Enter both a username and message.');
 btn.disabled=true;btn.textContent='Sending...';
 const payload={
  username:'ichigoat.xyz',
  allowed_mentions:{parse:[]},
  embeds:[{
   title:'New message from ichigoat.xyz',
   color:0x3b82f6,
   fields:[
    {name:'Username / IGN',value:user.slice(0,256),inline:true},
    {name:'Theme',value:root.dataset.theme||'blue',inline:true},
    {name:'Message',value:msg.slice(0,1024)}
   ],
   footer:{text:'ichigoat.xyz contact widget'},
   timestamp:new Date().toISOString()
  }]
 };
 try{
  const r=await fetch(HOOK,{
   method:'POST',
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify(payload)
  });
  if(!r.ok){
   let detail='';
   try{const errData=await r.json();detail=errData.message?` (${errData.message})`:''}catch(_){}
   throw new Error(`Discord returned ${r.status}${detail}`);
  }
  last=Date.now();
  try{localStorage.setItem('cu',user)}catch(_){}
  bubble(msg,'You');
  form.msg.value='';
  toast('Sent! Delivered straight to Discord.');
 }catch(err){
  console.error('Webhook send failed:',err);
  const m=err?.message||'';
  if(m.includes('404')||m.includes('Unknown Webhook')){
   toast('Webhook not found (404) — check your Discord webhook URL.');
  }else if(m.includes('429')){
   toast('Discord rate limit hit — try again in a few seconds.');
  }else if(m){
   toast('Failed: '+m);
  }else{
   toast('Network/CORS error — check internet or Discord webhook.');
  }
 }finally{
  btn.disabled=false;
  btn.textContent='Send message';
 }
};

// mouse effects: cursor glow, spotlight + tilt cards, magnet buttons
const glow=$('#glow');
addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});
if(!reduce){
 document.addEventListener('pointermove',e=>{
  const c=e.target.closest?.('.card');if(c){const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
   c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');
   if(c.classList.contains('tilt'))c.style.transform=`perspective(800px) rotateX(${(.5-y/r.height)*8}deg) rotateY(${(x/r.width-.5)*8}deg)`}
  const m=e.target.closest?.('.magnet');if(m){const r=m.getBoundingClientRect();m.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`}});
 document.addEventListener('pointerout',e=>{const t=e.target.closest?.('.tilt,.magnet');if(t)t.style.transform=''});
 // click sparks
 addEventListener('click',e=>{for(let i=0;i<10;i++){const s=document.createElement('i');s.className='spark';const a=Math.PI*2*i/10,d=30+Math.random()*30;
  s.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d}px`;document.body.append(s);setTimeout(()=>s.remove(),600)}});
}

// scroll reveal + count-up
$$('.card,h2,.stats>div').forEach(el=>el.classList.add('rv'));
const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;x.target.classList.add('in');io.unobserve(x.target);
 const b=$('b',x.target);if(b){const n=+b.dataset.n;let i=0;const t=setInterval(()=>{b.textContent=Math.min(++i,n);if(i>=n)clearInterval(t)},180)}}),{threshold:.2});
$$('.rv').forEach(el=>io.observe(el));
