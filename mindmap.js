/* Mind maps: a root idea on the left, coloured branches in the middle, tappable leaves on the right.
   MM.render(rootText, [{t:'Branch', l:[{t:'Leaf', a:'action'}]}]) returns an SVG string.
   Actions: atle:<event index> | atlp:<place id> | atlpn:<place name> | nm:<name id> | mmgo:<b.c.v> */
(()=>{
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const PAL=['#3E63C4','#2E8B5A','#C98A1B','#B0457F','#6C58C9','#1E8A96'];
const wrap=(t,n,m)=>{const L=[];let c='';String(t).split(/\s+/).forEach(x=>{if((c+' '+x).trim().length>n&&c){L.push(c);c=x}else c=(c+' '+x).trim()});if(c)L.push(c);if(L.length>m){L.length=m;L[m-1]=L[m-1].replace(/.$/,'')+'\u2026'}return L};
const cur=(x1,y1,x2,y2)=>{const m=(x1+x2)/2;return `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`};
const LH=14,RW=98,X2=122,BW=104,X3=268,LW=230;
const tl=(L,x,top,h,anchor,fill)=>{const y0=top+(h-(L.length-1)*LH)/2+4;return `<text x="${x}" y="${y0}" text-anchor="${anchor}" style="font:500 11.5px system-ui,sans-serif;fill:${fill||'var(--ink,#1b1d2e)'}">${L.map((s,i)=>`<tspan x="${x}" dy="${i?LH:0}">${esc(s)}</tspan>`).join('')}</text>`};
const render=(root,brs)=>{
 brs=(brs||[]).filter(b=>b.l&&b.l.length);if(!brs.length)return '<p class="dp-m mute small">There is not enough data for a mind map here yet.</p>';
 let y=6;const B=brs.map((br,i)=>{const ls=br.l.slice(0,10).map(l=>{const L=wrap(l.t,36,12);return Object.assign({L,h:L.length*LH+10},l)});const bh=ls.reduce((s,l)=>s+l.h+6,-6),o={br,col:PAL[i%PAL.length],ls,y,bh,cy:y+bh/2};y+=bh+14;return o});
 const H=y-8,rc=H/2,RL=wrap(root,13,3),rh=RL.length*LH+16;let s='';
 B.forEach(o=>{const bl=wrap(o.br.t,14,2),bh=bl.length*LH+14;
  s+=`<path d="${cur(RW,rc,X2,o.cy)}" fill="none" stroke="${o.col}" stroke-width="2"/><rect x="${X2}" y="${o.cy-bh/2}" width="${BW}" height="${bh}" rx="10" fill="${o.col}" fill-opacity=".16" stroke="${o.col}" stroke-width="1.5"/>${tl(bl,X2+BW/2,o.cy-bh/2,bh,'middle')}`;
  let ly=o.y;o.ls.forEach(l=>{const g=l.a?` data-mm="${esc(l.a)}" role="button" tabindex="0"`:'';
   s+=`<path d="${cur(X2+BW,o.cy,X3,ly+l.h/2)}" fill="none" stroke="${o.col}" stroke-opacity=".6" stroke-width="1.5"/><g${g}><rect x="${X3}" y="${ly}" width="${LW}" height="${l.h}" rx="8" fill="var(--card,#fff)" stroke="${o.col}" stroke-opacity="${l.a?1:.55}" stroke-width="1.2"/>${tl(l.L,X3+10,ly,l.h,'start')}</g>`;ly+=l.h+6})});
 s+=`<rect x="0" y="${rc-rh/2}" width="${RW}" height="${rh}" rx="12" fill="#1D2757"/>${tl(RL,RW/2,rc-rh/2,rh,'middle','#F6E7B8')}`;
 return `<div class="mm"><svg viewBox="0 0 ${X3+LW+4} ${H}" role="img" aria-label="Mind map: ${esc(root)}"><title>Mind map: ${esc(root)}</title>${s}</svg></div>`};
const sents=t=>String(t||'').split(/(?<=[.!?])\s+/).filter(Boolean);
const mod=n=>window.modernName?modernName(n):'';
const chapter=(b,c)=>{const ci=(window.CHAPINFO||{})[b],cc=ci&&ci[c-1];if(!cc||!window.NM||!NM.ready||!NM.ready())return '';
 const nv=(NM.cfg.vc&&NM.cfg.vc(b,c))||0,ev=new Map();for(let v=1;v<=nv;v++)(NM.evFor?NM.evFor(b,c,v):[]).forEach(e=>{if(e._i!=null&&!ev.has(e._i)&&!/^Lifetime of /.test(e.t))ev.set(e._i,e)});
 const G=NM.chapter(b,c,nv)||{p:[],l:[]};
 return render(BIB[b][0]+' '+c,[
  {t:'Story',l:sents(cc[0]).slice(0,10).map(t=>({t}))},
  {t:'Events',l:[...ev.entries()].slice(0,8).map(([i,e])=>({t:e.t+(e.y?' ('+(e.c?e.y:'about '+e.y)+')':''),a:'atle:'+i}))},
  {t:'People',l:G.p.slice(0,8).map(i=>({t:NM.names(i).n,a:'nm:'+i}))},
  {t:'Places',l:G.l.slice(0,8).map(i=>{const n=NM.names(i).n,m=mod(n);return{t:n+(m?' \u2192 '+m:''),a:'atlp:'+i}})},
  {t:'Key words',l:(cc[1]||[]).slice(0,8).map(t=>({t:t[0]+': '+t[1]}))}])};
window.MM={render,chapter,wrap,sents};
const act=a=>{if(!a)return;const i=a.indexOf(':'),k=a.slice(0,i),v=a.slice(i+1);
 if(k==='atle'&&window.ATL)ATL.event(+v);else if(k==='atlp'&&window.ATL)ATL.place(+v);
 else if(k==='atlpn'&&window.ATL&&window.NM&&NM.idx){const n=NM.idx(v);if(n!=null)ATL.place(n)}
 else if(k==='nm'&&window.NM&&NM.open)NM.open(+v);
 else if(k==='mmgo')window.dispatchEvent(new CustomEvent('mmgo',{detail:v.split('.').map(Number)}))};
document.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('[data-mm]');if(g)act(g.dataset.mm)});
document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const g=e.target.closest&&e.target.closest('[data-mm]');if(g){e.preventDefault();act(g.dataset.mm)}});
})();