// Family tree: the people named in a chapter, drawn as a connected tree (parents above children, couples side by side),
// with the other links that matter in the story (cousin and guardian, rival, descendant of ...) as labelled lines.
// Data: names.json through window.NM (parent / spouse / child links) + a short list of story links below.
(()=>{
const W=window,D0=document;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pid=x=>Array.isArray(x)?x[0]:x;
const CW=148,CH=76,SG=28,HG=26,LH=84,PAD=28,MAXP=40;
const X=()=>W.STUDYX,NM=()=>W.NM;
const persist=()=>{try{save()}catch(e){}};
const BIBN=()=>(typeof BIB!=='undefined'?BIB.map(b=>b[0]):[]);
const st=()=>{const S=X().ST;S.fam=S.fam||{};if(S.fam.ctx===undefined)S.fam.ctx=1;if(!S.fam.z)S.fam.z='fit';return S.fam};
// ---- links the data does not hold: [from, to, kind, label, reference]. A side marked ctx may be pulled in as a "not in this chapter" person. ----
const OV=[
 [{n:'Agag',br:/captured and killed by Samuel/i,ctx:1},{n:'Haman'},'desc','Agagite \u2014 traditionally from the royal line of Amalek','Esther 3:1; 1 Samuel 15:8'],
 [{n:'Saul'},{n:'Agag',br:/captured and killed by Samuel/i},'rel','spared Agag','1 Samuel 15:9'],
 [{n:'Kish',br:/ancestor of Mordecai/i},{n:'Kish',br:/Father of Saul/i,ctx:1},'maybe','possibly the same Kish','Esther 2:5; 1 Samuel 9:1'],
 [{n:'Mordecai'},{n:'Esther'},'guard','cousin and guardian','Esther 2:7'],
 [{n:'Mordecai'},{n:'Haman'},'foe','will not bow to him','Esther 3:2\u20135'],
 [{n:'Haman'},{n:'Ahasuerus',ctx:1},'serve','chief official of the king','Esther 3:1'],
 [{n:'Hathach'},{n:'Esther'},'serve','her attendant','Esther 4:5'],
 [{n:'Esther'},{n:'Ahasuerus',ctx:1},'sp','queen to the king','Esther 2:17'],
 [{n:'David'},{n:'Jonathan',br:/Saul/i},'friend','covenant friends','1 Samuel 18:3'],
 [{n:'David'},{n:'Saul'},'foe','pursued by him','1 Samuel 19:1'],
 [{n:'Elisha'},{n:'Elijah'},'serve','called to follow and succeed him','1 Kings 19:19\u201321'],
 [{n:'Joshua',br:/Moses|Nun/i},{n:'Moses'},'serve','Moses\u2019 helper and successor','Numbers 27:18\u201323'],
 [{n:'Timothy'},{n:'Paul'},'serve','Paul\u2019s \u201Cson in the faith\u201D','1 Timothy 1:2'],
 [{n:'Barnabas'},{n:'Paul'},'friend','ministry partners','Acts 13:2'],
 [{n:'Ruth'},{n:'Naomi'},'guard','daughter-in-law who stays with her','Ruth 1:16'],
 [{n:'Elizabeth'},{n:'Mary',br:/Jesus/i},'kin','relatives','Luke 1:36'],
 [{n:'Joseph',br:/Mary|husband/i},{n:'Mary',br:/Jesus/i},'sp','betrothed, then married','Matthew 1:24']
];
// "Esther's cousin", "servant of Pharaoh" ... in a person's one-line description
const RELW={cousin:'cousin',uncle:'uncle',aunt:'aunt',nephew:'nephew',niece:'niece',servant:'servant',attendant:'attendant',friend:'friend',rival:'rival',successor:'successor',mentor:'mentor',companion:'companion',disciple:'disciple','armor-bearer':'armor-bearer',guardian:'guardian','brother-in-law':'brother-in-law','father-in-law':'father-in-law','son-in-law':'son-in-law','daughter-in-law':'daughter-in-law','mother-in-law':'mother-in-law'};
const BRRE=new RegExp("\\b([A-Z][a-z\\u00C0-\\u024F]+)['\\u2019]s (?:\\w+ )?("+Object.keys(RELW).join('|')+")\\b",'g');
// ---- build the graph ----
function build(b,c){const nm=NM(),x=X(),K=x.kjv(),ch=K[b].chapters[c-1],n=ch.length;
 const G=nm.chapter(b,c,n,v=>ch[v-1])||{p:[],alt:{}},E=i=>nm.names(i);
 const GROUP=/^(jews?|jewish|israelites?|hebrews?)$/i;
 let people=G.p.filter(i=>{const e=E(i);if(!e||e.t!=='p'||(e.ty!=='Male'&&e.ty!=='Female'))return false;const a=(G.alt&&G.alt[i])||[];return !(a.length&&a.every(f=>GROUP.test(f)))});
 let more=0;if(people.length>MAXP){more=people.length-MAXP;people=people.slice(0,MAXP)}
 const nodes=new Map(),edges=[],ek=new Set(),S=st();
 const add=(i,inCh)=>{if(!nodes.has(i))nodes.set(i,{id:i,e:E(i),inCh:!!inCh,ord:nodes.size});else if(inCh)nodes.get(i).inCh=true;return nodes.get(i)};
 people.forEach(i=>add(i,true));const inSet=new Set(people);
 if(S.ctx&&people.length<=16){ // connecting ancestors (parents, then the father's line up to three generations) and spouses
  let anc=0;const fatherOf=j=>{const ps=(E(j).par||[]).map(pid).filter(p=>E(p));return ps.find(p=>E(p).ty==='Male')??ps[0]};
  people.forEach(i=>{(E(i).par||[]).map(pid).forEach(p=>{if(E(p)&&!nodes.has(p)&&anc<16){add(p,false);anc++}});
   let cur=fatherOf(i);for(let g=1;g<3&&cur!=null&&anc<16;g++){const f=fatherOf(cur);if(f==null)break;if(!nodes.has(f)){add(f,false);anc++}cur=f}
   (E(i).ptr||[]).map(pid).slice(0,2).forEach(p=>{if(E(p)&&!nodes.has(p))add(p,false)})})}
 const key=(k,a,b2)=>k+':'+(k==='sp'?Math.min(a,b2)+'-'+Math.max(a,b2):a+'-'+b2);
 const link=(k,a,b2,l,ref)=>{if(a===b2||!nodes.has(a)||!nodes.has(b2))return false;const kk=key(k,a,b2);if(ek.has(kk))return false;ek.add(kk);edges.push({k,a,b:b2,l:l||'',ref:ref||''});return true};
 const dataLinks=()=>nodes.forEach((nd,i)=>{const e=nd.e;(e.par||[]).map(pid).forEach(p=>link('pc',p,i));(e.off||[]).map(pid).forEach(o=>link('pc',i,o));(e.ptr||[]).map(pid).forEach(s=>link('sp',i,s))});
 dataLinks();
 // story links
 const byName=new Map();for(let i=0;E(i);i++){const e=E(i);if(e.t==='p'){const a=byName.get(e.n)||[];a.push(i);byName.set(e.n,a)}}
 const resolve=(spec,allowNew)=>{const ids=byName.get(spec.n)||[],test=i=>!spec.br||spec.br.test(E(i).br||E(i).d||'');let r=ids.filter(i=>nodes.has(i)&&test(i));if(r.length)return r[0];if(!allowNew)return null;r=ids.filter(test).sort((p,q)=>(nm.refs(q).length)-(nm.refs(p).length));return r.length?r[0]:null};
 OV.forEach(([a,b2,k,l,ref])=>{let ia=resolve(a,false),ib=resolve(b2,false);if(ia==null&&ib==null)return;if(!(ia!=null&&nodes.get(ia).inCh)&&!(ib!=null&&nodes.get(ib).inCh)&&!(ia!=null&&ib!=null))return;
  if(ia==null&&a.ctx&&S.ctx)ia=resolve(a,true);if(ib==null&&b2.ctx&&S.ctx)ib=resolve(b2,true);if(ia==null||ib==null)return;
  if(!nodes.has(ia))add(ia,false);if(!nodes.has(ib))add(ib,false);
  if(k==='sp'&&edges.some(e=>e.k==='sp'&&((e.a===ia&&e.b===ib)||(e.a===ib&&e.b===ia))))return;
  link(k,ia,ib,l,ref)});
 dataLinks();
 // "X's cousin" style hints from each chapter person's description
 const names=new Map();nodes.forEach((nd,i)=>{if(nd.inCh){const a=names.get(nd.e.n)||[];a.push(i);names.set(nd.e.n,a)}});
 nodes.forEach((nd,i)=>{if(!nd.inCh)return;const t=nd.e.br||'';BRRE.lastIndex=0;let m;while((m=BRRE.exec(t))){const o=(names.get(m[1])||[]).find(j=>j!==i);if(o==null)continue;
  if(edges.some(e=>(e.a===i&&e.b===o)||(e.a===o&&e.b===i)))continue;link('rel',i,o,RELW[m[2]]||m[2],'')}});
 // anyone with no link at all is listed below the tree instead
 const linked=new Set();edges.forEach(e=>{linked.add(e.a);linked.add(e.b)});
 const alone=[];[...nodes.keys()].forEach(i=>{if(!linked.has(i)){if(nodes.get(i).inCh)alone.push(i);nodes.delete(i)}});
 return{nodes,edges,alone,more,people}}
// ---- layout ----
function layout(nodes,edges){
 const uOf=new Map(),units=[];
 edges.filter(e=>e.k==='sp').forEach(e=>{if(!uOf.has(e.a)&&!uOf.has(e.b)&&nodes.has(e.a)&&nodes.has(e.b)){const u={m:[e.a,e.b]};units.push(u);uOf.set(e.a,u);uOf.set(e.b,u)}});
 [...nodes.keys()].forEach(i=>{if(!uOf.has(i)){const u={m:[i]};units.push(u);uOf.set(i,u)}});
 units.forEach(u=>{u.par=new Set();u.kid=new Set();u.nb=new Set();u.first=Math.min(...u.m.map(i=>nodes.get(i).ord));u.w=u.m.length*CW+(u.m.length-1)*SG});
 edges.forEach(e=>{const a=uOf.get(e.a),b=uOf.get(e.b);if(!a||!b||a===b)return;a.nb.add(b);b.nb.add(a);if(e.k==='pc'||e.k==='desc'){a.kid.add(b);b.par.add(a)}});
 units.forEach(u=>{u.lv=0});
 for(let it=0;it<units.length+3;it++){let ch=false;units.forEach(u=>{const l=u.par.size?Math.max(...[...u.par].map(p=>p.lv))+1:0;if(l>u.lv){u.lv=l;ch=true}});if(!ch)break}
 const isAnc=(a,b)=>{const seen=new Set(),q=[b];while(q.length){const x=q.pop();if(x===a)return true;x.par.forEach(p=>{if(!seen.has(p)){seen.add(p);q.push(p)}})}return false};
 const SAME=new Set(['guard','foe','friend','kin']),eq=[];edges.forEach(e=>{if(SAME.has(e.k)){const a=uOf.get(e.a),b=uOf.get(e.b);if(a&&b&&a!==b&&!isAnc(a,b)&&!isAnc(b,a))eq.push([a,b])}});
 for(let it=0;it<units.length*2+4;it++){let ch=false;eq.forEach(([a,b])=>{const l=Math.max(a.lv,b.lv);if(a.lv!==l){a.lv=l;ch=true}if(b.lv!==l){b.lv=l;ch=true}});
  units.forEach(u=>{if(u.par.size){const l=Math.max(...[...u.par].map(p=>p.lv))+1;if(l>u.lv){u.lv=l;ch=true}}});
  units.forEach(u=>{if(!u.par.size&&u.kid.size){const l=Math.min(...[...u.kid].map(k=>k.lv))-1;if(l>u.lv){u.lv=l;ch=true}}});
  units.forEach(u=>{if(!u.par.size&&!u.kid.size&&u.nb.size){const l=Math.max(...[...u.nb].map(p=>p.lv));if(l>u.lv){u.lv=l;ch=true}}});
  if(!ch)break}
 // components
 const seen=new Set(),comps=[];units.forEach(u=>{if(seen.has(u))return;const comp=[],q=[u];seen.add(u);while(q.length){const x=q.pop();comp.push(x);x.nb.forEach(y=>{if(!seen.has(y)){seen.add(y);q.push(y)}})}comps.push(comp)});
 comps.sort((a,b)=>Math.min(...a.map(u=>u.first))-Math.min(...b.map(u=>u.first)));
 let offX=PAD,maxY=0;
 comps.forEach(comp=>{const minL=Math.min(...comp.map(u=>u.lv));comp.forEach(u=>u.lv-=minL);
  const rows=new Map();comp.forEach(u=>{(rows.get(u.lv)||rows.set(u.lv,[]).get(u.lv)).push(u)});const lvls=[...rows.keys()].sort((a,b)=>a-b);
  rows.forEach(r=>r.sort((a,b)=>a.first-b.first));const ord=new Map(),setOrd=()=>rows.forEach(r=>r.forEach((u,i)=>ord.set(u,i)));setOrd();
  const bary=(u,set)=>{const a=[...set].filter(x=>ord.has(x));return a.length?a.reduce((s,x)=>s+ord.get(x)/Math.max(1,rows.get(x.lv).length-1||1),0)/a.length:null};
  for(let it=0;it<6;it++){lvls.forEach(l=>{if(l===lvls[0])return;const r=rows.get(l);const bs=new Map(r.map((u,i)=>[u,bary(u,u.par)??i/Math.max(1,r.length-1)]));r.sort((a,b)=>bs.get(a)-bs.get(b)||a.first-b.first);setOrd()});
   [...lvls].reverse().forEach(l=>{const r=rows.get(l);const bs=new Map(r.map((u,i)=>[u,bary(u,u.kid)??i/Math.max(1,r.length-1)]));r.sort((a,b)=>bs.get(a)-bs.get(b)||a.first-b.first);setOrd()})}
  // place a row: every unit wants to sit at u.d; units that would overlap are merged into a block that is centred on its members' wishes
  const place=r=>{const bl=[];r.forEach(u=>{let b={us:[u],off:[0],w:u.w,x:u.d};
    while(bl.length){const p=bl[bl.length-1];if(p.x+p.w+HG<=b.x+1e-6)break;const sh=p.w+HG;b={us:p.us.concat(b.us),off:p.off.concat(b.off.map(o=>o+sh)),w:sh+b.w};b.x=b.us.reduce((t,y,i)=>t+y.d-b.off[i],0)/b.us.length;bl.pop()}
    bl.push(b)});bl.forEach(b=>b.us.forEach((u,i)=>{u.x=b.x+b.off[i]}))};
  lvls.forEach(l=>{let x=0;rows.get(l).forEach(u=>{u.x=x;x+=u.w+HG})});
  const cen=u=>u.x+u.w/2;
  for(let it=0;it<10;it++){
   lvls.forEach(l=>{const r=rows.get(l);r.forEach(u=>{const a=[...u.par];u.d=a.length?a.reduce((t,p)=>t+cen(p),0)/a.length-u.w/2:u.x});place(r)});
   [...lvls].reverse().forEach(l=>{const r=rows.get(l);r.forEach(u=>{const a=[...u.kid];u.d=a.length?a.reduce((t,p)=>t+cen(p),0)/a.length-u.w/2:u.x});place(r)})}
  const mn=Math.min(...comp.map(u=>u.x)),mx=Math.max(...comp.map(u=>u.x+u.w));comp.forEach(u=>{u.x+=offX-mn;u.y=PAD+u.lv*(CH+LH);maxY=Math.max(maxY,u.y+CH)});offX+=mx-mn+70});
 // arcs between two people on the same row: over the row if either has children below, otherwise under it; nested by length
 const arcs=new Map(),mine={up:[],down:[]};
 edges.forEach(e=>{if(e.k==='pc'||e.k==='desc')return;const A=uOf.get(e.a),B=uOf.get(e.b);if(!A||!B||A.lv!==B.lv)return;if(e.k==='sp'&&A===B)return;if(A===B)return;(A.kid.size||B.kid.size?mine.up:mine.down).push({e,span:Math.abs(A.x-B.x)})});
 let topX=0,botX=0;['up','down'].forEach(dir=>{mine[dir].sort((p,q)=>p.span-q.span).forEach((a,i)=>{const h=36+i*30;arcs.set(a.e,{dir:dir==='up'?-1:1,h});if(dir==='up')topX=Math.max(topX,h*.75+24);else botX=Math.max(botX,h*.75+26)})});
 units.forEach(u=>{u.y+=topX});maxY+=topX;
 const pos=new Map();units.forEach(u=>u.m.forEach((i,k)=>pos.set(i,{x:u.x+k*(CW+SG),y:u.y,u})));
 return{units,pos,arcs,w:offX-70+PAD,h:maxY+PAD+8+botX,uOf}}
// ---- drawing ----
const COL={pc:'#14172B',sp:'#B8913F',desc:'#B8913F',guard:'#15803D',foe:'#B3261E',serve:'#6B7088',rel:'#6B7088',friend:'#1D4ED8',kin:'#6B7088',maybe:'#7E22CE'};
const DASH={desc:'6 5',maybe:'3 4',foe:'0'},ARROW={desc:1,guard:1,serve:1,rel:1};
function svgFor(g,L){const {pos}=L,out=[],pills=[];
 const box=i=>pos.get(i),cx=i=>box(i).x+CW/2;
 // parent -> child lines
 const groups=new Map();g.edges.filter(e=>e.k==='pc'||e.k==='desc').forEach(e=>{const pu=box(e.a),cu=box(e.b);if(!pu||!cu||pu.u===cu.u)return;const k=pu.u.x+':'+pu.u.y+':'+e.k+':'+e.b;if(!groups.has(k))groups.set(k,{e,pu,cu})});
 const busN=new Map();
 groups.forEach(({e,pu,cu})=>{const u=pu.u,two=u.m.length===2,sx=two?u.x+u.w/2:cx(e.a),sy=two?u.y+CH/2:u.y+CH,ty=cu.y,bk=u.y+':'+Math.round(sx),n=busN.get(bk)||0;busN.set(bk,n+1);
  const by=u.y+CH+LH/2-14+(Math.round(sx/40)%3)*9,tx=cx(e.b);const col=COL[e.k],d=DASH[e.k];
  out.push(`<path d="M${sx} ${sy}V${by}H${tx}V${ty-(e.k==='desc'?7:0)}" fill="none" stroke="${col}" stroke-width="${e.k==='pc'?1.6:1.8}"${d?` stroke-dasharray="${d}"`:''} stroke-linejoin="round"/>`);
  if(e.k==='desc'){out.push(`<path d="M${tx-5} ${ty-8}L${tx} ${ty-1}L${tx+5} ${ty-8}" fill="none" stroke="${col}" stroke-width="1.8"/>`);pills.push({x:(sx+tx)/2,y:by,t:e.l.split(' \u2014 ')[0],c:col})}});
 // couples
 L.units.forEach(u=>{if(u.m.length===2){const y=u.y+CH/2,x1=u.x+CW,x2=u.x+CW+SG,m=(x1+x2)/2;out.push(`<path d="M${x1} ${y}H${x2}" stroke="${COL.sp}" stroke-width="2.4"/><g stroke="${COL.sp}" stroke-width="1.6"><circle cx="${m-3.5}" cy="${y}" r="5.5" fill="#fff"/><circle cx="${m+3.5}" cy="${y}" r="5.5" fill="none"/></g>`)}});
 // story links
 g.edges.forEach(e=>{if(e.k==='pc'||e.k==='desc')return;const A=box(e.a),B=box(e.b);if(!A||!B)return;if(e.k==='sp'&&A.u===B.u)return;const col=COL[e.k]||'#6B7088',d=DASH[e.k]===undefined?'4 4':DASH[e.k],mk=ARROW[e.k]?` marker-end="url(#fa-${e.k})"`:'';let p,lx,ly;
  if(Math.abs(A.y-B.y)<4){const x1=A.x+CW/2,x2=B.x+CW/2,pl=L.arcs.get(e)||{dir:-1,h:44},y0=pl.dir<0?A.y:A.y+CH,h=pl.dir*pl.h;p=`M${x1} ${y0}C${x1} ${y0+h},${x2} ${y0+h},${x2} ${y0}`;lx=(x1+x2)/2;ly=y0+h*0.75}
  else{const up=A.y<B.y?A:B,lo=A.y<B.y?B:A,flip=up!==A;const x1=up.x+CW/2,y1=up.y+CH,x2=lo.x+CW/2,y2=lo.y,m=(y1+y2)/2;
   const side=(i=>{const a=up.x+CW,b=lo.x;return 0})();
   p=flip?`M${x2} ${y2}C${x2} ${y2-50},${x1} ${y1+50},${x1} ${y1}`:`M${x1} ${y1}C${x1} ${y1+50},${x2} ${y2-50},${x2} ${y2}`;lx=(x1+x2)/2;ly=m}
  out.push(`<path d="${p}" fill="none" stroke="${col}" stroke-width="1.8" stroke-dasharray="${d}"${mk}/>`);pills.push({x:lx,y:ly,t:e.l,c:col})});
 const defs='<defs>'+Object.keys(ARROW).map(k=>`<marker id="fa-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L9 5L0 9z" fill="${COL[k]}"/></marker>`).join('')+'</defs>';
 const pl=pills.filter(p=>p.t).map(p=>{const w=Math.min(190,p.t.length*6.1+16);return `<g><rect x="${p.x-w/2}" y="${p.y-11}" width="${w}" height="22" rx="11" fill="#fff" stroke="${p.c}" stroke-width="1.2"/><text x="${p.x}" y="${p.y+4}" text-anchor="middle" font-size="11" font-weight="600" fill="${p.c}" font-family="Inter,sans-serif">${esc(p.t.length>30?p.t.slice(0,29)+'\u2026':p.t)}</text></g>`}).join('');
 return `<svg class="famsvg" width="${L.w}" height="${L.h}" viewBox="0 0 ${L.w} ${L.h}" aria-hidden="true">${defs}${out.join('')}${pl}</svg>`}
const brief=e=>{const t=(e.br||e.bf||e.d||'').replace(/\s+/g,' ').trim();return t.length>52?t.slice(0,51).replace(/\s+\S*$/,'')+'\u2026':t};
function cardsFor(g,L){return [...L.pos.entries()].map(([i,p])=>{const nd=g.nodes.get(i),e=nd.e,kids=(e.off||[]).length-g.edges.filter(x=>x.k==='pc'&&x.a===i).length;
  return `<button type="button" class="famn ${nd.inCh?'in':'ctx'} ${e.ty==='Female'?'f':'m'}" data-nmo="${i}" style="left:${p.x}px;top:${p.y}px;width:${CW}px;height:${CH}px" title="${esc(e.n)}${nd.inCh?'':' \u2014 not named in this chapter'}"><b>${esc(e.n)}</b><small>${esc(brief(e))}</small>${kids>0?`<em>${kids} ${kids===1?'child':'children'}</em>`:''}</button>`}).join('')}
const NAMEOF=(g,i)=>g.nodes.get(i)?g.nodes.get(i).e.n:'';
function listFor(g){const items=[],pt=e=>e.ty==='Male'?'father':e.ty==='Female'?'mother':'parent';
 g.edges.forEach(e=>{const A=g.nodes.get(e.a),B=g.nodes.get(e.b);if(!A||!B)return;
  if(e.k==='pc'||e.k==='desc')items.push([e.k==='desc'?0:3,`<b>${esc(A.e.n)}</b> is the ${e.k==='desc'?'ancestor (Agagite line)':pt(A.e)} of <b>${esc(B.e.n)}</b>${e.ref?` <span class="mute small">${esc(e.ref)}</span>`:''}`]);
  else if(e.k==='sp')items.push([2,`<b>${esc(A.e.n)}</b> and <b>${esc(B.e.n)}</b> are married${e.ref?` <span class="mute small">${esc(e.ref)}</span>`:''}`]);
  else items.push([1,`<b>${esc(A.e.n)}</b> \u2192 <b>${esc(B.e.n)}</b>: ${esc(e.l)}${e.ref?` <span class="mute small">${esc(e.ref)}</span>`:''}`])});
 return items.sort((a,b)=>a[0]-b[0]).slice(0,40).map(x=>x[1])}
// ---- the view ----
function view(){const x=X(),nm=NM();if(!x||!nm)return'';const K=x.kjv();
 const wait='<div class="card"><div class="skel"></div><div class="skel"></div><div class="skel"></div></div>';
 if(!K)return wait;if(!nm.ready()){nm.load(()=>{try{render()}catch(e){}});return nm.err?'<div class="card"><p class="mute">The names data could not be loaded.</p></div>':wait}
 const b=x.ST.bk,c=x.ST.ch,S=st(),names=BIBN();let g;try{g=build(b,c)}catch(e){return'<div class="card"><p class="mute">The family tree could not be drawn for this chapter.</p></div>'}
 const ref=`${names[b]} ${c}`,nIn=g.people.length;
 const head=`<div class="card famhead"><div class="famt"><div><h2 class="parh">Family tree</h2><p class="mute small">${esc(ref)} \u00B7 ${nIn} ${nIn===1?'person':'people'} named</p></div><div class="famctl"><button class="df-tog${S.ctx?' on':''}" data-fam="ctx" aria-pressed="${!!S.ctx}"><span class="df-sw" aria-hidden="true"></span>Show relatives not in this chapter</button></div></div></div>`;
 if(!g.nodes.size){return head+`<div class="card"><p class="mute">${nIn?'The people named here have no recorded family links in the names data.':'No people are named in this chapter.'}</p>${g.alone.length?`<div class="nmcs">${g.alone.map(i=>nm.chip(i)).join('')}</div>`:''}</div>`}
 const L=layout(g.nodes,g.edges),list=listFor(g);
 const leg=`<div class="famleg"><span><i class="lg-in"></i>Named in this chapter</span><span><i class="lg-ctx"></i>Relative or connection not named here</span><span><i class="lg-pc"></i>Parent \u2192 child</span><span><svg class="lg-rings" width="22" height="14" viewBox="0 0 22 14" aria-hidden="true"><g fill="none" stroke="#B8913F" stroke-width="1.6"><circle cx="8" cy="7" r="5"/><circle cx="14" cy="7" r="5"/></g></svg>Married</span><span><i class="lg-rel"></i>Other link</span></div>`;
 return head+`<div class="card famcard"><div class="famtools"><span class="mute small">Tap a person for their full page</span><div class="famz"><button class="g s" data-fam="z:-" aria-label="Zoom out">\u2212</button><button class="g s" data-fam="z:fit">Fit</button><button class="g s" data-fam="z:+" aria-label="Zoom in">+</button></div></div>
<div class="famwrap" data-fw="${L.w}" data-fh="${L.h}" role="group" aria-label="Family tree of ${esc(ref)}"><div class="famsc"><div class="fam" style="width:${L.w}px;height:${L.h}px">${svgFor(g,L)}${cardsFor(g,L)}</div></div></div>${leg}</div>
${list.length?`<div class="card famlist"><h3>Connections</h3><ul>${list.map(h=>`<li>${h}</li>`).join('')}</ul></div>`:''}
${g.alone.length?`<div class="card"><h3 class="famh3">Named here, with no recorded family links</h3><div class="nmcs">${g.alone.map(i=>nm.chip(i)).join('')}</div></div>`:''}${g.more?`<p class="mute small">${g.more} more people in this chapter are not drawn.</p>`:''}`}
// ---- fit / zoom ----
function fit(){const S=X()&&X().ST&&X().ST.fam;$$('.famwrap').forEach(w=>{const cw=+w.dataset.fw,ch=+w.dataset.fh,sc=w.firstElementChild,fam=sc&&sc.firstElementChild;if(!fam)return;const avail=w.clientWidth||cw;let z=!S||S.z==='fit'?Math.min(1,avail/cw):S.z;z=Math.max(.35,Math.min(1.8,z));fam.style.transform=`scale(${z})`;sc.style.width=Math.ceil(cw*z)+'px';sc.style.height=Math.ceil(ch*z)+'px';w.style.maxHeight=Math.min(Math.ceil(ch*z)+2,820)+'px'})}
const $$=(s,r)=>[...(r||D0).querySelectorAll(s)];
let timer=0;const mo=new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(fit,30)});
function start(){const v=D0.getElementById('view');if(v)mo.observe(v,{childList:true,subtree:true});W.addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(fit,60)});fit()}
if(D0.readyState==='loading')D0.addEventListener('DOMContentLoaded',start);else start();
D0.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-fam]');if(!t||!X())return;const a=t.dataset.fam,S=st();
 if(a==='ctx'){S.ctx=S.ctx?0:1;persist();try{render()}catch(x){}return}
 if(a.startsWith('z:')){const cur=S.z==='fit'?(()=>{const w=$$('.famwrap')[0];return w?Math.min(1,(w.clientWidth||1)/(+w.dataset.fw||1)):1})():S.z,v=a.slice(2);S.z=v==='fit'?'fit':Math.max(.35,Math.min(1.8,Math.round((cur+(v==='+'?.15:-.15))*100)/100));persist();fit()}});
W.FAMX={view,build,layout,fit,count:()=>0};
})();
