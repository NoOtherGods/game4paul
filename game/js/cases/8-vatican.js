X('vatican',{sec:'vatican',final:1,t:'Have they left the faith, or come home to it?',
 cast:[{c:'#17151d',c2:'#0a080e',collar:'#f2ece4',beard:0,hair:'#d8d0c8',hat:'zuc',hc:'#c0303a',arm:'chin'},{c:'#4a5a6a',c2:'#303c48',veil:'#3a3444',arm:'fwd',item:'candle'}],
 text:G=>['It is the eleventh of October, 1962. This morning two and a half thousand bishops walked into St. Peter’s to talk about whether the church should open its windows.','The old man who called them here is dying, and has told hardly anyone. He prayed for this. The words that he used were “a new Pentecost”.','Tonight the square is full of candles. Some of the people holding them are weeping because the church is finally going back to what it was. Some are weeping because it is about to stop being what it is. From up here you cannot tell which is which.',
  `You have heard this question before. It was asked about a bishop who burned a book, and about ${G.has('icons')?'a painted face in a flour bin, and about a letter on an altar':'what a girl was holding in her arms'}, and about a room full of shouting in Los Angeles. You have been hearing it all along.`,'Now they are all asking it together. “Lord, have we left the faith? Or have we come home to it?”'],
 vs:['Jeremiah 6:16','Isaiah 43:19'],
 opts:[['Come home. It is an old road, and you had only stopped walking on it.',G=>echo62(G),'CEMAU','h1'],
  ['Go on. I am not behind you.',G=>echo62(G),'PQUM','w1 r-1'],
  ['You left. But you are looking for the door, and that is where I am.',G=>echo62(G),'RBN','m-1 h-1'],
  ['I have never been able to tell those two apart. Neither have you. Keep walking.',G=>echo62(G),'QLAN','m1 h-1']],
 quiet:G=>echo62(G),
 truth:[true,'The council opened on October 11, 1962. That night Pope John XXIII came to his window and talked about the moon, and he told the crowd to go home and give their children a caress, and to say that it was from the pope. He died the next June. In December 1965, on the last working day of the council, the letters that Rome and Constantinople had thrown at each other in 1054 were read out and cancelled. In 1967 students at a Catholic university in Pittsburgh began to speak in tongues.']});
// the last answer quietly remembers what was said at Azusa Street
const echo62=G=>[G.is('isthis',0)?'There is a murmur in the square, and it grows. Someone near the front has begun to shout, and no one is telling her to stop. You have heard that sound before. You had said that it was you.':
 G.is('isthis',1)?'Nobody shouts. All across the square, in no particular order, people are kneeling down. A cardinal is next to a man who sells newspapers. You look, as you once told somebody to look, at whose hands are holding whose.':
 G.is('isthis',2)?'“How long do we have to watch it?” somebody says. You have been asked that before, by a man with his head in a crate. The answer has not got any shorter.':
 G.is('isthis',3)?'Above the dome, for a moment, there is something that might be fire. You once told a man that he did not need it. He went back in, and led the singing. They are singing now.':
 'It is a very large crowd, and there is a good deal of noise. You think of a man who once asked you something in a room so loud that he never knew you had not answered. He had gone on praying. So do they.',
 'At his window, an old man looks up at the moon. Down in the square a candle goes out, and a stranger leans over to light it again.'].join('\n');
