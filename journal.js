/* Chapter journal: a short handwritten-style note under "Explain this passage" for every chapter.
   Built from the chapter summary, people and "why it matters" (CHAPINFO / CHAPWHY) plus one hand-written hint per book (and
   optional per-chapter hints in CH below). Shows nothing until that book's chapter data has loaded. */
(function(){
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const BK=[
'Genesis is about beginnings. Watch how God’s promise to Abraham’s family survives every human failure.',
'One question drives the book: who is the true king, Pharaoh or the LORD? Notice how God comes to live among his people.',
'The rituals feel strange, but each answers one question: how can sinful people live near a holy God? Look for substitute and cleansing.',
'Read it as a journey of a people learning to trust. Notice each complaint and how God answers with both discipline and mercy.',
'Moses is preaching, not just listing laws. Listen for “remember” and “love the LORD”; the heart comes before the rules.',
'The land is a gift received by faith. Notice how often it says the LORD gave it.',
'Watch the cycle: sin, trouble, a cry for help, rescue, rest. Each round sinks lower, which shows Israel needs a true king.',
'A quiet story inside a violent age. Look for God’s kindness in ordinary acts, and for the redeemer.',
'The book asks what kind of king Israel needs. Compare Saul’s heart with David’s.',
'David shows great faith and great failure. Notice how God’s promise of a lasting house stands through both.',
'Kings are measured by loyalty to the LORD, not by the size of their kingdom. Watch Solomon’s wisdom drift into compromise.',
'A slow decline. Follow the prophets’ warnings and see how patient God is before the exile.',
'Written for returned exiles. The lists remind them they still belong to God’s promise and David’s line.',
'The writer focuses on the temple and worship. Notice that revival always follows seeking the LORD.',
'Rebuilding comes in stages. Notice how God moves kings and how his word shapes the people.',
'Leadership through prayer and action. Each section of the wall shows ordinary people doing their share.',
'God’s name never appears in this book, yet he is working behind every “coincidence”. Look for the quiet turns of providence.',
'Do not take the friends’ speeches as God’s answers. The real question is whether Job will trust God without being given reasons.',
'Each psalm is a prayer. Ask what the writer feels, and how he moves from complaint to trust or praise.',
'These are wise sayings, not guarantees. Look for wisdom against folly, with “the fear of the LORD” at the root.',
'The Teacher tests life “under the sun”. The repeated word “vanity” points to fearing God as the answer.',
'A love poem that celebrates marriage. Read slowly and enjoy the pictures; Christians also see God’s love for his people in it.',
'Judgment and comfort sit side by side. Watch for the coming Servant and King who points to Jesus.',
'Jeremiah warns and weeps. Notice the cost of speaking God’s word, and the promise of a new covenant.',
'Grief put into words. See how it still turns toward hope in God’s faithful love.',
'The visions and signs are pictures to be seen. The glory of the LORD leaves, then returns.',
'Stories of faithfulness in exile, then visions of kingdoms. God rules over every one of them.',
'Hosea’s marriage is a living picture of God’s faithful love for an unfaithful people.',
'A locust plague becomes a picture of the coming day of the LORD and a call to return.',
'A shepherd confronts comfortable religion. God wants justice and mercy, not only ritual.',
'Short and sharp: pride and cruelty to family bring judgment, and the kingdom belongs to the LORD.',
'The story is about Jonah’s heart as much as the fish. Notice God’s mercy to Israel’s enemies.',
'It alternates between judgment and hope. Look for the ruler from Bethlehem, and for what the LORD asks of us.',
'God’s justice on a cruel empire is comfort for the oppressed.',
'A prophet asks hard questions and learns to live by faith.',
'The day of the LORD is fearful and hopeful at once: he rejoices over his people.',
'A short, practical call: put God’s house first and he will be with you.',
'Night visions and promises of a coming King. Look for the humble king on a donkey.',
'The people keep asking “How have we…?” and God answers with love and a call to faithful hearts.',
'Written to show Jesus as the promised King. Watch for “that it might be fulfilled” and the five great teaching blocks.',
'Fast and full of action. Watch what Jesus does and how people keep missing who he is until the cross.',
'Luke stresses Jesus’ care for the poor, outsiders and the lost. Look for joy and prayer.',
'John gives signs so that we may believe. Notice the “I am” sayings and the contrast of light and dark.',
'The gospel spreads by the Spirit from Jerusalem to Rome. Track who is sent where.',
'Follow the argument: all need grace, grace comes through Christ, then comes the life that follows. “Therefore” marks the turns.',
'Paul answers real problems in a real church. Find the question each section is answering.',
'Paul’s most personal letter. See strength shown through weakness.',
'Paul defends the gospel of grace. Ask what false addition he is fighting.',
'First what Christ has done (chapters 1–3), then how to live (4–6). Look for “in Christ”.',
'Joy written from prison. See humility modelled in Christ.',
'Christ is supreme over everything. Notice which false teaching Paul is answering.',
'Encouragement for new believers. Hope in Christ’s return is meant to comfort them.',
'It clears up confusion about the Lord’s return. Keep working and stay steady.',
'Advice to a young leader on sound teaching and order in the church.',
'Paul’s last letter. Hold on to the gospel and finish well.',
'Good teaching shows up in good works. Read for how grace trains us to live.',
'A personal appeal that shows the gospel changing how we treat one another.',
'Jesus is better than every shadow. The warnings are there to hold readers steady.',
'Real faith shows in actions. It reads like proverbs, so watch the short practical commands.',
'Written to believers who suffer. Hope and holy living are the answer.',
'A warning against false teachers, and a call to grow in the knowledge of Christ.',
'Three tests keep returning: truth, obedience and love. Read it as a letter of assurance.',
'Love and truth belong together. Be careful whom you support.',
'A word about hospitality and truth. Compare Gaius with Diotrephes.',
'A short, urgent call to hold on to the faith.',
'The symbols are pictures, not a code. Keep the central scene in view: the Lamb who wins.'];
// optional hand-written hints for single chapters: CH[book][chapter]
const CH={16:{1:'Notice how the king’s power looks huge here, and how a queen’s “no” changes everything. The question to carry into chapter 2 is who will take her place, and why that matters for God’s people.'}};
const css=()=>{if(document.getElementById('jrncss'))return;const s=document.createElement('style');s.id='jrncss';s.textContent=`
.jrn{margin:0 0 14px;background:#fff;border:1px solid #d6dcf0;border-left:4px solid #5B6FB8;border-radius:14px;padding:0;font:400 14.5px/1.55 Inter,system-ui,sans-serif;color:#2B2A33}
.jrn>summary{cursor:pointer;list-style:none;padding:12px 16px;font-weight:600;font-size:15px;color:#2B3A6B}.jrn>summary::-webkit-details-marker{display:none}.jrn>summary:after{content:'\\25BE';float:right;opacity:.6}.jrn[open]>summary:after{content:'\\25B4'}
.jrn .jrb{padding:0 16px 14px}.jrn p{margin:0 0 8px}.jrn b{color:#2B3A6B}
.jrn .jrh{padding:8px 10px;border-radius:8px;background:#EEF2FB}
.jrn textarea{width:100%;box-sizing:border-box;min-height:90px;padding:10px;border:1px solid #c9d1ea;border-radius:10px;font:inherit;background:#fff;color:inherit;resize:vertical}
.jrn .jrs{font-size:12px;opacity:.6;margin:4px 0 0}
@media(prefers-color-scheme:dark){.jrn{background:#1d2030;border-color:#343a5a;color:#e6e8f2}.jrn>summary,.jrn b{color:#b8c4ff}.jrn .jrh{background:#262a40}.jrn textarea{background:#15182a;border-color:#343a5a}}`;document.head.appendChild(s);
if(!window.__jrnSave){window.__jrnSave=1;document.addEventListener('input',e=>{const t=e.target;if(t&&t.classList&&t.classList.contains('jrt')){try{localStorage.setItem('jrn:'+t.dataset.k,t.value)}catch(x){}}});document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.classList&&t.classList.contains('jrn')){try{localStorage.setItem('jrn:open',t.open?'1':'0')}catch(x){}}},true)}};
const cut=(t,m)=>{t=String(t||'').replace(/\s+/g,' ').trim();const s=t.match(/[^.!?]+[.!?]+/g)||[t];let o='';for(const x of s){if(o&&(o+x).length>m)break;o+=x}return o.trim()};
const nameOf=n=>String(n).replace(/\s*\([^)]*\)/g,'').trim();
function html(bk,ch){
 const c=((window.CHAPINFO||{})[bk]||[])[ch-1];if(!c||typeof BIB==='undefined'||!BIB[bk])return '';css();
 const nm=BIB[bk][0],why=(c[2]&&typeof c[2]==='string')?c[2]:(((window.CHAPWHY||{})[bk]||{})[ch]||''),ppl=(c[1]||[]).slice(0,2);
 const own=(CH[bk]||{})[ch],tip=own||BK[bk]||'';
 let sv='',op='';try{sv=localStorage.getItem('jrn:'+bk+'.'+ch)||'';op=localStorage.getItem('jrn:open')==='1'?' open':''}catch(x){}
 return `<details class="jrn"${op} aria-label="Journal note"><summary>\u270E My journal \u00B7 ${esc(nm)} ${ch}</summary><div class="jrb">`
+`<p><b>In ${esc(nm)} ${ch}, read:</b> ${esc(cut(c[0],230))}</p>`
+`${ppl.length?`<p><b>Watch:</b> ${ppl.map(x=>`${esc(nameOf(x[0]))} \u2014 ${esc(cut(x[1],110))}`).join(' \u00B7 ')}</p>`:''}`
+`${why?`<p><b>Why it matters:</b> ${esc(cut(why,200))}</p>`:''}`
+`${tip?`<p class="jrh"><b>Hint:</b> ${esc(tip)}</p>`:''}`
+`<textarea class="jrt" data-k="${bk}.${ch}" placeholder="Write what you noticed and what you will do about it">${esc(sv)}</textarea><p class="jrs">Saved on this device as you type.</p></div></details>`}
window.JRN={html};
})();