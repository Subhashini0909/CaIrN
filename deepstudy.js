/* Deep Study: a clear, chapter-by-chapter study page.
   Data used (all already in the app): kjv.json (text), xref.json (connected verses), events.json (what happened, who, where, when),
   CHAPINFO / CHAPWHY / BOOKINFO (chapter and book background) and the Atlas (map) from atlas.js. */
(()=>{
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
let KJ=null,EV=null,XR=null,WB=null,busy=0,TI=null,CEI=null;
let ST={};try{ST=JSON.parse(localStorage.getItem('cairn-deep'))||{}}catch(e){}
ST=Object.assign({b:0,c:1,v:1,vo:0,t:'over',xall:0},ST);
const save=()=>{try{localStorage.setItem('cairn-deep',JSON.stringify(ST))}catch(e){}};
const notes=()=>{try{return JSON.parse(localStorage.getItem('cairn-deepnotes'))||{}}catch(e){return {}}};
const redraw=()=>{if(typeof tab!=='undefined'&&tab==='deep')render()};
const get=u=>fetch(u).then(r=>r.json());
const TABS=[['over','Overview'],['mind','Mind map'],['verses','Verse by verse'],['people','People'],['places','Places'],['links','Connections'],['time','Timeline'],['book','The book'],['notes','Notes']];
const PIN='<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
const load=()=>{if(busy)return;busy=1;
 Promise.all([get('kjv.json'),get('events.json').catch(()=>null),get('xref.json').catch(()=>null),get('web.json').catch(()=>null)])
 .then(([k,e,x,w])=>{KJ=k;EV=e;XR=x;WB=w;
  if(e){TI=new Map();e.e.forEach((o,i)=>{if(!TI.has(o.t))TI.set(o.t,i)});
   CEI=new Map();for(const key in e.v){const p=key.split('.'),ck=p[0]+'.'+p[1],i=e.v[key][0];let m=CEI.get(ck);if(!m){m=new Map();CEI.set(ck,m)}if(!m.has(i)||m.get(i)>+p[2])m.set(i,+p[2])}}
  redraw()})
 .catch(()=>{KJ=false;redraw()})};
const cl={};
const chap=b=>{const d=(window.CHAPINFO||{})[b];if(d||cl[b]===2)return d;if(!cl[b]){cl[b]=1;const s=document.createElement('script');s.src='ch-'+String(b).padStart(2,'0')+'.js';s.onload=()=>{cl[b]=(window.CHAPINFO||{})[b]?3:2;redraw()};s.onerror=()=>{cl[b]=2;redraw()};document.head.appendChild(s)}return null};
const vt=(b,c,v)=>{const ch=KJ[b]&&KJ[b].chapters[c-1];return ch&&ch[v-1]||''};
const nm=(b,c,v,v2)=>`${BIB[b][0]} ${c}:${v}${v2&&v2!==v?'\u2013'+v2:''}`;
const tok=t=>{const p=t.split('.'),b=+p[0],c=+p[1],r=String(p[2]).split('-'),v=+r[0],v2=r[1]?+r[1]:0;return{b,c,v,v2,k:t}};
const tx=o=>{let s=[];for(let i=o.v;i<=(o.v2||o.v)&&i<o.v+3;i++)s.push(vt(o.b,o.c,i));return s.join(' ')};
const chips=(a,pin)=>a&&a.length?a.map(x=>{const m=pin&&window.modernName?modernName(x):'';return `<span class="dp-chip${pin?' pl':''}">${pin?PIN+' ':''}${esc(x)}${m?` \u2192 <b>${esc(m)}</b>`:''}</span>`}).join(''):'';
const chapEvents=(b,c)=>{const m=CEI&&CEI.get(b+'.'+c);if(!m)return[];return[...m].sort((a,z)=>a[1]-z[1]||a[0]-z[0]).map(([i,v])=>({i,v,o:EV.e[i]}))};
const same=(a,b)=>{a=a.toLowerCase();b=b.toLowerCase();return a===b||(a.length>2&&b.includes(a))||(b.length>2&&a.includes(b))};
const span=(o,b,c,nv)=>{const s=o.r[0][0]===b&&o.r[0][1]===c?o.r[0][2]:1,e=o.r[1][0]===b&&o.r[1][1]===c?o.r[1][2]:nv,
 from=!(o.r[0][0]===b&&o.r[0][1]===c),to=!(o.r[1][0]===b&&o.r[1][1]===c);
 return{s,e,from,to,lab:s===e?'Verse '+s:'Verses '+s+'\u2013'+e}};
const when=o=>[o.y,o.d].filter(Boolean).map(esc).join(' \u2022 ');
const loadingP=cc=>cc===2?'<p class="dp-m">Nothing is recorded for this chapter yet.</p>':'<p class="dp-m">Loading chapter notes\u2026</p>';
const refsHtml=(b,c,v)=>{const key=b+'.'+c+'.'+v,L=XR&&XR[key]?XR[key].split(' ').map(tok):[];
 if(!L.length)return '<p class="dp-m">No connected verses are recorded for this verse.</p>';
 const shown=ST.xall?L:L.slice(0,6);
 return shown.map(o=>`<button class="dp-x" data-dp="go:${o.k}"><b>${esc(nm(o.b,o.c,o.v,o.v2))}</b>${window.VDX?VDX.why(b,c,v,o,{vt,EV}):''}<span>${esc(tx(o))}</span></button>`).join('')+(L.length>6?`<button class="dp-more" data-dp="xall">${ST.xall?'Show fewer':'Show all '+L.length+' connected verses'}</button>`:'')};

const near=(b,c)=>{let pv=null,nx=null;
 for(let k=c-1;k>=1&&!pv;k--){const e=chapEvents(b,k);if(e.length)pv={x:e[e.length-1],c:k}}
 for(let k=c+1;k<=BIB[b][1]&&!nx;k++){const e=chapEvents(b,k);if(e.length)nx={x:e[0],c:k}}
 return{pv,nx}};
const ctxHtml=(b,c)=>{const n=near(b,c);if(!n.pv&&!n.nx)return '';
 const row=(l,o)=>o?`<div class="dsx-kv"><small>${l}</small><span><button class="dp-l" data-atle="${o.x.i}">${esc(o.x.o.t)}</button> <span class="dp-m">(${esc(BIB[b][0])} ${o.c}${when(o.x.o)?' \u2022 '+when(o.x.o):''})</span></span></div>`:'';
 return `<p class="dp-m" style="margin-top:12px">Where this chapter sits in the story:</p>${row('Just before',n.pv)}${row('Just after',n.nx)}`};
/* ---------- tab bodies ---------- */
function tOver(b,c,nv,cc,why,bi,evs,state){
 const lead=cc?`<p class="dsx-lead">${esc(cc[0])}</p>`:loadingP(state);
 const whyB=(why?`<p>${esc(why)}</p>`:'')+(bi&&bi[4]?`<p class="dsx-big"><b>The big idea of ${esc(BIB[b][0])}.</b> ${esc(bi[4])}</p>`:'');
 const steps=evs.length?`<ol class="dsx-steps">${evs.map((x,n)=>{const o=x.o,sp=span(o,b,c,nv);
  return `<li><span class="dsx-n">${n+1}</span><div class="dsx-sb"><b>${esc(o.t)}</b><div class="dp-m">${sp.lab}${sp.from?' (continues from the chapter before)':''}${sp.to?' (continues into the next chapter)':''}${when(o)?' \u2022 '+when(o):''}</div>
  ${o.who&&o.who.length?`<div class="dsx-row"><small>Who</small>${chips(o.who)}</div>`:''}${o.at&&o.at.length?`<div class="dsx-row"><small>Where</small>${chips(o.at,1)}</div>`:''}
  <div class="dsx-acts"><button class="dsx-lk" data-dp="tov:${sp.s}">Read these verses</button>${o.at&&o.at.length?`<button class="dsx-lk" data-atle="${x.i}">${PIN} Show on map</button>`:''}</div></div></li>`}).join('')}</ol>`
  :`<p class="dp-m">No single event is recorded for this chapter. It is likely teaching, poetry, law or prayer. Use <b>Verse by verse</b> to read it slowly, one verse at a time.</p>${ctxHtml(b,c)}`;
 return `<section class="card dsx-c"><h3 class="dsx-h"><i>1</i>The chapter in plain words</h3>${lead}</section>
 <section class="card dsx-c"><h3 class="dsx-h"><i>2</i>Why it matters</h3>${whyB||'<p class="dp-m">No background recorded for this chapter yet.</p>'}</section>
 <section class="card dsx-c"><h3 class="dsx-h"><i>3</i>What happens, step by step</h3>${steps}</section>`}

function tVerses(b,c,nv,evs){
 let h='';
 for(let v=1;v<=nv;v++){
  const ek=EV&&EV.v[b+'.'+c+'.'+v],ev=ek?EV.e[ek[0]]:null,starts=ev&&ev.r[0][0]===b&&ev.r[0][1]===c&&ev.r[0][2]===v,sel=ST.vo&&ST.v===v;
  if(starts)h+=`<div class="dsx-evh"><b>${esc(ev.t)}</b>${when(ev)?'<em>'+when(ev)+'</em>':''}</div>`;
  h+=`<div class="dsx-vr${sel?' on':''}"><button class="dsx-vb" data-dp="vs:${v}" aria-expanded="${sel?'true':'false'}"><span class="dsx-vn">${v}</span><span class="dsx-vt">${esc(vt(b,c,v))}</span></button>${sel?vDetail(b,c,v,nv,ev,ek):''}</div>`}
 return `<section class="card dsx-c dsx-read"><p class="dp-m dsx-tip">Tap any verse to see what is happening, who and where, and the verses it connects to.</p>${h}</section>`}

const mhl={};
const mhc=(b,c,v)=>{const M=window.MHC&&window.MHC[b];if(!M){if(mhl[b]===undefined){mhl[b]=1;const e=document.createElement('script');e.src='mh-'+String(b).padStart(2,'0')+'.js';e.onload=()=>{mhl[b]=3;redraw()};e.onerror=()=>{mhl[b]=2;redraw()};document.head.appendChild(e)}return mhl[b]===2?0:null}
 const L=M[c]||[];return L.find(x=>v>=x[0]&&v<=x[1])||0};
const mhBlock=(b,c,v)=>{const r=mhc(b,c,v);
 if(r===null)return '<div class="dsx-blk"><h5>Commentary</h5><p class="dp-m">Loading commentary\u2026</p></div>';
 if(!r)return '<div class="dsx-blk"><h5>Commentary</h5><p class="dp-m">No written commentary is available for this verse offline. Open the commentaries list below to read more online.</p></div>';
 const rng=r[1]>=999||r[0]===r[1]?'':' on verses '+r[0]+'\u2013'+r[1];
 const ps=r[2].split(/(?<=[.!?]["\u201D)]?) (?=[A-Z\u201C"])/);const paras=[];let cur='';ps.forEach(x=>{cur+=(cur?' ':'')+x;if(cur.length>420){paras.push(cur);cur=''}});if(cur)paras.push(cur);
 return `<div class="dsx-blk dsx-mhc"><h5>Commentary \u00B7 Matthew Henry${rng}</h5>${paras.map(p=>`<p>${esc(p)}</p>`).join('')}<small>Matthew Henry\u2019s Concise Commentary (public domain). It explains the whole passage, so the note may cover the verses around this one.</small></div>`};
function vDetail(b,c,v,nv,ev,ek){
 const nt=notes()[b+'.'+c+'.'+v]||'';
 const X=window.VDX&&KJ?VDX.html({b,c,v,nv,vt,ev,ek,EV,KJ,WB,evs:chapEvents(b,c),cc:((window.CHAPINFO||{})[b]||[])[c-1],bi:(window.BOOKINFO||[])[b],redraw}):null,XL=XR&&XR[b+'.'+c+'.'+v]?XR[b+'.'+c+'.'+v].split(' ').map(tok):[];
 const what=ev?`<p class="dsx-big"><b>${esc(ev.t)}</b></p><p class="dp-m">${when(ev)}</p>${ev.who&&ev.who.length?`<div class="dsx-row"><small>Who</small>${chips(ev.who)}</div>`:''}${ev.at&&ev.at.length?`<div class="dsx-row"><small>Where</small>${chips(ev.at,1)}</div>`:''}
  <p class="dp-m">This event runs from ${esc(nm(ev.r[0][0],ev.r[0][1],ev.r[0][2],0))} to ${esc(nm(ev.r[1][0],ev.r[1][1],ev.r[1][2],0))}.</p>${ev.at&&ev.at.length?`<button class="dsx-lk" data-atle="${ek[0]}">${PIN} Show this event on the map</button>`:''}`
  :'<p>No single event is recorded for this verse.</p>';
 const what2=(ev?what:'')+(X?X.what:(ev?'':what));
 return `<div class="dsx-vd"><div class="dsx-vh"><h4>${esc(nm(b,c,v))}</h4></div>
 <div class="dsx-blk"><h5>What is happening</h5>${what2}</div>
 ${mhBlock(b,c,v)}
 ${X&&X.stand?`<div class="dsx-blk"><h5>What stands out in this verse</h5>${X.stand}</div>`:''}${X&&X.flow?`<div class="dsx-blk"><h5>How it fits with the verses around it</h5>${X.flow}</div>`:''}${X&&X.words?`<div class="dsx-blk"><h5>Words and ideas explained</h5>${X.words}</div>`:''}
 <div class="dsx-blk"><h5>${X?'Connect the dots':'Connected verses'}</h5>${X?VDX.web(b,c,v,XL):''}${refsHtml(b,c,v)}</div>${X?`<div class="dsx-blk"><h5>Think about it</h5>${X.ask.map(q=>`<p class="vdx-ask">${esc(q)}</p>`).join('')}</div>`:''}
 ${X&&X.conc?`<div class="dsx-blk"><h5>Concordance: where these words appear</h5>${X.conc}</div>`:''}
 ${X&&X.comm?`<details class="dsx-blk vdx-cmd"><summary><h5 style="display:inline">More commentaries and word-study tools (opens browser)</h5></summary>${X.comm}</details>`:''}
 <div class="dsx-blk"><h5>My note on this verse</h5><textarea id="dpnote" data-nk="${b}.${c}.${v}" rows="3" placeholder="What stood out? What will you do about it?">${esc(nt)}</textarea></div>
 <div class="dsx-acts"><button class="dsx-lk" data-dp="vp"${v<=1?' disabled':''}>\u2039 Previous verse</button><button class="dsx-lk" data-dp="vn"${v>=nv?' disabled':''}>Next verse \u203A</button><button class="dsx-lk" data-dp="read">Open in Bible reader</button>${X?`<button class="dsx-lk" data-ov="${b}">Book overview</button>`:''}</div></div>`}

function tPeople(cc,evs,state){
 const chars=cc&&cc[1]||[],who=new Set();evs.forEach(x=>(x.o.who||[]).forEach(w=>who.add(w)));
 const extra=[...who].filter(w=>!chars.some(ch=>same(ch[0],w)));
 const cards=chars.length?chars.map(ch=>`<div class="dsx-pc"><span class="dsx-av">${esc((ch[0]||'?')[0])}</span><div><b>${esc(ch[0])}</b><p>${esc(ch[1])}</p></div></div>`).join(''):(cc?'<p class="dp-m">No character study is recorded for this chapter.</p>':loadingP(state));
 return `<section class="card dsx-c"><h3 class="dsx-h"><i>\u25CF</i>Key people in this chapter</h3>${cards}</section>`+
 (extra.length?`<section class="card dsx-c"><h3 class="dsx-h"><i>\u25CF</i>Also named in the events</h3><div>${chips(extra)}</div></section>`:'')}

function tPlaces(b,c,evs){
 const at=new Map();evs.forEach(x=>(x.o.at||[]).forEach(a=>at.set(a,(at.get(a)||0)+1)));
 const list=[...at].map(([a,n])=>`<span class="dp-chip pl">${PIN} ${esc(a)}${n>1?' \u00D7'+n:''}</span>`).join('');
 const withMap=evs.filter(x=>x.o.at&&x.o.at.length);
 return `<section class="card dsx-c"><h3 class="dsx-h"><i>\u25CF</i>Places in this chapter</h3>${list||'<p class="dp-m">No places are recorded for the events of this chapter.</p>'}
 <div class="dsx-acts" style="margin-top:12px"><button class="dsx-lk gold" data-dp="cmap">${PIN} Map of every place in this chapter</button></div><p class="dp-m">Places show on a real map when online and on a drawn map offline.</p></section>`+
 (withMap.length?`<section class="card dsx-c"><h3 class="dsx-h"><i>\u25CF</i>Where each event happens</h3>${withMap.map(x=>`<div class="dsx-pl"><div><b>${esc(x.o.t)}</b><div>${chips(x.o.at,1)}</div></div><button class="dsx-lk" data-atle="${x.i}">Map</button></div>`).join('')}</section>`:'')}

function tLinks(b,c,nv){
 let rows='',tot=0,vs=0;
 for(let v=1;v<=nv;v++){const L=XR&&XR[b+'.'+c+'.'+v];if(!L)continue;const A=L.split(' ').map(tok);vs++;tot+=A.length;
  rows+=`<details class="dsx-ld"><summary><span class="dsx-vn">${v}</span><span class="dsx-lt">${esc(vt(b,c,v))}</span><em>${A.length}</em></summary><div class="dsx-lb">${A.slice(0,8).map(o=>`<button class="dp-x" data-dp="go:${o.k}"><b>${esc(nm(o.b,o.c,o.v,o.v2))}</b><span>${esc(tx(o))}</span></button>`).join('')}${A.length>8?`<p class="dp-m">${A.length-8} more are shown when you open the verse in Verse by verse.</p>`:''}<button class="dsx-lk" data-dp="tov:${v}">Open this verse</button></div></details>`}
 return `<section class="card dsx-c"><h3 class="dsx-h"><i>\u25CF</i>How this chapter connects to the rest of the Bible</h3>${vs?`<p class="dp-m">${vs} verse${vs===1?'':'s'} here link to ${tot} other passages. Open a verse to follow the links.</p>${rows}`:'<p class="dp-m">No connected verses are recorded for this chapter.</p>'}</section>`}

function tTime(b,c,evs){
 if(!evs.length)return `<section class="card dsx-c"><h3 class="dsx-h"><i>\u25CF</i>Timeline</h3><p class="dp-m">No timeline entries are recorded inside this chapter.</p>${ctxHtml(b,c)}</section>`;
 const item=(t,cur)=>{const i=TI&&TI.get(t),o=i!=null&&EV.e[i];return `<li class="${cur?'on':''}">${i!=null&&!cur?`<button class="dp-l" data-atle="${i}">${esc(t)}</button>`:esc(t)}${o&&o.y?`<em>${esc(o.y)}${o.d?' \u2022 '+esc(o.d):''}</em>`:''}</li>`};
 const pre=(evs[0].o.pre||[]).slice(-2),nx=(evs[evs.length-1].o.nx||[]).slice(0,2);
 return `<section class="card dsx-c"><h3 class="dsx-h"><i>\u25CF</i>Timeline</h3><ul class="dp-tl">${pre.map(t=>item(t)).join('')}${evs.map(x=>`<li class="on">${esc(x.o.t)}<em>${when(x.o)}</em></li>`).join('')}${nx.map(t=>item(t)).join('')}</ul><p class="dp-m">Gold entries happen in this chapter. Tap an earlier or later event to see it on the map.</p></section>`}

function tBook(b,c,bi){
 const nc=BIB[b][1];
 const rows=bi?[['Author',bi[0]],['Written',bi[1]],['Type',bi[2]],['Setting and audience',bi[3]],['Key verse',bi[5]]].map(r=>`<div class="dsx-kv"><small>${r[0]}</small><span>${esc(r[1])}</span></div>`).join('')+(bi[6]?`<p class="dsx-big" style="margin-top:12px">${esc(bi[6])}</p>`:''):'<p class="dp-m">No book notes.</p>';
 return `<section class="card dsx-c"><h3 class="dsx-h"><i>\u25CF</i>About ${esc(BIB[b][0])}</h3>${rows}</section>
 <section class="card dsx-c"><h3 class="dsx-h"><i>\u25CF</i>Chapters in ${esc(BIB[b][0])}</h3><div class="dsx-cg">${Array.from({length:nc},(_,i)=>`<button class="${i+1===c?'on':''}" data-dp="ch:${i+1}" aria-label="Chapter ${i+1}">${i+1}</button>`).join('')}</div></section>`}

function tNotes(b,c){
 const N=notes(),ck=b+'.'+c+'.0',pre=b+'.'+c+'.',vn=Object.keys(N).filter(k=>k.startsWith(pre)&&k!==ck&&N[k]).sort((x,y)=>+x.split('.')[2]-+y.split('.')[2]);
 return `<section class="card dsx-c"><h3 class="dsx-h"><i>\u25CF</i>My notes on ${esc(BIB[b][0])} ${c}</h3><textarea id="dpnote" data-nk="${ck}" rows="5" placeholder="What is this chapter about, in your own words? What will you do about it?">${esc(N[ck]||'')}</textarea></section>
 <section class="card dsx-c"><h3 class="dsx-h"><i>\u25CF</i>Notes on single verses</h3>${vn.length?vn.map(k=>{const v=+k.split('.')[2];return `<button class="dp-x" data-dp="tov:${v}"><b>${esc(nm(b,c,v))}</b><span>${esc(N[k])}</span></button>`}).join(''):'<p class="dp-m">You have not written a verse note in this chapter yet. Open a verse in Verse by verse to add one.</p>'}</section>`}


function tMind(b,c,nv,cc,evs,bi){
 if(!window.MM)return '<section class="card dsx-c"><p class="dp-m">Mind maps are not available.</p></section>';
 const mo=n=>window.modernName?modernName(n):'',v=ST.v,key=b+'.'+c+'.'+v,txt=vt(b,c,v),low=txt.toLowerCase();
 const sc=MM.sents(cc&&cc[0]),brs=[],ev=new Set(),who=new Set(),at=new Set();
 evs.forEach(x=>{(x.o.who||[]).forEach(w=>who.add(w));(x.o.at||[]).forEach(a=>at.add(a))});
 const chapMap=MM.render(BIB[b][0]+' '+c,[
  {t:'Story',l:sc.slice(0,10).map(t=>({t}))},
  {t:'Events',l:evs.slice(0,8).map(x=>({t:x.o.t+(x.o.y?' ('+(x.o.c?x.o.y:'about '+x.o.y)+')':''),a:'atle:'+x.i}))},
  {t:'People',l:((cc&&cc[1])||[]).slice(0,6).map(t=>({t:t[0]+': '+t[1]})).concat([...who].filter(w=>!((cc&&cc[1])||[]).some(ch=>same(ch[0],w))).slice(0,4).map(t=>({t})))},
  {t:'Places',l:[...at].slice(0,8).map(n=>{const m=mo(n);return{t:n+(m?' \u2192 '+m:''),a:'atlpn:'+n}})},
  {t:'Connects to',l:(()=>{const out=[],seen=new Set();for(let i=1;i<=nv&&out.length<8;i++){const L=XR&&XR[b+'.'+c+'.'+i];if(!L)continue;const o=tok(L.split(' ')[0]);if(seen.has(o.b))continue;seen.add(o.b);out.push({t:nm(o.b,o.c,o.v,o.v2)+' (from v. '+i+')',a:'mmgo:'+o.k})}return out})()}]);
 const vevs=((EV&&EV.v[key])||[]).filter((x,i,a)=>a.indexOf(x)===i).slice(0,4).map(i=>({i,o:EV.e[i]})).filter(x=>x.o);
 const vwho=new Set(),vat=new Set();vevs.forEach(x=>{(x.o.who||[]).forEach(w=>vwho.add(w));(x.o.at||[]).forEach(a=>vat.add(a))});
 const terms=((cc&&cc[1])||[]).filter(t=>{const k=String(t[0]).toLowerCase().replace(/\(.*?\)/g,'').trim();return k.length>2&&low.includes(k.split(/[ ,\/]/)[0])});
 const xs=XR&&XR[key]?XR[key].split(' ').map(tok).slice(0,8):[];
 const verseMap=MM.render(nm(b,c,v),[
  {t:'Event',l:vevs.map(x=>({t:x.o.t+(x.o.y?' ('+(x.o.c?x.o.y:'about '+x.o.y)+')':''),a:'atle:'+x.i}))},
  {t:'People',l:[...vwho].map(t=>({t}))},
  {t:'Places',l:[...vat].map(n=>{const m=mo(n);return{t:n+(m?' \u2192 '+m:''),a:'atlpn:'+n}})},
  {t:'Key words',l:terms.map(t=>({t:t[0]+': '+t[1]}))},
  {t:'In the chapter',l:sc.length?[{t:sc[Math.min(sc.length-1,Math.floor((v-1)/Math.max(1,nv)*sc.length))]}]:[]},
  {t:'Connected',l:xs.map(o=>({t:nm(o.b,o.c,o.v,o.v2)+': '+tx(o),a:'mmgo:'+o.k}))}]);
 const bookMap=bi?MM.render(BIB[b][0],[{t:'Author',l:[{t:bi[0]}]},{t:'Written',l:[{t:bi[1]}]},{t:'Type',l:[{t:bi[2]}]},{t:'Setting',l:[{t:bi[3]}]},{t:'Big idea',l:[{t:bi[4]}]},{t:'Key verse',l:[{t:bi[5]}]}]):'';
 const h=(t)=>`<h3 class="dsx-h"><i>\u25CF</i>${t}</h3>`;
 return `<section class="card dsx-c">${h('Mind map of '+esc(BIB[b][0])+' '+c)}${chapMap}<p class="dp-m">Tap an event, place or connected verse to open it.</p></section>
 <section class="card dsx-c">${h('Mind map of one verse')}<div class="dp-row"><select data-mmv aria-label="Verse">${Array.from({length:nv},(_,i)=>`<option value="${i+1}"${i+1===v?' selected':''}>Verse ${i+1}</option>`).join('')}</select></div><p class="dp-m" style="margin-top:0">${esc(txt)}</p>${verseMap}</section>
 ${bookMap?`<section class="card dsx-c">${h('Mind map of '+esc(BIB[b][0]))}${bookMap}</section>`:''}`}

/* ---------- main view ---------- */
views.deep=()=>{
 load();
 if(KJ===false)return `<div class="card"><p>The Bible text could not be loaded. Check your connection and reopen this tab.</p></div>`;
 if(!KJ)return `<div class="card"><p class="dp-m">Loading the Bible and study data\u2026</p></div>`;
 ST.b=Math.min(Math.max(0,ST.b|0),BIB.length-1);const nc=BIB[ST.b][1];ST.c=Math.min(Math.max(1,ST.c|0),nc);
 const nv=(KJ[ST.b].chapters[ST.c-1]||[]).length||1;ST.v=Math.min(Math.max(1,ST.v|0),nv);
 if(!TABS.some(t=>t[0]===ST.t))ST.t='over';
 const{b,c}=ST,ci=chap(b),cc=ci&&ci[c-1],bi=(window.BOOKINFO||[])[b],state=cl[b],
  why=cc&&typeof cc[2]==='string'&&cc[2]?cc[2]:(((window.CHAPWHY||{})[b]||{})[c]||''),evs=chapEvents(b,c);
 const chars=cc&&cc[1]||[],who=new Set(),at=new Set();evs.forEach(x=>{(x.o.who||[]).forEach(w=>who.add(w));(x.o.at||[]).forEach(a=>at.add(a))});
 const people=chars.length+[...who].filter(w=>!chars.some(ch=>same(ch[0],w))).length;
 const stat=(n,l)=>`<div><b>${n}</b><span>${l}</span></div>`;
 const opts=(n,sel,f)=>Array.from({length:n},(_,i)=>`<option value="${i+1}"${i+1===sel?' selected':''}>${f?f(i+1):i+1}</option>`).join('');
 const first=b===0&&c===1,last=b===BIB.length-1&&c===nc;
 const hero=`<div class="dsx-hero"><div class="dsx-eb">${esc(bi?bi[2]:'Deep Study')}${bi&&bi[0]?' \u2022 '+esc(bi[0]):''}</div>
  <h2 class="dsx-t">${esc(BIB[b][0])} <span>${c}</span></h2><div class="dsx-s">Chapter ${c} of ${nc} \u2022 ${nv} verse${nv===1?'':'s'}</div>
  <div class="dsx-pick"><select data-dp="b" aria-label="Book">${BIB.map((x,i)=>`<option value="${i}"${i===b?' selected':''}>${esc(x[0])}</option>`).join('')}</select><select data-dp="c" aria-label="Chapter">${opts(nc,c,x=>'Chapter '+x)}</select></div>
  <div class="dsx-nav"><button data-dp="pc"${first?' disabled':''}>\u2039 Previous chapter</button><button data-dp="nc"${last?' disabled':''}>Next chapter \u203A</button></div>
  <div class="dsx-stats">${stat(nv,'Verses')}${stat(evs.length,'Events')}${stat(people,'People')}${stat(at.size,'Places')}</div></div>
  <div class="dsx-tabs" role="tablist">${TABS.map(([k,l])=>`<button role="tab" class="${k===ST.t?'on':''}" aria-selected="${k===ST.t}" data-dp="tab:${k}">${l}</button>`).join('')}</div>`;
 let body='';
 switch(ST.t){
  case 'mind':body=tMind(b,c,nv,cc,evs,bi);break;
  case 'verses':body=tVerses(b,c,nv,evs);break;
  case 'people':body=tPeople(cc,evs,state);break;
  case 'places':body=tPlaces(b,c,evs);break;
  case 'links':body=tLinks(b,c,nv);break;
  case 'time':body=tTime(b,c,evs);break;
  case 'book':body=tBook(b,c,bi);break;
  case 'notes':body=tNotes(b,c);break;
  default:body=tOver(b,c,nv,cc,why,bi,evs,state)}
 return `<div class="dsx">${hero}${body}</div>`};

/* ---------- events ---------- */
document.addEventListener('change',e=>{const mv=e.target.closest&&e.target.closest('select[data-mmv]');if(mv){ST.v=+mv.value;save();render();return}
const t=e.target.closest&&e.target.closest('select[data-dp]');if(!t)return;const a=t.dataset.dp,n=+t.value;
 if(a==='b'){ST.b=n;ST.c=1}else ST.c=n;ST.v=1;ST.vo=0;ST.xall=0;save();render()});
document.addEventListener('input',e=>{const t=e.target;if(!t||t.id!=='dpnote'||!t.dataset.nk)return;const n=notes(),k=t.dataset.nk;n[k]=t.value;if(!t.value)delete n[k];try{localStorage.setItem('cairn-deepnotes',JSON.stringify(n))}catch(x){}});
const toTabs=()=>{const el=document.querySelector('.dsx-tabs');el&&el.scrollIntoView&&el.scrollIntoView({block:'start'})};
const toVerse=()=>{const el=document.querySelector('.dsx-vr.on');el&&el.scrollIntoView&&el.scrollIntoView({block:'center'})};
const stepChap=d=>{let{b,c}=ST;c+=d;if(c<1){if(b<=0)return;b--;c=BIB[b][1]}else if(c>BIB[b][1]){if(b>=BIB.length-1)return;b++;c=1}
 ST.b=b;ST.c=c;ST.v=1;ST.vo=0;ST.xall=0;save();render();scrollTo&&scrollTo({top:0})};
const stepVerse=d=>{const nv=KJ[ST.b].chapters[ST.c-1].length,v=ST.v+d;if(v<1||v>nv)return;ST.v=v;ST.vo=1;ST.xall=0;save();render();toVerse()};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('button[data-dp]');if(!t||!KJ||t.disabled)return;const a=t.dataset.dp;
 if(a==='pc')stepChap(-1);else if(a==='nc')stepChap(1);
 else if(a==='vp')stepVerse(-1);else if(a==='vn')stepVerse(1);
 else if(a==='xall'){ST.xall=ST.xall?0:1;save();render()}
 else if(a==='cmap'){window.ATL&&ATL.chapter(ST.b,ST.c)}
 else if(a==='read'){window.NM&&NM.cfg&&NM.cfg.go&&NM.cfg.go(ST.b,ST.c,ST.v)}
 else if(a.startsWith('tab:')){ST.t=a.slice(4);save();render();toTabs()}
 else if(a.startsWith('ch:')){ST.c=+a.slice(3);ST.v=1;ST.vo=0;ST.t='over';ST.xall=0;save();render();scrollTo&&scrollTo({top:0})}
 else if(a.startsWith('vs:')){const v=+a.slice(3);ST.vo=ST.vo&&ST.v===v?0:1;ST.v=v;ST.xall=0;save();render();ST.vo&&toVerse()}
 else if(a.startsWith('tov:')){ST.v=+a.slice(4);ST.vo=1;ST.t='verses';ST.xall=0;save();render();toVerse()}
 else if(a.startsWith('go:')){const o=tok(a.slice(3));ST.b=o.b;ST.c=o.c;ST.v=o.v;ST.vo=1;ST.t='verses';ST.xall=0;save();render();toVerse()}});
window.addEventListener('mmgo',e=>{const[b,c,v]=e.detail;ST.b=b;ST.c=c;ST.v=v;ST.vo=1;ST.t='verses';ST.xall=0;save();if(typeof tab!=='undefined'&&tab!=='deep')tab='deep';render(true)});
window.DEEPX={get ST(){return ST},save};
})();