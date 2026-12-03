/* Deep Study: a clear, chapter-by-chapter study page.
   Data used (all already in the app): kjv.json (text), xref.json (connected verses), events.json (what happened, who, where, when),
   CHAPINFO / CHAPWHY / BOOKINFO (chapter and book background) and the Atlas (map) from atlas.js. */
(()=>{
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
let KJ=null,EV=null,XR=null,WB=null,busy=0,TI=null,CEI=null;
let ST={};try{ST=JSON.parse(localStorage.getItem('cairn-deep'))||{}}catch(e){}
ST=Object.assign({b:0,c:1,v:1,vo:0,t:'verses',xall:0,pt:'chapter',sb:0},ST);ST.sbf=Object.assign({pl:1,pe:1,pc:1,lk:1},ST.sbf);
const save=()=>{try{localStorage.setItem('cairn-deep',JSON.stringify(ST))}catch(e){}};
const notes=()=>{try{return JSON.parse(localStorage.getItem('cairn-deepnotes'))||{}}catch(e){return {}}};
const redraw=()=>{if(typeof tab!=='undefined'&&tab==='deep')render()};
const get=u=>fetch(u).then(r=>r.json());
/* Wide screens (1360px and up) get a reading column plus a study companion panel, or verse and plain-words side by side. */
const mq=window.matchMedia?matchMedia('(min-width:1360px)'):null,wide=()=>!!(mq&&mq.matches);
if(mq){const onw=()=>{if(KJ&&typeof tab!=='undefined'&&tab==='deep'&&ST.t==='verses')redraw()};mq.addEventListener?mq.addEventListener('change',onw):mq.addListener(onw)}
const TABS=[['mind','Mind map'],['verses','Verse by verse'],['links','Connections'],['time','Timeline'],['book','The book'],['notes','Notes']];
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
/* The Bible version chosen in Study (KJV, NIV, NKJV, NLT, GNT or Tamil) decides which words are SHOWN. vt() stays the KJV, because names, key words and the other word-level help are matched against it. */
const X=()=>window.STUDYX,dver=()=>{const x=X();return x&&x.ST&&x.ST.ver||'KJV'};
let warm=0;
const dtArr=(b,c)=>{const x=X(),v=dver();if(!x||v==='KJV')return null;let a=x.texts?x.texts(v,b,c):null;if(a)return a;if(x.vget&&warm<14){warm++;a=x.vget(v,b,c,redraw)}return Array.isArray(a)?a:null};
const dt=(b,c,v)=>{const a=dtArr(b,c),t=a&&a[v-1];return t||vt(b,c,v)};
const tamC=()=>dver()==='TAM'?' tam':'';
const VNAME={KJV:'KJV',NIV:'NIV',NKJV:'NKJV',NLT:'NLT',GNT:'GNT',TAM:'Tamil'};
const vbar=(b,c)=>{const x=X();if(!x||!x.VERS)return '';const v=dver();let note='';
 const keyBox=m=>`<p class="dp-m">${m}</p><div class="dsx-key"><input id="abk" class="srch" type="password" autocomplete="off" placeholder="API.Bible key"><button class="s" data-sx="absave">Save key</button><a class="btn g s" href="https://api.bible/sign-up" target="_blank" rel="noopener">Get a key \u2197</a></div>`;
 if(v!=='KJV'){const a=x.vget(v,b,c,redraw),n=VNAME[v];
  if(Array.isArray(a)){const cr=x.credit?x.credit(v,b,c):'';if(cr)note=`<p class="dsx-cr">${esc(cr)}</p>`}
  else if(a==='load')note=`<p class="dp-m">Loading the ${n}\u2026 the KJV shows until it arrives.</p>`;
  else if(a==='nokey')note=keyBox(`The ${n} is licensed, so it comes through your own API.Bible key. Paste it once; it stays on this device. Until then the KJV is shown.`);
  else if(a==='key')note=keyBox('API.Bible did not accept this key. Check it and save again. The KJV is shown meanwhile.');
  else if(a==='na')note=`<p class="dp-m">Your API.Bible account does not include the ${n}. Add it in the API.Bible dashboard. The KJV is shown meanwhile.</p>`;
  else note=`<p class="dp-m">The ${n} is unavailable right now (it needs internet). The KJV is shown meanwhile.</p>`}
 return `<div class="dsx-ver"><span class="dsx-vl">Bible version</span><div class="dsx-sf" role="group" aria-label="Bible version">${x.VERS.map(([k,l])=>`<button data-dp="ver:${k}" aria-pressed="${k===v}" class="${k===v?'on':''}">${l}</button>`).join('')}</div>${note}</div>`};
const nm=(b,c,v,v2)=>`${BIB[b][0]} ${c}:${v}${v2&&v2!==v?'\u2013'+v2:''}`;
const tok=t=>{const p=t.split('.'),b=+p[0],c=+p[1],r=String(p[2]).split('-'),v=+r[0],v2=r[1]?+r[1]:0;return{b,c,v,v2,k:t}};
const tx=o=>{let s=[];for(let i=o.v;i<=(o.v2||o.v)&&i<o.v+3;i++)s.push(dt(o.b,o.c,i));return s.join(' ')};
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

function tVerses(b,c,nv,evs,two){
 let h='';
 for(let v=1;v<=nv;v++){
  const ek=EV&&EV.v[b+'.'+c+'.'+v],ev=ek?EV.e[ek[0]]:null,starts=ev&&ev.r[0][0]===b&&ev.r[0][1]===c&&ev.r[0][2]===v,sel=ST.vo&&ST.v===v;
  if(starts)h+=`<div class="dsx-evh"><b>${esc(ev.t)}</b>${when(ev)?'<em>'+when(ev)+'</em>':''}</div>`;
  h+=`<div class="dsx-vr${sel?' on':''}"><button class="dsx-vb" data-dp="vs:${v}" aria-expanded="${sel?'true':'false'}"><span class="dsx-vn">${v}</span><span class="dsx-vt${tamC()}">${esc(dt(b,c,v))}</span></button>${sel&&!two?vDetail(b,c,v,nv,ev,ek):''}</div>`}
 return `<section class="card dsx-c dsx-read"><div class="dsx-tip"><p class="dp-m">Tap any verse to see what is happening, who and where, and the verses it connects to.</p>${two?layBtns():''}</div>${h}</section>`}

const mhl={};
const mhc=(b,c,v)=>{const M=window.MHC&&window.MHC[b];if(!M){if(mhl[b]===undefined){mhl[b]=1;const e=document.createElement('script');e.src='mh-'+String(b).padStart(2,'0')+'.js';e.onload=()=>{mhl[b]=3;redraw()};e.onerror=()=>{mhl[b]=2;redraw()};document.head.appendChild(e)}return mhl[b]===2?0:null}
 const L=M[c]||[];return L.find(x=>v>=x[0]&&v<=x[1])||0};
const mhBlock=(b,c,v)=>{const r=mhc(b,c,v);
 if(r===null)return '<div class="dsx-blk"><h5>Commentary</h5><p class="dp-m">Loading commentary\u2026</p></div>';
 if(!r)return '<div class="dsx-blk"><h5>Commentary</h5><p class="dp-m">No written commentary is available for this verse offline. Open the commentaries list below to read more online.</p></div>';
 const rng=r[1]>=999||r[0]===r[1]?'':' on verses '+r[0]+'\u2013'+r[1];
 const ps=r[2].split(/(?<=[.!?]["\u201D)]?) (?=[A-Z\u201C"])/);const paras=[];let cur='';ps.forEach(x=>{cur+=(cur?' ':'')+x;if(cur.length>420){paras.push(cur);cur=''}});if(cur)paras.push(cur);
 return `<div class="dsx-blk dsx-mhc"><h5>Commentary \u00B7 Matthew Henry${rng}</h5>${paras.map(p=>`<p>${esc(p)}</p>`).join('')}<small>Matthew Henry\u2019s Concise Commentary (public domain). It explains the whole passage, so the note may cover the verses around this one.</small></div>`};
/* ---------- Where in the world: a drawn map with coastlines, plus a plain list of each place ---------- */
const LET='A-Za-z\\u00C0-\\u024F',FRX=new Map();
const frx=f=>{let r=FRX.get(f);if(!r){r=new RegExp(`(^|[^${LET}])(${f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})(s|es)?(?:['\\u2019]s)?(?![${LET}])`);FRX.set(f,r)}return r};
/* the earliest of these spellings that is written in the text (longest wins a tie), or '' */
const findForm=(t,forms)=>{let best=null;(forms||[]).forEach(f=>{const m=frx(f).exec(t||'');if(!m)return;const i=m.index+m[1].length,w=m[2]+(m[3]||'');if(!best||i<best.i||(i===best.i&&w.length>best.w.length))best={i,w}});return best?best.w:''};
const capOne=f=>f.length>=3&&/^[A-Z]/.test(f)&&!/\s/.test(f);
/* every spelling the names data knows for one person or place */
const formsOf=e=>[...new Set([e.n].concat(...(e.rw||[]).map(r=>r.k||[])).concat((window.NM&&NM.alias?NM.alias(e):[]),String(e.ob||'').split(/[;,]/).map(x=>x.trim())))].filter(capOne);
/* the word the KJV verse itself uses for this person or place (Ethiopia, Shushan, Elias...) */
const kjvWord=(e,t)=>findForm(t,formsOf(e));
const hav=(a,b)=>{const r=Math.PI/180,dl=(b.lo-a.lo)*r,dp=(b.la-a.la)*r,h=Math.sin(dp/2)**2+Math.cos(a.la*r)*Math.cos(b.la*r)*Math.sin(dl/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const kmTxt=k=>(k>=1000?Math.round(k/100)*100:Math.round(k/10)*10).toLocaleString('en-US')+' km';
const vMap=(b,c,v)=>{
 const t=vt(b,c,v),N=window.NM,ents=verseNames(b,c,v,t).filter(e=>e.t==='l'&&N&&N.ll&&N.ll(e));
 if(!ents.length)return '';
 const pts=ents.slice(0,8).map(e=>{const q=N.ll(e);return{e,n:e.n,la:+q[0],lo:+q[1],kj:kjvWord(e,t)}});
 const las=pts.map(p=>p.la),los=pts.map(p=>p.lo),la0=(Math.min(...las)+Math.max(...las))/2,lo0=(Math.min(...los)+Math.max(...los))/2,k=Math.cos(la0*Math.PI/180);
 let dlo=Math.max((Math.max(...los)-Math.min(...los))*1.45+10,26),dla=Math.max((Math.max(...las)-Math.min(...las))*1.6+5,dlo*k*.5);
 if(dla>dlo*k*.8)dlo=dla/(k*.8);
 const box=[lo0-dlo/2,lo0+dlo/2,la0-dla/2,la0+dla/2];
 pts.forEach((p,i)=>{p.fx=(p.lo-box[0])/dlo;p.fy=(p.la-box[2])/dla;p.sd=p.fx>.68?'l':'r';
  for(let j=0;j<i;j++){const q=pts[j];if(Math.abs(p.fx-q.fx)<.22&&Math.abs(p.fy-q.fy)<.16)p.sd=q.sd==='b'?'t':'b'}});
 let far=null;for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const dd=hav(pts[i],pts[j]);if(!far||dd>far.d)far={d:dd,a:pts[i],b:pts[j]}}
 let svg='';
 if(typeof window.WMAP==='function')svg=window.WMAP({box,w:window.innerWidth<600?330:560,title:nm(b,c,v),label:'Map showing '+pts.map(p=>p.n).join(' and '),km:far&&far.d>=30?'about '+kmTxt(far.d):'',pins:pts.map(p=>({n:p.n,lo:p.lo,la:p.la,sd:p.sd}))});
 const list=pts.map(p=>{const mo=window.modernName?modernName(p.n):'',same=p.kj&&p.kj.toLowerCase()!==p.n.toLowerCase(),what=cutS(p.e.br||p.e.bf||'',110);
  return `<li><span class="vm-pin">${PIN}</span><div><b>${esc(p.n)}</b>${same?` <span class="vm-kjv">the KJV says \u201C${esc(p.kj)}\u201D</span>`:''}${what?`<small>${esc(what)}</small>`:''}${mo?`<small class="vm-now"><i>Today</i>${esc(mo)}</small>`:''}</div></li>`}).join('');
 const dist=far&&far.d>=30?`<p class="vm-dist">${pts.length===2?`${esc(far.a.n)} and ${esc(far.b.n)} are`:`The two farthest, ${esc(far.a.n)} and ${esc(far.b.n)}, are`} about <b>${kmTxt(far.d)}</b> apart in a straight line.</p>`:'';
 return `<div class="dsx-blk bk-map"><h5>Where in the world</h5>${svg?`<button class="vmap" data-dp="cmap" aria-label="Open the full map of this chapter"><span class="vm-svg">${svg}</span><span class="vm-cap">Tap the map to open the full map of this chapter. Grey capitals are modern countries.</span></button>`:''}<ul class="vm-list">${list}</ul>${dist}</div>`};

/* ---------- Different names in other versions ---------- */
/* Everyday words where the KJV differs from modern versions. [KJV word, how to spot it, what other versions say, plain explanation] */
const VTERMS=[['Holy Ghost',/\bHoly Ghost\b/,[['Holy Spirit',/\bHoly Spirit\b/]],'The same Person. \u201CGhost\u201D was the old English word for spirit.'],
 ['Jehovah',/\bJehovah\b/,[['the LORD',/\bLORD\b/],['Yahweh',/\bYahweh\b/]],'God\u2019s personal name in Hebrew. Most versions print it as LORD in capital letters.'],
 ['hell',/\bhell\b/i,[['Hades',/\bHades\b/],['Sheol',/\bSheol\b/],['the grave',/\bthe grave\b/i],['the realm of the dead',/realm of the dead/i]],'The KJV uses one word for several Hebrew and Greek words (Sheol, Hades, Gehenna). Other versions keep them apart.'],
 ['publican',/\bpublicans?\b/i,[['tax collector',/\btax collectors?\b/i]],'A tax collector working for Rome, disliked by many Jews.'],
 ['charity',/\bcharity\b/i,[['love',/\blove\b/i]],'In 1611 English, \u201Ccharity\u201D meant love (the Greek word is agape).'],
 ['Easter',/\bEaster\b/,[['Passover',/\bPassover\b/]],'The Greek word means Passover.'],
 ['Lucifer',/\bLucifer\b/,[['morning star',/morning star/i],['shining one',/shining one/i],['day star',/day star/i]],'A Latin word meaning \u201Clight bearer\u201D. The Hebrew means \u201Cshining one\u201D.'],
 ['conversation',/\bconversation\b/i,[['conduct',/\bconduct\b/i],['way of life',/way of life/i],['life',/\blife\b/i]],'In 1611 English, \u201Cconversation\u201D meant how you live, not talking.'],
 ['peculiar',/\bpeculiar\b/i,[['own possession',/own possession/i],['treasured',/\btreasured\b/i],['special',/\bspecial\b/i]],'\u201CPeculiar\u201D meant \u201Cone\u2019s very own\u201D, not \u201Cstrange\u201D.']];
const VLIST=[['KJV','KJV'],['NKJV','NKJV'],['NIV','NIV'],['NLT','NLT'],['GNT','GNT'],['WEB','WEB']];
const VNOTE={'Cush':'Cush is the land south of Egypt (Nubia, today mostly Sudan). It is not the modern country of Ethiopia, even though the KJV and some other versions translate it that way.',
 'Ahasuerus':'Ahasuerus is the Hebrew spelling. Xerxes is the Greek form of the same Persian king\u2019s name, so many versions use it.',
 'Susa':'Shushan is the Hebrew spelling of Susa, one of the capitals of the Persian kings.',
 'Syria':'The KJV says \u201CSyria\u201D where the Hebrew says Aram, the kingdom around Damascus. Many versions write Aram.',
 'Chaldea':'Chaldea was the southern part of Babylonia. Some versions simply say Babylonia.',
 'Egypt':'Mizraim is the Hebrew word for Egypt.',
 'Zion':'Sion is the Greek spelling of Zion, the hill in Jerusalem.'};
let wv=0;
/* The text of one verse in one version: KJV and WEB are in the app; the others only once they have been fetched (they need internet, and NIV, NKJV and GNT need the person's own API.Bible key). */
const verseIn=(ver,b,c,v)=>{
 if(ver==='KJV')return{t:vt(b,c,v)};
 if(ver==='WEB'){if(!WB)return{st:'load'};const t=plainOf(b,c,v);return t?{t}:{st:'na'}}
 const x=X();if(!x)return{st:'err'};let a=x.texts?x.texts(ver,b,c):null;
 if(Array.isArray(a))return a[v-1]?{t:a[v-1]}:{st:'na'};
 if(x.vget&&wv<10){wv++;a=x.vget(ver,b,c,redraw)}else a='load';
 if(Array.isArray(a))return a[v-1]?{t:a[v-1]}:{st:'na'};
 return{st:a==='nokey'||a==='key'?'key':a==='load'?'load':'err'}};
const vVers=(b,c,v)=>{
 const kt=vt(b,c,v);if(!kt)return '';
 const src=VLIST.map(([k,l])=>Object.assign({k,l},verseIn(k,b,c,v))),got=src.filter(s=>s.t),others=got.length>1;
 const ents=verseNames(b,c,v,kt).filter(e=>e.t==='p'||e.t==='l');
 const diff=[],same=[];
 ents.forEach(e=>{const kw=kjvWord(e,kt);if(!kw)return;
  const cand=[...new Set([kw,e.n,...(window.NM&&NM.alias?NM.alias(e):[])].concat(String(e.ob||'').split(/[;,]/).map(x=>x.trim())).filter(capOne))];
  const found=got.map(s=>({k:s.k,w:s.k==='KJV'?kw:findForm(s.t,cand)})).filter(x=>x.w);
  const words=[...new Set(found.map(x=>x.w))],al=(window.NM&&NM.alias?NM.alias(e):[]).find(x=>x.toLowerCase()!==kw.toLowerCase()),other=e.n.toLowerCase()!==kw.toLowerCase()?e.n:(al||'');
  if(words.length>1||other)diff.push({e,kw,found,words,other,hard:words.length>1,nt:b>=39&&e.t==='p'&&other&&e.n.toLowerCase()!==kw.toLowerCase()});else same.push(kw)});
 const terms=[];
 VTERMS.forEach(([lab,re,alts,why])=>{if(!re.test(kt))return;
  const found=got.map(s=>{if(s.k==='KJV')return{k:s.k,w:lab};if(re.test(s.t))return{k:s.k,w:lab};for(const [al,ar] of alts)if(ar.test(s.t))return{k:s.k,w:al};return null}).filter(Boolean);
  const words=[...new Set(found.map(x=>x.w))];terms.push({lab,why,found,words,other:alts[0][0],hard:words.length>1})});
 const rowsOf=(found,words)=>words.map((w,i)=>{const vs=found.filter(x=>x.w===w).map(x=>x.k);return `<div class="vx-r${i&&words.length>1?' alt':''}"><span class="vx-vs">${vs.map(k=>`<i>${k}</i>`).join('')}</span><span class="vx-w">${esc(w)}</span></div>`}).join('');
 const item=(kind,title,sub,found,words,hard,other)=>`<div class="vx-item${hard?' hard':''}"><div class="vx-top"><b>${esc(title)}</b><span class="vx-kind">${kind}</span><span class="vx-tag">${hard?'Differs between versions':'Some versions use another form'}</span></div>${sub?`<p class="vx-what">${sub}</p>`:''}<div class="vx-rows">${rowsOf(found,words)}</div>${!hard&&other?`<p class="vx-also">Also written: <b>${esc(other)}</b></p>`:''}</div>`;
 const items=diff.map(d=>{const mo=window.modernName?modernName(d.e.n):'',what=VNOTE[d.e.n]?esc(VNOTE[d.e.n]):d.nt?esc('The KJV New Testament uses the Greek spelling of this Old Testament name. Most other versions write '+d.e.n+'.'):[cutS(d.e.br||d.e.bf||'',120),mo&&d.e.t==='l'?'Today: '+mo:''].filter(Boolean).map(esc).join('. ');
   return item(d.e.t==='l'?'Place':'Person',d.kw+(d.hard||d.other?' / '+(d.hard?d.words.filter(w=>w!==d.kw)[0]:d.other):''),what,d.found,d.words,d.hard,d.other)}).join('')
  +terms.map(t=>item('Word',t.lab,esc(t.why),t.found,t.words,t.hard,t.other)).join('');
 if(!items&&!same.length)return '';
 const miss=src.filter(s=>!s.t&&s.k!=='KJV'),key=miss.filter(s=>s.st==='key').map(s=>s.l),ld=miss.filter(s=>s.st==='load').map(s=>s.l),er=miss.filter(s=>s.st==='err').map(s=>s.l);
 const notes=[`Compared: <b>${got.map(s=>s.l).join(', ')}</b>.`,
  key.length?`${key.join(', ')} ${key.length>1?'need':'needs'} your own API.Bible key. Pick one under \u201CBible version\u201D above and paste the key once, then it is compared here too.`:'',
  ld.length?`Loading ${ld.join(', ')}\u2026`:'',er.length?`${er.join(', ')} could not be loaded (${er.length>1?'they need':'it needs'} internet).`:''].filter(Boolean).join(' ');
 return `<div class="dsx-blk bk-vers"><h5>Different names in other versions</h5><p class="vx-intro">Bible versions do not always use the same word for the same person, place or idea. This is how each version writes them in this verse.</p>${items||'<p class="vx-same">Every name in this verse is written the same way in the versions compared.</p>'}${items&&same.length?`<p class="vx-same"><b>Written the same in the versions compared:</b> ${[...new Set(same)].map(esc).join(', ')}</p>`:''}<p class="vx-note">${notes}</p></div>`};
function vDetail(b,c,v,nv,ev,ek){
 const nt=notes()[b+'.'+c+'.'+v]||'';
 const X=window.VDX&&KJ?VDX.html({b,c,v,nv,vt,dt,ev,ek,EV,KJ,WB,evs:chapEvents(b,c),cc:((window.CHAPINFO||{})[b]||[])[c-1],bi:(window.BOOKINFO||[])[b],redraw}):null,XL=XR&&XR[b+'.'+c+'.'+v]?XR[b+'.'+c+'.'+v].split(' ').map(tok):[];
 const what=ev?`<p class="dsx-big"><b>${esc(ev.t)}</b></p><p class="dp-m">${when(ev)}</p>${ev.who&&ev.who.length?`<div class="dsx-row"><small>Who</small>${chips(ev.who)}</div>`:''}${ev.at&&ev.at.length?`<div class="dsx-row"><small>Where</small>${chips(ev.at,1)}</div>`:''}
  <p class="dp-m">This event runs from ${esc(nm(ev.r[0][0],ev.r[0][1],ev.r[0][2],0))} to ${esc(nm(ev.r[1][0],ev.r[1][1],ev.r[1][2],0))}.</p>${ev.at&&ev.at.length?`<button class="dsx-lk" data-atle="${ek[0]}">${PIN} Show this event on the map</button>`:''}`
  :'<p>No single event is recorded for this verse.</p>';
 const what2=(ev?what:'')+(X?X.what:(ev?'':what));
 return `<div class="dsx-vd"><div class="dsx-vh"><small>${esc(nm(b,c,v))}</small><h4>What is happening here</h4></div>
 <div class="dsx-blk bk-what">${what2}</div>${vMap(b,c,v)}${vVers(b,c,v)}
 ${mhBlock(b,c,v)}
 ${X&&X.stand?`<div class="dsx-blk bk-stand"><h5>What stands out in this verse</h5>${X.stand}</div>`:''}${X&&X.flow?`<div class="dsx-blk bk-flow"><h5>How it fits with the verses around it</h5>${X.flow}</div>`:''}${X&&X.words?`<div class="dsx-blk bk-words"><h5>Word help</h5>${X.words}</div>`:''}
 <div class="dsx-blk bk-conn"><h5>Connected verses</h5>${X?VDX.web(b,c,v,XL):''}${refsHtml(b,c,v)}</div>${X?`<div class="dsx-blk bk-ask"><h5>Think about it</h5>${X.ask.map(q=>`<p class="vdx-ask">${esc(q)}</p>`).join('')}</div>`:''}
 ${X&&X.conc?`<div class="dsx-blk"><h5>Concordance: where these words appear</h5>${X.conc}</div>`:''}
 ${X&&X.comm?`<details class="dsx-blk vdx-cmd"><summary><h5 style="display:inline">More commentaries and word-study tools (opens browser)</h5></summary>${X.comm}</details>`:''}
 <div class="dsx-blk"><h5>My note on this verse</h5><textarea id="dpnote" data-nk="${b}.${c}.${v}" rows="3" placeholder="What stood out? What will you do about it?">${esc(nt)}</textarea></div>
 <div class="dsx-acts"><button class="dsx-lk" data-dp="vp"${v<=1?' disabled':''}>\u2039 Previous verse</button><button class="dsx-lk" data-dp="vn"${v>=nv?' disabled':''}>Next verse \u203A</button><button class="dsx-lk" data-dp="read">Open in Bible reader</button>${X?`<button class="dsx-lk" data-ov="${b}">Book overview</button>`:''}</div></div>`}

/* ---------- Wide screens: layout switch, side-by-side notes, study companion ---------- */
const layBtns=()=>`<div class="dsx-lay" role="group" aria-label="Page layout"><button data-dp="lay:p" class="${ST.sb?'':'on'}">Panel</button><button data-dp="lay:s" class="${ST.sb?'on':''}">Side by side</button></div>`;
const cutS=(s,n)=>{s=String(s||'');return s.length>n?s.slice(0,n-1).trim()+'\u2026':s};
const verseNames=(b,c,v,t)=>{const N=window.NM;if(!N||!N.ready||!N.ready())return[];const seen=new Set(),out=[];
 [...String(N.mark(b,c,v,t)).matchAll(/data-nm="([^"]+)"/g)].forEach(m=>String(m[1]).split(/[,\s]+/).forEach(x=>{const e=N.names(parseInt(x,10));if(e&&!seen.has(e.n)){seen.add(e.n);out.push(e)}}));return out};
const CN={};
const chapNames=(b,c,nv)=>{const k=b+'.'+c,none={pe:[],pl:[]},N=window.NM;if(CN[k])return CN[k];if(!N||!KJ)return none;
 if(!N.ready||!N.ready()){if(N.load&&!CN.ask){CN.ask=1;try{N.load(()=>redraw())}catch(e){}}return none}
 const pe=new Set(),pl=new Set();for(let v=1;v<=nv;v++)verseNames(b,c,v,vt(b,c,v)).forEach(e=>{if(e.t==='l')pl.add(e.n);else if(e.t==='p')pe.add(e.n)});
 return CN[k]={pe:[...pe],pl:[...pl]}};
const plainOf=(b,c,v)=>{const w=WB&&WB[b]&&WB[b].chapters[c-1];return w&&w[v-1]||''};
function tSide(b,c,nv,cc,evs){
 const F=ST.sbf,fl=[['pl','Plain words'],['pe','People'],['pc','Places'],['lk','Links']];
 let h='';
 for(let v=1;v<=nv;v++){
  const key=b+'.'+c+'.'+v,t=vt(b,c,v),low=t.toLowerCase(),ek=EV&&EV.v[key],ev=ek?EV.e[ek[0]]:null,sel=ST.vo&&ST.v===v,
   starts=ev&&ev.r[0][0]===b&&ev.r[0][1]===c&&ev.r[0][2]===v;
  const plain=F.pl?plainOf(b,c,v):'',
   ents=(F.pe||F.pc)?verseNames(b,c,v,t):[],
   pe=F.pe?ents.filter(e=>e.t==='p').map(e=>e.n).slice(0,5):[],
   at=F.pc?ents.filter(e=>e.t==='l').map(e=>e.n).slice(0,4):[],
   xl=F.lk&&XR&&XR[key]?XR[key].split(' ').length:0;
  if(starts)h+=`<div class="dsx-evh"><b>${esc(ev.t)}</b>${when(ev)?'<em>'+when(ev)+'</em>':''}</div>`;
  const note=(plain?`<p class="sn-pl"><small>In plain words</small>${esc(plain)}</p>`:'')+(pe.length?`<div class="sn-row"><small>People</small>${chips(pe)}</div>`:'')+(at.length?`<div class="sn-row"><small>Places</small>${chips(at,1)}</div>`:'')+(xl?`<button class="sn-lk" data-dp="tov:${v}">${xl} connected verse${xl===1?'':'s'}</button>`:'');
  h+=`<div class="dsx-sr${sel?' on':''}"><button class="dsx-vb" data-dp="vs:${v}" aria-expanded="${sel?'true':'false'}"><span class="dsx-vn">${v}</span><span class="dsx-vt${tamC()}">${esc(dt(b,c,v))}</span></button><div class="dsx-sn${note?'':' empty'}">${note}</div>${sel?`<div class="dsx-sd">${vDetail(b,c,v,nv,ev,ek)}</div>`:''}</div>`}
 return `<section class="card dsx-c dsx-read dsx-sbsc"><div class="dsx-tip"><div class="dsx-sf" role="group" aria-label="What to show beside each verse">${fl.map(([k,l])=>`<button data-dp="sf:${k}" aria-pressed="${F[k]?'true':'false'}" class="${F[k]?'on':''}">${l}</button>`).join('')}</div>${layBtns()}</div>${h}</section>`}

const ERAS=['Creation','Patriarchs','Exodus','Kings','Exile','Return','Jesus','Church'];
const eraOf=(b,c)=>b===0?(c<=11?0:1):b===17?1:b<=4?2:(b<=13||(b>=18&&b<=22)||(b>=27&&b<=35))?3:(b>=23&&b<=26)?4:(b===14||b===15||b===16||(b>=36&&b<=38))?5:(b>=39&&b<=42)?6:7;
const SW=new Set('the and that with have this from they them were unto shall which their there thou thee thy his her him she was for are not but all out upon into when then than also ye you your our who whom what will would should could may let one any hath doth saith said say yet its been had has did now these those over after before because therefore every other more thine mine himself themselves about while where whose very much many most such only both each own same'.split(' '));
const stm=w=>w.replace(/(eth|est|ing|ed|es|s|e)$/,'');
const sigs=t=>(String(t).toLowerCase().match(/[a-z]+/g)||[]).filter(w=>w.length>3&&!SW.has(w)).map(stm).filter(w=>w.length>2);
/* The key verse is the verse whose words best match the chapter summary. */
function keyVerse(b,c,nv,cc){if(!cc||!cc[0])return 0;const S=new Set(sigs(cc[0]));if(S.size<3)return 0;
 const V=[],df={};for(let v=1;v<=nv;v++){const u=new Set(sigs(vt(b,c,v)));V.push(u);u.forEach(w=>{df[w]=(df[w]||0)+1})}
 let best=0,bv=0;for(let v=1;v<=nv;v++){const u=V[v-1];if(u.size<3)continue;let sc=0,h=0;u.forEach(w=>{if(S.has(w)){h++;sc+=1/Math.sqrt(df[w])}});if(h<2)continue;sc=sc/Math.pow(Math.max(u.size,8),0.35);if(sc>best){best=sc;bv=v}}
 return bv}
const THEMES=[['Kingdom of God',/kingdom of (god|heaven)/],['Power',/\bpower|\bking\b|\bkingdom|\bruler?\b|\bthrone|\bempire|\bauthority|\bdecree/],['Pride',/\bpride|\bproud|\bboast|\barrogan/],['Honor and shame',/\bhonou?r|\bshame|\bdignity|\bhumiliat|\bdisgrace/],['Hidden providence',/behind the scenes|\bquiet|\bhidden|\bprovidence|\bunseen|never named/],
['Faith and trust',/\bfaith|\btrust|\bbelie|\brely/],['Promise and covenant',/\bpromise|\bcovenant/],['Sin and forgiveness',/\bsin\b|\bsins\b|\brepent|\bforgiv|\bconfess|\bguilt|\btransgress/],['Prayer',/\bpray|\bpetition/],['Worship and praise',/\bworship|\bpraise|\bsing|\bthank|\bsacrifice|\btemple|\baltar/],
['Judgment',/\bjudg|\bwrath|\bpunish|\bdestroy|\bcurse|\bplague/],['Mercy and grace',/\bmercy|\bgrace|\bcompassion/],['Obedience',/\bobey|\bobedien|\bdisobey|\blaw of|\bcommandments?\b/],['Conflict and war',/\bwar\b|\bbattle|\bfight|\benem(y|ies)|\barmy|\barmies|\bsiege/],
['Hardship',/\bfamine|\bhunger|\bdrought|\bsuffer|\baffliction|\bpersecut|\btrial|\bgrief|\bmourn/],['Miracles and signs',/\bmiracle|\bheal|\bsigns?\b|\bwonder/],['Love',/\blove/],['Wisdom',/\bwisdom|\bwise\b|\bfool|\bprudent/],['Rescue and hope',/\brescue|\bdeliver|\bsave[sd]?\b|\bsalvation|\bhope|\bredeem/],
['Family',/\bfamily|\bfather|\bmother|\bdaughter|\bmarriage|\bwife|\bhusband|\bbrother|\bsister|\bhousehold/],['Fear of God',/fear of (the )?(lord|god)|\breverence/],['Journey',/\bjourney|\btravel|\bexodus|\bwander|\bmigrat/]];
const TCOL=[['#F3F1FA','#5B49B5'],['#FDEBEF','#B23A5A'],['#E5F4EC','#1F7A4D'],['#FFF3DC','#8A5E00']];
const themesOf=(cc,why)=>{const t=((cc&&cc[0])||'')+' '+(why||'')+' '+(((cc&&cc[1])||[]).map(x=>x[1]).join(' ')),low=t.toLowerCase();
 return THEMES.map(([l,re],i)=>{const m=low.match(new RegExp(re.source,'g'));return{l,n:m?m.length:0,i}}).filter(x=>x.n).sort((a,z)=>z.n-a.n||a.i-z.i).slice(0,4).map(x=>x.l)};
function tGlance(b,c,nv,cc,why,bi,evs,state){
 const ss=cc&&cc[0]?String(cc[0]).split(/(?<=[.!?])\s+/).filter(Boolean):[];
 const lead=cc?(ss.length>3?`<p class="gl-lead">${esc(ss.slice(0,3).join(' '))}</p><details class="gl-more"><summary>Read the full summary</summary><p>${esc(ss.slice(3).join(' '))}</p></details>`:`<p class="gl-lead">${esc(ss.join(' '))}</p>`):loadingP(state);
 const e0=evs.find(x=>x.o.y),yr=e0?e0.o.y:'',ei=eraOf(b,c);
 const chars=(cc&&cc[1])||[],at=new Set();evs.forEach(x=>(x.o.at||[]).forEach(a=>at.add(a)));chapNames(b,c,nv).pl.forEach(a=>at.add(a));
 const ppl=chars.length?`<div class="gl-ppl">${chars.map(ch=>`<div class="gl-p"><span class="dsx-av">${esc((ch[0]||'?')[0])}</span><div><b>${esc(ch[0])}</b><small>${esc(cutS(ch[1],90))}</small></div></div>`).join('')}</div>`:'';
 const ws=why?String(why).split(/(?<=[.!?])\s+/).filter(Boolean).slice(0,2).join(' '):'';
 const sec=(t,x)=>x?`<section class="card dsx-c"><h4 class="gl-h">${t}</h4>${x}</section>`:'';
 const kv=keyVerse(b,c,nv,cc),th=themesOf(cc,why),read=typeof rcv==='function'&&rcv(b,c-1);
 const kvh=kv?`<button class="gl-kv" data-dp="tov:${kv}" aria-label="Open ${esc(nm(b,c,kv))}"><small>Key verse \u00B7 ${esc(nm(b,c,kv))}</small><q>${esc(cutS(dt(b,c,kv),230))}</q><em>The verse that best matches the chapter summary</em></button>`:'';
 const thh=th.length?`<div class="gl-th" aria-label="Themes">${th.map((t,i)=>`<span style="background:${TCOL[i%4][0]};color:${TCOL[i%4][1]}">${esc(t)}</span>`).join('')}</div>`:'';
 return `<section class="card dsx-c"><h3 class="dsx-h">Chapter at a glance</h3>${lead}</section>`
  +sec('Where this sits in the Bible story',`<div class="gl-eras">${ERAS.map((n,i)=>`<span class="${i===ei?'on':''}">${n}</span>`).join('')}</div><p class="gl-here">You are here: ${esc(ERAS[ei])}${yr?' \u2022 '+esc(yr):''}</p>${ctxHtml(b,c)}`)
  +sec('People in this chapter',ppl)
  +sec('Why it matters',ws?`<p>${esc(ws)}</p>`:'')
  +sec('Places',at.size?`<div>${[...at].map(a=>`<span class="dp-chip pl">${PIN} ${esc(a)}</span>`).join('')}</div><div class="dsx-acts"><button class="dsx-lk" data-dp="cmap">${PIN} Map of this chapter</button></div>`:'')
  +kvh+thh
  +`<div class="gl-act"><button class="gl-b1" data-cg="open">Open chapter guide</button><button class="gl-b2${read?' done':''}" data-dp="mread">${read?'\u2713 Read':'Mark as read'}</button><button class="gl-b2" data-dp="addnote">Add note</button></div>`}
const PT=[['verse','Verse'],['chapter','Chapter'],['notes','My notes']];
function sidePanel(b,c,nv,cc,why,bi,evs,state){
 const pt=PT.some(x=>x[0]===ST.pt)?ST.pt:'chapter';let inner='';
 if(pt==='verse'){if(ST.vo){const key=b+'.'+c+'.'+ST.v,ek=EV&&EV.v[key],ev=ek?EV.e[ek[0]]:null;inner=vDetail(b,c,ST.v,nv,ev,ek)}
  else inner='<section class="card dsx-c"><p class="dp-m">Tap a verse in the text to see what is happening in it, who and where, and the verses it connects to.</p></section>'}
 else if(pt==='notes')inner=tNotes(b,c);
 else inner=tGlance(b,c,nv,cc,why,bi,evs,state);
 return `<div class="dsx-pp" role="tablist" aria-label="Study companion">${PT.map(([k,l])=>`<button role="tab" class="${k===pt?'on':''}" aria-selected="${k===pt}" data-dp="pt:${k}">${l}</button>`).join('')}</div>${inner}`}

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
  rows+=`<details class="dsx-ld"><summary><span class="dsx-vn">${v}</span><span class="dsx-lt${tamC()}">${esc(dt(b,c,v))}</span><em>${A.length}</em></summary><div class="dsx-lb">${A.slice(0,8).map(o=>`<button class="dp-x" data-dp="go:${o.k}"><b>${esc(nm(o.b,o.c,o.v,o.v2))}</b><span>${esc(tx(o))}</span></button>`).join('')}${A.length>8?`<p class="dp-m">${A.length-8} more are shown when you open the verse in Verse by verse.</p>`:''}<button class="dsx-lk" data-dp="tov:${v}">Open this verse</button></div></details>`}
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
 <section class="card dsx-c">${h('Mind map of one verse')}<div class="dp-row"><select data-mmv aria-label="Verse">${Array.from({length:nv},(_,i)=>`<option value="${i+1}"${i+1===v?' selected':''}>Verse ${i+1}</option>`).join('')}</select></div><p class="dp-m${tamC()}" style="margin-top:0">${esc(dt(b,c,v))}</p>${verseMap}</section>
 ${bookMap?`<section class="card dsx-c">${h('Mind map of '+esc(BIB[b][0]))}${bookMap}</section>`:''}`}

/* ---------- main view ---------- */
views.deep=()=>{
 load();warm=0;wv=0;
 if(KJ===false)return `<div class="card"><p>The Bible text could not be loaded. Check your connection and reopen this tab.</p></div>`;
 if(!KJ)return `<div class="card"><p class="dp-m">Loading the Bible and study data\u2026</p></div>`;
 ST.b=Math.min(Math.max(0,ST.b|0),BIB.length-1);const nc=BIB[ST.b][1];ST.c=Math.min(Math.max(1,ST.c|0),nc);
 const nv=(KJ[ST.b].chapters[ST.c-1]||[]).length||1;ST.v=Math.min(Math.max(1,ST.v|0),nv);
 if(!TABS.some(t=>t[0]===ST.t))ST.t='verses';
 const{b,c}=ST,ci=chap(b),cc=ci&&ci[c-1],bi=(window.BOOKINFO||[])[b],state=cl[b],
  why=cc&&typeof cc[2]==='string'&&cc[2]?cc[2]:(((window.CHAPWHY||{})[b]||{})[c]||''),evs=chapEvents(b,c);
 const chars=cc&&cc[1]||[],who=new Set(),at=new Set();evs.forEach(x=>{(x.o.who||[]).forEach(w=>who.add(w));(x.o.at||[]).forEach(a=>at.add(a))});
 const people=chars.length+[...who].filter(w=>!chars.some(ch=>same(ch[0],w))).length;chapNames(b,c,nv).pl.forEach(a=>at.add(a));
 const stat=(n,l)=>`<div><b>${n}</b><span>${l}</span></div>`;
 const opts=(n,sel,f)=>Array.from({length:n},(_,i)=>`<option value="${i+1}"${i+1===sel?' selected':''}>${f?f(i+1):i+1}</option>`).join('');
 const first=b===0&&c===1,last=b===BIB.length-1&&c===nc;
 const hero=`<div class="dsx-hero"><div class="dsx-eb">${esc(bi?bi[2]:'Deep Study')}${bi&&bi[0]?' \u2022 '+esc(bi[0]):''}</div>
  <h2 class="dsx-t">${esc(BIB[b][0])} <span>${c}</span></h2><div class="dsx-s">Chapter ${c} of ${nc} \u2022 ${nv} verse${nv===1?'':'s'}</div>
  <div class="dsx-pick"><select data-dp="b" aria-label="Book">${BIB.map((x,i)=>`<option value="${i}"${i===b?' selected':''}>${esc(x[0])}</option>`).join('')}</select><select data-dp="c" aria-label="Chapter">${opts(nc,c,x=>'Chapter '+x)}</select></div>
  <div class="dsx-nav"><button data-dp="pc"${first?' disabled':''}>\u2039 Previous chapter</button><button data-dp="nc"${last?' disabled':''}>Next chapter \u203A</button></div>
  <div class="dsx-stats">${stat(nv,'Verses')}${stat(evs.length,'Events')}${stat(people,'People')}${stat(at.size,'Places')}</div></div>
  <div class="dsx-tabs" role="tablist">${TABS.map(([k,l])=>`<button role="tab" class="${k===ST.t?'on':''}" aria-selected="${k===ST.t}" data-dp="tab:${k}">${l}</button>`).join('')}</div>${ST.t==='verses'||ST.t==='links'||ST.t==='mind'?vbar(b,c):''}`;
 const two=wide()&&ST.t==='verses';
 let body='';
 switch(ST.t){
  case 'mind':body=tMind(b,c,nv,cc,evs,bi);break;
  case 'verses':body=two&&ST.sb?tSide(b,c,nv,cc,evs):tVerses(b,c,nv,evs,two);break;
  case 'people':body=tPeople(cc,evs,state);break;
  case 'places':body=tPlaces(b,c,evs);break;
  case 'links':body=tLinks(b,c,nv);break;
  case 'time':body=tTime(b,c,evs);break;
  case 'book':body=tBook(b,c,bi);break;
  case 'notes':body=tNotes(b,c);break;
  default:body=tOver(b,c,nv,cc,why,bi,evs,state)}
 const side=two&&!ST.sb?sidePanel(b,c,nv,cc,why,bi,evs,state):'';
 return `<div class="dsx${two?' dsx-two':''}${two&&ST.sb?' dsx-sbs':''}">${hero}${side?`<div class="dsx-cols"><div class="dsx-main">${body}</div><aside class="dsx-side" aria-label="Study companion">${side}</aside></div>`:body}</div>`};

/* ---------- events ---------- */
document.addEventListener('change',e=>{const mv=e.target.closest&&e.target.closest('select[data-mmv]');if(mv){ST.v=+mv.value;save();render();return}
const t=e.target.closest&&e.target.closest('select[data-dp]');if(!t)return;const a=t.dataset.dp,n=+t.value;
 if(a==='b'){ST.b=n;ST.c=1}else ST.c=n;ST.v=1;ST.vo=0;ST.pt='chapter';ST.xall=0;save();render()});
document.addEventListener('input',e=>{const t=e.target;if(!t||t.id!=='dpnote'||!t.dataset.nk)return;const n=notes(),k=t.dataset.nk;n[k]=t.value;if(!t.value)delete n[k];try{localStorage.setItem('cairn-deepnotes',JSON.stringify(n))}catch(x){}});
const toTabs=()=>{const el=document.querySelector('.dsx-tabs');el&&el.scrollIntoView&&el.scrollIntoView({block:'start'})};
const toVerse=()=>{const el=document.querySelector('.dsx-vr.on,.dsx-sr.on');el&&el.scrollIntoView&&el.scrollIntoView({block:el.classList.contains('dsx-sr')?'start':'center'})};
const stepChap=d=>{let{b,c}=ST;c+=d;if(c<1){if(b<=0)return;b--;c=BIB[b][1]}else if(c>BIB[b][1]){if(b>=BIB.length-1)return;b++;c=1}
 ST.b=b;ST.c=c;ST.v=1;ST.vo=0;ST.pt='chapter';ST.xall=0;save();render();scrollTo&&scrollTo({top:0})};
const stepVerse=d=>{const nv=KJ[ST.b].chapters[ST.c-1].length,v=ST.v+d;if(v<1||v>nv)return;ST.v=v;ST.vo=1;ST.pt='verse';ST.xall=0;save();render();toVerse()};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('button[data-dp]');if(!t||!KJ||t.disabled)return;const a=t.dataset.dp;
 if(a==='pc')stepChap(-1);else if(a==='nc')stepChap(1);
 else if(a==='vp')stepVerse(-1);else if(a==='vn')stepVerse(1);
 else if(a==='xall'){ST.xall=ST.xall?0:1;save();render()}
 else if(a.startsWith('ver:')){const x=X();if(x&&x.setVer){x.setVer(a.slice(4));save();render()}}
 else if(a==='cmap'){window.ATL&&ATL.chapter(ST.b,ST.c)}
 else if(a==='read'){window.NM&&NM.cfg&&NM.cfg.go&&NM.cfg.go(ST.b,ST.c,ST.v)}
 else if(a==='mread'){if(typeof rcs==='function'){rcs(ST.b,ST.c-1,1);save();render()}}
 else if(a==='addnote'){ST.pt='notes';save();render();setTimeout(()=>{const t=document.getElementById('dpnote');t&&t.focus&&t.focus()},60)}
 else if(a.startsWith('pt:')){ST.pt=a.slice(3);save();render()}
 else if(a.startsWith('lay:')){ST.sb=a==='lay:s'?1:0;save();render()}
 else if(a.startsWith('sf:')){const k=a.slice(3);ST.sbf[k]=ST.sbf[k]?0:1;save();render()}
 else if(a.startsWith('tab:')){ST.t=a.slice(4);save();render();toTabs()}
 else if(a.startsWith('ch:')){ST.c=+a.slice(3);ST.v=1;ST.vo=0;ST.pt='chapter';ST.t='verses';ST.xall=0;save();render();scrollTo&&scrollTo({top:0})}
 else if(a.startsWith('vs:')){const v=+a.slice(3);ST.vo=ST.vo&&ST.v===v?0:1;ST.v=v;ST.pt=ST.vo?'verse':'chapter';ST.xall=0;save();render();ST.vo&&toVerse()}
 else if(a.startsWith('tov:')){ST.v=+a.slice(4);ST.vo=1;ST.pt='verse';ST.t='verses';ST.xall=0;save();render();toVerse()}
 else if(a.startsWith('go:')){const o=tok(a.slice(3));ST.b=o.b;ST.c=o.c;ST.v=o.v;ST.vo=1;ST.pt='verse';ST.t='verses';ST.xall=0;save();render();toVerse()}});
window.addEventListener('mmgo',e=>{const[b,c,v]=e.detail;ST.b=b;ST.c=c;ST.v=v;ST.vo=1;ST.pt='verse';ST.t='verses';ST.xall=0;save();if(typeof tab!=='undefined'&&tab!=='deep')tab='deep';render(true)});
window.DEEPX={get ST(){return ST},save,kv:keyVerse,about:()=>{if(!KJ)return '';const bi=(window.BOOKINFO||[])[ST.b];if(!bi)return '';const d=document.createElement('div');d.innerHTML=tBook(ST.b,ST.c,bi);const x=d.querySelector('section');return x?x.outerHTML:''}};
})();