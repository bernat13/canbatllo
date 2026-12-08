/**
 * Motor de Tests Interactivos + Certificado Verificable Imprimible/PDF en 5 idiomas
 * Portal Histórico, 3D y VR · Fábrica Original de Can Batlló (Barcelona)
 * Idiomas: Català (ca), Castellano (es), Euskara (eu), Galego (gl), English (en)
 */

const QUIZ_UI = {
  es: {
    locale: 'es-ES',
    levelLabels: {
      eso12: 'Test de Lectura · 1º–2º ESO',
      eso34: 'Test de Lectura · 3º–4º ESO',
      bach: 'Test de Lectura · Bachillerato / Divulgación',
      postvisita: 'Test Post-Visita Realidad Virtual Can Batlló',
    },
    nameLbl: 'Tu nombre y apellidos (para el certificado PDF):',
    namePh: 'Ej. Marta Puig',
    groupLbl: 'Curso / Grupo o entidad (opcional):',
    groupPh: 'Ej. 4º ESO A / Visita Cultural',
    startBtn: (n) => `▶ Iniciar Test (${n} preguntas)`,
    progress: (i, n) => `Pregunta ${i} de ${n}`,
    prevBtn: '← Anterior',
    nextBtn: 'Siguiente →',
    finishBtn: '✅ Finalizar y Corregir',
    pickAlert: 'Selecciona una respuesta antes de continuar.',
    popupAlert: 'Permite las ventanas emergentes para imprimir o guardar el certificado en PDF.',
    resultTitle: (s, t, p) => `Resultado: ${s} / ${t} (${p} %)`,
    codeLbl: 'Código de verificación:',
    certBtn: '📄 Descargar / Imprimir Certificado PDF',
    retryBtn: '🔁 Repetir Test',
    okLbl: '✅ Correcto:',
    wrongLbl: '❌ Tu respuesta:',
    correctLbl: 'Correcta:',
    visitorFallback: 'Visitante',
    certTag: 'Patrimonio Industrial de Barcelona · Proyecto Historia, 3D y VR',
    certH1: 'Certificado de Aprovechamiento',
    certIntro: 'Se certifica que',
    certGroup: 'Curso / Grupo:',
    certTest: 'Prueba:',
    certScore: (s, t, p) => `Calificación: ${s} / ${t} (${p} %)`,
    certBody: 'Sobre la historia, arquitectura original (1880–1912), modelado 3D y visita virtual de la antigua fábrica textil de <strong>Can Batlló</strong> (La Bordeta, Sants-Montjuïc).',
    certDate: 'Fecha:',
    certCode: 'Código de verificación:',
    certPrint: '🖨️ Imprimir / Guardar como PDF',
  },
  ca: {
    locale: 'ca-ES',
    levelLabels: {
      eso12: 'Test de Lectura · 1r–2n ESO',
      eso34: 'Test de Lectura · 3r–4t ESO',
      bach: 'Test de Lectura · Batxillerat / Divulgació',
      postvisita: 'Test Post-Visita Realitat Virtual Can Batlló',
    },
    nameLbl: 'El teu nom i cognoms (per al certificat PDF):',
    namePh: 'Ex. Marta Puig',
    groupLbl: 'Curs / Grup o entitat (opcional):',
    groupPh: 'Ex. 4t ESO A / Visita Cultural',
    startBtn: (n) => `▶ Iniciar Test (${n} preguntes)`,
    progress: (i, n) => `Pregunta ${i} de ${n}`,
    prevBtn: '← Anterior',
    nextBtn: 'Següent →',
    finishBtn: '✅ Finalitzar i Corregir',
    pickAlert: 'Selecciona una resposta abans de continuar.',
    popupAlert: 'Permet les finestres emergents per imprimir o desar el certificat en PDF.',
    resultTitle: (s, t, p) => `Resultat: ${s} / ${t} (${p} %)`,
    codeLbl: 'Codi de verificació:',
    certBtn: '📄 Descarregar / Imprimir Certificat PDF',
    retryBtn: '🔁 Repetir Test',
    okLbl: '✅ Correcte:',
    wrongLbl: '❌ La teva resposta:',
    correctLbl: 'Correcta:',
    visitorFallback: 'Visitant',
    certTag: 'Patrimoni Industrial de Barcelona · Projecte Història, 3D i VR',
    certH1: 'Certificat d\'Aprofitament',
    certIntro: 'Es certifica que',
    certGroup: 'Curs / Grup:',
    certTest: 'Prova:',
    certScore: (s, t, p) => `Qualificació: ${s} / ${t} (${p} %)`,
    certBody: 'Sobre la història, arquitectura original (1880–1912), modelatge 3D i visita virtual de l\'antiga fàbrica tèxtil de <strong>Can Batlló</strong> (La Bordeta, Sants-Montjuïc).',
    certDate: 'Data:',
    certCode: 'Codi de verificació:',
    certPrint: '🖨️ Imprimir / Desar com a PDF',
  },
  eu: {
    locale: 'eu-ES',
    levelLabels: {
      eso12: 'Irakurketa Testa · DBH 1–2',
      eso34: 'Irakurketa Testa · DBH 3–4',
      bach: 'Irakurketa Testa · Batxilergoa / Dibulgazioa',
      postvisita: 'Can Batllóko VR Bisita Ondorengo Testa',
    },
    nameLbl: 'Zure izen-abizenak (PDF ziurtagirirako):',
    namePh: 'Adib. Ane Etxebarria',
    groupLbl: 'Maila / Taldea edo elkartea (aukerakoa):',
    groupPh: 'Adib. DBH 4 A / Bisita Kulturala',
    startBtn: (n) => `▶ Testa Hasi (${n} galdera)`,
    progress: (i, n) => `${i}. galdera / ${n}`,
    prevBtn: '← Aurrekoa',
    nextBtn: 'Hurrengoa →',
    finishBtn: '✅ Amaitu eta Zuzendu',
    pickAlert: 'Hautatu erantzun bat jarraitu aurretik.',
    popupAlert: 'Baimendu leiho gainerakorrak PDF ziurtagiria inprimatu edo gordetzeko.',
    resultTitle: (s, t, p) => `Emaitza: ${s} / ${t} (% ${p})`,
    codeLbl: 'Egiaztapen-kodea:',
    certBtn: '📄 Deskargatu / Inprimatu PDF Ziurtagiria',
    retryBtn: '🔁 Testa Errepikatu',
    okLbl: '✅ Zuzena:',
    wrongLbl: '❌ Zure erantzuna:',
    correctLbl: 'Zuzena:',
    visitorFallback: 'Bisitaria',
    certTag: 'Bartzelonako Industria-Ondarea · Historia, 3D eta VR Proiektua',
    certH1: 'Aprobetxamendu Ziurtagiria',
    certIntro: 'Ziurtatzen da',
    certGroup: 'Maila / Taldea:',
    certTest: 'Proba:',
    certScore: (s, t, p) => `Kalifikazioa: ${s} / ${t} (% ${p})`,
    certBody: '<strong>Can Batlló</strong> ehungintza-fabrika zaharraren (La Bordeta, Sants-Montjuïc) historiari, jatorrizko arkitekturari (1880–1912), 3D modelatzeari eta bisita birtualari buruz.',
    certDate: 'Data:',
    certCode: 'Egiaztapen-kodea:',
    certPrint: '🖨️ Inprimatu / Gorde PDF gisa',
  },
  gl: {
    locale: 'gl-ES',
    levelLabels: {
      eso12: 'Test de Lectura · 1º–2º ESO',
      eso34: 'Test de Lectura · 3º–4º ESO',
      bach: 'Test de Lectura · Bacharelato / Divulgación',
      postvisita: 'Test Post-Visita Realidade Virtual Can Batlló',
    },
    nameLbl: 'O teu nome e apelidos (para o certificado PDF):',
    namePh: 'Ex. Uxía Seoane',
    groupLbl: 'Curso / Grupo ou entidade (opcional):',
    groupPh: 'Ex. 4º ESO A / Visita Cultural',
    startBtn: (n) => `▶ Iniciar Test (${n} preguntas)`,
    progress: (i, n) => `Pregunta ${i} de ${n}`,
    prevBtn: '← Anterior',
    nextBtn: 'Seguinte →',
    finishBtn: '✅ Rematar e Corrixir',
    pickAlert: 'Selecciona unha resposta antes de continuar.',
    popupAlert: 'Permite as xanelas emerxentes para imprimir ou gardar o certificado en PDF.',
    resultTitle: (s, t, p) => `Resultado: ${s} / ${t} (${p} %)`,
    codeLbl: 'Código de verificación:',
    certBtn: '📄 Descargar / Imprimir Certificado PDF',
    retryBtn: '🔁 Repetir Test',
    okLbl: '✅ Correcto:',
    wrongLbl: '❌ A túa resposta:',
    correctLbl: 'Correcta:',
    visitorFallback: 'Visitante',
    certTag: 'Patrimonio Industrial de Barcelona · Proxecto Historia, 3D e VR',
    certH1: 'Certificado de Aproveitamento',
    certIntro: 'Certifícase que',
    certGroup: 'Curso / Grupo:',
    certTest: 'Proba:',
    certScore: (s, t, p) => `Cualificación: ${s} / ${t} (${p} %)`,
    certBody: 'Sobre a historia, arquitectura orixinal (1880–1912), modelado 3D e visita virtual da antiga fábrica téxtil de <strong>Can Batlló</strong> (La Bordeta, Sants-Montjuïc).',
    certDate: 'Data:',
    certCode: 'Código de verificación:',
    certPrint: '🖨️ Imprimir / Gardar como PDF',
  },
  en: {
    locale: 'en-GB',
    levelLabels: {
      eso12: 'Reading Quiz · Lower Secondary (12–14)',
      eso34: 'Reading Quiz · Upper Secondary (14–16)',
      bach: 'Reading Quiz · High School / General',
      postvisita: 'Can Batlló Virtual Reality Post-Tour Quiz',
    },
    nameLbl: 'Your full name (for the PDF certificate):',
    namePh: 'e.g. Clara Smith',
    groupLbl: 'Class / Group or organisation (optional):',
    groupPh: 'e.g. Year 10 A / Cultural Visit',
    startBtn: (n) => `▶ Start Quiz (${n} questions)`,
    progress: (i, n) => `Question ${i} of ${n}`,
    prevBtn: '← Previous',
    nextBtn: 'Next →',
    finishBtn: '✅ Finish & Grade',
    pickAlert: 'Please choose an answer before continuing.',
    popupAlert: 'Please allow pop-ups to print or save the PDF certificate.',
    resultTitle: (s, t, p) => `Result: ${s} / ${t} (${p}%)`,
    codeLbl: 'Verification code:',
    certBtn: '📄 Download / Print PDF Certificate',
    retryBtn: '🔁 Retake Quiz',
    okLbl: '✅ Correct:',
    wrongLbl: '❌ Your answer:',
    correctLbl: 'Correct answer:',
    visitorFallback: 'Visitor',
    certTag: 'Barcelona Industrial Heritage · History, 3D & VR Project',
    certH1: 'Certificate of Achievement',
    certIntro: 'This certifies that',
    certGroup: 'Class / Group:',
    certTest: 'Assessment:',
    certScore: (s, t, p) => `Score: ${s} / ${t} (${p}%)`,
    certBody: 'Covering the history, original architecture (1880–1912), 3D modelling and virtual tour of the historic <strong>Can Batlló</strong> textile factory (La Bordeta, Sants-Montjuïc).',
    certDate: 'Date:',
    certCode: 'Verification code:',
    certPrint: '🖨️ Print / Save as PDF',
  },
};

const QUIZ_BANKS_I18N = {
  es: {
    eso12: [
      { q: '¿En qué barrio de Barcelona se construyó la fábrica textil de Can Batlló?', opts: ['La Bordeta (Sants-Montjuïc)', 'La Barceloneta', 'Gràcia', 'El Poblenou'], a: 0 },
      { q: '¿En qué año se inauguró y entró en funcionamiento Can Batlló?', opts: ['1880', '1929', '1964', '1820'], a: 0 },
      { q: '¿Cómo se llamaban las calles interiores del plano histórico de 1912?', opts: ['Con los nombres de los cinco continentes (África, Oceanía, Europa, América y Asia)', 'Con nombres de ríos catalanes', 'Con números romanos', 'Con nombres de planetas'], a: 0 },
      { q: '¿Qué infraestructura de 1820 aportaba el agua imprescindible para la fábrica y sus huertos?', opts: ['El Canal de la Infanta', 'El acueducto de Collserola', 'El río Besòs', 'El puerto olímpico'], a: 0 },
      { q: '¿Qué altura tenía la gran chimenea de ladrillo de la central de vapor?', opts: ['35 metros', '12 metros', '90 metros', '8 metros'], a: 0 },
      { q: '¿Cuántos telares mecánicos llegó a albergar Can Batlló?', opts: ['Unos 700 telares', '25 telares', '4.000 telares', '10 telares'], a: 0 },
      { q: '¿Qué porcentaje de las mujeres solteras de La Bordeta trabajaban en Can Batlló en 1953?', opts: ['El 80 %', 'El 10 %', 'El 25 %', 'Ninguna, solo trabajaban hombres'], a: 0 },
      { q: '¿Qué nave recuperaron los vecinos el 11 de junio de 2011?', opts: ['El Bloc 11', 'La Torre Glòries', 'El Mercado de Sant Antoni', 'El Vapor Vell'], a: 0 },
    ],
    eso34: [
      { q: '¿Quién firmó en marzo de 1878 el proyecto de construcción de Can Batlló en La Bordeta?', opts: ['El ingeniero Juan Antonio Molinero', 'Antoni Gaudí', 'Ildefons Cerdà', 'Lluís Domènech i Montaner'], a: 0 },
      { q: '¿Qué altura mínima obligatoria fijó el Ayuntamiento de Sants en 1878 para el muro perimetral?', opts: ['2,45 metros', '1,00 metro', '6,50 metros', 'No exigió muro'], a: 0 },
      { q: '¿En qué se convirtió la primera fábrica de la familia Batlló (1870, calle Urgell)?', opts: ['En la Escola Industrial de Barcelona (1908)', 'En el Camp Nou', 'En la Casa Batlló', 'En la Estación de Sants'], a: 0 },
      { q: '¿Qué premio obtuvo Can Batlló en la Exposición Universal de Barcelona de 1888?', opts: ['Medalla de Plata de Perfección y Baratura de Géneros Blancos', 'Medalla de Oro en Vidrio Soplado', 'Premio de Arquitectura Modernista', 'Premio de Maquinaria Ferroviaria'], a: 0 },
      { q: '¿Para qué sirven las cubiertas en dientes de sierra (sheds) del Bloc 4?', opts: ['Para introducir luz cenital norte uniforme y sin sombras sobre los telares', 'Para almacenar carbón en el tejado', 'Para evacuar humo de fundición', 'Por motivos puramente decorativos'], a: 0 },
      { q: '¿Qué empresario adquirió Can Batlló en 1943 por 28 millones de pesetas (UNITESA)?', opts: ['Julio Muñoz Ramonet', 'Eusebi Güell', 'Matías Muntadas', 'Joan Güell'], a: 0 },
      { q: '¿Cómo se conoció al recinto tras 1964 al dividirse en casi 700 pequeños talleres?', opts: ['La Ciutat dels Oficis', 'El Districte 22@', 'La Colònia Güell', 'El Barri Gòtic Industrial'], a: 0 },
      { q: '¿Qué porcentaje aproximado del barrio de La Bordeta ocupaban las 8 hectáreas de Can Batlló?', opts: ['El 20 % del barrio', 'El 2 % del barrio', 'El 75 % del barrio', 'El 5 % del barrio'], a: 0 },
    ],
    bach: [
      { q: '¿Cuál era el nombre de la finca agrícola de 5 mujades adquirida por Joan Batlló a Fèlix Vives en 1878?', opts: ['Can Mangala', 'Can Ricart', 'Can Massagué', 'Can Sala'], a: 0 },
      { q: '¿Qué documento histórico permite reconstruir las naves, calles continentales y vías férreas interiores?', opts: ['El plano Planta Baja 1:500 de «Sobrinos de Juan Batlló» (1912)', 'El Plan Cerdà de 1859', 'El catastro medieval de Sants', 'El proyecto de La Borda de 2018'], a: 0 },
      { q: '¿Qué pasó con la gestión de Can Batlló durante la Guerra Civil (1936–1939)?', opts: ['Fue colectivizada y gestionada por un comité obrero tras el exilio de los propietarios', 'Fue demolida por completo', 'Se convirtió en hospital militar exclusivamente', 'Permaneció cerrada sin actividad'], a: 0 },
      { q: '¿Qué figura de protección patrimonial tiene la Gran Nau Central (Bloc 8)?', opts: ['Bé Cultural d\'Interès Local (BCIL)', 'Patrimonio Mundial UNESCO', 'Sin protección urbanística', 'Zona portuaria especial'], a: 0 },
      { q: '¿Cómo documentó digitalmente Captae en 2018 la Nave Central de Can Batlló para BIMSA?', opts: ['Mediante 786 estacionamientos de escaneo láser 3D (FARO Focus X 330) para modelo BIM', 'Con dibujos hechos a mano alzada', 'Con sonar submarino', 'Con fotografías desde satélite únicamente'], a: 0 },
      { q: '¿Qué planeamiento de 1976 calificó las 14 hectáreas del sector como zonas verdes y equipamientos?', opts: ['El Pla General Metropolità (PGM) de 1976', 'El Plan Macià de 1934', 'El Plan de la Exposición de 1929', 'La Reforma del 22@ de 2000'], a: 0 },
      { q: '¿Qué escala utilizamos en la maqueta modular de mesa (20 placas Bambu Lab P1S) para representar 200 × 140 m en 100 × 70 cm?', opts: ['Escala 1:200', 'Escala 1:10', 'Escala 1:5000', 'Escala 1:45'], a: 0 },
      { q: '¿Qué papel desempeñó la cooperativa de arquitectos LaCol en la historia reciente de Can Batlló?', opts: ['Coordinó el Inventari de Can Batlló (2013), la rehabilitación del Bloc 11 y la cooperativa La Borda', 'Construyó los rascacielos de ImmoGaudir', 'Proyectó la fábrica en 1878', 'Fundó la sociedad UNITESA en 1943'], a: 0 },
    ],
    postvisita: [
      { q: 'Al cruzar el portón principal de Carrer de la Constitució en VR, ¿qué calle interior recorres primero?', opts: ['Calle de África', 'Calle de Europa', 'Calle de Asia', 'Paseo de Gracia'], a: 0 },
      { q: '¿Qué estructura arquitectónica corona la cubierta de la Gran Nau Central (Bloc 8) para dar luz natural?', opts: ['Una gran linterna / claraboya cenital continua a lo largo de la cumbrera', 'Una cúpula de hormigón', 'Un tejado plano ajardinado', 'Tres torres medievales'], a: 0 },
      { q: '¿Qué ocurre en el visor 3D / VR cuando pulsas la tecla [T] («Tejados»)?', opts: ['Se levantan las cubiertas desmontables mostrando telares, columnas de hierro y calderas', 'Se enciende la lluvia', 'Se cambia el idioma a francés', 'Se borra la chimenea'], a: 0 },
      { q: '¿Junto a qué calle interior se alzan la Casa de Calderas y la Chimenea de 35 metros?', opts: ['Calle de América', 'Calle de Oceanía', 'Carrer de la Constitució', 'Calle de la Virgen del Rosario'], a: 0 },
      { q: '¿Qué maquinaria textil se ve en movimiento dentro de la Gran Nau Central en la visita VR?', opts: ['Hileras de telares mecánicos con lanzaderas y batanes oscilantes', 'Hornos de fundición de vidrio', 'Prensas de aceite de oliva', 'Molinos de viento'], a: 0 },
      { q: '¿Qué caracteriza la silueta de la Gran Nave de Gran Via (#55 · Estampats i Aprestos)?', opts: ['Sus dos cubiertas gemelas con dobles frontones y óculos', 'Una torre de cristal de 20 pisos', 'Una única bóveda semicircular', 'Tejado en espiral'], a: 0 },
    ],
  },
  ca: {
    eso12: [
      { q: 'En quin barri de Barcelona es va construir la fàbrica tèxtil de Can Batlló?', opts: ['La Bordeta (Sants-Montjuïc)', 'La Barceloneta', 'Gràcia', 'El Poblenou'], a: 0 },
      { q: 'En quin any es va inaugurar i va entrar en funcionament Can Batlló?', opts: ['1880', '1929', '1964', '1820'], a: 0 },
      { q: 'Com s\'anomenaven els carrers interiors del plànol històric de 1912?', opts: ['Amb els noms dels cinc continents (Àfrica, Oceania, Europa, Amèrica i Àsia)', 'Amb noms de rius catalans', 'Amb números romans', 'Amb noms de planetes'], a: 0 },
      { q: 'Quina infraestructura de 1820 aportava l\'aigua imprescindible per a la fàbrica i els horts?', opts: ['El Canal de la Infanta', 'L\'aqüeducte de Collserola', 'El riu Besòs', 'El port olímpic'], a: 0 },
      { q: 'Quina alçada tenia la gran xemeneia de maó de la central de vapor?', opts: ['35 metres', '12 metres', '90 metres', '8 metres'], a: 0 },
      { q: 'Quants telers mecànics va arribar a albergar Can Batlló?', opts: ['Uns 700 telers', '25 telers', '4.000 telers', '10 telers'], a: 0 },
      { q: 'Quin percentatge de les dones solteres de La Bordeta treballaven a Can Batlló el 1953?', opts: ['El 80 %', 'El 10 %', 'El 25 %', 'Cap, només hi treballaven homes'], a: 0 },
      { q: 'Quina nau van recuperar els veïns l\'11 de juny de 2011?', opts: ['El Bloc 11', 'La Torre Glòries', 'El Mercat de Sant Antoni', 'El Vapor Vell'], a: 0 },
    ],
    eso34: [
      { q: 'Qui va signar el març de 1878 el projecte de construcció de Can Batlló a La Bordeta?', opts: ['L\'enginyer Juan Antonio Molinero', 'Antoni Gaudí', 'Ildefons Cerdà', 'Lluís Domènech i Montaner'], a: 0 },
      { q: 'Quina alçada mínima obligatòria va fixar l\'Ajuntament de Sants el 1878 per al mur perimetral?', opts: ['2,45 metres', '1,00 metre', '6,50 metres', 'No va exigir mur'], a: 0 },
      { q: 'En què es va convertir la primera fàbrica de la família Batlló (1870, carrer d\'Urgell)?', opts: ['En l\'Escola Industrial de Barcelona (1908)', 'En el Camp Nou', 'En la Casa Batlló', 'En l\'Estació de Sants'], a: 0 },
      { q: 'Quin premi va obtenir Can Batlló a l\'Exposició Universal de Barcelona de 1888?', opts: ['Medalla de Plata de Perfecció i Baratura de Gèneres Blancs', 'Medalla d\'Or en Vidre Bufat', 'Premi d\'Arquitectura Modernista', 'Premi de Maquinària Ferroviària'], a: 0 },
      { q: 'Per a què serveixen les cobertes en dents de serra (sheds) del Bloc 4?', opts: ['Per introduir llum zenital nord uniforme i sense ombres sobre els telers', 'Per emmagatzemar carbó a la teulada', 'Per evacuar fum de foneria', 'Per motius purament decoratius'], a: 0 },
      { q: 'Quin empresari va adquirir Can Batlló el 1943 per 28 milions de pessetes (UNITESA)?', opts: ['Julio Muñoz Ramonet', 'Eusebi Güell', 'Matías Muntadas', 'Joan Güell'], a: 0 },
      { q: 'Com es va conèixer el recinte després de 1964 en dividir-se en gairebé 700 petits tallers?', opts: ['La Ciutat dels Oficis', 'El Districte 22@', 'La Colònia Güell', 'El Barri Gòtic Industrial'], a: 0 },
      { q: 'Quin percentatge aproximat del barri de La Bordeta ocupaven les 8 hectàrees de Can Batlló?', opts: ['El 20 % del barri', 'El 2 % del barri', 'El 75 % del barri', 'El 5 % del barri'], a: 0 },
    ],
    bach: [
      { q: 'Quin era el nom de la finca agrícola de 5 mujades adquirida per Joan Batlló a Fèlix Vives el 1878?', opts: ['Can Mangala', 'Can Ricart', 'Can Massagué', 'Can Sala'], a: 0 },
      { q: 'Quin document històric permet reconstruir les naus, carrers continentals i vies fèrries interiors?', opts: ['El plànol Planta Baixa 1:500 de «Sobrinos de Juan Batlló» (1912)', 'El Pla Cerdà de 1859', 'El cadastre medieval de Sants', 'El projecte de La Borda de 2018'], a: 0 },
      { q: 'Què va passar amb la gestió de Can Batlló durant la Guerra Civil (1936–1939)?', opts: ['Va ser col·lectivitzada i gestionada per un comitè obrer després de l\'exili dels propietaris', 'Va ser enderrocada del tot', 'Es va convertir exclusivament en hospital militar', 'Va romandre tancada sense activitat'], a: 0 },
      { q: 'Quina figura de protecció patrimonial té la Gran Nau Central (Bloc 8)?', opts: ['Bé Cultural d\'Interès Local (BCIL)', 'Patrimoni Mundial UNESCO', 'Sense protecció urbanística', 'Zona portuària especial'], a: 0 },
      { q: 'Com va documentar digitalment Captae el 2018 la Nau Central de Can Batlló per a BIMSA?', opts: ['Mitjançant 786 estacionaments d\'escaneig làser 3D (FARO Focus X 330) per a model BIM', 'Amb dibuixos fets a mà alçada', 'Amb sonar submarí', 'Només amb fotografies de satèl·lit'], a: 0 },
      { q: 'Quin planejament de 1976 va qualificar les 14 hectàrees del sector com a zones verdes i equipaments?', opts: ['El Pla General Metropolità (PGM) de 1976', 'El Pla Macià de 1934', 'El Pla de l\'Exposició de 1929', 'La Reforma del 22@ de 2000'], a: 0 },
      { q: 'Quina escala utilitzem a la maqueta modular de taula (20 plaques Bambu Lab P1S) per representar 200 × 140 m en 100 × 70 cm?', opts: ['Escala 1:200', 'Escala 1:10', 'Escala 1:5000', 'Escala 1:45'], a: 0 },
      { q: 'Quin paper va tenir la cooperativa d\'arquitectes LaCol en la història recent de Can Batlló?', opts: ['Va coordinar l\'Inventari de Can Batlló (2013), la rehabilitació del Bloc 11 i la cooperativa La Borda', 'Va construir els gratacels d\'ImmoGaudir', 'Va projectar la fàbrica el 1878', 'Va fundar la societat UNITESA el 1943'], a: 0 },
    ],
    postvisita: [
      { q: 'En creuar el portó principal del Carrer de la Constitució en VR, quin carrer interior recorres primer?', opts: ['Carrer d\'Àfrica', 'Carrer d\'Europa', 'Carrer d\'Àsia', 'Passeig de Gràcia'], a: 0 },
      { q: 'Quina estructura arquitectònica corona la coberta de la Gran Nau Central (Bloc 8) per donar llum natural?', opts: ['Una gran lluerna / claraboia zenital contínua al llarg de la carena', 'Una cúpula de formigó', 'Una teulada plana enjardinada', 'Tres torres medievals'], a: 0 },
      { q: 'Què passa al visor 3D / VR quan prems la tecla [T] («Teulades»)?', opts: ['S\'aixequen les cobertes desmuntables mostrant telers, columnes de ferro i calderes', 'S\'encén la pluja', 'Es canvia l\'idioma a francès', 'S\'esborra la xemeneia'], a: 0 },
      { q: 'Al costat de quin carrer interior s\'alcen la Casa de Calderes i la Xemeneia de 35 metres?', opts: ['Carrer d\'Amèrica', 'Carrer d\'Oceania', 'Carrer de la Constitució', 'Carrer de la Mare de Déu del Roser'], a: 0 },
      { q: 'Quina maquinària tèxtil es veu en moviment dins de la Gran Nau Central a la visita VR?', opts: ['Fileres de telers mecànics amb llançadores i batans oscil·lants', 'Forns de foneria de vidre', 'Premses d\'oli d\'oliva', 'Molins de vent'], a: 0 },
      { q: 'Què caracteritza la silueta de la Gran Nau de Gran Via (#55 · Estampats i Aprestos)?', opts: ['Les dues cobertes bessones amb dobles frontons i òculs', 'Una torre de vidre de 20 pisos', 'Una única volta semicircular', 'Teulada en espiral'], a: 0 },
    ],
  },
  eu: {
    eso12: [
      { q: 'Bartzelonako zein auzotan eraiki zen Can Batlló ehungintza-fabrika?', opts: ['La Bordeta (Sants-Montjuïc)', 'La Barceloneta', 'Gràcia', 'El Poblenou'], a: 0 },
      { q: 'Zein urtetan inauguratu eta jarri zen martxan Can Batlló?', opts: ['1880', '1929', '1964', '1820'], a: 0 },
      { q: 'Nola deitzen ziren 1912ko plano historikoko barne-kaleak?', opts: ['Bost kontinenteen izenekin (Afrika, Ozeania, Europa, Amerika eta Asia)', 'Kataluniako ibaien izenekin', 'Zenbaki erromatarrekin', 'Planeten izenekin'], a: 0 },
      { q: '1820ko zein azpiegiturak ekartzen zuen fabrikarako eta baratzeetarako ezinbesteko ura?', opts: ['Infantaren Ubideak (Canal de la Infanta)', 'Collserolako akueduktuak', 'Besòs ibaiak', 'Portu olinpikoak'], a: 0 },
      { q: 'Zer altuera zuen lurrun-zentraleko adreiluzko tximinia handiak?', opts: ['35 metro', '12 metro', '90 metro', '8 metro'], a: 0 },
      { q: 'Zenbat ehungailu mekaniko izan zituen Can Batllók?', opts: ['700 ehungailu inguru', '25 ehungailu', '4.000 ehungailu', '10 ehungailu'], a: 0 },
      { q: '1953an La Bordetako emakume ezkongabeen zein ehunekok egiten zuen lan Can Batllón?', opts: ['% 80k', '% 10ek', '% 25ek', 'Inork ez, gizonek bakarrik'], a: 0 },
      { q: 'Zein nabe berreskuratu zuten bizilagunek 2011ko ekainaren 11n?', opts: ['Bloc 11', 'Torre Glòries', 'Sant Antoni Merkatua', 'Vapor Vell'], a: 0 },
    ],
    eso34: [
      { q: 'Nork sinatu zuen 1878ko martxoan La Bordetako Can Batlló eraikitzeko proiektua?', opts: ['Juan Antonio Molinero ingeniariak', 'Antoni Gaudík', 'Ildefons Cerdàk', 'Lluís Domènech i Montanerrek'], a: 0 },
      { q: 'Zer gutxieneko altuera ezarri zuen Santseko Udalak 1878an harresi perimetralerako?', opts: ['2,45 metro', '1,00 metro', '6,50 metro', 'Ez zuen harresirik eskatu'], a: 0 },
      { q: 'Zertan bihurtu zen Batlló familiaren lehen fabrika (1870, Urgell kalea)?', opts: ['Bartzelonako Escola Industrial (1908)', 'Camp Nou', 'Casa Batlló', 'Sants geltokia'], a: 0 },
      { q: 'Zein sari irabazi zuen Can Batllók 1888ko Bartzelonako Erakusketa Unibertsalean?', opts: ['Oihal Zurien Perfekzio eta Merkealdiaren Zilarrezko Domina', 'Beira Puztuko Urrezko Domina', 'Arkitektura Modernistako Saria', 'Trenbide-Makineriako Saria'], a: 0 },
      { q: 'Zertarako balio dute Bloc 4ko zerra-hortz estalkiek (sheds)?', opts: ['Iparraldeko argi zenital uniformea eta itzalik gabea ehungailuetara ekartzeko', 'Teilatuan ikatza gordetzeko', 'Galdaketa-kea ateratzeko', 'Apaingarri huts gisa'], a: 0 },
      { q: 'Zein enpresaburuk erosi zuen Can Batlló 1943an 28 milioi pezetatan (UNITESA)?', opts: ['Julio Muñoz Ramonet', 'Eusebi Güell', 'Matías Muntadas', 'Joan Güell'], a: 0 },
      { q: 'Nola ezagutu zen esparrua 1964 ondoren ia 700 tailer txikitan banatu zenean?', opts: ['La Ciutat dels Oficis', '22@ Barrutia', 'Colònia Güell', 'Auzo Gotiko Industriala'], a: 0 },
      { q: 'La Bordeta auzoaren zein ehuneko hartzen zuten Can Batllóko 8 hektareek?', opts: ['Auzoaren % 20', 'Auzoaren % 2', 'Auzoaren % 75', 'Auzoaren % 5'], a: 0 },
    ],
    bach: [
      { q: 'Zein zen Joan Batllók 1878an Fèlix Vives-i erositako 5 mujadako nekazaritza-finkaren izena?', opts: ['Can Mangala', 'Can Ricart', 'Can Massagué', 'Can Sala'], a: 0 },
      { q: 'Zein dokumentu historikok ahalbidetzen du nabeak, kontinenteetako kaleak eta barne-trenbideak berreraikitzea?', opts: ['«Sobrinos de Juan Batlló» 1912ko 1:500 Beheko Solairuko planoak', '1859ko Cerdà Planak', 'Santseko Erdi Aroko katastroak', '2018ko La Borda proiektuak'], a: 0 },
      { q: 'Zer gertatu zen Can Batllóren kudeaketarekin Gerra Zibilean (1936–1939)?', opts: ['Langile-batzorde batek kolektibizatu eta kudeatu zuen jabeen erbestearen ondoren', 'Erabat eraitsi zen', 'Ospitale militar bihurtu zen soilik', 'Itxita egon zen jarduerarik gabe'], a: 0 },
      { q: 'Zer ondare-babes figura du Erdiko Nabe Nagusiak (Bloc 8)?', opts: ['Bé Cultural d\'Interès Local (BCIL)', 'UNESCO Munduko Ondarea', 'Hirigintza-babesik gabe', 'Portu-eremu berezia'], a: 0 },
      { q: 'Nola dokumentatu zuen Captaek 2018an Can Batllóko Erdiko Nabea BIMSArako?', opts: ['786 laser-eskaneatze estazioren bidez (FARO Focus X 330) BIM eredurako', 'Eskuz egindako marrazkiekin', 'Urpeko sonarrarekin', 'Satelite bidezko argazkiekin soilik'], a: 0 },
      { q: '1976ko zein planeamenduk kalifikatu zituen 14 hektareak berdegune eta ekipamendu gisa?', opts: ['1976ko Pla General Metropolità (PGM)', '1934ko Macià Plana', '1929ko Erakusketako Plana', '2000ko 22@ Erreforma'], a: 0 },
      { q: 'Zer eskala erabiltzen dugu mahai-maketa modularrean (20 Bambu Lab P1S plaka) 200 × 140 m 100 × 70 cm-tan irudikatzeko?', opts: ['1:200 eskala', '1:10 eskala', '1:5000 eskala', '1:45 eskala'], a: 0 },
      { q: 'Zer paper izan zuen LaCol arkitekto-kooperatibak Can Batllóren historia berrian?', opts: ['Inventari de Can Batlló (2013), Bloc 11ren birgaitzea eta La Borda kooperatiba koordinatu zituen', 'ImmoGaudir etxe orratzak eraiki zituen', '1878ko fabrika proiektatu zuen', '1943an UNITESA sortu zuen'], a: 0 },
    ],
    postvisita: [
      { q: 'VRn Constitució kaleko atetzar nagusia zeharkatzean, zein barne-kale zeharkatzen duzu lehenik?', opts: ['Afrika kalea', 'Europa kalea', 'Asia kalea', 'Passeig de Gràcia'], a: 0 },
      { q: 'Zein egitura arkitektonikok koroatzen du Erdiko Nabe Nagusiaren (Bloc 8) estalkia argi naturala emateko?', opts: ['Gailurrean zeharreko argi-zulo / linterna zenital jarraitu handi batek', 'Hormigoizko kupula batek', 'Lorategidun teilatu lau batek', 'Erdi Aroko hiru dorrek'], a: 0 },
      { q: 'Zer gertatzen da 3D / VR ikustailean [T] («Teilatuak») tekla sakatzean?', opts: ['Teilatu desmuntagarriak altxatzen dira ehungailuak, burdinazko zutabeak eta galdarak erakutsiz', 'Euria pizten da', 'Hizkuntza frantsesera aldatzen da', 'Tximinia ezabatzen da'], a: 0 },
      { q: 'Zein barne-kaleren ondoan altxatzen dira Galdara-etxea eta 35 metroko Tximinia?', opts: ['Amerika kalea', 'Ozeania kalea', 'Carrer de la Constitució', 'Virgen del Rosario kalea'], a: 0 },
      { q: 'Zein ehungintza-makineria ikusten da mugimenduan Erdiko Nabe Nagusian VR bisitan?', opts: ['Ehungailu mekanikoen ilarak anezka eta batan oszilatzaileekin', 'Beira-galdaketako labeak', 'Oliba-olio prentsak', 'Haize-errotak'], a: 0 },
      { q: 'Zerk bereizten du Gran Viako Nabe Handiaren (#55 · Estanpazioa) silueta?', opts: ['Bi estalki bikiek, frontoi bikoitzekin eta okuloekin', '20 solairuko beirazko dorre batek', 'Ganga erdizirkular bakar batek', 'Espiral formako teilatuak'], a: 0 },
    ],
  },
  gl: {
    eso12: [
      { q: 'En que barrio de Barcelona se construíu a fábrica téxtil de Can Batlló?', opts: ['La Bordeta (Sants-Montjuïc)', 'La Barceloneta', 'Gràcia', 'El Poblenou'], a: 0 },
      { q: 'En que ano se inaugurou e entrou en funcionamento Can Batlló?', opts: ['1880', '1929', '1964', '1820'], a: 0 },
      { q: 'Como se chamaban as rúas interiores do plano histórico de 1912?', opts: ['Cos nomes dos cinco continentes (África, Oceanía, Europa, América e Asia)', 'Con nomes de ríos cataláns', 'Con números romanos', 'Con nomes de planetas'], a: 0 },
      { q: 'Que infraestrutura de 1820 achegaba a auga imprescindible para a fábrica e as súas hortas?', opts: ['A Canle da Infanta', 'O acueduto de Collserola', 'O río Besòs', 'O porto olímpico'], a: 0 },
      { q: 'Que altura tiña a gran cheminea de ladrillo da central de vapor?', opts: ['35 metros', '12 metros', '90 metros', '8 metros'], a: 0 },
      { q: 'Cantos teares mecánicos chegou a albergar Can Batlló?', opts: ['Uns 700 teares', '25 teares', '4.000 teares', '10 teares'], a: 0 },
      { q: 'Que porcentaxe das mulleres solteiras de La Bordeta traballaban en Can Batlló en 1953?', opts: ['O 80 %', 'O 10 %', 'O 25 %', 'Ningunha, só traballaban homes'], a: 0 },
      { q: 'Que nave recuperaron os veciños o 11 de xuño de 2011?', opts: ['O Bloc 11', 'A Torre Glòries', 'O Mercado de Sant Antoni', 'O Vapor Vell'], a: 0 },
    ],
    eso34: [
      { q: 'Quen asinou en marzo de 1878 o proxecto de construción de Can Batlló en La Bordeta?', opts: ['O enxeñeiro Juan Antonio Molinero', 'Antoni Gaudí', 'Ildefons Cerdà', 'Lluís Domènech i Montaner'], a: 0 },
      { q: 'Que altura mínima obrigatoria fixou o Concello de Sants en 1878 para o muro perimetral?', opts: ['2,45 metros', '1,00 metro', '6,50 metros', 'Non esixiu muro'], a: 0 },
      { q: 'En que se converteu a primeira fábrica da familia Batlló (1870, rúa Urgell)?', opts: ['Na Escola Industrial de Barcelona (1908)', 'No Camp Nou', 'Na Casa Batlló', 'Na Estación de Sants'], a: 0 },
      { q: 'Que premio obtivo Can Batlló na Exposición Universal de Barcelona de 1888?', opts: ['Medalla de Prata de Perfección e Baratura de Xéneros Brancos', 'Medalla de Ouro en Vidro Soprado', 'Premio de Arquitectura Modernista', 'Premio de Maquinaria Ferroviaria'], a: 0 },
      { q: 'Para que serven as cubertas en dentes de serra (sheds) do Bloc 4?', opts: ['Para introducir luz cenital norte uniforme e sen sombras sobre os teares', 'Para almacenar carbón no tellado', 'Para evacuar fume de fundición', 'Por motivos puramente decorativos'], a: 0 },
      { q: 'Que empresario adquiriu Can Batlló en 1943 por 28 millóns de pesetas (UNITESA)?', opts: ['Julio Muñoz Ramonet', 'Eusebi Güell', 'Matías Muntadas', 'Joan Güell'], a: 0 },
      { q: 'Como se coñeceu o recinto tras 1964 ao dividirse en case 700 pequenos obradoiros?', opts: ['La Ciutat dels Oficis', 'O Distrito 22@', 'La Colònia Güell', 'O Barrio Gótico Industrial'], a: 0 },
      { q: 'Que porcentaxe aproximada do barrio de La Bordeta ocupaban as 8 hectáreas de Can Batlló?', opts: ['O 20 % do barrio', 'O 2 % do barrio', 'O 75 % do barrio', 'O 5 % do barrio'], a: 0 },
    ],
    bach: [
      { q: 'Cal era o nome da finca agrícola de 5 mujades adquirida por Joan Batlló a Fèlix Vives en 1878?', opts: ['Can Mangala', 'Can Ricart', 'Can Massagué', 'Can Sala'], a: 0 },
      { q: 'Que documento histórico permite reconstruír as naves, rúas continentais e vías férreas interiores?', opts: ['O plano Planta Baixa 1:500 de «Sobrinos de Juan Batlló» (1912)', 'O Plan Cerdà de 1859', 'O catastro medieval de Sants', 'O proxecto de La Borda de 2018'], a: 0 },
      { q: 'Que pasou coa xestión de Can Batlló durante a Guerra Civil (1936–1939)?', opts: ['Foi colectivizada e xestionada por un comité obreiro tras o exilio dos propietarios', 'Foi demolida por completo', 'Converteuse exclusivamente en hospital militar', 'Permaneceu pechada sen actividade'], a: 0 },
      { q: 'Que figura de protección patrimonial ten a Gran Nave Central (Bloc 8)?', opts: ['Bé Cultural d\'Interès Local (BCIL)', 'Patrimonio Mundial UNESCO', 'Sen protección urbanística', 'Zona portuaria especial'], a: 0 },
      { q: 'Como documentou dixitalmente Captae en 2018 a Nave Central de Can Batlló para BIMSA?', opts: ['Mediante 786 estacionamentos de escaneo láser 3D (FARO Focus X 330) para modelo BIM', 'Con debuxos feitos a man alzada', 'Con sonar submarino', 'Só con fotografías desde satélite'], a: 0 },
      { q: 'Que planeamento de 1976 cualificou as 14 hectáreas do sector como zonas verdes e equipamentos?', opts: ['O Pla General Metropolità (PGM) de 1976', 'O Plan Macià de 1934', 'O Plan da Exposición de 1929', 'A Reforma do 22@ de 2000'], a: 0 },
      { q: 'Que escala empregamos na maqueta modular de mesa (20 placas Bambu Lab P1S) para representar 200 × 140 m en 100 × 70 cm?', opts: ['Escala 1:200', 'Escala 1:10', 'Escala 1:5000', 'Escala 1:45'], a: 0 },
      { q: 'Que papel desempeñou a cooperativa de arquitectos LaCol na historia recente de Can Batlló?', opts: ['Coordinou o Inventari de Can Batlló (2013), a rehabilitación do Bloc 11 e a cooperativa La Borda', 'Construíu os rañaceos de ImmoGaudir', 'Proxectou a fábrica en 1878', 'Fundou a sociedade UNITESA en 1943'], a: 0 },
    ],
    postvisita: [
      { q: 'Ao cruzar o portón principal da Rúa Constitució en VR, que rúa interior percorres primeiro?', opts: ['Rúa de África', 'Rúa de Europa', 'Rúa de Asia', 'Passeig de Gràcia'], a: 0 },
      { q: 'Que estrutura arquitectónica coroa a cuberta da Gran Nave Central (Bloc 8) para dar luz natural?', opts: ['Unha gran lanterna / claraboia cenital continua ao longo da cumieira', 'Unha cúpula de formigón', 'Un tellado plano axardinado', 'Tres torres medievais'], a: 0 },
      { q: 'Que ocorre no visor 3D / VR cando premes a tecla [T] («Tellados»)?', opts: ['Levántanse as cubertas desmontables mostrando teares, columnas de ferro e caldeiras', 'Acéndese a choiva', 'Cámbiase o idioma a francés', 'Bórrase a cheminea'], a: 0 },
      { q: 'Xunto a que rúa interior se erguen a Casa de Caldeiras e a Cheminea de 35 metros?', opts: ['Rúa de América', 'Rúa de Oceanía', 'Carrer de la Constitució', 'Rúa da Virxe do Rosario'], a: 0 },
      { q: 'Que maquinaria téxtil se ve en movemento dentro da Gran Nave Central na visita VR?', opts: ['Ringleiras de teares mecánicos con lanzadeiras e batáns oscilantes', 'Fornos de fundición de vidro', 'Prensas de aceite de oliva', 'Muíños de vento'], a: 0 },
      { q: 'Que caracteriza a silueta da Gran Nave de Gran Via (#55 · Estampación e Aprestos)?', opts: ['As súas dúas cubertas xemelgas con dobres frontóns e óculos', 'Unha torre de cristal de 20 pisos', 'Unha única bóveda semicircular', 'Tellado en espiral'], a: 0 },
    ],
  },
  en: {
    eso12: [
      { q: 'In which Barcelona neighbourhood was the Can Batlló textile factory built?', opts: ['La Bordeta (Sants-Montjuïc)', 'La Barceloneta', 'Gràcia', 'El Poblenou'], a: 0 },
      { q: 'In what year did Can Batlló officially open and begin operating?', opts: ['1880', '1929', '1964', '1820'], a: 0 },
      { q: 'How were the internal lanes named on the 1912 historical plan?', opts: ['After the five continents (Africa, Oceania, Europe, America & Asia)', 'After Catalan rivers', 'With Roman numerals', 'After planets'], a: 0 },
      { q: 'Which 1820 waterway brought the essential water for the factory and its orchards?', opts: ['The Canal de la Infanta', 'The Collserola aqueduct', 'The Besòs river', 'The Olympic harbour'], a: 0 },
      { q: 'How tall was the great brick chimney of the steam powerhouse?', opts: ['35 metres', '12 metres', '90 metres', '8 metres'], a: 0 },
      { q: 'Roughly how many mechanical power looms did Can Batlló house?', opts: ['Around 700 looms', '25 looms', '4,000 looms', '10 looms'], a: 0 },
      { q: 'What percentage of unmarried women in La Bordeta worked at Can Batlló in 1953?', opts: ['80%', '10%', '25%', 'None, only men worked there'], a: 0 },
      { q: 'Which building did local residents reclaim on 11 June 2011?', opts: ['Bloc 11', 'Torre Glòries', 'Sant Antoni Market', 'Vapor Vell'], a: 0 },
    ],
    eso34: [
      { q: 'Who signed the March 1878 architectural project to build Can Batlló in La Bordeta?', opts: ['Engineer Juan Antonio Molinero', 'Antoni Gaudí', 'Ildefons Cerdà', 'Lluís Domènech i Montaner'], a: 0 },
      { q: 'What minimum height did the Sants Town Council mandate in 1878 for the perimeter wall?', opts: ['2.45 metres', '1.00 metre', '6.50 metres', 'No wall was required'], a: 0 },
      { q: 'What did the Batlló family\'s first factory (1870, Carrer d\'Urgell) become in 1908?', opts: ['Barcelona\'s Escola Industrial', 'Camp Nou', 'Casa Batlló', 'Sants Station'], a: 0 },
      { q: 'What award did Can Batlló win at the 1888 Barcelona Universal Exposition?', opts: ['Silver Medal for Perfection & Affordability of White Cotton Fabrics', 'Gold Medal in Blown Glass', 'Modernista Architecture Award', 'Railway Machinery Prize'], a: 0 },
      { q: 'What is the purpose of the sawtooth (shed) roofs on Bloc 4?', opts: ['To admit even, shadow-free north zenithal daylight onto the looms', 'To store coal on the roof', 'To vent foundry smoke', 'Purely decorative'], a: 0 },
      { q: 'Which businessman bought Can Batlló in 1943 for 28 million pesetas (UNITESA)?', opts: ['Julio Muñoz Ramonet', 'Eusebi Güell', 'Matías Muntadas', 'Joan Güell'], a: 0 },
      { q: 'What was the compound nicknamed after 1964 when it split into nearly 700 workshops?', opts: ['La Ciutat dels Oficis (City of Trades)', '22@ District', 'Colònia Güell', 'Industrial Gothic Quarter'], a: 0 },
      { q: 'Roughly what share of the La Bordeta neighbourhood did Can Batlló\'s 8 hectares occupy?', opts: ['20% of the neighbourhood', '2% of the neighbourhood', '75% of the neighbourhood', '5% of the neighbourhood'], a: 0 },
    ],
    bach: [
      { q: 'What was the name of the 5-mujada agricultural estate Joan Batlló bought from Fèlix Vives in 1878?', opts: ['Can Mangala', 'Can Ricart', 'Can Massagué', 'Can Sala'], a: 0 },
      { q: 'Which historical document lets us reconstruct the halls, continental lanes and internal tracks?', opts: ['The 1912 1:500 Ground Floor plan of "Sobrinos de Juan Batlló"', 'The 1859 Cerdà Plan', 'The medieval cadastre of Sants', 'The 2018 La Borda project'], a: 0 },
      { q: 'What happened to Can Batlló\'s management during the Spanish Civil War (1936–1939)?', opts: ['It was collectivised and run by a workers\' committee after the owners fled', 'It was completely demolished', 'It operated solely as a military hospital', 'It remained shut without activity'], a: 0 },
      { q: 'What heritage protection status does the Grand Central Hall (Bloc 8) hold?', opts: ['Local Cultural Heritage Asset (BCIL)', 'UNESCO World Heritage Site', 'No planning protection', 'Special port zone'], a: 0 },
      { q: 'How did Captae digitally document the Central Hall for BIMSA in 2018?', opts: ['Through 786 3D laser-scan stations (FARO Focus X 330) for a BIM model', 'With freehand pencil sketches', 'Using underwater sonar', 'With satellite images alone'], a: 0 },
      { q: 'Which 1976 urban plan zoned the 14-hectare sector for green areas and public amenities?', opts: ['The 1976 Metropolitan General Plan (PGM)', 'The 1934 Macià Plan', 'The 1929 Exposition Plan', 'The 2000 22@ Reform'], a: 0 },
      { q: 'What scale does the modular tabletop model (20 Bambu Lab P1S plates) use to print 200 × 140 m as 100 × 70 cm?', opts: ['1:200 scale', '1:10 scale', '1:5000 scale', '1:45 scale'], a: 0 },
      { q: 'What role did the architects\' cooperative LaCol play in Can Batlló\'s recent history?', opts: ['Coordinated the Inventari de Can Batlló (2013), Bloc 11\'s rehabilitation and the La Borda cooperative', 'Built the ImmoGaudir skyscrapers', 'Designed the factory in 1878', 'Founded UNITESA in 1943'], a: 0 },
    ],
    postvisita: [
      { q: 'When walking through the main Carrer de la Constitució gate in VR, which internal lane do you enter first?', opts: ['Africa Street', 'Europe Street', 'Asia Street', 'Passeig de Gràcia'], a: 0 },
      { q: 'Which architectural feature crowns the roof of the Grand Central Hall (Bloc 8) for daylight?', opts: ['A continuous glazed roof lantern / clerestory along the ridge', 'A concrete dome', 'A flat green roof', 'Three medieval towers'], a: 0 },
      { q: 'What happens in the 3D / VR viewer when you press [T] ("Roofs")?', opts: ['The removable roofs lift off revealing looms, cast-iron columns and boilers', 'Rain starts falling', 'The language switches to French', 'The chimney disappears'], a: 0 },
      { q: 'Alongside which internal lane do the Boiler House and 35-metre Chimney stand?', opts: ['America Street', 'Oceania Street', 'Carrer de la Constitució', 'Virgen del Rosario Street'], a: 0 },
      { q: 'Which textile machinery is animated inside the Grand Central Hall during the VR tour?', opts: ['Rows of mechanical power looms with moving shuttles and oscillating reeds', 'Glass-melting furnaces', 'Olive oil presses', 'Windmills'], a: 0 },
      { q: 'What defines the silhouette of the Gran Via Hall (#55 · Printing & Finishing)?', opts: ['Its twin pitched roofs with double gables and circular oculi', 'A 20-storey glass tower', 'A single semicircular vault', 'A spiral roof'], a: 0 },
    ],
  },
};

function getCurrentLang() {
  return (window.CANBATLLO_I18N && window.CANBATLLO_I18N.getLang()) || 'es';
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeVerificationCode(name, score, total) {
  const raw = `${name.trim().toUpperCase()}|CANBATLLO|${score}/${total}|${new Date().toISOString().slice(0, 10)}`;
  let hash = 2166136261;
  for (let i = 0; i < raw.length; i++) {
    hash ^= raw.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return 'CB-' + (hash >>> 0).toString(16).toUpperCase().padStart(8, '0');
}

function openPrintableCertificate({ lang, studentName, groupName, testLabel, score, total, code }) {
  const ui = QUIZ_UI[lang] || QUIZ_UI.es;
  const pct = Math.round((score / total) * 100);
  const dateStr = new Date().toLocaleDateString(ui.locale, { year: 'numeric', month: 'long', day: 'numeric' });
  const win = window.open('', '_blank', 'width=860,height=660');
  if (!win) {
    alert(ui.popupAlert);
    return;
  }
  win.document.write(`<!DOCTYPE html><html lang="${lang}"><head><meta charset="UTF-8"><title>${ui.certH1} · Can Batlló · ${studentName}</title>
  <style>
    body{font-family:Georgia,serif;background:#faf7f2;color:#171c24;padding:36px;margin:0}
    .cert{border:8px double #a64b38;background:#fff;padding:42px;max-width:760px;margin:0 auto;text-align:center}
    .tag{font-family:sans-serif;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#a64b38;font-weight:700}
    h1{font-size:32px;margin:12px 0 6px}
    .name{font-size:28px;color:#7d3223;border-bottom:2px solid #e2d8c8;display:inline-block;padding:6px 26px;margin:14px 0}
    .meta{font-family:sans-serif;font-size:14px;color:#4b5563;margin:10px 0 22px}
    .score{font-family:sans-serif;display:inline-block;background:#faf7f2;border:2px solid #a64b38;border-radius:12px;padding:12px 26px;font-size:20px;font-weight:700;color:#171c24}
    .foot{font-family:monospace;font-size:12px;color:#64748b;margin-top:28px;display:flex;justify-content:space-between;border-top:1px solid #e2d8c8;padding-top:14px}
    .no-print{margin-top:22px;font-family:sans-serif}
    @media print{.no-print{display:none}}
  </style></head><body>
  <div class="cert">
    <div class="tag">${ui.certTag}</div>
    <h1>${ui.certH1}</h1>
    <p>${ui.certIntro}</p>
    <div class="name">${studentName || ui.visitorFallback}</div>
    <div class="meta">${groupName ? `${ui.certGroup} <strong>${groupName}</strong> · ` : ''}${ui.certTest} <strong>${testLabel}</strong></div>
    <div class="score">${ui.certScore(score, total, pct)}</div>
    <p style="margin-top:22px;font-size:14px;color:#4b5563">${ui.certBody}</p>
    <div class="foot"><span>${ui.certDate} ${dateStr}</span><span>${ui.certCode} ${code}</span></div>
    <div class="no-print"><button onclick="window.print()" style="background:#a64b38;color:#fff;border:none;padding:10px 20px;border-radius:8px;font-weight:700;cursor:pointer">${ui.certPrint}</button></div>
  </div></body></html>`);
  win.document.close();
}

function mountQuiz(stageEl, bankKey) {
  const lang = getCurrentLang();
  const ui = QUIZ_UI[lang] || QUIZ_UI.es;
  const banks = QUIZ_BANKS_I18N[lang] || QUIZ_BANKS_I18N.es;
  const bank = banks[bankKey] || banks.eso12;
  const testLabel = ui.levelLabels[bankKey] || bankKey;

  let questions = [];
  let idx = 0;
  let answers = [];
  let studentName = '';
  let groupName = '';

  function renderStart() {
    stageEl.innerHTML = `
      <div style="display:grid;gap:0.85rem;max-width:520px">
        <label style="font-size:0.86rem;font-weight:600">${ui.nameLbl}
          <input id="q-name" class="quiz-input" type="text" placeholder="${ui.namePh}" value="${studentName}" style="margin-top:0.35rem" />
        </label>
        <label style="font-size:0.86rem;font-weight:600">${ui.groupLbl}
          <input id="q-group" class="quiz-input" type="text" placeholder="${ui.groupPh}" value="${groupName}" style="margin-top:0.35rem" />
        </label>
        <div><button id="q-start-btn" class="btn btn-primary" type="button">${ui.startBtn(bank.length)}</button></div>
      </div>
    `;
    stageEl.querySelector('#q-start-btn').addEventListener('click', () => {
      studentName = stageEl.querySelector('#q-name').value.trim();
      groupName = stageEl.querySelector('#q-group').value.trim();
      questions = shuffle(bank).map((item) => {
        const indexed = item.opts.map((text, i) => ({ text, correct: i === item.a }));
        return { q: item.q, opts: shuffle(indexed) };
      });
      idx = 0;
      answers = new Array(questions.length).fill(-1);
      renderQuestion();
    });
  }

  function renderQuestion() {
    const cur = questions[idx];
    stageEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.8rem">
        <span class="quiz-progress-pill">${ui.progress(idx + 1, questions.length)}</span>
        <span style="font-size:0.8rem;color:var(--ink-muted)">${testLabel}</span>
      </div>
      <h4 style="font-family:var(--font-serif);font-size:1.25rem;margin:0 0 1rem">${cur.q}</h4>
      <div>
        ${cur.opts.map((o, i) => `<button type="button" class="quiz-opt ${answers[idx] === i ? 'selected' : ''}" data-opt="${i}">${String.fromCharCode(65 + i)}) ${o.text}</button>`).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:1.1rem;gap:0.6rem">
        <button id="q-prev" class="btn" style="background:var(--bg-stone);color:var(--ink-dark)" type="button" ${idx === 0 ? 'disabled' : ''}>${ui.prevBtn}</button>
        <button id="q-next" class="btn btn-primary" type="button">${idx === questions.length - 1 ? ui.finishBtn : ui.nextBtn}</button>
      </div>
    `;
    stageEl.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        answers[idx] = Number(btn.dataset.opt);
        renderQuestion();
      });
    });
    stageEl.querySelector('#q-prev').addEventListener('click', () => { if (idx > 0) { idx--; renderQuestion(); } });
    stageEl.querySelector('#q-next').addEventListener('click', () => {
      if (answers[idx] === -1) { alert(ui.pickAlert); return; }
      if (idx < questions.length - 1) { idx++; renderQuestion(); } else { renderResults(); }
    });
  }

  function renderResults() {
    let score = 0;
    const reviewHtml = questions.map((item, i) => {
      const chosen = item.opts[answers[i]];
      const correct = item.opts.find((o) => o.correct);
      const ok = chosen && chosen.correct;
      if (ok) score++;
      return `<div style="padding:0.75rem;border-radius:10px;border:1px solid ${ok ? '#bbf7d0' : '#fecaca'};background:${ok ? '#f0fdf4' : '#fef2f2'};margin-bottom:0.55rem;font-size:0.86rem">
        <strong>${i + 1}. ${item.q}</strong><br />
        ${ok ? `${ui.okLbl} ${chosen.text}` : `${ui.wrongLbl} ${chosen ? chosen.text : '—'} · <strong>${ui.correctLbl}</strong> ${correct.text}`}
      </div>`;
    }).join('');

    const pct = Math.round((score / questions.length) * 100);
    const code = makeVerificationCode(studentName || ui.visitorFallback, score, questions.length);
    stageEl.innerHTML = `
      <div style="background:var(--bg-paper);border:2px solid var(--brick);border-radius:14px;padding:1.25rem;margin-bottom:1.2rem">
        <h3 style="margin:0 0 0.4rem;font-family:var(--font-serif)">${ui.resultTitle(score, questions.length, pct)}</h3>
        <p style="margin:0 0 0.9rem;font-size:0.88rem;color:var(--ink-muted)">${ui.codeLbl} <strong style="font-family:var(--font-mono)">${code}</strong></p>
        <div style="display:flex;flex-wrap:wrap;gap:0.65rem">
          <button id="q-cert" class="btn btn-primary" type="button">${ui.certBtn}</button>
          <button id="q-retry" class="btn" style="background:#fff;border-color:var(--border-light);color:var(--ink-dark)" type="button">${ui.retryBtn}</button>
        </div>
      </div>
      ${reviewHtml}
    `;
    stageEl.querySelector('#q-cert').addEventListener('click', () => {
      openPrintableCertificate({ lang, studentName, groupName, testLabel, score, total: questions.length, code });
    });
    stageEl.querySelector('#q-retry').addEventListener('click', renderStart);
  }

  renderStart();
}

document.addEventListener('DOMContentLoaded', () => {
  const rqStage = document.getElementById('rq-stage');
  const pvStage = document.getElementById('pv-stage');
  if (!rqStage || !pvStage) return;

  let activeLevel = 'eso12';

  function remountAll() {
    mountQuiz(rqStage, activeLevel);
    mountQuiz(pvStage, 'postvisita');
  }

  document.querySelectorAll('[data-quiz-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-quiz-level]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeLevel = btn.dataset.quizLevel;
      mountQuiz(rqStage, activeLevel);
    });
  });

  document.querySelectorAll('[data-eval-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-eval-tab]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.dataset.evalTab;
      document.getElementById('eval-panel-lectura').style.display = tab === 'lectura' ? 'block' : 'none';
      document.getElementById('eval-panel-postvisita').style.display = tab === 'postvisita' ? 'block' : 'none';
    });
  });

  window.addEventListener('canbatllo:langchange', remountAll);
  remountAll();
});
