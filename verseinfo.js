/* Per-verse "What is happening here" hover. Every verse gets its own card built from its own data:
   the event it belongs to (and where it sits in it), people and places named in the verse (with today's place names),
   key words from the chapter notes that appear in the verse, where the verse sits in the chapter's story, and its connected verses. */
(()=>{
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
let XR=null,xb=0;const cw=[],ci={};
const loadX=cb=>{if(XR)return;cw.push(cb);if(xb)return;xb=1;const done=j=>{XR=j||{};cw.splice(0).forEach(f=>f())};fetch('xref.json').then(r=>r.json()).then(done).catch(()=>done({}))};
const loadC=(b,cb)=>{if((window.CHAPINFO||{})[b]||ci[b]===2)return;if(Array.isArray(ci[b])){ci[b].push(cb);return}ci[b]=[cb];const s=document.createElement('script');s.src='ch-'+String(b).padStart(2,'0')+'.js';const fin=()=>{const f=ci[b];ci[b]=2;f.forEach(x=>x())};s.onload=fin;s.onerror=fin;document.head.appendChild(s)};
const cut=(s,n)=>{s=String(s||'');return s.length>n?s.slice(0,n-1).trim()+'\u2026':s};
const html=(b,c,v,alt)=>{
 const bk=BIB[b][0],text=(NM.cfg.text&&NM.cfg.text(b,c,v))||'',nv=(NM.cfg.vc&&NM.cfg.vc(b,c))||v;
 let h=`<div class="nmp-h"><b>What is happening here</b> <span class="mute">${esc(bk)} ${c}:${v}</span></div>`;
 const evs=NM.evFor?NM.evFor(b,c,v):[];
 evs.forEach(e=>{let pos='';const r=e.r;if(r&&r[0][0]===b&&r[1][0]===b&&r[0][1]===c&&r[1][1]===c&&r[1][2]>r[0][2])pos=` \u00B7 verse ${v-r[0][2]+1} of ${r[1][2]-r[0][2]+1}`;
  h+=`<div class="nmp-b">${e.c?'\uD83D\uDCD6':'\uD83D\uDCCC'} <b>${esc(e.t)}</b>${e.y?` <span class="mute">(${esc(e.c?e.y:'about '+e.y)}${pos})</span>`:pos?`<span class="mute">(${pos.slice(3)})</span>`:''}</div>`});
 if(text&&NM.ready&&NM.ready()){const seen=new Set(),rows=[];
  [...NM.mark(b,c,v,text).matchAll(/data-nm="([^"]+)"/g)].forEach(m=>String(m[1]).split(/[,\s]+/).forEach(x=>{const e=NM.names(+x);if(e&&!seen.has(e.n)){seen.add(e.n);rows.push(e)}}));
  if(rows.length)h+=`<div class="nmp-b"><b>In this verse</b><br>${rows.slice(0,4).map(e=>{const mo=e.t==='l'&&window.modernName?modernName(e.n):'',br=e.br||e.bf||e.d||'';return `${esc(e.n)}${mo?` \u2192 ${esc(mo)}`:''}${br?` <span class="mute">${esc(cut(br,60))}</span>`:''}`}).join('<br>')}${rows.length>4?`<br><span class="mute">+${rows.length-4} more</span>`:''}</div>`}
 const ci0=((window.CHAPINFO||{})[b]||[])[c-1];
 if(ci0){const low=(alt||text).toLowerCase(),tm=(ci0[1]||[]).filter(t=>{const k=String(t[0]).toLowerCase().replace(/\(.*?\)/g,'').trim();return k.length>2&&low.includes(k.split(/[ ,\/]/)[0])}).slice(0,2);
  if(tm.length)h+=`<div class="nmp-b"><b>Key words</b><br>${tm.map(t=>`${esc(t[0])}: <span class="mute">${esc(cut(t[1],90))}</span>`).join('<br>')}</div>`;
  const ss=String(ci0[0]).split(/(?<=[.!?])\s+/).filter(Boolean);
  if(ss.length){const i=Math.min(ss.length-1,Math.floor((v-1)/Math.max(1,nv)*ss.length));h+=`<div class="nmp-b"><b>In the chapter</b> <span class="mute">(part ${i+1} of ${ss.length})</span><br>${esc(cut(ss[i],150))}</div>`}}
 const xs=XR&&XR[b+'.'+c+'.'+v];
 if(xs){const L=xs.split(' '),f=L.slice(0,3).map(t=>{const p=t.split('.'),r=String(p[2]).split('-');return `${BIB[+p[0]][0]} ${p[1]}:${r[0]}${r[1]?'\u2013'+r[1]:''}`});h+=`<div class="nmp-b"><b>Connected</b> <span class="mute">${esc(f.join(', '))}${L.length>3?` +${L.length-3} more`:''}</span></div>`}
 return h};
window.VINFO={html,need:(b,cb)=>{loadX(cb);loadC(b,cb)}};
})();