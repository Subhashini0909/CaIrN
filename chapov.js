/* Chapter overview: a one-screen map of the chapter you are reading (big idea, flow, key verses, people, places,
   connected chapters and hints for reading deeply). Built from data already in the app: CHAPINFO, CHAPWHY, BOOKINFO,
   events.json, xref.json and kjv.json. Opened from the "Chapter overview" button under "Explain this passage".
   It does not touch the book Overview (overview.js). */
(()=>{
if(window.CHAPOV)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PAL=['#F6CFC6','#BFD6EE','#EFD9A2','#D5C9EB','#BFE0C8','#F3C9DD'];
const gen=b=>b===65?'apoc':b===18||(b>=17&&b<=21)?'poem':(b>=22&&b<=38&&b!==31)?'prop':b>=39&&b<=42?'gosp':b===43?'narr':b>=44&&b<=64?'epis':(b===2||b===3||b===4)?'law':'narr';
const KIND={narr:'Story',law:'Law and worship',poem:'Poetry and wisdom',prop:'Prophecy',gosp:'Gospel',epis:'Letter',apoc:'Vision'};
const LOOK={
 narr:['Who is acting, and what do they want?','What does God say or do?','Where does the story turn?'],
 law:['The reason behind each instruction, not only the rule','Words like \u201cso that\u201d or \u201cbecause\u201d','How Christ fulfils or deepens it'],
 poem:['The feeling behind the words (joy, grief, trust, anger)','Pictures and comparisons','Lines that repeat or answer each other'],
 prop:['Who is addressed, and what wrong is named','The call to return and the promise of hope','Pictures that point forward to Jesus'],
 gosp:['What Jesus says and does, and how people react','Who he is shown to be here','What he asks of those who follow him'],
 epis:['The situation of the first readers','Words like \u201ctherefore\u201d, which turn belief into action','Commands, and the reasons given for them'],
 apoc:['Symbols the text explains','Scenes of worship','Christ\u2019s victory and the comfort for his people']};
let DATA=null,busy=null,last=null;
const get=u=>fetch(u).then(r=>r.json());
const load=()=>DATA?Promise.resolve(DATA):busy||(busy=Promise.all([get('events.json').catch(()=>null),get('xref.json').catch(()=>null),get('kjv.json').catch(()=>null)]).then(([e,x,k])=>(DATA={e,x,k})));
const first=(s,n)=>{s=String(s||'').replace(/\s+/g,' ').trim();const m=s.match(/^.+?[.!?](\s|$)/);let o=m?m[0].trim():s;return o.length>n?o.slice(0,n-1).replace(/\s+\S*$/,'')+'\u2026':o};
const clean=n=>String(n).replace(/\s*\([^)]*\)/g,'').trim();

function build(bk,ch){
 const {e:EV,x:XR,k:KJ}=DATA,nm=BIB[bk][0],tot=BIB[bk][1],kind=gen(bk),
  ci=((window.CHAPINFO||{})[bk]||[])[ch-1],why=window.CHAPWHY&&window.CHAPWHY[bk]&&window.CHAPWHY[bk][ch],bi=(window.BOOKINFO||[])[bk],
  vers=KJ&&KJ[bk]&&KJ[bk].chapters[ch-1]?KJ[bk].chapters[ch-1]:null,alt=(()=>{const x=window.STUDYX;if(!x||!x.vget||x.ST.ver==='KJV')return null;const a=x.vget(x.ST.ver,bk,ch,null);return Array.isArray(a)?a:null})(),nv=vers?vers.length:0;
 const vlabel=(a,b)=>a===b?'v. '+a:'vv. '+a+'\u2013'+b,_l=0;
 // 1) flow of the chapter: runs of verses that belong to the same event
 let runs=[],people=new Set(),places=new Set();
 if(EV&&EV.v&&EV.e&&nv){let cur=null;for(let v=1;v<=nv;v++){const h=EV.v[bk+'.'+ch+'.'+v],i=h?h[0]:-1;
   if(i>=0&&cur&&cur.i===i)cur.b=v;else{if(cur)runs.push(cur);cur=i>=0?{i,a:v,b:v}:null}}
  if(cur)runs.push(cur);
  runs.forEach(r=>{const o=EV.e[r.i];r.t=o.t;(o.who||[]).forEach(w=>people.add(w));(o.at||[]).forEach(w=>places.add(w))})}
 // 2) key verses: the ones with the most cross-references, with their text
 let kv=[];const cur=new Set();
 try{const d=window.BKG&&(window.BKG.BK[bk]||(window.BKG.mk&&window.BKG.mk(bk)));
  if(d&&d.vs)d.vs.forEach(x=>{const m=/^(.+?) (\d+):(\d+)/.exec(String(x[0]));if(m&&m[1]===nm&&+m[2]===ch&&+m[3]<=nv&&!cur.has(+m[3])){cur.add(+m[3]);kv.push([+m[3],99])}})}catch(_){}
 if(XR&&nv&&kv.length<3){const rest=[];for(let v=1;v<=nv;v++){if(cur.has(v))continue;const s=XR[bk+'.'+ch+'.'+v];if(s)rest.push([v,s.split(' ').length])}
  rest.sort((a,b)=>b[1]-a[1]).slice(0,3-kv.length).forEach(x=>kv.push(x))}
 kv=kv.slice(0,3).sort((a,b)=>a[0]-b[0]);
 // 3) connected chapters: where this chapter's cross-references point most often
 let cc=[];if(XR&&nv){const m=new Map();for(let v=1;v<=nv;v++){const s=XR[bk+'.'+ch+'.'+v];if(!s)continue;
   s.split(' ').forEach(r=>{const p=r.split('.');const b=+p[0],c=+p[1];if(b===bk&&c===ch)return;const k=b+'.'+c;m.set(k,(m.get(k)||0)+1)})}
  cc=[...m.entries()].sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k])=>k.split('.').map(Number))}
 const chars=ci&&ci[1]?ci[1].map(x=>[clean(x[0]),x[1]]):[];
 chars.forEach(c=>people.add(c[0]));
 const pl=[...people].slice(0,10),pp=[...places].slice(0,8);
 // 4) neighbours
 const nb=d=>{let b=bk,c=ch+d;if(c<1){if(b===0)return null;b--;c=BIB[b][1]}else if(c>BIB[b][1]){if(b===65)return null;b++;c=1}
  const i=((window.CHAPINFO||{})[b]||[])[c-1];return{b,c,t:i?first(i[0],150):(c===1?'The start of '+BIB[b][0]+'.':'')}};
 const pv=nb(-1),nx=nb(1);
 // 5) hints
 const hints=[];
 hints.push(['Before you read',[`${nm} ${ch} is part of a ${KIND[kind].toLowerCase()} book${bi&&bi[4]?` whose main theme is \u201c${esc(bi[4]).replace(/&#39;/g,'\u2019')}\u201d`:''}. Ask how this chapter serves that theme.`.replace(/&amp;/g,'&'),pv&&pv.t?`Last chapter: ${pv.t}`:'This is where the book begins. Read slowly and notice how it sets the scene.'].filter(Boolean)]);
 const watch=LOOK[kind].slice();if(pl.length)watch.unshift('Follow '+pl.slice(0,3).join(', ')+' through the chapter.');if(pp.length)watch.push('Find '+pp.slice(0,2).join(' and ')+' on the map (tap Map).');
 hints.push(['While you read',watch]);
 const ask=[];chars.slice(0,2).forEach(c=>ask.push(`${c[0]}: ${first(c[1],140)} What can I learn from this?`));
 if(why)ask.push('Why it matters: '+first(why,170));
 ask.push('What does this chapter show me about God, and what is one step I can take today?');
 hints.push(['Think deeper',ask]);
 const to=[];if(cc.length)to.push('Read this chapter beside '+cc.slice(0,2).map(([b,c])=>BIB[b][0]+' '+c).join(' and ')+' to see how Scripture connects.');
 to.push('Pick one verse, write one truth about God and pray it back.');
 hints.push(['Afterwards',to]);
 // render
 const bar=runs.length?`<div class="cvbar" role="list">${(()=>{let h='',pos=1;runs.forEach((r,i)=>{if(r.a>pos)h+=`<span class="gap" style="flex-grow:${r.a-pos}"></span>`;h+=`<a href="#" role="listitem" data-sx="ref:${bk}:${ch}" style="flex-grow:${r.b-r.a+1};background:${PAL[i%6]}" title="${esc(r.t)} (${vlabel(r.a,r.b)})"></a>`;pos=r.b+1});if(pos<=nv)h+=`<span class="gap" style="flex-grow:${nv-pos+1}"></span>`;return h})()}</div>
  <ul class="cvleg">${runs.map((r,i)=>`<li><i style="background:${PAL[i%6]}"></i><b>${esc(r.t)}</b><span>${vlabel(r.a,r.b)}</span></li>`).join('')}</ul>`:'';
 const kvh=kv.length&&vers?kv.map(([v])=>{const t=(alt&&alt[v-1])||vers[v-1]||'';return `<blockquote><b>${esc(nm)} ${ch}:${v}</b> ${esc(t.length>190?t.slice(0,189).replace(/\s+\S*$/,'')+'\u2026':t)}</blockquote>`}).join(''):'';
 let steps='';if(!runs.length&&ci){const ss=String(ci[0]).replace(/\s+/g,' ').match(/[^.!?]+(?:[.!?]+["\u201d')]*|$)/g)||[];const L=ss.map(x=>x.trim()).filter(x=>x.length>12);
  if(L.length>=2)steps='<ol class="cvsteps">'+L.map(x=>`<li>${esc(x)}</li>`).join('')+'</ol>'}
 const chip=(a,k)=>a.map(x=>`<span class="cvchip ${k}">${esc(x)}</span>`).join('');
 const sec=(t,b)=>b?`<section><h3>${t}</h3>${b}</section>`:'';
 return `<div class="cvp"><div class="cvh"><div><small>${bk<39?'Old Testament':'New Testament'} \u00B7 ${esc(KIND[kind])} \u00B7 Chapter ${ch} of ${tot}${nv?' \u00B7 '+nv+' verses':''}</small><h2>${esc(nm)} ${ch}</h2></div><button class="g s" data-cvx aria-label="Close chapter overview">\u2715</button></div>
 ${why?`<p class="cvidea"><b>The big idea</b>${esc(why)}</p>`:''}
 ${steps?'':ci?sec('In short',`<p>${esc(ci[0])}</p>`):''}
 ${sec('Flow of the chapter',bar)}
 ${sec('How it unfolds',steps)}
 ${sec('Key verses',kvh)}
 ${sec('People and places',(pl.length?`<div class="cvchips">${chip(pl,'p')}</div>`:'')+(pp.length?`<div class="cvchips">${chip(pp,'l')}</div>`:''))}
 ${sec('Where it sits',`<div class="cvnb">${pv?`<a href="#" data-sx="ref:${pv.b}:${pv.c}"><small>\u2039 Previous \u00B7 ${esc(BIB[pv.b][0])} ${pv.c}</small>${esc(pv.t)}</a>`:'<span></span>'}${nx?`<a href="#" data-sx="ref:${nx.b}:${nx.c}"><small>Next \u00B7 ${esc(BIB[nx.b][0])} ${nx.c} \u203A</small>${esc(nx.t)}</a>`:'<span></span>'}</div>`)}
 ${sec('Connected chapters',cc.length?`<div class="cvchips">${cc.map(([b,c])=>`<a class="cvchip c" href="#" data-sx="ref:${b}:${c}">${esc(BIB[b][0])} ${c}</a>`).join('')}</div>`:'')}
 <section class="cvhint"><h3>Hints for reading deeply</h3>${hints.map(([t,a],i)=>`<div class="cvhs h${i%4}"><h4>${i+1} \u00B7 ${t}</h4><ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</section>
 <div class="cvact"><button class="g s" data-cvgo="d:verses">Verse by verse</button><button class="g s" data-cvgo="d:mind">Mind map</button><button class="g s" data-sx="note">\uff0b Write a reflection</button></div></div>`}

const CSS=`.cvsheet{position:fixed;inset:0;z-index:80;background:#0f153399;display:flex;align-items:flex-end;justify-content:center;overflow:auto;-webkit-overflow-scrolling:touch}
.cvp{background:#FBF8F1;color:var(--ink,#14172b);width:min(720px,100%);max-height:92vh;overflow-y:auto;border-radius:22px 22px 0 0;padding:20px 20px 28px;box-shadow:0 -12px 50px #0f153366}
@media(min-width:861px){.cvsheet{align-items:center}.cvp{border-radius:22px;max-height:88vh}}
.cvh{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;margin-bottom:6px}.cvh small{font:600 11px Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--mute,#6b6f86)}.cvh h2{margin:4px 0 0;font:600 28px var(--serif,Georgia,serif)}
.cvp section{margin-top:16px}.cvp h3{margin:0 0 8px;font:700 11px Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8a6a24}.cvp p{margin:0;line-height:1.6;font-size:14.5px}
.cvidea{background:#fff;border:1px solid var(--line,#0000001a);border-left:4px solid var(--gold,#B8913F);border-radius:12px;padding:12px 14px;margin-top:10px}.cvidea b{display:block;font:700 10.5px Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8a6a24;margin-bottom:4px}
.cvbar{display:flex;height:34px;border-radius:10px;overflow:hidden;gap:2px;background:#0000000a}.cvbar a{display:block;min-width:6px}.cvbar .gap{background:repeating-linear-gradient(45deg,#0000000d 0 4px,transparent 4px 8px)}
.cvleg{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:6px}.cvleg li{display:flex;align-items:center;gap:8px;font-size:13.5px}.cvleg i{width:12px;height:12px;border-radius:4px;flex:none}.cvleg span{margin-left:auto;color:var(--mute,#6b6f86);font-size:12px;white-space:nowrap}
.cvp blockquote{margin:0 0 8px;padding:10px 12px;background:#fff;border-radius:12px;border:1px solid var(--line,#0000001a);font:italic 15px/1.55 var(--serif,Georgia,serif)}.cvp blockquote b{font:600 11px Inter,sans-serif;font-style:normal;color:#8a6a24;margin-right:6px}
.cvchips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}.cvchip{border-radius:99px;padding:5px 12px;font:500 12.5px Inter,sans-serif;background:#F1EBDA;color:#4a4020;text-decoration:none}.cvchip.l{background:#E4EEF8;color:#1f3a5c}.cvchip.c{background:#fff;border:1px solid var(--line,#0000001a);color:var(--ink,#14172b)}
.cvnb{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cvnb a{display:block;background:#fff;border:1px solid var(--line,#0000001a);border-radius:12px;padding:10px 12px;font-size:13px;line-height:1.45;color:var(--ink,#14172b);text-decoration:none}.cvnb a:nth-child(2){text-align:right}.cvnb small{display:block;font:600 11px Inter,sans-serif;color:#8a6a24;margin-bottom:3px}
.cvhs{border-radius:12px;padding:10px 12px;margin-bottom:8px;font-size:13.5px;line-height:1.5}.cvhs h4{margin:0 0 6px;font:700 11px Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#3a3a4f}.cvhs ul{margin:0;padding-left:18px}.cvhs li{margin:3px 0}
.cvhs.h0{background:#FCEBE7}.cvhs.h1{background:#E4EEF8}.cvhs.h2{background:#FBF1D7}.cvhs.h3{background:#EEE8F7}
.cvsteps{margin:0;padding-left:22px;display:grid;gap:7px;font-size:14.5px;line-height:1.55}.cvsteps li::marker{color:#8a6a24;font-weight:700}
.cvact{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.cvbtn{margin-top:10px}
@media(prefers-reduced-motion:no-preference){.cvp{animation:cvup .22s ease}@keyframes cvup{from{transform:translateY(24px);opacity:.4}}}`;
const close=()=>{const el=document.getElementById('cvsheet');if(!el)return;el.remove();document.body.style.overflow=last&&last.ov||'';last&&last.o&&last.o.isConnected&&last.o.focus&&last.o.focus();last=null};
function open(bk,ch,from){if(document.getElementById('cvsheet')||typeof BIB==='undefined'||!BIB[bk])return;
 if(!document.getElementById('cvcss')){const s=document.createElement('style');s.id='cvcss';s.textContent=CSS;document.head.appendChild(s)}
 const el=document.createElement('div');el.id='cvsheet';el.className='cvsheet';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Chapter overview: '+BIB[bk][0]+' '+ch);
 el.innerHTML='<div class="cvp"><p>Loading\u2026</p></div>';last={ov:document.body.style.overflow,o:from||document.activeElement};document.body.style.overflow='hidden';document.body.appendChild(el);
 load().then(()=>{if(!el.isConnected)return;el.innerHTML=build(bk,ch);const x=el.querySelector('[data-cvx]');x&&x.focus()}).catch(()=>{if(el.isConnected)el.innerHTML='<div class="cvp"><div class="cvh"><h2>Chapter overview</h2><button class="g s" data-cvx>\u2715</button></div><p>Could not load the chapter data. Please check your connection and try again.</p></div>'})}
const here=()=>{const X=window.STUDYX;return X&&X.ST?[X.ST.bk,X.ST.ch]:null};
document.addEventListener('click',e=>{const t=e.target,b=t.closest&&t.closest('[data-cov]');
 if(b){e.preventDefault();const h=here();const x=document.querySelector('.cgpanel.on [data-cg="close"]');if(x)x.click();if(h)open(h[0],h[1],document.querySelector('.cvbtn')||b);return}
 const sh=document.getElementById('cvsheet');if(!sh)return;
 if(t===sh||t.closest('[data-cvx]')){e.preventDefault();close();return}
 const g=t.closest('[data-cvgo]');if(g){e.preventDefault();const id=g.dataset.cvgo;close();const h=document.querySelector('[data-hub="'+id+'"]');if(h)h.click();else if(window.NAVDOCK)NAVDOCK.go(id);return}
 const s=t.closest('[data-sx]');if(s&&sh.contains(s)){e.preventDefault();close()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
window.CHAPOV={open,close};
})();