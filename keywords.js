// Key-word tracker: track words, see every place they repeat (chapter / book / Bible, from the offline KJV),
// highlight them in the reader, and colour the words that carry an argument (but, therefore, so that...).
(()=>{
const W=window,D=document,$=(s,r)=>(r||D).querySelector(s),$$=(s,r)=>[...(r||D).querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const X=()=>W.STUDYX,DX=()=>W.DEEPX;
const BIBN=()=>(typeof BIB!=='undefined'&&BIB[0]&&BIB[0][0]?BIB.map(b=>b[0]):[]);
const persist=()=>{try{save()}catch(e){}};
const MAXW=12,COLORS=8;
// ---------- state ----------
function st(){const S=X().ST;S.kw=S.kw||{};const k=S.kw;if(!Array.isArray(k.w))k.w=[];if(!k.sc)k.sc='c';return k}
const ready=()=>!!(W.STUDYX&&W.STUDYX.ST);
// ---------- words ----------
const TA=/[\u0B80-\u0BFF]/,isTa=w=>TA.test(w),tnorm=w=>w.replace(/\u0BCD$/,'');
const WORDRE=/[A-Za-z]+(?:['\u2019][A-Za-z]+)*|[\u0B80-\u0BFF]+/g;
function stem(w){w=w.toLowerCase().replace(/['\u2019]s$/,'').replace(/['\u2019]/g,'');if(isTa(w))return tnorm(w);if(w.length<4)return w;
 if(/ies$/.test(w)&&w.length>4)w=w.slice(0,-3)+'y';else if(/(ss|us|is)$/.test(w)){}
 else if(/eth$/.test(w)&&w.length>5)w=w.slice(0,-3);else if(/ing$/.test(w)&&w.length>5)w=w.slice(0,-3);
 else if(/ed$/.test(w)&&w.length>4)w=w.slice(0,-2);else if(/es$/.test(w)&&w.length>4)w=w.slice(0,-2);else if(/s$/.test(w)&&w.length>3)w=w.slice(0,-1);
 w=w.replace(/e$/,'');if(/([bdglmnprt])\1$/.test(w)&&w.length>3)w=w.slice(0,-1);return w}
const TSTOP=new Set('அவர் அவன் அவள் அவர்கள் அது இது அந்த இந்த என்று என்றார் என்றான் என்றாள் ஆனால் மற்றும் நீங்கள் உங்கள் அவருடைய அவனுடைய நான் நீர் உன்னை என்னை எனக்கு உனக்கு அவர்களுக்கு அவருக்கு அவனுக்கு ஒரு இரு மேலும் ஆகிய ஆகவே அப்பொழுது அப்போது'.split(' ').map(tnorm));
const STOP=new Set('having the and of to in that he his him they them it is was for a unto shall thou thee thy thine be i you my me with as not but by said which had have this are from on at or all their there were we us our an so then now when if what who whom whose will would should could may might can do did done doth hath hast art ye your yours these those been being am has her she hers its also than into upon out up down over very more most much many some any one two no nor yet again every each other such shall came come went go gone let made make say saith spake spoke told tell took take give gave put set see saw seen know knew men man behold thereof therefore wherefore because whether while where here how why only own even just still before after through against between without within among'.split(' '));
// ---------- word indexes: KJV and Tamil are whole-Bible and offline; NLT and NIV cover the chapters opened so far ----------
const IDXS={},SRCN={kjv:'KJV',tam:'\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD',nlt:'NLT',niv:'NIV',nkjv:'NKJV',gnt:'GNT'},PARTIAL=new Set(['nlt','niv','nkjv','gnt']);
function index(src){src=src||'kjv';const x=X();if(!x)return null;const K=src==='kjv'?x.kjv():src==='tam'?x.tam():x.vdata(src.toUpperCase());if(!K)return null;
 const n0=PARTIAL.has(src)?x.vcount(src.toUpperCase()):0,o=IDXS[src];if(o&&o.n0===n0)return o;
 const map=new Map(),B=[],C=[],V=[],cs={},ce={},bs=[];let id=0;
 for(let b=0;b<66;b++){bs[b]=id;const bk=K[b];if(!bk||!bk.chapters)continue;
  bk.chapters.forEach((ch,ci)=>{if(!ch)return;cs[b+':'+(ci+1)]=id;ch.forEach((t,vi)=>{B.push(b);C.push(ci+1);V.push(vi+1);let m;WORDRE.lastIndex=0;while((m=WORDRE.exec(t||''))){const s=stem(m[0]);let a=map.get(s);if(!a)map.set(s,a=[]);a.push(id)}id++});ce[b+':'+(ci+1)]=id})}
 bs[66]=id;return IDXS[src]={map,B,C,V,cs,ce,bs,n:id,K,src,n0,pc:new Map()}}
const lower=(a,v)=>{let lo=0,hi=a.length;while(lo<hi){const m=(lo+hi)>>1;if(a[m]<v)lo=m+1;else hi=m}return lo};
function range(I,b,c,sc){if(sc==='w')return[0,I.n];if(sc==='b')return[I.bs[b],I.bs[b+1]];const k=b+':'+c,s=I.cs[k];if(s===undefined)return[0,0];return[s,I.ce[k]]}
// every position of a word. A Tamil word matches every ending of its root (the Tamil Bible says தேவன், தேவனுடைய, தேவனை ...), so it is a prefix search.
function all(I,key){if(!isTa(key))return I.map.get(key)||[];let r=I.pc.get(key);if(r)return r;if(!I.keys)I.keys=[...I.map.keys()].sort();const ks=I.keys;r=[];for(let i=lower(ks,key);i<ks.length&&ks[i].startsWith(key);i++){const a=I.map.get(ks[i]);for(let j=0;j<a.length;j++)r.push(a[j])}r.sort((p,q)=>p-q);I.pc.set(key,r);return r}
function ids(I,key,b,c,sc){const a=all(I,key),[s,e]=range(I,b,c,sc);return a.slice(lower(a,s),lower(a,e))}
const hitW=(tok,key)=>isTa(key)?(isTa(tok)&&tnorm(tok.toLowerCase()).startsWith(key)):stem(tok)===key;
// which text a tracked word is counted in: Tamil words always use the Tamil Bible; English words follow the chosen text, or the version being read
const readSrc=()=>{const v=(X().ST||{}).ver;return v==='TAM'?'tam':v==='NLT'?'nlt':(v==='NIV'||v==='NKJV'||v==='GNT')?v.toLowerCase():'kjv'};
const srcOf=(key,k)=>{if(isTa(key))return 'tam';const s=k.src&&k.src!=='auto'?k.src:readSrc();return s==='tam'?'kjv':s};
// where am I reading?
function cur(){const x=X(),d=DX();let on=false;try{on=typeof tab!=='undefined'&&tab==='deep'&&d&&d.ST}catch(e){}return on?{b:d.ST.b,c:d.ST.c}:{b:x.ST.bk,c:x.ST.ch}}
// ---------- suggestions: words that repeat in this chapter ----------
function suggest(I,b,c){const [s,e]=range(I,b,c,'c'),cnt=new Map(),surf=new Map(),ta=I.src==='tam';const k=st(),have=new Set(k.w.map(w=>w.k));
 for(let id=s;id<e;id++){const t=I.K[b].chapters[c-1][I.V[id]-1];let m;WORDRE.lastIndex=0;while((m=WORDRE.exec(t))){const low=m[0].toLowerCase();if(low.length<(ta?5:3)||STOP.has(low))continue;const sm=stem(m[0]);if(STOP.has(sm)||TSTOP.has(sm)||have.has(sm))continue;cnt.set(sm,(cnt.get(sm)||0)+1);const f=surf.get(sm)||new Map();f.set(m[0],(f.get(m[0])||0)+1);surf.set(sm,f)}}
 const need=e-s>25?3:2;return[...cnt.entries()].filter(([,n])=>n>=need).sort((a,b2)=>b2[1]-a[1]).slice(0,10).map(([sm,n])=>{const f=[...surf.get(sm).entries()].sort((a,b2)=>b2[1]-a[1])[0][0];return{k:sm,d:f.replace(/^[a-z]/,ch=>/[A-Z]/.test(f[0])?ch.toUpperCase():ch),n}})}
// ---------- add / remove ----------
function add(word,display){const k=st();const raw=String(word||'').trim().split(/\s+/)[0].replace(/^[^A-Za-z\u0B80-\u0BFF]+|[^A-Za-z\u0B80-\u0BFF'\u2019]+$/g,'');if(raw.length<2){toast('Type a single word to track.');return false}
 const sm=stem(raw);if(k.w.some(w=>w.k===sm)){k.ex=sm;return false}if(k.w.length>=MAXW){toast('You can track up to '+MAXW+' words. Remove one first.');return false}
 const used=new Set(k.w.map(w=>w.c));let c=0;while(used.has(c)&&c<COLORS)c++;if(c>=COLORS)c=k.w.length%COLORS;
 k.w.push({k:sm,d:display||raw,c});k.ex=sm;persist();return true}
function remove(key){const k=st();k.w=k.w.filter(w=>w.k!==key);if(k.ex===key)k.ex=null;persist()}
// ---------- highlighting in the reader ----------
const SKIP='sup,.vn,.vnm,.vnl,.vnq,.vnqd,.vnqrow,.vnta,.tn,.tn-ref,.footnote,h1,h2,h3,h4,h5,.phd,a,button,script,style,mark.kwm,mark.kwc,textarea,input';
const CONN=[['but','co'],['yet','co'],['nevertheless','co'],['notwithstanding','co'],['howbeit','co'],['however','co'],['although','co'],['though','co'],['whereas','co'],['nonetheless','co'],
 ['therefore','re'],['wherefore','re'],['thus','re'],['hence','re'],['consequently','re'],['so then','re'],
 ['because','ra'],['for','ra*'],['for this cause','ra'],['for this reason','ra'],
 ['so that','pu'],['in order that','pu'],['in order to','pu'],['to the end that','pu'],
 ['if','if'],['unless','if'],['except','if']].map(([p,t])=>({w:p.split(' '),t:t.replace('*',''),cl:t.endsWith('*')})).sort((a,b)=>b.w.length-a.w.length);
const CONNT={co:'Contrast',re:'Result',ra:'Reason',pu:'Purpose','if':'Condition'};
function marksFor(text,keys,tam,conn){const toks=[];let m;WORDRE.lastIndex=0;while((m=WORDRE.exec(text)))toks.push({s:m.index,e:m.index+m[0].length,l:m[0].toLowerCase(),r:m[0]});
 const out=[];
 const ta=keys._ta||(keys._ta=[...keys.keys()].filter(isTa));
 toks.forEach(t=>{let k;if(isTa(t.l)){const n=tnorm(t.l);for(let i=0;i<ta.length;i++)if(n.startsWith(ta[i])){k=keys.get(ta[i]);break}}else k=keys.get(stem(t.r));if(k!==undefined)out.push({s:t.s,e:t.e,k})});
 if(conn&&!tam){for(let i=0;i<toks.length;i++){let hit=null;for(const p of CONN){const n=p.w.length;if(i+n>toks.length)continue;let ok=true;for(let j=0;j<n;j++)if(toks[i+j].l!==p.w[j]){ok=false;break}if(!ok)continue;for(let j=0;j<n-1;j++)if(!/^\s+$/.test(text.slice(toks[i+j].e,toks[i+j+1].s))){ok=false;break}if(!ok)continue;
   if(p.cl){const pre=text.slice(0,toks[i].s).replace(/\s+$/,'');if(!(pre===''||/[,;:.!?\u2014\u201C\u2018"(]$/.test(pre)))continue}hit={p,n};break}
  if(hit){const s=toks[i].s,e=toks[i+hit.n-1].e,ex=out.find(o=>o.s===s&&o.e===e);if(ex)ex.cn=hit.p.t;else if(!out.some(o=>o.s<e&&o.e>s))out.push({s,e,cn:hit.p.t});i+=hit.n-1}}}
 return out.sort((a,b)=>a.s-b.s)}
function unwrap(sc){$$('mark.kwm,mark.kwc',sc).forEach(m=>{m.replaceWith(D.createTextNode(m.textContent))});sc.normalize()}
function wrap(sc,keys,conn){const tam=sc.classList.contains('tam'),w=D.createTreeWalker(sc,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeValue.trim()&&!(n.parentElement&&n.parentElement.closest(SKIP))?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}),nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(n=>{const t=n.nodeValue,r=marksFor(t,keys,tam,conn);if(!r.length)return;const f=D.createDocumentFragment();let p=0;
  r.forEach(x=>{if(x.s>p)f.appendChild(D.createTextNode(t.slice(p,x.s)));const mk=D.createElement('mark');mk.textContent=t.slice(x.s,x.e);
   if(x.k!==undefined){mk.className='kwm k'+x.k.c;mk.dataset.kw='w:'+x.k.k;mk.title='Tracked word \u2014 tap to see every place it appears'}
   if(x.cn){mk.className=(mk.className?mk.className+' ':'')+'kwc kc-'+x.cn;if(x.k===undefined)mk.title=CONNT[x.cn]+' word'}
   f.appendChild(mk);p=x.e});
  if(p<t.length)f.appendChild(D.createTextNode(t.slice(p)));n.replaceWith(f)})}
let busy=false,timer=0,mo=null;
function apply(){if(!ready())return;const k=st(),conn=!!k.conn,sig=JSON.stringify([k.w.map(w=>w.k+w.c),conn]);busy=true;
 try{const keys=new Map();k.w.forEach(w=>keys.set(w.k,w));$$('#view .scr').forEach(sc=>{const key=sig+'|'+sc.textContent.length;if(sc.dataset.kws===key)return;unwrap(sc);if(k.w.length||conn)wrap(sc,keys,conn);sc.dataset.kws=sig+'|'+sc.textContent.length})}
 finally{if(mo)mo.takeRecords();busy=false}}
const schedule=()=>{if(busy)return;clearTimeout(timer);timer=setTimeout(apply,40)};
function refresh(){$$('#view .scr').forEach(s=>{delete s.dataset.kws});apply();if(W.NAVDOCK&&NAVDOCK.refresh)NAVDOCK.refresh()}
// ---------- the Guide tab ----------
const BK=()=>BIBN();
const refTxt=(I,id)=>BK()[I.B[id]]+' '+I.C[id]+':'+I.V[id];
function snippet(I,id,sm){const t=I.K[I.B[id]].chapters[I.C[id]-1][I.V[id]-1];let out='',p=0,m;WORDRE.lastIndex=0;const hits=[];while((m=WORDRE.exec(t)))if(hitW(m[0],sm))hits.push([m.index,m.index+m[0].length]);
 let a=0,z=t.length;if(t.length>170&&hits.length){a=Math.max(0,hits[0][0]-70);z=Math.min(t.length,a+170);if(a>0){const sp=t.indexOf(' ',a);if(sp>-1&&sp<hits[0][0])a=sp+1}}
 hits.forEach(h=>{if(h[1]<=a||h[0]>=z)return;out+=esc(t.slice(Math.max(a,p),h[0]))+'<b>'+esc(t.slice(h[0],h[1]))+'</b>';p=h[1]});out+=esc(t.slice(Math.max(a,p),z));return(a>0?'\u2026':'')+out+(z<t.length?'\u2026':'')}
function forms(I,list,sm){const f=new Map();list.slice(0,500).forEach(id=>{const t=I.K[I.B[id]].chapters[I.C[id]-1][I.V[id]-1];let m;WORDRE.lastIndex=0;while((m=WORDRE.exec(t)))if(hitW(m[0],sm)){const l=m[0].toLowerCase();f.set(l,(f.get(l)||0)+1)}});return[...f.entries()].sort((a,b)=>b[1]-a[1]).slice(0,6)}
let LIM=40;
function detail(I,w,here){const k=st(),sc=k.sc,list=ids(I,w.k,here.b,here.c,sc),uniq=[...new Set(list)];const names=BK();
 const pills=[['c','This chapter'],['b','This book'],['w','Whole Bible']].map(([v,l])=>`<button type="button" class="kwpill${sc===v?' on':''}" data-kw="sc:${v}">${l}</button>`).join('');
 let bars='';
 if(sc==='b'){const nch=BIB[here.b][1],cnt=new Array(nch).fill(0);list.forEach(id=>cnt[I.C[id]-1]++);const mx=Math.max(1,...cnt);
  bars=`<div class="kwbars" role="img" aria-label="Where the word appears, chapter by chapter">${cnt.map((n,i)=>`<button type="button" class="kwbar${i+1===here.c?' now':''}${n?'':' z'}" data-sx="ref:${here.b}:${i+1}:0" title="${names[here.b]} ${i+1}: ${n}\u00D7" style="--h:${Math.max(n?8:2,Math.round(n/mx*100))}%"></button>`).join('')}</div><div class="kwbarlbl mute small"><span>${names[here.b]} 1</span><span>Bars show each chapter \u2014 tap one to open it</span><span>${nch}</span></div>`}
 else if(sc==='w'){const cnt=new Array(66).fill(0);list.forEach(id=>cnt[I.B[id]]++);const mx=Math.max(1,...cnt);
  bars=`<div class="kwbars" role="img" aria-label="Where the word appears, book by book">${cnt.map((n,i)=>`<button type="button" class="kwbar${i===here.b?' now':''}${n?'':' z'}" data-sx="ref:${i}:1:0" title="${names[i]}: ${n}\u00D7" style="--h:${Math.max(n?8:2,Math.round(n/mx*100))}%"></button>`).join('')}</div><div class="kwbarlbl mute small"><span>Genesis</span><span>Bars show each book \u2014 tap one to open it</span><span>Revelation</span></div>`}
 const fm=forms(I,uniq,w.k),show=uniq.slice(0,LIM);
 const rows=show.map(id=>`<button type="button" class="kwocc" data-sx="ref:${I.B[id]}:${I.C[id]}:${I.V[id]}"><span class="kwref">${esc(refTxt(I,id))}</span><span class="kwsn">${snippet(I,id,w.k)}</span></button>`).join('');
 return `<div class="kwdet"><div class="kwpills">${pills}</div>${fm.length?`<p class="kwforms mute small">Found as: ${fm.map(([f,n])=>`<b>${esc(f)}</b> ${n}`).join(' \u00B7 ')}</p>`:''}${bars}
 <p class="kwsum">${list.length} time${list.length===1?'':'s'} in ${uniq.length} verse${uniq.length===1?'':'s'}${uniq.length>LIM?' \u2014 showing the first '+LIM:''}</p>${rows||`<p class="mute">Not found in the ${SRCN[I.src]} text of this range${PARTIAL.has(I.src)?' (only chapters you have opened are searched)':''}.</p>`}${uniq.length>LIM?`<button type="button" class="g s kwmore" data-kw="more">Show more</button>`:''}</div>`}
function panel(){const d=D.createElement('div');d.className='kw';if(!ready()){return d}const k=st(),here=cur(),names=BK(),rs=readSrc(),Ir=index(rs)||index('kjv');
 const pills=[['auto','Auto'],['kjv','KJV'],['nlt','NLT'],['niv','NIV'],['nkjv','NKJV'],['gnt','GNT']].map(([v,l])=>`<button type="button" class="kwpill${(k.src||'auto')===v?' on':''}" data-kw="src:${v}">${l}</button>`).join('');
 let h=`<p class="kwlead">Track a word to highlight it in the text and see every place it repeats. Type it in English or \u0BA4\u0BAE\u0BBF\u0BB4\u0BCD \u2014 Tamil words are searched in the Tamil Bible.</p>
 <div class="kwadd"><input id="kwin" type="text" class="srch" placeholder="Type a word, e.g. faith or \u0BB5\u0BBF\u0B9A\u0BCD\u0BB5\u0BBE\u0B9A\u0BAE\u0BCD" autocomplete="off" autocapitalize="off" aria-label="Word to track"><button type="button" class="g s" data-kw="add">Track</button></div>
 <div class="kwsrc"><span class="mute small">English words are counted in</span><div class="kwpills">${pills}</div></div>
 <button type="button" class="kwpickb" data-kw="pick"><span aria-hidden="true">\u261D</span> Tap words in the text to track them</button>`;
 if(!Ir){h+=`<p class="mute small">Loading the Bible text\u2026</p>`;setTimeout(()=>{if(W.NAVDOCK&&NAVDOCK.refresh&&(X().kjv()||X().tam()))NAVDOCK.refresh()},900)}
 else if(Ir.n){const sg=suggest(Ir,here.b,here.c);if(sg.length)h+=`<div class="kwsug"><span class="mute small">Repeated in ${esc(names[here.b])} ${here.c} (${SRCN[Ir.src]})</span><div class="kwchips">${sg.map(s=>`<button type="button" class="kwchip" data-kw="addw:${esc(s.d)}">${esc(s.d)} <b>${s.n}</b></button>`).join('')}</div></div>`}
 if(k.w.length){let part=0;h+=`<div class="kwlist">`+k.w.map(w=>{const src=srcOf(w.k,k),I=index(src),open=k.ex===w.k,c=I?ids(I,w.k,here.b,here.c,'c').length:0,b=I?ids(I,w.k,here.b,here.c,'b').length:0,al=I?all(I,w.k).length:0;if(PARTIAL.has(src))part=1;
   return `<div class="kwrow${open?' open':''}"><div class="kwhead"><button type="button" class="kwsw k${w.c}" data-kw="color:${esc(w.k)}" aria-label="Change colour of ${esc(w.d)}" title="Change colour"></button><button type="button" class="kwname" data-kw="ex:${esc(w.k)}" aria-expanded="${open}"><b>${esc(w.d)}</b><small>${I?`${SRCN[src]} \u00B7 This chapter ${c} \u00B7 Book ${b} \u00B7 ${PARTIAL.has(src)?'Opened chapters':'Bible'} ${al}`:'\u2026'}</small></button><button type="button" class="kwx" data-kw="rm:${esc(w.k)}" aria-label="Stop tracking ${esc(w.d)}">\u2715</button></div>${open&&I?detail(I,w,here):''}</div>`}).join('')+`</div>`;
  if(part)h+=`<p class="mute small">The NLT, NIV, NKJV and GNT are not stored in the app, so their counts cover only the chapters you have opened so far (${X().vcount('NLT')} NLT, ${X().vcount('NIV')} NIV, ${X().vcount('NKJV')} NKJV, ${X().vcount('GNT')} GNT). Open more chapters to widen them. KJV and Tamil counts cover the whole Bible.</p>`;
  h+=`<p class="mute small">Highlights appear in whichever version you are reading.</p><button type="button" class="kwclr" data-kw="clear">Stop tracking all words</button>`}
 else h+=`<p class="kwempty mute">No words tracked yet. Pick one of the repeated words above, type your own, or tap words in the text.</p>`;
 h+=`<div class="kwconn"><button type="button" class="df-tog${k.conn?' on':''}" data-kw="conn" aria-pressed="${!!k.conn}"><span class="df-sw" aria-hidden="true"></span>Colour the argument words</button><p class="mute small">Underlines show how a passage reasons \u2014 especially helpful in letters like Romans and Ephesians.</p><div class="kwleg"><span class="kcl kc-co">But \u00B7 yet \u00B7 however</span><span class="kcl kc-re">Therefore \u00B7 thus</span><span class="kcl kc-ra">Because \u00B7 for</span><span class="kcl kc-pu">So that \u00B7 in order that</span><span class="kcl kc-if">If \u00B7 unless</span></div></div>`;
 d.innerHTML=h;return d}
// Compact key-words block for the Read page side column: tracked words, repeated words to tap, and a box to add one. Always open; no expanding.
function quick(){if(!ready())return '';const k=st(),here=cur(),Ir=index(readSrc())||index('kjv');
 const tr=k.w.map(w=>{const I=index(srcOf(w.k,k)),c=I?ids(I,w.k,here.b,here.c,'c').length:0;
  return `<span class="kwq"><button type="button" class="kwsw k${w.c}" data-kw="color:${esc(w.k)}" aria-label="Change colour of ${esc(w.d)}" title="Change colour"></button><b>${esc(w.d)}</b><em>${c}\u00D7</em><button type="button" class="kwqx" data-kw="rm:${esc(w.k)}" aria-label="Stop tracking ${esc(w.d)}">\u2715</button></span>`}).join('');
 const sg=Ir&&Ir.n?suggest(Ir,here.b,here.c).slice(0,8):[];
 return `<div class="kw kwquick">${tr?`<div class="kwchips">${tr}</div>`:''}${sg.length?`<div class="kwsug"><span class="mute small">Repeated in this chapter \u2014 tap to track</span><div class="kwchips">${sg.map(x=>`<button type="button" class="kwchip" data-kw="addw:${esc(x.d)}">${esc(x.d)} <b>${x.n}</b></button>`).join('')}</div></div>`:''}${!tr&&!sg.length?`<p class="kwempty mute small">No words tracked yet.</p>`:''}<div class="kwadd"><input id="kwin" type="text" class="srch" placeholder="Track a word\u2026" autocomplete="off" autocapitalize="off" aria-label="Word to track"><button type="button" class="g s" data-kw="add">Track</button></div></div>`}
// ---------- tap a word in the text ----------
let pick=false;
function setPick(on){pick=!!on;D.body.classList.toggle('kwpick',pick);let bar=$('#kwbar');if(!pick){if(bar)bar.remove();return}
 if(!bar){bar=D.createElement('div');bar.id='kwbar';bar.setAttribute('role','status');bar.innerHTML='<span>Tap a word to track it. Tap a tracked word to stop.</span><button type="button" data-kw="pickdone">Done</button>';D.body.appendChild(bar)}}
function wordAt(x,y){let n,o;if(D.caretPositionFromPoint){const p=D.caretPositionFromPoint(x,y);if(!p)return null;n=p.offsetNode;o=p.offset}else if(D.caretRangeFromPoint){const r=D.caretRangeFromPoint(x,y);if(!r)return null;n=r.startContainer;o=r.startOffset}else return null;
 if(!n||n.nodeType!==3||!n.parentElement||!n.parentElement.closest('.scr')||n.parentElement.closest(SKIP.replace(',mark.kwm,mark.kwc','')))return null;const s=n.nodeValue,isW=ch=>/[A-Za-z\u2019'\u0B80-\u0BFF]/.test(ch||'');let a=o,b=o;while(a>0&&isW(s[a-1]))a--;while(b<s.length&&isW(s[b]))b++;
 const w=s.slice(a,b).replace(/^['\u2019]+|['\u2019]+$/g,'');if(w.length<2)return null;const r=D.createRange();r.setStart(n,a);r.setEnd(n,b);const q=r.getBoundingClientRect();if(x<q.left-3||x>q.right+3||y<q.top-4||y>q.bottom+4)return null;return w}
W.addEventListener('click',e=>{if(!pick||!ready())return;const t=e.target;if(t.closest&&t.closest('[data-kw="pickdone"]'))return;if(!(t.closest&&t.closest('.scr')))return;
 const w=wordAt(e.clientX,e.clientY);e.stopImmediatePropagation();e.preventDefault();if(!w)return;const k=st(),sm=stem(w),ex=k.w.find(x=>x.k===sm);
 if(ex){remove(sm);refresh();toast('Stopped tracking \u201C'+ex.d+'\u201D.');return}
 if(add(w,w)){refresh();const I=index(srcOf(sm,st())),h=cur();toast(I?'Tracking \u201C'+w+'\u201D \u00B7 '+ids(I,sm,h.b,h.c,'c').length+' in this chapter, '+all(I,sm).length+(PARTIAL.has(I.src)?' in opened chapters':' in the Bible'):'Tracking \u201C'+w+'\u201D')}},true);
// ---------- clicks ----------
D.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-kw]');
 if(!t){const j=e.target.closest&&e.target.closest('.cgpanel [data-sx^="ref:"]');if(j&&W.NAVDOCK){let deep=false;try{deep=tab==='deep'}catch(x){}NAVDOCK.close();if(deep)setTimeout(()=>NAVDOCK.go('s:read'),0)}return}
 if(!ready())return;const a=t.dataset.kw,k=st();
 if(t.matches('mark.kwm')){if(pick)return;const sel=W.getSelection&&W.getSelection();if(sel&&String(sel).length>0)return;if($('.rtools button.on[data-sx^="tool:"]'))return;k.ex=a.slice(2);k.sc='c';LIM=40;persist();if(W.NAVDOCK){NAVDOCK.open('kw')}return}
 if(a==='add'||a==='addw'||a.startsWith('addw:')){const inp=$('#kwin',t.closest('.kw')||D),v=a.startsWith('addw:')?a.slice(5):(inp?inp.value:'');if(add(v,v)){refresh()}else NAVDOCK&&NAVDOCK.refresh&&NAVDOCK.refresh();return}
 if(a.startsWith('rm:')){remove(a.slice(3));refresh();return}
 if(a.startsWith('ex:')){const key=a.slice(3);k.ex=k.ex===key?null:key;LIM=40;persist();NAVDOCK.refresh();return}
 if(a.startsWith('src:')){k.src=a.slice(4);persist();NAVDOCK.refresh();return}
 if(a.startsWith('sc:')){k.sc=a.slice(3);LIM=40;persist();NAVDOCK.refresh();return}
 if(a==='more'){LIM+=60;NAVDOCK.refresh();return}
 if(a.startsWith('color:')){const w=k.w.find(x=>x.k===a.slice(6));if(w){w.c=(w.c+1)%COLORS;persist();refresh()}return}
 if(a==='conn'){k.conn=k.conn?0:1;persist();refresh();return}
 if(a==='clear'){k.w=[];k.ex=null;persist();refresh();return}
 if(a==='pick'){if(W.NAVDOCK)NAVDOCK.close();setPick(true);return}
 if(a==='pickdone'){setPick(false);if(W.NAVDOCK)NAVDOCK.open('kw');return}});
D.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='kwin'){e.preventDefault();const b=$('[data-kw="add"]',e.target.closest('.kw'));b&&b.click()}else if(e.key==='Escape'&&pick)setPick(false)});
// ---------- start ----------
function start(){const v=$('#view');if(!v)return;mo=new MutationObserver(schedule);mo.observe(v,{childList:true,subtree:true});schedule()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);else start();
W.KW={panel,quick,refresh,apply,stem,marksFor,add,count:()=>ready()?st().w.length:0};
})();