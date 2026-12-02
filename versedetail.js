/* Verse detail: explains ANY verse in Deep Study (not only verses that have a recorded event).
   Builds from the verse's own text, the chapter summary and events, people and places (names.js), word meanings (words.js),
   and the connected verses (xref.json), each with a reason for the connection. Original wording. */
(function(){
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const gen=b=>b===65?'apoc':(b>=17&&b<=21)?'poem':(b>=22&&b<=38&&b!==31)?'prop':b>=39&&b<=42?'gosp':b>=44&&b<=64?'epis':b>=2&&b<=4?'law':'narr';
const GRP=b=>b<5?'the Law':b<17?'the history books':b<22?'the poetry and wisdom books':b<39?'the Prophets':b<43?'the Gospels':b===43?'Acts':b<65?'the Letters':'Revelation';
const STOP=new Set('the and that with have this from they them were unto shall which their there thou thee thy his her him she was for are not but all out upon into when then than also ye you your our who whom what will would should could may let one any hath doth saith said say yet its been had has did now these those over after before because therefore every other more thine mine unto himself themselves'.split(' '));
const COMMON=new Set('lord god israel people land children came pass thing things man men house day days king sons son father fathers earth hand make made makes given give gave take took come went know known words word speak spoke'.split(' '));
const stem=w=>w.replace(/(eth|est|ing|ed|es|s)$/,'');
const toks=t=>(t.toLowerCase().match(/[a-z]+/g)||[]);
const sig=t=>toks(t).filter(w=>w.length>3&&!STOP.has(w));
const shared=(a,b)=>{const sb=new Set(sig(b).map(stem)),out=[],seen=new Set();toks(a).forEach(w=>{const s=stem(w);if(w.length>3&&!STOP.has(w)&&sb.has(s)&&!seen.has(s)){seen.add(s);out.push(w)}});const good=out.filter(w=>!COMMON.has(w));return{good,all:out}};
const phrase=(a,b)=>{const x=toks(a),y=toks(b);let best=0,at=0;for(let i=0;i<x.length;i++)for(let j=0;j<y.length;j++){let k=0;while(i+k<x.length&&j+k<y.length&&x[i+k]===y[j+k])k++;if(k>best){best=k;at=i}}return best>=4?x.slice(at,at+Math.min(best,12)).join(' '):''};
const first=(t,n)=>{const w=String(t).split(/\s+/);return w.slice(0,n).join(' ')+(w.length>n?'…':'')};
// ---- what kind of verse this is ----
const KINDS=[
['genealogy',t=>/\bbegat\b|\bbegot\b|\bthe sons of\b.*\band\b/i.test(t),'A family record','This verse records family lines. Lists like this show that God’s promises were carried through real families and real people.','Whose line is this, and why does it matter to the larger story?'],
['prayer',(t,g,b)=>/(^|[\s,;])O (LORD|God|Lord)\b|^(LORD|Lord|God),|\b(hear my|save me|deliver me|have mercy upon me|help me)\b/i.test(t),'A prayer or cry to God','The speaker is talking to God, asking for help, mercy or guidance. Prayers in Scripture are honest and often move from need to trust.','What would I say to God about this today?'],
['praise',t=>/\bpraise\b|\bthanks\b|\bsing\b|\bsong\b|\brejoice\b|\bblessed be\b|\bhallelujah\b|\bholy, holy\b|\bworthy\b/i.test(t),'Praise and thanks','The writer is honouring God for who he is or for what he has done.','What is this verse telling me to thank or praise God for?'],
['confession',t=>/\bconfess|\bsinned\b|\biniquit|\btransgression|\brepent|\bforgive/i.test(t),'Confession and forgiveness','This verse speaks about sin and being right with God: owning wrong, turning back, or receiving forgiveness.','What does this show about how God deals with sin and those who return?'],
['command',t=>/\bthou shalt( not)?\b|\bye shall not\b|\b(do|be|fear|let|lay) not\b|\bremember\b|\bhearken\b|\bbeware\b|\btake heed\b|\bkeep (my|his|the)\b/i.test(t),'A command or instruction','Someone is being told what to do, or what not to do. Ask who gives the instruction and what reason lies behind it.','Does this apply to me directly, and what is the principle behind it?'],
['promise',t=>/\bI will (bless|give|be|make|set|put|raise|bring|dwell|save|deliver|heal|multiply|establish|build|plant|keep)\b|\bshall (never|not) (perish|die|hunger|thirst)\b|\bwill be with\b|\bmy covenant\b|\bshall inherit\b/i.test(t),'A promise','God (or the speaker) is promising something. Promises show what God commits to, and what he asks of those who trust him.','What is being promised, and what does it ask of me?'],
['warning',t=>/\bwoe\b|\bwrath\b|\bjudg(e|ment)\b|\bperish\b|\bcurse[ds]?\b|\bdestroy|\bsmite|\bpunish|\bconsume\b|\bdesolat/i.test(t),'A warning or judgment','This verse speaks of consequences. In Scripture, warnings are meant to turn people back before it is too late.','What is the warning, and what is the way back?'],
['blessing',t=>/\bblessed\b|\bblessing\b|\bpeace be\b|\bgrace (be|to)\b|\bpeace to you\b/i.test(t),'A blessing','This verse speaks good over people: favour, peace or the nearness of God.','What good does God want for his people here?'],
['question',t=>/\?\s*$/.test(t),'A question','A question in Scripture often makes the listener think, or exposes what is really in the heart.','How would I answer this question honestly?'],
['speech',t=>/\b(said|saith|spake|answered|cried|commanded|spoke)\b/i.test(t),'A spoken word','A conversation or message is recorded here. Notice who is speaking, who is listening, and how they respond.','What do the words show about the speaker, and about the listener?']
,
['death',(t,g)=>(g==='narr'||g==='gosp')&&/\bdied\b|\bburied\b|\bslew\b|\bslain\b|\bkilled\b|\bgave up the ghost\b/i.test(t),'A death or burial','The story pauses on a death or burial. Scripture often marks the end of a life to show what that life stood for, or to turn the story to what comes next.','What did this life leave behind, and what does the story do next?'],
['battle',(t,g)=>(g==='narr')&&/\bbattle\b|\bwar\b|\bfought\b|\bsmote\b|\bhost\b|\bdelivered (him|them) into\b|\bpursue/i.test(t),'Conflict or battle','Fighting or a clash is described. In Israel’s story, victory or defeat is tied to whether the people trusted and obeyed the LORD.','Who is trusting God here, and who is trusting something else?'],
['birth',(t,g)=>(g==='narr'||g==='gosp')&&/\bconceived\b|\bbare (a |him |her )?(son|daughter)\b|\bwas born\b|\bbirth\b/i.test(t),'A birth','A birth is recorded. In the Bible, births often carry God’s promise forward, and names often say something about God or the child’s role.','What promise is being carried forward through this child?'],
['marriage',(t,g)=>(g==='narr')&&/\btook (a |him |unto him )?wife\b|\bmarried\b|\bgave her (to|unto)\b/i.test(t),'A marriage','A marriage is recorded. Marriages in the story shape family lines, alliances and sometimes faithfulness to God.','How does this family choice help or hurt the people’s faithfulness to God?'],
['travel',(t,g)=>(g==='narr'||g==='gosp')&&/\b(went|journeyed|departed|fled|returned|arose and went|came (to|into|unto))\b/i.test(t),'A journey or move','Someone is travelling or moving from one place to another. Look for where they leave, where they arrive and why, as journeys in Scripture often mark turning points.','Why are they going, and what will be different when they arrive?'],
['build',(t,g)=>(g==='narr')&&/\bbuilt\b|\bset up\b|\brebuilt\b|\bfinished\b.*\b(wall|house|temple)\b/i.test(t),'Building or setting up','Something is built or set up, often an altar, a house of worship or a city. Altars and temples mark where people met with God.','What is being established here, and who is it for?'],
['healing',(t,g)=>g==='gosp'&&/\bhealed\b|\bwhole\b|\breceived (his |her )?sight\b|\bdemons?\b|\bdevils?\b|\bleprosy\b|\bleper\b|\braised\b/i.test(t),'A healing or miracle','Jesus’ miracles are signs that show who he is and the kingdom he brings. Notice who is helped, what they ask and how they respond.','What does this sign show me about who Jesus is?'],
['verily',(t,g)=>g==='gosp'&&/\bverily\b/i.test(t),'A solemn teaching of Jesus','“Verily” (truly) marks something Jesus wants his hearers to take very seriously.','What is Jesus insisting on, and why?']
];
const DEF={narr:['Part of the story','This verse moves the story forward. Notice who acts, where it happens and what changes.','What does this reveal about God or about the people?'],law:['An instruction for God’s people','This verse is part of the instructions that shaped Israel’s worship and life. Look for the reason, and for what it shows about God’s character.','What does this teach about who God is?'],poem:['A line of poetry or wisdom','Poetry uses pictures and feelings. Read for the mood, and for what the writer is saying about God and life.','What feeling or picture stands out, and why?'],prop:['A message from God to his people','Prophets spoke for God to real people at a real time. Find who is addressed and what is said to them.','What is God asking his people to see or change here?'],gosp:['A moment in the life of Jesus','Watch what Jesus says or does here, and how people respond to him.','What does this show me about Jesus?'],epis:['Teaching in a letter','This is part of a letter to real believers. Ask what situation it answers and how the argument builds.','What does this tell me to believe, and what to do?'],apoc:['Part of a vision','This is part of a vision full of symbols. Hold to the central picture: God on the throne and the victory of the Lamb.','What does this show me about Christ’s victory and care?']};
const DEFB={17:['A line from the story of Job','Job and his friends argue about why the righteous suffer. Notice who is speaking, and whether what they say is wise or wrong.','Is this speaker right, wrong, or only partly right?'],18:['A line from a psalm','The Psalms are songs and prayers. Notice the mood of the writer and what he says about God.','What does the writer feel, and what does he do with that feeling?'],19:['A wise saying','A proverb sums up much experience in one line. Ask which choice it sets before you, and what follows from each way.','Where does this wisdom touch my life this week?'],20:['A reflection of the Teacher','Ecclesiastes looks honestly at life “under the sun”. Notice what the Teacher observes, and where he points us back to God.','What is he observing, and what does it teach me about what lasts?'],21:['Love poetry','The Song celebrates love between husband and wife, a picture of faithful love. Notice the images and who is speaking.','What does this picture teach me about faithful love?']};
const kind=(t,g,b)=>{for(const k of KINDS)if(k[1](t,g,b)){return k}return [g,null].concat(DEFB[b]||DEF[g]||DEF.narr)};
const CON={and:'continues the thought or story of the verse before',but:'turns against what the previous verse said (a contrast)',for:'gives the reason for what was just said',therefore:'draws a conclusion from what came before',wherefore:'draws a conclusion from what came before',so:'shows the result of what came before',then:'is the next step in the sequence',now:'starts a new scene or adds background',moreover:'adds another point to the same argument',also:'adds to what was just said',likewise:'adds a similar case',behold:'draws attention to something important',nevertheless:'says: even so, despite what was just said',yet:'says: even so, despite what was just said',if:'sets a condition',when:'sets the time or the situation',while:'happens at the same time as something else',because:'gives the reason',whosoever:'opens a promise or rule for anyone who qualifies',blessed:'opens a blessing',thus:'sums up how things turned out',after:'moves forward in time',unto:'speaks to the person named'};
const SPK=/\b(?:the )?((?:angel of the )?(?:LORD|Lord|God|[A-Z][a-z]+))\s+(?:also )?(said|saith|spake|spoke|answered|commanded|cried|prayed)\b(?:,? saying)?(?: unto| to)? ?(?:the )?([A-Z][a-z]+)?/;
let EN=null;
const wordMap=()=>{if(EN)return EN;EN=new Map();try{((window.DW&&window.DW.EN)||[]).forEach(r=>(r[0]||[]).forEach(f=>EN.set(String(f).toLowerCase(),r[1])))}catch(e){}return EN};
const hard=t=>{const m=wordMap(),seen=new Set(),out=[];toks(t).forEach(w=>{if(seen.has(w))return;seen.add(w);const x=m.get(w);if(x&&w.length>3)out.push([w,x])});
 if(out.length<5&&window.DW&&DW.meaning)toks(t).forEach(w=>{if(out.length>=5||w.length<8||seen.has('~'+w))return;seen.add('~'+w);try{const x=DW.meaning(w);if(typeof x==='string'&&x&&x.length<140&&!out.some(o=>o[0]===w))out.push([w,x])}catch(e){}});
 return out.slice(0,6)};
const LEX=[
[/\bcondemn/i,'Condemnation','a verdict of guilty and its penalty. The gospel says those who trust Christ are freed from it (Romans 8:1).'],
[/\bjustif/i,'Justified','declared right with God, like a court clearing someone. Paul says this comes by faith, not by keeping the law (Romans 3:28).'],
[/\bgrace\b/i,'Grace','God’s undeserved favour: a gift, not a wage.'],
[/\bfaith\b|\bbelieve/i,'Faith','trusting God and what he has said, and acting on it.'],
[/\bcovenant\b/i,'Covenant','a binding agreement with promises. God made covenants with Noah, Abraham, Israel at Sinai, David, and a new one in Christ.'],
[/\bredeem|\bredemption\b|\bransom/i,'Redeem','to buy back or set free by paying a price, as in the rescue from Egypt and in Christ’s death.'],
[/\breconcil/i,'Reconcile','to bring enemies back into friendship, here God and people.'],
[/\batonement\b|\bpropitiat|\bmercy seat\b/i,'Atonement','covering or removing sin so that people can be at peace with God.'],
[/\bgospel\b|\bglad tidings\b|\bgood tidings\b/i,'Gospel','the good news that Jesus died and rose to save sinners and bring in God’s kingdom.'],
[/\bkingdom of (God|heaven)\b/i,'The kingdom of God','God’s rule and reign, already begun in Jesus and still to be completed.'],
[/\bholy ghost\b|\bspirit of (God|the LORD|Christ|truth)\b|\bholy spirit\b/i,'The Spirit','God’s own presence and power, who gives life, guides and strengthens his people.'],
[/\bglory\b/i,'Glory','the weighty beauty and greatness of God made visible.'],
[/\bmercy\b|\blovingkindness\b|\bsteadfast love\b/i,'Mercy','God’s faithful love shown to people who do not deserve it.'],
[/\brepent/i,'Repent','to turn around: change your mind and your way of life and come back to God.'],
[/\bsalvation\b|\bsaved\b|\bsaviour\b/i,'Salvation','rescue: from enemies and danger, and finally from sin and death.'],
[/\bsacrifice|\bburnt offering|\baltar\b/i,'Sacrifice','a costly gift to God that pictured surrender and the covering of sin, fulfilled in Christ (Hebrews 10).'],
[/\bpriest/i,'Priest','one who stands between the people and God. Jesus is the great High Priest (Hebrews 4:14).'],
[/\bsabbath\b/i,'Sabbath','the day of rest that remembers creation and rescue.'],
[/\bpassover\b/i,'Passover','the feast remembering how God rescued Israel from Egypt through the blood of the lamb.'],
[/\blamb\b/i,'Lamb','a picture of innocent sacrifice. Jesus is “the Lamb of God” (John 1:29).'],
[/\bwrath\b/i,'Wrath','God’s settled opposition to evil and injustice, not a loss of temper.'],
[/\bfear (of )?the LORD\b|\bfear God\b/i,'The fear of the LORD','reverent respect and trust that is the root of wisdom.'],
[/\bwisdom\b/i,'Wisdom','skill for living well, rooted in knowing God.'],
[/\bshepherd\b/i,'Shepherd','a picture of one who guides, feeds and protects. It is used of God, of kings, and of Jesus (John 10).'],
[/\blight\b/i,'Light','often stands for God’s truth, presence and life, as opposed to darkness.'],
[/\bdarkness\b/i,'Darkness','ignorance, evil or judgment, as opposed to God’s light.'],
[/\bresurrection\b|\braised (him|up Jesus) from the dead\b|\brose again\b/i,'Resurrection','being raised to bodily life. Christ’s resurrection is the heart of the gospel (1 Corinthians 15).'],
[/\b(everlasting|eternal) life\b/i,'Eternal life','the life of the age to come, begun now through knowing God (John 17:3).'],
[/\bborn (again|of)\b/i,'Born again','new spiritual life given by God’s Spirit (John 3).'],
[/\babide\b|\babideth\b/i,'Abide','to stay close to Christ and keep depending on him.'],
[/\bthe cross\b|\bcrucif/i,'The cross','where Jesus was executed and bore sin. It is the centre of the Christian faith.'],
[/\bsin(s|ned|neth)?\b|\btransgression|\biniquit/i,'Sin','missing God’s mark: wrongdoing, and the rebellion behind it.'],
[/\bpeace\b/i,'Peace','wholeness and right relationships, first with God.'],
[/\bhope\b/i,'Hope','confident expectation of what God has promised.'],
[/\blove\b|\bcharity\b/i,'Love','in the Bible, committed, self-giving care for another. God’s love is the model. (The KJV often says “charity” for love.)'],
[/\bcircumcis/i,'Circumcision','the sign of God’s covenant with Abraham’s family.'],
[/\btabernacle\b|\btemple\b/i,'Tabernacle and temple','the place where God’s presence lived among his people.'],
[/\bidol|\bgraven image/i,'Idol','a false god, or anything put in God’s place.'],
[/\bprophe(t|cy|sy)/i,'Prophet','one who speaks God’s message to the people.'],
[/\bmessiah\b|\bchrist\b|\bthe LORD’s anointed\b/i,'Christ (Messiah)','“the Anointed One”: God’s promised king and rescuer, who is Jesus.'],
[/\bson of man\b/i,'Son of Man','Jesus’ favourite title for himself, linked to Daniel 7.'],
[/\bremnant\b/i,'Remnant','the faithful few whom God keeps safe.'],
[/\btithe/i,'Tithe','a tenth of one’s produce or income given to God.'],
[/\bcaptiv|\bexile\b/i,'Captivity and exile','being taken from the land as a result of Israel’s unfaithfulness, and the hope of return.'],
[/\bflesh\b/i,'Flesh','the human body, or (especially in Paul) human nature cut off from God.']
];
const ideas=t=>{const out=[];for(const r of LEX){if(r[0].test(t)){out.push(r);if(out.length>=3)break}}return out};
let nmAsked=0;
const people=(b,c,v,t,redraw)=>{const NM=window.NM;if(!NM)return[];if(!NM.ready()){if(!nmAsked&&NM.load){nmAsked=1;try{NM.load(()=>redraw&&redraw())}catch(e){}}return[]}
 const d=new DOMParser().parseFromString('<body>'+NM.mark(b,c,v,t)+'</body>','text/html'),seen=new Set(),out=[];
 d.querySelectorAll('[data-nm]').forEach(s=>{const id=+String(s.dataset.nm).split(',')[0].split('.')[0],r=NM.names(id);if(!r||seen.has(r.n))return;seen.add(r.n);const br=String(r.br||r.bf||r.d||'').split(/(?<=[.!?])\s/)[0];out.push({n:r.n,t:r.t,br:br.length>150?br.slice(0,147)+'…':br})});return out.slice(0,5)};
const near=(ctx)=>{const{b,c,v,evs}=ctx;let pv=null,nx=null;(evs||[]).forEach(x=>{const r=x.o.r,e=r[1];if(e[0]===b&&e[1]===c&&e[2]<v)pv=x;const s=r[0];if(!nx&&s[0]===b&&s[1]===c&&s[2]>v)nx=x});return{pv,nx}};
const bestSentence=(sum,t)=>{const S=String(sum||'').split(/(?<=[.!?])\s+/).filter(Boolean);if(!S.length)return '';const vs=new Set(sig(t).map(stem));let best=S[0],bs=-1;S.forEach((s,i)=>{const sc=sig(s).filter(w=>vs.has(stem(w))).length*2-(i?0:-0.5);if(sc>bs){bs=sc;best=s}});return best};
const when=o=>[o.y,o.d].filter(Boolean).join(' · ');
// ---- word statistics from the whole KJV (built once): which words are rare, and where else they appear ----
let IDX=null;
const build=KJ=>{if(IDX||!KJ)return IDX;const df=new Map(),pos=new Map();
 for(let b=0;b<KJ.length;b++){KJ[b].chapters.forEach((ch,ci)=>{ch.forEach((t,vi)=>{
  new Set(toks(t)).forEach(w=>{const n=(df.get(w)||0)+1;df.set(w,n);if(n<=60){let a=pos.get(w);if(!a){a=[];pos.set(w,a)}a.push(b*1e6+(ci+1)*1e3+vi+1)}else if(pos.has(w))pos.delete(w)});
 })})}
 IDX={df,pos};return IDX};
const NOTVERB=new Set('hundred kindred wicked naked sacred beloved aged bed red need seed speed indeed breed deed creed kneed ahead instead'.split(' '));
const IRR=new Set('went came said took gave saw stood sat rose fell fled sent brought spake spoke ate drank slept built found called told knew made wept bare begat smote slew laid set put let heard did was were had'.split(' '));
const verbs=t=>{const seen=new Set(),out=[];toks(t).forEach(w=>{if(seen.has(w))return;seen.add(w);if(((/ed$/.test(w)&&w.length>=5)||/^(and|then)$/.test(w)===false&&IRR.has(w))&&!NOTVERB.has(w)&&!['was','were','had','did','set','let','put','made','said'].includes(w))out.push(w)});return out.slice(0,5)};
const TIME=/\b(?:in|on|at|after|before|during|when|while|until)\s+(?:the\s+|those\s+|that\s+|this\s+)?(?:[a-z]+\s+){0,5}?(?:days?|months?|years?|nights?|mornings?|evenings?|seasons?|times?|hour|sabbath)(?:\s+of\s+(?:[A-Z][a-z]+|the [a-z]+)(?:\s+(?:the\s+)?(?:king|[A-Z][a-z]+))?)?/;
const timeOf=t=>{const m=TIME.exec(t);return m?m[0].replace(/\s+/g,' '):''};
const refTxt=(n)=>{const b=Math.floor(n/1e6),c=Math.floor(n%1e6/1e3),v=n%1e3;return{b,c,v,k:b+'.'+c+'.'+v,l:BIB[b][0]+' '+c+':'+v}};
const NUMW=/^(?:\w*ty|\w+teen|hundred|thousand|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|twelve|eleven|seven|eight|nine|three|four|five|years?|fully|upon|there|among|between|within|without|beside|toward|towards|whereof|therefore|thereof)$/,WEAK=new Set('came come comes coming went going gone going saying spake commanded brought great goodly certain whole three before behold himself herself themselves cometh goeth doeth called named place places stood sitting stand'.split(' '));
const keyWords=(t,ctx)=>{const I=build(ctx.KJ);if(!I)return[];const{b,c,v}=ctx,cap=new Set(),raw=t.replace(/^[^A-Za-z]+/,'');
 (raw.slice(1).match(/\b[A-Z][a-z]+/g)||[]).forEach(w=>cap.add(w.toLowerCase()));
 const seen=new Set(),cand=[];toks(t).forEach(w=>{if(seen.has(w)||w.length<5||STOP.has(w)||cap.has(w)||NUMW.test(w)||/ly$/.test(w)||WEAK.has(w))return;seen.add(w);const n=I.df.get(w)||0;if(n>=1&&n<=120)cand.push([w,n])});
 cand.sort((x,y)=>x[1]-y[1]);const out=[];let hapax=0;
 for(const[w,n]of cand){if(out.length>=3)break;if(n===1){if(hapax)continue;hapax=1;out.push({w,n,refs:[]});continue}
  const list=(I.pos.get(w)||[]).map(refTxt).filter(r=>!(r.b===b&&r.c===c&&r.v===v)),by=new Set(),pick=[];
  list.forEach(r=>{if(pick.length<3&&!by.has(r.b)){by.add(r.b);pick.push(r)}});list.forEach(r=>{if(pick.length<3&&!pick.includes(r))pick.push(r)});
  if(pick.length)out.push({w,n,refs:pick})}
 return out};
const MEAN=w=>{try{const m=wordMap().get(w);if(m)return m;if(window.DW&&DW.meaning){const x=DW.meaning(w);if(typeof x==='string'&&x&&x.length<120)return x}}catch(e){}return ''};
// ---- hand-written commentary (optional): vc-NN.js sets window.VCOM[book][chapter][verse] ----
const VCB=[0,15,18,42],VCL={};
const comment=(b,c,v,redraw)=>{if(VCB.indexOf(b)<0)return '';const M=window.VCOM&&window.VCOM[b];
 if(!M&&!VCL[b]){VCL[b]=1;const e=document.createElement('script');e.src='vc-'+String(b).padStart(2,'0')+'.js';e.onload=()=>redraw&&redraw();e.onerror=()=>{};document.head.appendChild(e)}
 return M&&M[c]&&M[c][v]||''};
// ---- in-app concordance: every KJV verse that uses a word, built from kjv.json (works offline) ----
let CIX=null;
const wst=w=>stem(w).replace(/e$/,'');
const concIndex=KJ=>{if(CIX||!KJ)return CIX;const m=new Map();
 for(let b=0;b<KJ.length;b++)KJ[b].chapters.forEach((ch,ci)=>ch.forEach((t,vi)=>{const n=b*1e6+(ci+1)*1e3+vi+1;new Set(toks(t).map(wst)).forEach(k=>{let a=m.get(k);if(!a){a=[];m.set(k,a)}a.push(n)})}));
 CIX=m;return m};
const hl=(t,key)=>t.split(/([A-Za-z]+)/).map(x=>/^[A-Za-z]+$/.test(x)&&wst(x.toLowerCase())===key?`<mark>${esc(x)}</mark>`:esc(x)).join('');
const concBlock=(ctx,t,kw)=>{const KJ=ctx.KJ;if(!KJ)return '';if(!CIX){setTimeout(()=>{concIndex(KJ);if(ctx.redraw)ctx.redraw()},30);return '<div class="vdx-cc"><p class="dp-m">Building the concordance from the KJV…</p></div>'}const I=CIX;const cur=ctx.b*1e6+ctx.c*1e3+ctx.v;
 const ws=[];kw.forEach(k=>{if(ws.length<4&&!ws.includes(k.w))ws.push(k.w)});
 sig(t).sort((x,y)=>y.length-x.length).forEach(w=>{if(ws.length<4&&!NUMW.test(w)&&!WEAK.has(w)&&!ws.some(x=>wst(x)===wst(w)))ws.push(w)});
 if(!ws.length)return '';
 return `<div class="vdx-cc">${ws.map(w=>{const key=wst(w),all=I.get(key)||[],others=all.filter(n=>n!==cur),shown=others.slice(0,40),mn=MEAN(w);
  return `<details><summary><b>${esc(w)}</b>${mn?' — '+esc(mn):''}<em>${all.length} verse${all.length===1?'':'s'}</em></summary><div class="vdx-ccb">${shown.length?shown.map(n=>{const o=refTxt(n);return `<button class="dp-x" data-dp="go:${o.k}"><b>${esc(o.l)}</b><span>${hl(KJ[o.b].chapters[o.c-1][o.v-1],key)}</span></button>`}).join(''):'<p class="dp-m">This is the only verse that uses this word.</p>'}${others.length>shown.length?`<p class="dp-m">Showing the first ${shown.length} of ${others.length} other verses.</p>`:''}</div></details>`}).join('')}<p class="dp-m">Forms of the same word are counted together (love, loved, loveth). Tap a verse to open it.</p></div>`};
// ---- trusted, widely used commentaries and concordances (classics are public domain; each opens on BibleHub, StudyLight, Blue Letter Bible, BibleGateway or Enduring Word; needs internet) ----
const CMG=[
 ['Most used',[['mhc','Matthew Henry','Warm, practical and devotional. The most used starting point.'],['jfb','Jamieson, Fausset and Brown','Short and clear, verse by verse.'],['barnes','Barnes’ Notes','Plain explanation of words and background.'],['gill','John Gill','Detailed, with Hebrew and Jewish background.'],['clarke','Adam Clarke','Strong on languages, customs and word meanings.'],['wes','John Wesley','Brief notes that get straight to the point.'],['tsk','Treasury of Scripture Knowledge','Thousands of cross-references.'],['pulpit','Pulpit Commentary','Explanation plus sermon outlines.']]],
 ['More trusted classics',[['poole','Matthew Poole','Careful, balanced notes that weigh different readings.'],['calvin','John Calvin','Deep, pastoral teaching from the Reformation (not every book is covered).'],['ellicott','Ellicott’s Commentary for English Readers','Clear notes for the whole Bible, written for ordinary readers.'],['cambridge','Cambridge Bible for Schools and Colleges','Short, scholarly notes on background and meaning.'],['expositors','The Expositor’s Bible','Readable essays on each passage by well-known preachers.'],['geneva','Geneva Study Bible','The Reformation study notes that Shakespeare and the Pilgrims used.'],['benson','Joseph Benson','Devotional and practical, in the Wesleyan tradition.'],['coffman','James Burton Coffman','Verse-by-verse notes on the whole Bible.']]]
];
const CMO=['Old Testament scholarship',[['kad','Keil and Delitzsch','Careful Hebrew scholarship on the Old Testament.']]];
const CMN=['New Testament Greek',[['rwp','Robertson’s Word Pictures','Explains the Greek of the New Testament simply.'],['vws','Vincent’s Word Studies','Meanings of the Greek words, one by one.'],['egt','Expositor’s Greek Testament','Detailed notes on the Greek text.'],['alford','Henry Alford','Respected notes on the Greek New Testament.'],['bengel','Bengel’s Gnomon','Short, sharp notes that many preachers still quote.'],['pnt','People’s New Testament','Simple, easy-to-read notes on every New Testament chapter.']]];
const BLB=['gen','exo','lev','num','deu','jos','jdg','rth','1sa','2sa','1ki','2ki','1ch','2ch','ezr','neh','est','job','psa','pro','ecc','sng','isa','jer','lam','eze','dan','hos','joe','amo','oba','jon','mic','nah','hab','zep','hag','zec','mal','mat','mar','luk','jhn','act','rom','1co','2co','gal','eph','php','col','1th','2th','1ti','2ti','tit','phm','heb','jam','1pe','2pe','1jo','2jo','3jo','jde','rev'];
const slug=(b,sep)=>{const n=BIB[b][0];return n==='Song of Solomon'&&sep==='_'?'songs':n.toLowerCase().replace(/ /g,sep)};
const comm=(b,c,v,t)=>{const bh=slug(b,'_'),bs=slug(b,'-'),ot=b<39,bk=BIB[b][0];
 const A=(u,x)=>`<a class="vdx-ref" href="${u}" target="_blank" rel="noopener">${x} ↗</a>`;
 const grp=g=>{const list=g[1].slice();if(g[0]==='Most used'&&b===18)list.splice(1,0,['tod','Spurgeon, Treasury of David','The classic on the Psalms, rich and devotional.']);
  return `<div class="vdx-cmh">${esc(g[0])}</div>`+list.map(x=>`<div><b>${esc(x[1])}</b><small>${esc(x[2])}</small>${A('https://biblehub.com/commentaries/'+x[0]+'/'+bh+'/'+c+'.htm','Chapter '+c)}</div>`).join('')};
 const gs=CMG.slice();gs.push(ot?CMO:CMN);if(b===18)gs.pop();
 const ew='https://enduringword.com/bible-commentary/'+(bk==='Psalms'?'psalm':bs)+'-'+c+'/';
 const modern=`<div class="vdx-cmh">Modern and easy to follow</div><div><b>Enduring Word (David Guzik)</b><small>Free, plain-English notes that many churches use for personal study.</small>${A(ew,'Chapter '+c)}</div>`;
 // concordance and word study
 const bl=BLB[b];
 const conc=`<div class="vdx-cmh">Concordances and word study</div>
<div class="vdx-cmv"><b>This verse in the original language</b><small>Tap a word to see its Hebrew or Greek root, its Strong’s number and every verse that uses it.</small>${A('https://www.blueletterbible.org/kjv/'+bl+'/'+c+'/'+v+'/','Blue Letter Bible (Strong’s)')}${A('https://biblehub.com/interlinear/'+bh+'/'+c+'-'+v+'.htm','BibleHub interlinear')}${A('https://biblehub.com/'+bh+'/'+c+'-'+v+'.htm','Strong’s, lexicon and cross-references')}</div>
<div><b>${ot?'Hebrew':'Greek'} lexicon</b><small>${ot?'Strong’s, Brown-Driver-Briggs and the NAS Exhaustive Concordance.':'Strong’s, Thayer’s and the NAS Exhaustive Concordance.'}</small>${A(ot?'https://biblehub.com/hebrew/':'https://biblehub.com/greek/',ot?'Hebrew words':'Greek words')}</div>
<div><b>Topical concordances</b><small>Nave’s Topical Bible and Torrey’s New Topical Textbook list every verse on a subject.</small>${A('https://biblehub.com/topical/','Browse topics')}</div>
`;
 return `<p class="dp-m">Tap a name to read that commentary on ${esc(bk)} ${c} (opens in your browser).</p><div class="vdx-cm"><div class="vdx-cmv"><b>This verse, all commentaries</b>${A('https://biblehub.com/commentaries/'+bh+'/'+c+'-'+v+'.htm','BibleHub')}${A('https://studylight.org/commentary/'+bs+'/'+c+'-'+v+'.html','StudyLight')}</div>${gs.map(grp).join('')}${modern}${conc}</div><p class="dp-m">Commentaries and concordances are people’s study notes. Test them against the verse itself.</p>`};
function html(ctx){
 const{b,c,v,nv,vt,ev,cc,bi,evs,redraw,WB}=ctx,t=vt(b,c,v),g=gen(b),K=kind(t,g,b),bk=BIB[b][0];
 const dd=ctx.dt||vt,prev=v>1?dd(b,c,v-1):'',next=v<nv?dd(b,c,v+1):'',nn=near(ctx);
 const plain=WB&&WB[b]&&WB[b].chapters[c-1]&&WB[b].chapters[c-1][v-1]||'';
 // who is speaking
 const m=SPK.exec(t),spk=m&&m[1]?(/^(LORD|Lord)$/.test(m[1])?'the '+m[1]:m[1]==='God'?'God':/^angel/.test(m[1])?'the '+m[1]:m[1]):'';
 let who='';if(spk)who=`${esc(spk)}${m[3]&&!/^(And|But|Then|Now)$/.test(m[3])?' speaks to '+esc(m[3]):' speaks'}${/(saying|said|saith|spake|answered|unto [A-Z][a-z]+)[,:]?\s*$/.test(t)?'; the words follow in the next verse':''}`;
 else if(/saith the LORD|thus saith/i.test(t))who='the LORD, through his messenger';
 const ppl=people(b,c,v,t,redraw),pe=ppl.filter(x=>x.t==='p'||x.t==='o'),pl=ppl.filter(x=>x.t==='l');
 const chips=(a,pin)=>a.map(x=>`<span class="dp-chip${pin?' pl':''}" title="${esc(x.br)}">${esc(x.n)}</span>`).join('');
 const glance=[];
 if(who)glance.push(['Speaking',esc(who)]);
 if(pe.length)glance.push(['People',chips(pe)]);
 if(pl.length)glance.push(['Places',chips(pl,1)]);
 const tm=timeOf(t);if(tm)glance.push(['When',esc(tm)]);
 const vb=(g==='narr'||(g==='gosp'&&K[0]!=='blessing'))?verbs(t):[];if(vb.length)glance.push([g==='narr'||g==='gosp'?'What happens':'Action words',vb.map(x=>`<span class="dp-chip">${esc(x)}</span>`).join('')]);
 const gl=glance.length?`<div class="vdx-gl">${glance.map(r=>`<div class="dsx-row" data-k="${r[0]}"><small>${r[0]}</small><span>${r[1]}</span></div>`).join('')}</div>`:'';
 const who2=pe.length?`<div class="vdx-who">${pe.slice(0,2).map(x=>x.br?`<p><b>${esc(x.n)}</b> — ${esc(x.br)}</p>`:'').join('')}</div>`:'';
 // chapter context
 const ctxLines=[];
 const sent=bestSentence(cc&&cc[0],t);if(sent)ctxLines.push(`<p><b>In this chapter:</b> ${esc(sent)}</p>`);
 if(!ev&&(nn.pv||nn.nx))ctxLines.push(`<p><b>Where it sits:</b> ${nn.pv?'after “'+esc(nn.pv.o.t)+'”':''}${nn.pv&&nn.nx?' and ':''}${nn.nx?'before “'+esc(nn.nx.o.t)+'”':''}${(nn.pv||nn.nx).o.y?' ('+esc((nn.pv||nn.nx).o.y)+')':''}.</p>`);
 if(bi&&bi[4])ctxLines.push(`<p><b>Big idea of ${esc(bk)}:</b> ${esc(bi[4])}</p>`);
 // what stands out in this verse
 const kw=keyWords(t,ctx);
 const stand=kw.length?`<div class="vdx-kw">${kw.map(k=>{const mn=MEAN(k.w);return `<div><b>${esc(k.w)}</b>${mn?' — '+esc(mn):''}<br><small>${k.n===1?'This word appears only here in the KJV.':'Used in '+k.n+' verses'+(k.refs.length?'. Also in: ':'.')}</small>${k.refs.map(r=>`<button class="vdx-ref" data-dp="go:${r.k}">${esc(r.l)}</button>`).join('')}</div>`}).join('')}</div>`:'';
 // lead block
 const lead=`<p class="vdx-pe"><small>In plain English</small>${plain?esc(plain):'<span class="dp-m">Loading the modern wording…</span>'}</p><div class="vdx-kind"><span class="dp-chip">${esc(K[2])}</span></div>`;
 const cm=comment(b,c,v,redraw),com=cm?`<div class="vdx-com"><small>Commentary</small><p>${esc(cm)}</p></div>`:'';
 const how=`<details class="vdx-how"><summary>How to read this kind of verse</summary><p>${esc(K[3]||DEF[g][1])}</p></details>`;
 // flow
 const fw=(t.replace(/^[^A-Za-z]+/,'').match(/^[A-Za-z]+/)||[''])[0].toLowerCase(),cn=CON[fw];
 let flow='';if(v>1||v<nv){flow=`<div class="vdx-flow">${v>1?`<p><small>Before (verse ${v-1})</small>${esc(first(prev,16))}</p>`:'<p><small>First verse of the chapter</small>It opens the chapter’s subject.</p>'}${cn&&v>1?`<p class="vdx-cn">“${esc(fw[0].toUpperCase()+fw.slice(1))}” ${esc(cn)}.</p>`:''}${v<nv?`<p><small>After (verse ${v+1})</small>${esc(first(next,16))}</p>`:'<p><small>Last verse of the chapter</small>It closes the chapter. Look back: how does it connect to verse 1?</p>'}</div>`}
 // word help
 const hw=hard(t),id=ideas(t),words=(id.length?`<dl class="vdx-w vdx-id">${id.map(x=>`<div><dt>${esc(x[1])}</dt><dd>${esc(x[2])}</dd></div>`).join('')}</dl>`:'')+(hw.length?`<dl class="vdx-w">${hw.map(x=>`<div><dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl>`:'');
 // questions that come from this verse
 const qs=[];
 if(pe[0])qs.push(`What does this verse show about ${pe[0].n}?`);
 if(pl[0])qs.push(`Why might it matter that this happens at ${pl[0].n}?`);
 const k0=kw.find(k=>k.refs.length);if(k0)qs.push(`How does “${k0.w}” here compare with where else it appears?`);
 if(tm)qs.push(`What does the timing (“${tm}”) tell you about the situation?`);
 qs.push(K[4]||DEF[g][2]);
 return{what:com+lead+gl+who2+ctxLines.join('')+how,stand,flow,words,ask:qs.slice(0,3),comm:comm(b,c,v,t),conc:concBlock(ctx,t,kw)}}
// ---- why does a connected verse connect? ----
function why(b,c,v,o,ctx){
 const t=ctx.vt(b,c,v),u=ctx.vt(o.b,o.c,o.v),sh=shared(t,u),ph=phrase(t,u),bits=[];
 let rel;if(o.b===b)rel=Math.abs(o.c-c)===0&&Math.abs(o.v-v)<=3?'Nearby in the same passage':'Elsewhere in '+BIB[b][0];else rel=(o.b<b?'Earlier in the Bible':'Later in the Bible')+' · '+GRP(o.b);
 if(b<39&&o.b>=39&&o.b!==b)rel='Picked up in the New Testament · '+GRP(o.b);else if(b>=39&&o.b<39)rel='Rooted in the Old Testament · '+GRP(o.b);
 try{const A=ctx.EV&&ctx.EV.v[b+'.'+c+'.'+v],B=ctx.EV&&ctx.EV.v[o.b+'.'+o.c+'.'+o.v];if(A&&B&&A[0]===B[0]&&o.b!==b)rel='Same event, told in another book';}catch(e){}
 if(ph)bits.push('Repeats these words: “'+ph+'”');else if(sh.good.length)bits.push('Shared ideas: '+sh.good.slice(0,4).join(', '));
 return `<em class="vdx-why">${esc(rel)}${bits.length?' — '+esc(bits.join('. ')):''}</em>`}
// ---- the big picture of a verse's connections ----
function web(b,c,v,list){
 if(!list.length)return '';const by=new Map();let ot=0,nt=0;list.forEach(o=>{by.set(BIB[o.b][0],(by.get(BIB[o.b][0])||0)+1);o.b<39?ot++:nt++});
 const top=[...by].sort((a,z)=>z[1]-a[1]).slice(0,5).map(x=>x[0]+(x[1]>1?' ('+x[1]+')':'')).join(', ');
 return `<p class="dp-m vdx-web">${list.length} passage${list.length===1?'':'s'} across ${by.size} book${by.size===1?'':'s'} connect here${ot&&nt?` (${ot} in the Old Testament, ${nt} in the New)`:ot?' (all in the Old Testament)':' (all in the New Testament)'}: ${esc(top)}${by.size>5?' and more':''}.</p>`}
const css=()=>{if(document.getElementById('vdxcss'))return;const s=document.createElement('style');s.id='vdxcss';s.textContent=`.vdx-com{margin:0 0 10px;padding:10px 12px;border-radius:12px;background:#FCEBE7;font-size:14.5px;line-height:1.55}.vdx-com small{display:block;font:600 10.5px var(--sans,inherit);letter-spacing:.1em;text-transform:uppercase;opacity:.65;margin-bottom:3px}.vdx-com p{margin:0}.vdx-pe{margin:0 0 8px;padding:10px 12px;border-radius:12px;background:#E4EEF8;font-size:15px;line-height:1.55}.vdx-pe small{display:block;font:600 10.5px var(--sans,inherit);letter-spacing:.1em;text-transform:uppercase;opacity:.65;margin-bottom:3px}.vdx-kind{margin:0 0 8px}.vdx-gl{margin:6px 0}.vdx-how{margin:8px 0;font-size:13px}.vdx-how summary{cursor:pointer;opacity:.7}.vdx-kw{display:grid;gap:8px}.vdx-kw div{padding:8px 10px;border-radius:10px;background:#FBF1D7;font-size:13.5px;line-height:1.45}.vdx-kw small{opacity:.7}.vdx-ref{display:inline-block;margin:4px 6px 0 0;padding:3px 9px;border-radius:999px;border:1px solid #0002;background:#fff;font:600 12px var(--sans,inherit);cursor:pointer}.vdx-flow{display:grid;gap:6px;margin:8px 0}.vdx-flow p{margin:0;padding:8px 10px;border-radius:10px;background:#0000000a;font-size:13.5px;line-height:1.45}.vdx-flow small{display:block;font:600 10.5px var(--sans,inherit);letter-spacing:.1em;text-transform:uppercase;opacity:.65;margin-bottom:2px}.vdx-flow .vdx-cn{background:#F4E7B8;font-weight:600}.vdx-w{margin:0 0 8px;display:grid;gap:6px}.vdx-id dt{color:#7b5a12}.vdx-w div{display:flex;gap:10px;align-items:baseline}.vdx-w dt{font-weight:700;min-width:84px}.vdx-w dd{margin:0;font-size:13.5px}.vdx-why{display:block;font-style:normal;font-size:11.5px;color:#7b5a12;margin:0 0 2px;letter-spacing:.01em}.vdx-who p{margin:4px 0;font-size:13.5px}.vdx-web{margin:0 0 8px}.vdx-cm{display:grid;gap:6px;margin:6px 0}.vdx-cm>div{padding:8px 10px;border-radius:10px;background:#EEE8F7;font-size:13.5px;line-height:1.4}.vdx-cm small{display:block;opacity:.7;margin:1px 0 2px}.vdx-cm .vdx-cmv{background:#FBF1D7}.vdx-cm .vdx-cmv b{display:block;margin-bottom:2px}.vdx-cm a.vdx-ref{text-decoration:none;color:inherit}.vdx-cc details{background:#EEE8F7;border-radius:10px;padding:8px 10px;margin:0 0 6px;font-size:13.5px}.vdx-cc summary{cursor:pointer}.vdx-cc summary em{float:right;opacity:.7;font-style:normal;font-size:12px}.vdx-cc mark{background:#F6E3A1;color:inherit;border-radius:3px;padding:0 2px}.vdx-ccb{margin-top:8px}.vdx-cm .vdx-cmh{background:none;padding:8px 0 0;font-size:11.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;opacity:.7}.vdx-ask{background:#EEE8F7;border-radius:10px;padding:8px 10px;font-size:13.5px;margin:0 0 6px}`;document.head.appendChild(s)};
window.VDX={html:ctx=>{css();return html(ctx)},why,web};
})();