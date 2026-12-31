// Escriptura: encàrrecs, mediacions amb infografia, mostres amb comentari i fórmules. Tot és propi i les dades són inventades.
const REDACCIONS = [
 {id:'soroll',nom:'Carta de queixa',text:'El bar de baix de casa trau taules fins a la matinada i no pots dormir. Escriu una carta a l\'ajuntament.',punts:['Explica quin problema tens i des de quan.','Conta què has fet fins ara per a resoldre\'l.','Demana una solució concreta.'],es:'Carta formal al ayuntamiento por el ruido de un bar.',ru:'Официальное письмо в мэрию: шумный бар под домом.'},
 {id:'turisme',nom:'Article d\'opinió',text:'Un diari local ha obert un debat: ha de limitar la ciutat els pisos turístics? Escriu-hi un article amb la teua opinió.',punts:['Descriu com ha canviat la vida als barris.','Defén la teua postura amb dos arguments com a mínim.','Contesta a una raó de qui pensa el contrari.'],es:'Artículo de opinión sobre los pisos turísticos.',ru:'Статья с вашим мнением о туристических квартирах.'},
 {id:'curs',nom:'Correu formal',text:'La teua empresa vol oferir un curs als treballadors. Escriu a la directora per a proposar-ne un.',punts:['Presenta el tema del curs i a qui s\'adreça.','Justifica què hi guanyarà l\'empresa.','Explica com s\'organitzaria: horari, lloc i durada.'],es:'Correo formal para proponer un curso en la empresa.',ru:'Официальное письмо начальнице: предложить курс для сотрудников.'},
 {id:'local',nom:'Carta de sol·licitud',text:'Formes part d\'un grup de teatre aficionat que no té on assajar. Escriu a l\'alcaldessa per a demanar un espai municipal.',punts:['Presenta el grup i conta què heu fet fins ara.','Explica quin espai necessiteu i en quin horari.','Proposa què oferiríeu al poble a canvi.'],es:'Carta a la alcaldesa para pedir un local de ensayo.',ru:'Письмо в мэрию: попросить помещение для театрального кружка.'},
 {id:'mobils',nom:'Article per a una revista',text:'El teu institut ha passat un curs sense mòbils. Escriu un article per a la revista del centre.',punts:['Conta què ha canviat en el dia a dia.','Explica algun inconvenient de la norma.','Proposa què s\'hauria de fer el curs que ve.'],es:'Artículo sobre un curso escolar sin móviles.',ru:'Статья в школьный журнал: год без мобильных телефонов.'},
 {id:'metge',nom:'Carta al director',text:'Fa mig any que al teu poble no hi ha metge fix. Escriu una carta al director d\'un diari comarcal.',punts:['Exposa la situació i digues a qui perjudica més.','Critica la resposta que han donat les autoritats.','Reclama una mesura i anima els veïns a actuar.'],es:'Carta a un periódico: un pueblo sin médico.',ru:'Письмо в газету: в посёлке полгода нет врача.'},
];

const INVENTADES = 'Dades inventades per a practicar.';
// bloc 'barres': d = [[etiqueta, valor]]; bloc 'xifres': d = [[xifra, què vol dir]]
const MEDIACIONS = [
 {id:'transport',nom:'Com anem a la faena',es:'Texto para la revista del barrio sobre cómo vamos al trabajo.',ru:'Текст для журнала района: на чём люди ездят на работу.',
  encarrec:'Col·labores amb la revista del teu barri. A partir de la infografia, escriu un text perquè els lectors entenguen com es desplacen els treballadors de la ciutat i què es podria millorar.',
  inf:{titol:'Com anem a la faena?',nota:INVENTADES,blocs:[
   {tipus:'barres',titol:'Mitjà de transport principal',unitat:'%',d:[['Cotxe',46],['A peu',21],['Autobús i metro',18],['Bicicleta i patinet',11],['Moto',4]]},
   {tipus:'barres',titol:'Durada mitjana del trajecte',unitat:'min',d:[['Autobús i metro',38],['Cotxe',27],['A peu',17],['Bicicleta i patinet',16]]},
   {tipus:'xifres',d:[['7 de cada 10','conductors viatgen sols'],['Menys de 4 km','és la distància de la mitat dels trajectes'],['35 %','dels conductors deixarien el cotxe si passara un autobús cada deu minuts']]}]}},
 {id:'aigua',nom:'L\'aigua que gastem a casa',es:'Texto para las familias de un instituto sobre el consumo de agua.',ru:'Текст для семей школьников: сколько воды мы тратим дома.',
  encarrec:'L\'institut on treballes prepara una setmana dedicada a l\'aigua. A partir de la infografia, escriu un text per a les famílies que explique en què gastem l\'aigua i com en podem estalviar.',
  inf:{titol:'Quanta aigua gastem a casa?',nota:INVENTADES,blocs:[
   {tipus:'barres',titol:'Consum per persona i dia',unitat:'l',d:[['Dutxa',44],['Vàter',31],['Llavadora',19],['Cuina i plats',17],['Neteja i plantes',9]]},
   {tipus:'barres',titol:'Evolució del consum diari',unitat:'l',d:[['Fa deu anys',141],['Fa cinc anys',130],['Enguany',120]]},
   {tipus:'xifres',d:[['12 litres','ixen cada minut d\'una dutxa oberta'],['30 litres','perd al dia una aixeta que degota'],['1 de cada 4','cases té aixetes de baix consum']]}]}},
 {id:'lectura',nom:'Qui llig i com',es:'Texto para el blog de la biblioteca sobre hábitos de lectura.',ru:'Текст для блога библиотеки: кто и как читает.',
  encarrec:'Col·labores amb la biblioteca del poble. A partir de la infografia, escriu un text per al seu blog que explique els hàbits de lectura de la població i anime la gent a llegir més.',
  inf:{titol:'Llegim molt o poc?',nota:INVENTADES,blocs:[
   {tipus:'barres',titol:'Persones que lligen un llibre al mes, per edats',unitat:'%',d:[['De 14 a 24 anys',58],['De 25 a 44 anys',47],['De 45 a 64 anys',51],['65 anys o més',44]]},
   {tipus:'barres',titol:'Com lligen',unitat:'%',d:[['En paper',64],['En pantalla',22],['Amb audiollibres',14]]},
   {tipus:'xifres',d:[['1 de cada 3','persones no ha llegit cap llibre en tot l\'any'],['52 %','dels qui no lligen diuen que no tenen temps'],['2 h 40 min','passem cada dia mirant el mòbil']]}]}},
 {id:'menjar',nom:'El menjar que acaba al fem',es:'Texto para la web de una asociación de consumidores.',ru:'Текст для сайта общества потребителей: сколько еды мы выбрасываем.',
  encarrec:'Formes part d\'una associació de consumidors. A partir de la infografia, escriu un text per a la seua web que explique quin menjar tirem i per què, i que propose algunes mesures senzilles.',
  inf:{titol:'Quant de menjar tirem?',nota:INVENTADES,blocs:[
   {tipus:'barres',titol:'Què acaba al fem',unitat:'%',d:[['Fruita i verdura',39],['Pa',22],['Plats ja cuinats',18],['Làctics',12],['Carn i peix',9]]},
   {tipus:'barres',titol:'Per què ho tirem',unitat:'%',d:[['Ha caducat',41],['N\'havíem comprat massa',33],['N\'havíem cuinat massa',26]]},
   {tipus:'xifres',d:[['28 kg','de menjar tira cada persona en un any'],['95 €','és el que valen eixos quilos'],['6 de cada 10','persones van a comprar sense llista']]}]}},
];

// Mostres: el mateix id que l'encàrrec. per = comentari pels quatre costats: tasca, construcció, lèxic, norma
const MOSTRES = [
 {id:'soroll',text:[
  'Senyora regidora:',
  'Em dic Empar Soler i visc al carrer de la Séquia, número 8. M\'adrece a vosté per a exposar-li un problema que patim els veïns de la finca des del mes de maig: el bar de la planta baixa manté les taules a la vorera fins a les dues de la matinada, encara que l\'horari autoritzat acaba a mitjanit.',
  'Les conseqüències són fàcils d\'imaginar. Al meu edifici viuen dos xiquets menuts i una dona de noranta anys que ja no obri les finestres ni en ple estiu. Jo mateixa m\'alce a les sis i hi ha setmanes que a penes dorm quatre hores.',
  'Abans d\'escriure-li, hem provat de resoldre-ho parlant. Al juny vam demanar a l\'amo que recollira les taules a l\'hora i ens ho va prometre, però l\'endemà tot continuava igual. També hem telefonat tres vegades a la policia local, que només va vindre una nit.',
  'Per tot això, li demane que l\'ajuntament comprove l\'horari del local i el faça complir. Així mateix, proposem que les taules se situen a l\'altre costat de la plaça, on no hi ha dormitoris. D\'esta manera, el bar podria continuar treballant i nosaltres, descansant.',
  'Li agraïsc l\'atenció i quede a l\'espera de la seua resposta.',
  'Atentament,','Empar Soler'],per:[
  {es:'Cumple los tres puntos en orden: problema y fecha, gestiones hechas, petición concreta. Tiene saludo, despedida y firma, y siempre trata de usted.',ru:'Раскрыты все три пункта по порядку: проблема и дата, что уже сделано, конкретная просьба. Есть обращение, прощание и подпись, везде обращение на «вы».'},
  {es:'Un párrafo por idea. Los enlaces guían al lector: «Abans d\'escriure-li», «Per tot això», «Així mateix», «D\'esta manera».',ru:'Один абзац: одна мысль. Связки ведут читателя: «Abans d\'escriure-li», «Per tot això», «Així mateix», «D\'esta manera».'},
  {es:'Palabras precisas: «exposar», «patir un problema», «horari autoritzat», «fer complir». No repite «soroll» ni «problema» en cada frase.',ru:'Точные слова: «exposar», «patir un problema», «horari autoritzat», «fer complir». Слова «шум» и «проблема» не повторяются в каждой фразе.'},
  {es:'Fíjate en los pronombres (ens ho va prometre, el faça complir) y en los subjuntivos: recollira, comprove, se situen.',ru:'Обратите внимание на местоимения (ens ho va prometre, el faça complir) и сослагательное наклонение: recollira, comprove, se situen.'}]},
 {id:'mobils',text:[
  'Un curs mirant-nos a la cara',
  'El setembre passat, quan l\'institut va anunciar que els mòbils es quedarien en una caixa a l\'entrada, molts vam pensar que allò no duraria ni una setmana. Han passat nou mesos i la caixa continua al seu lloc. Què ha canviat?',
  'El primer que es nota és el pati. Abans hi havia grups sencers en silenci, cadascú amb la seua pantalla; ara s\'hi juga a cartes, s\'hi discutix i, de tant en tant, s\'hi canta. A classe, els professors asseguren que ja no han d\'interrompre l\'explicació cada deu minuts.',
  'Ara bé, no tot han sigut avantatges. Hi ha alumnes que cuiden germans menuts i necessiten estar localitzables: per a ells, la norma ha sigut un maldecap. A més, alguns vídeos s\'han hagut de fer a casa, de manera que qui no hi té bon material n\'ha eixit perjudicat.',
  'Per això crec que la mesura ha de continuar, però amb retocs. D\'una banda, caldria un telèfon a la secretaria que funcionara tot el matí. De l\'altra, el centre podria prestar tauletes per a les activitats que ho necessiten.',
  'El mòbil no és cap enemic, però tampoc no ha de ser el nostre company de taula. Després d\'este curs, jo em quede amb les converses. I vosaltres, què en penseu?'],per:[
  {es:'Es un artículo de verdad: título, entrada que engancha y final que habla al lector. Trata los tres puntos: cambios, inconveniente, propuesta.',ru:'Это настоящая статья: заголовок, цепляющее начало, в конце вопрос читателям. Есть все три пункта: перемены, минус, предложение.'},
  {es:'La pregunta del primer párrafo abre el texto y los siguientes la contestan. «Ara bé» marca el giro; «D\'una banda… De l\'altra» ordena las propuestas.',ru:'Вопрос в первом абзаце открывает текст, остальные на него отвечают. «Ara bé» показывает поворот, «D\'una banda… De l\'altra» раскладывает предложения.'},
  {es:'Expresiones naturales: «de tant en tant», «un maldecap», «eixir perjudicat», «amb retocs». Dan nivel sin sonar forzadas.',ru:'Живые выражения: «de tant en tant», «un maldecap», «eixir perjudicat», «amb retocs». Они показывают уровень и не звучат натянуто.'},
  {es:'El pronombre «hi» sustituye al patio (s\'hi juga, s\'hi canta). También hay obligación bien expresada: «han d\'interrompre», «s\'han hagut de fer», nunca «tindre que».',ru:'Местоимение «hi» заменяет слово «двор» (s\'hi juga, s\'hi canta). Обязанность выражена верно: «han d\'interrompre», «s\'han hagut de fer», а не «tindre que».'}]},
 {id:'transport',text:[
  'El cotxe guanya, però no convenç',
  'Quasi la mitat dels treballadors de la nostra ciutat agafen el cotxe cada matí. És, amb diferència, el mitjà de transport més usat. Darrere queden els qui van a peu, una de cada cinc persones, i el transport públic, que no arriba a la cinquena part.',
  'La dada sorprén si mirem les distàncies: la mitat dels trajectes no arriben als quatre quilòmetres. A més, la majoria dels conductors viatgen sols. Dit d\'una altra manera, omplim els carrers de cotxes mig buits per a fer recorreguts que amb bicicleta costarien un quart d\'hora.',
  'Per què no canviem, doncs? La resposta pot estar en el rellotge. Qui va amb autobús o amb metro tarda, de mitjana, onze minuts més que qui conduïx. No és estrany que molta gent preferisca el volant.',
  'Tanmateix, hi ha marge per a millorar. Un de cada tres conductors deixaria el cotxe si l\'autobús passara cada deu minuts. La conclusió sembla clara: abans de demanar als veïns que canvien de costums, cal oferir-los un servici que els ho pose fàcil.'],per:[
  {es:'No copia la infografía entera: elige lo importante, lo relaciona y añade una conclusión para los lectores del barrio.',ru:'Инфографика не переписана целиком: выбрано главное, данные связаны между собой, в конце вывод для жителей района.'},
  {es:'Cada dato lleva al siguiente: uso, distancia, tiempo, solución. La pregunta «Per què no canviem, doncs?» une las dos mitades.',ru:'Каждая цифра ведёт к следующей: чем ездят, как далеко, как долго, что делать. Вопрос «Per què no canviem, doncs?» соединяет две половины.'},
  {es:'Convierte cifras en palabras: 46 % es «quasi la mitat», 21 % es «una de cada cinc», 18 % «no arriba a la cinquena part». Esto es lo que más se valora aquí.',ru:'Цифры превращены в слова: 46 % это «quasi la mitat», 21 % это «una de cada cinc», 18 % это «no arriba a la cinquena part». В этом задании это особенно важно.'},
  {es:'Después de «la mitat» o «la majoria» el verbo puede ir en plural. Observa también «demanar als veïns que canvien» y «oferir-los».',ru:'После «la mitat» и «la majoria» глагол может стоять во множественном числе. Посмотрите также на «demanar als veïns que canvien» и «oferir-los».'}]},
 {id:'menjar',text:[
  'Vint-i-huit quilos de menjar a l\'any',
  'Obriu la nevera i mireu el calaix de la verdura. Segurament hi trobareu alguna cosa que acabarà al fem. No sou els únics: cada persona tira uns vint-i-huit quilos de menjar a l\'any, que li han costat prop de cent euros.',
  'El que més malbaratem és la fruita i la verdura, quasi quatre de cada deu quilos. Darrere van el pa i els plats que ja teníem cuinats. En canvi, la carn i el peix, que són més cars, a penes arriben al fem.',
  'I per què passa? La causa més habitual és la data: quan ens n\'adonem, el producte ja ha caducat. Ara bé, més de la mitat del problema naix abans, perquè comprem o cuinem massa. No és casualitat que sis de cada deu persones vagen a comprar sense llista.',
  'La bona notícia és que té fàcil remei. Escriviu què falta abans d\'eixir de casa, poseu davant el que caduca abans i congeleu el pa que no gastareu hui. Són tres gestos menuts que no costen res i que, al cap de l\'any, es noten en el fem i en la butxaca.'],per:[
  {es:'Se dirige a los lectores de la web, explica qué y por qué, y propone tres medidas sencillas, como pedía el encargo.',ru:'Текст обращён к читателям сайта, объясняет, что и почему выбрасывают, и предлагает три простые меры, как просили в задании.'},
  {es:'Empieza con una escena, sigue con los datos y acaba con los consejos. «En canvi» y «Ara bé» contrastan ideas.',ru:'Начинается со сценки, потом данные, в конце советы. «En canvi» и «Ara bé» противопоставляют мысли.'},
  {es:'«Malbaratar», «congelar», «al cap de l\'any», «en la butxaca». Suma 33 % y 26 % y dice «més de la mitat»: interpreta en vez de copiar.',ru:'«Malbaratar», «congelar», «al cap de l\'any», «en la butxaca». Складывает 33 % и 26 % и говорит «més de la mitat»: объясняет, а не переписывает.'},
  {es:'Mantiene «vosaltres» de principio a fin: obriu, escriviu, poseu, congeleu. Ojo con «ens n\'adonem», que muchos escriben mal.',ru:'От начала до конца обращение «vosaltres»: obriu, escriviu, poseu, congeleu. Запомните «ens n\'adonem»: здесь часто ошибаются.'}]},
];

const FORMULES = [
 {nom:'Obrir una carta',es:'Empezar una carta',ru:'Начать письмо',f:[
  {v:'M\'adrece a vosté per a exposar-li el cas següent.',es:'Me dirijo a usted para exponerle el siguiente caso.',ru:'Обращаюсь к вам, чтобы изложить следующее.'},
  {v:'Li escric en nom dels veïns de la finca.',es:'Le escribo en nombre de los vecinos de la finca.',ru:'Пишу вам от имени жильцов дома.'},
  {v:'En relació amb l\'anunci que van publicar ahir, voldria fer una consulta.',es:'En relación con el anuncio que publicaron ayer, querría hacer una consulta.',ru:'По поводу вашего вчерашнего объявления у меня вопрос.'}]},
 {nom:'Demanar i proposar',es:'Pedir y proponer',ru:'Просить и предлагать',f:[
  {v:'Per tot això, li demane que revise la decisió.',es:'Por todo ello, le pido que revise la decisión.',ru:'Поэтому прошу вас пересмотреть решение.'},
  {v:'Li agrairia que em contestara tan prompte com siga possible.',es:'Le agradecería que me contestara lo antes posible.',ru:'Буду благодарен за скорый ответ.'},
  {v:'Una possible solució seria canviar l\'horari.',es:'Una posible solución sería cambiar el horario.',ru:'Возможное решение: изменить расписание.'}]},
 {nom:'Tancar una carta',es:'Cerrar una carta',ru:'Закончить письмо',f:[
  {v:'Quede a la seua disposició per a qualsevol aclariment.',es:'Quedo a su disposición para cualquier aclaración.',ru:'Готов ответить на любые вопросы.'},
  {v:'Li agraïsc per endavant la seua atenció.',es:'Le agradezco de antemano su atención.',ru:'Заранее благодарю за внимание.'},
  {v:'Atentament,',es:'Atentamente,',ru:'С уважением,'}]},
 {nom:'Donar l\'opinió',es:'Dar tu opinión',ru:'Высказать мнение',f:[
  {v:'Des del meu punt de vista, la mesura arriba tard.',es:'Desde mi punto de vista, la medida llega tarde.',ru:'С моей точки зрения, эта мера запоздала.'},
  {v:'Tot fa pensar que el problema continuarà.',es:'Todo hace pensar que el problema continuará.',ru:'Всё говорит о том, что проблема останется.'},
  {v:'No es tracta de prohibir, sinó de posar orde.',es:'No se trata de prohibir, sino de poner orden.',ru:'Речь не о запрете, а о порядке.'}]},
 {nom:'Reconéixer i rebatre',es:'Conceder y rebatir',ru:'Признать и возразить',f:[
  {v:'És cert que costa diners; ara bé, no fer res ix més car.',es:'Es cierto que cuesta dinero; ahora bien, no hacer nada sale más caro.',ru:'Да, это стоит денег, но бездействие обойдётся дороже.'},
  {v:'Hi haurà qui diga que exagere.',es:'Habrá quien diga que exagero.',ru:'Кто-то скажет, что я преувеличиваю.'},
  {v:'Si bé la idea és bona, falta un termini.',es:'Si bien la idea es buena, falta un plazo.',ru:'Хотя идея хорошая, не хватает срока.'}]},
 {nom:'Comentar dades',es:'Comentar datos (mediació)',ru:'Описать данные (mediació)',f:[
  {v:'Quasi la mitat dels enquestats hi està d\'acord.',es:'Casi la mitad de los encuestados está de acuerdo.',ru:'Почти половина опрошенных согласна.'},
  {v:'Una de cada quatre persones no ho ha provat mai.',es:'Una de cada cuatro personas no lo ha probado nunca.',ru:'Каждый четвёртый никогда этого не пробовал.'},
  {v:'El consum ha baixat vint-i-un litres en deu anys.',es:'El consumo ha bajado veintiún litros en diez años.',ru:'За десять лет расход снизился на 21 литр.'},
  {v:'La xifra es duplica entre els més jóvens.',es:'La cifra se duplica entre los más jóvenes.',ru:'Среди самых молодых цифра вдвое больше.'}]},
 {nom:'Concloure',es:'Concluir',ru:'Подвести итог',f:[
  {v:'En definitiva, cal actuar abans de l\'estiu.',es:'En definitiva, hay que actuar antes del verano.',ru:'Итак, действовать нужно до лета.'},
  {v:'Tot plegat, el balanç és positiu.',es:'En conjunto, el balance es positivo.',ru:'В целом итог положительный.'},
  {v:'Siga com siga, la decisió és de tots.',es:'Sea como sea, la decisión es de todos.',ru:'Как бы то ни было, решать всем нам.'}]},
];

// Connectors que es compten en el text de l'alumne
const CONNECTORS = ['a més','així mateix','també','en canvi','ara bé','tanmateix','no obstant això','per contra','amb tot','sinó','encara que','si bé','malgrat','per això','per tot això','per tant','així doncs','en conseqüència','de manera que','ja que','perquè','atés que','com que','d\'una banda','de l\'altra','d\'altra banda','en primer lloc','en segon lloc','finalment','és a dir','dit d\'una altra manera','per exemple','en definitiva','en conclusió','abans de','a continuació','mentres','mentrestant'];

// Les errades freqüents que busca el corrector són en calcs.js
if (typeof module !== 'undefined') module.exports = { REDACCIONS, MEDIACIONS, MOSTRES, FORMULES, CONNECTORS };
