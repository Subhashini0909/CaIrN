/* Extra book-guide panels (overview sheet) and topic study cards. Original wording.
   BK[bookIndex] = {big, why, ppl:[[name,note,"Book ch"]], vs:[["Book ch:v","what it says"]], look:[..], jesus, one, cards:[ids]}
   Add a book by adding one entry; nothing else changes. */
(function(){
const BK={
0:{big:'Genesis shows where everything comes from: creation, humanity’s rebellion, and God’s promise to bless the world through Abraham’s family. It closes with that family safe in Egypt, waiting for the promise to be kept.',
why:'It names the problem (sin and brokenness) and the plan (a promised blessing) that the rest of the Bible answers.',
ppl:[['Adam and Eve','first humans, who disobey God','Genesis 3'],['Noah','trusts God through the flood','Genesis 6'],['Abraham','called to start a new people','Genesis 12'],['Sarah','mother of the promised son','Genesis 21'],['Isaac','child of the promise','Genesis 22'],['Jacob','renamed Israel; father of twelve sons','Genesis 32'],['Joseph','sold into slavery, then saves many','Genesis 41']],
vs:[['Genesis 1:1','God creates the heavens and the earth'],['Genesis 1:27','humans made in God’s image'],['Genesis 3:15','first hint of a rescuer'],['Genesis 12:2–3','the promise to Abraham'],['Genesis 50:20','God turns evil to good']],
look:['How creation moves from order to brokenness','God keeping promises to flawed people','Families, favouritism and forgiveness','Hints of a coming rescuer'],
jesus:'The offspring promised in Genesis 3:15 and the blessing for all nations in Genesis 12:3 find their fulfilment in Jesus.',
one:'Genesis tells how God made a good world, how sin broke it, and how he began a family to bring blessing back.',cards:['creation','tribes']},
1:{big:'Exodus is the story of rescue. God hears Israel’s cry in Egypt, frees them with signs and a sea crossing, makes a covenant at Sinai, and comes to live among them in the tabernacle.',
why:'It shows who God is (“I am”), what redemption costs, and how a rescued people are meant to live.',
ppl:[['Moses','called at the bush to lead Israel out','Exodus 3'],['Aaron','Moses’ brother and the first high priest','Exodus 28'],['Miriam','leads the song at the sea','Exodus 15'],['Pharaoh','refuses to let Israel go','Exodus 5'],['Joshua','Moses’ assistant and later successor','Exodus 17'],['Bezalel','craftsman filled with God’s Spirit for the tabernacle','Exodus 31']],
vs:[['Exodus 3:14','God reveals his name'],['Exodus 12:13','the blood on the doorposts at Passover'],['Exodus 14:14','the Lord fights for Israel'],['Exodus 20:2–3','the Ten Commandments begin'],['Exodus 25:8','a sanctuary so God can dwell with them']],
look:['The ten plagues and what each one confronts','Passover and the sea crossing','Law given to a rescued people','God’s presence in the tabernacle'],
jesus:'Jesus is the Passover Lamb who frees us, and the Word who “tabernacled” among us (John 1:14).',
one:'God rescues his people from slavery and then makes his home with them.',cards:['plagues','tabernacle']},
2:{big:'Leviticus teaches Israel how a sinful people can live near a holy God, through sacrifices, priests, a yearly day of atonement, and daily holiness.',
why:'It explains why sin is serious and why forgiveness needs a sacrifice, which the New Testament builds on.',
ppl:[['Aaron and his sons','the priests who serve at the tabernacle','Leviticus 8'],['Nadab and Abihu','priests who treat God’s holiness lightly','Leviticus 10'],['Moses','receives and passes on the instructions','Leviticus 1']],
vs:[['Leviticus 11:44','“be holy, for I am holy”'],['Leviticus 16:30','atonement cleanses from sin'],['Leviticus 17:11','life is in the blood'],['Leviticus 19:18','love your neighbour as yourself'],['Leviticus 20:26','set apart to the Lord']],
look:['Each offering and what it pictures','The Day of Atonement and the scapegoat','Clean and unclean as lessons in holiness','Justice and care for neighbours in chapter 19'],
jesus:'Jesus is both the final sacrifice and the high priest who brings us to God (Hebrews 9–10).',
one:'A holy God makes a way for his people to be forgiven and to live near him.',cards:['offerings']}
};
const CARDS={
creation:{t:'The 7 Days of Creation',s:'God speaks, brings order, and calls it good',r:'Genesis 1:1–2:3',it:[['Day 1: Light','Genesis 1:3–5','God separates light from darkness and names them day and night.'],['Day 2: Sky','Genesis 1:6–8','An expanse divides the waters above from the waters below.'],['Day 3: Land, seas, plants','Genesis 1:9–13','Dry land appears and the earth produces plants and fruit trees.'],['Day 4: Sun, moon, stars','Genesis 1:14–19','Lights are set in the sky to mark days, seasons and years.'],['Day 5: Sea creatures and birds','Genesis 1:20–23','The waters and the sky fill with life, and God blesses it.'],['Day 6: Land animals and humans','Genesis 1:24–31','God makes animals, then people in his image with care over creation.'],['Day 7: Rest','Genesis 2:1–3','God finishes his work and blesses and sets apart the seventh day.']],
 k:['God alone is the Creator','God brings order and purpose','Creation is good','People bear God’s image and dignity','The seventh day is blessed and holy'],v:'Genesis 1:31'},
tribes:{t:'The 12 Tribes of Israel',s:'Jacob’s sons, and the families that became a nation',r:'Genesis 29:31–30:24; 35:16–18; 49',it:[['Reuben','Genesis 29:32','“See, a son.” Pictured as unstable water (49:4).'],['Simeon','Genesis 29:33','“Hearing.” Linked with Levi and weapons (49:5).'],['Levi','Genesis 29:34','“Joined.” Later the priestly tribe.'],['Judah','Genesis 29:35','“Praise.” Pictured as a lion’s cub (49:9); the royal line.'],['Dan','Genesis 30:6','“Judge.” Pictured as a snake on the path (49:17).'],['Naphtali','Genesis 30:8','“My wrestling.” Pictured as a doe let loose (49:21).'],['Gad','Genesis 30:11','“Fortune.” Pictured as raiders who strike back (49:19).'],['Asher','Genesis 30:13','“Happy.” Rich food fit for a king (49:20).'],['Issachar','Genesis 30:18','“Reward.” Pictured as a strong donkey (49:14).'],['Zebulun','Genesis 30:20','“Honour” or “dwelling.” By the sea, a haven for ships (49:13).'],['Joseph','Genesis 30:24','“He adds.” A fruitful vine (49:22); his sons Ephraim and Manasseh become tribes.'],['Benjamin','Genesis 35:18','“Son of my right hand.” A wolf that devours (49:27).']],
 k:['Chosen to be one people','Each tribe has its own story','Jacob’s blessings in Genesis 49 shape their later history','Judah’s line leads to David and to Jesus'],v:'Exodus 6:7'},
plagues:{t:'The Plagues of Egypt',s:'God’s power, his people, his purpose',r:'Exodus 7–12',it:[['1. Water to blood','Exodus 7:14–24','The Nile turns to blood. God is shown stronger than the river gods.'],['2. Frogs','Exodus 8:1–15','Frogs fill every house, even beds and ovens.'],['3. Gnats','Exodus 8:16–19','Gnats cover people and animals; Pharaoh’s magicians say, “the finger of God.”'],['4. Flies','Exodus 8:20–32','Swarms fill Egypt, but Goshen is spared.'],['5. Livestock disease','Exodus 9:1–7','Egypt’s animals die; Israel’s are untouched.'],['6. Boils','Exodus 9:8–12','Painful sores strike people and animals.'],['7. Hail','Exodus 9:13–35','Hail and fire destroy crops and anything left outdoors.'],['8. Locusts','Exodus 10:1–20','Locusts eat whatever the hail left.'],['9. Darkness','Exodus 10:21–29','Thick darkness covers Egypt, but Israel has light.'],['10. Death of the firstborn','Exodus 11:1–12:36','Every firstborn dies except where the Passover lamb’s blood marks the door.']],
 k:['God is sovereign over nature and nations','God keeps his promises','God sets his people apart','The rescue points to a greater redemption'],v:'Exodus 9:16'},
tabernacle:{t:'The Tabernacle',s:'A picture of God’s presence with his people',r:'Exodus 25–31, 35–40',it:[['Outer court','Exodus 27:9–19','A fenced enclosure with one entrance: the way in.'],['Bronze altar','Exodus 27:1–8','Where sacrifices were burned, showing that sin needs atonement.'],['Bronze basin','Exodus 30:17–21','Priests washed here before serving.'],['Table of showbread','Exodus 25:23–30','Twelve loaves set before God, one for each tribe.'],['Golden lampstand','Exodus 25:31–40','The only light in the Holy Place.'],['Altar of incense','Exodus 30:1–10','Incense burned daily, like prayer rising.'],['Veil','Exodus 26:31–33','Separated the Holy Place from the Most Holy Place.'],['Ark and mercy seat','Exodus 25:10–22','In the Most Holy Place, where the high priest met God once a year.']],
 k:['God wants to dwell among his people','Approach to God is by atonement','Worship is shaped by what God commands','Jesus fulfils the tabernacle (John 1:14, Hebrews 9)'],v:'Exodus 25:8'},
offerings:{t:'The Offerings in Leviticus',s:'Worship, obedience, atonement, devotion',r:'Leviticus 1–7',it:[['Burnt offering','Leviticus 1','Wholly burned: complete surrender to God.'],['Grain offering','Leviticus 2','Fine flour, oil and incense: thanks and devotion.'],['Peace offering','Leviticus 3','A shared meal showing fellowship with God.'],['Sin offering','Leviticus 4:1–5:13','Cleansing from sin, including unintended sin.'],['Guilt offering','Leviticus 5:14–6:7','Making things right, with repayment (also called a trespass offering).']],
 k:['God provides the way for forgiveness','Worship costs something','Sin harms others and needs restoring','These shadows point to Christ (Hebrews 10:1)'],v:'Leviticus 20:26'}
};
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=r=>{const m=String(r).match(/^(.+?) (\d+)/),b=m?BIB.findIndex(x=>x[0]===m[1]):-1;return b<0?E(r):`<a href="#" data-sx="ref:${b}:${m[2]}">${E(r)}</a>`};
const CSS=`.bkx{margin-top:14px;display:grid;gap:10px}.bkx p{margin:0;font-size:13.5px;line-height:1.55;color:#2b2e44}
.bkx section{border-radius:14px;padding:12px 14px;background:var(--pc,#FBF7EE);border:1px solid #0000000d}
.bkx h3,.bkc h4{display:inline-block;margin:0 0 8px;padding:3px 10px;border-radius:6px;background:var(--pr,#f1e4c3);font:600 10.5px var(--sans,inherit);letter-spacing:.12em;text-transform:uppercase;color:#3a3a4f}
.bkx ul{margin:0;padding:0;list-style:none;font-size:13px;line-height:1.5}.bkx li{padding:4px 0 4px 20px;position:relative;border-top:1px dashed #0000001a}.bkx li:first-child{border-top:0}.bkx li:before{content:"";position:absolute;left:3px;top:11px;width:8px;height:8px;border-radius:50%;background:var(--pr,#d9c48c)}
.bkx li small{color:#6b6f86}.bkx li a{color:#1D2757;font-weight:600}
.k1{--pc:#FCEBE7;--pr:#F6CFC6}.k2{--pc:#E4EEF8;--pr:#BFD6EE}.k3{--pc:#E7F1E3;--pr:#C3DDB9}.k4{--pc:#FBF1D7;--pr:#EFD9A2}.k5{--pc:#EEE8F7;--pr:#D5C9EB}
.bkg{display:grid;gap:10px}@media(min-width:700px){.bkg{grid-template-columns:1fr 1fr}}
.bkx .chips,.bkc .chips{display:flex;flex-wrap:wrap;gap:6px}.bkx .chips button{width:auto;border-radius:999px;background:#fff}
.bkx .big{font:italic 500 16px/1.5 var(--serif,Georgia,serif);color:#1D2757}.bkx .one{font:italic 500 15px/1.45 var(--serif,Georgia,serif);text-align:center;color:#1D2757}
.bkc{--tt:#1D2757}.bkc h2{margin:0;font:italic 600 28px/1.1 var(--serif,Georgia,serif);color:#1D2757}.bkc .sb{margin:4px 0 10px;color:#6b6f86;font-size:13px;letter-spacing:.04em}
.bkc .ti{display:grid;gap:8px;margin-top:6px}@media(min-width:700px){.bkc .ti{grid-template-columns:1fr 1fr}}
.bkc .ti div{border-radius:12px;padding:9px 12px;font-size:13px;line-height:1.45;background:var(--pc);border:1px solid #0000000d}.bkc .ti b{display:block;font:italic 600 16px var(--serif,Georgia,serif);color:#1D2757}.bkc .ti span{font-size:11px;letter-spacing:.06em;text-transform:uppercase}.bkc .ti span a{color:#5a5f78}
.bkc .ky{margin-top:10px;font-size:13.5px;border-radius:12px;padding:10px 14px;background:#FBF1D7}.bkc .ky ul{margin:4px 0 6px;padding-left:18px}`;
const css=()=>{if(!document.getElementById('bkxcss')){const s=document.createElement('style');s.id='bkxcss';s.textContent=CSS;document.head.appendChild(s)}};
const html=bk=>{const d=BK[bk]||(BKG.mk&&BKG.mk(bk));if(!d)return '';css();BKG._bk=bk;
 const L=a=>a.map(x=>`<li>${x}</li>`).join('');
 const cs=[...new Set((d.cards||[]).concat((BKG.AT&&BKG.AT[bk])||[]))].filter(c=>CARDS[c]);
 return `<div class="bkx"><section class="k4"><h3>The big picture</h3><p class="big">${E(d.big)}</p>${d.why?`<p style="margin-top:6px"><b>Why it matters:</b> ${E(d.why)}</p>`:''}</section>
<div class="bkg"><section class="k1"><h3>Key people</h3><ul>${L(d.ppl.map(p=>`${link(p[2])}: <b>${E(p[0])}</b> <small>${E(p[1])}</small>`))}</ul></section>
<section class="k2"><h3>Key verses</h3><ul>${L(d.vs.map(v=>`${link(v[0])} <small>${E(v[1])}</small>`))}</ul></section></div>
<div class="bkg"><section class="k3"><h3>Look for this</h3><ul>${L(d.look.map(E))}</ul></section><section class="k5"><h3>Jesus in this book</h3><p>${E(d.jesus)}</p></section></div>
<section class="k1"><h3>In one sentence</h3><p class="one">${E(d.one)}</p></section>
${cs.length?`<section class="k2"><h3>Study cards</h3><div class="chips">${cs.map(c=>`<button class="g s" data-bkxc="${c}">${E(CARDS[c].t)}</button>`).join('')}</div></section>`:''}</div>`};
const card=id=>{const c=CARDS[id],p=document.querySelector('#ovsheet .ovp');if(!c||!p)return;
 p.innerHTML=`<div class="ovh"><div><small>Study card · ${link(c.r)}</small></div><button class="g s" data-ovx aria-label="Close">✕</button></div><div class="bkc"><h2>${E(c.t)}</h2><div class="sb">${E(c.s)}</div>
<div class="ti">${c.it.map((i,n)=>`<div class="k${n%5+1}"><b>${E(i[0])}</b><span>${link(i[1])}</span><br>${E(i[2])}</div>`).join('')}</div>
<div class="ky"><h4>Key truths</h4><ul>${c.k.map(x=>`<li>${E(x)}</li>`).join('')}</ul><b>Key verse:</b> ${link(c.v)}</div>
<div class="chips" style="margin-top:12px"><button class="g s" data-bkxb>‹ Back to book guide</button></div></div>`;p.scrollTop=0};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-bkxc],[data-bkxb]');if(!t||!document.getElementById('ovsheet'))return;e.preventDefault();e.stopPropagation();
 if(t.dataset.bkxc)card(t.dataset.bkxc);else{const b=BKG._bk;window.BKOV.close();window.BKOV.open(b)}},true);
const BKG=window.BKG={html,card,BK,CARDS};
})();