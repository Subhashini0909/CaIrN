/* More study cards, attached to the books where they help. Same format as bkx3/bkx4. Tiles: Title|Reference|Text. Original wording. */
(function(){
const mk=(t,s,r,v,tiles,keys)=>({t,s,r,v,it:tiles.trim().split('\n').map(l=>{const p=l.split('|');return[p[0],p[1],p.slice(2).join('|')]}),k:keys.trim().split('\n')});
const C={
psalms:mk('The Psalms by Type','Words for every mood','Psalms 1–150','Psalms 119:105',`
Praise|Psalms 150|Everything that has breath is called to praise the Lord with music and voice.
Thanksgiving|Psalms 100|Come into his presence with thanks; the Lord is good and faithful to every generation.
Trust|Psalms 23|The Lord is a shepherd who guides, protects and stays close, even in the darkest valley.
Lament|Psalms 13|An honest cry of “How long?” that turns from complaint to trust.
Repentance|Psalms 51|David asks for mercy and a clean heart after his sin.
Wisdom|Psalms 1|Two paths: the one who delights in God’s word, and the way of the wicked.
Royal and Messianic|Psalms 2|The Lord’s chosen king. Psalms 110 also pictures a king and priest, quoted of Jesus in the New Testament.
Creation|Psalms 8|What are people that God cares for them? The majesty of God in the heavens.
Israel’s story|Psalms 78|Retells God’s dealings so the next generation will trust him and not forget.
Pilgrim songs|Psalms 120–134|The Songs of Ascents, sung on the way up to Jerusalem; they include Psalms 121 and 133.
Exile|Psalms 137|Grief by the rivers of Babylon, remembering Jerusalem.
Suffering and rescue|Psalms 22|Begins with “My God, my God, why have you forsaken me?”, which Jesus spoke on the cross.`,
`The Psalms are five books: 1–41, 42–72, 73–89, 90–106 and 107–150
They teach us to bring every feeling to God honestly
Many Psalms look ahead to Jesus, and the New Testament quotes them often
Most lament Psalms end with trust or praise`),
proverbs:mk('The Proverbs by Theme','Practical wisdom for daily life','Proverbs 1–31','Proverbs 3:5',`
Fear of the Lord|Proverbs 1:7|Respect for God is where knowledge begins.
Trust God|Proverbs 3:5–6|Trust with all your heart and he will make your paths straight.
Guard your heart|Proverbs 4:23|Everything in life flows from it.
Words|Proverbs 18:21|The tongue has the power of life and death. A gentle answer turns away anger (15:1).
Work|Proverbs 6:6–11|Learn from the ant. Laziness leads to need.
Money and generosity|Proverbs 11:24–25|The generous person is refreshed. Honour the Lord with your wealth (3:9–10).
Friends|Proverbs 17:17|A friend loves at all times. Iron sharpens iron (27:17).
Pride and humility|Proverbs 16:18|Pride comes before a fall.
Anger|Proverbs 15:18|A hot temper stirs up conflict; a patient person calms a quarrel.
Advice|Proverbs 15:22|Plans fail without counsel, but succeed with many advisers.
Children and family|Proverbs 22:6|Train up a child in the way he should go.
Honesty|Proverbs 12:22|The Lord detests lying lips but delights in those who are truthful.
Justice for the poor|Proverbs 31:8–9|Speak up for those who cannot speak for themselves.
A woman of strength|Proverbs 31:10–31|A portrait of wisdom lived out: capable, generous and wise.`,
`Wisdom is skill for living, and it begins with God
Proverbs are general truths, not promises for every case
Wisdom is pictured as a woman calling in the street (Proverbs 1, 8, 9)
Jesus is called the wisdom of God (1 Corinthians 1:24)`),
prophets:mk('The Prophets of Israel','Messengers who called God’s people back','Isaiah to Malachi','2 Peter 1:21',`
Isaiah|Isaiah 6|Prophet in Judah; sees God’s holiness and speaks of judgment and comfort. Isaiah 53 describes the suffering servant.
Jeremiah|Jeremiah 31:31–34|Weeps over Judah’s sin and promises a new covenant written on the heart.
Lamentations|Lamentations 3:22–23|Poems of grief over Jerusalem, with hope in God’s steady love.
Ezekiel|Ezekiel 37|A prophet among the exiles; sees dry bones live again by God’s breath.
Daniel|Daniel 6|A faithful servant in Babylon and Persia who trusts God under pressure.
Hosea|Hosea 11|God’s faithful love for an unfaithful people, pictured in Hosea’s own marriage.
Joel|Joel 2:28–29|A locust plague becomes a call to return, with a promise of God’s Spirit for all.
Amos|Amos 5:24|A shepherd who calls for justice that rolls like a river.
Obadiah|Obadiah 1|Warns Edom against pride and cruelty to its brother nation.
Jonah|Jonah 4|Sent to Nineveh; God’s mercy reaches even Israel’s enemies.
Micah|Micah 5:2|Warns of judgment, promises a ruler from Bethlehem, and asks what the Lord requires (6:8).
Nahum|Nahum 1:7|The Lord is a refuge; Nineveh’s power will fall.
Habakkuk|Habakkuk 2:4|Asks hard questions and learns that the righteous live by faith.
Zephaniah|Zephaniah 3:17|Warns of the day of the Lord and pictures God rejoicing over his people with singing.
Haggai|Haggai 1:7–8|Calls the returned exiles to rebuild God’s house first.
Zechariah|Zechariah 9:9|Visions of encouragement, and a humble king riding on a donkey.
Malachi|Malachi 3:1|Calls people back to God and promises a messenger to prepare the way.`,
`Prophets speak for God: they warn, correct and promise
They call people back to the covenant, not only predict the future
Many wrote before the exile, some during it, and some after the return
Their hope points forward to Jesus`),
daniel:mk('Daniel’s Stories and Visions','God rules every kingdom','Daniel 1–12','Daniel 2:21',`
Faithful in Babylon|Daniel 1|Daniel and three friends refuse the king’s food and God gives them wisdom.
The statue|Daniel 2|Nebuchadnezzar dreams of a statue of four materials; a stone cut without hands becomes a mountain.
The fiery furnace|Daniel 3|Three friends refuse to bow to an image and are rescued from the fire.
The tree|Daniel 4|The king is humbled until he acknowledges that heaven rules.
The writing on the wall|Daniel 5|Belshazzar’s feast ends when a hand writes his kingdom’s end.
The lions’ den|Daniel 6|Daniel keeps praying and God shuts the lions’ mouths.
Four beasts|Daniel 7|Four beasts rise from the sea; the Ancient of Days gives dominion to one like a son of man.
The ram and the goat|Daniel 8|A vision of two kingdoms, ram and goat, and a great conflict.
Daniel’s prayer|Daniel 9|Daniel confesses Israel’s sin, and Gabriel brings the vision of seventy weeks.
The final vision|Daniel 10–12|Spiritual conflict, a time of trouble, and the promise that many who sleep will rise (12:2).`,
`God is sovereign over kings and empires
Faithfulness may cost, but God is with his people
Chapters 1–6 are stories; chapters 7–12 are visions
Interpreters differ on details of the visions; the main message is that God’s kingdom wins`),
iam:mk('The “I AM” Sayings of Jesus','Who Jesus says he is','John 6–15','John 14:6',`
I am the bread of life|John 6:35|Whoever comes to him will never go hungry.
I am the light of the world|John 8:12|Whoever follows him will not walk in darkness.
Before Abraham was, I am|John 8:58|Jesus takes the divine name of Exodus 3:14 for himself.
I am the door|John 10:7–9|Whoever enters through him will be saved.
I am the good shepherd|John 10:11–14|He lays down his life for the sheep.
I am the resurrection and the life|John 11:25–26|Whoever believes in him will live, even though they die.
I am the way, the truth and the life|John 14:6|No one comes to the Father except through him.
I am the true vine|John 15:1–5|Branches that stay in him bear fruit; apart from him they can do nothing.`,
`Each saying uses an everyday picture to show who Jesus is
“I am” echoes the name God gave Moses (Exodus 3:14)
Most are spoken to people who need him: the hungry, the blind, the lost, the grieving
John wrote so that we might believe (John 20:31)`),
gifts:mk('Spiritual Gifts and One Body','Different gifts, one Spirit','1 Corinthians 12; Romans 12','1 Corinthians 12:7',`
One Spirit, many gifts|1 Corinthians 12:4–7|Different gifts, service and activities, all from the same God, for the common good.
Wisdom and knowledge|1 Corinthians 12:8|A message of wisdom and a message of knowledge.
Faith and healing|1 Corinthians 12:9|Special faith, and gifts of healing.
Miracles and prophecy|1 Corinthians 12:10|Miraculous works, and speaking God’s message.
Discernment|1 Corinthians 12:10|Telling the difference between spirits.
Tongues and interpretation|1 Corinthians 12:10|Speaking in other languages and explaining them.
One body, many parts|1 Corinthians 12:12–27|Each member matters; no one can say “I do not need you.”
Prophecy, serving, teaching|Romans 12:6–8|Use each gift according to the grace given.
Encouraging, giving, leading, mercy|Romans 12:8|Do it with generosity, diligence and cheerfulness.
The most excellent way|1 Corinthians 13|Gifts without love are nothing.`,
`Gifts come from God, not from our own effort
They are given for the good of others, not for pride
The church is one body with many parts
Love is the way gifts are used well`),
faith:mk('Heroes of Faith','Hebrews 11 and the great crowd of witnesses','Hebrews 11–12','Hebrews 11:1',`
Faith defined|Hebrews 11:1|Being sure of what we hope for and certain of what we do not see.
Abel|Hebrews 11:4|Offered a better sacrifice by faith.
Enoch|Hebrews 11:5|Walked with God and was taken up.
Noah|Hebrews 11:7|Built an ark in holy fear, trusting God’s warning.
Abraham|Hebrews 11:8–19|Went out not knowing where, and offered Isaac, trusting God could raise the dead.
Sarah|Hebrews 11:11|Counted God faithful to keep his promise.
Isaac, Jacob and Joseph|Hebrews 11:20–22|Blessed the next generation and looked ahead to God’s promises.
Moses|Hebrews 11:23–29|Chose God’s people over Egypt’s treasures and led them through the sea.
Rahab|Hebrews 11:31|Welcomed the spies and was spared when Jericho fell.
Judges, David, Samuel, prophets|Hebrews 11:32–34|Conquered kingdoms, shut lions’ mouths and found strength in weakness.
Those who suffered|Hebrews 11:35–38|Some endured torture and loss and the world was not worthy of them.
Looking to Jesus|Hebrews 12:1–2|Run with endurance, keeping our eyes on Jesus, the founder and finisher of faith.`,
`Faith trusts God’s word before the outcome is seen
All of these were flawed and still counted as faithful
They looked ahead to something better, which has come in Christ
We run our race in the midst of this crowd of witnesses`),
conquest:mk('The Conquest and Division of the Land','Israel enters Canaan','Joshua 1–24','Joshua 1:9',`
Commissioned|Joshua 1|God tells Joshua to be strong and courageous and to meditate on the law.
Rahab and the spies|Joshua 2|Rahab hides the spies and is spared.
Crossing the Jordan|Joshua 3–4|The priests carry the ark into the river, and twelve stones are set up as a memorial.
Passover at Gilgal|Joshua 5|The men are circumcised, Passover is kept and the manna stops.
Jericho|Joshua 6|The walls fall after seven days of marching.
Achan and Ai|Joshua 7–8|Sin in the camp brings defeat; repentance leads to victory.
Gibeon|Joshua 9|The Gibeonites trick Israel into a treaty.
Southern and northern campaigns|Joshua 10–11|Israel wins at Gibeon when the sun stands still, then defeats the northern kings.
The land divided|Joshua 13–21|Land is shared among the tribes, with cities of refuge and towns for the Levites.
Farewell and covenant|Joshua 23–24|Joshua calls Israel to choose whom they will serve.`,
`God keeps his promise of the land
Obedience matters: Jericho shows faith, Ai shows the cost of sin
The land is given as a gift, shared among the tribes
Joshua ends by calling for a lasting choice`),
return:mk('Return from Exile','Rebuilding the temple and the wall','Ezra 1–10; Nehemiah 1–13','Nehemiah 8:10',`
Cyrus’s decree|Ezra 1:1–4|God moves a Persian king to let the exiles go home and rebuild the temple.
The first return|Ezra 2|A long list of families returns with Zerubbabel and Jeshua.
Altar and foundation|Ezra 3|The altar is rebuilt and the temple foundation laid with weeping and joy.
Opposition|Ezra 4|Local rivals discourage the builders and the work stalls.
Temple finished|Ezra 6|The house is completed and dedicated; Passover is kept.
Ezra arrives|Ezra 7–8|A scribe who studied God’s law leads another group back.
Nehemiah’s prayer|Nehemiah 1–2|Nehemiah prays, asks the king for leave and inspects Jerusalem’s broken wall.
The wall rebuilt|Nehemiah 3–6|Families each build a section despite threats, finishing in 52 days.
The law read|Nehemiah 8|Ezra reads the law, the people weep, and are told the joy of the Lord is their strength.
Confession and covenant|Nehemiah 9–10|The people confess and promise to follow God’s law.`,
`God moves kings to keep his promises
Rebuilding takes prayer and hard work together
Worship and God’s word come before everything else
Opposition does not stop God’s plan`),
esther:mk('The Story of Esther','For such a time as this','Esther 1–10','Esther 4:14',`
Vashti deposed|Esther 1|A royal banquet ends when Queen Vashti refuses the king’s summons.
Esther becomes queen|Esther 2|Esther, a Jewish orphan raised by Mordecai, is chosen as queen.
Haman’s plot|Esther 3|Haman is angered by Mordecai and gets an edict to destroy the Jews.
Mordecai’s plea|Esther 4|Mordecai asks Esther to act: “for such a time as this.” She asks for fasting.
Esther’s banquets|Esther 5|She approaches the king unsummoned and invites him and Haman to dinner.
The sleepless night|Esther 6|The king reads the record, learns of Mordecai’s loyalty and honours him.
Haman exposed|Esther 7|Esther names Haman, and he is hanged on his own gallows.
A new edict|Esther 8|The Jews are permitted to defend themselves.
Purim|Esther 9|The deliverance becomes an annual feast.`,
`God’s name is never mentioned, but his care is seen throughout
Courage means acting when the moment comes
Pride and plots often undo themselves
Purim is still celebrated to remember the rescue`),
job:mk('The Story of Job','Suffering, friends and God’s answer','Job 1–42','Job 19:25',`
Job’s integrity|Job 1:1–5|A blameless, wealthy man who fears God.
The test|Job 1:6–2:10|Job loses family and health but does not curse God.
The three friends|Job 2:11–13|They sit in silence with him for seven days.
Job’s lament|Job 3|Job wishes he had never been born.
The dialogues|Job 4–27|His friends say suffering must come from sin; Job protests his innocence.
Where is wisdom?|Job 28|Wisdom cannot be bought; the fear of the Lord is wisdom.
Job’s final defense|Job 29–31|Job recalls his past and asks to be heard by God.
Elihu|Job 32–37|A younger man speaks of God’s greatness.
God answers|Job 38–41|The Lord speaks from the whirlwind, pointing to creation.
Restored|Job 42|Job repents; God rebukes the friends and restores Job.`,
`Suffering is not always punishment for sin
Honest questions are allowed, but God’s wisdom is beyond ours
God does not explain, but he comes
Job’s hope is a living Redeemer (Job 19:25)`),
ruth:mk('The Story of Ruth','Loyalty, kindness and redemption','Ruth 1–4','Ruth 1:16',`
Loss in Moab|Ruth 1:1–5|Famine takes Naomi to Moab, where her husband and sons die.
Ruth’s vow|Ruth 1:16–17|“Your people will be my people and your God my God.”
Gleaning|Ruth 2|Ruth gathers grain in Boaz’s field and finds his protection.
The threshing floor|Ruth 3|Ruth asks Boaz to act as redeemer.
The city gate|Ruth 4:1–12|Boaz settles the matter before the elders.
A new family|Ruth 4:13–17|Ruth bears Obed, grandfather of David.
The line of David|Ruth 4:18–22|The genealogy leads to David (and in Matthew 1:5, to Jesus).`,
`Faithful love crosses boundaries
God works through ordinary acts of kindness
A foreign woman joins the line of David and Jesus
The kinsman redeemer pictures Christ`),
patriarchs:mk('The Patriarchs','Abraham, Isaac, Jacob and Joseph','Genesis 12–50','Genesis 12:2',`
Abraham is called|Genesis 12:1–9|God calls Abram to leave home with a promise of a great nation.
The covenant|Genesis 15; 17|God promises descendants and the land and gives the sign of circumcision.
Isaac is born|Genesis 21|The promised son arrives when Abraham is 100 and Sarah is old.
Isaac is offered|Genesis 22|Abraham trusts God; God provides a ram.
Rebekah|Genesis 24|Isaac’s wife is found by Abraham’s servant.
Jacob and Esau|Genesis 25–27|Twin brothers struggle over birthright and blessing.
Jacob’s dream|Genesis 28|At Bethel God repeats the promise.
Jacob’s family|Genesis 29–31|He serves Laban, marries Leah and Rachel and returns home with a family.
Wrestling at Peniel|Genesis 32|Jacob wrestles with God and is renamed Israel.
Joseph sold|Genesis 37|Joseph’s brothers sell him into slavery.
Joseph in Egypt|Genesis 39–41|From prison to second in command.
Reunion|Genesis 42–45|Joseph forgives his brothers and the family comes to Egypt.
Jacob’s blessings|Genesis 48–49|Jacob blesses Joseph’s sons and the twelve tribes.`,
`God keeps his promise to a flawed family
Faith grows through failure and waiting
God turns evil to good (Genesis 50:20)
The promise points to a coming offspring`),
david:mk('The Life of David','Shepherd, warrior, king and sinner','1 Samuel 16 – 2 Samuel 24','1 Samuel 16:7',`
Anointed|1 Samuel 16|Samuel anoints David; God looks at the heart.
Goliath|1 Samuel 17|David defeats the giant with a sling and trust in the Lord.
Fugitive|1 Samuel 18–26|Saul’s jealousy drives David to the wilderness, but David spares Saul.
King of Judah|2 Samuel 2|After Saul dies, David is made king over Judah at Hebron.
King of Israel|2 Samuel 5|All Israel anoints him; he takes Jerusalem.
The ark|2 Samuel 6|The ark is brought to Jerusalem amid worship.
The covenant|2 Samuel 7|God promises David an everlasting house and throne.
Bathsheba|2 Samuel 11–12|David’s adultery and murder; Nathan confronts him and he repents.
Absalom’s rebellion|2 Samuel 15–18|His son rebels and David flees Jerusalem.
Last words|2 Samuel 23:1–7|David’s final song about a righteous ruler.`,
`David was called a man after God’s own heart (Acts 13:22)
He sinned deeply and repented honestly
God’s promise to David leads to Jesus
Many Psalms come from his life`),
solomon:mk('Solomon and the Temple','Wisdom, worship and decline','1 Kings 3–11','1 Kings 8:27',`
A request for wisdom|1 Kings 3:1–15|Solomon asks for an understanding heart and God gives him wisdom and more.
Two women|1 Kings 3:16–28|His judgment shows wisdom and justice.
Preparing the temple|1 Kings 5|Treaty with Hiram of Tyre for timber and craftsmen.
Building the temple|1 Kings 6–7|The temple is built over seven years.
The ark brought in|1 Kings 8:1–11|The glory of the Lord fills the house.
Dedication prayer|1 Kings 8:12–61|Solomon prays that God would hear when people turn to him there.
God’s warning|1 Kings 9:1–9|Obey, and the house stands; turn away, and it will be rejected.
The Queen of Sheba|1 Kings 10|She visits and sees his wisdom and wealth.
Drifting away|1 Kings 11|His foreign wives turn his heart toward other gods.`,
`Wisdom is a gift, but it has to be kept up
The temple shows God dwelling with his people
Success can lead to compromise
The divided kingdom follows his failure`),
beatitudes:mk('The Beatitudes','Blessings of the kingdom','Matthew 5:3–12','Matthew 5:3',`
Poor in spirit|Matthew 5:3|Theirs is the kingdom of heaven.
Those who mourn|Matthew 5:4|They will be comforted.
The meek|Matthew 5:5|They will inherit the earth.
Hunger and thirst for righteousness|Matthew 5:6|They will be filled.
The merciful|Matthew 5:7|They will be shown mercy.
The pure in heart|Matthew 5:8|They will see God.
The peacemakers|Matthew 5:9|They will be called children of God.
Persecuted for righteousness|Matthew 5:10|Theirs is the kingdom of heaven.
Insulted because of Jesus|Matthew 5:11–12|Rejoice; their reward is great in heaven.`,
`These are the opening of the Sermon on the Mount (Matthew 5–7)
They describe the character of citizens of the kingdom
God’s blessing often reverses the world’s ideas
Each promise is given now and kept fully later`),
passion:mk('The Last Week of Jesus','From Jerusalem to the empty tomb','Matthew 21–28','Mark 10:45',`
Entering Jerusalem|Matthew 21:1–11|Crowds welcome Jesus as the Son of David.
Cleansing the temple|Matthew 21:12–17|He drives out the traders and heals the blind and lame.
Teaching and warnings|Matthew 22–25|Debates, parables and the Olivet discourse.
Anointed at Bethany|Matthew 26:6–13|A woman pours costly perfume on Jesus.
The Last Supper|Matthew 26:17–30|Jesus shares bread and cup and points to his covenant blood.
Gethsemane|Matthew 26:36–46|He prays in anguish: “not my will, but yours.”
Arrest and trials|Matthew 26:47–27:26|Betrayed by Judas, tried by the council and Pilate.
Crucifixion|Matthew 27:27–56|Jesus is crucified and dies.
Burial|Matthew 27:57–66|Joseph of Arimathea buries him; the tomb is sealed.
The empty tomb|Matthew 28:1–10|The women find the tomb empty and meet the risen Jesus.
The Great Commission|Matthew 28:16–20|He sends the eleven to make disciples of all nations.`,
`Jesus walks toward the cross knowingly and willingly
He gave his life as a ransom for many
The resurrection confirms who he is
The Gospels give more space to this week than to any other`),
apostles:mk('The Twelve Apostles','Chosen to be with Jesus','Matthew 10:2–4','Mark 3:14',`
Simon Peter|Matthew 16:16|First to confess Jesus as the Christ; denied him and was restored (John 21).
Andrew|John 1:40–42|Brought his brother Peter to Jesus.
James son of Zebedee|Acts 12:2|One of the inner three; the first apostle to be martyred.
John|John 13:23|Another of the inner three, close to Jesus; traditionally the author of John.
Philip|John 1:45–46|Invited Nathanael with “Come and see.”
Bartholomew|John 1:47–49|Usually identified with Nathanael.
Thomas|John 20:28|Doubted, then declared “My Lord and my God!”
Matthew|Matthew 9:9|A tax collector called to follow Jesus.
James son of Alphaeus|Matthew 10:3|Named in all the lists; little else is recorded.
Thaddaeus|Luke 6:16|Also called Judas son of James.
Simon the Zealot|Luke 6:15|Probably a former member of a nationalist movement.
Judas Iscariot|Matthew 26:14–16|Betrayed Jesus; replaced by Matthias (Acts 1:26).`,
`Jesus chose ordinary, flawed people
They were called to be with him and then sent out
After the resurrection they became bold witnesses
Their teaching became the foundation of the church (Ephesians 2:20)`),
church:mk('The Spread of the Gospel','Jerusalem, Judea, Samaria, the ends of the earth','Acts 1–28','Acts 1:8',`
Waiting and ascension|Acts 1|Jesus promises the Spirit and ascends.
Pentecost|Acts 2|The Spirit comes, Peter preaches and about three thousand believe.
The first church|Acts 2:42–47|They devote themselves to teaching, fellowship, bread and prayer.
Boldness under pressure|Acts 3–5|Peter and John heal, are arrested and keep preaching.
Stephen|Acts 6–7|The first martyr; a young man named Saul watches.
Samaria|Acts 8|Philip preaches; the gospel crosses a cultural line.
Saul’s conversion|Acts 9|Jesus meets the persecutor on the road to Damascus.
Cornelius|Acts 10–11|Peter sees that the gospel is for the Gentiles.
Antioch|Acts 11:19–26|Believers are first called Christians; Barnabas brings Saul.
The Jerusalem council|Acts 15|The church agrees that Gentiles are saved by grace.
Paul’s journeys|Acts 13–21|Churches are planted across Asia Minor and Greece.
Paul in Rome|Acts 28|The book ends with Paul preaching openly under guard.`,
`Acts 1:8 gives the outline: Jerusalem, Judea and Samaria, then the world
The Holy Spirit empowers the witnesses
The gospel crosses every barrier
Opposition often spreads the message`),
romans:mk('The Road to Salvation in Romans','The gospel in a few verses','Romans 1–12','Romans 5:8',`
The gospel’s power|Romans 1:16|It is God’s power for salvation to everyone who believes.
All have sinned|Romans 3:23|Everyone falls short of God’s glory.
The cost of sin|Romans 6:23|The wages of sin is death, but God’s gift is eternal life in Christ.
God’s love shown|Romans 5:8|While we were still sinners, Christ died for us.
Made right by faith|Romans 5:1|We have peace with God through faith.
Confess and believe|Romans 10:9–10|Confess Jesus as Lord and believe God raised him.
Call on the Lord|Romans 10:13|Everyone who calls on the name of the Lord will be saved.
No condemnation|Romans 8:1|Those in Christ Jesus are not condemned.
Nothing separates us|Romans 8:38–39|Nothing can separate us from God’s love in Christ.
A living sacrifice|Romans 12:1–2|Respond with a life offered to God and a renewed mind.`,
`Salvation is a gift received by faith
The same grace that saves also transforms
God’s love is the foundation
These verses are often called the Roman Road`),
love:mk('What Love Is','The love chapter','1 Corinthians 13','1 Corinthians 13:13',`
Without love|1 Corinthians 13:1–3|Gifts, knowledge and sacrifice mean nothing without love.
Patient and kind|1 Corinthians 13:4|Love is patient and kind.
Not envious or boastful|1 Corinthians 13:4|It does not envy or boast.
Not proud or rude|1 Corinthians 13:5|It is not proud, rude or self-seeking.
Not easily angered|1 Corinthians 13:5|It keeps no record of wrongs.
Truth|1 Corinthians 13:6|It does not delight in evil but rejoices in truth.
Always|1 Corinthians 13:7|It always protects, trusts, hopes and perseveres.
Never fails|1 Corinthians 13:8–12|Gifts will pass, but love lasts.
Faith, hope and love|1 Corinthians 13:13|The greatest of these is love.`,
`Written to a gifted but divided church
Love is described in what it does, not how it feels
It is how all gifts should be used
It reflects God’s own love`),
pletters:mk('Paul’s Letters at a Glance','Thirteen letters to churches and co-workers','Romans to Philemon','2 Timothy 3:16',`
Romans|Romans 1:16–17|To Rome: righteousness by faith.
1 Corinthians|1 Corinthians 15|To Corinth: order, love and the resurrection.
2 Corinthians|2 Corinthians 12:9|Ministry in weakness and God’s comfort.
Galatians|Galatians 2:16|Grace, not law, makes us right with God.
Ephesians|Ephesians 2:8–9|Saved by grace; one church in Christ.
Philippians|Philippians 4:4|Joy and humility in Christ, written from prison.
Colossians|Colossians 1:15–20|Christ is supreme over all.
1 Thessalonians|1 Thessalonians 4:13–18|Hope for those who have died and Christ’s return.
2 Thessalonians|2 Thessalonians 3:6–13|Stand firm and keep working.
1 Timothy|1 Timothy 3|Instructions for church leaders.
2 Timothy|2 Timothy 4:7|Paul’s last letter: finish the race.
Titus|Titus 2:11–14|Grace teaches us to live well.
Philemon|Philemon 1:15–16|Receive Onesimus as a brother.`,
`Paul wrote to real churches facing real situations
Letters to churches: Romans to 2 Thessalonians
Letters to individuals: 1 Timothy, 2 Timothy, Titus and Philemon
Each letter begins with grace and peace`),
tests:mk('Tests of True Faith in 1 John','How to know that we know him','1 John 1–5','1 John 5:13',`
Walk in the light|1 John 1:5–7|Fellowship with God shows in how we live.
Confess sin|1 John 1:8–10|If we confess, he forgives and cleanses.
Obey his commands|1 John 2:3–6|Knowing him means walking as Jesus walked.
Love other believers|1 John 2:9–11|Hatred is darkness; love is light.
Do not love the world|1 John 2:15–17|The world’s desires pass away.
Hold to the truth about Jesus|1 John 2:22–23|Deny the Son and you deny the Father.
Love in action|1 John 3:16–18|Love is shown by sacrifice, not just words.
Test the spirits|1 John 4:1–3|Check whether teaching confesses Jesus.
God is love|1 John 4:7–12|Love comes from God.
Believing and overcoming|1 John 5:1–5|Everyone born of God overcomes the world by faith.
Assurance|1 John 5:11–13|Written so that you may know you have eternal life.`,
`Truth, obedience and love are the three tests
Assurance rests on Christ, not on our feelings
Love is the clearest sign of new life
John writes to give confidence`),
revelation:mk('The Visions of Revelation','What John sees','Revelation 4–22','Revelation 21:5',`
The throne room|Revelation 4–5|God on the throne and the Lamb who is worthy to open the scroll.
The seven seals|Revelation 6–8:1|Judgments follow as the seals are opened.
The seven trumpets|Revelation 8:2–11:19|Trumpet judgments and a call to repent.
The woman, dragon and beast|Revelation 12–13|A conflict between God’s people and the forces of evil.
The Lamb and the 144,000|Revelation 14|Redeemed with the Lamb and warnings of coming judgment.
The seven bowls|Revelation 15–16|The final judgments.
Babylon falls|Revelation 17–18|The great city of pride and wealth is judged.
The return of Christ|Revelation 19|The rider on the white horse; the wedding supper of the Lamb.
The thousand years|Revelation 20|Satan bound, final judgment and the great white throne.
The new creation|Revelation 21–22|A new heaven and earth where God lives with his people.`,
`Christ wins and evil does not last
Interpreters differ on the timing and meaning of some visions
Worship is central: the book is full of songs
It ends with the invitation “Come” and the promise “I am coming soon”`),
james:mk('Faith in Action','Living what we believe','James 1–5','James 1:22',`
Trials|James 1:2–4|Joy in trials because testing builds endurance.
Ask for wisdom|James 1:5|God gives generously to those who ask.
Quick to listen|James 1:19–20|Be slow to speak and slow to anger.
Doers of the word|James 1:22–25|Do not only hear; do what it says.
No favouritism|James 2:1–13|Do not honour the rich over the poor.
Faith and works|James 2:14–26|Faith without works is dead.
The tongue|James 3:1–12|A small part that sets a great fire.
Wisdom from above|James 3:13–18|Pure, peaceable and full of mercy.
Submit to God|James 4:1–10|Resist the devil and draw near to God.
Prayer|James 5:13–18|The prayer of a righteous person has great power.`,
`Real faith shows itself in action
James and Paul agree: faith that is alive produces works
Words matter
Wisdom is practical`),
journey:mk('From Egypt to the Promised Land','The wilderness route','Exodus 12 – Joshua 3','Exodus 19:4',`
Leaving Egypt|Exodus 12:37–42|Israel leaves Rameses after the first Passover.
The Red Sea|Exodus 14|God parts the sea, and Egypt’s army is destroyed.
Bitter water at Marah|Exodus 15:22–27|The water is made sweet; then they reach Elim.
Manna and quail|Exodus 16|Bread from heaven for forty years.
Water from the rock|Exodus 17:1–7|At Rephidim God gives water, and Joshua fights Amalek.
Mount Sinai|Exodus 19–24|The covenant and the law are given.
The golden calf|Exodus 32|Israel makes an idol and Moses intercedes.
The tabernacle|Exodus 35–40|The tent of meeting is built, and God’s glory fills it.
Kadesh and the spies|Numbers 13–14|Unbelief at the border leads to forty years of wandering.
Toward Moab|Numbers 20–25|Moses strikes the rock, Aaron dies and the people reach the plains of Moab.
Moses’ farewell|Deuteronomy 31–34|Moses sees the land from Nebo and dies.
Crossing the Jordan|Joshua 3|A new generation enters the land.`,
`Exact locations of some stops are debated
God provided every need on the way
The journey exposed their hearts
God’s presence went with them`),
messiah:mk('Promises About the Messiah','Prophecy and fulfilment','Genesis to Malachi','Luke 24:27',`
The offspring of the woman|Genesis 3:15|A promised one will crush the serpent’s head.
A blessing for all nations|Genesis 12:3|Through Abraham’s family all peoples will be blessed (Galatians 3:16).
The ruler from Judah|Genesis 49:10|The sceptre will not leave Judah.
A prophet like Moses|Deuteronomy 18:15|God will raise up a prophet to listen to (Acts 3:22).
An everlasting throne|2 Samuel 7:12–16|David’s son will reign forever.
Pierced and forsaken|Psalms 22|Words and scenes echoed at the cross.
Not left in the grave|Psalms 16:10|God will not abandon his holy one to decay (Acts 2:31).
Born of a virgin|Isaiah 7:14|Immanuel, God with us (Matthew 1:23).
A child is given|Isaiah 9:6–7|Wonderful Counsellor, Mighty God, Prince of Peace.
The suffering servant|Isaiah 53|Pierced for our transgressions and bearing our sins.
A new covenant|Jeremiah 31:31–34|God will write his law on hearts and forgive sins.
Born in Bethlehem|Micah 5:2|A ruler from ancient times.
A humble king|Zechariah 9:9|Riding on a donkey (Matthew 21:5).
The messenger|Malachi 3:1|One will prepare the way (Mark 1:2).`,
`Jesus said the Scriptures speak about him (Luke 24:27)
The promises build slowly across the Old Testament
Many were fulfilled in his birth, life, death and resurrection
Others await his return`),
peter:mk('Hope in Suffering','A living hope for believers under pressure','1 Peter 1–5','1 Peter 5:7',`
A living hope|1 Peter 1:3–5|New birth into a hope that cannot fade, kept in heaven.
Be holy|1 Peter 1:13–16|Live as God’s obedient children, as he is holy.
Living stones|1 Peter 2:4–8|Believers are built into a spiritual house with Christ as the cornerstone.
A chosen people|1 Peter 2:9–10|A royal priesthood, called out of darkness into his light.
Christ’s example|1 Peter 2:21–25|Jesus suffered without retaliating and bore our sins.
Live well in society|1 Peter 2:13–3:12|Respect authority, show honour in marriage and love in the church.
Ready to answer|1 Peter 3:15–16|Be ready to explain your hope with gentleness and respect.
Fiery trials|1 Peter 4:12–19|Do not be surprised by suffering; share in Christ’s sufferings and glory.
Shepherd the flock|1 Peter 5:1–4|Elders lead willingly and as examples, and will receive an unfading crown.
Humility and watchfulness|1 Peter 5:5–9|Cast all your anxiety on him; be alert and resist the devil.`,
`Suffering for Christ is expected, not strange
Our identity is God’s chosen people
Christ’s example shapes how we respond to unfair treatment
God cares for us (1 Peter 5:7)`),
peter2:mk('Growing in Knowledge and Standing Firm','Warnings against false teaching','2 Peter 1–3','2 Peter 3:18',`
Everything for godliness|2 Peter 1:3–4|God has given us all we need through knowing Christ.
Add to your faith|2 Peter 1:5–8|Goodness, knowledge, self-control, perseverance, godliness, affection and love.
Make your calling sure|2 Peter 1:10–11|Keep growing so you will not stumble.
Eyewitnesses|2 Peter 1:16–18|Peter was there at the transfiguration.
Scripture’s source|2 Peter 1:19–21|The prophets spoke as the Holy Spirit moved them.
False teachers|2 Peter 2|They bring in destructive ideas, and God knows how to judge.
Scoffers|2 Peter 3:3–7|Some will mock the idea of Christ’s return.
God’s patience|2 Peter 3:8–9|He is not slow; he wants everyone to repent.
The day of the Lord|2 Peter 3:10–13|The present heavens and earth will be replaced by a home of righteousness.
Grow in grace|2 Peter 3:17–18|Be on guard and grow in the grace and knowledge of Christ.`,
`Knowing Christ is the root of a godly life
Scripture comes from God, not human will
Delay is patience, not neglect
Stay alert and keep growing`),
jude:mk('Contending for the Faith','A short letter of warning and encouragement','Jude 1:1–25','Jude 1:24',`
Greeting|Jude 1:1–2|To those called, loved by God and kept for Jesus.
The reason for writing|Jude 1:3–4|Contend for the faith entrusted to the saints; false teachers have slipped in.
Warnings from history|Jude 1:5–7|Israel in the wilderness, rebellious angels and Sodom.
Michael and the devil|Jude 1:9|Even the archangel leaves judgment to the Lord.
Cain, Balaam and Korah|Jude 1:11|Examples of pride, greed and rebellion.
Enoch’s prophecy|Jude 1:14–15|The Lord comes with thousands of his holy ones to judge.
Remember the apostles’ words|Jude 1:17–19|Scoffers will come, but keep to what you were taught.
Keep yourselves in God’s love|Jude 1:20–21|Build yourselves up, pray in the Spirit and wait for Christ’s mercy.
Show mercy|Jude 1:22–23|Help those who doubt and rescue others.
Praise|Jude 1:24–25|To him who is able to keep you from stumbling.`,
`Faith has been handed down once for all
False teaching is serious and has been judged before
Believers are kept by God
It ends with one of the great doxologies`),
hospitality:mk('Truth, Love and Hospitality','Two short letters from John','2 John; 3 John','3 John 1:4',`
Truth and love|2 John 1:1–3|John writes to a chosen lady and her children in truth and love.
Walk in love|2 John 1:4–6|Love one another and walk in obedience.
Beware of deceivers|2 John 1:7–9|Those who deny Jesus came in the flesh do not have God.
Do not welcome false teaching|2 John 1:10–11|Hospitality should not support teaching that denies Christ.
Gaius commended|3 John 1:1–4|John’s joy is to hear that his children walk in the truth.
Support traveling workers|3 John 1:5–8|Welcome and send them on in a way worthy of God.
Diotrephes|3 John 1:9–10|He loves to be first and refuses to welcome others.
Demetrius|3 John 1:11–12|Imitate good, not evil; Demetrius is well spoken of.`,
`Truth and love belong together
Hospitality can serve truth or support error
Do not imitate evil but good
Short letters, real church situations`)
};
const AT={0:['patriarchs'],1:['journey'],3:['journey'],4:['journey'],5:['conquest'],7:['ruth'],8:['david'],9:['david'],12:['david'],10:['solomon'],13:['solomon'],19:['solomon'],20:['solomon'],21:['solomon'],14:['return'],15:['return'],16:['esther'],17:['job'],18:['psalms','messiah'],22:['prophets','messiah'],23:['prophets'],24:['prophets'],25:['prophets'],26:['prophets','daniel'],32:['messiah'],37:['messiah'],38:['messiah'],39:['beatitudes','passion','apostles','messiah'],40:['passion','apostles'],41:['passion','apostles'],42:['iam','passion','apostles'],43:['church','apostles'],44:['romans','gifts','pletters'],45:['gifts','love','pletters'],57:['faith'],58:['james'],59:['peter'],60:['peter2'],61:['tests'],62:['hospitality'],63:['hospitality'],64:['jude'],65:['revelation']};
for(let i=27;i<=38;i++)AT[i]=(AT[i]||[]).concat('prophets');
for(let i=46;i<=56;i++)AT[i]=(AT[i]||[]).concat('pletters');
if(window.BKG){Object.assign(window.BKG.CARDS,C);const a=window.BKG.AT=window.BKG.AT||{};for(const k in AT)a[k]=(a[k]||[]).concat(AT[k])}
})();
