/* Reading guide: a short "How to read this chapter" panel in the Bible reader. Adapts to the kind of book (story, law, poetry, prophecy,
   gospel, letter, apocalyptic) and to the chapter (people and key verses found here). Needs BIB; uses BOOKINFO, CHAPINFO and BKG when loaded. */
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const G={
narr:{n:'Story',tip:'Read it as a story: notice who is acting, where it happens and what changes.',look:['Who is acting, and what do they want?','What does God say or do?','Where does the story turn?'],q:['What does this show me about God’s character?','What does this person’s choice teach me?','Is there a promise, warning or command here?','What would I do differently today?']},
law:{n:'Law and worship',tip:'Look for the reason behind each instruction, not only the rule itself.',look:['What each instruction shows about God’s holiness, justice or care','Words like “so that” or “because”, which give the reason','How the New Testament says Jesus fulfils or deepens it'],q:['What does this show about who God is?','Which principle still applies today?','How does Christ fulfil this?','Where do I need to respond?']},
poem:{n:'Poetry and wisdom',tip:'Poetry speaks in pictures and feelings. Read slowly, and notice the repeated ideas.',look:['The feeling behind the words (joy, grief, trust, anger)','Pictures and comparisons','Lines that repeat or answer each other'],q:['What is the writer feeling, and what does he ask of God?','Which line can I pray back today?','What does this teach me about wisdom or trust?','What would I add in my own words?']},
prop:{n:'Prophecy',tip:'A prophet speaks for God to a real people at a real time. Find who is addressed and what is said to them.',look:['Who is being spoken to, and what wrong is named','The call to return and the promise of hope','Pictures that point forward to Jesus'],q:['What is God’s message to his people here?','What does he want them to change?','What hope does he promise?','Where do I need to hear the same call?']},
gosp:{n:'Gospel',tip:'Watch Jesus closely: what he does, what he says and how different people respond.',look:['What Jesus does or says','Who comes to him, and how they react','What this shows about who he is'],q:['What does this show me about Jesus?','How did people respond, and how do I respond?','What does he ask of those who follow him?','What one thing will I do because of this?']},
epis:{n:'Letter',tip:'A letter is one side of a conversation. Ask who it was written to, what they were facing and what the main point is.',look:['The situation of the first readers','Words like “therefore”, which turn belief into action','Commands, and the reasons given for them'],q:['What does this tell me about Christ and the gospel?','What am I to believe, and what am I to do?','What sin or fear does this address in me?','Who can I share this with?']},
apoc:{n:'Vision',tip:'Visions use symbols. Look for what the text itself explains, and for the central picture: worship and the Lamb.',look:['Symbols the text explains','Scenes of worship','Christ’s victory and the comfort for his people'],q:['What does this show me about Christ’s victory?','What comfort does it give believers who suffer?','What is God calling me to hold on to?','How should I live in light of this?']}
};
const gen=b=>b===65?'apoc':b===18||(b>=17&&b<=21)?'poem':(b>=22&&b<=38&&b!==31)?'prop':b>=39&&b<=42?'gosp':b>=44&&b<=64?'epis':(b===2||b===3||b===4)?'law':'narr';
/* ---- Reflect on this chapter: Observe, Interpret, Apply ----
   Four short prompts that change with the kind of book. Answers save by themselves into one note per chapter in Study notes
   ("Reflection · Genesis 1"), so they are searchable, exportable and synced like the rest of your notes. */
const STEP=['Observe','Interpret','Interpret','Apply'];
const LAB=['Observe · What stands out','Interpret · What it shows about God','Interpret · The main point','Apply · My response'];
const PR={
narr:['What stands out to you? Notice who acts, what they want, and where the story turns.','What does this chapter show about God: what he says, does or allows?','What is the main point the author wants readers to take from this story?','What is one thing you will believe, do or pray because of this?'],
law:['Which instructions stand out? Note any reasons given (“because”, “so that”).','What does this show about God’s holiness, justice or care?','What was this meant to do for Israel, and how does Christ fulfil or deepen it?','Which principle still applies today, and where do you need to respond?'],
poem:['What feelings and pictures stand out? Notice repeated words and lines.','What does the writer say about who God is?','What is the writer asking, trusting or praising? What is the heart of this passage?','Which line can you pray back to God in your own words?'],
prop:['Who is being spoken to, and what wrong or hope is named?','What does this show about God’s character and his plans?','What is God’s main message to his people here, and what does he want them to change?','Where do you need to hear this same call or promise?'],
gosp:['What does Jesus say and do? How do different people respond?','What does this show you about who Jesus is?','What is the main point the writer wants you to see in this passage?','What does Jesus ask of those who follow him, and what will you do?'],
epis:['Who is writing to whom, and what were they facing? Which words like “therefore” stand out?','What does this say about God and the gospel of Christ?','What is the author’s main point: what does he want them to believe and to do?','What sin, fear or habit does this speak to in you, and what is your next step?'],
apoc:['Which symbols and scenes stand out? Note what the text itself explains.','What does this show about Christ’s victory and God’s reign?','What comfort or call does this vision give to believers who suffer?','What do you need to hold on to, or live differently, in light of this?']
};
const stObj=()=>typeof S!=='undefined'&&S&&S.st?S.st:null;
const nid=(b,c)=>'oia-'+b+'-'+c;
const DRAFT={},TMR={};let OIAOPEN=null;
const toText=h=>{const d=new DOMParser().parseFromString('<body>'+String(h||'').replace(/<br\s*\/?>/gi,'\n').replace(/<\/(p|div|li|h\d)>/gi,'\n')+'</body>','text/html');return d.body.textContent.replace(/\n{3,}/g,'\n\n').trim()};
const toHtml=t=>String(t||'').split(/\n+/).map(l=>l.trim()).filter(Boolean).map(l=>'<p>'+esc(l)+'</p>').join('');
const noteOf=(b,c)=>{const st=stObj();return st&&Array.isArray(st.my)?st.my.find(x=>x&&x.id===nid(b,c)):null};
const answers=(b,c)=>{const k=b+'-'+c;if(DRAFT[k])return DRAFT[k];const a=['','','',''],n=noteOf(b,c);if(n&&Array.isArray(n.secs))n.secs.forEach(x=>{const i=LAB.indexOf(x.t);if(i>=0)a[i]=toText(x.h)});return a};
function persist(b,c){const k=b+'-'+c,d=DRAFT[k],st=stObj();if(!d||!st)return;clearTimeout(TMR[k]);delete DRAFT[k];
 if(!Array.isArray(st.my))st.my=[];const id=nid(b,c),old=noteOf(b,c),foreign=old&&Array.isArray(old.secs)?old.secs.filter(x=>LAB.indexOf(x.t)<0):[],own=[];
 d.forEach((t,i)=>{const h=toHtml(t);if(h)own.push({t:LAB[i],h,hd:1})});const secs=own.concat(foreign);
 if(!secs.length){if(old)st.my=st.my.filter(x=>x!==old)}
 else{const n=Object.assign({},old||{},{id,title:'Reflection · '+BIB[b][0]+' '+c,sum:'Observe · Interpret · Apply',ico:'🧭',secs,ts:Date.now()});const i=old?st.my.indexOf(old):-1;if(i>=0)st.my[i]=n;else st.my.push(n)}
 try{save()}catch(e){}}
const flushAll=()=>Object.keys(DRAFT).forEach(k=>{const m=/^(\d+)-(\d+)$/.exec(k);if(m)persist(+m[1],+m[2])});
const oia=(bk,ch)=>{const P=PR[gen(bk)],a=answers(bk,ch),n=a.filter(x=>x.trim()).length,st=stObj(),vn=(st&&st.vn)||{},pre=bk+':'+ch+':',nq=Object.keys(vn).filter(x=>x.indexOf(pre)===0&&vn[x]&&vn[x].q===1).length,open=OIAOPEN===true;
 return `<details class="oia" data-oia-d data-b="${bk}" data-c="${ch}" ${open?'open':''}><summary>Reflect on this chapter · <span class="oiabadge" data-oia-badge>${n?n+' of 4 answered':'Observe, Interpret, Apply'}</span></summary><div class="oiabody">
<p class="rgm">Your answers save by themselves to Study notes as “Reflection · ${esc(BIB[bk][0])} ${ch}”.</p>
${P.map((q,i)=>`<section class="oi oi${i}"><label for="oia-${i}"><span class="oit">${STEP[i]}</span>${esc(q)}</label><textarea id="oia-${i}" data-oia="${i}" rows="3" maxlength="4000" placeholder="Write in your own words…">${esc(a[i])}</textarea></section>`).join('')}
<div class="rgx">${noteOf(bk,ch)?'<button class="g s" data-oia-open="1">📝 Open my reflection note</button>':''}<button class="g s" data-sx="sub:q">❓ My questions${nq?' ('+nq+' open here)':''}</button></div>
<p class="rgm">Something unclear? Pick the ✎ note tool, tap the verse and tick “I don’t understand this”.</p></div></details>`};
document.addEventListener('input',e=>{const t=e.target;if(!t||!t.matches||!t.matches('textarea[data-oia]'))return;const box=t.closest('[data-oia-d]');if(!box)return;const b=+box.dataset.b,c=+box.dataset.c,k=b+'-'+c,arr=DRAFT[k]||(DRAFT[k]=answers(b,c).slice());arr[+t.dataset.oia]=t.value;
 const bd=box.querySelector('[data-oia-badge]');if(bd){const n=arr.filter(x=>x.trim()).length;bd.textContent=n?n+' of 4 answered':'Observe, Interpret, Apply'}
 clearTimeout(TMR[k]);TMR[k]=setTimeout(()=>persist(b,c),700)});
document.addEventListener('focusout',e=>{const box=e.target&&e.target.closest&&e.target.closest('[data-oia-d]');if(box)persist(+box.dataset.b,+box.dataset.c)});
addEventListener('pagehide',flushAll);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flushAll()});
document.addEventListener('click',e=>{const bt=e.target.closest&&e.target.closest('[data-oia-open]');if(!bt)return;const box=bt.closest('[data-oia-d]'),X=window.STUDYX;if(!box||!X)return;const b=+box.dataset.b,c=+box.dataset.c;persist(b,c);const U=X.U;U.sub='notes';U.nid=nid(b,c);U.edit=null;U.from=0;render();scrollTo({top:0})});
document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.hasAttribute&&t.hasAttribute('data-oia-d'))OIAOPEN=t.open},true);
let OPEN=null;
const css=()=>{if(document.getElementById('rgcss'))return;const s=document.createElement('style');s.id='rgcss';s.textContent=`
.rguide{margin:12px 0;border-radius:14px;background:#EEF4EA;border:1px solid #0000000d}.rguide summary{cursor:pointer;padding:11px 14px;font:600 13px var(--sans,inherit);letter-spacing:.04em;color:#26402b;list-style:none}.rguide summary::-webkit-details-marker{display:none}.rguide summary:before{content:"▸ "}.rguide[open] summary:before{content:"▾ "}
.rguide .rgb{padding:0 14px 14px;display:grid;gap:10px}.rguide section{border-radius:12px;padding:10px 12px;background:var(--pc,#fff);border:1px solid #0000000d;font-size:13.5px;line-height:1.5;color:#2b2e44}
.rguide h4{display:inline-block;margin:0 0 6px;padding:3px 10px;border-radius:6px;background:var(--pr,#e5e5e5);font:600 10.5px var(--sans,inherit);letter-spacing:.12em;text-transform:uppercase;color:#3a3a4f}
.rguide ul,.rguide ol{margin:0;padding-left:18px}.rguide li{margin:3px 0}.rguide p{margin:0 0 4px}.rguide .rg1{--pc:#FCEBE7;--pr:#F6CFC6}.rguide .rg2{--pc:#E4EEF8;--pr:#BFD6EE}.rguide .rg3{--pc:#FBF1D7;--pr:#EFD9A2}.rguide .rg4{--pc:#EEE8F7;--pr:#D5C9EB}
.rguide .rgx{display:flex;flex-wrap:wrap;gap:6px}.rguide .rgx button{width:auto;border-radius:999px;background:#fff}.rguide .rgm{font-size:12px;color:#6b6f86}
.oia{margin:12px 0;border-radius:14px;background:#F6F0E2;border:1px solid #0000000d}.oia summary{cursor:pointer;padding:12px 14px;font:600 13px/1.4 Inter,system-ui,sans-serif;letter-spacing:.04em;color:#4a3a14;list-style:none}.oia summary::-webkit-details-marker{display:none}.oia summary:before{content:"▸ "}.oia[open] summary:before{content:"▾ "}
.oia .oiabadge{font-weight:500;color:#7a6a3a;letter-spacing:0;display:inline-block}.oia .oiabody{padding:0 14px 14px;display:grid;gap:10px}.oia .rgm{font-size:12px;color:#6b6f86;margin:0}
.oia .oi{border-radius:12px;padding:10px 12px;background:#fff;border:1px solid #0000000d}.oia label{display:block;font-size:13.5px;line-height:1.5;color:#2b2e44;margin-bottom:6px}
.oia .oit{display:inline-block;margin-right:8px;padding:2px 9px;border-radius:6px;font:600 10.5px/1.6 Inter,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#3a3a4f;background:#E5E5E5}
.oia .oi0 .oit{background:#BFD6EE}.oia .oi1 .oit,.oia .oi2 .oit{background:#D5C9EB}.oia .oi3 .oit{background:#F6CFC6}
.oia textarea{width:100%;box-sizing:border-box;min-height:72px;padding:10px;border-radius:10px;border:1px solid #0000001f;background:#fff;color:inherit;font:inherit;font-size:14px;line-height:1.5;resize:vertical}.oia textarea:focus{outline:2px solid var(--gold,#c9a24a);outline-offset:1px}
.oia .rgx{display:flex;flex-wrap:wrap;gap:6px}.oia .rgx button{width:auto;border-radius:999px;background:#fff}`;document.head.appendChild(s)};
const html=(bk,ch)=>{if(typeof BIB==='undefined'||!BIB[bk])return '';css();
 const nm=BIB[bk][0],tot=BIB[bk][1],g=G[gen(bk)],bi=(window.BOOKINFO||[])[bk],ci=((window.CHAPINFO||{})[bk]||[])[ch-1],
 d=window.BKG&&(window.BKG.BK[bk]||(window.BKG.mk&&window.BKG.mk(bk))),ref=(r)=>{const m=/^(.+?) (\d+)(?::(\d+))?/.exec(r);return m&&m[1]===nm?+m[2]:0};
 const ppl=ci&&ci[1]?[...new Set(ci[1].map(x=>String(x[0]).replace(/\s*\([^)]*\)/g,'')))].slice(0,4):[];
 const kv=d&&d.vs?d.vs.filter(v=>ref(v[0])===ch):[];
 const pos=ch===1?`This is the first chapter of ${nm}. Open “About ${nm}” above first to see who wrote it and why.`:ch===tot?`This is the last chapter of ${nm}. As you read, look back: how does it connect to chapter 1?`:`Chapter ${ch} of ${tot} in ${nm}.`;
 const th=bi&&bi[4]?` The book’s main theme: ${bi[4]}.`:'';
 const L=a=>'<ul>'+a.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>';
 const here=(ppl.length?`<p>People in this chapter: <b>${esc(ppl.join(', '))}</b>.</p>`:'')+(kv.length?`<p>Key verse here: <b>${kv.map(v=>esc(v[0])).join('; ')}</b> (${esc(kv[0][1])}).</p>`:'');
 const open=OPEN===null?false:OPEN,cl=((window.CHAPLENS||{})[bk]||[])[ch-1]; /* when this chapter has its own questions (cl-NN.js), they are shown in the chapter card at the top, so the genre questions are skipped here */
 return `<details class="rguide" data-rg ${open?'open':''}><summary>How to read this chapter · ${esc(g.n)}</summary><div class="rgb">
<section class="rg1"><h4>1 · Before you read</h4><ol><li>Pray: “Lord, open my eyes to see you in this chapter.”</li><li>${esc(pos+th)}</li><li>${esc(g.tip)}</li></ol></section>
<section class="rg2"><h4>2 · While you read</h4>${L(g.look)}${here}<p class="rgm">Tip: read it twice, once for the big picture and once slowly. You can tap “Listen” or “Compare” above.</p></section>
${cl?'':`<section class="rg3"><h4>3 · Pause and ask</h4><ol>${g.q.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></section>`}
<section class="rg4"><h4>${cl?3:4} · After you read</h4><ul><li>Pick one verse that stood out.</li><li>Write one truth about God and one step for today.</li><li>Pray it back to God in your own words.</li></ul><div class="rgx" style="margin-top:8px"><button class="g s" data-sx="note">＋ Write a reflection</button><button class="g s" data-sx="mark">✓ Mark chapter read</button>${bi?`<button class="g s" data-ov="${bk}">📊 Book overview</button>`:''}</div></section></div></details>`+oia(bk,ch)};
document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.hasAttribute&&t.hasAttribute('data-rg'))OPEN=t.open},true);
window.RGUIDE={html,genre:gen};
})();