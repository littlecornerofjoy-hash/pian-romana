/* Lecțiile de teorie. Note ca numere MIDI: Do4 = 60 (Do central), Do3 = 48, Do5 = 72.
   demos: butoane care cântă și aprind clapele. seq: [note sau [acord], durată în timpi].
   staff: note desenate pe portativ (h:'L' = cheia fa). widget: unealtă interactivă. */
window.PIAN_THEORY = [
{id:'claviatura', title:'Claviatura și notele',
 html:`<p>Pianul are clape albe și negre. Cele <b>negre</b> stau în grupuri de <b>două</b> și de <b>trei</b>: după ele te orientezi.</p>
<ul><li><b>Do</b> este clapa albă din stânga grupului de <b>două</b> clape negre.</li>
<li><b>Fa</b> este clapa albă din stânga grupului de <b>trei</b> clape negre.</li>
<li>Notele albe se repetă mereu: <b>Do Re Mi Fa Sol La Si</b>, apoi iar Do.</li></ul>
<p>De la un Do la următorul Do este o <b>octavă</b>. Ca să știm care Do, punem un număr: <b>Do4</b> este <b>Do central</b>, cam la mijlocul pianului, de obicei sub numele mărcii. Do3 este cu o octavă mai jos, Do5 cu o octavă mai sus.</p>
<p>În partituri internaționale vei vedea literele <b>C D E F G A B</b>: C = Do, D = Re, E = Mi, F = Fa, G = Sol, A = La, B = Si.</p>`,
 demos:[{label:'Arată toți Do',seq:[[48,1],[60,1],[72,1],[84,1]]},{label:'Arată toți Fa',seq:[[53,1],[65,1],[77,1]]},{label:'Do Re Mi Fa Sol La Si Do',seq:[[60,.5],[62,.5],[64,.5],[65,.5],[67,.5],[69,.5],[71,.5],[72,1]]}]},
{id:'portativ', title:'Portativul și cheile',
 html:`<p>Notele se scriu pe <b>portativ</b>: 5 linii și 4 spații. Cu cât nota e mai sus pe portativ, cu atât sună mai sus.</p>
<p><b>Cheia sol</b> 𝄞 se folosește de obicei pentru <b>mâna dreaptă</b>. Bucla ei înconjoară linia a doua, unde stă Sol4.</p>
<ul><li>Pe linii, de jos în sus: <b>Mi Sol Si Re Fa</b>.</li><li>În spații: <b>Fa La Do Mi</b>.</li></ul>
<p><b>Cheia fa</b> 𝄢 se folosește pentru <b>mâna stângă</b>. Cele două puncte stau în jurul liniei lui Fa3.</p>
<ul><li>Pe linii, de jos în sus: <b>Sol Si Re Fa La</b>.</li><li>În spații: <b>La Do Mi Sol</b>.</li></ul>
<p>Notele care ies din portativ primesc <b>linii suplimentare</b>. <b>Do central</b> stă pe o linie suplimentară exact între cele două portative. Împreună, cele două portative legate cu o acoladă formează <b>sistemul de pian</b>.</p>`,
 staff:[{m:64},{m:67},{m:71},{m:74},{m:77},{m:60},{m:43,h:'L'},{m:47,h:'L'},{m:50,h:'L'},{m:53,h:'L'},{m:57,h:'L'}],
 demos:[{label:'Liniile din cheia sol',seq:[[64,1],[67,1],[71,1],[74,1],[77,1]]},{label:'Liniile din cheia fa',seq:[[43,1],[47,1],[50,1],[53,1],[57,1]]}]},
{id:'durate', title:'Duratele notelor și pauzele',
 html:`<p>Forma notei arată <b>cât timp</b> o ții apăsată. Numărăm în <b>timpi</b> (bătăi egale, ca la ceas).</p>
<div class="dur"><div><span>𝅝</span>notă întreagă<b>4 timpi</b></div><div><span>𝅗𝅥</span>doime<b>2 timpi</b></div><div><span>𝅘𝅥</span>pătrime<b>1 timp</b></div><div><span>𝅘𝅥𝅮</span>optime<b>½ timp</b></div><div><span>𝅘𝅥𝅯</span>șaisprezecime<b>¼ timp</b></div></div>
<p><b>Punctul</b> de după notă o lungește cu încă jumătate din ea: doimea cu punct are 3 timpi, pătrimea cu punct are 1½.</p>
<p>Fiecare durată are o <b>pauză</b> la fel de lungă, în care nu cânți nimic:</p>
<div class="dur"><div><span>𝄻</span>pauză de notă întreagă</div><div><span>𝄼</span>pauză de doime</div><div><span>𝄽</span>pauză de pătrime</div><div><span>𝄾</span>pauză de optime</div></div>
<p>În cascada aplicației, durata se vede direct: o bară lungă înseamnă o notă lungă.</p>`,
 demos:[{label:'Întreagă, doimi, pătrimi',click:true,bpm:80,seq:[[60,4],[64,2],[64,2],[67,1],[67,1],[67,1],[67,1]]},{label:'Optimi și șaisprezecimi',click:true,bpm:80,seq:[[67,1],[65,.5],[64,.5],[62,.25],[64,.25],[65,.25],[67,.25],[72,2]]},{label:'Pătrime cu punct + optime',click:true,bpm:80,seq:[[64,1.5],[62,.5],[62,2],[64,1.5],[60,.5],[60,2]]}]},
{id:'masura', title:'Măsura și ritmul',
 html:`<p>Timpii se grupează în <b>măsuri</b>, despărțite pe portativ de o <b>bară verticală</b>. Primul timp din fiecare măsură este cel mai apăsat.</p>
<p>La începutul piesei, o fracție arată <b>măsura</b>. Numărul de sus spune câți timpi are măsura. Cel de jos spune ce notă ține un timp (4 = pătrimea).</p>
<ul><li><b>4/4</b> – patru timpi: <b>UNU</b> doi trei patru. Cea mai folosită (Oda bucuriei, Clopoței).</li>
<li><b>3/4</b> – trei timpi: <b>UNU</b> doi trei, ca un vals (Melodia de ziua ta, Greensleeves, Menuet).</li>
<li><b>2/4</b> – doi timpi, ca un marș.</li></ul>
<p>Unele cântece pornesc cu o măsură incompletă, numită <b>anacruză</b>. „Melodia de ziua ta” începe pe timpul 3, de aceea primul acord din stânga vine abia după primele două note.</p>
<p>Ca să ții ritmul, <b>numără cu voce tare</b> când exersezi, iar la final folosește modul „În ritm”.</p>`,
 demos:[{label:'Ascultă 4/4',click:true,bpm:100,seq:[[48,1],[55,1],[52,1],[55,1],[48,1],[55,1],[52,1],[55,1]]},{label:'Ascultă 3/4 (vals)',click:true,bpm:120,meter:3,seq:[[48,1],[[52,55],1],[[52,55],1],[43,1],[[50,53],1],[[50,53],1],[48,1],[[52,55],1],[[52,55],1]]}]},
{id:'alteratii', title:'Ton, semiton, diezi și bemoli',
 html:`<p><b>Semitonul</b> este cea mai mică distanță la pian: de la o clapă la vecina ei imediată, albă sau neagră. <b>Tonul</b> are două semitonuri.</p>
<p>Între <b>Mi–Fa</b> și <b>Si–Do</b> nu e clapă neagră, deci sunt semitonuri. Între celelalte clape albe vecine e un ton.</p>
<ul><li><b>Diezul ♯</b> urcă nota un semiton: Fa♯ este clapa neagră din dreapta lui Fa.</li>
<li><b>Bemolul ♭</b> coboară nota un semiton: Si♭ este clapa neagră din stânga lui Si.</li>
<li><b>Becarul ♮</b> anulează diezul sau bemolul.</li></ul>
<p>Aceeași clapă neagră are două nume: <b>Do♯ = Re♭</b>, Fa♯ = Sol♭.</p>
<p>Diezii sau bemolii de la începutul portativului formează <b>armura</b> și sunt valabili în toată piesa. Cei apăruți pe parcurs sunt valabili doar până la sfârșitul măsurii.</p>`,
 demos:[{label:'Semiton: Mi–Fa',seq:[[64,1],[65,1]]},{label:'Ton: Do–Re',seq:[[60,1],[62,1]]},{label:'Fa și Fa♯',seq:[[65,1],[66,1]]},{label:'Toate semitonurile Do–Do',seq:[[60,.35],[61,.35],[62,.35],[63,.35],[64,.35],[65,.35],[66,.35],[67,.35],[68,.35],[69,.35],[70,.35],[71,.35],[72,1]]}]},
{id:'gama-majora', title:'Gama majoră',
 html:`<p>O <b>gamă</b> este un șir de 8 note care urcă de la o notă (<b>tonica</b>) până la aceeași notă, o octavă mai sus. Gama majoră sună luminos și vesel.</p>
<p>Rețeta ei este mereu aceeași: <b>T T S T T T S</b> (ton, ton, semiton, ton, ton, ton, semiton).</p>
<p>Pe clapele albe, de la Do la Do, rețeta iese de la sine: <b>Do major</b> nu are nicio clapă neagră. Dacă pornești de la altă notă, ai nevoie de clape negre ca să păstrezi rețeta:</p>
<ul><li><b>Sol major</b>: un diez, Fa♯ (îl ai în Menuet).</li><li><b>Re major</b>: Fa♯ și Do♯ (Canon în Re).</li><li><b>Fa major</b>: un bemol, Si♭.</li></ul>
<p>Diezii apar mereu în ordinea <b>Fa Do Sol Re La Mi Si</b>, iar bemolii în ordinea <b>Si Mi La Re Sol Do Fa</b>.</p>`,
 widget:'scale', preset:{root:0,type:'maj'}},
{id:'gama-minora', title:'Gama minoră',
 html:`<p>Gama minoră sună mai trist sau mai misterios. Rețeta gamei minore naturale este <b>T S T T S T T</b>.</p>
<p><b>La minor</b> folosește aceleași clape albe ca Do major, dar pornește de la La. Spunem că La minor este <b>relativa</b> lui Do major. Orice gamă majoră are o relativă minoră, pe treapta a 6-a.</p>
<p>Des se urcă treapta a 7-a cu un semiton. Așa obții gama <b>minoră armonică</b>, iar în La minor apare <b>Sol♯</b>. De aceea vezi Sol♯ în „Greensleeves” și în „Pentru Elisa”: ambele sunt în La minor.</p>`,
 widget:'scale', preset:{root:9,type:'min'}},
{id:'intervale', title:'Intervale',
 html:`<p>Un <b>interval</b> este distanța dintre două note. Se numește după câte trepte cuprinde, numărând ambele capete: Do–Mi are trei trepte (Do, Re, Mi), deci e o <b>terță</b>.</p>
<table class="iv"><tr><th>Interval</th><th>Semitonuri</th><th>De la Do</th></tr>
<tr><td>secundă mică / mare</td><td>1 / 2</td><td>Do♯ / Re</td></tr>
<tr><td>terță mică / mare</td><td>3 / 4</td><td>Mi♭ / Mi</td></tr>
<tr><td>cvartă perfectă</td><td>5</td><td>Fa</td></tr>
<tr><td>triton</td><td>6</td><td>Fa♯</td></tr>
<tr><td>cvintă perfectă</td><td>7</td><td>Sol</td></tr>
<tr><td>sextă mică / mare</td><td>8 / 9</td><td>La♭ / La</td></tr>
<tr><td>septimă mică / mare</td><td>10 / 11</td><td>Si♭ / Si</td></tr>
<tr><td>octavă</td><td>12</td><td>Do</td></tr></table>
<p>Terțele și cvintele stau la baza acordurilor. Antrenează-ți urechea mai jos: aplicația cântă două note, tu ghicești intervalul.</p>`,
 widget:'ear', preset:{kind:'interval'}},
{id:'acorduri', title:'Acorduri',
 html:`<p>Un <b>acord</b> înseamnă mai multe note cântate deodată. Cel mai simplu este <b>trisonul</b>: trei note așezate din terță în terță, de exemplu Do–Mi–Sol.</p>
<ul><li><b>Major</b> = terță mare + terță mică (4 + 3 semitonuri), sună luminos. Do major: Do Mi Sol.</li>
<li><b>Minor</b> = terță mică + terță mare (3 + 4), sună trist. La minor: La Do Mi.</li>
<li><b>Micșorat</b> = 3 + 3, sună tensionat. <b>Mărit</b> = 4 + 4, sună suspendat.</li>
<li><b>Septima de dominantă</b> = acord major + încă o terță mică. Sol7: Sol Si Re Fa. Vrea să se rezolve spre Do.</li></ul>
<p>Notele acordului pot fi așezate și altfel. Mi–Sol–Do și Sol–Do–Mi sunt <b>răsturnări</b> ale lui Do major. Le folosești ca să muți mâna cât mai puțin.</p>
<p>În notația cu litere, „m” înseamnă minor: <b>Am</b> = La minor, <b>G7</b> = Sol cu septimă.</p>`,
 widget:'chord'},
{id:'tonalitate', title:'Acompaniamentul mâinii stângi',
 html:`<p>În fiecare tonalitate, trei acorduri apar peste tot. Le numerotăm după treapta pe care pornesc:</p>
<ul><li><b>I – tonica</b>, „acasă”. În Do major: <b>Do</b>.</li><li><b>IV – subdominanta</b>. În Do major: <b>Fa</b>.</li><li><b>V – dominanta</b>, care cere întoarcerea acasă. În Do major: <b>Sol</b> sau Sol7.</li></ul>
<p>Cu I, IV și V poți acompania mii de cântece. Altă progresie foarte folosită este <b>I – V – vi – IV</b>: Do, Sol, La minor, Fa.</p>
<p>Mâna stângă le poate cânta în mai multe feluri. Încearcă-le în ordine, de la simplu la greu:</p>
<ol><li><b>Bas simplu</b>: doar nota de bază, pe timpul 1 (Oda bucuriei).</li><li><b>Acord plin</b>, ținut toată măsura (Melodia de ziua ta).</li><li><b>Um-pa</b>: bas pe timpul 1, acord pe timpul 2 (Clopoței, Greensleeves).</li><li><b>Bas Alberti</b>: jos–sus–mijloc–sus, de exemplu Do Sol Mi Sol (des întâlnit la Mozart).</li><li><b>Arpegiu</b>: notele acordului una după alta (Pentru Elisa).</li></ol>`,
 demos:[{label:'I – IV – V – I',bpm:70,seq:[[[48,52,55],2],[[48,53,57],2],[[47,50,55],2],[[48,52,55],2]]},{label:'I – V – vi – IV',bpm:70,seq:[[[48,52,55],2],[[47,50,55],2],[[45,48,52],2],[[45,48,53],2]]},{label:'Um-pa',bpm:100,seq:[[48,1],[[52,55],1],[43,1],[[52,55],1],[41,1],[[53,57],1],[43,1],[[50,53],1]]},{label:'Bas Alberti',bpm:100,seq:[[48,.5],[55,.5],[52,.5],[55,.5],[48,.5],[55,.5],[52,.5],[55,.5],[48,.5],[57,.5],[53,.5],[57,.5],[47,.5],[55,.5],[50,.5],[55,.5],[48,2]]},{label:'Arpegiu La minor',bpm:100,seq:[[45,.5],[52,.5],[57,.5],[60,.5],[64,.5],[69,1.5]]}]},
{id:'degete', title:'Degetele și poziția mâinii',
 html:`<p>În partituri, degetele sunt numerotate la fel la ambele mâini: <b>1 = degetul mare</b>, 2 = arătătorul, 3 = mijlociul, 4 = inelarul, 5 = degetul mic.</p>
<ul><li><b>Poziția Do</b>, mâna dreaptă: degetul 1 pe Do4, apoi câte un deget pe fiecare clapă până la 5 pe Sol4.</li>
<li><b>Poziția Do</b>, mâna stângă: degetul 5 pe Do3 și 1 pe Sol3.</li>
<li>Ține mâna <b>rotunjită</b>, ca și cum ai ține o portocală. Apasă cu vârful degetelor, cu încheietura relaxată și la nivelul clapelor.</li></ul>
<p>Când o melodie iese din cele 5 clape, <b>treci degetul mare pe sub mână</b>. În gama Do major, mâna dreaptă urcă așa: <b>1 2 3</b>, degetul mare trece sub mână, apoi <b>1 2 3 4 5</b>. Mâna stângă urcă cu <b>5 4 3 2 1</b>, apoi degetul 3 trece peste: <b>3 2 1</b>.</p>
<p>Alege o degetație și păstreaz-o la fiecare repetare. Așa o memorează mâna.</p>`,
 demos:[{label:'Poziția Do – mâna dreaptă',seq:[[60,.5],[62,.5],[64,.5],[65,.5],[67,1]]},{label:'Poziția Do – mâna stângă',seq:[[48,.5],[50,.5],[52,.5],[53,.5],[55,1]]}]},
{id:'exersare', title:'Cum exersezi cu două mâini',
 html:`<ol><li><b>Ascultă întâi</b> piesa în modul „Ascultă”, ca să știi cum trebuie să sune.</li>
<li><b>Fiecare mână separat</b>: din „Setări”, la „Mâini”, alege Dreapta, apoi Stânga. Aplicația cântă singură cealaltă mână.</li>
<li><b>Împreună, încet</b>: „Așteaptă-mă” cu tempo 50–60%. Aplicația așteaptă până apeși toate notele unui acord.</li>
<li><b>Bucăți mici</b>: când o porțiune nu iese, repet-o de câteva ori, apoi reia de la început.</li>
<li><b>Crește tempoul</b> cu 10% după ce piesa iese de trei ori la rând fără greșeli.</li>
<li><b>„În ritm”</b> la final: acum contează și momentul în care apeși.</li></ol>
<p><b>15–20 de minute pe zi</b> te duc mai departe decât două ore o dată pe săptămână. Ordinea recomandată a pieselor pe două mâini: Melodia de ziua ta → Oda bucuriei → Clopoței → Frate Ioane în canon → Greensleeves → Canon în Re → Menuet în Sol → Pentru Elisa.</p>`},
{id:'semne', title:'Tempo, dinamică și alte semne',
 html:`<p><b>Tempoul</b> se scrie în italiană, deasupra primei măsuri:</p>
<ul><li><b>Largo, Adagio</b> – rar, lent.</li><li><b>Andante</b> – în pas de mers.</li><li><b>Moderato</b> – moderat.</li><li><b>Allegro</b> – repede și vioi. <b>Presto</b> – foarte repede.</li></ul>
<p><b>Dinamica</b> arată cât de tare cânți: <b>pp</b> (foarte încet), <b>p</b> (piano, încet), <b>mp</b>, <b>mf</b>, <b>f</b> (forte, tare), <b>ff</b> (foarte tare). <b>Crescendo</b> (&lt;) înseamnă din ce în ce mai tare, iar <b>decrescendo</b> (&gt;) din ce în ce mai încet. La pian, cât de tare sună o notă depinde de cât de repede apeși clapa.</p>
<ul><li><b>Legato</b> (un arc peste note): notele se leagă, fără pauză între ele.</li>
<li><b>Staccato</b> (un punct deasupra notei): nota se cântă scurt, desprins.</li>
<li><b>Ped.</b> și <b>*</b>: apeși pedala din dreapta, apoi o ridici. Pedala lasă notele să sune mai departe.</li>
<li><b>Semnele de repetiție</b> 𝄆 𝄇: cânți încă o dată porțiunea dintre ele. Casetele <b>1.</b> și <b>2.</b> arată finalul de la prima și de la a doua trecere.</li></ul>`}
];
