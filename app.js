// CaIrN v2
const KEY='daylog.v2',$=(s,r=document)=>r.querySelector(s);
const iso=d=>{const x=new Date(d);return new Date(x-x.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const today=()=>iso(Date.now()),uid=()=>Math.random().toString(36).slice(2,9);
// ---- Security: clean everything that is loaded from storage, a backup file or the cloud ----
function sanitizeState(x,k,d){d=d||0;if(d>14)return null;
 if(Array.isArray(x))return x.map(v=>sanitizeState(v,k,d+1));
 if(x&&typeof x==='object'){const o={};Object.keys(x).forEach(n=>{if(n==='__proto__'||n==='constructor'||n==='prototype')return;o[n]=sanitizeState(x[n],n,d+1)});return o}
 if(typeof x==='string'){
  if(k==='date'||k==='next'||k==='end'||k==='start')return /^\d{4}-\d{2}-\d{2}([T ][\d:.+\-Zz]*)?$/.test(x)?x:'';
  if(k==='time')return /^\d{1,2}:\d{2}(:\d{2})?$/.test(x)?x:'';
  if(k==='id'||k==='uid')return x.replace(/[^\w.~:-]/g,'').slice(0,64);
  if(k==='cur')return x.replace(/[<>&"'`]/g,'').slice(0,6)||'\u20B9'}
 return x}
function loadState(){const raw=localStorage.getItem(KEY)||localStorage.getItem('daylog.v1');if(!raw)return null;
 try{const j=JSON.parse(raw);return j&&typeof j==='object'&&!Array.isArray(j)?sanitizeState(j):null}
 catch{try{localStorage.setItem('daylog.corrupt',raw)}catch{}return null}}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let S=loadState()||{days:{},tasks:[],tx:[]};
S.days=S.days||{};S.tasks=S.tasks||[];S.tx=S.tx||[];S.lim=S.lim||{};S.goals=Object.assign({budget:1000},S.goals);S.cur=S.cur||'₹';S.events=S.events||[];S.bible=S.bible||null;S.rc=S.rc||{};S.bgoals=S.bgoals||[];if(!Array.isArray(S.banks)||!Array.isArray(S.cards)){/* one-time: turn the old flat "Paid with" list into banks and credit cards */S.banks=[];S.cards=[];(Array.isArray(S.pm)?S.pm:[]).forEach(p=>{if(typeof p!=='string')return;if(/credit/i.test(p)){const m=p.match(/^(\S+)\s+(.*?)\s*Credit$/i)||[],nt=/rupay/i.test(p)?'RuPay':/visa/i.test(p)?'Visa':/master/i.test(p)?'Mastercard':'';S.cards.push({n:p,b:m[1]||'',c:/^(rupay|visa|mastercard)$/i.test(m[2]||'')?'':(m[2]||''),nt,l:S.lim[p]||0})}else if(/debit/i.test(p)){const b=p.replace(/\s*debit\s*$/i,'').trim();if(b&&!S.banks.includes(b))S.banks.push(b)}})}
const save=()=>{S.mod=Date.now();localStorage.setItem(KEY,JSON.stringify(S));window.Cloud&&Cloud.queue()};
const money=n=>esc(S.cur)+Number(n).toLocaleString(undefined,{maximumFractionDigits:2});
const last=n=>[...Array(n)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-(n-1-i));return iso(d)});
const spend=d=>S.tx.filter(t=>t.date===d&&t.type==='dr').reduce((a,t)=>a+t.amount,0);
const toast=(m,u)=>{let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.appendChild(t);t.addEventListener('click',e=>{e.stopPropagation();if(e.target.closest('button')&&t._u){const f=t._u;t._u=null;t.classList.remove('on');f()}})}clearTimeout(t._t);t._u=u||null;t.innerHTML='<span>'+esc(m)+'</span>'+(u?'<button>Undo</button>':'');t.classList.add('on');t._t=setTimeout(()=>t.classList.remove('on'),4500)};
const KIND=p=>/credit/i.test(p||'')?'card':/later|in 3|\bemi\b|\bloan\b|kadan/i.test(p||'')?'later':'cash';
// ---- Payments: methods, banks, card types, cash/bank split ----
const PMT=[['upi','UPI'],['cash','Cash'],['debit','Debit card'],['credit','Credit card'],['later','Pay later'],['in3','Pay in 3'],['emi','EMI'],['loan','Loan'],['netb','Net banking'],['cheque','Cheque'],['kadan','Shop credit (Kadan)']],
 PLAB={upi:'UPI',cash:'Cash',later:'Pay Later',in3:'Pay in 3',emi:'EMI',loan:'Loan',netb:'Net banking',cheque:'Cheque',kadan:'Shop credit (Kadan)'},
 NEEDBANK=['upi','netb','cheque','debit'],
 BANKS=['SBI','Indian Bank','Canara Bank','Indian Overseas Bank (IOB)','Bank of Baroda','Union Bank','Punjab National Bank','Bank of India','Central Bank of India','UCO Bank','Tamilnad Mercantile Bank (TMB)','City Union Bank','Karur Vysya Bank (KVB)','South Indian Bank','CSB Bank','Dhanlaxmi Bank','Federal Bank','HDFC Bank','ICICI','Axis Bank','Kotak Mahindra Bank','IDFC FIRST Bank','IndusInd Bank','Yes Bank','RBL Bank','Bandhan Bank','AU Small Finance Bank','Equitas Small Finance Bank','Ujjivan Small Finance Bank','India Post Payments Bank','Post Office Savings','Airtel Payments Bank','Paytm Payments Bank','Standard Chartered','HSBC','Co-operative bank'],
 NETS=['Visa','Mastercard','RuPay','Amex','Diners'],
 CARDX=['Classic / Platinum','Rewards','Cashback','Travel','Fuel','Shopping / co-brand','Lifetime free','Secured (against FD)'],
 CARDS={'SBI':['SimplyCLICK','SimplySAVE','Cashback','BPCL','IRCTC','Elite','PRIME'],'ICICI':['Amazon Pay','Coral','Rubyx','Sapphiro','Platinum','HPCL Super Saver','MakeMyTrip','Emeralde'],'HDFC Bank':['Regalia','Millennia','MoneyBack+','Swiggy','Tata Neu','Pixel','IndianOil','Freedom'],'Axis Bank':['Flipkart','ACE','MyZone','Neo','Magnus','Airtel','Privilege','Select'],'Kotak Mahindra Bank':['Myntra','League Platinum','Royale Signature','PVR INOX','Zen Signature'],'IDFC FIRST Bank':['Millennia','Classic','Select','WOW'],'IndusInd Bank':['Legend','Platinum Aura Edge','Tiger'],'RBL Bank':['Bajaj Finserv SuperCard','ShopRite'],'AU Small Finance Bank':['LIT','Altura','Zenith'],'Federal Bank':['Scapia','Signet','Celesta']};
const parsePm=(pm,src)=>{pm=pm||'';const bk=src&&src!=='Cash'&&src!=='Bank'?src:'';
 if(/^cash$/i.test(pm))return{mt:'cash',ac:''};
 if(/credit/i.test(pm))return{mt:'credit',ac:pm};
 const d=pm.match(/^(.+)\sdebit$/i);if(d)return{mt:'debit',ac:d[1]};
 if(/in 3/i.test(pm))return{mt:'in3',ac:''};if(/later/i.test(pm))return{mt:'later',ac:''};
 const k=Object.keys(PLAB).find(k=>PLAB[k].toLowerCase()===pm.toLowerCase());return k?{mt:k,ac:NEEDBANK.includes(k)?bk:''}:{mt:'upi',ac:bk}};
const pmLabel=q=>q.mt==='debit'?(q.ac?q.ac+' Debit':'Debit card'):q.mt==='credit'?q.ac:PLAB[q.mt]||'',
 srcFor=q=>q.mt==='cash'?'Cash':NEEDBANK.includes(q.mt)?(q.ac||'Bank'):'';
// where an entry's money moved: 'Cash', a bank name, or 'Bank' (older entries that never said which bank)
const srcOf=x=>{if(x.src)return x.src;if(x.type==='cr')return'Bank';const p=x.pm||'';if(/^cash$/i.test(p))return'Cash';const m=p.match(/^(.+)\sdebit$/i);return m?m[1]:'Bank'};
const splitBal=tx=>{const o={};tx.forEach(x=>{const d=x.type==='cr'?x.amount:x.type==='st'?-x.amount:x.type==='dr'&&KIND(x.pm)==='cash'?-x.amount:0;if(d){const k=srcOf(x);o[k]=(o[k]||0)+d}});return o};
const balCard=()=>{const b=splitBal(S.tx.filter(x=>x.date<=month+'-31')),N=['Cash',...S.banks];Object.keys(b).forEach(k=>{if(!N.includes(k)&&Math.abs(b[k])>.004)N.push(k)});
 return `<div class="w-sec">Cash and banks</div><div class="w-dues">${N.map(k=>{const v=b[k]||0;return `<div class="w-due"><div class="w-dn">${k==='Bank'?'Bank (not set)':esc(k)}</div><div class="w-dv num" style="${v<0?'color:#B3282D':''}">${v<0?'−':''}${money(Math.abs(v))}</div><div class="mute">${k==='Cash'?'In hand':k==='Bank'?'Edit entries to pick the bank':'Bank balance'}</div></div>`}).join('')}</div>`};
const dueList=()=>{const L=S.cards.map(c=>c.n),used=p=>S.tx.some(x=>x.pm===p||x.to===p);['Pay Later','Pay in 3'].forEach(p=>{if(!L.includes(p))L.push(p)});['EMI','Loan','Shop credit (Kadan)'].forEach(p=>{if(used(p)&&!L.includes(p))L.push(p)});
 S.tx.forEach(x=>{if(x.type==='dr'&&KIND(x.pm)==='card'&&!L.includes(x.pm)&&Math.abs(owed(x.pm))>.004)L.push(x.pm)});return L};
const pmFlat=()=>['UPI','Cash',...S.banks.map(b=>b+' Debit'),...S.cards.map(c=>c.n),'Pay Later','Pay in 3','EMI','Loan','Shop credit (Kadan)'];
const payFrom=()=>['Cash',...(S.banks.length?S.banks:['Bank'])].map(k=>`<option value="${esc(k)}">${esc(k==='Cash'?'Cash':k+(k==='Bank'?'':' (bank)'))}</option>`).join('');
const newPay=()=>({mt:'upi',ac:'',rk:'bank',rb:'',open:'',mg:false,edit:false});let PAY=newPay();
const curTy=()=>($('#ty')||{}).value||'dr';
const payFix=()=>{if(NEEDBANK.includes(PAY.mt)){if(!S.banks.includes(PAY.ac))PAY.ac=S.banks[0]||''}else if(PAY.mt==='credit'){if(!S.cards.some(c=>c.n===PAY.ac))PAY.ac=''}if(PAY.rk==='bank'&&!S.banks.includes(PAY.rb))PAY.rb=S.banks[0]||''};
const chipRow=(items,sel,attr,kind)=>items.map(n=>{const c=`<button class="wc${n===sel?' on':''}" ${attr}="${esc(n)}">${esc(n)}</button>`;return PAY.mg?`<span class="wcg">${c}<button class="wc x" data-prm="${kind}:${esc(n)}" aria-label="Remove ${esc(n)}">✕</button></span>`:c}).join('');
const addPanel=k=>{const opt=l=>l.map(b=>`<option>${esc(b)}</option>`).join(''),bo=l=>`<option value="">Choose bank</option>${opt(l)}<option value="__o">Other (type the name)</option>`;
 if(k==='bank')return `<div class="w-ap"><select id="nb" aria-label="Bank">${bo(BANKS.filter(b=>!S.banks.includes(b)))}</select><input id="nbo" placeholder="Bank name" hidden><div class="w-act"><button class="g" data-pop="">Cancel</button><button data-pgo="bank">Add bank</button></div></div>`;
 return `<div class="w-ap"><select id="cb" aria-label="Card issuer bank">${bo(BANKS)}</select><input id="cbo" placeholder="Bank name" hidden><select id="cc" aria-label="Card type"><option value="">Choose card type</option></select><input id="cco" placeholder="Card name (e.g. Amazon Pay)" hidden><div class="w-ap2"><select id="cn" aria-label="Card network"><option value="">Network (optional)</option>${opt(NETS)}</select><input id="cl" type="number" inputmode="decimal" min="0" placeholder="Credit limit" aria-label="Credit limit"></div><div class="w-act"><button class="g" data-pop="">Cancel</button><button data-pgo="card">Add card</button></div></div>`};
const payHtml=()=>{payFix();const mt=PAY.mt;let h=`<div class="w-l">Paid with</div><div class="w-chips">${PMT.map(([k,l])=>`<button class="wc${k===mt?' on':''}" data-pmt="${k}">${esc(l)}</button>`).join('')}</div>`;
 if(NEEDBANK.includes(mt)||mt==='credit'){const cr=mt==='credit',items=cr?S.cards.map(c=>c.n):S.banks;
  h+=`<div class="w-l w-lr"><span>${cr?'Which credit card?':mt==='debit'?'Debit card of which bank?':'From which bank?'}</span>${items.length?`<button class="w-lk2" data-pmg="1">${PAY.mg?'Done':'Edit list'}</button>`:''}</div><div class="w-chips">${chipRow(items,PAY.ac,'data-pac',cr?'card':'bank')}<button class="wc add" data-pop="${cr?'card':'bank'}">+ Add ${cr?'credit card':'bank'}</button></div>`;
  if(PAY.open&&curTy()!=='cr')h+=addPanel(PAY.open)}
 else if(mt!=='cash')h+=`<div class="w-hint">Counted as money you owe. Use “Pay bill” when you repay it.</div>`;
 return h};
const recvHtml=()=>{payFix();let h=`<div class="w-l">Received in</div><div class="w-chips"><button class="wc${PAY.rk==='cash'?' on':''}" data-prk="cash">Cash</button><button class="wc${PAY.rk==='bank'?' on':''}" data-prk="bank">Bank</button></div>`;
 if(PAY.rk==='bank'){h+=`<div class="w-l w-lr"><span>Which bank?</span>${S.banks.length?`<button class="w-lk2" data-pmg="1">${PAY.mg?'Done':'Edit list'}</button>`:''}</div><div class="w-chips">${chipRow(S.banks,PAY.rb,'data-prb','bank')}<button class="wc add" data-pop="bank">+ Add bank</button></div>`;if(PAY.open==='bank'&&curTy()==='cr')h+=addPanel('bank')}
 return h};
const syncAdd=id=>{const g=i=>document.getElementById(i);
 if(id==='nb'&&g('nbo'))g('nbo').hidden=g('nb').value!=='__o';
 if(id==='cb'&&g('cb')){g('cbo').hidden=g('cb').value!=='__o';g('cc').innerHTML='<option value="">Choose card type</option>'+(CARDS[g('cb').value]||CARDX).map(c=>`<option>${esc(c)}</option>`).join('')+'<option value="__o">Other (type the name)</option>';g('cco').hidden=true}
 if(id==='cc'&&g('cc'))g('cco').hidden=g('cc').value!=='__o'};
const paintPay=()=>{const a=$('#w-pmrow'),b=$('#w-rcrow');if(a)a.innerHTML=payHtml();if(b)b.innerHTML=recvHtml();if(PAY.open==='card'&&document.getElementById('cb'))syncAdd('cb')};
const payGo=k=>{const g=i=>document.getElementById(i),pick=(a,o)=>g(a).value==='__o'?g(o).value.trim():g(a).value;
 if(k==='bank'){const b=pick('nb','nbo');if(!b)return toast('Choose a bank');if(S.banks.some(x=>x.toLowerCase()===b.toLowerCase()))return toast('That bank is already added');S.banks.push(b);if(curTy()==='cr'){PAY.rk='bank';PAY.rb=b}else PAY.ac=b}
 else{const b=pick('cb','cbo'),t=pick('cc','cco'),nt=g('cn').value,l=parseFloat(g('cl').value)||0;if(!b)return toast('Choose the bank that issued the card');
  const n=(b.replace(/\s+Bank$/i,'')+' '+(t||nt)).replace(/\s+/g,' ').trim()+' Credit';if(S.cards.some(c=>c.n.toLowerCase()===n.toLowerCase()))return toast('That card is already added');
  S.cards.push({n,b,c:t,nt,l});if(l)S.lim[n]=l;PAY.mt='credit';PAY.ac=n}
 PAY.open='';save();paintPay()};
const payRm=sp=>{const i=sp.indexOf(':'),k=sp.slice(0,i),n=sp.slice(i+1);
 if(k==='bank'){const x=S.banks.indexOf(n);if(x<0)return;S.banks.splice(x,1);save();paintPay();toast(n+' removed from your list. Old entries are kept.',()=>{S.banks.splice(Math.min(x,S.banks.length),0,n);save();paintPay()})}
 else{const x=S.cards.findIndex(c=>c.n===n);if(x<0)return;const c=S.cards.splice(x,1)[0];save();paintPay();toast(n+' removed from your list. Old entries are kept.',()=>{S.cards.splice(Math.min(x,S.cards.length),0,c);save();paintPay()})}};
const payClick=D=>{if(D.pmt){PAY.mt=D.pmt;PAY.open='';PAY.mg=false}else if(D.pac!==undefined){PAY.ac=D.pac}else if(D.prk){PAY.rk=D.prk;PAY.open=''}else if(D.prb!==undefined){PAY.rb=D.prb}else if(D.pop!==undefined){PAY.open=D.pop}else if(D.pgo){return payGo(D.pgo)}else if(D.pmg){PAY.mg=!PAY.mg}else if(D.prm){return payRm(D.prm)}paintPay()};
const payInfo=ty=>{if(!$('#w-pmrow')){const pm=$('#pm')?$('#pm').value:'';if(ty==='cr')return{pm:'',src:/^cash$/i.test(pm)?'Cash':'Bank'};return{pm,src:srcFor(parsePm(pm,S.banks[0]))}}
 payFix();if(ty==='cr')return{pm:'',src:PAY.rk==='cash'?'Cash':(PAY.rb||'Bank')};
 if(PAY.mt==='credit'&&!PAY.ac)return{err:S.cards.length?'Choose which credit card':'Add your credit card first'};
 return{pm:pmLabel(PAY),src:srcFor(PAY)}};
const setPayFrom=t=>{PAY.edit=true;PAY.open='';if(t.type==='cr'){const s=t.src||'Bank';PAY.rk=s==='Cash'?'cash':'bank';if(s!=='Cash'&&s!=='Bank'){if(!S.banks.includes(s))S.banks.push(s);PAY.rb=s}return}
 const q=parsePm(t.pm,t.src);PAY.mt=q.mt;PAY.ac=q.ac;if(NEEDBANK.includes(q.mt)&&q.ac&&!S.banks.includes(q.ac))S.banks.push(q.ac);if(q.mt==='credit'&&!S.cards.some(c=>c.n===q.ac))S.cards.push({n:q.ac,b:'',c:'',nt:'',l:S.lim[q.ac]||0})};

const cashBal=tx=>tx.reduce((a,x)=>x.type==='cr'?a+x.amount:x.type==='st'?a-x.amount:x.type==='dr'&&KIND(x.pm)==='cash'?a-x.amount:a,0);
const owed=p=>S.tx.reduce((a,x)=>a+(x.type==='dr'&&x.pm===p?x.amount:0)-(x.type==='st'&&x.to===p?x.amount:0),0);
const acctCard=()=>{const L=dueList();if(!L.length)return'';
 return `<div class="w-sec">Cards and dues</div><div class="w-dues">${L.map(p=>{const u=Math.max(0,owed(p)),l=S.lim[p]||0;return `<div class="w-due"><div class="w-dn">${esc(p.replace(/^ICICI\s+/,''))}</div><div class="w-dv num">${money(u)}</div>${l?`<div class="w-bar"><i style="width:${Math.min(100,u/l*100)}%"></i></div><div class="mute">${money(Math.max(0,l-u))} left of ${money(l)}</div>`:`<div class="mute">${u?'Amount due':'Nothing due'}</div>`}<button class="w-lk" data-settle="${esc(p)}" ${u?'':'disabled'}>Pay bill</button></div>`}).join('')}</div>
 ${settleFor?`<div class="card w-settle"><h2>Pay ${esc(settleFor)} bill</h2><div class="w-two"><input id="sa2" type="number" inputmode="decimal" min="0" step="0.01" value="${Math.max(0,owed(settleFor))||''}" placeholder="Amount" aria-label="Amount"><select id="sfr" aria-label="Paid from">${payFrom()}</select></div><input type="hidden" id="sto" value="${esc(settleFor)}"><div class="w-act"><button id="settle">Pay bill</button><button class="g" id="cansettle">Cancel</button></div></div>`:''}`};
let tab=(()=>{try{return localStorage.getItem('cairn-tab')}catch(e){return null}})()||'today',month=today().slice(0,7);
const CATS=[['Expenses',['Food and dining','Fruits','Grocery','Snack','Pets','Medicine','Doctor and tests','Appliance','Electric','Transport','Fuel','Bills and utilities','Recharge','Subscriptions','Rent','Personal care','Clothing','Stationery','Books','Education and fees','Gifts','Offerings','Tips','Ministry spend','Insurance','Home and repairs','Travel','EMI and loan','Savings (RD / FD)','Other']],['Income',['Salary','Interest','Refund','Cash back','Business income','Rent received','Chit / Seettu received','Loan received','Gift received','Other income']]];
const catOpts=ty=>ty==='cr'?CATS[1][1]:CATS[0][1];
const catSel=ty=>{ty=ty||'dr';return `<select id="ca" aria-label="Category" data-ty="${ty}"><option value="">Choose category</option>${catOpts(ty).map(c=>`<option>${esc(c)}</option>`).join('')}</select>`};
const fillCats=ty=>{const e=$('#ca');if(!e||e.dataset.ty===ty)return;const v=e.value,l=catOpts(ty);e.dataset.ty=ty;e.innerHTML='<option value="">Choose category</option>'+l.map(c=>`<option>${esc(c)}</option>`).join('');if(l.includes(v))e.value=v};
let wpage=1;const WPS=10;let editId=null,settleFor=null;
const fillEdit=()=>{const t=S.tx.find(x=>x.id===editId);if(!t||!$('#am'))return;$('#ty').value=t.type;syncTy();$('#am').value=t.amount;if(t.cat&&![...$('#ca').options].some(o=>o.value===t.cat))$('#ca').add(new Option(t.cat));$('#ca').value=t.cat||'';$('#no').value=t.note||'';if($('#tg'))$('#tg').value=t.tag||'useful';if($('#w-pmrow'))setPayFrom(t);else if($('#pm')&&t.pm)$('#pm').value=t.pm;if($('#ch'))$('#ch').value=t.ch||'offline';if($('#ap'))$('#ap').value=t.app==='Online'?'':(t.app||'');if($('#dt'))$('#dt').value=t.date;syncTy();const dm=document.querySelector('.w-more');if(dm&&(t.note||t.tag==='unwanted'||t.ch==='online'))dm.open=true};
const syncTy=()=>{const ty=$('#ty').value,cr=ty==='cr',r=$('#w-pmrow'),rr=$('#w-rcrow');if(r)r.hidden=cr;if(rr)rr.hidden=!cr;fillCats(ty);paintPay();$('#ch').hidden=cr;$('#tg').hidden=cr;$('#ap').hidden=cr||$('#ch').value!=='online';document.querySelectorAll('.w-seg button').forEach(b=>b.classList.toggle('on',b.dataset.ty===$('#ty').value))};
const markPm=()=>document.querySelectorAll('.wc').forEach(c=>c.classList.toggle('on',c.dataset.pmv===$('#pm').value));


const NATIVE=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());

// ---------- visuals ----------
const PAL=['#5B52D9','#F08A4B','#43B05C','#E8B40C','#B9B5F0'];
function donut(en,tot){const R=60,C=2*Math.PI*R;let o=0;return `<svg viewBox="0 0 160 160" width="170"><g transform="rotate(-90 80 80)"><circle cx="80" cy="80" r="${R}" fill="none" stroke="var(--track)" stroke-width="18"/>${en.map(([k,v],i)=>{const l=v/tot*C,c=`<circle cx="80" cy="80" r="${R}" fill="none" stroke="${PAL[i%5]}" stroke-width="18" stroke-dasharray="${Math.max(l-2,1)} ${C}" stroke-dashoffset="${-o}"/>`;o+=l;return c}).join('')}</g><text x="80" y="76" text-anchor="middle">Spent this month</text><text x="80" y="96" text-anchor="middle" style="font-size:15px;font-weight:600;fill:var(--ink)">${money(tot)}</text></svg>`}
const pill=(c,p,inv)=>{if(!p)return'';const r=Math.round((c-p)/p*100),up=r>=0;return `<span class="pill ${up!==!!inv?'up':'dn'}">${up?'+':''}${r}%</span>`};
const stat=(cls,ic,l,v,pl,ft,x)=>`<div class="card stat"${x?' style="grid-column:1/-1"':''}><div class="row"><div class="chipic ${cls}"><svg viewBox="0 0 24 24">${P[ic]}</svg></div><span class="lbl2">${l}</span></div><div class="val2">${v} ${pl}</div><div class="foot2">${ft}</div></div>`;
// ---------- views ----------
const bmonth=m=>{const L=(S.bible&&S.bible.log)||{};let n=0,d=0;Object.keys(L).forEach(k=>{if(k.startsWith(m)&&L[k]>0){n+=L[k];d++}});return{n,d}};
const mAdd=(m,k)=>{const[y,x]=m.split('-').map(Number),d=new Date(y,x-1+k,1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
const keptDays=m=>{const[y,x]=m.split('-').map(Number),dim=new Date(y,x,0).getDate(),t=today(),n=m===t.slice(0,7)?+t.slice(8):m<t.slice(0,7)?dim:0;let k=0;for(let i=1;i<=n;i++)if(spend(`${m}-${String(i).padStart(2,'0')}`)<=S.goals.budget)k++;return{k,n}};
const rvKpis=(m,sp,badT,vS)=>{const c=bmonth(m),kd=keptDays(m),K=(l,v,n,g)=>`<div class="rv-k${g?' gold':''}"><small>${l}</small><b>${v}</b><span>${n}</span></div>`;
 return `<div class="rv-kpis">${K('CHAPTERS READ',S.bible?c.n:'—',S.bible?c.d+' day'+(c.d===1?'':'s')+' read':'No reading plan yet',1)}${K('BEST STREAK',S.bible?bbest()+' day'+(bbest()===1?'':'s'):'—','longest run so far')}${K('SPENT',money(sp),money(badT)+' unwanted')}${K('BUDGET KEPT',kd.n?kd.k+' of '+kd.n:'—','days under daily budget')}</div>`};
const rvCharts=(m,dr,sp,badT)=>{const cat={};dr.forEach(x=>cat[x.cat||'Other']=(cat[x.cat||'Other']||0)+x.amount);const en=Object.entries(cat).sort((a,b)=>b[1]-a[1]).slice(0,5),mx=en.length?en[0][1]:1,cols=['#C9A24A','#4B5FD6','#8A93D6','#2E9E5B','#B8B3A2'];
 const ms=[...Array(6)].map((_,i)=>mAdd(m,i-5)),ch=ms.map(x=>bmonth(x).n),sd=ms.map(x=>S.tx.filter(t=>t.date.startsWith(x)&&t.type==='dr').reduce((a,t)=>a+t.amount,0)),mc=Math.max(1,...ch),md=Math.max(1,...sd),lab=x=>new Date(+x.slice(0,4),+x.slice(5,7)-1,1).toLocaleDateString(undefined,{month:'short'}),up=sp?Math.round((sp-badT)/sp*100):0;
 return `<div class="rv-grid"><div class="card"><div class="hx-eb">WHERE THE MONEY WENT</div>${en.length?en.map(([k,v],i)=>`<div class="rv-bar"><span title="${esc(k)}">${esc(k)}</span><div><i style="width:${Math.round(v/mx*100)}%;background:${cols[i]}"></i></div><b>${money(v)}</b></div>`).join(''):'<div class="empty">No spending this month.</div>'}${sp?`<div class="rv-split"><div class="row"><small>Useful ${up}%</small><small>Unwanted ${100-up}%</small></div><div class="rv-sb"><i style="width:${up}%"></i><i class="u" style="width:${100-up}%"></i></div></div>`:''}</div>
 <div class="card"><div class="row"><div class="hx-eb">SIX MONTHS AT A GLANCE</div><span class="mute rv-lg"><i></i>Chapters <i class="b"></i>Spent</span></div><div class="rv-tr">${ms.map((x,i)=>`<div><div class="rv-pair"><i style="height:${Math.max(3,Math.round(ch[i]/mc*100))}%" title="${ch[i]} chapters"></i><i class="b" style="height:${Math.max(3,Math.round(sd[i]/md*100))}%" title="${esc(money(sd[i]))}"></i></div><span class="${x===m?'t':''}">${lab(x)}</span></div>`).join('')}</div></div></div>`};
const P={step:'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',act:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',wal:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/>',chk:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',fire:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/>'};
const tile=(i,l,v,sub,pc)=>`<div class="tile"><div class="ico"><svg viewBox="0 0 24 24">${P[i]}</svg></div><div class="lbl">${l}</div><div class="val">${v}</div><div class="sub">${sub}</div>${pc==null?'':`<div class="bar"><i style="width:${Math.min(100,pc)}%;${pc>100&&i==='wal'?'background:var(--rose)':''}"></i></div>`}</div>`;

// ---------- subscriptions, budget plan, monthly review ----------
S.subs=S.subs||[];
const CYC={monthly:'Monthly',yearly:'Yearly',28:'Every 28 days',56:'Every 56 days',84:'Every 84 days',365:'Every 365 days'};
const PRE={jio:['Jio recharge','28','Recharge'],airtel:['Airtel recharge','28','Recharge'],netflix:['Netflix','monthly','Subscriptions'],prime:['Amazon Prime','yearly','Subscriptions'],fibre:['JioFiber','monthly','Bills'],other:['','monthly','Subscriptions']};
const PRN={jio:'Jio recharge',airtel:'Airtel recharge',netflix:'Netflix',prime:'Amazon Prime',fibre:'JioFiber',other:'Other'};
const daysLeft=d=>Math.round((new Date(d+'T00:00')-new Date(today()+'T00:00'))/864e5);
const dueTxt=s=>{const n=daysLeft(s.next);return n<0?`overdue by ${-n} day${-n>1?'s':''}`:n===0?'due today':`due in ${n} day${n>1?'s':''}`};
const nextDue=(d,cy)=>{const x=new Date(d+'T12:00');if(cy==='monthly')x.setMonth(x.getMonth()+1);else if(cy==='yearly')x.setFullYear(x.getFullYear()+1);else x.setDate(x.getDate()+Number(cy));return iso(x)};
const perMonth=s=>s.cycle==='monthly'?s.amount:s.cycle==='yearly'?s.amount/12:s.amount*30/Number(s.cycle);
const dueCard=()=>{const L=S.subs.filter(s=>daysLeft(s.next)<=s.remind).sort((a,b)=>a.next.localeCompare(b.next));
 return L.length?`<div class="card span3"><h2>Upcoming renewals</h2>${L.map(s=>`<div class="item"><div class="t"><b>${esc(s.name)}</b><div class="mute">${money(s.amount)} · ${dueTxt(s)}</div></div><button class="s" data-pay="${esc(s.id)}">Mark paid</button></div>`).join('')}</div>`:''};
const revBanner=()=>{const n=new Date(),dom=n.getDate(),dim=new Date(n.getFullYear(),n.getMonth()+1,0).getDate();if(dom<dim-2&&dom>3)return'';
 const m=dom>3?today().slice(0,7):iso(new Date(n.getFullYear(),n.getMonth()-1,15)).slice(0,7);
 return `<div class="card span3 row"><div><h2 style="margin:0">Your ${esc(mLabel(m))} review is ready</h2><div class="mute">Useful vs unwanted spends, activity and task progress.</div></div><button data-rev="${m}">Open review</button></div>`};
function checkDue(){if(!('Notification' in window)||Notification.permission!=='granted')return;S.subs.forEach(s=>{if(daysLeft(s.next)<=s.remind&&s.notified!==today()){s.notified=today();try{new Notification('CaIrN: '+s.name,{body:`${money(s.amount)} ${dueTxt(s)}`})}catch{}}});save()}
const meter=(v,l)=>`<div class="bar"><i style="width:${l?Math.min(100,v/l*100):0}%;${l&&v>l?'background:var(--rose)':''}"></i></div>`;
const monthPick=()=>`<input type="month" id="mo" value="${month}" style="width:auto" aria-label="Month">`;
// ---------- Bible reading plan and calendar ----------
const BIB=[['Genesis',50],['Exodus',40],['Leviticus',27],['Numbers',36],['Deuteronomy',34],['Joshua',24],['Judges',21],['Ruth',4],['1 Samuel',31],['2 Samuel',24],['1 Kings',22],['2 Kings',25],['1 Chronicles',29],['2 Chronicles',36],['Ezra',10],['Nehemiah',13],['Esther',10],['Job',42],['Psalms',150],['Proverbs',31],['Ecclesiastes',12],['Song of Solomon',8],['Isaiah',66],['Jeremiah',52],['Lamentations',5],['Ezekiel',48],['Daniel',12],['Hosea',14],['Joel',3],['Amos',9],['Obadiah',1],['Jonah',4],['Micah',7],['Nahum',3],['Habakkuk',3],['Zephaniah',3],['Haggai',2],['Zechariah',14],['Malachi',4],['Matthew',28],['Mark',16],['Luke',24],['John',21],['Acts',28],['Romans',16],['1 Corinthians',16],['2 Corinthians',13],['Galatians',6],['Ephesians',6],['Philippians',4],['Colossians',4],['1 Thessalonians',5],['2 Thessalonians',3],['1 Timothy',6],['2 Timothy',4],['Titus',3],['Philemon',1],['Hebrews',13],['James',5],['1 Peter',5],['2 Peter',3],['1 John',5],['2 John',1],['3 John',1],['Jude',1],['Revelation',22]];
const TOT=1189; // chapters in one reading
const OFF=BIB.map((_,i)=>BIB.slice(0,i).reduce((a,x)=>a+x[1],0));
const gi=(b,c)=>OFF[b]+c-1; // book index + chapter (1-based) -> global chapter index
const fromGi=g=>{g=((g%TOT)+TOT)%TOT;let b=BIB.length-1;while(OFF[b]>g)b--;return[b,g-OFF[b]]}; // -> [book index, chapter index 0-based]
const rcv=(b,c)=>(S.rc[b]||[])[c]||0;
const rcs=(b,c,d)=>{const a=S.rc[b]||(S.rc[b]=Array(BIB[b][1]).fill(0));a[c]=Math.max(0,(a[c]||0)+d)};
const bump=(g,n,d)=>{for(let i=0;i<n;i++){const[b,c]=fromGi(g+i);rcs(b,c,d)}};
const bprog=b=>(S.rc[b]||[]).filter(v=>v>0).length;
function bstats(){let bd=0,ot=0,nt=0,ch=0,full=Infinity;BIB.forEach(([n,c],b)=>{const a=S.rc[b]||[];let ok=true,mn=Infinity;for(let i=0;i<c;i++){const v=a[i]||0;if(v>0)ch++;else ok=false;mn=Math.min(mn,v)}if(ok){bd++;b<39?ot++:nt++}full=Math.min(full,mn)});return{bd,ot,nt,ch,full:isFinite(full)?full:0}}
const curBk=()=>{const n=BIB.length,done=b=>bprog(b)===BIB[b][1];let b=S.lastbk;if(!(b>=0&&b<n)){b=-1;for(let i=0;i<n;i++)if(bprog(i)>0&&!done(i))b=i;if(b<0){let l=-1;for(let i=0;i<n;i++)if(done(i))l=i;b=Math.min(l+1,n-1)}}if(done(b)){let x=b+1;while(x<n&&done(x))x++;if(x<n)b=x}return b};
const nextCh=b=>{for(let i=0;i<BIB[b][1];i++)if(!rcv(b,i))return i+1;return 1};
let R={f:0,t:9,step:0,skip:new Set()},bsel=curBk();R.f=R.t=gi(bsel,nextCh(bsel));
// Goal dates in one field: a small range calendar (pick start, then finish)
let GR={s:today(),e:iso(Date.now()+29*864e5),m:today().slice(0,7),open:false,step:0};
const gLab=(a,b)=>{const f=(d,y)=>new Date(d+'T12:00').toLocaleDateString(undefined,y?{day:'numeric',month:'short',year:'numeric'}:{day:'numeric',month:'short'});return a===b?f(a,1):(a.slice(0,4)===b.slice(0,4)||dayDiff(a,b)<=365)?f(a)+' \u2013 '+f(b,1):f(a,1)+' \u2013 '+f(b,1)};
const grHtml=()=>`<button type="button" class="grf" id="grtog" aria-haspopup="dialog" aria-expanded="${GR.open}" aria-label="Goal dates"><span>${esc(gLab(GR.s,GR.e))}</span><i aria-hidden="true">${GR.open?'\u25B4':'\u25BE'}</i></button>`;
const grPanel=()=>{if(!GR.open)return'';const[y,mo]=GR.m.split('-').map(Number),first=new Date(y,mo-1,1).getDay(),nd=new Date(y,mo,0).getDate();let c='';for(let i=0;i<first;i++)c+='<span></span>';for(let d=1;d<=nd;d++){const k=GR.m+'-'+String(d).padStart(2,'0'),a=k===GR.s,z=k===GR.e,mid=k>GR.s&&k<GR.e,wd=(first+d-1)%7;c+=`<button type="button" class="gd${a||z?' on':mid?' in':''}${a&&GR.e>GR.s?' rs':''}${z&&GR.e>GR.s?' re':''}${mid&&wd===0?' ws':''}${mid&&wd===6?' we':''}${k===today()?' td':''}" data-gd="${k}">${d}</button>`}
 return `<div class="grdp" role="dialog" aria-label="Choose goal dates"><div class="grn"><button type="button" class="g s" data-gnav="-1" aria-label="Previous month">\u2039</button><b>${esc(mLabel(GR.m))}</b><button type="button" class="g s" data-gnav="1" aria-label="Next month">\u203A</button></div><div class="grw">${'SMTWTFS'.split('').map(x=>`<span>${x}</span>`).join('')}</div><div class="grg">${c}</div><div class="grh">${GR.step?'Now pick the finish date':'Pick the start date, then the finish date'}</div></div>`};
const paintGr=()=>{const b=document.getElementById('grbox'),p=document.getElementById('grpanel');if(b)b.innerHTML=grHtml();if(p)p.innerHTML=grPanel()};
document.addEventListener('click',e=>{if(GR.open&&!e.composedPath().some(n=>n&&(n.id==='grbox'||n.id==='grpanel'))){GR.open=false;GR.step=0;paintGr()}});
// Chapters in a range, leaving out any skipped books
const gList=(f,t,sk)=>{const a=[];for(let i=f;i<=t;i++){if(!(sk&&sk.includes(fromGi(i)[0])))a.push(i)}return a};
const skList=()=>{const a=fromGi(R.f)[0],z=fromGi(R.t)[0];return[...R.skip].filter(b=>b>a&&b<z).sort((x,y)=>x-y)};
const skTxt=sk=>sk&&sk.length?' (skipping '+sk.map(b=>BIB[b][0]).join(', ')+')':'';
const gFrom=g=>today()>g.start?today():g.start;
const selInfo=()=>{const n=R.t-R.f+1,sk=skList(),k=gList(R.f,R.t,sk).length,a=fromGi(R.f)[0],z=fromGi(R.t)[0],mid=[];for(let b=a+1;b<z;b++)mid.push(b);
 return `<p style="margin:0 0 12px"><b>${brange(R.f,n)}</b> <span class="mute">\u00B7 ${k} chapter${k===1?'':'s'}${sk.length?` \u00B7 ${sk.length} book${sk.length===1?'':'s'} skipped`:''}</span></p>${mid.length?`<div class="w-l w-lr"><span>Skip a book in between (optional)</span>${sk.length?'<button class="w-lk2" data-skclr="1">Clear</button>':''}</div><div class="w-chips sk-chips">${mid.map(b=>`<button class="wc${sk.includes(b)?' on':''}" data-sk="${b}" aria-pressed="${sk.includes(b)}">${sk.includes(b)?'\u2715 ':''}${esc(BIB[b][0])}</button>`).join('')}</div>`:''}`};
const bp=p=>{p=((p%TOT)+TOT)%TOT;for(const[n,c]of BIB){if(p<c)return[n,p+1];p-=c}};
const bpos=p=>bp(p).join(' ');
const brange=(p,n)=>{if(n<=0)return'—';const a=bp(p),b=bp(p+n-1);return n===1?bpos(p):a[0]===b[0]?`${a[0]} ${a[1]} to ${b[1]}`:`${bpos(p)} to ${bpos(p+n-1)}`};
const dayDiff=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
function bstat(){const B=S.bible;if(!B)return null;const t=today(),total=B.rounds*TOT,rt=B.log[t]||0,p0=B.pos-rt,left=total-p0,dl=Math.max(1,dayDiff(t,B.end)+1),span=Math.max(1,dayDiff(B.start,B.end)+1),el=Math.min(span,Math.max(0,dayDiff(B.start,t)+1));
 const started=t>=B.start,done=B.pos>=total;
 return{B,total,rt,p0,left,done,started,target:done||!started?0:Math.ceil(left/dl),diff:started?B.pos-total*el/span:0,round:Math.min(B.rounds,Math.floor(B.pos/TOT)+1),inRound:done?TOT:B.pos%TOT,pct:B.pos/total*100}}
const bread=n=>{const B=S.bible,t=today();n=Math.max(0,Math.min(Math.round(n)||0,B.rounds*TOT-B.pos));bump(B.pos,n,1);B.pos+=n;B.log[t]=(B.log[t]||0)+n};
if(!S.rcInit){if(S.bible)bump(0,S.bible.pos,1);S.rcInit=1}
const bstreak=()=>{const L=S.bible.log;let n=0,d=new Date();if(!L[today()])d.setDate(d.getDate()-1);while(L[iso(d)]>0){n++;d.setDate(d.getDate()-1)}return n};
let calM=today().slice(0,7),selD=today();
const evSort=(a,b)=>(a.time||'').localeCompare(b.time||'');
const evRow=e=>`<div class="item ${e.done?'done':''}"><input type="checkbox" data-doneev="${esc(e.id)}" ${e.done?'checked':''} style="width:20px;height:20px;accent-color:var(--acc)" aria-label="Done"><div class="t"><b>${esc(e.title)}</b><div class="mute">${esc(e.time||'All day')}</div></div><button class="s g" data-delev="${esc(e.id)}" aria-label="Delete">✕</button></div>`;
const bbest=()=>{const L=(S.bible&&S.bible.log)||{},ks=Object.keys(L).filter(k=>L[k]>0).sort();let best=0,run=0,prev=null;ks.forEach(k=>{run=prev&&dayDiff(prev,k)===1?run+1:1;if(run>best)best=run;prev=k});return best};
const VOTD=[[18, 119, 105, 105, "Thy word is a lamp unto my feet, and a light unto my path."], [42, 3, 16, 16, "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life."], [18, 23, 1, 1, "The LORD is my shepherd; I shall not want."], [19, 3, 5, 6, "Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths."], [49, 4, 13, 13, "I can do all things through Christ which strengtheneth me."], [22, 41, 10, 10, "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness."], [5, 1, 9, 9, "Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest."], [39, 11, 28, 28, "Come unto me, all ye that labour and are heavy laden, and I will give you rest."], [18, 46, 1, 1, "God is our refuge and strength, a very present help in trouble."], [54, 1, 7, 7, "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind."], [44, 8, 28, 28, "And we know that all things work together for good to them that love God, to them who are the called according to his purpose."], [24, 3, 22, 23, "It is of the LORD’s mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness."]];
const vref=v=>`${BIB[v.b][0]} ${v.c}:${v.v}${v.e>v.v?'–'+v.e:''}`;
const votdPick=()=>{const tv=S.st&&Array.isArray(S.st.tv)?S.st.tv:[],d=Math.floor(Date.now()/864e5);if(tv.length){const e=tv[d%tv.length];if(e&&BIB[e.b]&&e.t)return{b:e.b,c:e.c,v:e.v,e:e.e||e.v,t:e.t,mine:1}}const x=VOTD[d%VOTD.length];return{b:x[0],c:x[1],v:x[2],e:x[3],t:x[4]}};
const heroRing=p=>`<svg class="hx-ring" viewBox="0 0 120 120" role="img" aria-label="${p}% of today's reading"><defs><linearGradient id="hxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F0DA97"/><stop offset="1" stop-color="#B98F3C"/></linearGradient></defs><circle cx="60" cy="60" r="52" fill="none" stroke="#ffffff22" stroke-width="9"/><circle class="hx-arc" cx="60" cy="60" r="52" fill="none" stroke="url(#hxg)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(326.7*p/100).toFixed(1)} 327" transform="rotate(-90 60 60)"/></svg><div class="hx-pct"><b>${p}%</b><small>OF TODAY</small></div>`;
const bibleCard=()=>{const b=bstat(),W=(h,c)=>`<div class="card span3 hx-hero${c?' '+c:''}">${h}</div>`;
 if(!b)return W(`<div class="hx-l"><div class="hx-eb">BIBLE READING</div><div class="hx-ref">Set up a daily plan</div><div class="hx-sub">Track every chapter, build a streak and watch your progress grow.</div><div class="hx-act"><button class="hx-gold" data-tab="bible">Start a plan</button></div></div>`);
 if(!b.started)return W(`<div class="hx-l"><div class="hx-eb">BIBLE READING</div><div class="hx-ref">Your plan starts ${esc(b.B.start)}</div><div class="hx-sub">${b.B.rounds} reading${b.B.rounds>1?'s':''} planned until ${esc(b.B.end)}.</div></div>`);
 if(b.done)return W(`<div class="hx-l"><div class="hx-eb">BIBLE READING</div><div class="hx-ref">Plan complete</div><div class="hx-sub">You finished ${b.B.rounds} reading${b.B.rounds>1?'s':''}. Well done.</div></div>`);
 const tg=b.target,rt=b.rt,pct=tg?Math.min(100,Math.round(rt/tg*100)):100,n=Math.min(tg,12)||1,fill=tg?Math.round(Math.min(rt,tg)/tg*n):n,nx=bp(b.B.pos),bi=BIB.findIndex(x=>x[0]===nx[0]),st=bstreak(),min=Math.max(1,Math.round(tg*3.5));
 return W(`<div class="hx-l"><div class="hx-eb">TODAY'S READING · READING ${b.round} OF ${b.B.rounds}</div><div class="hx-ref">${brange(b.p0,tg)}</div><div class="hx-sub">${tg} chapter${tg===1?'':'s'} · about ${min} min · ${rt} read so far</div><div class="hx-seg" aria-hidden="true">${[...Array(n)].map((_,i)=>`<i class="${i<fill?'on':''}"></i>`).join('')}</div><div class="hx-act"><button class="hx-gold" data-bcont="${bi}:${nx[1]}">▶ ${rt>=tg?'Read ahead':'Continue'} at ${esc(nx[0])} ${nx[1]}</button>${rt<tg?'<button class="hx-ghost" data-bdone="1">Mark done</button>':'<span class="hx-ok">✓ Done for today</span>'}</div></div><div class="hx-r"><div class="hx-rw">${heroRing(pct)}</div>${st?`<span class="hx-streak"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z"/></svg>${st}-day streak</span>`:''}</div>`)};
const todayRow=()=>{const v=votdPick(),L=(S.bible&&S.bible.log)||{},wk=last(7).map(d=>({d,n:L[d]||0})),mx=Math.max(1,...wk.map(x=>x.n)),tot=wk.reduce((a,x)=>a+x.n,0),nb=S.subs.slice().sort((a,b)=>a.next.localeCompare(b.next)).find(s=>daysLeft(s.next)>=0);
 const wd=d=>new Date(d+'T12:00').toLocaleDateString(undefined,{weekday:'narrow'});
 return `<div class="span3 hx-row"><div class="card hx-c"><div class="hx-eb">NEXT BILL</div>${nb?`<div class="hx-bill${daysLeft(nb.next)<=3?' soon':''}"><div><b>${esc(nb.name)}</b><div class="mute">${money(nb.amount)} · ${dueTxt(nb)}</div></div><span>${daysLeft(nb.next)}d</span></div>`:'<div class="hx-none">No bills coming up.</div>'}<div class="mute" style="margin-top:auto">Spent today ${money(spend(today()))} of ${money(S.goals.budget)}</div></div></div>`};
const schedCard=()=>{const L=S.events.filter(e=>e.date===today()).sort(evSort);return L.length?`<div class="card span3"><h2>Today's schedule</h2>${L.map(evRow).join('')}</div>`:''};
const grp=(tx,f)=>{const o={};tx.forEach(x=>{const k=f(x);if(k)o[k]=(o[k]||0)+x.amount});return Object.entries(o).sort((a,b)=>b[1]-a[1])};
const walletSummary=tx=>{const d=tx.filter(x=>x.type==='dr'),m=grp(d,x=>x.pm),a=grp(d.filter(x=>x.ch==='online'),x=>x.app),L=r=>r.map(([k,v])=>`<div class="row" style="padding:5px 0"><span>${esc(k)}</span><b>${money(v)}</b></div>`).join('');
 return m.length||a.length?`<div class="grid w-sum" style="margin-bottom:14px"><div class="card"><h2>By card or method</h2>${L(m)||'<div class="mute">No data</div>'}</div><div class="card"><h2>Online, by app</h2>${L(a)||'<div class="mute">No online spends</div>'}</div></div>`:''};
// ---------- category budgets, month comparison, export ----------
S.cb=S.cb||{};let exScope='m';
const catTotals=m=>{const t={};S.tx.forEach(x=>{if(x.type==='dr'&&x.date.startsWith(m)){const k=x.cat||'Other';t[k]=(t[k]||0)+x.amount}});return t};
const sumOf=o=>Object.values(o).reduce((a,v)=>a+v,0);
// remaining balance across the monthly category budgets the user has set (null when none are set)
const budgetLeft=m=>{const cb=S.cb||{},ks=Object.keys(cb).filter(k=>cb[k]>0);if(!ks.length)return null;const t=catTotals(m),tl=ks.reduce((a,k)=>a+cb[k],0),tu=ks.reduce((a,k)=>a+(t[k]||0),0),p=tu/tl*100;return{tl,tu,left:tl-tu,p,n:ks.length,over:ks.filter(k=>(t[k]||0)>cb[k]).length,st:p>=100?'over':p>=80?'warn':'ok'}};
const budgetWarn=(cat,dt)=>{const l=(S.cb||{})[cat];if(!l)return'';const u=catTotals(dt.slice(0,7))[cat]||0,p=u/l*100;return p>=100?` · ${cat} is over its budget`:p>=80?` · ${cat} is at ${Math.round(p)}% of its budget`:''};
const mLabel=m=>new Date(+m.slice(0,4),+m.slice(5,7)-1,1).toLocaleString(undefined,{month:'long',year:'numeric'});
const budgetCard=m=>{const cb=S.cb||{},t=catTotals(m),ks=Object.keys(cb).sort((a,b)=>(t[b]||0)/cb[b]-(t[a]||0)/cb[a]),
 tl=ks.reduce((a,k)=>a+cb[k],0),tu=ks.reduce((a,k)=>a+(t[k]||0),0),tp=tl?tu/tl*100:0,ts=tp>=100?'over':tp>=80?'warn':'ok',
 tiles=ks.map(k=>{const l=cb[k],u=t[k]||0,p=l?u/l*100:0,st=p>=100?'over':p>=80?'warn':'ok';
  return `<div class="bd-t cb-r ${st}"><div class="bd-h"><b title="${esc(k)}">${esc(k)}</b><button class="g s" data-edcb="${esc(k)}" aria-label="Edit ${esc(k)} budget">\u270E</button><button class="g s" data-delcb="${esc(k)}" aria-label="Remove ${esc(k)} budget">\u00D7</button></div><div class="bd-n"><b class="num">${money(u)}</b><span>of ${money(l)}</span></div><div class="w-bar"><i style="width:${Math.min(100,p)}%"></i></div><div class="cb-m">${st==='over'?`Over by ${money(u-l)}`:st==='warn'?`${Math.round(p)}% used \u00B7 ${money(l-u)} left`:`${money(l-u)} left`}</div></div>`}).join('');
 return `<div class="w-top"><h2 class="w-title">Budgets</h2><div class="w-mo"><button class="w-ar" data-wmo="-1" aria-label="Previous month">\u2039</button><b>${esc(mLabel(m))}</b><button class="w-ar" data-wmo="1" aria-label="Next month">\u203A</button></div></div>
 ${ks.length?`<div class="card bd-sum ${ts}"><div class="bd-st"><div><small>Budgeted</small><b class="num">${money(tl)}</b></div><div><small>Used</small><b class="num">${money(tu)}</b></div><div><small>${tl>=tu?'Left':'Over by'}</small><b class="num">${money(Math.abs(tl-tu))}</b></div></div><div class="w-bar"><i style="width:${Math.min(100,tp)}%"></i></div></div>`:''}
 <details class="card bd-add" ${ks.length?'':'open'}><summary>Add or change a budget</summary><div class="cb-add"><select id="cbc" aria-label="Category">${CATS[0][1].map(c=>`<option>${esc(c)}</option>`).join('')}</select><input id="cba" type="number" inputmode="decimal" min="0" step="1" placeholder="Limit per month" aria-label="Monthly limit"><button id="setcb">Save</button></div>${ks.length?'':'<div class="cb-hint">Pick a category and set a monthly limit. You get a warning at 80% and again when you go over.</div>'}</details>
 ${ks.length?`<div class="bd-grid">${tiles}</div>`:''}
 ${ks.length?`<div class="card bd-dl"><h2>Download budget</h2><div class="mute" style="margin-bottom:12px">Your monthly limits with what you used in ${esc(mLabel(m))}.</div><div class="w-act"><button id="bdcsv">CSV</button><button id="bdxls">Excel</button></div></div>`:''}`};
const BDCOLS=['Category','Monthly limit','Spent','Left (negative = over)','Used','Status'];
const bdRows=m=>{const cb=S.cb||{},t=catTotals(m),r=Object.keys(cb).sort((a,b)=>a.localeCompare(b)).map(k=>{const l=cb[k],u=t[k]||0;return[k,l,u,l-u,l?Math.round(u/l*100)+'%':'',u>=l?'Over budget':u>=l*.8?'Near limit':'On track']}),tl=r.reduce((a,x)=>a+x[1],0),tu=r.reduce((a,x)=>a+x[2],0);if(r.length)r.push(['Total',tl,tu,tl-tu,tl?Math.round(tu/tl*100)+'%':'','']);return r};
const bdCsv=m=>[BDCOLS,...bdRows(m)].map(r=>r.map(v=>{const s=String(xSafe(v)==null?'':xSafe(v));return /[",\n\r]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}).join(',')).join('\r\n');
const bdXls=m=>`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"></head><body><table border="1"><tr><th colspan="6">Budget for ${esc(mLabel(m))}</th></tr><tr>${BDCOLS.map(c=>`<th>${esc(c)}</th>`).join('')}</tr>${bdRows(m).map(r=>`<tr>${r.map(v=>`<td>${esc(xSafe(v))}</td>`).join('')}</tr>`).join('')}</table></body></html>`;

const pctTxt=(a,b)=>!b?(a?'new':'-'):(a>=b?'↑ ':'↓ ')+Math.round(Math.abs(a-b)/b*100)+'%';
const rvCompare=(m,dr)=>{const p=mAdd(m,-1),a=catTotals(m),b=catTotals(p),ta=sumOf(a),tb=sumOf(b),
 ks=[...new Set([...Object.keys(a),...Object.keys(b)])].sort((x,y)=>Math.max(a[y]||0,b[y]||0)-Math.max(a[x]||0,b[x]||0)).slice(0,5),mx=Math.max(1,...ks.map(k=>Math.max(a[k]||0,b[k]||0))),
 lab=x=>new Date(+x.slice(0,4),+x.slice(5,7)-1,1).toLocaleDateString(undefined,{month:'short'}),top=dr.slice().sort((x,y)=>y.amount-x.amount).slice(0,5);
 return `<div class="rv-grid"><div class="card"><div class="row"><div class="hx-eb">${esc(lab(m).toUpperCase())} VS ${esc(lab(p).toUpperCase())}</div><span class="mute rv-lg"><i></i>${esc(lab(m))} <i class="cmp-pv"></i>${esc(lab(p))}</span></div>
 ${ks.length?`<div class="cmp-tot"><b>${money(ta)}</b> <span class="mute">vs ${money(tb)}</span> <span class="cmp-d ${ta>tb?'up':'dn'}">${pctTxt(ta,tb)}</span></div>`+ks.map(k=>{const x=a[k]||0,y=b[k]||0;return `<div class="cmp-r"><span title="${esc(k)}">${esc(k)}</span><div class="cmp-b"><i class="a" style="width:${Math.max(2,Math.round(x/mx*100))}%"></i><i class="p" style="width:${Math.max(2,Math.round(y/mx*100))}%"></i></div><b class="cmp-v">${money(x)}</b><span class="cmp-d ${x>y?'up':'dn'}">${pctTxt(x,y)}</span></div>`}).join(''):'<div class="empty">No spending to compare.</div>'}</div>
 <div class="card"><div class="hx-eb">BIGGEST SPENDS</div>${top.length?top.map((x,i)=>`<div class="top-r"><span class="top-n">${i+1}</span><div class="t"><b>${esc(x.cat||'Other')}</b><div class="mute">${esc(x.date)}${x.note?' · '+esc(x.note):''}</div></div><b class="dr">${money(x.amount)}</b></div>`).join(''):'<div class="empty">No expenses this month.</div>'}</div></div>`};
const dlFile=(name,text,type)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800)};
const TYL={dr:'Expense',cr:'Credit',st:'Bill paid'},XCOLS=['Date','Type','Category','Note','Paid with','Paid to','Amount','Worth it','Where','App'];
const xRow=x=>[x.date,TYL[x.type]||x.type||'',x.cat||'',x.note||'',x.pm||(x.type==='cr'&&x.src?'In '+x.src:''),x.to||'',x.amount,x.type==='dr'?(x.tag==='unwanted'?'Unwanted':'Useful'):'',x.ch||'',x.app||''];
const xSafe=v=>typeof v==='string'&&/^[=+\-@\t\r]/.test(v)?"'"+v:v;
const txScope=()=>{const all=exScope==='all';return{rows:S.tx.filter(x=>all||x.date.startsWith(month)).sort((a,b)=>a.date.localeCompare(b.date)),label:all?'all-entries':month}};
const toCsv=rows=>[XCOLS,...rows.map(xRow)].map(r=>r.map(v=>{const s=String(xSafe(v)==null?'':xSafe(v));return /[",\n\r]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}).join(',')).join('\r\n');
const toXls=rows=>{const cr=rows.filter(x=>x.type==='cr').reduce((a,x)=>a+x.amount,0),dr=rows.filter(x=>x.type==='dr').reduce((a,x)=>a+x.amount,0);
 return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"></head><body><table border="1"><tr>${XCOLS.map(c=>`<th>${c}</th>`).join('')}</tr>${rows.map(r=>`<tr>${xRow(r).map(v=>`<td>${esc(xSafe(v))}</td>`).join('')}</tr>`).join('')}</table><br><table border="1"><tr><td>Credits</td><td>${cr}</td></tr><tr><td>Spent</td><td>${dr}</td></tr></table></body></html>`};
const pdfSafe=s=>String(s).replace(/₹/g,'Rs.').replace(/[^\x20-\x7E]/g,'?').replace(/[\\()]/g,'\\$&');
const rsTxt=n=>'Rs. '+Number(n).toLocaleString('en-IN',{maximumFractionDigits:2});
function mkSummaryPdf(m){const p=mAdd(m,-1),a=catTotals(m),b=catTotals(p),tx=S.tx.filter(x=>x.date.startsWith(m)),dr=tx.filter(x=>x.type==='dr'),
 sp=sumOf(a),rc=tx.filter(x=>x.type==='cr').reduce((s,x)=>s+x.amount,0),bad=dr.filter(x=>x.tag==='unwanted').reduce((s,x)=>s+x.amount,0),
 ks=[...new Set([...Object.keys(a),...Object.keys(b)])].sort((x,y)=>(a[y]||0)-(a[x]||0)||(b[y]||0)-(b[x]||0)).slice(0,14),top=dr.slice().sort((x,y)=>y.amount-x.amount).slice(0,8),
 ml=x=>new Date(+x.slice(0,4),+x.slice(5,7)-1,1).toLocaleString('en-US',{month:'long',year:'numeric'}),pg=[];let c,y;
 const np=()=>{c=[];pg.push(c);y=800},T=(t,x,sz,bold,col)=>c.push(`BT /F${bold?2:1} ${sz} Tf ${col||'0.08 0.09 0.17 rg'} ${x} ${y} Td (${pdfSafe(t)}) Tj ET`),
 R=(t,x,sz,bold,col)=>T(t,x-String(t).length*sz*.54,sz,bold,col),rule=()=>c.push(`0.9 0.88 0.82 rg 50 ${y} 495 0.8 re f`),
 need=h=>{if(y-h<60)np()};np();
 T('Monthly summary',50,22,1);y-=24;T(ml(m),50,12,0,'0.46 0.48 0.56 rg');y-=30;
 [['Spent',rsTxt(sp)],['Received',rsTxt(rc)],['Net',(rc-sp<0?'-':'')+rsTxt(Math.abs(rc-sp))],['Unwanted spends',rsTxt(bad)]].forEach(([k,v])=>{T(k,50,11);R(v,545,11,1);y-=17});
 y-=10;T('Spending by category',50,13,1);y-=8;rule();y-=16;
 T('Category',50,9,1,'0.46 0.48 0.56 rg');R(ml(m).split(' ')[0],300,9,1,'0.46 0.48 0.56 rg');R(ml(p).split(' ')[0],390,9,1,'0.46 0.48 0.56 rg');R('Change',460,9,1,'0.46 0.48 0.56 rg');R('Budget used',545,9,1,'0.46 0.48 0.56 rg');y-=15;
 if(!ks.length){T('No spending recorded this month.',50,11);y-=16}
 ks.forEach(k=>{need(18);const x=a[k]||0,z=b[k]||0,l=(S.cb||{})[k],bp=l?Math.round(x/l*100)+'%':'-';
  T(k.length>34?k.slice(0,33)+'.':k,50,10);R(rsTxt(x),300,10);R(rsTxt(z),390,10);R(pctTxt(x,z).replace('↑','+').replace('↓','-'),460,10);
  R(bp,545,10,l&&x>=l*.8,l&&x>=l?'0.8 0.15 0.18 rg':l&&x>=l*.8?'0.7 0.45 0 rg':undefined);y-=16});
 y-=12;need(60);T('Biggest spends',50,13,1);y-=8;rule();y-=16;
 if(!top.length){T('No expenses this month.',50,11);y-=16}
 top.forEach(x=>{need(18);T(x.date,50,10,0,'0.46 0.48 0.56 rg');T(((x.cat||'Other')+(x.note?' - '+x.note:'')).slice(0,60),120,10);R(rsTxt(x.amount),545,10,1);y-=16});
 y=40;T('Generated by CaIrN on '+today(),50,8,0,'0.46 0.48 0.56 rg');
 let o='%PDF-1.4\n';const off=[],add=(n,s)=>{off[n]=o.length;o+=n+' 0 obj\n'+s+'\nendobj\n'};
 add(1,'<< /Type /Catalog /Pages 2 0 R >>');add(2,`<< /Type /Pages /Kids [${pg.map((_,i)=>(5+2*i)+' 0 R').join(' ')}] /Count ${pg.length} >>`);
 add(3,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');add(4,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
 pg.forEach((q,i)=>{const s=q.join('\n');add(5+2*i,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6+2*i} 0 R >>`);add(6+2*i,`<< /Length ${s.length} >>\nstream\n${s}\nendstream`)});
 const n=4+2*pg.length,xr=o.length;o+=`xref\n0 ${n+1}\n0000000000 65535 f \n`+[...Array(n)].map((_,i)=>String(off[i+1]).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${n+1} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`;return o}
const exportCard=()=>`<div class="card"><h2>Export and backup</h2><div class="mute" style="margin-bottom:12px">Download your entries for Excel, or a one-page summary to share with family.</div><div class="w-two">${monthPick()}<select id="exsc" aria-label="What to export"><option value="m" ${exScope==='m'?'selected':''}>Selected month</option><option value="all" ${exScope==='all'?'selected':''}>All entries</option></select></div><div class="w-act" style="margin-top:12px"><button id="expcsv">CSV</button><button id="expxls">Excel</button><button id="exppdf">PDF summary</button></div><div class="mute" style="margin-top:6px">The PDF summary always covers the selected month.</div><div class="w-sec">Full backup</div><div class="w-act"><button class="g" id="ex">Download backup</button><button class="g" id="restore">Restore from file</button><input type="file" id="fi" accept="application/json,.json" hidden></div></div>`;

const views={
today(){const t=today(),y=last(2)[0],g=S.goals,sp=spend(t),bl=budgetLeft(t.slice(0,7)),
 mo=S.tx.filter(x=>x.date.startsWith(t.slice(0,7))&&x.type==='dr'),c={};mo.forEach(x=>c[x.cat||'Other']=(c[x.cat||'Other']||0)+x.amount);
 const en=Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,5),tot=mo.reduce((a,x)=>a+x.amount,0),rec=[...S.tx].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,6),cm=S.tx.filter(x=>x.date.startsWith(t.slice(0,7))&&x.type==='cr').reduce((a,x)=>a+x.amount,0),badM=mo.filter(x=>x.tag==='unwanted').reduce((a,x)=>a+x.amount,0),carry=cashBal(S.tx.filter(x=>x.date<t.slice(0,7)+'-01'));
 return `<div class="dash">${todayRow()}<div class="stats${bl?' s4':''}">
 ${stat('c4','wal','Spent today',money(sp),pill(sp,spend(y),1),`${meter(sp,g.budget)}<div style="margin-top:8px">${sp>g.budget?`${money(sp-g.budget)} over today's budget of ${money(g.budget)}`:`${money(g.budget-sp)} left of ${money(g.budget)} today`}</div>`)}
 ${stat('c2','fire','Spent this month',money(tot),'',`${mo.length} expense${mo.length===1?'':'s'}${badM?` · ${money(badM)} unwanted`:''}`)}
 ${stat('c3','step','Received this month',money(cm),'',`Balance ${money(carry+cashBal(S.tx.filter(x=>x.date.startsWith(t.slice(0,7)))))}${carry?` (incl. ${money(carry)} brought forward)`:''}`)}
 ${bl?stat('c1','chk',bl.left<0?'Over budget':'Budget left',money(Math.abs(bl.left)),`<span class="pill ${bl.st==='ok'?'up':'dn'}">${Math.round(bl.p)}% used</span>`,`<div class="cb-r ${bl.st}"><div class="w-bar"><i style="width:${Math.min(100,bl.p)}%"></i></div><div class="cb-m">${money(bl.tu)} of ${money(bl.tl)} monthly budget${bl.over?` · ${bl.over} categor${bl.over===1?'y':'ies'} over`:''}</div></div><button class="g s" data-tab="budgets" style="margin-top:8px">View budgets</button>`):''}</div>
 <div class="card quick"><h2>Quick add</h2><div class="qa-grid"><div class="qa-l"><div class="w-seg"><button data-ty="dr" class="on">Expense</button><button data-ty="cr">Credit</button></div><input type="hidden" id="ty" value="dr"><div class="w-amt"><span>${esc(S.cur)}</span><input id="am" class="num" type="number" inputmode="decimal" min="0" step="0.01" placeholder="0" aria-label="Amount"></div><div class="w-two">${catSel('dr')}<input id="dt" type="date" value="${today()}" aria-label="Date"></div><details class="w-more"><summary>More details</summary><div class="w-mb"><input id="no" placeholder="Note"><select id="tg" aria-label="Worth it"><option value="useful">Useful spend</option><option value="unwanted">Unwanted spend</option></select><select id="ch" aria-label="Where"><option value="offline">Offline</option><option value="online">Online</option></select><input id="ap" placeholder="App or site used (e.g. Amazon)" hidden></div></details></div><div class="qa-r"><div id="w-pmrow">${payHtml()}</div><div id="w-rcrow" hidden>${recvHtml()}</div></div></div><button class="send" id="addtx">Add entry</button></div>
 ${schedCard()}${dueCard()}${revBanner()}
 <div class="card span3"><h2>Spending overview</h2>${tot?`<div class="so"><div>${donut(en,tot)}</div><div class="cats">${en.map(([k,v],i)=>`<div class="catr"><span><i style="background:${PAL[i%5]}"></i>${esc(k)}</span><span class="mute">${Math.round(v/tot*100)}%</span><b>${money(v)}</b></div>`).join('')}</div></div>`:'<div class="empty">No expenses this month.</div>'}</div>
 <div class="card span3"><h2>Recent transactions</h2><div class="tbl"><div class="r h"><span>Transaction</span><span>Date</span><span>Category</span><span>Amount</span><span>Type</span></div>
 ${rec.length?rec.map((x,i)=>`<div class="r"><div class="n"><div class="chipic c${i%4+1}" style="font-weight:600">${esc((x.note||x.cat||'?')[0].toUpperCase())}</div><span>${esc(x.note||x.cat||'Entry')}</span></div><span class="mute">${esc(x.date)}</span><span>${esc(x.cat||'Other')}</span><b>${money(x.amount)}</b><span><span class="pill ${x.type}">${x.type==='cr'?'Credit':x.type==='st'?'Bill paid':'Expense'}</span></span></div>`).join(''):'<div class="empty">Add your first entry with Quick add.</div>'}</div></div></div>`},
wallet(){if(!editId&&PAY.edit)PAY=newPay();const tx=S.tx.filter(t=>t.date.startsWith(month)).sort((a,b)=>b.date.localeCompare(a.date)),pages=Math.max(1,Math.ceil(tx.length/WPS)),pg=wpage=Math.min(Math.max(1,wpage),pages),pageTx=tx.slice((pg-1)*WPS,pg*WPS),cr=tx.filter(t=>t.type==='cr').reduce((a,t)=>a+t.amount,0),dr=tx.filter(t=>t.type==='dr').reduce((a,t)=>a+t.amount,0),carry=cashBal(S.tx.filter(t=>t.date<month+'-01')),bal=carry+cashBal(tx),sg=n=>(n<0?'−':'')+money(Math.abs(n)),
 mlab=new Date(+month.slice(0,4),+month.slice(5,7)-1,1).toLocaleString(undefined,{month:'long',year:'numeric'}),
 dl=d=>d===today()?'Today':d===iso(Date.now()-864e5)?'Yesterday':new Date(d+'T00:00').toLocaleDateString(undefined,{day:'numeric',month:'short'}),
 row=t=>{const pl=t.type==='cr'&&t.src?(t.src==='Cash'?'Received in cash':'Received in '+t.src+(t.src==='Bank'?'':' bank')):(t.pm||'')+(['UPI','Net banking','Cheque'].includes(t.pm)&&t.src&&t.src!=='Bank'?' · '+t.src:''),c=t.cat||'Other',h=[...c].reduce((a,x)=>a+x.charCodeAt(0),0)%360,k=KIND(t.pm);return `<div class="w-it"><div class="w-ic" style="background:hsl(${h} 55% 91%);color:hsl(${h} 45% 30%)">${esc(c[0]||'?').toUpperCase()}</div><div class="w-tx"><b>${esc(c)}</b><div class="w-sub">${pl?`<span class="w-pl k-${k}">${esc(pl)}${t.to?' → '+esc(t.to):''}</span>`:''}${t.note?`<span>${esc(t.note)}</span>`:''}${t.tag==='unwanted'?'<span class="w-pl k-bad">Unwanted</span>':''}${t.app?`<span>via ${esc(t.app)}</span>`:''}</div></div><b class="w-am num ${t.type==='cr'?'cr':'dr'}">${t.type==='cr'?'+':'−'}${money(t.amount)}</b><details class="w-menu"><summary aria-label="More actions">⋯</summary><div class="w-pop"><button data-edtx="${esc(t.id)}">Edit</button><button class="dl" data-deltx="${esc(t.id)}">Delete</button></div></details></div>`};
 let last='',list='';pageTx.forEach(t=>{if(t.date!==last){last=t.date;list+=`<div class="w-day"><span>${esc(dl(t.date))}</span><span class="w-db">Balance ${sg(cashBal(S.tx.filter(x=>x.date<=t.date)))}</span></div>`}list+=row(t)});
 return `<div class="w-top"><h2 class="w-title">Wallet</h2><div class="w-mo"><button class="w-ar" data-wmo="-1" aria-label="Previous month">‹</button><b>${esc(mlab)}</b><button class="w-ar" data-wmo="1" aria-label="Next month">›</button></div></div>
 <div class="w-hero"><small>Cash and bank balance</small><div class="w-big num" style="${bal<0?'color:#FFA3A6':''}">${sg(bal)}</div><div class="w-st"><div><small>Brought forward</small><b class="num">${sg(carry)}</b></div><div><small>Credits</small><b class="num cr">${money(cr)}</b></div><div><small>Spent</small><b class="num dr">${money(dr)}</b></div></div><div class="w-hn"></div></div>
 ${balCard()}${acctCard()}
 <div class="w-cols"><div class="card w-list"><h2>Entries</h2>${tx.length?list+(pages>1?`<div class="row" style="margin-top:14px"><button class="g s" data-wpg="-1" ${pg<=1?'disabled':''}>‹ Prev</button><span class="mute">Page ${pg} of ${pages} · ${tx.length} entries</span><button class="g s" data-wpg="1" ${pg>=pages?'disabled':''}>Next ›</button></div>`:''):'<div class="empty">Nothing logged this month. Add your first entry.</div>'}</div>
 <div class="card w-add" id="wadd"><h2>${editId?'Edit entry':'Add entry'}</h2>
 <div class="w-seg"><button data-ty="dr" class="on">Expense</button><button data-ty="cr">Credit</button></div><input type="hidden" id="ty" value="dr">
 <div class="w-amt"><span>${esc(S.cur)}</span><input id="am" class="num" type="number" inputmode="decimal" min="0" step="0.01" placeholder="0" aria-label="Amount"></div>
 <div id="w-pmrow">${payHtml()}</div><div id="w-rcrow" hidden>${recvHtml()}</div>
 <div class="w-two">${catSel('dr')}<input id="dt" type="date" value="${today()}" aria-label="Date"></div>
 <details class="w-more"><summary>More details</summary><div class="w-mb"><input id="no" placeholder="Note"><select id="tg" aria-label="Worth it"><option value="useful">Useful spend</option><option value="unwanted">Unwanted spend</option></select><select id="ch" aria-label="Where"><option value="offline">Offline</option><option value="online">Online</option></select><input id="ap" placeholder="App or site used (e.g. Amazon)" hidden></div></details>
 <div class="w-act"><button id="addtx" class="w-save">${editId?'Update entry':'Save entry'}</button>${editId?'<button class="g" id="canedit">Cancel</button>':''}</div></div></div>
 ${walletSummary(tx)}`},
subs(){const tot=S.subs.filter(s=>!s.noTx).reduce((a,s)=>a+perMonth(s),0),L=[...S.subs].sort((a,b)=>a.next.localeCompare(b.next));
 return `<div class="card"><h2>Add a recharge or subscription</h2><div class="form"><select id="sp" aria-label="Type"><option value="" selected>Choose type</option>${Object.entries(PRN).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select><input id="sn" placeholder="Name"><input id="sa" type="number" min="0" placeholder="Amount"><select id="scy" aria-label="Repeats">${Object.entries(CYC).map(([k,v])=>`<option value="${k}" ${k==='28'?'selected':''}>${v}</option>`).join('')}</select><input id="sd" type="date" value="${today()}" aria-label="Next due date"><select id="sr" aria-label="Remind"><option value="1">Remind 1 day before</option><option value="3" selected>Remind 3 days before</option><option value="7">Remind 7 days before</option></select><select id="stg" aria-label="Worth it"><option value="useful">Useful</option><option value="unwanted">Unwanted</option></select><button id="addsub">Add</button></div>
 <p class="mute" style="margin:0">Reminders show up when you open CaIrN. This app cannot send alerts while it is closed, so also check Bills on your dashboard or calendar.</p>${'Notification' in window&&Notification.permission==='default'?'<button class="g s" id="notif" style="margin-top:10px">Allow reminders when the app is open</button>':''}</div>
 <div class="card"><div class="row"><h2 style="margin:0">Your plans</h2><span class="mute">about ${money(tot)} a month</span></div>${L.length?L.map((s,i)=>`<div class="item"><div class="chipic c${i%4+1}" style="font-weight:600">${esc(s.name[0]||'?').toUpperCase()}</div><div class="t"><b>${esc(s.name)}</b><div class="mute">${money(s.amount)} · ${s.left?s.left+' left · ':''}${CYC[s.cycle]} · next ${esc(s.next)}${s.tag==='unwanted'?' · Unwanted':''}</div></div><span class="pill ${daysLeft(s.next)<=s.remind?'dn':'up'}">${dueTxt(s)}</span><button class="s" data-pay="${esc(s.id)}">Paid</button><button class="s g" data-delsub="${esc(s.id)}" aria-label="Delete">✕</button></div>`).join(''):'<div class="empty">No plans yet. </div>'}</div>`},
budgets(){return budgetCard(month)},
review(){const m=month,tx=S.tx.filter(x=>x.date.startsWith(m)),dr=tx.filter(x=>x.type==='dr'),cr=tx.filter(x=>x.type==='cr').reduce((a,x)=>a+x.amount,0),
 sp=dr.reduce((a,x)=>a+x.amount,0),bad=dr.filter(x=>x.tag==='unwanted').sort((a,b)=>b.amount-a.amount),badT=bad.reduce((a,x)=>a+x.amount,0),
 vS=!sp?'No spending':badT/sp<.1?'Disciplined':badT/sp<.25?'Fair':'Needs attention',
 F=[],uw=S.subs.filter(s=>s.tag==='unwanted'&&!s.noTx);
 if(sp)F.push(`You spent ${money(sp)}: ${money(sp-badT)} (${Math.round((sp-badT)/sp*100)}%) was useful and ${money(badT)} was unwanted.`);
 if(bad.length)F.push(`Your biggest unwanted spend was ${esc(bad[0].cat||'Other')} at ${money(bad[0].amount)} on ${esc(bad[0].date)}. Cutting that alone saves it every month.`);
 if(uw.length)F.push(`You pay about ${money(uw.reduce((a,s)=>a+perMonth(s),0))} a month for plans marked unwanted (${uw.map(s=>esc(s.name)).join(', ')}). Consider cancelling.`);
 if(cr)F.push(cr>=sp?`You saved ${money(cr-sp)} against your credits.`:`You spent ${money(sp-cr)} more than you received.`);
 {const cb=S.cb||{},t=catTotals(m);Object.keys(cb).forEach(k=>{const q=(t[k]||0)/cb[k];if(q>=1)F.push(`${esc(k)} went over its budget by ${money(t[k]-cb[k])}.`);else if(q>=.8)F.push(`${esc(k)} used ${Math.round(q*100)}% of its budget.`)})}
 if(S.bible){const ch=bmonth(m);if(ch.n)F.push(`You read ${ch.n} chapter${ch.n===1?'':'s'} on ${ch.d} day${ch.d===1?'':'s'}.`)}
 return `<div class="card row"><h2 style="margin:0">Monthly review</h2>${monthPick()}</div>
${rvKpis(m,sp,badT,vS)}${rvCharts(m,dr,sp,badT)}${rvCompare(m,dr)}
 <div class="card"><h2>Feedback</h2>${F.length?F.map(x=>`<p class="ins">${x}</p>`).join(''):'<div class="empty">Add some spending and this fills in.</div>'}</div>
 ${bad.length?`<div class="card"><h2>Unwanted spends</h2>${bad.slice(0,6).map(x=>`<div class="item"><div class="t"><b>${esc(x.cat||'Other')}</b><div class="mute">${esc(x.date)}${x.note?' · '+esc(x.note):''}</div></div><b class="dr">${money(x.amount)}</b></div>`).join('')}</div>`:''}`},
bible(){const b=bstat(),st=bstats(),[fb,fc]=fromGi(R.f),[tb,tc]=fromGi(R.t),n=R.t-R.f+1,pct=st.ch/TOT*100,
 G=S.bgoals.map(g=>{const L=gList(g.f,g.t,g.sk),t=L.length;let d=0;L.forEach(i=>{const[x,y]=fromGi(i);if(rcv(x,y)>g.base)d++});const left=t-d,dl=Math.max(1,dayDiff(gFrom(g),g.end)+1),span=Math.max(1,dayDiff(g.start,g.end)+1),el=Math.min(span,Math.max(0,dayDiff(g.start,today())+1));return{g,t,d,left,pd:Math.ceil(left/dl),diff:d-t*el/span}}),
 opt=(sel)=>BIB.map((x,i)=>`<option value="${i}" ${i===sel?'selected':''}>${x[0]}</option>`).join(''),chs=(bk,sel)=>[...Array(BIB[bk][1])].map((_,i)=>`<option value="${i+1}" ${i===sel?'selected':''}>${i+1}</option>`).join(''),
 GEN=[['Law',0,5,'#B98F3C'],['History',5,17,'#4B5FD6'],['Wisdom and poetry',17,22,'#2E9E5B'],['Prophets',22,39,'#C2455C'],['Gospels and Acts',39,44,'#E08A2B'],['Letters',44,65,'#7B5CC4'],['Revelation',65,66,'#1D8F9E']],
 shelf=(a,z,l,col)=>`<div class="bkg"><div class="bkg-h"><i style="background:${col}"></i><h3>${l}</h3><span class="mute">${BIB.slice(a,z).filter((_,i)=>bprog(a+i)===BIB[a+i][1]).length} of ${z-a} book${z-a===1?'':'s'}</span></div><div class="bks">${BIB.slice(a,z).map(([nm,c],j)=>{const i=a+j,p=bprog(i);return `<button class="bk${p===c?' ok':''}${i===bsel?' on':''}${i===curBk()&&p<c?' cur':''}" style="--p:${p/c*100}%;--gc:${col}" data-bk="${i}"><span>${nm}</span><small>${p===c?c+' ch · done':p+'/'+c+(i===curBk()&&p<c?' · Reading':'')}</small></button>`}).join('')}</div></div>`,
 shelves=()=>`<h2 class="bkt">Old Testament · ${BIB.slice(0,39).filter((_,i)=>bprog(i)===BIB[i][1]).length} of 39 books complete</h2>${GEN.filter(g=>g[1]<39).map(g=>shelf(g[1],g[2],g[0],g[3])).join('')}<h2 class="bkt">New Testament · ${BIB.slice(39).filter((_,i)=>bprog(39+i)===BIB[39+i][1]).length} of 27 books complete</h2>${GEN.filter(g=>g[1]>=39).map(g=>shelf(g[1],g[2],g[0],g[3])).join('')}`;
 const ring=(p,c,l,v)=>`<div class="bp-ring"><svg viewBox="0 0 80 80" role="img" aria-label="${l} ${Math.round(p)}%"><circle cx="40" cy="40" r="30" fill="none" stroke="#F2EEE4" stroke-width="8"/><circle cx="40" cy="40" r="30" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${188.5*p/100} 188.5" transform="rotate(-90 40 40)"/><text x="40" y="45" text-anchor="middle" style="font:600 15px var(--sans,inherit);fill:var(--ink)">${Math.round(p)}%</text></svg><div class="mute">${l}</div><div class="bp-rv">${v}</div></div>`,
 oc=BIB.slice(0,39).reduce((x,_,i)=>x+bprog(i),0),ot=BIB.slice(0,39).reduce((x,y)=>x+y[1],0),nc=st.ch-oc,nt=TOT-ot,
 heat=(()=>{const L=(S.bible&&S.bible.log)||{},end=new Date();end.setDate(end.getDate()+(6-end.getDay()));const start=new Date(end);start.setDate(start.getDate()-26*7+1);let h='';for(let i=0;i<182;i++){const d=new Date(start);d.setDate(start.getDate()+i);const k=iso(d),n=L[k]||0;h+=`<i class="${k>today()?'f':n>=6?'c':n>=3?'b':n>0?'a':''}${k===today()?' t':''}" title="${k}: ${n} chapter${n===1?'':'s'}"></i>`}const mon=[...Array(26)].map((_,w)=>{const d=new Date(start);d.setDate(start.getDate()+w*7);const pd=new Date(start);pd.setDate(start.getDate()+(w-1)*7);return `<span>${w===0||d.getMonth()!==pd.getMonth()?d.toLocaleDateString(undefined,{month:'short'}):''}</span>`}).join(''),wk=last(7).reduce((a,d)=>a+(L[d]||0),0);return `<div class="bp-mon">${mon}</div><div class="bp-heat">${h}</div><div class="bp-leg"><span class="mute">Last 26 weeks</span><span class="mute">Less <i></i><i class="a"></i><i class="b"></i><i class="c"></i> More</span></div>${S.bible?`<div class="bp-chips"><span class="chip ok">${bstreak()}-day streak</span><span class="chip">Best ${bbest()} day${bbest()===1?'':'s'}</span><span class="chip">${wk} chapter${wk===1?'':'s'} this week</span></div>`:''}`})();
 return `${b?`<div class="bp-hero"><div class="bp-l"><small>Today's reading · ${!b.started?'Starts '+esc(b.B.start):b.done?'Plan complete':b.diff>=0?'Ahead by '+Math.round(b.diff):'Behind by '+Math.round(-b.diff)}</small><div class="bp-ref">${b.done?'All readings complete':!b.started?'Not started yet':brange(b.p0,b.target)}</div><div class="bp-bar"><i style="width:${Math.min(100,b.rt/(b.target||1)*100)}%"></i></div><small>${b.rt} of ${b.target} chapters read today</small>
 <div class="bp-act">${b.rt<b.target?'<button id="bdone" class="bp-gold">Mark today done</button>':'<span class="bp-ok">✓ Done for today</span>'}<input id="bn" type="number" min="1" inputmode="numeric" placeholder="Chapters" aria-label="Chapters read"><button class="g" id="badd">Add</button><button class="g" id="bundo">Undo today</button></div></div>
 <div class="bp-r"><div><small>Streak</small><b class="num">${bstreak()}</b><small>days</small></div><div><small>${b.diff>=0?'Ahead by':'Behind by'}</small><b class="num">${Math.abs(Math.round(b.diff))}</b><small>chapters</small></div></div>
 <div class="bp-f"><small>${esc(b.B.start)} to ${esc(b.B.end)} · ${b.B.rounds} readings</small><button class="g s" id="breset">Restart plan</button></div></div>`
 :`<div class="card bp-setup"><h2>Start a reading plan</h2><div class="bp-sf"><label class="mute">Start date<input id="bs" type="date" value="${today()}"></label><label class="mute">End date<input id="be" type="date" value="${iso(Date.now()+364*864e5)}"></label><label class="mute">Times to read<input id="br" type="number" min="1" max="10" value="3"></label><button id="bstart">Start plan</button></div></div>`}
 ${G.length?`<div class="bp-goals">${G.map(({g,t,d,left,pd,diff})=>`<div class="card"><div class="row"><b>${esc(g.name)}</b><button class="s g" data-gdel="${esc(g.id)}" aria-label="Delete goal">✕</button></div><div class="mute">${brange(g.f,g.t-g.f+1)}${esc(skTxt(g.sk))} · ${g.start>today()?'starts '+esc(g.start)+' · ':''}finish by ${esc(g.end)}</div>${meter(d,t)}<div class="row" style="margin-top:8px"><span class="mute">${d} of ${t} chapters${left&&diff<-.5?' · behind':''}</span><span class="pill ${left?(diff<-.5?'dn':'up'):'up'}">${left?pd+' a day':'Complete'}</span></div>${left?`<button class="s" data-gread="${esc(g.id)}" style="margin-top:10px">Mark today's ${pd}</button>`:''}</div>`).join('')}</div>`:''}
 <div class="bp-row"><div class="card"><h2>Reading calendar</h2>${heat}</div><div class="card"><h2>Progress</h2><div class="bp-rings">${ring(oc/ot*100,'#B8913F','Old Testament',st.ot+' of 39 books')}${ring(nc/nt*100,'#1D2757','New Testament',st.nt+' of 27 books')}${ring(pct,'#2E9E5B','Whole Bible',st.ch+' of 1,189')}</div><div class="bp-mini"><span><b class="num">${st.bd}</b> books done</span><span><b class="num">${66-st.bd}</b> to go</span><span><b class="num">${st.full}</b> full readings</span></div></div></div>
 <div class="card"><h2>Books of the Bible</h2>${shelves()}</div>
 <div class="bp-row"><div class="card"><h2>Choose chapters</h2><div class="cc-grid">
 <div class="cc-l"><div class="mute" style="margin-bottom:6px">From</div><div class="form"><select id="fb" aria-label="From book">${opt(fb)}</select><select id="fc" aria-label="From chapter">${chs(fb,fc)}</select></div>
 <div class="mute" style="margin-bottom:6px">To</div><div class="form"><select id="tb" aria-label="To book">${opt(tb)}</select><select id="tc" aria-label="To chapter">${chs(tb,tc)}</select></div></div>
 <div class="cc-r"><div class="cc-btns"><button id="rmark">Mark as read</button><button class="g" id="runmark">Unmark</button></div>
 <input id="gn" placeholder="Goal name (optional)"><div class="cc-dt"><div class="gr" id="grbox">${grHtml()}</div><button class="g" id="gcreate">Create goal</button></div></div>
 <div class="cc-info">${selInfo()}</div><div id="grpanel">${grPanel()}</div></div></div>
 <div class="card"><div class="row"><h2 style="margin:0">${BIB[bsel][0]}</h2><span class="mute">${bprog(bsel)} of ${BIB[bsel][1]} chapters read</span></div>
 <div class="chaps" style="margin-top:12px">${[...Array(BIB[bsel][1])].map((_,i)=>{const c=rcv(bsel,i),g=gi(bsel,i+1);return `<button class="chap c${Math.min(2,c)}${g>=R.f&&g<=R.t?' in':''}" data-ch="${bsel}:${i+1}" aria-label="${BIB[bsel][0]} ${i+1}">${i+1}</button>`}).join('')}</div>
 <div class="legend2"><span><i class="c0"></i>Not read</span><span><i class="c1"></i>Read</span><span><i class="c2"></i>Read 2+ times</span><span><i class="in"></i>Selected</span></div></div></div>`},
calendar(){const[y,mo]=calM.split('-').map(Number),first=new Date(y,mo-1,1).getDay(),n=new Date(y,mo,0).getDate(),evs=d=>S.events.filter(e=>e.date===d),dues=d=>S.subs.filter(s=>s.next===d);
 const dots=d=>{const a=[];if(S.bible&&S.bible.log[d]>0)a.push('r');if(dues(d).length)a.push('b');if(evs(d).length)a.push('e');return a.length?`<span class="dots">${a.map(x=>`<i class="d${x}"></i>`).join('')}</span>`:''};
 let cells='';for(let i=0;i<first;i++)cells+='<span></span>';
 for(let i=1;i<=n;i++){const d=`${calM}-${String(i).padStart(2,'0')}`;cells+=`<button class="day${d===today()?' tod':''}${d===selD?' sel':''}" data-sel="${d}" aria-label="${d}">${i}${dots(d)}</button>`}
 const E=evs(selD).sort(evSort),Dd=dues(selD),end=iso(Date.now()+7*864e5),up=S.events.filter(e=>e.date>=today()&&e.date<=end&&!e.done).sort((a,b)=>a.date.localeCompare(b.date)||evSort(a,b));
 const rd=S.bible?(S.bible.log[selD]||0):-1,sp=spend(selD);
 return `<div class="calx"><div class="calx-l"><div class="card"><div class="row"><button class="g s" data-cal="-1" aria-label="Previous month">‹</button><b>${new Date(y,mo-1,1).toLocaleDateString(undefined,{month:'long',year:'numeric'})}</b><span><button class="g s" id="caltoday">Today</button> <button class="g s" data-cal="1" aria-label="Next month">›</button></span></div>
 <div class="cal-lg"><span><i class="dr"></i>Read</span><span><i class="db"></i>Bill due</span><span><i class="de"></i>Event</span></div>
 <div class="cal" style="margin-top:10px">${['S','M','T','W','T','F','S'].map(x=>`<span class="dow">${x}</span>`).join('')}${cells}</div></div></div>
 <div class="calx-r"><div class="card"><h2>${new Date(selD+'T12:00').toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long'})}</h2>
 <div class="cx-sum"><div><small>Bible reading</small><b>${rd<0?'No plan yet':rd+' chapter'+(rd===1?'':'s')}</b></div><div><small>Spent</small><b>${money(sp)}</b></div></div>
 <div class="form"><input id="ev" placeholder="Add a schedule, e.g. Church meeting" aria-label="Title"><input id="et" type="time" aria-label="Time" style="flex:0 1 130px"><button id="addev">Add</button></div>
 ${E.map(evRow).join('')}${Dd.map(s=>`<div class="item"><div class="chipic c4">₹</div><div class="t"><b>${esc(s.name)}</b><div class="mute">Payment due · ${money(s.amount)}</div></div></div>`).join('')}
 ${E.length||Dd.length?'':'<div class="empty">Nothing planned for this day.</div>'}</div>
 ${up.length?`<div class="card"><h2>Next 7 days</h2>${up.map(e=>`<div class="item"><div class="t"><b>${esc(e.title)}</b><div class="mute">${esc(e.date)}${e.time?' · '+e.time:''}</div></div></div>`).join('')}</div>`:''}</div></div>`},
settings(){return `${exportCard()}${window.Lock?Lock.card():''}${window.Cloud?Cloud.card():''}`}};

function animate(v,on){if(!on||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;v.classList.remove('enter');void v.offsetWidth;
 v.querySelectorAll('.card').forEach((e,i)=>e.style.setProperty('--i',Math.min(i,12)));v.querySelectorAll('.chap,.bk,.day').forEach((e,i)=>e.style.setProperty('--i',Math.min(i,40)));
 v.classList.add('enter');clearTimeout(animate.t);animate.t=setTimeout(()=>v.classList.remove('enter'),1500)}
const GRP={bible:[['bible','Plan'],['study','Study']],wallet:[['wallet','Wallet'],['subs','Bills'],['budgets','Budgets']]},GMAP={study:'bible',deep:'bible',subs:'wallet',budgets:'wallet'};
function render(anim){if(!views[tab])tab='today';try{localStorage.setItem('cairn-tab',tab)}catch(e){}const v=$('#view'),gk=GMAP[tab]||tab,gs=GRP[gk];v.innerHTML=(gs?`<div class="seg grpseg" role="tablist">${gs.map(([k,l])=>`<button role="tab" data-tab="${k}" class="${k===tab?'on':''}" aria-selected="${k===tab}">${l}</button>`).join('')}</div>`:'')+views[tab]();animate(v,anim);$('#dl').textContent=new Date().toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'});
 const h=new Date().getHours();$('#gr').textContent=tab==='today'?(h<12?'Good morning':h<18?'Good afternoon':'Good evening')+'!':({bible:'Bible',study:'Bible',deep:'Bible',wallet:'Money',subs:'Money',budgets:'Money',review:'Review',calendar:'Calendar',settings:'Settings'})[tab]||'';document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab===(GMAP[tab]||tab)))}
const num=id=>Math.max(0,parseFloat($(id).value)||0);

document.addEventListener('click',e=>{document.querySelectorAll('.w-menu[open]').forEach(d=>{if(!d.contains(e.target))d.open=false});const b=e.target.closest('button');if(!b)return;const D=b.dataset,id=b.id;
 if(D.tab){editId=null;settleFor=null;tab=D.tab;scrollTo&&scrollTo({top:0});return render(true)}
  if(id==='addtx'){const a=num('#am');if(!a)return;const ty=$('#ty').value,PI=payInfo(ty),pm=PI.pm,on=ty==='dr'&&$('#ch')&&$('#ch').value==='online',cat=$('#ca').value.trim(),note=$('#no').value.trim(),tag=$('#tg')?$('#tg').value:'useful';
  if(PI.err)return toast(PI.err);const dt=$('#dt')&&$('#dt').value||today(),f={date:dt,type:ty,amount:a,cat,note,tag,pm,src:PI.src,ch:on?'online':'offline',app:on?($('#ap').value.trim()||'Online'):''},ex=editId&&S.tx.find(v=>v.id===editId);if(ex){Object.assign(ex,f);editId=null}else{wpage=1;S.tx.push(Object.assign({id:uid()},f))}toast((ex?'Entry updated':'Entry saved')+(ty==='dr'?budgetWarn(cat,dt):''));
  if(!ex&&ty==='dr'&&/later|in 3/i.test(pm)){const n=/in 3/i.test(pm)?3:1;S.subs.push({id:uid(),name:(note||cat||'Purchase')+(n>1?' (Pay in 3)':' (Pay later)'),amount:Math.round(a/n*100)/100,cycle:'monthly',next:nextDue(today(),'monthly'),remind:3,tag,cat:'Pay later dues',left:n,noTx:true})}}
 else if(id==='settle'){const a=num('#sa2');if(!a||!$('#sto').value)return;toast('Bill payment recorded');settleFor=null;wpage=1;S.tx.push({id:uid(),date:today(),type:'st',amount:a,cat:'Bill payment',note:'Paid '+$('#sto').value,pm:$('#sfr').value,src:$('#sfr').value,to:$('#sto').value,tag:'useful'})}
 else if(id==='setcb'){const k=$('#cbc').value,a=num('#cba');if(!k||!a)return toast('Choose a category and enter a limit');S.cb[k]=a;toast(k+' budget set')}
 else if(D.delcb){const k=D.delcb,o=S.cb[k];delete S.cb[k];toast('Budget removed',()=>{S.cb[k]=o;save();render()})}
 else if(D.edcb){const d=document.querySelector('.bd-add');if(d)d.open=true;$('#cbc').value=D.edcb;$('#cba').value=S.cb[D.edcb]||'';$('#cba').focus();return}
 else if(id==='expcsv'){const q=txScope();dlFile(`cairn-${q.label}.csv`,'\ufeff'+toCsv(q.rows),'text/csv;charset=utf-8');return}
 else if(id==='expxls'){const q=txScope();dlFile(`cairn-${q.label}.xls`,toXls(q.rows),'application/vnd.ms-excel');return}
 else if(id==='bdcsv'){dlFile(`cairn-budget-${month}.csv`,'\ufeff'+bdCsv(month),'text/csv;charset=utf-8');return}
 else if(id==='bdxls'){dlFile(`cairn-budget-${month}.xls`,bdXls(month),'application/vnd.ms-excel');return}
 else if(id==='exppdf'){dlFile(`cairn-summary-${month}.pdf`,mkSummaryPdf(month),'application/pdf');return}
 else if(id==='restore'){$('#fi').click();return}
 else if(id==='canedit'){editId=null}
 else if(id==='cansettle'){settleFor=null}
 else if(D.pmt||D.pac!==undefined||D.prk||D.prb!==undefined||D.pop!==undefined||D.pgo||D.pmg||D.prm){payClick(D);return}
 else if(D.ty){$('#ty').value=D.ty;syncTy();return}
 else if(D.wmo){const[y,m]=month.split('-').map(Number),d=new Date(y,m-1+Number(D.wmo),1);month=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');editId=null;settleFor=null;wpage=1}
 else if(D.settle){settleFor=D.settle;render();const a=$('#sa2');if(a)a.focus();return}
 else if(D.edtx){const x=S.tx.find(v=>v.id===D.edtx);if(!x)return;if(x.type==='st'){const v=parseFloat(prompt('Bill amount paid',x.amount));if(!(v>0))return;x.amount=v}else{editId=x.id;render();fillEdit();const w=document.getElementById('wadd');if(w)w.scrollIntoView({block:'center'});return}}
 else if(D.wpg){wpage+=Number(D.wpg);return render()}
 else if(D.deltx){const sn=S.tx.slice();S.tx=S.tx.filter(x=>x.id!==D.deltx);toast('Entry deleted',()=>{S.tx=sn;save();render()})}
 else if(id==='addsub'){const n=$('#sn').value.trim(),a=num('#sa'),d=$('#sd').value;if(!n||!a||!d)return alert('Add a name, amount and next due date.');
  S.subs.push({id:uid(),name:n,amount:a,cycle:$('#scy').value,next:d,remind:+$('#sr').value,tag:$('#stg').value,cat:(PRE[$('#sp').value]||PRE.other)[2]})}
 else if(D.pay){const x=S.subs.find(v=>v.id===D.pay);if(x.noTx){x.left--;if(x.left<=0)S.subs=S.subs.filter(v=>v!==x);else x.next=nextDue(x.next,'monthly')}else{S.tx.push({id:uid(),date:today(),type:'dr',amount:x.amount,cat:x.cat||'Subscriptions',note:x.name,tag:x.tag||'useful'});x.next=nextDue(isNaN(x.cycle)?x.next:today(),x.cycle)}}
 else if(D.delsub){const sn=S.subs.slice();S.subs=S.subs.filter(v=>v.id!==D.delsub);toast('Plan deleted',()=>{S.subs=sn;save();render()})}
 else if(id==='notif'){Notification.requestPermission().then(render);return}
 else if(D.rev){month=D.rev;tab='review';return render(true)}
 else if(id==='addev'){const v=$('#ev').value.trim();if(!v)return;S.events.push({id:uid(),date:selD,time:$('#et').value,title:v,done:false})}
 else if(D.delev)S.events=S.events.filter(v=>v.id!==D.delev);
 else if(D.sel){selD=D.sel;return render()}
 else if(D.cal){const[y,m]=calM.split('-').map(Number);calM=iso(new Date(y,m-1+Number(D.cal),1)).slice(0,7);return render(true)}
 else if(id==='caltoday'){calM=today().slice(0,7);selD=today();return render()}
 else if(id==='bstart'){const st=$('#bs').value||today(),en=$('#be').value;if(!en||en<st)return alert('Choose an end date after the start date.');S.bible={start:st,end:en,rounds:Math.max(1,Math.round(num('#br'))||3),pos:0,log:{}}}
 else if(id==='bdone'||D.bdone){const b=bstat();bread(b.target-b.rt);toast("Today's reading marked done")}
 else if(id==='badd')bread(num('#bn'));
 else if(id==='bundo'){const B=S.bible,r=B.log[today()]||0;bump(B.pos-r,r,-1);B.pos-=r;B.log[today()]=0}
 else if(id==='breset'){if(!confirm('Restart the plan? Your reading progress will be cleared.'))return;S.bible=null}
 else if(D.ch){const[x,y]=D.ch.split(':').map(Number),g=gi(x,y);bsel=x;R.skip.clear();if(!R.step){R.f=R.t=g;R.step=1}else{if(g<R.f){R.t=R.f;R.f=g}else R.t=g;R.step=0}return render()}
 else if(D.bk){bsel=+D.bk;R.f=gi(bsel,1);R.t=gi(bsel,BIB[bsel][1]);R.step=0;R.skip.clear();return render()}
 else if(id==='rmark'){gList(R.f,R.t,skList()).forEach(i=>bump(i,1,1));S.lastbk=fromGi(R.t)[0]}
 else if(id==='runmark')gList(R.f,R.t,skList()).forEach(i=>bump(i,1,-1));
 else if(id==='gcreate'){const e=GR.e,st=GR.s,sk=skList();if(!e||e<today())return alert('Choose a finish date that is today or later.');if(st>e)return alert('The start date must be on or before the finish date.');const L=gList(R.f,R.t,sk);if(!L.length)return alert('Choose at least one chapter.');let mn=Infinity;L.forEach(i=>{const[x,y]=fromGi(i);mn=Math.min(mn,rcv(x,y))});
  S.bgoals.push({id:uid(),name:$('#gn').value.trim()||brange(R.f,R.t-R.f+1)+skTxt(sk),f:R.f,t:R.t,sk,start:st,end:e,base:mn})}
 else if(id==='grtog'){GR.open=!GR.open;GR.step=0;if(GR.open)GR.m=GR.s.slice(0,7);paintGr();return}
 else if(D.gnav){GR.m=mAdd(GR.m,+D.gnav);paintGr();return}
 else if(D.gd){const k=D.gd;if(!GR.step){GR.s=GR.e=k;GR.step=1}else{if(k<GR.s){GR.e=GR.s;GR.s=k}else GR.e=k;GR.step=0;GR.open=false}paintGr();return}
 else if(D.sk!==undefined){const b=+D.sk;R.skip.has(b)?R.skip.delete(b):R.skip.add(b);return render()}
 else if(D.skclr){R.skip.clear();return render()}
 else if(D.gdel)S.bgoals=S.bgoals.filter(v=>v.id!==D.gdel);
 else if(D.gread){const g=S.bgoals.find(v=>v.id===D.gread),L=gList(g.f,g.t,g.sk).filter(i=>{const[x,y]=fromGi(i);return rcv(x,y)<=g.base}),n=Math.ceil(L.length/Math.max(1,dayDiff(gFrom(g),g.end)+1));L.slice(0,n).forEach(i=>{const[x,y]=fromGi(i);rcs(x,y,1)})}
 else if(id==='ex'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download=`cairn-${today()}.json`;return a.click()}
 else if(id==='im')return $('#fi').click();
 else return;
 save();render()});
document.addEventListener('change',e=>{const t=e.target;
 if(t.id==='sp'){const q=PRE[t.value];if(q){$('#sn').value=q[0];$('#scy').value=q[1]}}
 if(t.dataset.doneev){const x=S.events.find(v=>v.id===t.dataset.doneev);x.done=t.checked;save();render()}
 if(['fb','fc','tb','tc'].includes(t.id)){const fb=+$('#fb').value,tb=+$('#tb').value,f=t.id==='fb'?1:Math.min(+$('#fc').value,BIB[fb][1]),e=t.id==='tb'?BIB[tb][1]:Math.min(+$('#tc').value,BIB[tb][1]);R.f=gi(fb,f);R.t=Math.max(R.f,gi(tb,e));R.step=0;R.skip.clear();render()}
 if(t.id==='ty'||t.id==='ch')syncTy();
 if(['nb','cb','cc'].includes(t.id))syncAdd(t.id);
 if(t.id==='exsc'){exScope=t.value;return}
 if(t.id==='mo'){editId=null;month=t.value||month;wpage=1;render()}
 if(t.id==='fi'){const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||typeof d!=='object'||Array.isArray(d)||typeof d.days!=='object'||!Array.isArray(d.tasks)||!Array.isArray(d.tx))throw 0;if(r.result.length>25e6)throw 0;const c=sanitizeState(d);c.uid=S.uid;S=c;save();location.reload()}catch{alert('Not a valid CaIrN backup.')}};r.readAsText(t.files[0])}});
// First screen: wait until every script has loaded (Study registers its view in study.js, which loads after this file), otherwise a reload on Study fell back to the Dashboard.
const boot=()=>{render(true);checkDue()};document.readyState==='loading'?document.addEventListener('DOMContentLoaded',boot):boot();
if('serviceWorker' in navigator&&!NATIVE)navigator.serviceWorker.register('sw.js');