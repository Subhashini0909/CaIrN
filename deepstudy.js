/* Deep Study: verse-by-verse Bible study in one place.
   Uses the app's own data: kjv.json (text), xref.json (verse mapping), events.json (what happened, who, where, when),
   CHAPINFO / CHAPWHY / BOOKINFO (chapter and book background), and the Atlas (map) from atlas.js. */
(()=>{
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
let KJ=null,EV=null,XR=null,busy=0,TI=null;
let ST={};try{ST=JSON.parse(localStorage.getItem('cairn-deep'))||{}}catch(e){}
ST=Object.assign({b:0,c:1,v:1,open:{},xall:0},ST);
const save=()=>{try{localStorage.setItem('cairn-deep',JSON.stringify(ST))}catch(e){}};
const notes=()=>{try{return JSON.parse(localStorage.getItem('cairn-deepnotes'))||{}}catch(e){return {}}};
const redraw=()=>{if(typeof tab!=='undefined'&&tab==='deep')render()};
const get=u=>fetch(u).then(r=>r.json());
const load=()=>{if(busy)return;busy=1;
 Promise.all([get('kjv.json'),get('events.json').catch(()=>null),get('xref.json').catch(()=>null)])
 .then(([k,e,x])=>{KJ=k;EV=e;XR=x;if(e){TI=new Map();e.e.forEach((o,i)=>{if(!TI.has(o.t))TI.set(o.t,i)})}redraw()})
 .catch(()=>{KJ=false;redraw()})};
const cl={};
const chap=b=>{const d=(window.CHAPINFO||{})[b];if(d||cl[b]===2)return d;if(!cl[b]){cl[b]=1;const s=document.createElement('script');s.src='ch-'+String(b).padStart(2,'0')+'.js';s.onload=()=>{cl[b]=(window.CHAPINFO||{})[b]?3:2;redraw()};s.onerror=()=>{cl[b]=2;redraw()};document.head.appendChild(s)}return null};
const vt=(b,c,v)=>{const ch=KJ[b]&&KJ[b].chapters[c-1];return ch&&ch[v-1]||''};
const nm=(b,c,v,v2)=>`${BIB[b][0]} ${c}:${v}${v2&&v2!==v?'\u2013'+v2:''}`;
const tok=t=>{const p=t.split('.'),b=+p[0],c=+p[1],r=String(p[2]).split('-'),v=+r[0],v2=r[1]?+r[1]:0;return{b,c,v,v2,k:t}};
const tx=o=>{let s=[];for(let i=o.v;i<=(o.v2||o.v)&&i<o.v+3;i++)s.push(vt(o.b,o.c,i));return s.join(' ')};
const sec=(k,title,body,def)=>{const o=ST.open[k];return `<details class="dp-s" data-dk="${k}"${(o===undefined?def:o)?' open':''}><summary>${title}</summary><div class="dp-b">${body}</div></details>`};
const chips=(a,k)=>a&&a.length?a.map(x=>`<span class="dp-chip">${k?'\uD83D\uDCCD ':''}${esc(x)}</span>`).join(''):'';

function verseSec(b,c,v,ev,k){
 let h='';
 if(ev){h+=`<p class="dp-big">${esc(ev.t)}</p><p class="dp-m">${[ev.y,ev.d].filter(Boolean).map(esc).join(' \u2022 ')}</p>`;
  if(ev.who&&ev.who.length)h+=`<p><b>Who</b></p><div>${chips(ev.who)}</div>`;
  if(ev.at&&ev.at.length)h+=`<p><b>Where</b></p><div>${chips(ev.at,1)}</div>`;
  h+=`<p class="dp-m">Passage: ${esc(nm(ev.r[0][0],ev.r[0][1],ev.r[0][2],0))} to ${esc(nm(ev.r[1][0],ev.r[1][1],ev.r[1][2],0))}</p>`}
 else h+=`<p>No single event is recorded for this verse. It is likely teaching, poetry, law, prayer or a reflection inside a bigger story. Read the chapter summary below to see where it fits.</p>`;
 return h}

function timelineSec(ev,k){
 if(!ev)return '<p class="dp-m">No timeline entry for this verse.</p>';
 const item=(t,cur)=>{const i=TI&&TI.get(t),o=i!=null&&EV.e[i];return `<li class="${cur?'on':''}">${i!=null&&!cur?`<button class="dp-l" data-atle="${i}">${esc(t)}</button>`:esc(t)}${o&&o.y?`<em>${esc(o.y)}</em>`:''}</li>`};
 const pre=(ev.pre||[]).slice(-3),nx=(ev.nx||[]).slice(0,3);
 return `<ul class="dp-tl">${pre.map(t=>item(t)).join('')}<li class="on">${esc(ev.t)}<em>${esc(ev.y||'')}${ev.d?' \u2022 '+esc(ev.d):''}</em></li>${nx.map(t=>item(t)).join('')}</ul><p class="dp-m">Tap an earlier or later event to see it on the map.</p>`}

views.deep=()=>{
 load();
 if(KJ===false)return `<div class="card"><p>The Bible text could not be loaded. Check your connection and reopen this tab.</p></div>`;
 if(!KJ)return `<div class="card"><p class="dp-m">Loading the Bible and study data\u2026</p></div>`;
 ST.b=Math.min(Math.max(0,ST.b|0),BIB.length-1);const nc=BIB[ST.b][1];ST.c=Math.min(Math.max(1,ST.c|0),nc);
 const nv=(KJ[ST.b].chapters[ST.c-1]||[]).length||1;ST.v=Math.min(Math.max(1,ST.v|0),nv);
 const{b,c,v}=ST,ci=chap(b),cc=ci&&ci[c-1],bi=(window.BOOKINFO||[])[b],why=cc&&typeof cc[2]==='string'&&cc[2]?cc[2]:(((window.CHAPWHY||{})[b]||{})[c]||'');
 const ek=EV&&EV.v[b+'.'+c+'.'+v],k=ek?ek[0]:null,ev=k!=null?EV.e[k]:null;
 const opts=(n,sel,f)=>Array.from({length:n},(_,i)=>`<option value="${i+1}"${i+1===sel?' selected':''}>${f?f(i+1):i+1}</option>`).join('');
 const L=XR&&XR[b+'.'+c+'.'+v]?XR[b+'.'+c+'.'+v].split(' ').map(tok):[];
 const shown=ST.xall?L:L.slice(0,6);
 const refs=L.length?shown.map(o=>`<button class="dp-x" data-dp="go:${o.k}"><b>${esc(nm(o.b,o.c,o.v,o.v2))}</b><span>${esc(tx(o))}</span></button>`).join('')+(L.length>6?`<button class="dp-more" data-dp="xall">${ST.xall?'Show fewer':'Show all '+L.length+' connected verses'}</button>`:''):'<p class="dp-m">No connected verses are recorded for this verse.</p>';
 const ctxv=[v-1,v,v+1].filter(i=>i>=1&&i<=nv).map(i=>`<p class="${i===v?'dp-cur':'dp-dim'}"><sup>${i}</sup> ${esc(vt(b,c,i))}</p>`).join('');
 const chapBody=cc?`<p>${esc(cc[0])}</p>${(cc[1]||[]).map(t=>`<p><b>${esc(t[0])}.</b> ${esc(t[1])}</p>`).join('')}`:(cl[b]===2?'<p class="dp-m">No chapter notes for this chapter yet.</p>':'<p class="dp-m">Loading chapter notes\u2026</p>');
 const whyBody=(why?`<p>${esc(why)}</p>`:'')+(bi&&bi[4]?`<p><b>The book\u2019s big idea:</b> ${esc(bi[4])}</p>`:'')||'<p class="dp-m">No background recorded.</p>';
 const bk=bi?`<p><b>Author:</b> ${esc(bi[0])}</p><p><b>Written:</b> ${esc(bi[1])}</p><p><b>Type:</b> ${esc(bi[2])}</p><p><b>Setting and audience:</b> ${esc(bi[3])}</p><p><b>Key verse:</b> ${esc(bi[5])}</p><p>${esc(bi[6])}</p>`:'<p class="dp-m">No book notes.</p>';
 const nt=notes()[b+'.'+c+'.'+v]||'';
 return `<div class="card dp-pick"><div class="dp-row"><select data-dp="b" aria-label="Book">${BIB.map((x,i)=>`<option value="${i}"${i===b?' selected':''}>${esc(x[0])}</option>`).join('')}</select><select data-dp="c" aria-label="Chapter">${opts(nc,c,x=>'Ch '+x)}</select><select data-dp="v" aria-label="Verse">${opts(nv,v,x=>'v '+x)}</select></div>
 <div class="dp-row"><button class="g" data-dp="prev">\u2039 Previous verse</button><button class="g" data-dp="next">Next verse \u203A</button></div></div>
 <div class="card dp-v"><div class="dp-ref">${esc(nm(b,c,v))}</div>${ctxv}<div class="dp-row"><button class="g s" data-dp="read">Open in Bible reader</button></div></div>
 <div class="card dp-sections">${sec('what','What is happening',verseSec(b,c,v,ev,k),1)}
 ${sec('chap','The chapter in plain words',chapBody,1)}
 ${sec('why','Why it is mentioned',whyBody,1)}
 ${sec('map','Map',`${k!=null&&ev&&ev.at&&ev.at.length?`<button class="g" data-atle="${k}">\uD83D\uDDFA Show this event on the map</button>`:''}<button class="g" data-dp="cmap">\uD83D\uDDFA Map of every place in this chapter</button><p class="dp-m">Places are shown on a real map when online and on a drawn map offline.</p>`,1)}
 ${sec('xref','Verse mapping: connected verses',refs,1)}
 ${sec('tl','Timeline',timelineSec(ev,k),1)}
 ${sec('book','About the book of '+esc(BIB[b][0]),bk,0)}
 ${sec('note','My notes for this verse',`<textarea id="dpnote" data-dp="note" rows="4" placeholder="What stood out? What will you do about it?">${esc(nt)}</textarea>`,1)}</div>`};

document.addEventListener('change',e=>{const t=e.target.closest&&e.target.closest('select[data-dp]');if(!t)return;const a=t.dataset.dp,n=+t.value;
 if(a==='b'){ST.b=n;ST.c=1;ST.v=1}else if(a==='c'){ST.c=n;ST.v=1}else ST.v=n;ST.xall=0;save();render()});
document.addEventListener('input',e=>{const t=e.target;if(!t||t.id!=='dpnote')return;const n=notes();n[ST.b+'.'+ST.c+'.'+ST.v]=t.value;if(!t.value)delete n[ST.b+'.'+ST.c+'.'+ST.v];try{localStorage.setItem('cairn-deepnotes',JSON.stringify(n))}catch(x){}});
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.dataset&&d.dataset.dk){ST.open[d.dataset.dk]=d.open;save()}},true);
const step=d=>{let{b,c,v}=ST;const nv=KJ[b].chapters[c-1].length;v+=d;
 if(v<1){c--;if(c<1){b=Math.max(0,b-1);c=BIB[b][1]}v=KJ[b].chapters[c-1].length}
 else if(v>nv){c++;if(c>BIB[b][1]){if(b>=BIB.length-1)return;b++;c=1}v=1}
 ST.b=b;ST.c=c;ST.v=v;ST.xall=0;save();render();scrollTo&&scrollTo({top:0})};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('button[data-dp]');if(!t||!KJ)return;const a=t.dataset.dp;
 if(a==='prev')step(-1);else if(a==='next')step(1);else if(a==='xall'){ST.xall=ST.xall?0:1;save();render()}
 else if(a==='cmap'){window.ATL&&ATL.chapter(ST.b,ST.c)}
 else if(a==='read'){window.NM&&NM.cfg&&NM.cfg.go&&NM.cfg.go(ST.b,ST.c,ST.v)}
 else if(a.startsWith('go:')){const o=tok(a.slice(3));ST.b=o.b;ST.c=o.c;ST.v=o.v;ST.xall=0;save();render();scrollTo&&scrollTo({top:0})}});
})();
