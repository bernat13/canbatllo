/**
 * Lógica interactiva para el Portal Histórico y 3D de Can Batlló (La Bordeta, Barcelona)
 * - Explicación histórica adaptada a tres niveles en 5 idiomas (ca, es, eu, gl, en)
 */

const HISTORY_LEVELS_I18N = {
  es: {
    eso12: [
      {
        title: '1. Un pueblo de ladrillo dentro de La Bordeta (1878–1880)',
        body: 'En 1878, el empresario textil Joan Batlló compró una gran finca de huertos llamada Can Mangala junto al Canal de la Infanta. Allí construyó una fábrica tan enorme (8 hectáreas, el 20 % del barrio) que tenía sus propias calles interiores bautizadas como los cinco continentes: África, Oceanía, Europa, América y Asia.'
      },
      {
        title: '2. 700 telares y las mujeres del barrio',
        body: 'De las naves de ladrillo salían millones de metros de telas de algodón hiladas, blanqueadas y estampadas. Llegaron a trabajar casi 2.000 personas, y la mayoría eran mujeres: en 1953, el 80 % de las chicas solteras de La Bordeta trabajaban en Can Batlló.'
      },
      {
        title: '3. Del cierre a la recuperación vecinal (1964–2011)',
        body: 'En 1964 cerró la fábrica textil y se dividió en casi 700 pequeños talleres de carpintería, imprenta y mecánica. Después de 35 años de espera para convertirla en parque y equipamientos, el 11 de junio de 2011 los vecinos entraron en el Bloc 11 para darle nueva vida comunitaria.'
      }
    ],
    eso34: [
      {
        title: '1. La saga Batlló y la Revolución Industrial catalana',
        body: 'Procedentes de Olot (1825), los hermanos Batlló levantaron primero la fábrica de la calle Urgell (1870, actual Escola Industrial, obra de Rafael Guastavino). En 1878 Joan Batlló inició en solitario la fábrica de La Bordeta, proyectada por Juan Antonio Molinero, aprovechando el agua del Canal de la Infanta (1820) y apostando tempranamente por la electrificación.'
      },
      {
        title: '2. Arquitectura del algodón: Nau Central, Sheds y Chimenea de 35 m',
        body: 'El complejo integró todo el ciclo textil (hilatura, tejido, blanqueo, aprestos y estampación desde 1883, premiado con Medalla de Plata en la Exposición Universal de 1888). Sus naves combinan ladrillo visto, columnas de hierro fundido, cubiertas con linterna cenital y dientes de sierra (sheds) junto a la chimenea de vapor de 35 metros.'
      },
      {
        title: '3. Colectivización (1936), Muñoz Ramonet y «Tic-Tac Can Batlló»',
        body: 'Colectivizada por un comité obrero durante la Guerra Civil, fue vendida en 1943 a Julio Muñoz Ramonet (UNITESA) por 28 millones de pesetas. Tras el cierre de 1964 nació «La Ciutat dels Oficis». El PGM de 1976 calificó el recinto como zona verde y equipamientos, cristalizando en la campaña «Tic-Tac Can Batlló» y la apertura del Bloc 11 en 2011.'
      }
    ],
    bach: [
      {
        title: '1. Topografía industrial, renta del suelo y emfiteusi en Sants',
        body: 'Tal como documenta el «Inventari de Can Batlló» (LaCol, 2013), la transformación de La Bordeta de territorio agrícola regado por el Canal de la Infanta en eje fabril respondió a la disponibilidad de agua, suelo asequible extramuros y conexión ferroviaria (estación de la Magòria, 1912), junto a la concentración de capital de las grandes sagas textiles.'
      },
      {
        title: '2. Tipología fabril ecléctica y documentación 3D / BIM',
        body: 'El plano de Planta Baja de 1912 (escala 1:500, «Sobrinos de Juan Batlló») revela un organismo urbano completo con vía férrea interna, patios de iluminación, naves en dientes de sierra (Bloc 4) y la monumental Nau Central de 3 plantas (Bloc 8, ~21.830 m², BCIL), escaneada con 786 estacionamientos láser por Captae en 2018 para su rehabilitación como futuro Archivo de la Ciudad.'
      },
      {
        title: '3. Urbanismo participativo, economía social y derecho a la ciudad',
        body: 'Frente a la especulación inmobiliaria posterior a 1976 y el desahucio de los más de 200 talleres de la Ciutat dels Oficis, el modelo de gestión comunitaria iniciado en el Bloc 11 (2011), el polo cooperativo Bloc4BCN y proyectos como la cooperativa de vivienda La Borda han convertido Can Batlló en un referente internacional de patrimonio industrial vivo.'
      }
    ]
  },
  ca: {
    eso12: [
      {
        title: '1. Un poble de maó dins de La Bordeta (1878–1880)',
        body: 'El 1878, l\'empresari tèxtil Joan Batlló va comprar una gran finca d\'horts anomenada Can Mangala al costat del Canal de la Infanta. Hi va construir una fàbrica tan enorme (8 hectàrees, el 20 % del barri) que tenia els seus propis carrers interiors batejats com els cinc continents: Àfrica, Oceania, Europa, Amèrica i Àsia.'
      },
      {
        title: '2. 700 telers i les dones del barri',
        body: 'De les naus de maó sortien milions de metres de teles de cotó filades, blanquejades i estampades. Hi van arribar a treballar gairebé 2.000 persones, i la majoria eren dones: el 1953, el 80 % de les noies solteres de La Bordeta treballaven a Can Batlló.'
      },
      {
        title: '3. Del tancament a la recuperació veïnal (1964–2011)',
        body: 'El 1964 va tancar la fàbrica tèxtil i es va dividir en gairebé 700 petits tallers de fusteria, impremta i mecànica. Després de 35 anys d\'espera per convertir-la en parc i equipaments, l\'11 de juny de 2011 els veïns van entrar al Bloc 11 per donar-li nova vida comunitària.'
      }
    ],
    eso34: [
      {
        title: '1. La saga Batlló i la Revolució Industrial catalana',
        body: 'Procedents d\'Olot (1825), els germans Batlló van bastir primer la fàbrica del carrer d\'Urgell (1870, actual Escola Industrial, obra de Rafael Guastavino). El 1878 Joan Batlló va iniciar en solitari la fàbrica de La Bordeta, projectada per Juan Antonio Molinero, aprofitant l\'aigua del Canal de la Infanta (1820) i apostant aviat per l\'electrificació.'
      },
      {
        title: '2. Arquitectura del cotó: Nau Central, Sheds i Xemeneia de 35 m',
        body: 'El complex va integrar tot el cicle tèxtil (filatura, teixit, blanqueig, aprestos i estampació des de 1883, premiat amb Medalla de Plata a l\'Exposició Universal de 1888). Les seves naus combinen maó vist, columnes de ferro colat, cobertes amb lluerna zenital i dents de serra (sheds) vora la xemeneia de vapor de 35 metres.'
      },
      {
        title: '3. Col·lectivització (1936), Muñoz Ramonet i «Tic-Tac Can Batlló»',
        body: 'Col·lectivitzada per un comitè obrer durant la Guerra Civil, va ser venuda el 1943 a Julio Muñoz Ramonet (UNITESA) per 28 milions de pessetes. Després del tancament de 1964 va néixer «La Ciutat dels Oficis». El PGM de 1976 va qualificar el recinte com a zona verda i equipaments, cristal·litzant en la campanya «Tic-Tac Can Batlló» i l\'obertura del Bloc 11 el 2011.'
      }
    ],
    bach: [
      {
        title: '1. Topografia industrial, renda del sòl i emfiteusi a Sants',
        body: 'Tal com documenta l\'«Inventari de Can Batlló» (LaCol, 2013), la transformació de La Bordeta de territori agrícola regat pel Canal de la Infanta en eix fabril va respondre a la disponibilitat d\'aigua, sòl assequible extramurs i connexió ferroviària (estació de la Magòria, 1912), juntament amb la concentració de capital de les grans sagues tèxtils.'
      },
      {
        title: '2. Tipologia fabril eclèctica i documentació 3D / BIM',
        body: 'El plànol de Planta Baixa de 1912 (escala 1:500, «Sobrinos de Juan Batlló») revela un organisme urbà complet amb via fèrria interna, patis d\'il·luminació, naus en dents de serra (Bloc 4) i la monumental Nau Central de 3 plantes (Bloc 8, ~21.830 m², BCIL), escanejada amb 786 estacionaments làser per Captae el 2018 per a la seva rehabilitació com a futur Arxiu de la Ciutat.'
      },
      {
        title: '3. Urbanisme participatiu, economia social i dret a la ciutat',
        body: 'Davant l\'especulació immobiliària posterior a 1976 i el desnonament dels més de 200 tallers de la Ciutat dels Oficis, el model de gestió comunitària iniciat al Bloc 11 (2011), el pol cooperatiu Bloc4BCN i projectes com la cooperativa d\'habitatge La Borda han convertit Can Batlló en un referent internacional de patrimoni industrial viu.'
      }
    ]
  },
  eu: {
    eso12: [
      {
        title: '1. Adreiluzko herri bat La Bordeta barruan (1878–1880)',
        body: '1878an, Joan Batlló ehungintza-enpresaburuak Can Mangala izeneko baratze-finka handi bat erosi zuen Infantaren Ubidearen ondoan. Hain fabrika erraldoia eraiki zuen (8 hektarea, auzoaren % 20), non bost kontinenteen izenak zituzten bere barne-kaleak zituen: Afrika, Ozeania, Europa, Amerika eta Asia.'
      },
      {
        title: '2. 700 ehungailu eta auzoko emakumeak',
        body: 'Adreiluzko nabeetatik milioika metro kotoizko oihal irun, zuritu eta estanpatu ateratzen ziren. Ia 2.000 lagun aritu ziren lanean, gehienak emakumeak: 1953an, La Bordetako neska ezkongabeen % 80k Can Batllón egiten zuen lan.'
      },
      {
        title: '3. Itxieratik auzo-berreskurapenera (1964–2011)',
        body: '1964an ehungintza-fabrika itxi eta ia 700 arotzeria-, inprimategi- eta mekanika-tailer txikitan banatu zen. Parke eta ekipamendu bihurtzeko 35 urtez itxaron ondoren, 2011ko ekainaren 11n bizilagunak Bloc 11n sartu ziren bizitza komunitario berria emateko.'
      }
    ],
    eso34: [
      {
        title: '1. Batlló saga eta Kataluniako Industria Iraultza',
        body: 'Olotetik etorriak (1825), Batlló anaiek lehenik Urgell kaleko fabrika altxatu zuten (1870, gaurko Escola Industrial, Rafael Guastavinoren obra). 1878an Joan Batllók bakarka abiatu zuen La Bordetako fabrika, Juan Antonio Molinerok proiektatua, Infantaren Ubideko ura (1820) baliatuz eta elektrifikazioaren alde goiz apustu eginez.'
      },
      {
        title: '2. Kotoiaren arkitektura: Erdiko Nabea, Sheds eta 35 m-ko Tximinia',
        body: 'Konplexuak ehungintza-ziklo osoa barne hartu zuen (irutea, ehuntzea, zuritzea, aprestuak eta estanpazioa 1883tik, 1888ko Erakusketa Unibertsalean Zilarrezko Dominarekin saritua). Bere nabeek adreilu bista, burdinurtuzko zutabeak, argi-zuloak eta zerra-hortz estalkiak konbinatzen dituzte 35 metroko lurrun-tximiniaren ondoan.'
      },
      {
        title: '3. Kolektibizazioa (1936), Muñoz Ramonet eta «Tic-Tac Can Batlló»',
        body: 'Gerra Zibilean langile-batzorde batek kolektibizatua, 1943an Julio Muñoz Ramonet-i (UNITESA) saldu zitzaion 28 milioi pezetatan. 1964ko itxieraren ondoren «La Ciutat dels Oficis» sortu zen. 1976ko PGM planak berdegune eta ekipamendu gisa kalifikatu zuen, 2011n «Tic-Tac Can Batlló» kanpainan eta Bloc 11ren irekieran gauzatuz.'
      }
    ],
    bach: [
      {
        title: '1. Industria-topografia, lurzoruaren errenta eta enfiteusia Santsen',
        body: '«Inventari de Can Batlló» (LaCol, 2013) lanak dokumentatzen duenez, Infantaren Ubideak ureztatutako La Bordeta nekazaritza-lurraldea industria-ardatz bihurtzea ur-eskuragarritasunari, harresietatik kanpoko lurzoru merkeagoari eta trenbide-loturari (Magòria geltokia, 1912) zor zaio.'
      },
      {
        title: '2. Fabrika-tipologia eklektikoa eta 3D / BIM dokumentazioa',
        body: '1912ko Beheko Solairuko planoak (1:500, «Sobrinos de Juan Batlló») hiri-organismo osoa erakusten du: barne-trenbidea, argi-patioak, zerra-hortz nabeak (Bloc 4) eta 3 solairuko Erdiko Nabe Nagusia (Bloc 8, ~21.830 m², BCIL), Captaek 2018an 786 laser-estaziorekin eskaneatua etorkizuneko Hiriaren Artxiborako.'
      },
      {
        title: '3. Hirigintza parte-hartzailea, ekonomia soziala eta hiri-eskubidea',
        body: '1976 osteko higiezinen espekulazioaren eta Ciutat dels Oficis-eko 200 tailer baino gehiagoren kaleratzearen aurrean, Bloc 11n (2011) abiatutako kudeaketa komunitarioak, Bloc4BCN polo kooperatiboak eta La Borda etxebizitza-kooperatibak Can Batlló industria-ondare biziaren nazioarteko erreferente bihurtu dute.'
      }
    ]
  },
  gl: {
    eso12: [
      {
        title: '1. Unha vila de ladrillo dentro de La Bordeta (1878–1880)',
        body: 'En 1878, o empresario téxtil Joan Batlló mercou unha gran finca de hortas chamada Can Mangala xunto á Canle da Infanta. Alí construíu unha fábrica tan enorme (8 hectáreas, o 20 % do barrio) que tiña as súas propias rúas interiores bautizadas como os cinco continentes: África, Oceanía, Europa, América e Asia.'
      },
      {
        title: '2. 700 teares e as mulleres do barrio',
        body: 'Das naves de ladrillo saían millóns de metros de teas de algodón fiadas, branqueadas e estampadas. Chegaron a traballar case 2.000 persoas, e a maioría eran mulleres: en 1953, o 80 % das mozas solteiras de La Bordeta traballaban en Can Batlló.'
      },
      {
        title: '3. Do peche á recuperación veciñal (1964–2011)',
        body: 'En 1964 pechou a fábrica téxtil e dividiuse en case 700 pequenos obradoiros de carpintaría, imprenta e mecánica. Despois de 35 anos de espera para convertela en parque e equipamentos, o 11 de xuño de 2011 os veciños entraron no Bloc 11 para darlle nova vida comunitaria.'
      }
    ],
    eso34: [
      {
        title: '1. A saga Batlló e a Revolución Industrial catalá',
        body: 'Procedentes de Olot (1825), os irmáns Batlló ergueron primeiro a fábrica da rúa Urgell (1870, actual Escola Industrial, obra de Rafael Guastavino). En 1878 Joan Batlló iniciou en solitario a fábrica de La Bordeta, proxectada por Juan Antonio Molinero, aproveitando a auga da Canle da Infanta (1820) e apostando cedo pola electrificación.'
      },
      {
        title: '2. Arquitectura do algodón: Nave Central, Sheds e Cheminea de 35 m',
        body: 'O complexo integrou todo o ciclo téxtil (fiatura, tecido, branqueo, aprestos e estampación desde 1883, premiado con Medalla de Prata na Exposición Universal de 1888). As súas naves combinan ladrillo visto, columnas de ferro fundido, cubertas con lanterna cenital e dentes de serra (sheds) xunto á cheminea de vapor de 35 metros.'
      },
      {
        title: '3. Colectivización (1936), Muñoz Ramonet e «Tic-Tac Can Batlló»',
        body: 'Colectivizada por un comité obreiro durante a Guerra Civil, foi vendida en 1943 a Julio Muñoz Ramonet (UNITESA) por 28 millóns de pesetas. Tras o peche de 1964 naceu «La Ciutat dels Oficis». O PGM de 1976 cualificou o recinto como zona verde e equipamentos, cristalizando na campaña «Tic-Tac Can Batlló» e a apertura do Bloc 11 en 2011.'
      }
    ],
    bach: [
      {
        title: '1. Topografía industrial, renda do solo e enfiteuse en Sants',
        body: 'Tal como documenta o «Inventari de Can Batlló» (LaCol, 2013), a transformación de La Bordeta de territorio agrícola regado pola Canle da Infanta en eixo fabril respondeu á dispoñibilidade de auga, solo accesible extramuros e conexión ferroviaria (estación da Magòria, 1912), xunto á concentración de capital das grandes sagas téxtiles.'
      },
      {
        title: '2. Tipoloxía fabril ecléctica e documentación 3D / BIM',
        body: 'O plano de Planta Baixa de 1912 (escala 1:500, «Sobrinos de Juan Batlló») revela un organismo urbano completo con vía férrea interna, patios de iluminación, naves en dentes de serra (Bloc 4) e a monumental Nave Central de 3 plantas (Bloc 8, ~21.830 m², BCIL), escaneada con 786 estacionamentos láser por Captae en 2018 para a súa rehabilitación como futuro Arquivo da Cidade.'
      },
      {
        title: '3. Urbanismo participativo, economía social e dereito á cidade',
        body: 'Fronte á especulación inmobiliaria posterior a 1976 e o desafiuzamento dos máis de 200 obradoiros da Ciutat dels Oficis, o modelo de xestión comunitaria iniciado no Bloc 11 (2011), o polo cooperativo Bloc4BCN e proxectos como a cooperativa de vivenda La Borda converteron Can Batlló nun referente internacional de patrimonio industrial vivo.'
      }
    ]
  },
  en: {
    eso12: [
      {
        title: '1. A Brick Village Inside La Bordeta (1878–1880)',
        body: 'In 1878 textile entrepreneur Joan Batlló bought a large estate of orchards called Can Mangala beside the Canal de la Infanta. There he built a factory so vast (8 hectares — 20% of the neighbourhood) that it had its own internal lanes named after the five continents: Africa, Oceania, Europe, America and Asia.'
      },
      {
        title: '2. 700 Power Looms & the Women of the Neighbourhood',
        body: 'Millions of metres of spun, bleached and printed cotton fabric poured out of these brick halls. Almost 2,000 people worked here, mostly women: in 1953, 80% of unmarried young women in La Bordeta worked at Can Batlló.'
      },
      {
        title: '3. From Closure to Community Takeover (1964–2011)',
        body: 'When the textile mill closed in 1964 it was divided into nearly 700 small carpentry, printing and mechanics workshops. After 35 years waiting for the promised park and public facilities, residents walked into Bloc 11 on 11 June 2011 to launch a new community life.'
      }
    ],
    eso34: [
      {
        title: '1. The Batlló Dynasty & the Catalan Industrial Revolution',
        body: 'Originally from Olot (1825), the Batlló brothers first built the Carrer d\'Urgell factory (1870, today\'s Escola Industrial by Rafael Guastavino). In 1878 Joan Batlló founded the La Bordeta mill on his own, designed by Juan Antonio Molinero, harnessing the Canal de la Infanta (1820) and embracing early electrification.'
      },
      {
        title: '2. Architecture of Cotton: Central Hall, Sheds & 35 m Chimney',
        body: 'The site integrated the full textile cycle (spinning, weaving, bleaching, finishing and roller printing from 1883, winning a Silver Medal at the 1888 Universal Exposition). Its halls combine exposed brick, cast-iron columns, roof lanterns and sawtooth sheds alongside the 35-metre steam chimney.'
      },
      {
        title: '3. Collectivisation (1936), Muñoz Ramonet & "Tic-Tac Can Batlló"',
        body: 'Collectivised by a workers\' committee during the Civil War, it was sold in 1943 to Julio Muñoz Ramonet (UNITESA) for 28 million pesetas. After closing in 1964, "La Ciutat dels Oficis" emerged. The 1976 PGM zoned the land for parks and public amenities, culminating in "Tic-Tac Can Batlló" and the opening of Bloc 11 in 2011.'
      }
    ],
    bach: [
      {
        title: '1. Industrial Topography, Land Rent & Emphyteusis in Sants',
        body: 'As documented in the "Inventari de Can Batlló" (LaCol, 2013), La Bordeta\'s shift from irrigated farmland along the Canal de la Infanta into an industrial corridor responded to water availability, affordable extramural land, rail connectivity (Magòria station, 1912) and capital concentration among major textile dynasties.'
      },
      {
        title: '2. Eclectic Factory Typology & 3D / BIM Documentation',
        body: 'The 1912 Ground Floor plan (1:500, "Sobrinos de Juan Batlló") reveals a complete urban organism with internal rail tracks, light courts, sawtooth sheds (Bloc 4) and the monumental 3-storey Central Hall (Bloc 8, ~21,830 m², BCIL), laser-scanned from 786 stations by Captae in 2018 for its rehabilitation as the future Municipal Archive.'
      },
      {
        title: '3. Participatory Urbanism, Social Economy & the Right to the City',
        body: 'Against post-1976 real-estate speculation and the eviction of over 200 Ciutat dels Oficis workshops, the community self-management model launched in Bloc 11 (2011), the Bloc4BCN cooperative hub and the La Borda housing cooperative have made Can Batlló an international benchmark for living industrial heritage.'
      }
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('history-adapted-content');
  const buttons = document.querySelectorAll('[data-hist-level]');
  if (!container || !buttons.length) return;

  let activeLevel = 'eso12';

  function getLang() {
    return (window.CANBATLLO_I18N && window.CANBATLLO_I18N.getLang()) || 'es';
  }

  function renderLevel(key) {
    activeLevel = key || 'eso12';
    const lang = getLang();
    const bank = HISTORY_LEVELS_I18N[lang] || HISTORY_LEVELS_I18N.es;
    const items = bank[activeLevel] || bank.eso12;
    container.innerHTML = items.map((it) => `
      <article class="stage-card">
        <h4>${it.title}</h4>
        <p>${it.body}</p>
      </article>
    `).join('');
    buttons.forEach((b) => b.classList.toggle('active', b.dataset.histLevel === activeLevel));
  }

  buttons.forEach((b) => b.addEventListener('click', () => renderLevel(b.dataset.histLevel)));
  window.addEventListener('canbatllo:langchange', () => renderLevel(activeLevel));
  renderLevel('eso12');
});
