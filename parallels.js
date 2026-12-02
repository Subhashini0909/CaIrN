// Parallel passages: the same story or text in two to four places, side by side, with the words that differ highlighted.
// Data: parallels-data.js (window.PAR_SETS). Text: the offline KJV (or Tamil) already loaded by the Study reader.
(()=>{
const W=window,BIBN=['Genesis','Exodus','Leviticus','Numbers','Deuteronomy','Joshua','Judges','Ruth','1 Samuel','2 Samuel','1 Kings','2 Kings','1 Chronicles','2 Chronicles','Ezra','Nehemiah','Esther','Job','Psalms','Proverbs','Ecclesiastes','Song of Solomon','Isaiah','Jeremiah','Lamentations','Ezekiel','Daniel','Hosea','Joel','Amos','Obadiah','Jonah','Micah','Nahum','Habakkuk','Zephaniah','Haggai','Zechariah','Malachi','Matthew','Mark','Luke','John','Acts','Romans','1 Corinthians','2 Corinthians','Galatians','Ephesians','Philippians','Colossians','1 Thessalonians','2 Thessalonians','1 Timothy','2 Timothy','Titus','Philemon','Hebrews','James','1 Peter','2 Peter','1 John','2 John','3 John','Jude','Revelation'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SETS=()=>W.PAR_SETS||[];
const GROUPS=()=>{const g=[];SETS().forEach(s=>{if(!g.includes(s[0]))g.push(s[0])});return g};
// ---- "Book 3:13-17", "Book 11:12-14,20-25", "Book 8:31-9:1", "Book 11:1;12:26-31"  ->  {b, segs:[{c,v1,v2}], label} ----
function parseRef(s,lens){const m=/^((?:[123] )?[A-Za-z][A-Za-z ]*?) (\d+):(.*)$/.exec(s);if(!m)return null;const b=BIBN.indexOf(m[1]);if(b<0)return null;
 const parts=s.slice(m[1].length+1).split(';'),segs=[];
 for(const p of parts){const mm=/^(\d+):(.*)$/.exec(p.trim());if(!mm)return null;const c=+mm[1];
  for(const q of mm[2].split(',')){const x=/^(\d+)(?:-(?:(\d+):)?(\d+))?$/.exec(q.trim());if(!x)return null;const v1=+x[1];let c2=c,v2=v1;if(x[3]){v2=+x[3];if(x[2])c2=+x[2]}
   for(let k=c;k<=c2;k++)segs.push({c:k,v1:k===c?v1:1,v2:k===c2?v2:lens(b,k)})}}
 return{b,segs,label:m[1]+' '+s.slice(m[1].length+1).replace(/-/g,'\u2013').replace(/,/g,', ').replace(/;/g,'; ')}}
// ---- which sets touch a chapter ----
const loose=()=>999;
function setsIn(b,c){const o=[];SETS().forEach((s,i)=>{if(s[2].split('|').some(r=>{const p=parseRef(r,loose);return p&&p.b===b&&p.segs.some(g=>g.c===c)}))o.push(i)});return o}
// ---- word-by-word comparison: longest common run of words for every pair of passages, then same words out of order ----
function pairFlags(a,b){const n=a.length,m=b.length,fa=new Uint8Array(n),fb=new Uint8Array(m);
 if(n&&m&&n*m<=6e6){const w=m+1,D=new Uint16Array((n+1)*w);
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)D[i*w+j]=a[i]===b[j]?D[(i+1)*w+j+1]+1:Math.max(D[(i+1)*w+j],D[i*w+j+1]);
  let i=0,j=0;while(i<n&&j<m){if(a[i]===b[j]){fa[i]=fb[j]=1;i++;j++}else if(D[(i+1)*w+j]>=D[i*w+j+1])i++;else j++}}
 // words that sit in a different order (or past the size limit) still count as shared if the other passage has an unmatched copy
 const q=new Map();for(let j=0;j<m;j++)if(!fb[j]){let l=q.get(b[j]);if(!l)q.set(b[j],l=[]);l.push(j)}
 for(let i=0;i<n;i++)if(!fa[i]){const l=q.get(a[i]);if(l&&l.length){fa[i]=1;fb[l.shift()]=1}}
 return[fa,fb]}
const WORDRE=/[A-Za-z\u2019']+|[\u0B80-\u0BFF]+/g;
const norm=w=>/[\u0B80-\u0BFF]/.test(w)?w:w.toLowerCase().replace(/[\u2019']/g,'');
// a column = verses -> items [{sup}|{t:text}|{w:word,n:norm}]
function buildCol(p,text){const items=[],first=p.segs[0].c;let nw=0;
 p.segs.forEach(sg=>{for(let v=sg.v1;v<=sg.v2;v++){const t=text(p.b,sg.c,v)||'';items.push({sup:(sg.c!==first?sg.c+':':'')+v});let last=0,m;WORDRE.lastIndex=0;
  while((m=WORDRE.exec(t))){if(m.index>last)items.push({t:t.slice(last,m.index)});items.push({w:m[0],n:norm(m[0]),f:0});last=m.index+m[0].length;nw++}
  if(last<t.length)items.push({t:t.slice(last)});items.push({t:' '})}});
 return{items,nw,words:items.filter(x=>x.w!==undefined)}}
function compare(cols){const N=cols.length;cols.forEach(c=>c.words.forEach(w=>{w.m=0}));
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const r=pairFlags(cols[i].words.map(x=>x.n),cols[j].words.map(x=>x.n));r[0].forEach((f,k)=>{if(f)cols[i].words[k].m++});r[1].forEach((f,k)=>{if(f)cols[j].words[k].m++})}
 cols.forEach(c=>{let sh=0;c.words.forEach(w=>{w.f=w.m===0?'n':w.m===N-1?'a':'s';if(w.m)sh++});c.shared=c.nw?Math.round(100*sh/c.nw):0})}
// ---- state ----
const X=()=>W.STUDYX,P=()=>{const S=X().ST;S.par=S.par||{};const p=S.par;if(typeof p.i!=='number')p.i=0;if(!p.g)p.g='all';if(p.diff===undefined)p.diff=0;if(!p.ver)p.ver='KJV';return p};
const chapOf=()=>{const x=X();return x?{b:x.ST.bk,c:x.ST.ch}:{b:0,c:1}};
const persist=()=>{try{save()}catch(e){}};
function renderNow(){try{render()}catch(e){}}
// ---- the view ----
function view(){const x=X(),p=P(),S=SETS();if(!x)return'';
 const K=x.kjv();if(!K)return'<div class="card"><div class="skel"></div><div class="skel"></div><div class="skel"></div></div>';
 const V=x.ST.ver||'KJV';if(V==='TAM'&&!x.tam())return'<div class="card"><div class="skel"></div><div class="skel"></div><div class="skel"></div></div>';
 const lens=(b,c)=>(K[b].chapters[c-1]||[]).length,TM=V==='TAM'?x.tam():null;let text=(b,c,v)=>((TM||K)[b].chapters[c-1]||[])[v-1];
 const groups=GROUPS(),idxs=S.map((s,i)=>i).filter(i=>p.g==='all'||S[i][0]===p.g);if(!idxs.length)return'<div class="card"><p class="mute">No parallel passages found.</p></div>';
 if(!idxs.includes(p.i))p.i=idxs[0];
 const set=S[p.i],pos=idxs.indexOf(p.i),here=chapOf(),inCh=setsIn(here.b,here.c);
 // NIV, NKJV, NLT and GNT: load every chapter this set touches, then compare in that version
 let vmsg='',credit='';const VN=V==='TAM'?'Tamil':V,keyBox=m=>`<p class="mute">${m}</p><div class="parkey"><input id="abk" class="srch" type="password" autocomplete="off" placeholder="API.Bible key"><button class="s" data-sx="absave">Save key</button></div>`;
 if(V!=='KJV'&&V!=='TAM'&&x.vget){const need=new Map(),got={};set[2].split('|').forEach(r=>{const pr=parseRef(r,lens);if(pr)pr.segs.forEach(sg=>need.set(pr.b+':'+sg.c,[pr.b,sg.c]))});let ld=0,bad='';
  need.forEach(([b,c])=>{const a=x.vget(V,b,c,renderNow);if(Array.isArray(a))got[b+':'+c]=a;else if(a==='load')ld=1;else bad=bad||a});
  if(bad)vmsg=bad==='nokey'?keyBox(`The ${VN} is licensed, so it comes through your own API.Bible key. Paste it once; it stays on this device.`):bad==='key'?keyBox('API.Bible did not accept this key. Check it and save again.'):bad==='na'?`<p class="mute">Your API.Bible account does not include the ${VN}.</p>`:`<p class="mute">The ${VN} is unavailable right now (it needs internet).</p>`;
  else if(ld)vmsg='<div class="skel"></div><div class="skel"></div><div class="skel"></div>';
  else{text=(b,c,v)=>(got[b+':'+c]||[])[v-1];const f=[...need.values()][0];credit=x.credit?x.credit(V,f[0],f[1]):''}}
 const cols=vmsg?[]:set[2].split('|').map(r=>{const pr=parseRef(r,lens);return pr?Object.assign({p:pr},buildCol(pr,text)):null}).filter(Boolean);
 compare(cols);const N=cols.length,fs=Math.max(15,Math.round((x.ST.fs||21)*0.8));
 const sel=`<optgroup label="">${''}</optgroup>`;
 const opts=(p.g==='all'?groups:[p.g]).map(g=>`<optgroup label="${esc(g)}">${idxs.filter(i=>S[i][0]===g).map(i=>`<option value="${i}"${i===p.i?' selected':''}>${esc(S[i][1])} \u2014 ${esc(S[i][2].split('|').map(r=>r.replace(/-.*$/,'').replace(/ \d+:\d+.*$/,'')).filter((v,k,a)=>a.indexOf(v)===k).join(', '))}</option>`).join('')}</optgroup>`).join('');
 const card=c=>{const first=c.p.segs[0],lb=c.p.label;const body=c.items.map(it=>it.sup!==undefined?`<sup class="parn">${it.sup}</sup>`:it.t!==undefined?esc(it.t):`<span class="pw ${it.f}">${esc(it.w)}</span>`).join('');
  return `<article class="card parc"><div class="parch"><div><b>${esc(lb)}</b><span class="mute small parmeta">${c.nw} words \u00B7 ${c.shared}% shared</span></div><button class="g s" data-sx="ref:${c.p.b}:${first.c}:${first.v1}" title="Open this passage in the reader">Open</button></div><div class="partext${p.diff?' dif':''}${V==='TAM'?' tam':''}" style="font-size:${fs}px">${body}</div></article>`};
 const leg=N>2?'<span class="pw a">In every passage</span><span class="pw s">In some passages</span><span class="pw n">Only in this passage</span>':'<span class="pw a">Shared</span><span class="pw n">Only in this passage</span>';
 return `<div class="card parsel"><h2 class="parh">Parallel passages</h2><p class="mute small">The same story or text in more than one place, side by side. Words that are only in one passage are highlighted.</p>
<div class="parrow"><label class="parlbl">Group<select id="parg" aria-label="Group"><option value="all">All (${S.length})</option>${groups.map(g=>`<option value="${esc(g)}"${p.g===g?' selected':''}>${esc(g)} (${S.filter(s=>s[0]===g).length})</option>`).join('')}</select></label>
<label class="parlbl parwide">Passage<select id="pari" aria-label="Passage">${opts}</select></label></div>
<div class="parrow"><input id="parq" class="srch" type="search" placeholder="Search a title or book, e.g. temple, Peter, Mark 4" autocomplete="off" aria-label="Search parallel passages"></div><div id="parres" class="parres" hidden></div>
${inCh.length?`<div class="parhere"><span class="mute small">In ${esc(BIBN[here.b])} ${here.c}</span>${inCh.map(i=>`<button class="g s${i===p.i?' on':''}" data-par="go:${i}">${esc(S[i][1])}</button>`).join('')}</div>`:''}
<div class="parnav"><button class="g s" data-par="prev"${pos<=0?' disabled':''}>\u2039 Previous</button><span class="mute small">${pos+1} of ${idxs.length}</span><button class="g s" data-par="next"${pos>=idxs.length-1?' disabled':''}>Next \u203A</button></div>
<div class="parctl"><div class="rtools" role="group" aria-label="Bible version">${(x.VERS||[['KJV','KJV'],['TAM','\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD']]).map(([k,l])=>`<button class="g s${k===V?' on':''}" data-par="ver:${k}">${l}</button>`).join('')}</div>
<button class="df-tog${p.diff?' on':''}" data-par="diff" aria-pressed="${!!p.diff}"><span class="df-sw" aria-hidden="true"></span>Show only differences</button></div><div class="parleg">${leg}</div></div>
<h2 class="ref parttl"><span class="mute small">${esc(set[0])}</span> ${esc(set[1])}</h2>${vmsg?`<div class="card">${vmsg}</div>`:`<div class="pargrid pc${N}">${cols.map(card).join('')}</div>`}${credit?`<p class="mute small">${esc(credit)}</p>`:''}`}
// ---- actions ----
function move(d){const S=SETS(),p=P(),idxs=S.map((s,i)=>i).filter(i=>p.g==='all'||S[i][0]===p.g),k=idxs.indexOf(p.i)+d;if(k>=0&&k<idxs.length){p.i=idxs[k];persist();renderNow();scrollTo({top:0})}}
function focus(b,c){const p=P(),hit=setsIn(b,c);if(hit.length){p.g='all';if(!hit.includes(p.i))p.i=hit[0];persist()}}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-par]');if(!t)return;const a=t.dataset.par,p=P();
 if(a==='prev')return move(-1);if(a==='next')return move(1);
 if(a==='diff'){p.diff=p.diff?0:1}else if(a.startsWith('ver:')){const q=X();if(q&&q.setVer)q.setVer(a.slice(4))}else if(a.startsWith('go:')){p.i=+a.slice(3);p.g='all'}else return;
 persist();renderNow()});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='parg'){const p=P();p.g=t.value;persist();renderNow()}else if(t.id==='pari'){const p=P();p.i=+t.value;persist();renderNow();scrollTo({top:0})}});
document.addEventListener('input',e=>{if(e.target.id!=='parq')return;const q=e.target.value.trim().toLowerCase(),box=document.getElementById('parres');if(!box)return;if(!q){box.hidden=true;box.innerHTML='';return}
 const hits=SETS().map((s,i)=>({i,s})).filter(({s})=>(s[1]+' '+s[2]).toLowerCase().includes(q)).slice(0,12);
 box.hidden=false;box.innerHTML=hits.length?hits.map(({i,s})=>`<button class="g s" data-par="go:${i}">${esc(s[1])} <span class="mute small">${esc(s[2].split('|').map(r=>r.replace(/-.*$/,'')).join(' \u00B7 '))}</span></button>`).join(''):'<span class="mute small">No match.</span>'});
W.PARX={view,focus,parse:parseRef,setsIn,count:(b,c)=>setsIn(b,c).length,compare,buildCol};
})();