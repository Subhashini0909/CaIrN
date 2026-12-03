/* More study cards, attached to the books where they help. Same format as bkx5: Tiles are Title|Reference|Text, one per line. Original wording.
   Cards here: names, covenants, women, prayers, lordsprayer, resurrection, mountains, titles, angels, signs, story.
   Loaded after bkx5.js and readguide.js. Add a card by adding one entry to C and its books to AT. */
(function(){
const mk=(t,s,r,v,tiles,keys)=>({t,s,r,v,it:tiles.trim().split('\n').map(l=>{const p=l.split('|');return[p[0],p[1],p.slice(2).join('|')]}),k:keys.trim().split('\n')});
const C={
names:mk('Names of God','How God shows himself, name by name','Genesis 1:1 – Ezekiel 48:35','Exodus 3:14',`
Elohim|Genesis 1:1|The God of power who creates. The name appears from the very first verse.
El Elyon|Genesis 14:18–20|“God Most High”, the name used by Melchizedek when he blessed Abram.
El Roi|Genesis 16:13|“The God who sees me”, said by Hagar when God met her in the wilderness.
El Shaddai|Genesis 17:1|“God Almighty”, who promises Abraham a family too large to count.
Yahweh|Exodus 3:14–15|The personal, covenant name, linked to “I am who I am”. Most Bibles print it as the LORD.
Yahweh Yireh|Genesis 22:14|“The Lord will provide”, said on the mountain where a ram was given in place of Isaac.
Yahweh Rapha|Exodus 15:26|“I am the Lord who heals you”, spoken to Israel after the bitter water at Marah.
Yahweh Nissi|Exodus 17:15|“The Lord is my banner”, the name of the altar Moses built after Israel’s victory.
Yahweh Shalom|Judges 6:24|“The Lord is peace”, the name Gideon gave his altar when he was afraid.
Yahweh Rohi|Psalms 23:1|“The Lord is my shepherd”, who guides, feeds and protects.
Yahweh Tsidkenu|Jeremiah 23:6|“The Lord our righteousness”, a name given to the coming king from David’s line.
Yahweh Shammah|Ezekiel 48:35|“The Lord is there”, the name of the restored city at the end of Ezekiel.`,
`God reveals himself through names that fit each situation
Several of these are names given at a moment in a story, not fixed titles
The covenant name Yahweh stands behind all of them
Each name points to a part of God’s character that Jesus shows in full`),

covenants:mk('The Covenants of God','Promises God made and kept','Genesis 9:8–17 – Luke 22:20','Jeremiah 31:33',`
Noah|Genesis 9:8–17|God promises never again to destroy the earth by flood. The rainbow is the sign.
Abraham|Genesis 15:1–21|God promises Abraham a land, a family and a blessing for all nations. Circumcision becomes the sign (17:10–11).
Sinai (Moses)|Exodus 24:3–8|Israel agrees to obey the law and is sealed as God’s people. The Sabbath is a sign of this covenant (31:16–17).
David|2 Samuel 7:8–16|God promises David a house, a name and a throne that will last for ever.
The new covenant promised|Jeremiah 31:31–34|God will write his law on hearts, forgive sins and be known by all his people, from the least to the greatest.
A new heart|Ezekiel 36:26–27|God promises a new heart and his own Spirit inside his people.
The cup|Luke 22:20|At the last supper Jesus says the cup is the new covenant in his blood.
A better covenant|Hebrews 8:6–13|Jesus is the go-between of a better covenant built on better promises.`,
`A covenant is a promise God binds himself to keep
Each covenant builds on the one before it
The new covenant does not cancel God’s promises but fulfils them in Christ
God makes the first move every time`),

women:mk('Women of Faith','Sixteen women whose stories shape the Bible','Genesis 16 – Romans 16','Esther 4:14',`
Sarah|Genesis 21:1–7|Laughed at the promise, then held the son God gave her in old age.
Hagar|Genesis 16:7–13|An unseen servant that God saw, and the first person to give him a name.
Rebekah|Genesis 24:15–20|Showed kindness to a stranger by watering his camels, and agreed to leave home for Isaac.
Miriam|Exodus 15:20–21|Led the women in song after the sea was crossed, and is called a prophet.
Rahab|Joshua 2:1–14|Hid the spies and trusted Israel’s God. She is named in the family line of Jesus.
Deborah|Judges 4:4–9|A prophet and judge who led Israel with wisdom and courage.
Ruth|Ruth 1:16–17|Chose loyalty to Naomi and to Naomi’s God, and became David’s great-grandmother.
Hannah|1 Samuel 1:10–20|Poured out her heart in prayer for a child, and gave him back to God.
Abigail|1 Samuel 25:18–35|Acted quickly and wisely to stop David from taking revenge.
Esther|Esther 4:14–16|Risked her life to speak to the king and save her people.
Mary, mother of Jesus|Luke 1:38|Answered the angel with “I am the Lord’s servant.”
Anna|Luke 2:36–38|A widow who served in the temple and spoke about the child to all who waited for rescue.
Mary Magdalene|John 20:11–18|The first person to see the risen Jesus, and sent to tell the disciples.
Lydia|Acts 16:14–15|A trader whose heart the Lord opened. She welcomed Paul’s team into her home.
Priscilla|Acts 18:24–26|With her husband Aquila, she taught Apollos the way of God more fully.
Phoebe|Romans 16:1–2|A servant of the church at Cenchreae, likely trusted to carry Paul’s letter to Rome.`,
`God works through women at every stage of the story
Faith is shown by trust and action, not by position
Several women are named in the line that leads to Jesus
Women are the first witnesses of the resurrection`),

prayers:mk('Great Prayers of the Bible','How God’s people pray','Genesis 18 – Acts 7','Philippians 4:6',`
Abraham pleads for a city|Genesis 18:23–32|Bargains boldly for Sodom, showing that God hears honest appeals for mercy.
Moses stands in the gap|Exodus 32:11–14|Asks God to spare Israel after the golden calf, appealing to his promises.
Hannah’s song|1 Samuel 2:1–10|Praise after her prayer was answered: God lifts up the humble and brings down the proud.
Solomon asks for wisdom|1 Kings 3:5–9|Given a blank cheque, he asks for an understanding heart to lead God’s people.
Hezekiah spreads out a letter|2 Kings 19:14–19|Takes a threat to the temple and lays it before the Lord.
Jabez|1 Chronicles 4:10|A short, bold prayer for blessing, protection and a wider place to serve.
Nehemiah’s confession|Nehemiah 1:5–11|Remembers God’s promises, confesses sin, and asks for success before the king.
Jonah in the fish|Jonah 2:1–9|Cries out from the depths and ends with “Salvation comes from the Lord.”
Daniel’s confession|Daniel 9:3–19|Prays for his people in sackcloth, relying on God’s mercy and not on their goodness.
Habakkuk’s trust|Habakkuk 3:17–19|Chooses joy in the Lord even when the fields give nothing.
Mary’s Magnificat|Luke 1:46–55|Praise for a God who lifts the lowly and keeps his promises.
The Lord’s Prayer|Matthew 6:9–13|The pattern Jesus gave his followers for praying.
Jesus prays for his people|John 17:1–26|Asks the Father to keep, sanctify and unite all who will believe.
Gethsemane|Luke 22:39–46|“Not my will, but yours be done.”
Stephen’s last words|Acts 7:59–60|Asks the Lord Jesus to receive his spirit and forgives those who stone him.
Paul for the church|Ephesians 3:14–21|Prays that believers know the width and depth of Christ’s love.`,
`Prayer can be bold, honest, short or long
Many prayers rest on what God has already promised
Praise, confession and requests often sit side by side
Jesus both taught prayer and prayed as an example`),

lordsprayer:mk('The Lord’s Prayer, Line by Line','A pattern Jesus gave for praying','Matthew 6:9–13','Matthew 6:9',`
Our Father in heaven|Matthew 6:9|We come to God as children come to a caring father. “Our” shows we pray with others, not alone.
Hallowed be your name|Matthew 6:9|We ask that God’s name be honoured as holy, starting with our own lives.
Your kingdom come|Matthew 6:10|We ask for God’s rule to spread now and to be completed when Christ returns.
Your will be done|Matthew 6:10|We trust God’s plan on earth as it is kept in heaven. Jesus prays the same words in Gethsemane (Matthew 26:39).
Give us today our daily bread|Matthew 6:11|We depend on God for each day’s needs, such as food, work and strength.
Forgive us our debts|Matthew 6:12|We ask to be forgiven and promise to forgive others (see 6:14–15).
Lead us not into temptation|Matthew 6:13|We ask to be kept from testing that is too hard, and rescued from the evil one.
The closing praise|Matthew 6:13|Many Bibles add “for yours is the kingdom, the power and the glory”. Some translations place it in a footnote, because it is not in the oldest copies. Compare 1 Chronicles 29:11.
The same prayer in Luke|Luke 11:1–4|The disciples ask “Lord, teach us to pray”, and Jesus gives a shorter form.`,
`The prayer begins with God (his name, kingdom and will) before our needs
It covers needs, forgiveness and protection
Forgiving others is part of being forgiven
Jesus gave it as a pattern, not only as words to repeat`),

resurrection:mk('Resurrection Appearances','Who saw the risen Jesus, and where','Matthew 28 – 1 Corinthians 15','Luke 24:6',`
Mary Magdalene|John 20:11–18|Meets him at the tomb and recognises him when he says her name.
The other women|Matthew 28:8–10|Meet Jesus on the road as they hurry to tell the disciples and worship him.
Peter|Luke 24:34|The Lord “has appeared to Simon”, announced by the disciples that same evening.
Two on the road to Emmaus|Luke 24:13–35|Jesus walks with them, explains the Scriptures, and is known as he breaks bread.
The disciples in the locked room|John 20:19–23|He gives peace, shows his hands and side, and breathes on them the Holy Spirit.
Thomas|John 20:24–29|A week later Thomas sees the wounds and says, “My Lord and my God!”
Seven at the lake|John 21:1–14|He cooks breakfast on the shore after a miracle catch, then restores Peter (21:15–19).
The Great Commission|Matthew 28:16–20|On a mountain in Galilee Jesus sends the eleven to make disciples of all nations.
More than 500 and James|1 Corinthians 15:6–7|Paul lists others who saw him, many still alive when he wrote.
Forty days and the ascension|Acts 1:3–11|Jesus teaches about God’s kingdom for forty days and is taken up from the Mount of Olives.
Paul on the Damascus road|Acts 9:3–6|The risen Christ appears to Saul, who becomes Paul.`,
`The risen Jesus is seen by individuals, small groups and a crowd
Many first witnesses were people who doubted or had failed him
Each meeting leads to worship, faith or a new task
Paul’s list in 1 Corinthians 15 treats the resurrection as a public event`),

mountains:mk('Mountains of the Bible','Places where God met his people','Genesis 8 – Acts 1','Psalms 121:1',`
Ararat|Genesis 8:4|The ark comes to rest on the mountains of Ararat after the flood.
Moriah|Genesis 22:2|Abraham is told to offer Isaac here, and God provides a ram. Solomon later builds the temple here (2 Chronicles 3:1).
Sinai|Exodus 19:16–20|God comes down in fire and cloud and gives the law to Israel.
Ebal and Gerizim|Joshua 8:30–35|Israel reads the blessings and curses of the law, half the tribes on each mountain (see Deuteronomy 11:29).
Nebo|Deuteronomy 34:1–4|Moses sees the promised land from here before he dies.
Gilboa|1 Samuel 31:1–6|King Saul and his sons die in battle on this mountain.
Carmel|1 Kings 18:20–39|Elijah calls Israel back to the Lord, and fire falls on the altar.
Zion|Psalms 48:1–2|The city of the great King, a name that stands for Jerusalem and God’s people.
Mount of the Sermon|Matthew 5:1|Jesus goes up on a mountain and teaches his disciples the Sermon on the Mount.
The high mountain|Matthew 17:1–8|Jesus is transfigured before Peter, James and John.
Mount of Olives|Luke 22:39|Jesus prays here on the night he is arrested, and later ascends from it (Acts 1:12).
Golgotha|Luke 23:33|Jesus is crucified at the place called the Skull, outside the city.
Olivet in prophecy|Zechariah 14:4|The Lord’s feet will stand on the Mount of Olives when he comes as king.`,
`Mountains are places of meeting, testing and decision
God keeps meeting his people at high places and at ordinary ones
Moriah, Zion and Golgotha are linked through the theme of sacrifice
The Mount of Olives appears at both the arrest and the promised return`),

titles:mk('Names and Titles of Jesus','Who the Bible says Jesus is','Isaiah 9:6 – Revelation 22:13','Philippians 2:11',`
Immanuel|Matthew 1:23|“God with us”, promised in Isaiah 7:14 and fulfilled in his birth.
Saviour|Luke 2:11|The angel tells shepherds that a Saviour, Christ the Lord, is born.
Prince of Peace|Isaiah 9:6|A child given, with names like Wonderful Counsellor and Mighty God.
Messiah (Christ)|Matthew 16:16|Peter confesses, “You are the Messiah, the Son of the living God.”
Son of God|Matthew 3:17|At his baptism the Father says, “This is my Son, whom I love.”
Son of Man|Mark 10:45|His favourite title for himself: he came to serve and give his life as a ransom.
The Word|John 1:1–14|The Word was with God, was God, and became flesh and lived among us.
Lamb of God|John 1:29|John the Baptist points to the one who takes away the sin of the world.
Good Shepherd|John 10:11|The shepherd who lays down his life for the sheep.
Lord|Philippians 2:9–11|Every knee will bow and every tongue confess that Jesus Christ is Lord.
Mediator|1 Timothy 2:5|One mediator between God and humanity, the man Christ Jesus.
Great High Priest|Hebrews 4:14–16|Understands our weakness and gives us bold access to God’s throne of grace.
King of kings|Revelation 19:16|Written on his robe and thigh at his return.
Alpha and Omega|Revelation 22:13|The first and the last, the beginning and the end.`,
`Each title shows a different side of who Jesus is
Many titles come from promises in the Old Testament
He is both fully God and fully human
Titles for his work (Saviour, Lamb, Mediator) sit beside titles for his rule (Lord, King)`),

angels:mk('Angels in the Bible','Messengers who serve God’s purposes','Genesis 3 – Revelation 5','Hebrews 1:14',`
Guarding Eden|Genesis 3:24|Cherubim and a flaming sword guard the way to the tree of life.
Jacob’s ladder|Genesis 28:12|Jacob dreams of angels going up and down between earth and heaven.
The burning bush|Exodus 3:2|The angel of the Lord appears to Moses in a flame that does not burn up.
Balaam’s donkey|Numbers 22:31|The Lord opens Balaam’s eyes to see the angel blocking the road.
Gideon called|Judges 6:11–12|An angel greets Gideon as a mighty warrior while he hides wheat.
Elijah fed|1 Kings 19:5–7|An angel brings bread and water to the exhausted prophet.
Daniel in the lions’ den|Daniel 6:22|God sends his angel to shut the lions’ mouths.
Michael|Daniel 10:13|Named as a chief prince who helps Daniel’s people (also Jude 9 and Revelation 12:7).
Gabriel and Mary|Luke 1:26–38|Gabriel announces the birth of Jesus to Mary.
The shepherds|Luke 2:8–14|A crowd of angels praises God: glory to God and peace on earth.
After the temptation|Matthew 4:11|Angels come and look after Jesus.
At the tomb|John 20:12|Two angels in white sit where the body of Jesus had lain.
Peter freed|Acts 12:7–11|An angel leads Peter out of prison past the guards.
Heaven’s worship|Revelation 5:11–12|Thousands upon thousands of angels sing to the Lamb who was slain.
Their purpose|Hebrews 1:14|Angels are spirits sent to serve those who will inherit salvation.`,
`Angels are God’s servants and messengers, not objects of worship
They protect, guide, announce and worship
They appear at key moments in the story: Eden, the exodus, the birth and the resurrection
God’s people can trust that he sends help`),

signs:mk('The Seven Signs in John','Miracles that point to who Jesus is','John 2 – John 11','John 20:31',`
Water into wine|John 2:1–11|At a wedding in Cana, Jesus shows his glory and his disciples believe in him.
The official’s son healed|John 4:46–54|Jesus speaks from a distance and the boy lives. The father and his household believe.
The man by the pool|John 5:1–9|A man who had been unable to walk for 38 years is told to get up and walk.
Feeding the five thousand|John 6:1–14|Five loaves and two fish feed the crowd. Jesus then calls himself the bread of life (6:35).
Walking on the water|John 6:16–21|Jesus comes to the frightened disciples and says, “It is I; do not be afraid.”
The man born blind|John 9:1–7|Jesus gives sight and says he is the light of the world (9:5).
Lazarus raised|John 11:38–44|Jesus calls a man four days dead out of the tomb and says he is the resurrection and the life (11:25).`,
`John calls miracles “signs” because they point beyond themselves
Each sign leads to a claim or a conversation about who Jesus is
Signs call for faith, but some who saw them still refused to believe
John says he wrote so that readers would believe and have life`),

story:mk('The Bible in One Story','How the pieces fit together','Genesis 1 – Revelation 22','John 1:14',`
Creation|Genesis 1:1–2:3|God makes a good world and puts people in it as his image.
The fall|Genesis 3:1–24|People turn from God, and sin, death and shame enter the world.
The promise|Genesis 12:1–3|God calls Abraham to start a family that will bless all nations.
The rescue|Exodus 12:29–14:31|God frees Israel from slavery in Egypt through the Passover and the sea.
The law and the covenant|Exodus 20:1–17|At Sinai God gives his people the way to live and dwell with him.
The land|Joshua 21:43–45|God gives Israel the land he promised.
The kingdom|2 Samuel 7:8–16|God promises David a king whose throne will last for ever.
The exile|2 Kings 25:1–21|Israel is taken to Babylon after years of ignoring the prophets.
The return|Ezra 1:1–4|A remnant is sent home to rebuild, and the prophets still look ahead.
Jesus comes|John 1:14|The Word becomes flesh and lives among us, full of grace and truth.
The church|Acts 2:1–47|The Spirit is given and the good news goes out to the nations.
New creation|Revelation 21:1–5|God lives with his people, wipes away every tear and makes all things new.`,
`The Bible is one story of creation, fall, rescue and new creation
God’s promise to Abraham runs through the whole story
Jesus is the centre, the one the story points to
The ending answers the beginning: paradise lost becomes paradise restored`)
};
const AT={0:['names','covenants','women','prayers','angels','story'],1:['names','covenants','women','prayers','mountains','angels'],4:['mountains'],5:['women','mountains'],6:['women','angels'],7:['women'],8:['women','prayers','mountains'],9:['covenants'],10:['prayers','mountains'],11:['prayers'],12:['prayers'],15:['prayers'],16:['women'],18:['names','prayers','mountains','angels'],22:['titles'],23:['covenants','names'],25:['names','covenants'],26:['prayers','angels'],31:['prayers'],34:['prayers'],37:['mountains'],39:['lordsprayer','prayers','resurrection','mountains','titles','angels'],40:['resurrection','titles'],41:['lordsprayer','prayers','women','resurrection','mountains','titles','angels'],42:['signs','resurrection','prayers','titles','women'],43:['prayers','resurrection','mountains','angels','story','women'],44:['women'],45:['resurrection'],46:['covenants'],47:['covenants'],48:['prayers'],49:['prayers','titles'],53:['titles'],57:['covenants','titles','angels'],65:['story','titles','angels']};
if(window.BKG){Object.assign(window.BKG.CARDS,C);const a=window.BKG.AT=window.BKG.AT||{};for(const k in AT)a[k]=(a[k]||[]).concat(AT[k].filter(x=>!(a[k]||[]).includes(x)))}
})();
