/* Study navigation dock + chapter guide panel.
   Works on top of the existing views: after every render it gathers the section switch, sub-tabs and version switch
   (or Deep Study's tabs and chapter arrows) into one sticky bar, and adds a "Guide" button to the reading tools
   that opens "How to read this chapter" and "People and places" without scrolling to the bottom. */
(()=>{
if(typeof GRP!=='undefined')GRP.bible=[['bible','Plan'],['study','Study']];   // Study and Deep Study are one tab now
const $=(s,r=document)=>r.querySelector(s),root=document.documentElement;
let min=false,lastY=scrollY,tick=0,ro=null,trig=null,cgTab='guide';

/* The tab row (sub-tabs, or Deep Study's tabs) always stays on screen; only the row above it tucks away. */
function dockH(){const d=$('#view>.sdock');if(!d){root.style.setProperty('--dockh','0px');return}
 const tr=d.querySelector('.hubtabs'),shift=tr?tr.offsetTop:d.offsetHeight+4;
 d.style.setProperty('--dkshift',shift+'px');root.style.setProperty('--dockh',(min?d.offsetHeight-shift:d.offsetHeight)+'px')}

/* ---- one Study tab: reading, chapter study and the library share one row ---- */
const MAIN=[['s:read','Read'],['d:verses','Verse by verse']],
 EXPLORE=[['s:fam','Family tree','The people in this chapter as a connected tree \u2014 parents, spouses and story links.','\u{1F333}'],['s:par','Parallel passages','The same story or text in other places, side by side, with the differences marked.','\u{1F4D6}'],['d:mind','Mind map','See the chapter as a map of people, places and ideas.','\u{1F9E0}'],['d:links','Connections','Cross-references and related passages from this chapter.','\u{1F517}'],['d:time','Timeline','Where this chapter sits in Bible history.','\u23F3']],
 MORE=[['s:tv','Treasured verses'],['s:q','My questions'],['s:par','Parallel passages'],['s:search','Search'],['s:notes','Study notes'],['d:notes','Chapter notes'],['s:bg','Background'],['s:plans','Plans'],['s:tl','Bible timeline']];
const inTab=()=>typeof tab!=='undefined'&&(tab==='study'||tab==='deep');
const cur=()=>{const X=window.STUDYX,D=window.DEEPX;return tab==='deep'?'d:'+(D?D.ST.t:'verses'):'s:'+(X?X.U.sub:'read')};
function hubRow(){const c=cur(),mo=MORE.find(x=>x[0]===c),ex=EXPLORE.find(x=>x[0]===c),rd=$('#view .card.rd'),r=document.createElement('div');r.className='hubtabs';r.setAttribute('role','tablist');
 r.innerHTML=MAIN.map(([k,l])=>`<button role="tab" class="${k===c?'on':''}" aria-selected="${k===c}" data-hub="${k}">${l}</button>`).join('')
  +(ex?`<button role="tab" class="on" aria-selected="true" data-hub="${ex[0]}">${ex[1]}</button>`:'')
  +(rd?'':`<button class="hubguide" data-cg="open" aria-haspopup="dialog">Guide</button>`)
  +`<button class="hubmoreb${mo?' on':''}" data-hub="more" aria-haspopup="menu" aria-expanded="false">${mo?mo[1]:'More'} <span aria-hidden="true">\u25BE</span></button>`;return r}
function closeMenu(){const m=$('.hubmenu');if(m)m.remove();const b=$('.hubmoreb[aria-expanded="true"]');if(b)b.setAttribute('aria-expanded','false')}
function openMenu(btn){if($('.hubmenu')){closeMenu();return}const c=cur(),m=document.createElement('div');m.className='hubmenu';m.setAttribute('role','menu');
 m.innerHTML=MORE.map(([k,l])=>`<button role="menuitem" class="${k===c?'on':''}" data-hub="${k}">${l}</button>`).join('');document.body.appendChild(m);
 const r=btn.getBoundingClientRect(),w=m.offsetWidth;m.style.top=r.bottom+6+'px';m.style.left=Math.max(8,Math.min(innerWidth-w-8,r.right-w))+'px';btn.setAttribute('aria-expanded','true');const f=m.querySelector('button');f&&f.focus()}
function openHub(id){const X=window.STUDYX,D=window.DEEPX;if(!X||!D)return;const side=id[0],key=id.slice(2),from=cur()[0];
 if(X.U.edit&&!confirm('Discard this unsaved note?'))return;
 if(side!==from){if(from==='s'){D.ST.b=X.ST.bk;D.ST.c=X.ST.ch;D.ST.v=1;D.ST.vo=0;D.ST.xall=0}else{X.ST.bk=D.ST.b;X.ST.ch=D.ST.c}}   // the chapter follows you between the two halves
 if(side==='s'){tab='study';const U=X.U;U.sub=key;if(key==='par'&&window.PARX)PARX.focus(from==='s'?X.ST.bk:D.ST.b,from==='s'?X.ST.ch:D.ST.c);U.edit=null;U.nid=null;U.from=0}else{tab='deep';D.ST.t=key}
 D.save();save();render(true);scrollTo({top:0})}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-hub]');
 if(!b){if(!e.target.closest('.hubmenu'))closeMenu();return}
 const a=b.dataset.hub;if(a==='more')return openMenu(b);closeMenu();if($('.cgpanel.on'))close();openHub(a)});
window.NAVDOCK={go:openHub,close,open:(t)=>{if(t)cgTab=t;open(null)},refresh:()=>{if($('.cgpanel.on'))fill();sideFill()}};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
addEventListener('scroll',closeMenu,{passive:true});addEventListener('resize',closeMenu);

function build(v){
 if(v.querySelector(':scope>.sdock'))return;
 const g=v.querySelector(':scope>.grpseg');
 if(!g||!g.querySelector('[data-tab="bible"]'))return;           // only the Bible group: Plan / Study
 const dock=document.createElement('div');dock.className='sdock';v.insertBefore(dock,g);dock.appendChild(g);
 if(tab==='deep'){const s=g.querySelector('[data-tab="study"]');if(s){s.classList.add('on');s.setAttribute('aria-selected','true')}}   // Deep Study is part of the Study tab now
 const main=v.querySelector(':scope>.seg.main');if(main)main.remove();
 const ver=[...v.children].find(e=>e.classList&&e.classList.contains('seg')&&!e.classList.contains('main')&&!e.classList.contains('grpseg'));
 if(ver){if(matchMedia('(max-width:860px)').matches)v.insertBefore(ver,dock.nextSibling);else dock.appendChild(ver)}   // phones: version switch scrolls with the page, keeping the dock slim
 const tabs=v.querySelector('.dsx-tabs');
 if(tabs){const t=v.querySelector('.dsx-t'),pc=v.querySelector('.dsx-nav [data-dp="pc"]'),nc=v.querySelector('.dsx-nav [data-dp="nc"]');
  if(t&&pc&&nc){const n=document.createElement('div');n.className='dk-ch';
   n.innerHTML=`<button data-dp="pc" aria-label="Previous chapter"${pc.disabled?' disabled':''}>\u2039</button><b>${t.textContent.replace(/\s+/g,' ').trim()}</b><button data-dp="nc" aria-label="Next chapter"${nc.disabled?' disabled':''}>\u203A</button>`;dock.appendChild(n)}
  tabs.remove()}
 if(inTab())dock.appendChild(hubRow());
 if(ro)ro.disconnect();if('ResizeObserver' in window){ro=new ResizeObserver(dockH);ro.observe(dock)}
 min=false;v.classList.remove('dock-min');dockH();
}

function addGuide(v){
 const bar=v.querySelector('.rd .rdh .tools');if(!bar||bar.querySelector('.cgbtn'))return;
 const g=v.querySelector('.rd .rguide'),p=v.querySelector('.rd .nmlist');if(!g&&!p)return;
 const n=p&&p.querySelector('.nmtag'),b=document.createElement('button');b.className='g s cgbtn';b.dataset.cg='open';b.setAttribute('aria-haspopup','dialog');
 b.innerHTML='Guide'+(n?`<i>${n.textContent}</i>`:'');b.title='Explain this passage, chapter summary, about the book, how to read, people and places';bar.appendChild(b);
}

/* ---- panel ---- */
function parts(){const v=$('#view'),o=[],q=s=>v&&v.querySelector('.rd '+s),g=q('.rguide'),p=q('.nmlist');
 {const e=q('.exp'),c=q('.chintro');if(e||c)o.push(['chap','Chapter summary',summary(e,c)])}
 {const e=q('.bkabout');if(e)o.push(['abook','About the book',e]);
  else if(!v||!v.querySelector('.rd')){const D=window.DEEPX;if(D&&D.about){const h=D.about();if(h){const d=document.createElement('div');d.innerHTML=h;o.push(['abook','About the book',d])}}}}
 if(g)o.push(['guide','How to read',g]);if(p){const n=p.querySelector('.nmtag');o.push(['people','People and places'+(n?' ('+n.textContent+')':''),p])}
 if(window.KW)o.push(['kw','Key words'+(KW.count()?' ('+KW.count()+')':''),KW.panel()]);
 o.push(['explore','Explore',explore()]);return o}
/* One tab for "Explain this passage" and "Chapter summary and character study": the full summary replaces the two-sentence one,
   "Why it matters" and the chapter overview button stay, and the character study follows. */
function summary(ex,ch){const w=document.createElement('div');w.className='cgsum';
 const chs=ch&&ch.querySelector('.chs'),chars=ch?[...ch.querySelectorAll('.chc')]:[];
 if(ex){const c=ex.cloneNode(true),rows=[...c.querySelectorAll('dl>div')],h=c.querySelector('h3');
  if(h)h.remove();
  if(chs&&rows[0]){const dd=rows[0].querySelector('dd');if(dd)dd.innerHTML=chs.innerHTML}
  if(rows[1]&&chars.length)rows[1].remove();   // the character study below already names everyone
  w.appendChild(c)}
 else if(chs)w.appendChild(chs.cloneNode(true));
 if(chars.length){const h=ch.querySelector('h3');if(h)w.appendChild(h.cloneNode(true));chars.forEach(x=>w.appendChild(x.cloneNode(true)))}
 return w}
function explore(){const d=document.createElement('div'),c=cur();d.className='cgex';
 let np=0;try{const x=window.STUDYX;if(x&&window.PARX)np=PARX.count(x.ST.bk,x.ST.ch)}catch(e){}
 d.innerHTML=EXPLORE.map(([k,l,s,i])=>`<button type="button" class="${k===c?'on':''}" data-hub="${k}"><span class="cgi" aria-hidden="true">${i}</span><span class="cgt"><b>${l}${k==='s:par'&&np?` <em class="cgn">${np} in this chapter</em>`:''}</b><small>${s}</small></span><span class="cgo" aria-hidden="true">\u203A</span></button>`).join('');return d}
function ensurePanel(){let s=$('.cgscrim');if(s)return;
 s=document.createElement('div');s.className='cgscrim';s.dataset.cg='close';
 const p=document.createElement('aside');p.className='cgpanel';p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');p.setAttribute('aria-label','Chapter guide');
 p.innerHTML='<header><h2>Chapter guide</h2><button data-cg="close" aria-label="Close">\u2715</button></header><div class="cgtabs" role="tablist"></div><div class="cgbody"></div>';
 document.body.append(s,p)}
function fill(){const p=$('.cgpanel');if(!p)return;const L=parts();if(!L.length){close();return}
 if(!L.some(x=>x[0]===cgTab))cgTab=L[0][0];
 p.querySelector('.cgtabs').innerHTML=L.length>1?L.map(([k,l])=>`<button role="tab" class="${k===cgTab?'on':''}" aria-selected="${k===cgTab}" data-cg="tab:${k}">${l}</button>`).join(''):'';
 const b=p.querySelector('.cgbody'),src=L.find(x=>x[0]===cgTab)[2].cloneNode(true);src.setAttribute('open','');b.replaceChildren(src)}
function open(t){ensurePanel();trig=t||null;fill();$('.cgscrim').classList.add('on');const p=$('.cgpanel');p.classList.add('on');const c=p.querySelector('header button');c&&c.focus()}
function close(){const s=$('.cgscrim'),p=$('.cgpanel');if(!p)return;s.classList.remove('on');p.classList.remove('on');if(trig&&trig.isConnected)trig.focus();trig=null}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-cg]');if(!t)return;const a=t.dataset.cg;
 if(a==='open'){const L=parts();cgTab=L.some(x=>x[0]==='chap')?'chap':'explore';open(t)}else if(a==='close')close();else if(a.startsWith('tab:')){cgTab=a.slice(4);fill()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.cgpanel.on')&&!$('.nmsheet'))close()});

/* ---- tuck away on scroll down, return on scroll up ---- */
function onScroll(){tick=0;const v=$('#view'),d=v&&$('#view>.sdock');if(!d)return;const y=scrollY,dy=y-lastY;
 d.classList.toggle('stuck',y>6);
 if(y<90||dy<-4){if(min){min=false;v.classList.remove('dock-min');dockH()}}
 else if(dy>8&&!d.contains(document.activeElement)){if(!min){min=true;v.classList.add('dock-min');dockH()}}
 if(Math.abs(dy)>4)lastY=y}
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(onScroll)},{passive:true});
addEventListener('resize',dockH);

/* ---- side column: on wide screens it stays beside the text while you read; on narrow screens a floating Guide button opens it ---- */
const WIDE=matchMedia('(min-width:1180px)');
function sideRail(v){const rd=v.querySelector('.card.rd');if(!rd||rd.querySelector(':scope>.rdside')||!WIDE.matches)return;
 const items=['.bgwrap','.jrn'].map(s=>rd.querySelector(':scope>'+s)).filter(Boolean),scr=rd.querySelector(':scope>.scr');
 if(!items.length||!scr)return;const a=document.createElement('div');a.className='rdside';a.setAttribute('role','complementary');a.setAttribute('aria-label','Chapter context');
 rd.insertBefore(a,scr);items.forEach(e=>a.appendChild(e))}
/* People and places + Key words, in short, under the journal: always open, nothing to expand. The Guide keeps the full versions. */
function sideFill(){const v=$('#view'),a=v&&v.querySelector('.card.rd>.rdside');if(!a)return;let q=a.querySelector(':scope>.rdq');
 const nl=v.querySelector('.rd .nmlist'),gs=nl?[...nl.querySelectorAll('.nmgrp')]:[],n=nl&&nl.querySelector('.nmtag'),kw=window.KW?KW.quick():'',kn=window.KW?KW.count():0;
 if(!gs.length&&!kw){if(q)q.remove();return}
 if(!q){q=document.createElement('section');q.className='rdq';a.appendChild(q)}
 const act=document.activeElement,typing=act&&act.id==='kwin'&&q.contains(act);if(typing)return;
 q.innerHTML=(gs.length?`<div class="rdq-s"><h3>People and places${n?` <i>${n.textContent}</i>`:''}</h3>${gs.map(g=>g.outerHTML).join('')}</div>`:'')
  +(kw?`<div class="rdq-s"><h3>Key words${kn?` <i>${kn}</i>`:''}</h3>${kw}</div>`:'')}
(WIDE.addEventListener?WIDE.addEventListener.bind(WIDE,'change'):WIDE.addListener.bind(WIDE))(()=>{if(typeof tab!=='undefined'&&(tab==='study'||tab==='deep'))render()});
function floatBtn(v){let f=$('.cgfab');const rd=v.querySelector('.card.rd'),ok=rd&&!WIDE.matches&&parts().length;
 if(!ok){if(f)f.remove();return}
 if(!f){f=document.createElement('button');f.className='cgfab';f.dataset.cg='open';f.setAttribute('aria-haspopup','dialog');f.setAttribute('aria-label','Open chapter guide');f.innerHTML='<span aria-hidden="true">\u2630</span> Guide';document.body.appendChild(f)}}

/* ---- "Chapter overview" button under "Explain this passage" ---- */
function covBtn(v){const x=v.querySelector('.rd .exp');if(!x||x.querySelector('.cvbtn'))return;
 const b=document.createElement('button');b.type='button';b.className='g s cvbtn';b.dataset.cov='1';b.setAttribute('aria-haspopup','dialog');b.innerHTML='\u{1F4CA} Chapter overview';x.appendChild(b)}

/* ---- follow every render ---- */
function run(){const v=$('#view');if(!v)return;build(v);addGuide(v);sideRail(v);sideFill();covBtn(v);floatBtn(v);if($('.cgpanel.on'))fill();lastY=scrollY}
const v=$('#view');if(v){new MutationObserver(run).observe(v,{childList:true});run()}
})();