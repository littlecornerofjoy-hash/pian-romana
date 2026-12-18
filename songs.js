/* Cântecele aplicației „Pian în română”.
   Scriere: nota + octava + „:durata” în timpi (pătrimi). Fără durată = 1 timp.
   „p” = pauză. Acord: note legate cu „+”, de ex. do3+mi3+sol3:2.  Diez: re#5.
   R = mâna dreaptă, L = mâna stângă. Aranjamentele pe două mâini sunt simplificate. */
window.PIAN_SONGS = [
/* ---------- două mâini ---------- */
{id:'zi2', two:true, title:'Melodia de ziua ta', sub:'Tradițional · 3/4', lvl:'Mediu', bpm:96,
 tip:'Pornești de aici: o știi deja. Stânga cântă câte un acord pe timpul 1.',
 R:'sol4:.75 sol4:.25 la4 sol4 do5 si4:2 sol4:.75 sol4:.25 la4 sol4 re5 do5:2 sol4:.75 sol4:.25 sol5 mi5 do5 si4 la4 fa5:.75 fa5:.25 mi5 do5 re5 do5:3',
 L:'p:1 do3+sol3:3 si2+sol3:3 si2+fa3:3 do3+sol3:3 do3+mi3:3 fa2+fa3:3 do3+mi3:2 sol2+fa3:1 do3+mi3+sol3:3'},
{id:'oda2', two:true, title:'Oda bucuriei', sub:'L. van Beethoven · 4/4', lvl:'Mediu', bpm:92,
 tip:'Stânga schimbă basul la fiecare doime. Partea din mijloc are optimi.',
 R:'mi4 mi4 fa4 sol4 sol4 fa4 mi4 re4 do4 do4 re4 mi4 mi4:1.5 re4:.5 re4:2 mi4 mi4 fa4 sol4 sol4 fa4 mi4 re4 do4 do4 re4 mi4 re4:1.5 do4:.5 do4:2 re4 re4 mi4 do4 re4 mi4:.5 fa4:.5 mi4 do4 re4 mi4:.5 fa4:.5 mi4 re4 do4 re4 sol3:2 mi4 mi4 fa4 sol4 sol4 fa4 mi4 re4 do4 do4 re4 mi4 re4:1.5 do4:.5 do4:2',
 L:'do3:2 sol2:2 sol2:2 si2:2 do3:2 mi3:2 sol2:2 si2:2 do3:2 sol2:2 sol2:2 si2:2 do3:2 mi3:2 sol2:2 do3:2 sol2:2 si2:2 do3:2 mi3:2 sol2:2 si2:2 do3:2 sol2:2 do3:2 sol2:2 sol2:2 si2:2 do3:2 mi3:2 sol2:2 do3+mi3:2'},
{id:'clop2', two:true, title:'Clopoței, clopoței', sub:'J. Pierpont · 4/4', lvl:'Mediu', bpm:104,
 tip:'Acompaniament „um-pa”: bas, acord, bas, acord. Stânga nu stă pe loc.',
 R:'mi4 mi4 mi4:2 mi4 mi4 mi4:2 mi4 sol4 do4:1.5 re4:.5 mi4:4 fa4 fa4 fa4:1.5 fa4:.5 fa4 mi4 mi4 mi4:.5 mi4:.5 mi4 re4 re4 mi4 re4:2 sol4:2 mi4 mi4 mi4:2 mi4 mi4 mi4:2 mi4 sol4 do4:1.5 re4:.5 mi4:4 fa4 fa4 fa4:1.5 fa4:.5 fa4 mi4 mi4 mi4:.5 mi4:.5 sol4 sol4 fa4 re4 do4:4',
 L:'do3 mi3+sol3 sol2 mi3+sol3 do3 mi3+sol3 sol2 mi3+sol3 do3 mi3+sol3 sol2 mi3+sol3 do3 mi3+sol3 sol2 mi3+sol3 fa2 fa3+la3 do3 fa3+la3 do3 mi3+sol3 sol2 mi3+sol3 sol2 si2+fa3 re3 si2+fa3 sol2 si2+fa3 re3 si2+fa3 do3 mi3+sol3 sol2 mi3+sol3 do3 mi3+sol3 sol2 mi3+sol3 do3 mi3+sol3 sol2 mi3+sol3 do3 mi3+sol3 sol2 mi3+sol3 fa2 fa3+la3 do3 fa3+la3 do3 mi3+sol3 sol2 mi3+sol3 sol2 si2+fa3 re3 si2+fa3 do3+mi3+sol3:4'},
{id:'canon2', two:true, title:'Frate Ioane în canon', sub:'Tradițional · 4/4', lvl:'Mediu', bpm:100,
 tip:'Aceeași melodie în ambele mâini, decalat cu două măsuri. Exercițiu de independență.',
 R:'sol4 la4 si4 sol4 sol4 la4 si4 sol4 si4 do5 re5:2 si4 do5 re5:2 re5:.5 mi5:.5 re5:.5 do5:.5 si4 sol4 re5:.5 mi5:.5 re5:.5 do5:.5 si4 sol4 sol4 re4 sol4:2 sol4 re4 sol4:2 p:8',
 L:'p:8 sol3 la3 si3 sol3 sol3 la3 si3 sol3 si3 do4 re4:2 si3 do4 re4:2 re4:.5 mi4:.5 re4:.5 do4:.5 si3 sol3 re4:.5 mi4:.5 re4:.5 do4:.5 si3 sol3 sol3 re3 sol3:2 sol3 re3 sol3:2'},
{id:'green2', two:true, title:'Greensleeves', sub:'Tradițional englez · 3/4', lvl:'Avansat', bpm:88,
 tip:'Primul cântec în La minor, cu Sol♯. Stânga: bas, apoi acord pe timpii 2–3.',
 R:'la4 do5:2 re5 mi5:1.5 fa5:.5 mi5 re5:2 si4 sol4:1.5 la4:.5 si4 do5:2 la4 la4:1.5 sol#4:.5 la4 si4:2 sol#4 mi4:2 la4 do5:2 re5 mi5:1.5 fa5:.5 mi5 re5:2 si4 sol4:1.5 la4:.5 si4 do5:1.5 si4:.5 la4 sol#4:1.5 fa#4:.5 sol#4 la4:3',
 L:'p:1 la2 do3+mi3:2 la2 do3+mi3:2 sol2 si2+re3:2 sol2 si2+re3:2 la2 do3+mi3:2 mi2 sol#2+si2:2 mi2 sol#2+si2:2 la2 do3+mi3:2 la2 do3+mi3:2 la2 do3+mi3:2 sol2 si2+re3:2 sol2 si2+re3:2 la2 do3+mi3:2 mi2 sol#2+si2:2 la2+mi3+la3:3'},
{id:'pach2', two:true, title:'Canon în Re', sub:'J. Pachelbel · simplificat', lvl:'Avansat', bpm:72,
 tip:'Re major, cu Fa♯ și Do♯. Basul se repetă de trei ori, dreapta devine tot mai mișcată.',
 R:'fa#5:2 mi5:2 re5:2 do#5:2 si4:2 la4:2 si4:2 do#5:2 re5:2 do#5:2 si4:2 la4:2 sol4:2 fa#4:2 sol4:2 mi4:2 re4 fa#4 la4 sol4 fa#4 re4 fa#4 mi4 re4 si3 re4 la4 sol4 si4 la4 sol4 fa#4:4',
 L:'re3:2 la2:2 si2:2 fa#2:2 sol2:2 re2:2 sol2:2 la2:2 re3+la3:2 la2+mi3:2 si2+fa#3:2 fa#2+do#3:2 sol2+re3:2 re2+la2:2 sol2+re3:2 la2+mi3:2 re3+la3:2 la2+mi3:2 si2+fa#3:2 fa#2+do#3:2 sol2+re3:2 re2+la2:2 sol2+re3:2 la2+mi3:2 re2+la2+re3:4'},
{id:'menuet2', two:true, title:'Menuet în Sol', sub:'C. Petzold · stânga simplificată', lvl:'Avansat', bpm:84,
 tip:'Dreapta cântă optimi rapide, stânga ține note lungi. Fa♯ în ambele mâini.',
 R:'re5 sol4:.5 la4:.5 si4:.5 do5:.5 re5 sol4 sol4 mi5 do5:.5 re5:.5 mi5:.5 fa#5:.5 sol5 sol4 sol4 do5 re5:.5 do5:.5 si4:.5 la4:.5 si4 do5:.5 si4:.5 la4:.5 sol4:.5 fa#4 sol4:.5 la4:.5 si4:.5 sol4:.5 la4:3 re5 sol4:.5 la4:.5 si4:.5 do5:.5 re5 sol4 sol4 mi5 do5:.5 re5:.5 mi5:.5 fa#5:.5 sol5 sol4 sol4 do5 re5:.5 do5:.5 si4:.5 la4:.5 si4 do5:.5 si4:.5 la4:.5 sol4:.5 la4 si4:.5 la4:.5 sol4:.5 fa#4:.5 sol4:3',
 L:'sol3:2 la3 si3:3 do4:3 si3:3 la3:3 sol3:3 re3:3 re3 fa#3 la3 sol3:2 la3 si3:3 do4:3 si3:3 la3:3 sol3:3 re3:3 sol3 re3 sol2'},
{id:'elisa2', two:true, title:'Pentru Elisa', sub:'L. van Beethoven · prima parte', lvl:'Avansat', bpm:96,
 tip:'Mâinile își dau ștafeta: stânga cântă arpegiul, dreapta îl continuă.',
 R:'mi5:.5 re#5:.5 mi5:.5 re#5:.5 mi5:.5 si4:.5 re5:.5 do5:.5 la4:1 p:.5 do4:.5 mi4:.5 la4:.5 si4:1 p:.5 mi4:.5 sol#4:.5 si4:.5 do5:1 p:.5 mi4:.5 mi5:.5 re#5:.5 mi5:.5 re#5:.5 mi5:.5 si4:.5 re5:.5 do5:.5 la4:1 p:.5 do4:.5 mi4:.5 la4:.5 si4:1 p:.5 mi4:.5 do5:.5 si4:.5 la4:3',
 L:'p:1 p:3 la2:.5 mi3:.5 la3:.5 p:1.5 mi2:.5 mi3:.5 sol#3:.5 p:1.5 la2:.5 mi3:.5 la3:.5 p:1.5 p:3 la2:.5 mi3:.5 la3:.5 p:1.5 mi2:.5 mi3:.5 sol#3:.5 p:1.5 la2:.5 mi3:.5 la3:.5'},
/* ---------- o mână (încălzire) ---------- */
{id:'pasi',title:'Primii pași',sub:'Exercițiu',lvl:'Începător',bpm:80,R:'do4 re4 mi4:2 mi4 re4 do4:2 do4 re4 mi4 fa4 sol4:2 sol4 fa4 mi4 re4 do4:2'},
{id:'gama',title:'Gama Do major',sub:'Exercițiu',lvl:'Începător',bpm:90,R:'do4 re4 mi4 fa4 sol4 la4 si4 do5:2 si4 la4 sol4 fa4 mi4 re4 do4:2'},
{id:'steluta',title:'Sclipește, steluță',sub:'Tradițional',lvl:'Începător',bpm:100,R:'do4 do4 sol4 sol4 la4 la4 sol4:2 fa4 fa4 mi4 mi4 re4 re4 do4:2 sol4 sol4 fa4 fa4 mi4 mi4 re4:2 sol4 sol4 fa4 fa4 mi4 mi4 re4:2 do4 do4 sol4 sol4 la4 la4 sol4:2 fa4 fa4 mi4 mi4 re4 re4 do4:2'},
{id:'miel',title:'Mielușelul',sub:'Tradițional',lvl:'Începător',bpm:110,R:'mi4 re4 do4 re4 mi4 mi4 mi4:2 re4 re4 re4:2 mi4 sol4 sol4:2 mi4 re4 do4 re4 mi4 mi4 mi4 mi4 re4 re4 mi4 re4 do4:4'},
{id:'oda',title:'Oda bucuriei',sub:'L. van Beethoven',lvl:'Începător',bpm:100,R:'mi4 mi4 fa4 sol4 sol4 fa4 mi4 re4 do4 do4 re4 mi4 mi4:1.5 re4:.5 re4:2 mi4 mi4 fa4 sol4 sol4 fa4 mi4 re4 do4 do4 re4 mi4 re4:1.5 do4:.5 do4:2'},
{id:'ioane',title:'Frate Ioane',sub:'Tradițional',lvl:'Începător',bpm:110,R:'sol4 la4 si4 sol4 sol4 la4 si4 sol4 si4 do5 re5:2 si4 do5 re5:2 re5:.5 mi5:.5 re5:.5 do5:.5 si4 sol4 re5:.5 mi5:.5 re5:.5 do5:.5 si4 sol4 sol4 re4 sol4:2 sol4 re4 sol4:2'},
{id:'clopotei',title:'Clopoței, clopoței',sub:'J. Pierpont',lvl:'Începător',bpm:120,R:'mi4 mi4 mi4:2 mi4 mi4 mi4:2 mi4 sol4 do4:1.5 re4:.5 mi4:4 fa4 fa4 fa4:1.5 fa4:.5 fa4 mi4 mi4 mi4:.5 mi4:.5 mi4 re4 re4 mi4 re4:2 sol4:2 mi4 mi4 mi4:2 mi4 mi4 mi4:2 mi4 sol4 do4:1.5 re4:.5 mi4:4 fa4 fa4 fa4:1.5 fa4:.5 fa4 mi4 mi4 mi4:.5 mi4:.5 sol4 sol4 fa4 re4 do4:4'},
{id:'zi',title:'Melodia de ziua ta',sub:'Tradițional',lvl:'Începător',bpm:100,R:'sol4:.75 sol4:.25 la4 sol4 do5 si4:2 sol4:.75 sol4:.25 la4 sol4 re5 do5:2 sol4:.75 sol4:.25 sol5 mi5 do5 si4 la4:2 fa5:.75 fa5:.25 mi5 do5 re5 do5:2'},
{id:'elisa',title:'Pentru Elisa',sub:'L. van Beethoven · doar melodia',lvl:'Mediu',bpm:110,R:'mi5:.5 re#5:.5 mi5:.5 re#5:.5 mi5:.5 si4:.5 re5:.5 do5:.5 la4:1.5 do4:.5 mi4:.5 la4:.5 si4:1.5 mi4:.5 sol#4:.5 si4:.5 do5:1.5 mi4:.5 mi5:.5 re#5:.5 mi5:.5 re#5:.5 mi5:.5 si4:.5 re5:.5 do5:.5 la4:1.5 do4:.5 mi4:.5 la4:.5 si4:1.5 mi4:.5 do5:.5 si4:.5 la4:3'}
];
