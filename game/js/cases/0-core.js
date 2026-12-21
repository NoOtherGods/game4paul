// How a case is written.
//  C(id,{sec, t:title, place?, D:debate, cast:[people up front], text:[paragraphs], why, lines:[[speaker,text]], vs:[verses shown before], va:[verses shown after],
//        opts:[[label, what happens, traditions that would agree, hidden axes]], quiet:what silence does, mir:[what the miracle does, the later plea], truth:[true|false|'partly', what really happened]})
// Text may be a function of G, which knows the earlier rulings: G.is('water',0), G.quiet('water'), G.mir('water').
// Traditions: C Catholic, E Eastern Orthodox, L Lutheran, R Reformed, A Anglican, M Methodist, B Baptist, N Anabaptist, Q Quaker, P Pentecostal, U Oneness Pentecostal.
// Axes: m mercy(+) justice(-), g grace(+) works(-), s God's sovereignty(+) free will(-), w wonders(+) order(-), h church authority(+) conscience(-), r ritual(+) spontaneity(-).
const CASES={},X=(id,o)=>{CASES[id]={id,...o}},C=(id,o)=>X(id,{...o,num:1});
// people, for casting
const P_={skin:['#f0c49c','#d99a6c','#b57848','#8a5230','#6b3d22']};
