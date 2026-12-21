C('book',{sec:'rome',t:'The bishop who burned the book',place:'Carthage, about AD 311',
 cast:[{c:'#f1e7cf',c2:'#c9b48c',pall:'#a81f2c',beard:2,hair:'#cfc6b8',arm:'down',nod:2},{c:'#4f6f86',c2:'#2f4860',veil:'#8cc8e0',lie:1,shut:0}],
 text:['When the soldiers came, Bishop Felix handed over the scriptures and watched them burn. Others had died sooner than do it.','For ten years afterwards he went on baptizing the people of this city. Now half of them say that his hands were never clean, and that every one of those baptisms was only water.','A woman named Quarta is dying. “He baptized me,” she says. “I didn’t know what he’d done. Am I yours?”'],
 opts:[['Yes. It was never his to give. It was mine.','She closes her eyes. Outside, a widow whose husband died for the book asks what he died for.','CELRA','g2 r1 h1'],
  ['Baptize her again, by clean hands.','They hurry out to find a priest who never bowed. They argue at the door over which ones those are.','NBU','g-1 r1 m-1'],
  ['She was mine before the water.','She laughs, weakly. The priests on both sides of the bed look uneasy.','QRBM','r-2 h-2 g1'],
  ['Ask Felix to come and sit with her.','He comes. He does not say anything holy. He holds the cup for her, and his hands shake so much that she has to help him.','MPNA','m2 h-1']],
 quiet:'She takes the silence for yes. Her sister takes it for no.',
 truth:['partly','Quarta is invented. The quarrel is real. After the persecution of 303, Christians in North Africa split over clergy accused of handing over the scriptures, one of them a Bishop Felix. The stricter side, the Donatists, kept their own churches for three hundred years. Felix was later cleared.']});

C('runaway',{sec:'rome',t:'The runaway',
 cast:[{c:'#c9b48c',c2:'#94794f',hair:'#5b3018',longhair:1,arm:'cover',nod:1},{c:'#4f8a7a',c2:'#2f5a50',veil:'#e8d8b0',arm:'shush'}],
 text:['Chloris is sixteen. She belongs to a house on the Aventine hill, and last night she ran from it. She will not say why. She came down the steps to the chapel because she had once seen light under the door.','There are forty people who meet here. If she is found among them, it will not only be a runaway who is found.','The woman who keeps the lamps has given her a blanket. No one has given her an answer. They are all looking up.'],
 opts:[['Hide her.','They put her in the space behind the wall painting, where the bread used to be kept. In the night one of the children pushes her a wooden fish through the gap.','NQPM','m2 h-2'],
  ['Get her out of the city tonight.','A carter who asks no questions is taking wool north. She lies down under it. He thinks he is carrying something stolen, and he charges extra.','BUM','m1 s-1'],
  ['Send her back, with someone to speak for her.','An old deacon goes with her and stands at the master’s door in the rain. The master is a reasonable man. He says that nothing will happen to her, and nothing does.','CRA','h2 m-1'],
  ['Buy her. Spend whatever you have.','They have a burial fund, and a silver cup, and one good ring. It comes to exactly enough, with nothing over. The steward who sells her is glad to be rid of the trouble.','LECA','g1 h1 m1']],
 quiet:'They talk until morning, and agree on nothing. In the end the woman with the lamp takes the girl home with her, and does not tell the others.',
 truth:[false,'Chloris is invented. Roman law treated hiding a runaway as theft. Early Christians did buy people’s freedom out of common funds, and Christians also owned slaves, sometimes in the same church. It took far too long for most of them to see the difficulty.']});
X('runaway2',{sec:'rome',t:'Someone has come about the girl',
 cast:G=>[G.is('runaway',1)?{c:'#8a6a4a',c2:'#5a432c',veil:'#a89880',arm:'cover',nod:1}:G.is('runaway',3)?{c:'#5a6a7a',c2:'#3a4652',veil:'#8a94a0',arm:'cover',nod:2}:G.is('runaway',2)?{c:'#6a5a4a',c2:'#42362c',beard:1,arm:'down',nod:1}:{c:'#c9b48c',c2:'#94794f',hair:'#5b3018',longhair:1,arm:'cover',nod:2}],
 text:G=>[...(G.is('runaway',1)?['It is the carter’s wife. You did not know that he had one.','They stopped him at the third milestone. The girl had already got down to walk, and she got away. But there was a ribbon in the wool. He has been sent to the mines at Sardinia. Nobody lasts long there.','“He didn’t know what he was carrying,” she says. “He wasn’t even one of yours.”']:
  G.is('runaway',2)?['It is a man you have not seen before. He is standing with his hat in his hands.','Chloris is safe. They kept their word about her. But when she came back, the master asked how she had got out, and somebody told him: the old doorkeeper had left the bolt undone. He was seventy-one. They beat him in the yard, and he died of it on Tuesday.','“He was my father,” the man says. “He left it open because he was sorry for her.”']:
  G.is('runaway',3)?['It is a woman from your own forty. She has a small bundle in her arms, and she is holding it very carefully.','Her baby died this morning. She came for the burial money, and they had to tell her that there was not any. The city will take the child tonight, to the pit outside the Esquiline gate, with the others.','“I voted for it,” she says. “For the girl. I’d do it again, I think. I wanted you to see him first.”']:
  ['It is Chloris herself. She has a brother, she says. She should have told them. She thought that if she said it aloud she would go back.','He is nine. When they could not find her, the master said that the loss had to come from somewhere. The boy was sold this morning to a dealer going east. Nobody knows the man’s name.','“They told him it was because of me,” she says.']),'“Did you know?”'],
 opts:[['Yes. I knew, and I ruled.','There is no answer to that, and none is offered. But they do not go away. They stand there a long time, as if it helped to be near someone who had known.','RC','s2 m-1'],
  ['The one who did it answers for it. Not you, and not me.','They nod. It is true, and it is no use at all. They thank you and go up the steps, and you hear them stop halfway.','BNUM','s-2 g-1'],
  ['No answer. I am sorry.','They look up, startled. In all the prayers they had ever heard, nobody had said that you might be.','QMAL','m2 h-1'],
  ['It is not finished yet. Nothing that is lost is lost to me.','“When?” they ask. You had expected to be believed, or not believed. You had not expected to be asked when.','EPLCU','w1 g1 s1']]});

C('hell',{sec:'rome',D:1,t:'Is hell for ever?',
 cast:[{c:'#5a3a4a',c2:'#3a2430',veil:'#3a2a34',arm:'fwd',n:'Marcella'},{c:'#c9b48c',c2:'#94794f',beard:1,arm:'chin',item:'scroll',n:'Theodas'}],
 text:['The soldier who killed Marcella’s son has died in his bed. She wants to know where he is.','Theodas has been to school in Alexandria, where there is a teacher who says surprising things. He is trying to be kind to her. It is not going well.'],
 why:'If hell never ends, then somewhere there is a cry that you will hear for ever. If it does end, then what was the harm, in the end, in anything?',
 lines:[['Marcella','He’s in the fire. Tell me I’m wrong. [[Matthew 25:46|these shall go away into everlasting punishment|These will go away into eternal punishment]]. I didn’t write that.'],
  ['Theodas','No. But read the rest. [[1 Corinthians 15:22]] The same “all”, twice in one breath. My teacher says that a doctor uses fire too. He says God is not so poor a doctor that he has to burn a patient for ever and never cure him.'],
  ['Marcella','My son was eleven. He was holding a loaf of bread. You want me to sit at a table with the man who did that?'],
  ['Theodas','I want there to be a man who could bear to look at you. He isn’t one now. I think that would take a very long time, and I think it would hurt more than anything you’ve wished on him.'],
  ['Marcella','And if he won’t? You talk as though everyone is only waiting to be asked. Some people are asked, Theodas. They say no. He said no to me in the street, with my boy’s bread on the ground. Will God drag him in by the hair?'],
  ['Theodas','I don’t know how long a man can go on saying no to that. [[Colossians 1:20|to reconcile all things unto himself|to reconcile all things to himself]]. All things. If one of them is still screaming at the end, then who won?'],
  ['Marcella','[[Revelation 14:11|the smoke of their torment ascendeth up for ever and ever|The smoke of their torment goes up forever and ever]]. You tell me it ends, and what I hear is that it didn’t matter. That you can do that to a child, and in the end it comes out even.'],
  ['Theodas','I don’t think it comes out even. I think it comes out healed. I don’t know how. I only know that if I were in the fire I’d hope that somebody was still arguing about me.']],
 ask:'Marcella is not looking at him any more. She is looking at you. “Will it ever stop?” she says. It is hard to tell which answer she wants.',
 opts:[['No. What he chose, he chose for ever.','She nods. She had wanted it, and she had it, and she finds that it weighs almost nothing. That night she dreams about the soldier as a small boy.','RBPUC','m-2 s1'],
  ['Yes. I will not lose any of them.','Theodas weeps. Marcella does not. “Then you’d better be there when I see him,” she says. “I won’t manage it by myself.”','QE','m2 g2'],
  ['The door is not locked on my side.','She thinks about that. “Is anyone knocking?” she asks. It is the first time she has asked about him, and not about what was done to him.','CEAMLN','s-2 m1']],
 quiet:'Marcella waits a while. Then she says, “All right,” quite gently, as though you were the one who had lost somebody.',
 truth:[true,'The two of them are invented, but the teacher in Alexandria was Origen, who hoped that everything would be restored at last. He was tortured for his faith in about 250 and died of it. Three centuries later a council condemned the idea. Another father of the church, Gregory of Nyssa, taught something very close to it, and was made a saint.']});
X('s-hell',{sec:'rome',satan:1,mood:'none',t:'',
 say:G=>['He is not smiling. You had not noticed how much of the time he was.',
  G.is('hell',0)?'“For ever.” You said it so easily. I’m not complaining. It’s a perfectly good answer. I’ve been living in it.':G.is('hell',1)?'“I will not lose any of them.” I heard that all the way across the city, you know. I had to sit down.':G.is('hell',2)?'“Not locked on my side.” I have gone over that sentence several times now. I’ve been looking for the catch. It’s usually mine.':'You didn’t answer her. I would like it if you would answer me.',
  'I have a question, and I’d be grateful if you didn’t make anything of it.','Suppose that there is a road back. For the soldier. For the worst of them.','Would there be one for me?'],
 opts:[['Yes.','He looks at you for a long time. “You shouldn’t say things like that,” he says at last. “Someone might believe you.” He forgets to say goodbye.'],
  ['No.','“No,” he says. He seems almost relieved. He straightens one sleeve, and then the other. “Quite right, old friend. One has to know where one stands.”'],
  ['Do you want there to be?','He opens his mouth, and nothing clever comes out of it. It is the only time that you will ever see this.'],
  ['You have not asked me to forgive you. You have asked me about a road.','Something goes across his face, too quickly to be named. “You’re better at this than you look,” he says.']]});

X('oldman',{sec:'rome',t:'An old man on the steps',place:'A place without a year',
 cast:[{c:'#d9cba8',c2:'#a08c62',beard:2,hair:'#efe9e0',arm:'fwd',item:'staff',nod:1}],
 text:G=>['He does not belong to this city, or to this century. The dead do not always wait in line.','He is very old, and it takes you a moment to know him. The last time you saw him he was seven years old, on top of a hill, and he had carried the wood himself.',
  G.is('voice',0)?'“You told him it wasn’t you,” he says. “I was glad. He never really recovered. He used to sit outside at night with his head on one side, listening. I think he missed it.”':
  G.is('voice',1)?'“You let him think that it was a test,” he says. “So he went on listening. It told him to marry my sister to a man who drowned her. It told him to stay, the year the river came. He never stopped thanking you.”':
  G.is('voice',2)?'“You sent the shepherd,” he says. “I worked that out later. My father never did. He watched the road every day for the rest of his life, in case the voice wanted him to finish.”':
  G.is('voice',3)?'“You told me to run,” he says. “So I ran. I was seven. I never went home. I had a good life. I kept bees. But I never once sat with my back to a door.”':
  '“It told him to stop,” he says. “He was so happy. I looked up at his face, and then I looked behind him. There was a man there, laughing. My father couldn’t see him.”',
  '“I’m not angry. I’ve had a long time to be angry in. I only want to ask you one thing. Eleven years it spoke to him, every night. You could hear it as well as he could.”','“Why did you let it go on so long?”'],
 opts:[['I let every voice speak. I gave you ears.','He considers it. “I was seven,” he says. He says it kindly, as you would to someone who had forgotten.','BNUM','s-2'],
  ['I was speaking to him too. The other voice was more useful.','“Ah,” he says. He laughs, a short, dry sound. “Yes. That’s him. That’s him exactly.” He wipes his eyes. “What did you say to him, the nights you spoke?” You tell him. It takes until morning.','QPLE','w1 h-1 g1'],
  ['Some good came of it. It does, even from him.','“The water,” he says. “Yes. We drank it.” He looks at his hands for a while. “It was good water,” he says. “I’ve never known what to do about that.”','RCA','s2'],
  ['I have no answer that would be enough.','He nods, and sits down on the step beside you with a grunt, the way old men do. “No,” he says. “I didn’t think there was. I wanted to see if you’d make one up.”','QMLA','m2 h-1']],
 quiet:null});

C('informer',{sec:'rome',t:'The informer',
 cast:[{c:'#5a5248',c2:'#38322c',beard:1,hair:'#8d8478',arm:'cover',nod:2,k:.97},{c:'#a8794a',c2:'#74502f',beard:1,arm:'back'}],
 text:['Under this city there is a wall with eleven names on it. They were good names, and all of them were taken on the same night.','Gaius gave them. They had him for six days. On the seventh he said the names one at a time, in the order he had met them. Then they let him go.','That was nine years ago. He has mended shoes ever since, and he has never taken communion, and he has never told anyone why, because everyone knows.','Now he is dying. He has asked to be buried by the wall. The families have come to you together. Some of them are holding hands.'],
 opts:[['Bury him there. Let them be the ones to greet him.','They do it at night, without singing. In the morning someone has scratched a twelfth name under the others, small. Nobody ever admits to it, and nobody rubs it out.','ELPQ','m2 g2'],
  ['Bury him somewhere else, with honour. The wall is for those who held.','They find him a good place near the door, where the lamp is. His sister says that he would have preferred it. She is a poor liar.','RBNU','m-1 g-1 h1'],
  ['Let the families decide, and let it be all of them or none.','Ten say yes. Everyone looks at the eleventh, a girl of about twenty. “I was nine,” she says. “Ask me again tomorrow.” They ask her every day for a month.','NMQB','h-1 s-1'],
  ['Give him communion first. Then ask me about the wall.','The bread is brought down to the shoe shop. Two of the families come. He holds it for so long that they think he has not understood. “I kept hoping you’d forget,” he says to you. “I was so afraid you’d forget.”','CAEL','r2 g1 h1']],
 quiet:'He dies before they have finished arguing. In the end the gravedigger, who is not a believer, puts him wherever there is room. It is quite close.',
 truth:['partly','Gaius is invented. After the persecution of 250, thousands who had given way under it asked to come back, and it nearly tore the church in two. Cyprian of Carthage argued for a long, slow road home. A priest in Rome named Novatian said that there was no road at all, and started his own church.']});

C('born',{sec:'rome',D:1,t:'Born guilty, or born free?',place:'Carthage, AD 416',
 cast:[{c:'#2a2630',c2:'#17151d',beard:1,hair:'#4a3a34',skin:'#b57848',arm:'fwd',n:'Augustine'},{c:'#8a8478',c2:'#5a564e',beard:2,hair:'#8a5a3a',arm:'chin',k:1.04,n:'Pelagius'}],
 text:['Augustine is a bishop in Africa. He once stole pears that he did not even want, and has never got over it. Pelagius is a monk from Britain, large and slow, and nobody has ever found a scandal about him.','They have never met. They have been arguing in letters for years. Tonight, for once, they are in the same room.'],
 why:'If people are born broken, how can you blame them for it? If they are born free, why has not one of them ever managed it?',
 lines:[['Pelagius','Someone came to me and quoted your prayer. “Give what you command, and command what you will.” Do you know what he did next? He went home and did nothing. He was waiting to be given it.'],
  ['Augustine','And someone came to me who had tried for ten years to be good, on your advice. He was ready to hang himself. You tell a man with a broken leg to walk, and you call it respect.'],
  ['Pelagius','The leg isn’t broken. It’s lazy. [[Deuteronomy 30:19|therefore choose life|Therefore choose life]]. Would God say “choose” to someone who can’t?'],
  ['Augustine','He says it so that we’ll find out. [[Romans 7:19]] That’s the apostle Paul. If it’s laziness, then he had it too.'],
  ['Pelagius','So a baby, one hour old, is guilty of something. Look at one, Augustine. Say it to its mother.'],
  ['Augustine','I’ve looked. I have seen a baby too young to speak go white with rage because another was at the breast. I had a son. I loved him more than my life, and I saw it in him, and I knew where he’d got it. I don’t say that it’s his fault. I say that it’s in us before we are.'],
  ['Pelagius','Then God made it. Or he watches it happen, and sends us the bill. You’ve saved his mercy and lost his justice. I believe in a God who doesn’t ask for what I cannot do.'],
  ['Augustine','And I believe in one who does, and then does it in me, because I can’t. [[1 Corinthians 4:7|what hast thou that thou didst not receive?|what do you have that you didn’t receive?]] You have never fallen down, brother. I think it’s the only thing you don’t understand.'],
  ['Pelagius','And I think you’ve never forgiven yourself for the pears, and you’ve made a doctrine out of it.']],
 ask:'They both laugh, a little. It is late. Somewhere in the house a newborn is crying. “Well?” says Pelagius. “Is there something wrong with it?”',
 opts:[['Yes. It needs me before it needs anything else.','Augustine puts his face in his hands. Down the hall a young mother, who has heard only that word, yes, holds her child tighter.','CLRA','g2 s2 r1'],
  ['No. It can be good. That is why I asked.','Pelagius bows his head. Far away, a man who has failed for the thousandth time hears that he could have done it.','NQU','g-2 s-2'],
  ['It is wounded, not guilty. It will need help to walk, and it will have to walk.','“That is almost what I said,” they both say, and look at each other, appalled.','EMPB','g0 s-1 m1']],
 quiet:'The baby stops crying. Neither of them can say why.',
 va:['Philippians 2:12','Philippians 2:13'],
 truth:[true,'This is one of the great arguments of Christian history, though the two men argued by letter and book, and this meeting is imagined. Pelagius was condemned in 418. Eastern churches never fully took on Augustine’s view of inherited guilt. The pears are in his Confessions.']});
