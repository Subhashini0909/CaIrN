/* More study cards (detailed). Each tile: [title, reference, what happens / what it means]. AT links a card to the books that show it. */
(function(){
const C={
commandments:{t:'The Ten Commandments',s:'Love God, love your neighbour',r:'Exodus 20:1–17',it:[
['1. No other gods','Exodus 20:3','Given right after the rescue from Egypt (20:2): the Lord alone is to be Israel’s God, with no rival loyalties.'],
['2. No idols','Exodus 20:4–6','God is not to be made into an image or worshipped through one. He is a jealous God who shows steadfast love to thousands.'],
['3. Use God’s name well','Exodus 20:7','Do not misuse God’s name by false oaths, empty words or using it to back up lies. His name carries his character.'],
['4. Keep the Sabbath','Exodus 20:8–11','Work six days and rest on the seventh, for everyone including servants, foreigners and animals, remembering creation.'],
['5. Honour your parents','Exodus 20:12','The first commandment with a promise: a long life in the land. It protects the family, the base of society.'],
['6. Do not murder','Exodus 20:13','Human life is sacred because people bear God’s image (Genesis 9:6). Jesus extends this to anger (Matthew 5:21–22).'],
['7. Do not commit adultery','Exodus 20:14','Marriage is protected as a covenant. Jesus widens this to the heart (Matthew 5:27–28).'],
['8. Do not steal','Exodus 20:15','Property and livelihood are to be respected, and the poor are not to be exploited.'],
['9. Do not give false testimony','Exodus 20:16','Truth in the courts and in daily speech protects justice and neighbours.'],
['10. Do not covet','Exodus 20:17','The only commandment about the heart: wanting what belongs to a neighbour is where other sins start.']],
 k:['Commandments 1–4 are about loving God, and 5–10 about loving neighbour','They follow rescue: grace first, then obedience','Jesus sums them up as love for God and neighbour (Matthew 22:37–40)','The law shows our need for a Saviour (Romans 3:20)'],v:'Exodus 20:2'},
camp:{t:'The Camp of Israel',s:'Twelve tribes around the tabernacle',r:'Numbers 1–2; 10',it:[
['The centre: Levites and the tabernacle','Numbers 1:50–53','The tribe of Levi camped immediately around the tabernacle to guard and carry it. Moses and Aaron’s families stayed on the east, the entrance.'],
['East: Judah, Issachar, Zebulun','Numbers 2:3–9','Led by Judah (Nahshon son of Amminadab), 186,400 men. This group led the march. The royal line comes from Judah.'],
['South: Reuben, Simeon, Gad','Numbers 2:10–16','Led by Reuben (Elizur), 151,450 men. They marched second.'],
['West: Ephraim, Manasseh, Benjamin','Numbers 2:18–24','Led by Ephraim (Elishama), 108,100 men. Joseph’s two sons and Benjamin, Rachel’s line.'],
['North: Dan, Asher, Naphtali','Numbers 2:25–31','Led by Dan (Ahiezer), 157,600 men. Dan’s group formed the rear guard.'],
['The total count','Numbers 2:32','603,550 fighting men, not counting the Levites (Numbers 1:47–49) or women and children.'],
['The order of march','Numbers 10:11–28','The cloud lifted on the 20th day of the second month, and the camps set out in order, with the ark going ahead to seek a resting place.']],
 k:['God dwells at the centre of his people','Each tribe had a place and a banner','Order and holiness go together','The cloud guided every step of the journey'],v:'Numbers 9:17'},
judges:{t:'The Judges of Israel',s:'Sin, oppression, cry for help, rescue',r:'Judges 2–16',it:[
['The cycle','Judges 2:11–19','Israel forgets God, serves the Baals, is oppressed, cries out, and God raises a judge. Then they slide back, worse each time.'],
['Othniel','Judges 3:7–11','Caleb’s nephew, who defeats Cushan-rishathaim of Aram. Forty years of peace. The model judge.'],
['Ehud','Judges 3:12–30','A left-handed Benjamite who kills Eglon king of Moab, then rallies Israel. Eighty years of peace.'],
['Deborah and Barak','Judges 4–5','Deborah, a prophet and judge, sends Barak against Sisera and Jabin of Hazor. Jael finishes Sisera. Followed by the Song of Deborah.'],
['Gideon','Judges 6–8','A fearful farmer from Manasseh who defeats Midian with 300 men, lamps and trumpets, so that the credit is God’s. Later he makes an ephod that becomes a snare.'],
['Abimelech','Judges 9','Gideon’s son, who murders his brothers and makes himself king, and dies at Thebez. A warning of kingship without God.'],
['Jephthah','Judges 10:6–12:7','An outcast who defeats Ammon, but makes a rash vow that costs him his daughter.'],
['Samson','Judges 13–16','A Nazirite with great strength and weak self-control, who begins to save Israel from the Philistines and dies pulling down their temple.'],
['The minor judges','Judges 10:1–5; 12:8–15','Tola, Jair, Ibzan, Elon and Abdon, brief mentions of those who led Israel in quiet years.']],
 k:['Without a faithful king, everyone does right in their own eyes (21:25)','God rescues even a rebellious people','The judges are flawed, so Israel needs a better deliverer','God’s mercy outlasts Israel’s failures'],v:'Judges 21:25'},
kings:{t:'Kings of Israel and Judah',s:'From Saul to the exile',r:'1 Samuel 9 – 2 Kings 25',it:[
['Saul','1 Samuel 9–31','First king, about 1050–1010 BC. Impressive at first, but disobeys God and is rejected. Dies at Gilboa.'],
['David','2 Samuel 5–24','About 1010–970 BC. A shepherd king who takes Jerusalem and brings the ark there. God promises him a lasting dynasty (2 Samuel 7).'],
['Solomon','1 Kings 1–11','About 970–931 BC. Builds the temple and is famed for wisdom, but his foreign wives turn his heart. The kingdom divides after him.'],
['The division, 931 BC','1 Kings 12','Rehoboam’s harsh answer splits the nation. Ten tribes follow Jeroboam (Israel, north) and two follow Rehoboam (Judah, south).'],
['Israel (north)','1 Kings 12 – 2 Kings 17','Nineteen kings in several dynasties, none fully faithful. Notable: Ahab and Jezebel (Elijah), Jehu, Jeroboam II (Amos, Hosea). Falls to Assyria in 722 BC.'],
['Judah (south)','1 Kings 12 – 2 Kings 25','Kings from David’s line, a mix of good and bad. Good: Asa, Jehoshaphat, Joash, Uzziah, Hezekiah, Josiah. Falls to Babylon in 586 BC.'],
['Prophets in this period','Elijah to Jeremiah','Elijah, Elisha, Isaiah, Hosea, Amos, Micah, Jeremiah and others warned kings and people to return to God.'],
['Exile and hope','2 Kings 25:27–30','Jehoiachin is released in Babylon, a small sign that David’s line has not been forgotten.']],
 k:['Kings are judged by faithfulness to God, not by power','The north never had a faithful king; the south had a few','Prophets call the kings back to the covenant','God’s promise to David survives the exile'],v:'2 Samuel 7:16'},
journeys:{t:'Paul’s Journeys',s:'The gospel from Jerusalem to Rome',r:'Acts 9–28',it:[
['Conversion','Acts 9:1–19','About AD 34. Saul, on the way to Damascus to arrest believers, meets the risen Jesus, is blinded, and is healed by Ananias.'],
['First journey','Acts 13–14','About AD 46–48 with Barnabas and John Mark. Antioch → Cyprus → Pisidian Antioch, Iconium, Lystra, Derbe, and back. The first Gentile churches planted.'],
['Council at Jerusalem','Acts 15','About AD 49. The church agrees that Gentiles are saved by grace and do not need circumcision.'],
['Second journey','Acts 15:36–18:22','About AD 49–52 with Silas, joined by Timothy and Luke. Through Asia Minor to Troas, then Philippi (Lydia, the jailer), Thessalonica, Berea, Athens, and Corinth (about 18 months).'],
['Third journey','Acts 18:23–21:17','About AD 53–57. Ephesus (2–3 years of teaching), Macedonia and Greece, Troas, and the farewell at Miletus. Ends in Jerusalem.'],
['Arrest and trials','Acts 21–26','Arrested in the temple, held at Caesarea under Felix and Festus, and appeals to Caesar.'],
['Voyage to Rome','Acts 27–28','About AD 59–60. Storm, shipwreck on Malta, then Rome, where he preaches for two years under house arrest.'],
['Letters from the road','Romans to Philemon','Many of Paul’s letters were written during these journeys and imprisonments.']],
 k:['The Spirit sends the church to the nations','Paul begins in the synagogue and moves to the Gentiles','The gospel crosses every barrier','Suffering and joy go together'],v:'Acts 1:8'},
churches:{t:'The Seven Churches',s:'Letters from the risen Christ',r:'Revelation 2–3',it:[
['Ephesus','Revelation 2:1–7','Praised for hard work and for testing false apostles, but has lost its first love. Promise: the tree of life.'],
['Smyrna','Revelation 2:8–11','Poor but rich, and facing coming suffering. No rebuke. “Be faithful unto death.” Promise: the crown of life.'],
['Pergamum','Revelation 2:12–17','Holds fast where Satan’s throne is, but tolerates the teaching of Balaam. Promise: hidden manna and a white stone.'],
['Thyatira','Revelation 2:18–29','Growing in love and service, but tolerates “Jezebel”. Promise: authority over the nations and the morning star.'],
['Sardis','Revelation 3:1–6','A reputation for being alive, but dead. Wake up. A few have not soiled their clothes. Promise: white garments.'],
['Philadelphia','Revelation 3:7–13','Little strength but kept the word. No rebuke. An open door that no one can shut. Promise: a pillar in God’s temple.'],
['Laodicea','Revelation 3:14–22','Lukewarm and self-satisfied, yet poor and blind. Christ stands at the door and knocks. Promise: a seat on his throne.']],
 k:['Christ knows each church and walks among them','Two churches receive no rebuke: Smyrna and Philadelphia','Every letter ends with a promise to the one who conquers','“Whoever has ears, let them hear what the Spirit says to the churches”'],v:'Revelation 3:20'}
};
const AT={1:['commandments'],3:['camp'],4:['commandments'],6:['judges'],8:['kings'],9:['kings'],10:['kings'],11:['kings'],13:['kings'],43:['journeys'],65:['churches']};
if(window.BKG){Object.assign(window.BKG.CARDS,C);window.BKG.AT=AT}
})();