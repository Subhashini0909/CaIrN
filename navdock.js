/* Study navigation dock + chapter guide panel.
   Works on top of the existing views: after every render it gathers the section switch, sub-tabs and version switch
   (or Deep Study's tabs and chapter arrows) into one sticky bar, and adds a "Guide" button to the reading tools
   that opens "How to read this chapter" and "People and places" without scrolling to the bottom. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),root=document.documentElement;
let min=false,lastY=scrollY,tick=0,ro=null,trig=null,cgTab='guide';

/* The tab row (sub-tabs, or Deep Study's tabs) always stays on screen; only the row above it tucks away. */
function dockH(){const d=$('#view>.sdock');if(!d){root.style.setProperty('--dockh','0px');return}
 const tr=d.querySelector('.seg.main,.dsx-tabs'),shift=tr?tr.offsetTop:d.offsetHeight+4;
 d.style.setProperty('--dkshift',shift+'px');root.style.setProperty('--dockh',(min?d.offsetHeight-shift:d.offsetHeight)+'px')}

function build(v){
 if(v.querySelector(':scope>.sdock'))return;
 const g=v.querySelector(':scope>.grpseg');
 if(!g||!g.querySelector('[data-tab="bible"]'))return;           // only the Bible group: Plan / Study / Deep Study
 const dock=document.createElement('div');dock.className='sdock';v.insertBefore(dock,g);dock.appendChild(g);
 const main=v.querySelector(':scope>.seg.main');if(main)dock.appendChild(main);
 const ver=[...v.children].find(e=>e.classList&&e.classList.contains('seg')&&!e.classList.contains('main')&&!e.classList.contains('grpseg'));
 if(ver){if(matchMedia('(max-width:860px)').matches)v.insertBefore(ver,dock.nextSibling);else dock.appendChild(ver)}   // phones: version switch scrolls with the page, keeping the dock slim
 const tabs=v.querySelector('.dsx-tabs');
 if(tabs){const t=v.querySelector('.dsx-t'),pc=v.querySelector('.dsx-nav [data-dp="pc"]'),nc=v.querySelector('.dsx-nav [data-dp="nc"]');
  if(t&&pc&&nc){const n=document.createElement('div');n.className='dk-ch';
   n.innerHTML=`<button data-dp="pc" aria-label="Previous chapter"${pc.disabled?' disabled':''}>\u2039</button><b>${t.textContent.replace(/\s+/g,' ').trim()}</b><button data-dp="nc" aria-label="Next chapter"${nc.disabled?' disabled':''}>\u203A</button>`;dock.appendChild(n)}
  dock.appendChild(tabs)}
 if(ro)ro.disconnect();if('ResizeObserver' in window){ro=new ResizeObserver(dockH);ro.observe(dock)}
 min=false;v.classList.remove('dock-min');dockH();
}

function addGuide(v){
 const bar=v.querySelector('.rd .rdh .tools');if(!bar||bar.querySelector('.cgbtn'))return;
 const g=v.querySelector('.rd .rguide'),p=v.querySelector('.rd .nmlist');if(!g&&!p)return;
 const n=p&&p.querySelector('.nmtag'),b=document.createElement('button');b.className='g s cgbtn';b.dataset.cg='open';b.setAttribute('aria-haspopup','dialog');
 b.innerHTML='Guide'+(n?`<i>${n.textContent}</i>`:'');b.title='How to read this chapter, people and places';bar.appendChild(b);
}

/* ---- panel ---- */
function parts(){const v=$('#view'),o=[],g=v&&v.querySelector('.rd .rguide'),p=v&&v.querySelector('.rd .nmlist');
 if(g)o.push(['guide','How to read',g]);if(p){const n=p.querySelector('.nmtag');o.push(['people','People and places'+(n?' ('+n.textContent+')':''),p])}return o}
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
 if(a==='open'){cgTab=parts()[0]?parts()[0][0]:'guide';open(t)}else if(a==='close')close();else if(a.startsWith('tab:')){cgTab=a.slice(4);fill()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.cgpanel.on')&&!$('.nmsheet'))close()});

/* ---- tuck away on scroll down, return on scroll up ---- */
function onScroll(){tick=0;const v=$('#view'),d=v&&$('#view>.sdock');if(!d)return;const y=scrollY,dy=y-lastY;
 d.classList.toggle('stuck',y>6);
 if(y<90||dy<-4){if(min){min=false;v.classList.remove('dock-min');dockH()}}
 else if(dy>8&&!d.contains(document.activeElement)){if(!min){min=true;v.classList.add('dock-min');dockH()}}
 if(Math.abs(dy)>4)lastY=y}
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(onScroll)},{passive:true});
addEventListener('resize',dockH);

/* ---- follow every render ---- */
function run(){const v=$('#view');if(!v)return;build(v);addGuide(v);if($('.cgpanel.on'))fill();lastY=scrollY}
const v=$('#view');if(v){new MutationObserver(run).observe(v,{childList:true});run()}
})();
