// Més encàrrecs i mediacions. Tot és propi i les dades són inventades.
const NOTA2 = 'Dades inventades per a practicar.';
const ESCRIPTURA2 = {
REDACCIONS: [
 {id:'arbres',nom:'Carta a l\'ajuntament',text:'L\'ajuntament vol tallar els arbres de la teua avinguda per a fer-hi un aparcament. Escriu una carta a la regidora d\'Urbanisme.',punts:['Explica què suposen eixos arbres per al barri.','Raona per què el projecte et sembla un error.','Proposa una alternativa per a aparcar.'],es:'Carta formal contra la tala de árboles de una avenida.',ru:'Официальное письмо в мэрию: против вырубки деревьев ради парковки.'},
 {id:'teletreball',nom:'Article d\'opinió',text:'Una revista laboral pregunta als lectors si el teletreball ha vingut per a quedar-se. Escriu-hi un article amb la teua opinió.',punts:['Compara treballar a casa i treballar en l\'oficina.','Defén la teua postura amb exemples concrets.','Digues quines condicions hauria de garantir l\'empresa.'],es:'Artículo de opinión sobre el teletrabajo.',ru:'Статья с вашим мнением об удалённой работе.'},
 {id:'viatge',nom:'Carta de reclamació',text:'Has fet un viatge organitzat i quasi res no era com deia el fullet. Escriu una carta a l\'agència de viatges.',punts:['Descriu què havies contractat i què et vas trobar.','Explica quins perjuís t\'ha causat.','Demana una compensació i fixa un termini de resposta.'],es:'Carta de reclamación a una agencia de viajes.',ru:'Письмо-претензия в турагентство: поездка была не такой, как обещали.'},
 {id:'festes',nom:'Article per al llibre de festes',text:'La comissió de festes del teu poble t\'ha demanat un article sobre com han canviat les festes en els últims anys.',punts:['Recorda com eren les festes quan eres menut o menuda.','Valora un canvi que t\'agrada i un altre que no.','Convida la gent jove a participar-hi.'],es:'Artículo para el libro de fiestas del pueblo.',ru:'Статья в праздничный сборник посёлка: как изменились праздники.'},
 {id:'beca',nom:'Carta de motivació',text:'Una fundació ofereix una estada de tres mesos en un altre país per a aprendre un ofici. Escriu una carta per a demanar-la.',punts:['Presenta\'t i explica quina experiència tens.','Raona per què has triat eixe ofici i eixe país.','Conta com aprofitaràs a la tornada allò que hages aprés.'],es:'Carta de motivación para una estancia en el extranjero.',ru:'Мотивационное письмо: поездка за границу на три месяца учиться ремеслу.'},
 {id:'mercat',nom:'Carta al director',text:'Han anunciat que tancaran el mercat municipal perquè cada vegada té menys parades obertes. Escriu una carta al director d\'un diari.',punts:['Explica quin paper ha tingut el mercat en el barri.','Analitza per què ha perdut clients.','Suggerix dos mesures per a salvar-lo.'],es:'Carta a un periódico contra el cierre del mercado.',ru:'Письмо в газету: не закрывайте муниципальный рынок.'},
],
MEDIACIONS: [
 {id:'son',nom:'Com dormim',es:'Texto para la revista de un centro de salud sobre el sueño.',ru:'Текст для журнала поликлиники: как мы спим.',
  encarrec:'El centre de salut del teu barri publica una revista per als pacients. A partir de la infografia, escriu un text que explique com dormim i que done consells per a descansar millor.',
  inf:{titol:'Dormim prou?',nota:NOTA2,blocs:[
   {tipus:'barres',titol:'Hores de son entre setmana, per edats',unitat:'h',d:[['De 12 a 17 anys',7.4],['De 18 a 34 anys',6.9],['De 35 a 64 anys',6.5],['65 anys o més',6.8]]},
   {tipus:'barres',titol:'Què ens lleva la son',unitat:'%',d:[['Preocupacions',37],['Pantalles',29],['Soroll i calor',20],['Horaris de faena',14]]},
   {tipus:'xifres',d:[['3 de cada 5','persones miren el mòbil ja dins del llit'],['1 h 10 min','més dormim els caps de setmana'],['24 %','es desperta cansat quasi cada dia']]}]}},
 {id:'mascotes',nom:'Animals a casa',es:'Texto para la web municipal sobre la adopción de animales.',ru:'Текст для сайта мэрии: домашние животные и приют.',
  encarrec:'L\'ajuntament prepara una campanya per a fomentar l\'adopció d\'animals. A partir de la infografia, escriu un text per a la web municipal que explique la situació i anime a adoptar amb responsabilitat.',
  inf:{titol:'Tenim animals a casa?',nota:NOTA2,blocs:[
   {tipus:'barres',titol:'Llars amb animals',unitat:'%',d:[['Gos',27],['Gat',16],['Pardals',7],['Peixos',4]]},
   {tipus:'barres',titol:'D\'on ve l\'animal',unitat:'%',d:[['Regal d\'un conegut',42],['Compra',31],['Refugi',19],['El van trobar al carrer',8]]},
   {tipus:'xifres',d:[['640','animals han entrat enguany en el refugi municipal'],['410','han trobat una casa nova'],['850 €','costa mantindre un gos durant un any']]}]}},
 {id:'joves',nom:'Quan se\'n van de casa els jóvens',es:'Texto para una revista sobre la emancipación de los jóvenes.',ru:'Текст для журнала: когда молодые уезжают от родителей.',
  encarrec:'Col·labores amb la revista d\'una associació juvenil. A partir de la infografia, escriu un text que explique per què els jóvens tarden a independitzar-se i què els podria ajudar.',
  inf:{titol:'Viure pel teu compte',nota:NOTA2,blocs:[
   {tipus:'barres',titol:'Edat mitjana en què se\'n van de casa',unitat:'anys',d:[['Fa vint anys',27],['Fa deu anys',29],['Enguany',31]]},
   {tipus:'barres',titol:'Per què encara viuen amb la família',unitat:'%',d:[['Lloguer massa car',48],['Contracte temporal',26],['Encara estudien',17],['Ho preferixen',9]]},
   {tipus:'xifres',d:[['52 %','del sou s\'emporta el lloguer d\'un pis menut'],['4 de cada 10','que se n\'han anat compartixen pis'],['1 de cada 6','ha tornat a casa dels pares']]}]}},
 {id:'esport',nom:'Ens movem?',es:'Texto para el polideportivo municipal sobre actividad física.',ru:'Текст для муниципального спорткомплекса: кто занимается спортом.',
  encarrec:'Treballes en el poliesportiu municipal. A partir de la infografia, escriu un text per al fullet de la temporada nova que explique quant ens movem i que convide els veïns a fer exercici.',
  inf:{titol:'Quant ens movem?',nota:NOTA2,blocs:[
   {tipus:'barres',titol:'Amb quina freqüència fem esport',unitat:'%',d:[['Quasi cada dia',18],['Dos o tres dies per setmana',34],['De tant en tant',21],['Mai',27]]},
   {tipus:'barres',titol:'Activitats preferides',unitat:'%',d:[['Caminar',41],['Gimnàs',23],['Natació',15],['Bicicleta',12],['Esports d\'equip',9]]},
   {tipus:'xifres',d:[['8 hores','passem assegudes o asseguts cada dia'],['30 minuts','a bon pas ja milloren la salut'],['58 %','dels qui no fan esport diuen que no tenen temps']]}]}},
 {id:'residus',nom:'Què fem amb els residus',es:'Texto para la comunidad de vecinos sobre el reciclaje.',ru:'Текст для жильцов дома: как мы сортируем мусор.',
  encarrec:'Eres el president o la presidenta de la teua comunitat de veïns. A partir de la infografia, escriu un text per al tauler de la finca que explique com reciclem i què podem fer millor.',
  inf:{titol:'Reciclem bé?',nota:NOTA2,blocs:[
   {tipus:'barres',titol:'Què separem a casa',unitat:'%',d:[['Vidre',74],['Paper i cartó',69],['Envasos',63],['Restes de menjar',35]]},
   {tipus:'barres',titol:'Errors més habituals',unitat:'%',d:[['Joguets en els envasos',38],['Tovallons bruts en el paper',34],['Gots trencats en el vidre',28]]},
   {tipus:'xifres',d:[['1,2 kg','de residus fa cada persona al dia'],['1 de cada 4','bosses va al contenidor equivocat'],['200 metres','és la distància màxima fins al contenidor més pròxim']]}]}},
 {id:'compres',nom:'Comprar per internet',es:'Texto para una asociación de comerciantes sobre las compras en línea.',ru:'Текст для союза магазинов: покупки в интернете и магазины района.',
  encarrec:'L\'associació de comerciants del teu poble edita un butlletí. A partir de la infografia, escriu un text que explique com han canviat les nostres compres i que defenga les botigues de barri.',
  inf:{titol:'On comprem?',nota:NOTA2,blocs:[
   {tipus:'barres',titol:'Persones que compren per internet cada mes',unitat:'%',d:[['Fa deu anys',19],['Fa cinc anys',38],['Enguany',57]]},
   {tipus:'barres',titol:'Què comprem per internet',unitat:'%',d:[['Roba i calcer',36],['Aparells electrònics',27],['Viatges i entrades',24],['Menjar',13]]},
   {tipus:'xifres',d:[['3 de cada 10','peces de roba es tornen'],['12','botigues del centre han tancat en tres anys'],['64 %','dels veïns valora el tracte de les botigues de barri']]}]}},
 {id:'voluntaris',nom:'Gent que ajuda',es:'Texto para captar voluntarios en una entidad social.',ru:'Текст для благотворительной организации: кто становится волонтёром.',
  encarrec:'Formes part d\'una entitat social que busca voluntaris. A partir de la infografia, escriu un text per a la seua web que explique qui hi col·labora i que anime altres persones a apuntar-s\'hi.',
  inf:{titol:'Qui fa voluntariat?',nota:NOTA2,blocs:[
   {tipus:'barres',titol:'Voluntaris per edats',unitat:'%',d:[['De 18 a 30 anys',24],['De 31 a 45 anys',17],['De 46 a 64 anys',28],['65 anys o més',31]]},
   {tipus:'barres',titol:'En què col·laboren',unitat:'%',d:[['Repartiment d\'aliments',33],['Companyia a persones majors',29],['Classes de reforç',22],['Medi ambient',16]]},
   {tipus:'xifres',d:[['3 hores','dedica cada voluntari a la setmana'],['7 de cada 10','continuen després del primer any'],['180','persones esperen que algú les acompanye']]}]}},
 {id:'llengues',nom:'Les llengües del barri',es:'Texto para la web de una escuela de adultos sobre las lenguas del barrio.',ru:'Текст для сайта школы для взрослых: на каких языках говорят в районе.',
  encarrec:'Treballes en una escola de persones adultes. A partir de la infografia, escriu un text per a la seua web que explique quines llengües es parlen al barri i que anime els veïns a apuntar-se a classes de valencià.',
  inf:{titol:'Quantes llengües parlem?',nota:NOTA2,blocs:[
   {tipus:'barres',titol:'Alumnes de valencià segons la llengua de casa',unitat:'%',d:[['Castellà',46],['Àrab',17],['Romanés',15],['Ucraïnés i rus',13],['Altres',9]]},
   {tipus:'barres',titol:'Per què estudien valencià',unitat:'%',d:[['Per la faena',44],['Per a ajudar els fills',31],['Per a integrar-se',25]]},
   {tipus:'xifres',d:[['23','llengües diferents se senten al barri'],['2 de cada 3','alumnes l\'usen ja fora de classe'],['90','places noves s\'obrin al setembre']]}]}},
],
};
if (typeof module === 'undefined') { REDACCIONS.push(...ESCRIPTURA2.REDACCIONS); MEDIACIONS.push(...ESCRIPTURA2.MEDIACIONS); }
else module.exports = ESCRIPTURA2;
