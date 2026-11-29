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
let OPEN=null;
const css=()=>{if(document.getElementById('rgcss'))return;const s=document.createElement('style');s.id='rgcss';s.textContent=`
.rguide{margin:12px 0;border-radius:14px;background:#EEF4EA;border:1px solid #0000000d}.rguide summary{cursor:pointer;padding:11px 14px;font:600 13px var(--sans,inherit);letter-spacing:.04em;color:#26402b;list-style:none}.rguide summary::-webkit-details-marker{display:none}.rguide summary:before{content:"▸ "}.rguide[open] summary:before{content:"▾ "}
.rguide .rgb{padding:0 14px 14px;display:grid;gap:10px}.rguide section{border-radius:12px;padding:10px 12px;background:var(--pc,#fff);border:1px solid #0000000d;font-size:13.5px;line-height:1.5;color:#2b2e44}
.rguide h4{display:inline-block;margin:0 0 6px;padding:3px 10px;border-radius:6px;background:var(--pr,#e5e5e5);font:600 10.5px var(--sans,inherit);letter-spacing:.12em;text-transform:uppercase;color:#3a3a4f}
.rguide ul,.rguide ol{margin:0;padding-left:18px}.rguide li{margin:3px 0}.rguide p{margin:0 0 4px}.rguide .rg1{--pc:#FCEBE7;--pr:#F6CFC6}.rguide .rg2{--pc:#E4EEF8;--pr:#BFD6EE}.rguide .rg3{--pc:#FBF1D7;--pr:#EFD9A2}.rguide .rg4{--pc:#EEE8F7;--pr:#D5C9EB}
.rguide .rgx{display:flex;flex-wrap:wrap;gap:6px}.rguide .rgx button{width:auto;border-radius:999px;background:#fff}.rguide .rgm{font-size:12px;color:#6b6f86}`;document.head.appendChild(s)};
const html=(bk,ch)=>{if(typeof BIB==='undefined'||!BIB[bk])return '';css();
 const nm=BIB[bk][0],tot=BIB[bk][1],g=G[gen(bk)],bi=(window.BOOKINFO||[])[bk],ci=((window.CHAPINFO||{})[bk]||[])[ch-1],
 d=window.BKG&&(window.BKG.BK[bk]||(window.BKG.mk&&window.BKG.mk(bk))),ref=(r)=>{const m=/^(.+?) (\d+)(?::(\d+))?/.exec(r);return m&&m[1]===nm?+m[2]:0};
 const ppl=ci&&ci[1]?[...new Set(ci[1].map(x=>String(x[0]).replace(/\s*\([^)]*\)/g,'')))].slice(0,4):[];
 const kv=d&&d.vs?d.vs.filter(v=>ref(v[0])===ch):[];
 const pos=ch===1?`This is the first chapter of ${nm}. Open “About ${nm}” above first to see who wrote it and why.`:ch===tot?`This is the last chapter of ${nm}. As you read, look back: how does it connect to chapter 1?`:`Chapter ${ch} of ${tot} in ${nm}.`;
 const th=bi&&bi[4]?` The book’s main theme: ${bi[4]}.`:'';
 const L=a=>'<ul>'+a.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>';
 const here=(ppl.length?`<p>People in this chapter: <b>${esc(ppl.join(', '))}</b>.</p>`:'')+(kv.length?`<p>Key verse here: <b>${kv.map(v=>esc(v[0])).join('; ')}</b> (${esc(kv[0][1])}).</p>`:'');
 const open=OPEN===null?false:OPEN;
 return `<details class="rguide" data-rg ${open?'open':''}><summary>How to read this chapter · ${esc(g.n)}</summary><div class="rgb">
<section class="rg1"><h4>1 · Before you read</h4><ol><li>Pray: “Lord, open my eyes to see you in this chapter.”</li><li>${esc(pos+th)}</li><li>${esc(g.tip)}</li></ol></section>
<section class="rg2"><h4>2 · While you read</h4>${L(g.look)}${here}<p class="rgm">Tip: read it twice, once for the big picture and once slowly. You can tap “Listen” or “Compare” above.</p></section>
<section class="rg3"><h4>3 · Pause and ask</h4><ol>${g.q.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></section>
<section class="rg4"><h4>4 · After you read</h4><ul><li>Pick one verse that stood out.</li><li>Write one truth about God and one step for today.</li><li>Pray it back to God in your own words.</li></ul><div class="rgx" style="margin-top:8px"><button class="g s" data-sx="note">＋ Write a reflection</button><button class="g s" data-sx="mark">✓ Mark chapter read</button>${bi?`<button class="g s" data-ov="${bk}">📊 Book overview</button>`:''}</div></section></div></details>`};
document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.hasAttribute&&t.hasAttribute('data-rg'))OPEN=t.open},true);
window.RGUIDE={html};
})();
