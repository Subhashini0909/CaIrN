/* More study cards, attached to the books where they help. Same format as bkx5: Tiles are Title|Reference|Text, one per line. Original wording.
   Cards in this file: names, covenants, women, prayers, lordsprayer, resurrection, mountains, titles, angels, signs, story;
   and (Part 2 below) isaiah, jeremiah, lamentations, ezekiel, minor, ecclesiastes, songofsongs, hebrews, prison, pastoral, thess, kingschr, elijah.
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

/* ---- Part 2: cards for books that only had a shared or narrow card ----
   Cards here: isaiah, jeremiah, lamentations, ezekiel, minor, ecclesiastes, songofsongs, hebrews,
   prison, pastoral, thess, kingschr, elijah. Also attaches the existing "proverbs" card (bkx5) to Proverbs. */
(function(){
const mk=(t,s,r,v,tiles,keys)=>({t,s,r,v,it:tiles.trim().split('\n').map(l=>{const p=l.split('|');return[p[0],p[1],p.slice(2).join('|')]}),k:keys.trim().split('\n')});
const C={
isaiah:mk('Isaiah at a Glance','Judgment, comfort and hope','Isaiah 1–66','Isaiah 40:31',`
The call of Isaiah|Isaiah 6:1–8|Isaiah sees the Lord high and lifted up, is cleansed, and answers, “Here am I. Send me.”
Peace among the nations|Isaiah 2:2–4|Nations stream to the Lord’s house and turn their swords into plowshares.
A sign called Immanuel|Isaiah 7:14|A child is promised to David’s family and named “God with us”. Matthew applies this to Jesus (Matthew 1:22–23).
A child is born|Isaiah 9:6–7|A coming king is called Wonderful Counselor, Mighty God, Everlasting Father and Prince of Peace.
The shoot from Jesse|Isaiah 11:1–10|A king from David’s line rules with justice, and the earth fills with the knowledge of the Lord.
Comfort my people|Isaiah 40:1–11|The second half of the book opens with comfort, and God comes as a shepherd who carries his lambs.
No one like the Lord|Isaiah 40:25–31|The Creator never grows tired, and those who wait for him find new strength.
The Servant of the Lord|Isaiah 42:1–4|A gentle servant brings justice to the nations. More Servant songs are in chapters 49, 50 and 52–53.
The suffering Servant|Isaiah 53:1–12|He is wounded for the wrongs of others and carries them. The New Testament sees Jesus here (Acts 8:32–35; 1 Peter 2:24).
Come to the waters|Isaiah 55:1–9|A free invitation to everyone who is thirsty, with the reminder that God’s ways are higher than ours.
Good news for the poor|Isaiah 61:1–3|The Lord’s anointed brings good news and freedom. Jesus read these words in Nazareth (Luke 4:16–21).
New heavens and a new earth|Isaiah 65:17–25|God promises to make a new world where weeping and crying are no more.`,
`Chapters 1–39 mostly warn of judgment; chapters 40–66 mostly bring comfort and hope
Isaiah is quoted often in the New Testament, especially about the coming king and the Servant
The Servant songs point forward to one who suffers for others
Isaiah holds God’s holiness and God’s mercy together`),

jeremiah:mk('Jeremiah: The Weeping Prophet','A costly message, and a new covenant','Jeremiah 1–52','Jeremiah 31:33',`
Called before birth|Jeremiah 1:4–10|God knew Jeremiah before he was born and set him apart, even though he felt too young to speak.
The temple sermon|Jeremiah 7:1–15|He warns that the temple will not protect people who keep doing wrong.
The linen belt|Jeremiah 13:1–11|A ruined belt becomes a picture of a people who have lost their closeness to God.
The potter and the clay|Jeremiah 18:1–11|At the potter’s house God shows he can reshape a nation that turns back to him.
Fire in my bones|Jeremiah 20:7–9|Jeremiah wants to be silent, but God’s word burns inside him until he speaks.
The yoke of Babylon|Jeremiah 27:1–11; 28:1–17|He wears a wooden yoke to show that Babylon will rule for a time, and he stands against a prophet who promises a quick end.
A letter to the exiles|Jeremiah 29:4–14|Build homes, seek the good of the city, and trust that God has a future and a hope for his people.
The new covenant|Jeremiah 31:31–34|God promises to write his law on their hearts and forgive their sins. Hebrews 8 and Luke 22:20 point to Jesus.
A field in Anathoth|Jeremiah 32:6–15|With Jerusalem under siege, he buys a field as a sign that people will one day own land here again.
The scroll burned|Jeremiah 36:1–32|King Jehoiakim cuts up and burns the scroll, and Jeremiah dictates it all over again.
Lowered into a cistern|Jeremiah 38:1–13|Officials leave him in a muddy pit, and Ebed-Melech, a foreign servant, speaks up and rescues him.
The fall of Jerusalem|Jeremiah 39:1–10; 52:1–30|Babylon breaks into the city, the temple is burned and many are taken into exile.`,
`Jeremiah spoke through the last years of Judah and into the exile
He is often called the weeping prophet because he felt his people’s pain
His faithfulness cost him, yet God kept him through every trial
The new covenant is the high point of the book`),

lamentations:mk('Lamentations: Grief with Hope','Five poems about a fallen city','Lamentations 1–5','Lamentations 3:22–23',`
The lonely city|Lamentations 1|Jerusalem sits alone with no one to comfort her, and she cries out to God.
The Lord’s anger|Lamentations 2|The writer sees the ruin of the city as God’s judgment and weeps over it.
Hope in the darkest hour|Lamentations 3:19–26|In the middle of the pain, the poet remembers that the Lord’s mercies never end and are new every morning.
Wait quietly|Lamentations 3:25–33|It is good to wait for the Lord, who does not reject people forever.
Hunger in the siege|Lamentations 4|The poet remembers how the city’s children and leaders suffered when it fell.
Remember us|Lamentations 5|A closing prayer asks the Lord to bring his people back and renew their days.
Written as poems|Lamentations 1–4|The first four poems follow the Hebrew alphabet, giving grief a careful shape.`,
`Lamentations gives people words for grief and loss
It does not hide the pain, and it does not lose hope in God
The centre of the book (3:22–23) is among the best-loved promises of God’s faithfulness
It is often read alongside Jeremiah`),

ezekiel:mk('Ezekiel: Visions and Signs','A prophet among the exiles','Ezekiel 1–48','Ezekiel 36:26',`
Glory by the river|Ezekiel 1:1–28|Among the exiles in Babylon, Ezekiel sees the glory of the Lord on a moving throne.
Eating the scroll|Ezekiel 2:8–3:3|He is told to eat a scroll of God’s words, and it tastes as sweet as honey.
A watchman for Israel|Ezekiel 3:16–21|Ezekiel is made a watchman who must warn people of danger. The call returns in chapter 33.
Acting out the siege|Ezekiel 4:1–3|He draws a model of Jerusalem under siege, as a sign the people can see.
The glory leaves|Ezekiel 10:18–19; 11:22–23|The glory of the Lord leaves the temple and then the city, a sad turning point.
The shepherds of Israel|Ezekiel 34:1–16|God rebukes leaders who feed themselves and promises to shepherd his sheep himself.
A new heart|Ezekiel 36:24–28|God promises to give his people a new heart and to put his Spirit within them.
The valley of dry bones|Ezekiel 37:1–14|Bones come together and live, a picture of Israel’s restoration by the breath of God.
Two sticks, one nation|Ezekiel 37:15–28|Two sticks joined in his hand picture a reunited people under one king.
The glory returns|Ezekiel 43:1–5|In a vision of a new temple, the glory of the Lord comes back from the east.
The river from the temple|Ezekiel 47:1–12|Water flows from the temple and grows deeper, bringing life wherever it goes.
The Lord is there|Ezekiel 48:35|The book ends with the new name of the city, which is a promise of God’s presence.`,
`Ezekiel speaks to people already in exile, first with warning and then with hope
Many messages are given as signs and visions that he acts out
God’s glory leaves in the first half and returns in the second
The promise of a new heart and God’s Spirit looks forward to the work of Jesus`),

minor:mk('The Twelve Minor Prophets','Twelve short books, one call to return','Hosea – Malachi','Micah 6:8',`
Hosea|Hosea 3:1; 11:8|God’s faithful love is shown through a prophet whose wife is unfaithful, and through a father’s heart for his people.
Joel|Joel 2:12–13, 28–29|A plague of locusts calls for a return to God, and Joel promises that his Spirit will be poured out on all (Acts 2:16–21).
Amos|Amos 5:21–24|A shepherd from Tekoa says that God wants justice to roll like a river, not empty worship.
Obadiah|Obadiah 1–4, 15|The shortest Old Testament book warns Edom that pride will fall.
Jonah|Jonah 3:10–4:11|A reluctant prophet learns that God’s mercy reaches even Nineveh.
Micah|Micah 6:8; 5:2|Do justice, love mercy and walk humbly with God. A ruler is promised from Bethlehem.
Nahum|Nahum 1:7–8|Nineveh will fall, and the Lord is a refuge for those who trust him.
Habakkuk|Habakkuk 2:4; 3:17–19|A prophet who asks hard questions learns that the righteous live by faith, and he rejoices even when the harvest fails.
Zephaniah|Zephaniah 3:14–17|After warnings of the day of the Lord, God is pictured rejoicing over his people with singing.
Haggai|Haggai 1:3–8|He urges the returned exiles to rebuild the temple instead of looking only after their own houses.
Zechariah|Zechariah 9:9|Visions encourage the builders, and a humble king is promised who rides on a donkey (Matthew 21:5).
Malachi|Malachi 3:1; 4:2|The last book promises a messenger who prepares the way, and the sun of righteousness who rises with healing.`,
`They are called “minor” because they are short, not because they matter less
They speak before, during and after the exile
Common themes are justice, faithfulness and returning to the Lord
They end by looking ahead to the coming of the Messiah`),

ecclesiastes:mk('Ecclesiastes: Life Under the Sun','A Teacher asks what is worth living for','Ecclesiastes 1–12','Ecclesiastes 12:13',`
Everything is a breath|Ecclesiastes 1:1–11|The Hebrew word often translated “meaningless” pictures a vapor: life is short and hard to grasp.
Pleasure and work tested|Ecclesiastes 2:1–11|The Teacher tries pleasure, building and wealth, and finds that they cannot fill the heart.
A time for everything|Ecclesiastes 3:1–8|Birth and death, weeping and laughing: life moves in seasons.
Eternity in our hearts|Ecclesiastes 3:11|God makes everything fitting in its time and puts a sense of eternity in people’s hearts.
Two are better than one|Ecclesiastes 4:9–12|Friends help each other, and a cord of three strands is hard to break.
Be slow to speak to God|Ecclesiastes 5:1–7|Come to God’s house to listen and keep your promises.
Money never satisfies|Ecclesiastes 5:10–12|Whoever loves money never has enough.
Enjoy God’s gifts|Ecclesiastes 9:7–10|Eat, work and share life with those you love as gifts from God.
Take wise risks|Ecclesiastes 11:1–6|Give generously and work diligently, even though you cannot control the outcome.
Remember your Creator|Ecclesiastes 12:1–8|Remember God in the days of youth, before age and death arrive.
The end of the matter|Ecclesiastes 12:13–14|Fear God and keep his commands, because he will bring every deed into judgment.`,
`The Teacher looks honestly at the limits of life “under the sun”
Work, wealth and wisdom are good gifts but make poor gods
The book moves toward trust in God as the answer
It is a good book for people asking whether life has a purpose`),

songofsongs:mk('Song of Solomon: The Poetry of Love','A love song in the Bible','Song of Solomon 1–8','Song of Solomon 8:7',`
The best of songs|Song of Solomon 1:1|The title calls it the Song of Songs, meaning the finest of songs.
Longing and delight|Song of Solomon 1:2–4|Two lovers speak in turn, and a chorus of friends joins in.
A lily among thorns|Song of Solomon 2:1–3|They praise each other with pictures from gardens and orchards.
Winter is past|Song of Solomon 2:8–13|Spring arrives as a picture of love awakening.
A caution|Song of Solomon 2:7; 8:4|Love should not be stirred up or awakened before its time.
Searching in the night|Song of Solomon 3:1–5|She goes looking for the one she loves, and finds him.
The wedding procession|Song of Solomon 3:6–11|A royal carriage arrives for a wedding day.
A garden to cherish|Song of Solomon 4:12–5:1|Faithful marriage is pictured as a private garden, kept for one.
A dream of loss|Song of Solomon 5:2–8|He knocks, she delays, and he is gone. She searches again.
I am my beloved’s|Song of Solomon 6:3; 7:10|The lovers belong to each other.
Love is strong as death|Song of Solomon 8:6–7|Love burns like a flame, and many waters cannot put it out.`,
`The book celebrates married love as a gift from God
It is poetry, full of pictures from nature and gardens
Many Jewish and Christian readers have also seen it as a picture of God’s love for his people
The voices change between the woman, the man and their friends`),

hebrews:mk('Hebrews: Jesus Is Better','Why Christ is greater than all that came before','Hebrews 1–13','Hebrews 12:2',`
Better than the prophets|Hebrews 1:1–4|God spoke in many ways long ago and has now spoken by his Son.
Better than the angels|Hebrews 1:5–14|The Son is worshiped and rules, while angels serve.
A warning to listen|Hebrews 2:1–4|Pay careful attention, so that we do not drift away.
He shares our humanity|Hebrews 2:14–18|Jesus became like us, so he can help us when we are tempted.
Better than Moses|Hebrews 3:1–6|Moses was faithful as a servant, and Jesus is faithful as the Son over God’s house.
A rest for God’s people|Hebrews 4:1–11|God’s promised rest is still open, and we are told to enter it.
Our great high priest|Hebrews 4:14–16|Because Jesus understands our weakness, we may come to God’s throne with confidence.
A priest forever|Hebrews 7:1–28|Jesus is a priest like Melchizedek, whose priesthood does not end.
A better covenant|Hebrews 8:6–13|The new covenant promised by Jeremiah is now in place.
A better sacrifice|Hebrews 9:11–14; 10:10–14|Christ offered himself once for all, so the sacrifices no longer need to be repeated.
Heroes of faith|Hebrews 11:1–40|Faith is shown in the lives of Abel, Noah, Abraham, Moses and many others.
Run with endurance|Hebrews 12:1–3|Keep running the race with eyes on Jesus, who endured the cross.
Hold on together|Hebrews 10:24–25|Meet together, encourage one another and spur each other on to love and good works.`,
`Hebrews is a sermon written to people tempted to turn back
The word “better” runs through the book, showing Jesus as greater than prophets, angels, Moses and the priests
The warnings are balanced by strong encouragement
The book points readers to look steadily at Jesus`),

prison:mk('Paul’s Letters from Prison','Four letters written while Paul was held for the gospel','Ephesians, Philippians, Colossians, Philemon','Philippians 4:4',`
Where Paul wrote from|Acts 28:30–31|Paul spent two years in Rome under guard, welcoming visitors and teaching about Jesus.
Saved by grace|Ephesians 2:8–10|Salvation is a gift of God’s grace, received by faith and leading to good works.
One new people|Ephesians 2:14–22|Christ breaks down the wall between Jew and Gentile, and makes them one household.
Joy in chains|Philippians 1:12–14; 4:4–7|Even in prison Paul rejoices, and he teaches others to bring everything to God in prayer.
The mind of Christ|Philippians 2:5–11|Christ humbled himself to the cross and was lifted up by God.
Christ is supreme|Colossians 1:15–20|Christ is the image of the invisible God, over all creation and the head of the church.
Set your heart above|Colossians 3:1–4|Those raised with Christ are called to fix their hearts on things above.
A runaway slave|Philemon 8–21|Paul asks Philemon to welcome Onesimus back as a brother and not just a slave.
The messengers|Ephesians 6:21–22; Colossians 4:7–9|Tychicus carries the letters, and Onesimus travels with him.`,
`These letters were written from custody, most likely in Rome
Ephesians and Colossians show who Christ is and what the church is
Philippians is Paul’s most joyful letter, and Philemon is his most personal
Each one shows how the gospel changes ordinary relationships`),

pastoral:mk('The Pastoral Letters','Paul’s advice to Timothy and Titus','1 Timothy, 2 Timothy, Titus','2 Timothy 3:16',`
Paul and Timothy|2 Timothy 1:1–5|Timothy’s faith began with his mother Eunice and grandmother Lois.
Pray for everyone|1 Timothy 2:1–4|Paul urges prayers for all people, including those in authority.
Leaders and servants|1 Timothy 3:1–13; Titus 1:5–9|Character matters more than skill, and leaders should be above reproach.
Be an example|1 Timothy 4:12|Timothy should not let anyone look down on his youth, but set an example in speech, life and faith.
Godliness with contentment|1 Timothy 6:6–10|Contentment is great gain, and the love of money leads people astray.
Fan into flame|2 Timothy 1:6–7|God gives a spirit of power, love and self-control, not of fear.
Handle the word rightly|2 Timothy 2:15|Be a worker who does not need to be ashamed and who explains the truth correctly.
Scripture is God-breathed|2 Timothy 3:14–17|It is useful for teaching, correcting and training for good works.
Finishing the race|2 Timothy 4:6–8|Near the end of his life, Paul says he has fought the good fight and kept the faith.
Grace teaches us|Titus 2:11–14|God’s grace brings salvation and trains us to live self-controlled and upright lives.
Ready for good works|Titus 3:1–8|Believers are saved by God’s mercy and should be devoted to doing good.`,
`They are called “pastoral” because they guide church leaders
Timothy was in Ephesus and Titus in Crete (1 Timothy 1:3; Titus 1:5)
They stress sound teaching, steady character and practical goodness
2 Timothy is Paul’s last letter, written with the end of his life in view`),

thess:mk('Thessalonians: Waiting for the Lord','Two short letters to a young church','1 & 2 Thessalonians','1 Thessalonians 4:16–17',`
Faith, love and hope|1 Thessalonians 1:2–3|Paul thanks God for their work of faith, labor of love and steady hope.
A church that spread the word|1 Thessalonians 1:6–10|They turned from idols to serve the living God and to wait for his Son.
Gentle like a mother|1 Thessalonians 2:7–12|Paul cared for them like a nurse caring for her children, and like a father.
Timothy brings good news|1 Thessalonians 3:6–10|News of their faith and love encourages Paul in his own troubles.
Live to please God|1 Thessalonians 4:1–8|They are called to holiness in daily life.
Love and quiet work|1 Thessalonians 4:9–12|Keep loving one another, and live quietly and earn your own living.
The Lord’s return|1 Thessalonians 4:13–18|Believers who have died are not lost, and this brings comfort.
Be ready|1 Thessalonians 5:1–11|The day of the Lord comes like a thief, so stay awake and be self-controlled.
Short instructions|1 Thessalonians 5:16–24|Rejoice always, pray continually, and give thanks in all circumstances.
Do not be shaken|2 Thessalonians 2:1–3|Do not be alarmed by false reports that the day of the Lord has already come.
Stand firm|2 Thessalonians 2:13–17|Hold to the teachings Paul passed on, and trust God to strengthen them.
Keep working|2 Thessalonians 3:6–13|Those who can work should do so, and not live off others.`,
`These are among Paul’s earliest letters
Both speak about the return of Jesus, to comfort and to encourage readiness
Paul links hope for the future with everyday faithfulness
The church was young and under pressure, yet Paul thanks God for them`),

kingschr:mk('Kings and Chronicles Compared','One history, told in two ways','1 Kings – 2 Chronicles','2 Chronicles 7:14',`
Solomon builds the temple|1 Kings 6–8; 2 Chronicles 3–7|Both books give the temple a central place, ending with the glory of God filling the house.
The kingdom divides|1 Kings 12:1–24; 2 Chronicles 10|Rehoboam answers harshly, and the northern tribes follow Jeroboam.
Elijah at Mount Carmel|1 Kings 18:20–40|Elijah calls the people to choose between the Lord and Baal, and fire falls from heaven.
The fall of Samaria|2 Kings 17:1–23|The northern kingdom is taken by Assyria because the people ignored the Lord.
Hezekiah trusts God|2 Kings 18–19; 2 Chronicles 29–32|He cleanses the temple and prays when Assyria threatens Jerusalem.
Josiah finds the Book|2 Kings 22–23; 2 Chronicles 34–35|The law is found in the temple, and Josiah leads the people back to the covenant.
Jerusalem falls|2 Kings 25; 2 Chronicles 36:15–21|Babylon destroys the city and takes the people into exile.
A light for David’s line|2 Kings 25:27–30|The books end with the exiled king Jehoiachin shown kindness in Babylon.
Roots of the people|1 Chronicles 1–9|Chronicles begins with family lists that remind the returned exiles who they are.
A call to humble themselves|2 Chronicles 7:14|If God’s people humble themselves and pray, he promises to hear and heal their land.
A way home|2 Chronicles 36:22–23|Chronicles ends with the decree of Cyrus, inviting the exiles to go back and rebuild.`,
`Kings explains why the kingdoms fell, judging each king by faithfulness to the Lord
Chronicles retells the story for people who have returned, focusing on David’s line, the temple and worship
Reading both together gives the fuller picture
Both end with exile and a note of hope`),

elijah:mk('Elijah and Elisha','Two prophets among the kings','1 Kings 17 – 2 Kings 13','1 Kings 19:12',`
Elijah announces a drought|1 Kings 17:1|Elijah tells King Ahab that there will be no rain until he says so.
Fed by ravens|1 Kings 17:2–6|God provides for Elijah by the brook Cherith.
The widow’s flour and oil|1 Kings 17:8–24|Elijah stays with a widow whose supplies never run out, and her son is restored to life.
Fire on Carmel|1 Kings 18:20–40|On Mount Carmel the people see that the Lord is God.
A gentle whisper|1 Kings 19:9–18|At Mount Horeb God speaks to the discouraged prophet in a quiet voice, not in wind, quake or fire.
Naboth’s vineyard|1 Kings 21|Ahab and Jezebel take a man’s vineyard unjustly, and Elijah confronts them.
A chariot of fire|2 Kings 2:1–12|Elijah is taken up to heaven in a whirlwind.
Elisha takes the cloak|2 Kings 2:13–15|Elisha picks up Elijah’s cloak and carries on his work.
The widow’s oil|2 Kings 4:1–7|A widow’s small jar of oil fills every vessel she can borrow.
A son restored|2 Kings 4:8–37|A woman who showed hospitality to Elisha receives a son, and later he is raised.
Naaman is healed|2 Kings 5:1–19|A commander from Syria washes in the Jordan and is cleansed.
Horses and chariots of fire|2 Kings 6:8–23|Elisha’s servant sees that “those with us are more than those with them.”`,
`Elijah and Elisha speak for God to a nation that has turned to Baal
Their stories show God’s care for the poor, the foreigner and the discouraged
God is shown as a God of power and of gentleness
Jesus mentions both prophets (Luke 4:25–27)`)
};
const AT={10:['elijah','kingschr'],11:['elijah','kingschr'],12:['kingschr'],13:['kingschr'],19:['proverbs'],20:['ecclesiastes'],21:['songofsongs'],22:['isaiah'],23:['jeremiah'],24:['lamentations'],25:['ezekiel'],27:['minor'],28:['minor'],29:['minor'],30:['minor'],31:['minor'],32:['minor'],33:['minor'],34:['minor'],35:['minor'],36:['minor'],37:['minor'],38:['minor'],48:['prison'],49:['prison'],50:['prison'],56:['prison'],51:['thess'],52:['thess'],53:['pastoral'],54:['pastoral'],55:['pastoral'],57:['hebrews']};
if(window.BKG){Object.assign(window.BKG.CARDS,C);const a=window.BKG.AT=window.BKG.AT||{};for(const k in AT)a[k]=(a[k]||[]).concat(AT[k].filter(x=>!(a[k]||[]).includes(x)))}
})();