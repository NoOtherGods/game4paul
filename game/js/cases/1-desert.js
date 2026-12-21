C('water',{sec:'desert',t:'One skin of water',
 cast:[{c:'#8a3f3a',c2:'#5a2628',beard:1,hat:'kaffi',hc:'#e6d3a8',arm:'low',item:'skin'},{c:'#4f6f86',c2:'#2f4860',beard:1,hat:'turban',hc:'#c9b48c',sit:1,arm:'lap',nod:1}],
 text:['Two men are three days from the nearest well. One of them carries water, enough for one.','If he drinks it, he lives. If they share it, both of them die. The other man has not asked. He is only watching.','The one with the water looks up. “Lord, it is mine. May I drink it?”'],
 va:['Leviticus 19:18'],
 opts:[['Drink. I have not commanded you to die.','He drinks with his back turned. He reaches the well. For the rest of his life he cannot bear to hear anyone else swallow.','CRLB','m-1 s1'],
  ['Share it. No one should watch his brother die.','They pass the skin back and forth, a mouthful at a time, as if it were a feast. A caravan finds them sitting side by side.','QPUA','m1 w1'],
  ['Give it to him.','The other man refuses it. Then he weeps, and then he drinks. He names three sons after a stranger.','ENM','m2 g-1'],
  ['It is yours. So is the choice.','He holds the skin for a long time. You asked nothing of him, and he finds that this is the heaviest thing you could have asked.','MNQ','s-2 h-1']],
 quiet:'The sun moves. The two men look at the skin, and then at each other.',
 mir:['The sand under the older man’s hand goes dark, and then wet. They dig like children. When they have drunk, neither of them can look at the skin.','A woman is kneeling beside a dry well. Her husband lies next to her with his hat over his face, and he has not moved since noon.\n“There is a story,” she says. “Two men, and you made the ground open for them. I have told it to my children all their lives. We dug here for three days. I wanted to ask you what those two men had that we did not.”'],
 truth:['partly','The two men are an old problem from the Talmud. One teacher said that both should drink and both die, sooner than have one watch the other’s death. Rabbi Akiva said that your own life comes first. The argument was about eighteen hundred years old when you were asked.']});

C('ferry',{sec:'desert',t:'The ferryman’s lie',
 cast:[{c:'#5e7a4e',c2:'#3c5232',beard:2,hair:'#8d8478',short:1,arm:'fwd',item:'staff'},{c:'#7d4f78',c2:'#52304f',veil:'#c9a0b4',baby:1}],
 text:['When he was young, Ammiel swore to you that he would never tell a lie. He has kept it for forty years. It has cost him two friends and most of his trade.','Last night he had nine people under the reeds in the bottom of his boat. The soldiers asked if he had seen anyone. They knew about his oath. Everyone does. That is why they asked him, and why they believed him.','He said no.','The nine are safe. Ammiel has not slept. “I gave you my word,” he says. “Did I do wrong?”'],
 vs:['Leviticus 19:12','Proverbs 6:17'],
 opts:[['You did right. The promise was made for people, not against them.','He nods, but it troubles him. If the promise could bend, he wonders, what was he doing all those years when it only cost him friends?','MPUQ','m2 h-1'],
  ['You did wrong, and it is forgiven.','He weeps as if he had been waiting for it. One of the nine hears of it, and asks what exactly there was to forgive.','LRB','g2 m1'],
  ['They had no right to the truth. You did not lie to anyone who was owed it.','He turns this over all day, like a coin he suspects is false. It seems sound. Within a year his nephew is using it to sell mules.','CA','h1 m0 r0'],
  ['The mistake was forty years ago. You should never have sworn.','He looks at you with something close to anger. The oath was the best thing about him. Then slowly he begins to laugh.','NQ','h-1 r-2']],
 quiet:'He takes your silence for an answer, and never tells anyone which one. He goes on ferrying. He is more careful now about what people ask him.',
 truth:[false,'Ammiel is invented, but people have faced this for real, hiding others from slavers and from the Nazis. Augustine held that no lie is ever allowed, even to save a life. Others said a murderer has no right to the truth. The church has never fully agreed.']});

C('voice',{sec:'desert',t:'The voice in the night',
 cast:[{c:'#b9a27c',c2:'#7f6a4a',beard:2,hair:'#6b5a50',hat:'turban',hc:'#e9dfc8',arm:'up'},{c:'#d9cba8',c2:'#a08c62',k:.68,short:1,kneel:1,arm:'pray'}],
 text:['For eleven years a voice has come to Hodesh in the dark. It told him where to dig, and there was water. It told him to move the tents, and by morning the valley had flooded. It has never once been wrong. He calls it Lord.','Last night it told him to take his son up the hill.','They are there now. The boy is seven. He carried the wood himself, and he is beginning to guess. Hodesh has raised his hand, and he is weeping, and he is going to do it.','You have never spoken to this man. Not last night. Not once in eleven years.'],
 opts:[['Stop him, and tell him that it was never you.','The knife falls. He holds the boy so hard that it hurts him. Later, by the fire, he asks the question you knew was coming. “Then who gave us the water?”','RLBC','w-1 h1 m1'],
  ['Stop him, and let him believe it was a test.','He comes down the hill singing. The boy does not sing. And the next time the voice speaks, Hodesh will get up, and go, and do what it says.','PUE','w1 m0'],
  ['Send a stranger over the hill, asking for the road.','A lost shepherd calls out good morning. Hodesh lowers his hand, and gives him directions, and walks home shaking. He never knows if he failed you or was spared.','ACM','s1 w-1'],
  ['Say nothing to the father. Tell the boy to run.','The boy runs. He is found two days later by a family who keep bees. He tells them that a voice told him to go, and he is never sure he can trust it.','NQ','h-2 s-1']],
 quiet:'Hodesh stands with his hand in the air until his arm shakes. He knows the old story. He is waiting for the voice that stops you. At last one comes. “Enough,” it says, sounding pleased. It is not yours.',
 truth:[false,'Hodesh is invented, to sit beside Abraham, who heard a true voice ask for his son. Every tradition has had to answer the question underneath it: when someone says “God told me,” how would anyone know?']});

X('s-voice',{sec:'desert',satan:1,t:'A voice, close to your ear',
 say:G=>['You remember me. We used to work together.',
  'Yes, that was mine. Eleven years of good advice, and I would like that noted. The water was real. The flood was real. He would have drowned without me, that man. I was the best thing that ever happened to him, right up until last night.',
  G.is('voice',0)?'And you told him the truth! Now he has a living son and no idea who has been kind to him. I give him a year before he digs somewhere stupid.':
  G.is('voice',1)?'And you let him think I was you. I was touched. I may use that as a reference.':
  G.is('voice',2)?'A shepherd. Asking for the road. Oh, that was elegant. You didn’t correct him, though. He still thinks it was you who asked. You did see that?':
  G.is('voice',3)?'You told the child to run from his own father. I have been in this work a long time, colleague, and I would not have thought of that.':
  'And you said nothing, so I called it off myself. Someone had to. He thinks you did that. You’re welcome.',
  'Don’t get up. I only came to see how you were settling in.']});

C('curse',{sec:'desert',t:'The well-digger’s curse',
 cast:[{c:'#6b4a34',c2:'#42291e',short:1,beard:1,arm:'down',nod:1},{c:'#3a2a34',c2:'#241a26',veil:'#4a3a48',arm:'fwd'},{c:'#7d4f78',c2:'#52304f',veil:'#c9a0b4',arm:'cover',nod:1}],
 text:['Hadar digs wells. Four children have died in the camp since he finished the last one.','It was a fever. It came with a trader, and it had nothing to do with Hadar or his well. You know this. No one else does.','The mothers want him driven out. If he goes, they will have a reason, and they will be able to sleep. If he stays, sooner or later someone will burn his tent.','He is a quiet man. He says, “If it helps them, I’ll go.”'],
 opts:[['Tell them the truth. There was no curse, and no reason.','They believe it, and it is worse. One of the mothers says it for all of them. “Then why?” You had not been asked that until now.','RBQ','h-1 m-1 s1'],
  ['Let him go, and go with him.','He leaves before dawn, so that no one has to watch. He digs nine more wells. People are fond of him, and he never lets them grow too fond.','NQA','m1'],
  ['He stays. Let them drink with him first, and then accuse him.','They come, and it is terrible, and they drink. By the end one of the mothers is holding his sleeve. The other never comes.','CEM','h1 r2 m1'],
  ['Let them blame me.','They do. For a year no one in that camp prays, except to shout. Hadar says it is the closest he has ever seen them stand to you.','LPU','g2 m2']],
 quiet:'No one tells the mothers anything, so they go on knowing what they know. Hadar packs his shovel and leaves the well.',
 mir:['The fever goes out of the camp like a tide. Two who were given up for dead sit up and ask for bread. The four who were already buried stay buried, and their mothers cook for the feast.','A man stands at a small grave, holding his hat. He is not angry. “In a camp east of here a fever stopped in one night,” he says. “They say that you did it. We had the same fever. I counted the days, and it was the same month. I only want to know if you heard us too.”'],
 va:['Job 1:21'],
 truth:[false,'Hadar is invented. Real communities did this again and again, most terribly in the 1340s, when Jews were accused of poisoning wells during the plague and thousands were killed. The accused were dying of the plague as well.']});

C('blessing',{sec:'desert',t:'The stolen blessing',
 cast:[{c:'#d9cba8',c2:'#a08c62',lie:1,hair:'#e6e0da',veil:'#efe6d2',shut:1},{c:'#4f6f86',c2:'#2f4860',veil:'#9fc4cc',kneel:1,arm:'pray'},{c:'#a35f3a',c2:'#6e3a24',veil:'#d8b080',arm:'cover',nod:1}],
 text:['Peninnah is dying, and nearly blind. In her family a mother’s blessing is spoken once, and whoever hears it receives everything: the tent, the flock, the name.','It was meant for Adah, who has nursed her for six years. But it was Zillah who came in, home with three hungry children and no husband. She knelt down and said, in her sister’s voice, “It’s Adah.”','She has it now. Her children will eat. Adah is standing in the doorway with the clean bedding in her arms.','Their mother has perhaps an hour left. “Lord,” she whispers, “which of them did I bless?”'],
 va:['Genesis 27:33'],
 opts:[['The one who knelt. A blessing once given is not taken back.','Zillah makes no sound at all. Adah puts the bedding down, very neatly, and goes out to see to the goats, which are not hers.','CLE','g2 r1 h1'],
  ['The one you meant. I heard the name, not the voice.','Adah is blessed twice, once by mistake and once by right. She gives Zillah a tent at the edge of the camp. She does not visit it.','RBA','m-1 r-1'],
  ['Both. I am not so poor that I have only one.','The flock is divided, and is now too small to feed either of them well. The sisters will complain about this, together, for forty years.','PUMQ','m1 g1 w1'],
  ['Let Adah answer. She is the one who was robbed.','Adah looks at the three children for a long time. “Let her keep it,” she says. She never says that she forgives her, and she is careful to point that out.','NMQ','s-1 h-1']],
 quiet:'Their mother dies without knowing. Each sister tells her own children what the silence meant.',
 truth:[false,'The sisters are invented. In Genesis, Jacob steals his brother Esau’s blessing in almost the same way, and his father shakes with horror and lets it stand. The text never says whether he should have.']});

C('change',{sec:'desert',D:1,t:'Can God change his mind?',
 cast:[{c:'#a35f3a',c2:'#6e3a24',veil:'#e8d8b0',arm:'fwd',n:'Keturah'},{c:'#d9cba8',c2:'#a08c62',beard:2,hair:'#e6e0da',hat:'turban',hc:'#8a3a30',arm:'chin',n:'Jubal'}],
 text:['Keturah’s son was dying. She prayed for nine nights, and on the tenth morning he asked for food. Old Jubal, who taught her to pray, says that the boy was always going to live.'],
 why:'If you never change, her nine nights moved nothing. If you do change, then something about you depends on a tired woman in a tent.',
 lines:[['Keturah','I begged, and he heard me, and he turned. I was there. Don’t tell me it was settled.'],
  ['Jubal','He hears. He doesn’t turn. [[Malachi 3:6|I am the Lord, I change not|I, Yahweh, don’t change]]. If he can be talked into kindness on the ninth night, what was he on the eighth?'],
  ['Keturah','Listening. Moses talked to him when he was ready to destroy a whole people. [[Exodus 32:14]] It’s written down, Jubal. You taught it to me.'],
  ['Jubal','It’s written the way a father speaks to a small child. We say the sun goes down. The sun doesn’t go anywhere. [[Numbers 23:19|God is not a man, that he should lie; neither the son of man, that he should repent|God is not a man, that he should lie, nor a son of man, that he should repent]].'],
  ['Keturah','Then why tell us to ask? Why leave the door open if there’s no one in the room?'],
  ['Jubal','Because asking changes you. And think what you’re wishing for. A God who can change his mind can change it back. Do you want to wonder every morning if he still means it?'],
  ['Keturah','I’d sooner have a father who can be moved than a mountain that can’t. You say he sees the end from the beginning. Then did he see me, on the ninth night, with my face on the floor? Was that already nothing to him?'],
  ['Jubal','No. I think he saw you on the ninth night before there were any nights. I don’t know what to call that. But I wouldn’t call it nothing.']],
 ask:'Both of them turn to you. “Did it change anything?” says Keturah.',
 opts:[['I do not change. He was always going to live.','Jubal closes his eyes in relief. Keturah asks, quite calmly, about the woman two tents down, who also prayed nine nights.','RBL','s2 h1'],
  ['Yes. You asked, and I turned.','Keturah laughs out loud. Jubal says nothing. That night, for the first time in his life, he prays as though it might matter, and it frightens him.','PUMN','s-2 w1'],
  ['I am not inside your nights. Your asking was there from the beginning, and so was my answer.','They are both quiet, each certain that they have won. It is a good answer. Neither of them can explain it to the children.','CEAL','s0 g1']],
 quiet:'“You see?” says Jubal. “You see?” says Keturah.',
 va:['1 Samuel 15:29','1 Samuel 15:11'],
 truth:[true,'The people are invented, but the argument is real and very old. The two verses shown after your ruling stand eighteen verses apart, in the same chapter, about the same king. Augustine and Aquinas put God outside time altogether. Some modern Christians, called open theists, say the future is truly open even to him.']});
