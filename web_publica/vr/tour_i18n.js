/**
 * Internacionalización completa de las dos Visitas Guiadas VR de Can Batlló:
 *   - Català (ca)
 *   - Castellano (es)
 *   - Euskara (eu)
 *   - Galego (gl)
 *   - English (en)
 *
 * Identificación estrictamente tipográfica por nombre de lengua y código ISO (sin banderas).
 */

export const LANGUAGES = [
  { code: 'ca', shortLabel: 'CA', label: 'Català', speechLang: 'ca-ES', prefixes: ['ca-es', 'ca'] },
  { code: 'es', shortLabel: 'ES', label: 'Castellano', speechLang: 'es-ES', prefixes: ['es-es', 'es'] },
  { code: 'eu', shortLabel: 'EU', label: 'Euskara', speechLang: 'eu-ES', prefixes: ['eu-es', 'eu'] },
  { code: 'gl', shortLabel: 'GL', label: 'Galego', speechLang: 'gl-ES', prefixes: ['gl-es', 'gl'] },
  { code: 'en', shortLabel: 'EN', label: 'English', speechLang: 'en-GB', prefixes: ['en-gb', 'en-us', 'en'] },
];

export const LANG_MAP = Object.fromEntries(LANGUAGES.map((l) => [l.code, l]));

export const UI_STRINGS = {
  ca: {
    pageTitle: 'Visita Guiada VR · Can Batlló (1880–1912 i Actualitat)',
    topbarTitle: 'Can Batlló (1880–1912 i Avui) · Visita Guiada 3D i Meta Quest VR',
    topbarSub: 'La Bordeta (Sants-Montjuïc, Barcelona) · Reconstrucció 1:1 del plànol històric de 1912',
    backToWeb: '← Tornar a la Web',
    chooserTag: 'Dues Visites Guiades · Can Batlló (1912 i Actualitat)',
    chooserTitle: 'Tria la teva Visita Guiada per Can Batlló',
    chooserStepLang: '1. Tria l\'idioma de la visita i la veu:',
    chooserStepTour: '2. Selecciona quin recorregut vols fer sobre el recinte 1:1:',
    chooserStepGuide: '3. Tria el guia per començar el recorregut amb veu:',
    tour1912Pill: '12 Parades · 1912',
    tour1912Label: 'Fàbrica Tèxtil de 1912',
    tour1912Desc: 'Immersió històrica a Sobrinos de Juan Batlló: carrers dels 5 continents, 700 telers, calderes, voltes catalanes i oficis.',
    tourActualPill: '10 Parades · Avui i 11J',
    tourActualLabel: 'Can Batlló Avui i l\'11J de 2011',
    tourActualDesc: 'Recuperació veïnal de l\'11 de juny de 2011 i usos actuals: Àrea de Joc, Bloc 11 (Bar i Biblioteca), Fundació Salvador Seguí, BLOC4BCN, EMAV, futur Arxiu i Parc.',
    joanName: 'Mestre Joan',
    joanRole1912: 'Encarregat de Telers · La Bordeta',
    joanDesc1912: 'Veterà obrer tèxtil que coneix cada nau, caldera i carrer de la fàbrica de 1912.',
    joanRoleActual: 'Veí de La Bordeta · Memòria de l\'11J',
    joanDescActual: 'T\'explica com el barri va recuperar la fàbrica l\'11 de juny de 2011 i la vida actual de cada bloc.',
    laiaName: 'Laia',
    laiaRole1912: 'Arquitecta i Historiadora Industrial',
    laiaDesc1912: 'Especialista en el plànol de 1912, l\'arquitectura industrial de Molinero i els oficis tèxtils.',
    laiaRoleActual: 'Arquitecta · Transformació de Can Batlló',
    laiaDescActual: 'Explica la reconversió de cada nau: Bloc 11, Fundació Salvador Seguí, BLOC4BCN, EMAV, Arxiu i Parc.',
    freeExplore: 'Explorar lliurement el recinte sense iniciar la visita encara →',
    hudMode: '🎮 3a Persona · WASD moure · [V] 1a Pers. · [E] Portó · [T] Teulades · [G] Següent',
    hudScale: '🧵 Fàbrica Tèxtil Viva · Escala Real 1:1 (200 × 140 m)',
    btnHide: '✕ Amagar',
    btnShowGuide: '🎙️ Mostrar Guia [H]',
    btnPrev: '⏮ Anterior',
    btnRepeat: '🔁 Repetir Veu',
    btnNext: '⏭ Següent Parada [G]',
    vrHeading: '🥽 Realitat Virtual (Meta Quest)',
    vrHint: 'A Meta Quest obre aquesta pàgina en HTTPS i prem <strong>ENTER VR</strong>. Fes servir el joystick esquerre per caminar i el gallet per avançar de parada.',
    sidebarTour1912: '🎙️ Visita Guiada · Fàbrica 1912 (12 Parades)',
    sidebarTourActual: '✊ Visita Guiada · Avui i 11J (10 Parades)',
    tab1912: '🏭 1912 (12)',
    tabActual: '✊ Avui · 11J (10)',
    btnChangeTour: '▶ Triar Visita / Guia / Idioma',
    voiceOn: '🔊 Veu: SÍ',
    voiceOff: '🔇 Veu: NO',
    autoOn: '⏩ Auto: SÍ',
    autoOff: '⏩ Auto: NO',
    camHeading: '🎥 Càmera i Modes d\'Exploració',
    mode3p: '🚶 3a Pers.',
    mode1p: '👁️ 1a Pers.',
    modeOrbit: '🛰️ Òrbita',
    btnGate: '🚪 Portó [E]',
    btnRoofs: '🏗️ Teulades [T]',
    btnNight: '🌙 Nit [N]',
    btnLabels1912: '🏛️ Usos 1912 [B]',
    btnLabelsActual: '📍 Orientació Actual (Blocs Avui) [C]',
    btnReset: '↺ Tornar a l\'Inici',
    keysHeading: '⌨️ Dreceres de Teclat',
    keysHtml:
      '<kbd>W</kbd>/<kbd>S</kbd> o <kbd>↑</kbd><kbd>↓</kbd>: Caminar de cara (<kbd>Shift</kbd> córrer)<br />' +
      '<kbd>A</kbd>/<kbd>D</kbd> o <kbd>←</kbd><kbd>→</kbd>: Girar personatge · <strong>Ratolí:</strong> Mirar<br />' +
      '<kbd>V</kbd> Canviar 1a / 3a Persona · <kbd>O</kbd> Vista aèria<br />' +
      '<kbd>E</kbd> Obrir/tancar portó · <kbd>T</kbd> Aixecar teulades<br />' +
      '<kbd>B</kbd> Panells 1912 · <kbd>C</kbd> Panells Avui (Blocs)<br />' +
      '<kbd>N</kbd> Torn de nit · <kbd>G</kbd> Següent parada · <kbd>H</kbd> Panell',
    doorClose: '🚪 Prem [E] per tancar el Portó de Can Batlló',
    doorLocked: '🔒 Portó tancat · Prem [E] o fes clic aquí per obrir-lo',
    doorOpen: '🚪 Prem [E] per obrir el Portó de C/ Constitució',
    walkingPrefix: '🚶 Caminant cap a:',
    walkingSpeech: (title) => `Caminant cap a «${title}» pels carrers i portes reals de la fàbrica... Prem [G] per arribar ara mateix o WASD per caminar lliurement.`,
  },
  es: {
    pageTitle: 'Visita Guiada VR · Can Batlló (1880–1912 y Actualidad)',
    topbarTitle: 'Can Batlló (1880–1912 y Hoy) · Visita Guiada 3D & Meta Quest VR',
    topbarSub: 'La Bordeta (Sants-Montjuïc, Barcelona) · Reconstrucción 1:1 del plano histórico de 1912',
    backToWeb: '← Volver a la Web',
    chooserTag: 'Dos Visitas Guiadas · Can Batlló (1912 y Actualidad)',
    chooserTitle: 'Elige tu Visita Guiada por Can Batlló',
    chooserStepLang: '1. Elige el idioma de la visita y la voz:',
    chooserStepTour: '2. Selecciona qué recorrido quieres hacer sobre el recinto 1:1:',
    chooserStepGuide: '3. Elige el guía para comenzar el recorrido con voz:',
    tour1912Pill: '12 Paradas · 1912',
    tour1912Label: 'Fábrica Textil de 1912',
    tour1912Desc: 'Inmersión histórica en Sobrinos de Juan Batlló: calles de los 5 continentes, 700 telares, calderas, voltes catalanes y oficios.',
    tourActualPill: '10 Paradas · Hoy y 11J',
    tourActualLabel: 'Can Batlló Hoy y el 11J de 2011',
    tourActualDesc: 'Recuperación vecinal del 11 de junio de 2011 y usos actuales: Zona de Juego, Bloc 11 (Bar y Biblioteca), Fundació Salvador Seguí, BLOC4BCN, EMAV, futuro Arxiu y Parc.',
    joanName: 'Maestro Joan',
    joanRole1912: 'Encargado de Telares · La Bordeta',
    joanDesc1912: 'Veterano obrero textil que conoce cada nave, caldera y calle de la fábrica de 1912.',
    joanRoleActual: 'Vecino de La Bordeta · Memoria del 11J',
    joanDescActual: 'Te cuenta cómo el barrio recuperó la fábrica el 11 de junio de 2011 y la vida actual de cada bloc.',
    laiaName: 'Laia',
    laiaRole1912: 'Arquitecta e Historiadora Industrial',
    laiaDesc1912: 'Especialista en el plano de 1912, la arquitectura industrial de Molinero y los oficios textiles.',
    laiaRoleActual: 'Arquitecta · Transformación de Can Batlló',
    laiaDescActual: 'Explica la reconversión de cada nave: Bloc 11, Fundació Salvador Seguí, BLOC4BCN, EMAV, Arxiu y Parc.',
    freeExplore: 'Explorar libremente el recinto sin iniciar la visita todavía →',
    hudMode: '🎮 3ª Persona · WASD mover · [V] 1ª Pers. · [E] Portón · [T] Tejados · [G] Siguiente',
    hudScale: '🧵 Fábrica Textil Viva · Escala Real 1:1 (200 × 140 m)',
    btnHide: '✕ Ocultar',
    btnShowGuide: '🎙️ Mostrar Guía [H]',
    btnPrev: '⏮ Anterior',
    btnRepeat: '🔁 Repetir Voz',
    btnNext: '⏭ Siguiente Parada [G]',
    vrHeading: '🥽 Realidad Virtual (Meta Quest)',
    vrHint: 'En Meta Quest abre esta página en HTTPS y pulsa <strong>ENTER VR</strong>. Usa el joystick izquierdo para caminar y el gatillo para avanzar de parada.',
    sidebarTour1912: '🎙️ Visita Guiada · Fábrica 1912 (12 Paradas)',
    sidebarTourActual: '✊ Visita Guiada · Hoy y 11J (10 Paradas)',
    tab1912: '🏭 1912 (12)',
    tabActual: '✊ Hoy · 11J (10)',
    btnChangeTour: '▶ Elegir Visita / Guía / Idioma',
    voiceOn: '🔊 Voz: SÍ',
    voiceOff: '🔇 Voz: NO',
    autoOn: '⏩ Auto: SÍ',
    autoOff: '⏩ Auto: NO',
    camHeading: '🎥 Cámara y Modos de Exploración',
    mode3p: '🚶 3ª Pers.',
    mode1p: '👁️ 1ª Pers.',
    modeOrbit: '🛰️ Órbita',
    btnGate: '🚪 Portón [E]',
    btnRoofs: '🏗️ Tejados [T]',
    btnNight: '🌙 Noche [N]',
    btnLabels1912: '🏛️ Usos 1912 [B]',
    btnLabelsActual: '📍 Orientación Actual (Blocs Hoy) [C]',
    btnReset: '↺ Volver al Inicio',
    keysHeading: '⌨️ Atajos de Teclado',
    keysHtml:
      '<kbd>W</kbd>/<kbd>S</kbd> o <kbd>↑</kbd><kbd>↓</kbd>: Caminar de frente (<kbd>Shift</kbd> correr)<br />' +
      '<kbd>A</kbd>/<kbd>D</kbd> o <kbd>←</kbd><kbd>→</kbd>: Girar personaje · <strong>Ratón:</strong> Mirar<br />' +
      '<kbd>V</kbd> Cambiar 1ª / 3ª Persona · <kbd>O</kbd> Vista aérea<br />' +
      '<kbd>E</kbd> Abrir/cerrar portón · <kbd>T</kbd> Levantar tejados<br />' +
      '<kbd>B</kbd> Paneles 1912 · <kbd>C</kbd> Paneles Hoy (Blocs)<br />' +
      '<kbd>N</kbd> Turno de noche · <kbd>G</kbd> Siguiente parada · <kbd>H</kbd> Panel',
    doorClose: '🚪 Pulsa [E] para cerrar el Portón de Can Batlló',
    doorLocked: '🔒 Portón cerrado · Pulsa [E] o haz clic aquí para abrirlo',
    doorOpen: '🚪 Pulsa [E] para abrir el Portón de C/ Constitució',
    walkingPrefix: '🚶 Caminando hacia:',
    walkingSpeech: (title) => `Caminando hacia «${title}» por las calles y puertas reales de la fábrica... Pulsa [G] para llegar al instante o WASD para caminar tú.`,
  },
  eu: {
    pageTitle: 'VR Bisita Gidatua · Can Batlló (1880–1912 eta Gaur Egun)',
    topbarTitle: 'Can Batlló (1880–1912 eta Gaur) · 3D eta Meta Quest VR Bisita',
    topbarSub: 'La Bordeta (Sants-Montjuïc, Bartzelona) · 1912ko plano historikoaren 1:1 berreraikuntza',
    backToWeb: '← Webgunera itzuli',
    chooserTag: 'Bi Bisita Gidatu · Can Batlló (1912 eta Gaur Egun)',
    chooserTitle: 'Aukeratu zure Bisita Gidatua Can Batllón',
    chooserStepLang: '1. Aukeratu bisitaren eta ahotsaren hizkuntza:',
    chooserStepTour: '2. Hautatu 1:1 esparruan zein ibilbide egin nahi duzun:',
    chooserStepGuide: '3. Aukeratu gidaria ahots bidezko ibilbidea hasteko:',
    tour1912Pill: '12 Geldialdi · 1912',
    tour1912Label: '1912ko Ehungintza-Fabrika',
    tour1912Desc: 'Murgiltze historikoa Sobrinos de Juan Batlló fabrikan: 5 kontinenteetako kaleak, 700 ehungailu, galdarak, kataluniar gangak eta lanbideak.',
    tourActualPill: '10 Geldialdi · Gaur eta 11J',
    tourActualLabel: 'Can Batlló Gaur eta 2011ko Ekainaren 11',
    tourActualDesc: '2011ko ekainaren 11ko auzo-berreskurapena eta egungo erabilerak: Jolas-gunea, Bloc 11 (Taberna eta Liburutegia), Fundació Salvador Seguí, BLOC4BCN, EMAV, etorkizuneko Artxiboa eta Parkea.',
    joanName: 'Joan Maisua',
    joanRole1912: 'Ehungailuen Arduraduna · La Bordeta',
    joanDesc1912: '1912ko fabrikako nabe, galdara eta kale bakoitza ezagutzen duen ehungintza-langile beteranoa.',
    joanRoleActual: 'La Bordetako Auzokidea · 11Jren Memoria',
    joanDescActual: '2011ko ekainaren 11n auzoak fabrika nola berreskuratu zuen eta bloke bakoitzaren egungo bizitza kontatzen dizu.',
    laiaName: 'Laia',
    laiaRole1912: 'Arkitektoa eta Industria-Historialaria',
    laiaDesc1912: '1912ko planoan, Molineroren industria-arkitekturan eta ehungintza-lanbideetan aditua.',
    laiaRoleActual: 'Arkitektoa · Can Batllóren Eraldaketa',
    laiaDescActual: 'Nabe bakoitzaren eraldaketa azaltzen du: Bloc 11, Fundació Salvador Seguí, BLOC4BCN, EMAV, Artxiboa eta Parkea.',
    freeExplore: 'Esparrua libreki esploratu bisita oraindik hasi gabe →',
    hudMode: '🎮 3. Pertsona · WASD mugitu · [V] 1. Perts. · [E] Atetzarra · [T] Teilatuak · [G] Hurrengoa',
    hudScale: '🧵 Ehungintza-Fabrika Bizia · 1:1 Eskala Erreala (200 × 140 m)',
    btnHide: '✕ Ezkutatu',
    btnShowGuide: '🎙️ Erakutsi Gidaria [H]',
    btnPrev: '⏮ Aurrekoa',
    btnRepeat: '🔁 Ahotsa Errepikatu',
    btnNext: '⏭ Hurrengo Geldialdia [G]',
    vrHeading: '🥽 Errealitate Birtuala (Meta Quest)',
    vrHint: 'Meta Quest-en ireki orri hau HTTPS bidez eta sakatu <strong>ENTER VR</strong>. Erabili ezkerreko joystick-a ibiltzeko eta gatilloa geldialdiz aldatzeko.',
    sidebarTour1912: '🎙️ Bisita Gidatua · 1912ko Fabrika (12 Geldialdi)',
    sidebarTourActual: '✊ Bisita Gidatua · Gaur eta 11J (10 Geldialdi)',
    tab1912: '🏭 1912 (12)',
    tabActual: '✊ Gaur · 11J (10)',
    btnChangeTour: '▶ Aukeratu Bisita / Gidaria / Hizkuntza',
    voiceOn: '🔊 Ahotsa: BAI',
    voiceOff: '🔇 Ahotsa: EZ',
    autoOn: '⏩ Auto: BAI',
    autoOff: '⏩ Auto: EZ',
    camHeading: '🎥 Kamera eta Esplorazio Moduak',
    mode3p: '🚶 3. Perts.',
    mode1p: '👁️ 1. Perts.',
    modeOrbit: '🛰️ Orbita',
    btnGate: '🚪 Atetzarra [E]',
    btnRoofs: '🏗️ Teilatuak [T]',
    btnNight: '🌙 Gaua [N]',
    btnLabels1912: '🏛️ 1912ko Erabilerak [B]',
    btnLabelsActual: '📍 Egungo Orientazioa (Blokeak) [C]',
    btnReset: '↺ Hasierara Itzuli',
    keysHeading: '⌨️ Teklatuko Lasterbideak',
    keysHtml:
      '<kbd>W</kbd>/<kbd>S</kbd> edo <kbd>↑</kbd><kbd>↓</kbd>: Aurrera/atzera ibili (<kbd>Shift</kbd> korrika)<br />' +
      '<kbd>A</kbd>/<kbd>D</kbd> edo <kbd>←</kbd><kbd>→</kbd>: Pertsonaia biratu · <strong>Sagua:</strong> Begiratu<br />' +
      '<kbd>V</kbd> 1. / 3. Pertsona · <kbd>O</kbd> Aireko ikuspegia<br />' +
      '<kbd>E</kbd> Atetzarra ireki/itxi · <kbd>T</kbd> Teilatuak altxatu<br />' +
      '<kbd>B</kbd> 1912ko Panelak · <kbd>C</kbd> Egungo Panelak<br />' +
      '<kbd>N</kbd> Gaueko txanda · <kbd>G</kbd> Hurrengo geldialdia · <kbd>H</kbd> Panela',
    doorClose: '🚪 Sakatu [E] Can Batllóko atetzarra ixteko',
    doorLocked: '🔒 Atetzarra itxita · Sakatu [E] edo egin klik hemen irekitzeko',
    doorOpen: '🚪 Sakatu [E] Constitució kaleko atetzarra irekitzeko',
    walkingPrefix: '🚶 Oinez hona:',
    walkingSpeech: (title) => `Oinez goaz «${title}» geldialdira fabrikako kale eta ate errealetatik... Sakatu [G] berehala iristeko edo WASD zeuk ibiltzeko.`,
  },
  gl: {
    pageTitle: 'Visita Guiada VR · Can Batlló (1880–1912 e Actualidade)',
    topbarTitle: 'Can Batlló (1880–1912 e Hoxe) · Visita Guiada 3D e Meta Quest VR',
    topbarSub: 'La Bordeta (Sants-Montjuïc, Barcelona) · Reconstrución 1:1 do plano histórico de 1912',
    backToWeb: '← Volver á Web',
    chooserTag: 'Dúas Visitas Guiadas · Can Batlló (1912 e Actualidade)',
    chooserTitle: 'Escolle a túa Visita Guiada por Can Batlló',
    chooserStepLang: '1. Escolle o idioma da visita e da voz:',
    chooserStepTour: '2. Selecciona que percorrido queres facer polo recinto 1:1:',
    chooserStepGuide: '3. Escolle o guía para comezar o percorrido con voz:',
    tour1912Pill: '12 Paradas · 1912',
    tour1912Label: 'Fábrica Téxtil de 1912',
    tour1912Desc: 'Inmersión histórica en Sobrinos de Juan Batlló: rúas dos 5 continentes, 700 teares, caldeiras, bóvedas catalás e oficios.',
    tourActualPill: '10 Paradas · Hoxe e 11X',
    tourActualLabel: 'Can Batlló Hoxe e o 11X de 2011',
    tourActualDesc: 'Recuperación veciñal do 11 de xuño de 2011 e usos actuais: Área de Xogo, Bloc 11 (Bar e Biblioteca), Fundació Salvador Seguí, BLOC4BCN, EMAV, futuro Arquivo e Parque.',
    joanName: 'Mestre Joan',
    joanRole1912: 'Encargado de Teares · La Bordeta',
    joanDesc1912: 'Veterano obreiro téxtil que coñece cada nave, caldeira e rúa da fábrica de 1912.',
    joanRoleActual: 'Veciño de La Bordeta · Memoria do 11X',
    joanDescActual: 'Cóntache como o barrio recuperou a fábrica o 11 de xuño de 2011 e a vida actual de cada bloque.',
    laiaName: 'Laia',
    laiaRole1912: 'Arquitecta e Historiadora Industrial',
    laiaDesc1912: 'Especialista no plano de 1912, na arquitectura industrial de Molinero e nos oficios téxtiles.',
    laiaRoleActual: 'Arquitecta · Transformación de Can Batlló',
    laiaDescActual: 'Explica a reconversión de cada nave: Bloc 11, Fundació Salvador Seguí, BLOC4BCN, EMAV, Arquivo e Parque.',
    freeExplore: 'Explorar libremente o recinto sen iniciar a visita aínda →',
    hudMode: '🎮 3ª Persoa · WASD mover · [V] 1ª Pers. · [E] Portón · [T] Tellados · [G] Seguinte',
    hudScale: '🧵 Fábrica Téxtil Viva · Escala Real 1:1 (200 × 140 m)',
    btnHide: '✕ Ocultar',
    btnShowGuide: '🎙️ Mostrar Guía [H]',
    btnPrev: '⏮ Anterior',
    btnRepeat: '🔁 Repetir Voz',
    btnNext: '⏭ Seguinte Parada [G]',
    vrHeading: '🥽 Realidade Virtual (Meta Quest)',
    vrHint: 'En Meta Quest abre esta páxina en HTTPS e preme <strong>ENTER VR</strong>. Usa o joystick esquerdo para camiñar e o gatillo para avanzar de parada.',
    sidebarTour1912: '🎙️ Visita Guiada · Fábrica 1912 (12 Paradas)',
    sidebarTourActual: '✊ Visita Guiada · Hoxe e 11X (10 Paradas)',
    tab1912: '🏭 1912 (12)',
    tabActual: '✊ Hoxe · 11X (10)',
    btnChangeTour: '▶ Escoller Visita / Guía / Idioma',
    voiceOn: '🔊 Voz: SI',
    voiceOff: '🔇 Voz: NON',
    autoOn: '⏩ Auto: SI',
    autoOff: '⏩ Auto: NON',
    camHeading: '🎥 Cámara e Modos de Exploración',
    mode3p: '🚶 3ª Pers.',
    mode1p: '👁️ 1ª Pers.',
    modeOrbit: '🛰️ Órbita',
    btnGate: '🚪 Portón [E]',
    btnRoofs: '🏗️ Tellados [T]',
    btnNight: '🌙 Noite [N]',
    btnLabels1912: '🏛️ Usos 1912 [B]',
    btnLabelsActual: '📍 Orientación Actual (Blocs Hoxe) [C]',
    btnReset: '↺ Volver ao Inicio',
    keysHeading: '⌨️ Atallos de Teclado',
    keysHtml:
      '<kbd>W</kbd>/<kbd>S</kbd> ou <kbd>↑</kbd><kbd>↓</kbd>: Camiñar de fronte (<kbd>Shift</kbd> correr)<br />' +
      '<kbd>A</kbd>/<kbd>D</kbd> ou <kbd>←</kbd><kbd>→</kbd>: Xirar personaxe · <strong>Rato:</strong> Mirar<br />' +
      '<kbd>V</kbd> Cambiar 1ª / 3ª Persoa · <kbd>O</kbd> Vista aérea<br />' +
      '<kbd>E</kbd> Abrir/pechar portón · <kbd>T</kbd> Levantar tellados<br />' +
      '<kbd>B</kbd> Paneis 1912 · <kbd>C</kbd> Paneis Hoxe (Blocs)<br />' +
      '<kbd>N</kbd> Quenda de noite · <kbd>G</kbd> Seguinte parada · <kbd>H</kbd> Panel',
    doorClose: '🚪 Preme [E] para pechar o Portón de Can Batlló',
    doorLocked: '🔒 Portón pechado · Preme [E] ou fai clic aquí para abrilo',
    doorOpen: '🚪 Preme [E] para abrir o Portón da Rúa Constitució',
    walkingPrefix: '🚶 Camiñando cara a:',
    walkingSpeech: (title) => `Camiñando cara a «${title}» polas rúas e portas reais da fábrica... Preme [G] para chegar ao instante ou WASD para camiñar ti.`,
  },
  en: {
    pageTitle: 'VR Guided Tour · Can Batlló (1880–1912 & Today)',
    topbarTitle: 'Can Batlló (1880–1912 & Today) · 3D & Meta Quest VR Guided Tour',
    topbarSub: 'La Bordeta (Sants-Montjuïc, Barcelona) · 1:1 reconstruction of the 1912 historical plan',
    backToWeb: '← Back to Website',
    chooserTag: 'Two Guided Tours · Can Batlló (1912 & Today)',
    chooserTitle: 'Choose Your Guided Tour of Can Batlló',
    chooserStepLang: '1. Choose tour and voice language:',
    chooserStepTour: '2. Select which route you want to explore across the 1:1 site:',
    chooserStepGuide: '3. Choose your guide to start the narrated tour:',
    tour1912Pill: '12 Stops · 1912',
    tour1912Label: '1912 Textile Factory',
    tour1912Desc: 'Pure historical immersion in Sobrinos de Juan Batlló: Streets of the 5 Continents, 700 power looms, boilers, Catalan vaults and trades.',
    tourActualPill: '10 Stops · Today & 11J',
    tourActualLabel: 'Can Batlló Today & 11 June 2011',
    tourActualDesc: 'The 11 June 2011 neighbourhood takeover and today\'s uses: Playground, Bloc 11 (Bar & Library), Fundació Salvador Seguí, BLOC4BCN, EMAV, future Archive and Park.',
    joanName: 'Master Joan',
    joanRole1912: 'Head Loom Overseer · La Bordeta',
    joanDesc1912: 'Veteran textile worker who knows every hall, boiler and lane of the 1912 factory.',
    joanRoleActual: 'La Bordeta Neighbour · Memory of 11J',
    joanDescActual: 'Shares how residents reclaimed the factory on 11 June 2011 and the everyday life of each block today.',
    laiaName: 'Laia',
    laiaRole1912: 'Architect & Industrial Historian',
    laiaDesc1912: 'Specialist in the 1912 plan, Molinero\'s industrial architecture and textile trades.',
    laiaRoleActual: 'Architect · Transformation of Can Batlló',
    laiaDescActual: 'Explains how each hall was transformed: Bloc 11, Fundació Salvador Seguí, BLOC4BCN, EMAV, Archive and Park.',
    freeExplore: 'Explore the site freely without starting a tour yet →',
    hudMode: '🎮 3rd Person · WASD move · [V] 1st Pers. · [E] Gate · [T] Roofs · [G] Next',
    hudScale: '🧵 Living Textile Mill · True 1:1 Scale (200 × 140 m)',
    btnHide: '✕ Hide',
    btnShowGuide: '🎙️ Show Guide [H]',
    btnPrev: '⏮ Previous',
    btnRepeat: '🔁 Replay Voice',
    btnNext: '⏭ Next Stop [G]',
    vrHeading: '🥽 Virtual Reality (Meta Quest)',
    vrHint: 'On Meta Quest open this page via HTTPS and press <strong>ENTER VR</strong>. Use the left thumbstick to walk and the trigger to advance stops.',
    sidebarTour1912: '🎙️ Guided Tour · 1912 Factory (12 Stops)',
    sidebarTourActual: '✊ Guided Tour · Today & 11J (10 Stops)',
    tab1912: '🏭 1912 (12)',
    tabActual: '✊ Today · 11J (10)',
    btnChangeTour: '▶ Choose Tour / Guide / Language',
    voiceOn: '🔊 Voice: ON',
    voiceOff: '🔇 Voice: OFF',
    autoOn: '⏩ Auto: ON',
    autoOff: '⏩ Auto: OFF',
    camHeading: '🎥 Camera & Exploration Modes',
    mode3p: '🚶 3rd Pers.',
    mode1p: '👁️ 1st Pers.',
    modeOrbit: '🛰️ Orbit',
    btnGate: '🚪 Gate [E]',
    btnRoofs: '🏗️ Roofs [T]',
    btnNight: '🌙 Night [N]',
    btnLabels1912: '🏛️ 1912 Uses [B]',
    btnLabelsActual: '📍 Today\'s Orientation (Blocs) [C]',
    btnReset: '↺ Back to Start',
    keysHeading: '⌨️ Keyboard Shortcuts',
    keysHtml:
      '<kbd>W</kbd>/<kbd>S</kbd> or <kbd>↑</kbd><kbd>↓</kbd>: Walk forward/back (<kbd>Shift</kbd> sprint)<br />' +
      '<kbd>A</kbd>/<kbd>D</kbd> or <kbd>←</kbd><kbd>→</kbd>: Turn character · <strong>Mouse:</strong> Look<br />' +
      '<kbd>V</kbd> Toggle 1st / 3rd Person · <kbd>O</kbd> Aerial view<br />' +
      '<kbd>E</kbd> Open/close gate · <kbd>T</kbd> Lift roofs<br />' +
      '<kbd>B</kbd> 1912 Panels · <kbd>C</kbd> Today\'s Panels<br />' +
      '<kbd>N</kbd> Night shift · <kbd>G</kbd> Next stop · <kbd>H</kbd> Panel',
    doorClose: '🚪 Press [E] to close the Can Batlló Gate',
    doorLocked: '🔒 Gate closed · Press [E] or click here to open it',
    doorOpen: '🚪 Press [E] to open the C/ Constitució Gate',
    walkingPrefix: '🚶 Walking to:',
    walkingSpeech: (title) => `Walking to "${title}" along the real factory streets and doorways... Press [G] to arrive immediately or WASD to walk freely.`,
  },
};

export const GUIDE_I18N = {
  ca: {
    joan: {
      name: 'Mestre Joan',
      panelTitle: 'Mestre Joan · Encarregat de Telers (1912)',
      panelTitleActual: 'Joan · Veí de La Bordeta i Memòria de l\'11J',
      welcomeIntro:
        'Benvinguts a Sobrinos de Juan Batlló! Soc en Joan, encarregat de telers d\'aquesta fàbrica de la Bordeta, i avui us acompanyaré per la nostra ciutat fabril en ple any 1912.',
      welcomeIntroActual:
        'Benvinguts al Can Batlló d\'avui! Soc en Joan, veí de tota la vida de la Bordeta. Recorrerem sobre aquestes mateixes naus de 1912 com el barri va recuperar la fàbrica l\'onze de juny de 2011 i quina vida té avui cada edifici.',
    },
    laia: {
      name: 'Laia',
      panelTitle: 'Laia · Arquitecta i Historiadora Industrial',
      panelTitleActual: 'Laia · Arquitecta · Transformació de Can Batlló',
      welcomeIntro:
        'Hola i benvinguts a la fàbrica de Sobrinos de Juan Batlló! Soc la Laia, historiadora de l\'arquitectura industrial. Recorrerem el complex tal com funcionava el 1912 segons el plànol original a escala 1:500.',
      welcomeIntroActual:
        'Hola i benvinguts a aquesta visita de contrast! Soc la Laia, arquitecta urbanista. Fent servir la maqueta de 1912 com a mapa, descobrirem la història de l\'onze de juny de 2011 i els usos actuals i futurs de cada bloc de Can Batlló.',
    },
  },
  eu: {
    joan: {
      name: 'Joan Maisua',
      panelTitle: 'Joan Maisua · Ehungailuen Arduraduna (1912)',
      panelTitleActual: 'Joan · La Bordetako Auzokidea eta 11Jren Memoria',
      welcomeIntro:
        'Ongi etorri Sobrinos de Juan Batlló fabrikara! Joan naiz, La Bordetako lantegi honetako ehungailuen arduraduna, eta gaur 1912ko gure hiri industrialean zehar lagunduko dizuet.',
      welcomeIntroActual:
        'Ongi etorri gaur egungo Can Batllóra! Joan naiz, La Bordetako betiko auzokidea. 1912ko nabe hauen gainean ikusiko dugu nola berreskuratu zuen auzoak fabrika 2011ko ekainaren hamaikan eta zein bizitza duen gaur eraikin bakoitzak.',
    },
    laia: {
      name: 'Laia',
      panelTitle: 'Laia · Arkitektoa eta Industria-Historialaria',
      panelTitleActual: 'Laia · Arkitektoa · Can Batllóren Eraldaketa',
      welcomeIntro:
        'Kaixo eta ongi etorri Sobrinos de Juan Batlló fabrikara! Laia naiz, industria-arkitekturaren historialaria. 1912ko 1:500 eskalako jatorrizko planoaren arabera, lantegia orduan bezalaxe zeharkatuko dugu.',
      welcomeIntroActual:
        'Kaixo eta ongi etorri kontrastezko bisita honetara! Laia naiz, arkitekto urbanista. 1912ko maketa mapa gisa erabiliz, 2011ko ekainaren hamaikako historia eta Can Batllóko bloke bakoitzaren egungo eta etorkizuneko erabilerak ezagutuko ditugu.',
    },
  },
  gl: {
    joan: {
      name: 'Mestre Joan',
      panelTitle: 'Mestre Joan · Encargado de Teares (1912)',
      panelTitleActual: 'Joan · Veciño de La Bordeta e Memoria do 11X',
      welcomeIntro:
        'Benvidos a Sobrinos de Juan Batlló! Son Joan, encargado de teares desta fábrica de La Bordeta, e hoxe vouvos acompañar pola nosa cidade fabril en pleno ano 1912.',
      welcomeIntroActual:
        'Benvidos ao Can Batlló de hoxe! Son Joan, veciño de toda a vida de La Bordeta. Imos percorrer sobre estas mesmas naves de 1912 como o barrio recuperou a fábrica o once de xuño de 2011 e que vida ten hoxe cada edificio.',
    },
    laia: {
      name: 'Laia',
      panelTitle: 'Laia · Arquitecta e Historiadora Industrial',
      panelTitleActual: 'Laia · Arquitecta · Transformación de Can Batlló',
      welcomeIntro:
        'Ola e benvidos á fábrica de Sobrinos de Juan Batlló! Son Laia, historiadora da arquitectura industrial. Percorreremos o complexo tal como funcionaba en 1912 segundo o plano orixinal a escala 1:500.',
      welcomeIntroActual:
        'Ola e benvidos a esta visita de contraste! Son Laia, arquitecta urbanista. Empregando a maqueta de 1912 como mapa, imos descubrir a historia do once de xuño de 2011 e os usos actuais e futuros de cada bloque de Can Batlló.',
    },
  },
  en: {
    joan: {
      name: 'Master Joan',
      panelTitle: 'Master Joan · Head Loom Overseer (1912)',
      panelTitleActual: 'Joan · La Bordeta Resident & Memory of 11 June',
      welcomeIntro:
        'Welcome to Sobrinos de Juan Batlló! I am Joan, head loom overseer here in La Bordeta, and today I will guide you through our factory town in the year 1912.',
      welcomeIntroActual:
        'Welcome to Can Batlló today! I am Joan, a lifelong resident of La Bordeta. Standing inside these very 1912 factory halls, we will trace how the neighbourhood reclaimed the mill on 11 June 2011 and see how every building is used today.',
    },
    laia: {
      name: 'Laia',
      panelTitle: 'Laia · Architect & Industrial Historian',
      panelTitleActual: 'Laia · Architect · Transformation of Can Batlló',
      welcomeIntro:
        'Hello and welcome to the Sobrinos de Juan Batlló textile factory! I am Laia, an industrial architectural historian. We will tour the entire complex just as it operated in 1912 according to the original 1:500 plan.',
      welcomeIntroActual:
        'Hello and welcome to this contrast tour! I am Laia, an urban architect. Using the 1912 scale model as our map, we will explore the story of 11 June 2011 and the present and future uses of each block in Can Batlló.',
    },
  },
};

/**
 * Traducciones de las 22 paradas (12 de 1912 + 10 de Hoy/11J) en ca, eu, gl, en.
 * El castellano (es) proviene directamente de guided_tour.js.
 */
export const STOP_TRANSLATIONS = {
  ca: {
    // ── VISITA 1912 (12 paradas) ──
    entrada_constitucio: {
      badge: 'Parada 1 / 12 · 1878–1880',
      title: 'Portó del C/ Constitució: Neix Sobrinos de Juan Batlló',
      keyFacts: [
        '• Gener 1878: Joan Batlló compra 5 mujades de la finca Can Mangala',
        '• Març 1878: Projecte de l\'enginyer Juan Antonio Molinero',
        '• Mur perimetral de 2,45 m exigit per l\'Ajuntament de Sants',
      ],
      speech:
        '__INTRO__ Som davant del portó de ferro del Carrer de la Constitució. El gener de 1878, l\'industrial tèxtil Joan Batlló —de família procedent d\'Olot que ja havia aixecat la fàbrica del carrer d\'Urgell— va comprar aquí la finca agrícola de Can Mangala. L\'enginyer Juan Antonio Molinero va signar el projecte el març de 1878, encerclant el recinte amb aquest mur de maó de 2,45 metres. El 1880 la fàbrica va obrir les portes.',
    },
    calle_oceania_tren: {
      badge: 'Parada 2 / 12 · Carrers dels 5 Continents',
      title: 'Carrer d\'Àfrica, Carrer d\'Oceania i Xarxa de Vagonetes (1912)',
      keyFacts: [
        '• Carrers de 1912: Àfrica, Oceania, Europa, Amèrica, Àsia i Mare de Déu del Roser',
        '• Tracció mixta sense espurnes: cavall de tir i vagonetes a mà',
        '• Passarel·la elevada connectant Porteria (#15–17) amb la Gran Nau Central',
      ],
      speech:
        'Endavant! Creuem l\'estret Carrer d\'Àfrica —flanquejat per Porteria i Direcció a la dreta i el Gran Magatzem de Cotó a l\'esquerra— fins al Carrer d\'Oceania, sota la passarel·la metàl·lica elevada. El recinte funciona com una petita ciutat amb carrers batejats amb els noms dels cinc continents. Per evitar espurnes prop de les bales de cotó, aquí dins no hi entren locomotores de carbó: els vagons els arrosseguen cavalls de tir per l\'anell principal i els obrers empenyen vagonetes a mà fins al passadís interior darrere del magatzem.',
    },
    nau_central_telares: {
      badge: 'Parada 3 / 12 · Gran Nau Central (#45–53)',
      title: 'Interior de la Gran Nau Central de Filats i Teixits',
      keyFacts: [
        '• Edifici monumental de 3 plantes i ales laterals (1880)',
        '• Telers mecànics Lancashire amb embarrats aeris i corretges de cuir',
        '• Fins a 700 telers i més d\'un miler d\'operaris en producció',
      ],
      speech:
        'Entrem al cor productiu de Sobrinos de Juan Batlló: la Gran Nau Central de Filats i Teixits, bastida el 1880. Observeu les llargues fileres de telers mecànics Lancashire en moviment: les corretges de cuir baixen des dels embarrats giratoris del sostre, mentre els lliços pugen i baixen i les llançadores creuen l\'ordit de cotó entre columnes de ferro colat.',
    },
    nau_central_obreras: {
      badge: 'Parada 4 / 12 · Gran Nau Central (Raigs X)',
      title: 'Les Teixidores de la Bordeta, Galeries i Lluerna Zenital',
      keyFacts: [
        '• Plantilla majoritàriament femenina del barri de la Bordeta i Sants',
        '• Jornades de 65 hores setmanals i estricta disciplina de campana',
        '• Lluerna zenital de coberta: llum natural i extracció de calor i borra',
      ],
      speech:
        'Hem aixecat les cobertes en mode Raigs X per contemplar tota la sala de telers i les seves galeries superiors. La força d\'aquesta fàbrica són sobretot les dones i joves de la Bordeta i Sants, que atenen diversos telers alhora durant jornades de seixanta-cinc hores setmanals al compàs del xiulet i la campana. Dalt de la coberta, la lluerna envidrada aporta llum natural al centre de la nau i evacua la calor i la borra de cotó.',
    },
    naves_sur_blanqueo: {
      badge: 'Parada 5 / 12 · Naus Sud (#22–31 · Interior)',
      title: 'Naus de Blanqueig i Tints: El Cicle de l\'Aigua',
      keyFacts: [
        '• Piles de blanqueig sabonós i banys de tint anyil vora el Carrer d\'Amèrica',
        '• Abastament directe gràcies a l\'aigua del Canal de la Infanta',
        '• Acabat dels famosos gèneres blancs de cotó de la casa Batlló',
      ],
      speech:
        'Creuem el Carrer d\'Amèrica per entrar a les Naus Sud de Blanqueig i Tints. Tot just sortir dels telers, les peces de cotó cru arriben a aquestes vuit piles de pedra alimentades directament amb aigua del Canal de la Infanta. Des dels passadissos secs laterals, blanquejadors i tintoreres submergeixen i aclareixen les teles en banys sabonosos i tints anyil abans de passar a l\'assecat i a l\'estampació.',
    },
    calderas_chimenea: {
      badge: 'Parada 6 / 12 · Casa de Calderes (Torn de Nit)',
      title: 'Sala de Calderes, Màquina de Vapor Corliss i Xemeneia (b)',
      keyFacts: [
        '• Dues calderes Lancashire alimentades amb carbó mineral en torn continu',
        '• Màquina de vapor Corliss amb volant de 4 m i dinamo elèctrica',
        '• Xemeneia octogonal (b) de 35 m envoltada pel revolt en S de les vies',
      ],
      speech:
        'Entrem al cor energètic de la fàbrica en torn de nit: la Casa de Calderes, a l\'extrem est del Carrer d\'Amèrica. Mireu els fogoners palejant carbó a les llars incandescents de les dues calderes Lancashire. El vapor acciona el pistó i el volant de quatre metres que mou els embarrats i la dinamo elèctrica, enviant el fum cap a la gran xemeneia octogonal de trenta-cinc metres, que la via de vagonetes esquiva amb el seu característic revolt en S.',
    },
    nau_granvia_estampats: {
      badge: 'Parada 7 / 12 · Nau d\'Estampats (#55 · 1883)',
      title: 'Nau d\'Estampació i Aprestos: Volta Catalana i Encavallades',
      keyFacts: [
        '• 1883: gran nau bessona d\'estampació entre el Carrer d\'Àsia i Gran Via',
        '• Voltes catalanes de maó a planta baixa i encavallades Polonceau a dalt',
        '• 1888: Medalla de Plata a l\'Exposició Universal de Barcelona',
      ],
      speech:
        'Som dins la gran nau bessona d\'Estampació i Aprestos, inaugurada el 1883 al costat del Carrer d\'Àsia. Alceu la vista per apreciar-ne l\'arquitectura: voltes catalanes de maó sobre columnes de fosa a les crugies laterals i, a dalt, les espectaculars encavallades Polonceau de fusta i ferro sostenint la coberta. Aquí s\'estampen els teixits amb cilindres gravats de coure, secció premiada amb la Medalla de Plata a l\'Exposició Universal de 1888.',
    },
    paso_ferroviario_magoria: {
      badge: 'Parada 8 / 12 · Pati Nord-est (1912)',
      title: 'Torre de l\'Aigua, Subestació i Pas al Camí de Ferro',
      keyFacts: [
        '• Únic pas ferroviari exterior del plànol de 1912 cap a la Magòria',
        '• 1912: nova línia de via mètrica Barcelona–Martorell (Est. Magòria)',
        '• Dipòsit elevat d\'aigua, subestació i magatzems #56–60 al nord',
      ],
      speech:
        'Sortim al Pati Nord-est, al costat de la Torre del Dipòsit d\'Aigua, la subestació elèctrica i el conjunt de magatzems cinquanta-sis a seixanta. Davant nostre s\'obre l\'únic pas ferroviari del mur est cap al Camí de Ferro de la Magòria, acabat d\'inaugurar el 1912. Aquí queden estacionats els vagons de carbó i mercaderies de la línia exterior per transbordar la càrrega a les nostres vagonetes interiors.',
    },
    bloc4_dents_de_serra: {
      badge: 'Parada 9 / 12 · Naus en Sheds (#63 · Interior)',
      title: 'Nau de Teixidoria en Dents de Serra (Sheds)',
      keyFacts: [
        '• Cobertes en dents de serra (sheds): llum zenital nord sense ombres',
        '• Planta baixa diàfana de 6 crugies contínues de telers de cotó',
        '• Connectada al Carrer d\'Europa i als dipòsits nord #62',
      ],
      speech:
        'Entrem ara a la nau de cobertes en dents de serra o sheds, situada al nord del Carrer d\'Europa. Alceu la mirada cap a les lluernes orientades al nord: aquest enginyós sistema anglès deixa entrar llum natural constant i sense enlluernaments durant tot el dia, imprescindible perquè les teixidores detectin qualsevol trencament als fils més fins del cotó.',
    },
    bloc11_interior: {
      badge: 'Parada 10 / 12 · Gran Magatzem de Cotó (#62)',
      title: 'Magatzem de Cotó, Classificació i Passadís Ferroviari 12\'',
      keyFacts: [
        '• Nau de dues plantes entre Carrer d\'Àfrica, Oceania i el passadís 12\'',
        '• Recepció de bales de cotó en floca arribades amb carros des del port',
        '• Classificació, plegat i expedició de peces acabades',
      ],
      speech:
        'Entrem al Gran Magatzem de Cotó i Expedició, la nau número seixanta-dos situada entre el Carrer d\'Àfrica i el Carrer d\'Oceania. Aquí s\'apilen les grans bales de cotó en floca que arriben en carros des del port pel Carrer de la Constitució, i en aquestes taules es revisen i pleguen les peces acabades. Just darrere del mur oest discorre l\'estret passadís interior dotze prima per on pugen les vagonetes empeses a mà.',
    },
    calle_europa_memoria: {
      badge: 'Parada 11 / 12 · Carrer d\'Europa i Tallers Nord',
      title: 'Carrer d\'Europa, Nau de Repàs (#8–11) i Mare de Déu del Roser',
      keyFacts: [
        '• Carrer d\'Europa: artèria interior entre la Nau Central i el sector nord',
        '• Nau de Repàs (#8–11, 1902): revisió de teles i empaquetatge',
        '• Carrer Mare de Déu del Roser: tallers de fusteria i mecànica (#1–7\')',
      ],
      speech:
        'Sortim a l\'estret Carrer d\'Europa, artèria interior que uneix el Carrer d\'Oceania amb el Carrer d\'Àsia. A la nostra dreta s\'alça la Nau de Repàs i Classificació, bastida el 1902, on les operàries revisen cada metre de teixit; i més al nord, al llarg del Carrer de la Mare de Déu del Roser, s\'alineen els petits tallers compartimentats de fusteria, forja, reparació de telers i magatzems de recanvis.',
    },
    canal_infanta_horts: {
      badge: 'Parada 12 / 12 · Passeig Sud i Canal de la Infanta (1820)',
      title: 'Passeig Sud, Horts de Can Mangala i Canal de la Infanta',
      keyFacts: [
        '• 1820: el Canal de la Infanta (17 km des del Llobregat) va portar l\'aigua',
        '• Horts de Can Mangala regats a la franja sud del recinte (plànol 1912)',
        '• Aigua essencial per a calderes de vapor, blanqueig i tintoreria',
      ],
      speech:
        'Acabem el nostre recorregut per la fàbrica de 1912 vora l\'origen de tot: el Passeig Sud, els horts de Can Mangala i el Canal de la Infanta, construït el 1820 des del Llobregat. Sense aquest corrent d\'aigua constant, Joan Batlló mai no hauria pogut instal·lar aquí les seves calderes de vapor ni les naus de blanqueig. Ara pots explorar lliurement cada carrer i nau de 1912, aixecar les teulades amb la tecla T o canviar a la visita de Can Batlló Avui per descobrir què hi ha actualment a cada edifici.',
    },
    // ── VISITA ACTUAL / 11J 2011 (10 paradas) ──
    actual_11j_porton: {
      badge: 'Parada 1 / 10 · 11 de Juny de 2011',
      title: 'C/ Constitució 19: El «Tic-Tac» i la Recuperació de l\'11J',
      keyFacts: [
        '• 1976: el PGM ja qualificava Can Batlló com a parc i equipaments',
        '• 2009–2011: campanya veïnal «Tic-Tac Can Batlló» després de 35 anys d\'espera',
        '• 11 de juny de 2011: entrada veïnal i naixement del C/ de l\'Onze de Juny',
      ],
      speech:
        '__INTRO__ Som davant l\'accés històric del Carrer de la Constitució. Quan la gran fàbrica tèxtil va tancar el 1964, el recinte es va fragmentar en petits tallers. El 1976 el Pla General Metropolità va prometre aquí un gran parc i equipaments públics, però van passar trenta-cinc anys de bloquejos i promeses incomplertes. Davant l\'espera, la Comissió de Veïns de la Bordeta va llançar el compte enrere «Tic-Tac Can Batlló»: si no començaven les obres, el barri hi entraria l\'onze de juny de dos mil onze. Aquell dissabte històric centenars de veïns hi van entrar per primera vegada, van obrir el recinte a la ciutat, van inaugurar el Carrer de l\'Onze de Juny i van aconseguir la cessió del Bloc 11 per a gestió comunitària.',
    },
    actual_zona_juego: {
      badge: 'Parada 2 / 10 · Antic Bloc 12 (Exterior Oest)',
      title: 'Superàrea de Joc Infantil (La Batllona · Antic Bloc 12)',
      keyFacts: [
        '• Situada just fora del portó de 1912 (ampliació posterior: Bloc 12)',
        '• Més de 1.000 m² de joc a l\'aire lliure inaugurats el 2023',
        '• Torre de 9 m, tobogan d\'11 m i jocs inclusius i accessibles',
      ],
      speech:
        'Fixeu-vos bé en aquest espai situat just a l\'exterior del portó original de 1912, sobre la parcel·la on al plànol antic figurava la fàbrica de curtits contigua i on dècades després es va construir el Bloc 12. Avui s\'hi aixeca la Superàrea de Joc Infantil de Can Batlló, inaugurada el 2023: més de mil metres quadrats a l\'aire lliure encaixats dins els murs perimetrals conservats de l\'antic Bloc 12, amb una gran torre de jocs de nou metres d\'alçada, tobogans coberts i elements inclusius per a totes les edats.',
    },
    actual_bloc11_bar: {
      badge: 'Parada 3 / 10 · Bloc 11 (Ala Oest · Planta Baixa)',
      title: 'Bloc 11: El Bar Comunitari de Can Batlló',
      keyFacts: [
        '• Antic Magatzem de Cotó #62 (1912) → primer edifici cedit l\'11J',
        '• Bar Comunitari a planta baixa: cor social d\'assemblees i actes',
        '• Finançament col·lectiu per sostenir activitats i projectes del recinte',
      ],
      speech:
        'Entrem a l\'edifici que ho va canviar tot l\'onze de juny de dos mil onze: allò que el 1912 era el Gran Magatzem de Cotó número seixanta-dos és avui l\'ala oest del Bloc 11, el primer espai recuperat pel veïnat. Aquí, a la planta baixa, funciona el Bar Comunitari de Can Batlló: un punt de trobada obert al barri i gestionat col·lectivament que acull assemblees, xerrades, concerts i sopars populars, i ajuda a autofinançar la vida cultural de l\'espai.',
    },
    actual_bloc11_biblioteca: {
      badge: 'Parada 4 / 10 · Bloc 11 (Ala Oest · Plantes i Sales)',
      title: 'Bloc 11: La Biblioteca Popular Josep Pons i Comissions',
      keyFacts: [
        '• Biblioteca Popular Josep Pons: nascuda el mateix 11 de juny de 2011',
        '• Aixecada amb desenes de milers de llibres donats pel veïnat',
        '• Comparteix el Bloc 11 amb l\'auditori, rocòdrom, impremta i tallers',
      ],
      speech:
        'Des de l\'antic Carrer d\'Oceania contemplem al complet l\'ala oest del Bloc 11. Just aquí va néixer el mateix onze de juny de dos mil onze la Biblioteca Popular Josep Pons, batejada en homenatge a un històric activista de Sants. Es va muntar des de zero amb prestatgeries construïdes per voluntaris i milers de llibres donats per les famílies del barri, i avui conviu dins del Bloc 11 amb l\'auditori, el rocòdrom, la impremta col·lectiva, la sala infantil i les diverses comissions autogestionades.',
    },
    actual_bloc11_ala_sur: {
      badge: 'Parada 5 / 10 · Bloc 11 (Ala Sud en forma d\'L)',
      title: 'El Bloc 11 en «L»: Tallers Veïnals fins a la Xemeneia',
      keyFacts: [
        '• Actualment, «Bloc 11» designa tota la L contínua fins a la xemeneia',
        '• Antigues Naus Sud de Blanqueig (#22–31) entre el Bloc 8 i el Parc',
        '• Acull fusteria, taller de bicis, arts escèniques i projectes veïnals',
      ],
      speech:
        'Seguim avançant per l\'antic Carrer d\'Amèrica, just entre la Gran Nau Central i les naus del sud. Avui al barri s\'anomena Bloc 11 tota aquesta gran ela contínua que baixa des del Bar i la Biblioteca, tomba per la cantonada sud-oest i recorre totes aquestes antigues naus de blanqueig fins arribar a la gran xemeneia de trenta-cinc metres. On abans hi havia tines d\'anyil i lleixiu avui funcionen tallers comunitaris de fusteria, mobilitat i bicicletes, arts escèniques, cervesa artesana i creació col·lectiva.',
    },
    actual_bloc2_salvador_segui: {
      badge: 'Parada 6 / 10 · Bloc 2 (Antiga Nau Nord #8–11)',
      title: 'Bloc 2: Fundació Salvador Seguí i Memòria Obrera',
      keyFacts: [
        '• Antiga Nau de Repàs (#8–11, 1902) → actual Bloc 2 de Can Batlló',
        '• Fundació Salvador Seguí (Bloc 2, local 8): arxiu i memòria llibertària',
        '• Seu d\'entitats del barri, criança compartida i economia solidària',
      ],
      speech:
        'Creuem ara cap a la façana nord, a l\'antic Carrer d\'Europa. Aquesta nau allargada de 1902, on les operàries revisaven les teles, correspon a l\'actual Bloc 2 de Can Batlló. Aquí, concretament al Bloc 2, local vuit, té la seu la Fundació Salvador Seguí, centre d\'estudis llibertaris dedicat a preservar la memòria històrica del moviment obrer i l\'anarcosindicalisme —en homenatge al Noi del Sucre— al costat d\'altres entitats veïnals i projectes comunitaris de la Bordeta.',
    },
    actual_bloc4_bloc4bcn: {
      badge: 'Parada 7 / 10 · Bloc 4 (Antics Sheds #63)',
      title: 'Bloc 4: BLOC4BCN, Pol Cooperatiu i Economia Social',
      keyFacts: [
        '• Antigues Naus en Sheds (#63) amb cobertes en dents de serra',
        '• BLOC4BCN: 4.500 m² dedicats a l\'Economia Social i Solidària (ESS)',
        '• Incubadora de cooperatives, aules de formació, cotreball i auditori',
      ],
      speech:
        'Entrem sota les icòniques cobertes en dents de serra orientades al nord. Aquestes antigues naus de teixits en sheds de 1912 han estat rehabilitades com el Bloc 4 per acollir BLOC4BCN, un gran pol cooperatiu de quatre mil cinc-cents metres quadrats de referència a Catalunya i Europa per a l\'Economia Social i Solidària. L\'espai ofereix acompanyament a noves cooperatives, sales de cotreball, aules de formació i una gran sala d\'actes oberta a la ciutadania.',
    },
    actual_bloc7_emav: {
      badge: 'Parada 8 / 10 · Bloc 7 (Gran Via 173 · Nau #55)',
      title: 'Bloc 7: L\'EMAV (Escola de Mitjans Audiovisuals)',
      keyFacts: [
        '• Antiga Nau d\'Estampació i Aprestos (#55) al costat de Gran Via',
        '• Actual Bloc 7: seu pública de l\'EMAV (cinema, TV, so i fotografia)',
        '• Rehabilitació conservant voltes catalanes i encavallades històriques',
      ],
      speech:
        'Arribem a la façana de Gran Via, a l\'interior de l\'antiga Nau d\'Estampació número cinquanta-cinc, avui convertida en el Bloc 7 i seu de l\'EMAV, l\'Escola de Mitjans Audiovisuals de Barcelona. La seva rehabilitació va ser clau per obrir Can Batlló cap a la Gran Via, integrant platós de televisió, estudis de so, aules de muntatge i auditori sota aquestes mateixes voltes catalanes de maó i encavallades històriques de fusta i ferro. Com a curiositat, la coneguda torre quadrada de maó que avui corona l\'EMAV es va afegir després de 1930, per això no apareix en aquesta maqueta fidel a 1912.',
    },
    actual_bloc8_arxiu: {
      badge: 'Parada 9 / 10 · Bloc 8 (Gran Nau Central · BCIL)',
      title: 'Bloc 8: El Futur Arxiu Històric / Arxiu de la Ciutat',
      keyFacts: [
        '• Gran Nau Central de 1880 protegida com a Bé Cultural (BCIL)',
        '• Futur Arxiu de la Ciutat (Arxiu Històric Municipal · projecte «Àgora»)',
        '• Reunirà >50 km de documents, fotos i plànols avui dispersos en >20 seus',
      ],
      speech:
        'Entrem a l\'edifici més monumental de tot el complex: la Gran Nau Central de 1880, protegida com a Bé Cultural d\'Interès Local i coneguda avui com el Bloc 8. Després d\'acollir projectes d\'economia cooperativa com Coòpolis, el Bloc 8 és l\'edifici escollit per allotjar el futur Arxiu Històric Municipal —el gran Arxiu de la Ciutat de Barcelona— mitjançant el projecte arquitectònic Àgora. Sota aquestes façanes de maó i el seu gran atri interior s\'hi reuniran més de cinquanta quilòmetres de documents històrics, plànols i fotografies avui repartits per més de vint centres, juntament amb sales de consulta, exposicions i un auditori obert al barri.',
    },
    actual_parc_can_batllo: {
      badge: 'Parada 10 / 10 · Franja Sud (Horts i Canal → Parc)',
      title: 'El Parc de Can Batlló: El Pulmó Verd Reivindicat des de 1976',
      keyFacts: [
        '• Construït sobre els antics Horts de Can Mangala i el Canal de la Infanta',
        '• Gran pulmó verd amb prats, arbrat, pistes esportives i Hort Comunitari',
        '• Culmina la reivindicació veïnal iniciada amb el PGM de 1976 i l\'11J',
      ],
      speech:
        'Acabem aquest recorregut a la franja sud del recinte. Sobre tot aquest corredor que el 1912 ocupaven els Horts de Can Mangala i l\'històric Canal de la Infanta —entre les naus del Bloc 11 i el carrer Parcerisa— s\'estén avui el gran Parc de Can Batlló. Amb amplis prats, camins de vianants, zones esportives i l\'Hort Comunitari a l\'extrem oest, aquest parc culmina per fi la reivindicació veïnal que va néixer el 1976 i va agafar força l\'onze de juny de dos mil onze. Pots activar o desactivar els panells de 1912 amb la tecla B, els actuals amb la tecla C, o tornar a la visita de 1912 quan vulguis.',
    },
  },

  eu: {
    // ── VISITA 1912 (12 paradas) ──
    entrada_constitucio: {
      badge: '1 / 12. Geldialdia · 1878–1880',
      title: 'Constitució kaleko atetzarra: Sobrinos de Juan Batlló sortzen da',
      keyFacts: [
        '• 1878ko urtarrila: Joan Batllók Can Mangala finka erosi zuen',
        '• 1878ko martxoa: Juan Antonio Molinero ingeniariaren proiektua',
        '• 2,45 m-ko adreiluzko harresia, Santseko Udalak eskatuta',
      ],
      speech:
        '__INTRO__ Constitució kaleko burdinazko atetzarraren aurrean gaude. 1878ko urtarrilean, Joan Batlló ehungintza-industrialariak —Oloteko familiakoa eta dagoeneko Urgell kalean fabrika zuena— Can Mangala nekazaritza-finka erosi zuen hemen. Juan Antonio Molinero ingeniariak 1878ko martxoan sinatu zuen proiektua, esparrua 2,45 metroko adreiluzko harresi honekin inguratuz. 1880an fabrikak ateak ireki zituen.',
    },
    calle_oceania_tren: {
      badge: '2 / 12. Geldialdia · 5 Kontinenteetako Kaleak',
      title: 'Afrika kalea, Ozeania kalea eta Bagoneta-sarea (1912)',
      keyFacts: [
        '• 1912ko kaleak: Afrika, Ozeania, Europa, Amerika, Asia eta Virgen del Rosario',
        '• Txinpartarik gabeko trakzio mistoa: zamari-zaldia eta eskuzko bagonetak',
        '• Pasabide garaia Atezaintza (#15–17) eta Erdiko Nabe Nagusia lotuz',
      ],
      speech:
        'Aurrera! Afrika kale estua zeharkatzen dugu —eskuinean Atezaintza eta Zuzendaritza eta ezkerrean Kotoi Biltegi Nagusia dituela— Ozeania kaleraino, metalezko pasabide garaiaren azpian. Esparruak bost kontinenteen izenak dituzten kaleekin hiri txiki baten modura funtzionatzen du. Kotoi-fardoen ondoan txinpartak saihesteko, hemen barrura ez dira ikatz-lokomotorrak sartzen: eraztun nagusian zaldiek tira egiten diete bagoiei, eta langileek eskuz bultzatzen dituzte bagonetak biltegiaren atzeko barne-pasabideraino.',
    },
    nau_central_telares: {
      badge: '3 / 12. Geldialdia · Erdiko Nabe Nagusia (#45–53)',
      title: 'Irute eta Ehuntze Erdiko Nabe Nagusiaren Barrualdea',
      keyFacts: [
        '• 3 solairuko eta alboko hegaletako eraikin monumentala (1880)',
        '• Lancashire ehungailu mekanikoak, sabaitik datozen larruzko uhalekin',
        '• 700 ehungailu arte eta mila langile baino gehiago lanean',
      ],
      speech:
        'Sobrinos de Juan Batlló fabrikaren bihotz produktiboan sartzen gara: 1880an altxatutako Irute eta Ehuntze Erdiko Nabe Nagusian. Begira mugimenduan dauden Lancashire ehungailu mekanikoen ilara luzeei: larruzko uhalak sabaiko ardatz birakarietatik jaisten dira, lizak gora eta behera doazen bitartean eta anezkak kotoizko irazkia gurutzatzen duten burdinurtuzko zutabeen artean.',
    },
    nau_central_obreras: {
      badge: '4 / 12. Geldialdia · Erdiko Nabe Nagusia (X Izpiak)',
      title: 'La Bordetako Ehungileak, Galeriak eta Goiko Argi-zuloa',
      keyFacts: [
        '• Langile gehienak La Bordeta eta Sants auzoetako emakumeak dira',
        '• Astean 65 orduko lanaldiak eta kanpai-diziplina zorrotza',
        '• Teilatuko argi-zuloa: argi naturala eta bero zein borra ateratzeko',
      ],
      speech:
        'Teilatuak X Izpien moduan altxatu ditugu ehungailu-areto osoa eta goiko galeriak ikusteko. Fabrika honen benetako indarra La Bordetako eta Santseko emakume eta gazteak dira, txistuaren eta kanpaiaren erritmora astean hirurogeita bost orduko lanaldietan hainbat ehungailu batera zaintzen dituztenak. Teilatuaren gailurrean, beirazko argi-zuloak argi naturala ekartzen du nabearen erdira, eta beroa zein kotoi-borra ateratzen ditu.',
    },
    naves_sur_blanqueo: {
      badge: '5 / 12. Geldialdia · Hegoaldeko Nabeak (#22–31)',
      title: 'Zuritze eta Tindatze Nabeak: Uraren Zikloa',
      keyFacts: [
        '• Xaboi-zuritze askak eta anil-tindatze bainuak Amerika kalearen ondoan',
        '• Infantaren Ubideko uraren hornidura zuzena',
        '• Batlló etxeko kotoizko oihal zuri ospetsuen akabera',
      ],
      speech:
        'Amerika kalea zeharkatzen dugu Hegoaldeko Zuritze eta Tindatze Nabeetan sartzeko. Ehungailuetatik atera bezain laster, kotoi gordineko piezak Infantaren Ubidetik zuzenean elikatutako zortzi harrizko aska hauetara iristen dira. Alboko pasabide lehorretatik, zuritzaileek eta tindatzaileek oihalak xaboi-bainuetan eta anil-tintetan murgiltzen eta garbitzen dituzte, lehortzera eta estanpaziora pasa aurretik.',
    },
    calderas_chimenea: {
      badge: '6 / 12. Geldialdia · Galdara-etxea (Gaueko Txanda)',
      title: 'Galdara-aretoa, Corliss Lurrun-makina eta Tximinia (b)',
      keyFacts: [
        '• Bi Lancashire galdara, ikatz mineralez etengabe elikatuak',
        '• Corliss lurrun-makina, 4 m-ko bolantearekin eta dinamo elektrikoarekin',
        '• 35 m-ko tximinia oktogonala (b), trenbidearen S bihurguneak inguratua',
      ],
      speech:
        'Fabrikaren bihotz energetikoan sartzen gara gaueko txandan: Galdara-etxean, Amerika kalearen ekialdeko muturrean. Ikusi suginak ikatza palaz botatzen bi Lancashire galdaren labe gorietan. Lurrunak lau metroko bolantea eta pistoia mugitzen ditu, ardatzak eta dinamo elektrikoa abiaraziz, eta kea hogeita hamabost metroko tximinia oktogonal handira bidaltzen du, bagoneta-bideak bere S bihurgune bereziarekin inguratzen duen tximiniara.',
    },
    nau_granvia_estampats: {
      badge: '7 / 12. Geldialdia · Estanpazio Nabea (#55 · 1883)',
      title: 'Estanpazio eta Aprestu Nabea: Kataluniar Ganga eta Zertxak',
      keyFacts: [
        '• 1883: estanpazioko nabe biki handia Asia kalearen eta Gran Viaren artean',
        '• Beheko solairuan adreiluzko kataluniar gangak eta goian Polonceau zertxak',
        '• 1888: Zilarrezko Domina Bartzelonako Erakusketa Unibertsalean',
      ],
      speech:
        '1883an Asia kalearen ondoan inauguratutako Estanpazio eta Aprestu nabe biki handiaren barruan gaude. Altxatu burua arkitektura ikusteko: beheko alboko habearteetan adreiluzko kataluniar gangak burdinurtuzko zutabeen gainean, eta goian zurezko eta burdinazko Polonceau zertxa ikusgarriak estalkiari eusten. Hemen grabatutako kobrezko zilindroekin estanpatzen dira oihalak; atal honek Zilarrezko Domina irabazi zuen 1888ko Bartzelonako Erakusketa Unibertsalean.',
    },
    paso_ferroviario_magoria: {
      badge: '8 / 12. Geldialdia · Ipar-ekialdeko Patioa (1912)',
      title: 'Ur-dorrea, Azpiestazioa eta Burdinbiderako Pasabidea',
      keyFacts: [
        '• 1912ko planoko kanpoko trenbide-irteera bakarra Magòriarantz',
        '• 1912: Bartzelona–Martorell bide metrikoko linea berria (Magòria gelt.)',
        '• Ur-biltegi garaia, azpiestazioa eta #56–60 biltegiak iparraldean',
      ],
      speech:
        'Ipar-ekialdeko Patiora irteten gara, Ur-biltegiko Dorrearen, azpiestazio elektrikoaren eta berrogeita hamaseitik hirurogeira bitarteko biltegien ondoan. Gure aurrean irekitzen da ekialdeko harresiko trenbide-pasabide bakarra, 1912an inauguratu berri den Magòriako burdinbidera doana. Hemen geratzen dira aparkatuta kanpoko lineako ikatz- eta merkantzia-bagoiak, zama gure barruko bagonetetara aldatzeko.',
    },
    bloc4_dents_de_serra: {
      badge: '9 / 12. Geldialdia · Sheds Nabeak (#63 · Barrualdea)',
      title: 'Zerra-hortz Estalkiko Ehungintza Nabea (Sheds)',
      keyFacts: [
        '• Zerra-hortz estalkiak (sheds): iparraldeko argi zenitala itzalik gabe',
        '• 6 habearte jarraituko beheko solairu zabala kotoizko ehungailuekin',
        '• Europa kalearekin eta iparraldeko #62 biltegiekin lotua',
      ],
      speech:
        'Orain Europa kalearen iparraldean dagoen zerra-hortz edo sheds estalkiko nabean sartzen gara. Begiratu iparraldera begira dauden leiho-argi horiei: ingeles sistema burutsu honek argi natural etengabea eta itsutzailerik gabea sartzen uzten du egun osoan, ezinbestekoa ehungileek kotoi-hari finenetan edozein haustura berehala ikus dezaten.',
    },
    bloc11_interior: {
      badge: '10 / 12. Geldialdia · Kotoi Biltegi Nagusia (#62)',
      title: 'Kotoi Biltegia, Sailkapena eta 12\' Trenbide-pasabidea',
      keyFacts: [
        '• Bi solairuko nabea Afrika kalea, Ozeania eta 12\' pasabidearen artean',
        '• Portutik gurdietan iritsitako kotoi gordineko fardoen harrera',
        '• Amaitutako piezen sailkapena, tolestura eta bidalketa',
      ],
      speech:
        'Kotoi Biltegi eta Bidalketa Nagusian sartzen gara, Afrika eta Ozeania kaleen artean dagoen hirurogeita bigarren nabean. Hemen pilatzen dira portutik gurdietan Constitució kaletik iristen diren kotoi gordineko fardo handiak, eta mahai hauetan berrikusten eta tolesten dira amaitutako piezak. Mendebaldeko hormaren atzean bertan doa hamabi prima barne-pasabide estua, eskuz bultzatutako bagonetak igotzen diren bidea.',
    },
    calle_europa_memoria: {
      badge: '11 / 12. Geldialdia · Europa Kalea eta Iparraldeko Tailerrak',
      title: 'Europa Kalea, Berrikuspen Nabea (#8–11) eta Virgen del Rosario',
      keyFacts: [
        '• Europa kalea: Erdiko Nabearen eta iparraldeko sektorearen arteko ardatza',
        '• Berrikuspen Nabea (#8–11, 1902): oihalen azterketa eta paketatzea',
        '• Virgen del Rosario kalea: arotzeria eta mekanika tailerrak (#1–7\')',
      ],
      speech:
        'Europa kale estura irteten gara, Ozeania eta Asia kaleak lotzen dituen barne-ardatzera. Gure eskuinean 1902an altxatutako Berrikuspen eta Sailkapen Nabea dago, non langileek ehun-metro bakoitza aztertzen duten; eta iparralderago, Virgen del Rosario kalean zehar, arotzeria, forja, ehungailuen konponketa eta ordezko piezen biltegietako tailer banatu txikiak lerrokatzen dira.',
    },
    canal_infanta_horts: {
      badge: '12 / 12. Geldialdia · Hegoaldeko Pasealekua eta Infantaren Ubidea',
      title: 'Hegoaldeko Pasealekua, Can Mangala Baratzeak eta Infantaren Ubidea',
      keyFacts: [
        '• 1820: Infantaren Ubideak (Llobregatetik 17 km) ekarri zuen ura',
        '• Can Mangala baratze ureztatuak esparruaren hegoaldeko zerrendan',
        '• Ezinbesteko ura lurrun-galdara, zuritze eta tindategietarako',
      ],
      speech:
        '1912ko fabrikaren ibilbidea guztiaren sorburuan amaitzen dugu: Hegoaldeko Pasealekuan, Can Mangala baratzeetan eta 1820an Llobregatetik eraikitako Infantaren Ubidearen ondoan. Ur-korronte etengabe hori gabe, Joan Batllók ezin izango zituen inoiz hemen instalatu lurrun-galdarak edo zuritze-nabeak. Orain libreki esploratu ditzakezu 1912ko kale eta nabe guztiak, T teklarekin teilatuak altxatu edo gaur egungo Can Batllóren bisitara aldatu eraikin bakoitzean zer dagoen ikusteko.',
    },
    // ── VISITA ACTUAL / 11J 2011 (10 paradas) ──
    actual_11j_porton: {
      badge: '1 / 10. Geldialdia · 2011ko Ekainaren 11',
      title: 'Constitució 19: «Tic-Tac» eta 2011ko Ekainaren 11ko Berreskurapena',
      keyFacts: [
        '• 1976: PGM planak jada parke eta ekipamendutzat kalifikatu zuen',
        '• 2009–2011: «Tic-Tac Can Batlló» auzo-kanpaina 35 urteko itxaronaldiaren ondoren',
        '• 2011ko ekainaren 11: auzo-sarrera eta Carrer de l\'Onze de Juny-ren sorrera',
      ],
      speech:
        '__INTRO__ Constitució kaleko sarbide historikoaren aurrean gaude. 1964an ehungintza-fabrika handia itxi zenean, esparrua tailer txikitan zatitu zen. 1976an Plan Orokor Metropolitarrak parke handi bat eta ekipamendu publikoak agindu zituen hemen, baina hogeita hamabost urte igaro ziren blokeo eta promesa bete gabeekin. Itxaronaldiaren aurrean, La Bordetako Auzokideen Batzordeak «Tic-Tac Can Batlló» atzerako kontaketa abiatu zuen: obrak hasi ezean, auzoa 2011ko ekainaren hamaikan sartuko zen. Larunbat historiko hartan ehunka bizilagun sartu ziren lehen aldiz, esparrua hiriari ireki zioten, Carrer de l\'Onze de Juny inauguratu zuten eta Bloc 11 eraikinaren lagapena lortu zuten kudeaketa komunitariorako.',
    },
    actual_zona_juego: {
      badge: '2 / 10. Geldialdia · Antzinako Bloc 12 (Mendebaldeko Kanpoaldea)',
      title: 'Haurrentzako Super-Jolasgunea (La Batllona · Antzinako Bloc 12)',
      keyFacts: [
        '• 1912ko atetzarraren kanpoaldean bertan (ondorengo zabalkuntza: Bloc 12)',
        '• 2023an inauguratutako 1.000 m²-tik gorako aire zabaleko jolas-gunea',
        '• 9 m-ko dorrea, 11 m-ko txirrista eta jolas inklusibo eta irisgarriak',
      ],
      speech:
        'Begiratu arretaz 1912ko jatorrizko atetzarraren kanpoaldean dagoen gune honi, plano zaharrean ondoko larrugintza-fabrika agertzen zen eta hamarkada batzuk geroago Bloc 12 eraiki zen lursailean. Gaur egun hemen dago Can Batllóko Haurrentzako Super-Jolasgunea, 2023an inauguratua: mila metro koadro baino gehiago aire zabalean, antzinako Bloc 12aren horma kontserbatuen barruan, bederatzi metroko jolas-dorre handiarekin, txirrista estaliekin eta adin guztietarako elementu inklusiboekin.',
    },
    actual_bloc11_bar: {
      badge: '3 / 10. Geldialdia · Bloc 11 (Mendebaldeko Hegala · Beheko Solairua)',
      title: 'Bloc 11: Can Batllóko Taberna Komunitarioa',
      keyFacts: [
        '• Antzinako #62 Kotoi Biltegia (1912) → 11Jn lagatako lehen eraikina',
        '• Taberna Komunitarioa beheko solairuan: batzarren eta ekitaldien bihotza',
        '• Finantzaketa kolektiboa esparruko jarduerak eta proiektuak sostengatzeko',
      ],
      speech:
        '2011ko ekainaren hamaikan dena aldatu zuen eraikinean sartzen gara: 1912an hirurogeita bigarren Kotoi Biltegi Nagusia zena gaur Bloc 11ren mendebaldeko hegala da, bizilagunek berreskuratutako lehen espazioa. Hemen, beheko solairuan, Can Batllóko Taberna Komunitarioa dabil: auzoari irekitako eta kolektiboki kudeatutako topagunea, batzarrak, hitzaldiak, kontzertuak eta herri-afariak hartzen dituena eta gunearen kultur bizitza autofinantzatzen laguntzen duena.',
    },
    actual_bloc11_biblioteca: {
      badge: '4 / 10. Geldialdia · Bloc 11 (Mendebaldeko Hegala · Solairuak)',
      title: 'Bloc 11: Josep Pons Herri Liburutegia eta Batzordeak',
      keyFacts: [
        '• Josep Pons Herri Liburutegia: 2011ko ekainaren 11n bertan sortua',
        '• Auzokideek emandako hamarka mila libururekin altxatua',
        '• Bloc 11n auditoriuma, rokodromoa, inprimategia eta tailerrak ere badira',
      ],
      speech:
        'Antzinako Ozeania kaletik Bloc 11ren mendebaldeko hegala osorik ikusten dugu. Hemen bertan sortu zen 2011ko ekainaren hamaikan Josep Pons Herri Liburutegia, Santseko aktibista historiko baten omenez izendatua. Hutsetik eraiki zen boluntarioek egindako apalategiekin eta auzoko familiek emandako milaka libururekin, eta gaur Bloc 11 barruan elkarbizi da auditoriumarekin, rokodromoarekin, inprimategi kolektiboarekin, haur-gelarekin eta autogestionatutako batzordeekin.',
    },
    actual_bloc11_ala_sur: {
      badge: '5 / 10. Geldialdia · Bloc 11 (Hegoaldeko Hegala L forman)',
      title: '«L» Formako Bloc 11: Auzo-Tailerrak Tximiniaraino',
      keyFacts: [
        '• Gaur egun «Bloc 11» izenak tximiniarainoko L jarraitu osoa hartzen du',
        '• Antzinako Hegoaldeko Zuritze Nabeak (#22–31), Bloc 8 eta Parkearen artean',
        '• Arotzeria, bizikleta-tailerra, arte eszenikoak eta auzo-proiektuak',
      ],
      speech:
        'Antzinako Amerika kaletik aurrera jarraitzen dugu, Erdiko Nabe Nagusiaren eta hegoaldeko nabeen artean. Gaur egun auzoan Bloc 11 deitzen zaio Tabernatik eta Liburutegitik behera datorren, hego-mendebaldeko izkinan bira egiten duen eta antzinako zuritze-nabe hauek guztiak hogeita hamabost metroko tximinia handiraino zeharkatzen dituen L jarraitu osoari. Lehen anil- eta lixiba-askak zeuden tokian, gaur arotzeria, mugikortasun eta bizikleta tailerrak, arte eszenikoak, artisau-garagardoa eta sorkuntza kolektiboa daude.',
    },
    actual_bloc2_salvador_segui: {
      badge: '6 / 10. Geldialdia · Bloc 2 (Antzinako Iparraldeko Nabea #8–11)',
      title: 'Bloc 2: Fundació Salvador Seguí eta Langile-Memoria',
      keyFacts: [
        '• Antzinako Berrikuspen Nabea (#8–11, 1902) → gaurko Can Batllóko Bloc 2',
        '• Fundació Salvador Seguí (Bloc 2, 8. lokala): artxibo eta memoria libertarioa',
        '• Auzoko elkarteen, hazkuntza partekatuaren eta ekonomia solidarioaren egoitza',
      ],
      speech:
        'Orain iparraldeko fatxadarantz gurutzatzen dugu, antzinako Europa kalean. 1902ko nabe luze hau, langileek oihalak berrikusten zituzten tokia, gaur egungo Can Batllóko Bloc 2 da. Hemen, zehazki Bloc 2ko zortzigarren lokalean, du egoitza Fundació Salvador Seguí ikerketa libertarioen zentroak, langile-mugimenduaren eta anarkosindikalismoaren memoria historikoa —Noi del Sucre-ren omenez— zaintzen duena, La Bordetako beste auzo-elkarte eta proiektu komunitario batzuekin batera.',
    },
    actual_bloc4_bloc4bcn: {
      badge: '7 / 10. Geldialdia · Bloc 4 (Antzinako Sheds #63)',
      title: 'Bloc 4: BLOC4BCN, Kooperatiba-Poloa eta Ekonomia Soziala',
      keyFacts: [
        '• Zerra-hortz estalkiko antzinako Sheds Nabeak (#63)',
        '• BLOC4BCN: 4.500 m² Ekonomia Sozial eta Solidarioari (ESS) eskainiak',
        '• Kooperatiben haztegia, prestakuntza-gelak, elkarlana eta auditoriuma',
      ],
      speech:
        'Iparraldera begira dauden zerra-hortz estalki ikonikoen azpian sartzen gara. 1912ko sheds ehungintza-nabe zahar hauek Bloc 4 gisa birgaitu dira BLOC4BCN hartzeko: lau mila bostehun metro koadroko kooperatiba-polo handia, Katalunian eta Europan erreferentea Ekonomia Sozial eta Solidarioan. Guneak kooperatiba berrientzako laguntza, coworking gelak, prestakuntza-ikasgelak eta herritarrei irekitako ekitaldi-areto handia eskaintzen ditu.',
    },
    actual_bloc7_emav: {
      badge: '8 / 10. Geldialdia · Bloc 7 (Gran Via 173 · #55 Nabea)',
      title: 'Bloc 7: EMAV (Ikus-entzunezko Baliabideen Eskola)',
      keyFacts: [
        '• Antzinako Estanpazio eta Aprestu Nabea (#55) Gran Viaren ondoan',
        '• Egungo Bloc 7: EMAV eskola publikoaren egoitza (zinema, TB, soinua)',
        '• Kataluniar gangak eta zertxa historikoak gordez egindako birgaitzea',
      ],
      speech:
        'Gran Viako fatxadara iristen gara, berrogeita hamabost zenbakiko Estanpazio Nabe zaharraren barrura; gaur Bloc 7 bihurtua dago eta EMAV, Bartzelonako Ikus-entzunezko Baliabideen Eskolaren egoitza da. Bere birgaitzea funtsezkoa izan zen Can Batlló Gran Viara irekitzeko, telebista-platoak, soinu-estudioak, muntaketa-gelak eta auditoriuma adreiluzko kataluniar ganga eta zurezko zein burdinazko zertxa historiko hauen azpian txertatuz. Bitxikeria gisa, gaur EMAV identifikatzen duen adreiluzko dorre karratua 1930etik aurrera gehitu zen, eta horregatik ez da agertzen 1912ko maketa fidel honetan.',
    },
    actual_bloc8_arxiu: {
      badge: '9 / 10. Geldialdia · Bloc 8 (Erdiko Nabe Nagusia · BCIL)',
      title: 'Bloc 8: Etorkizuneko Udal Artxibo Historikoa / Hiriaren Artxiboa',
      keyFacts: [
        '• 1880ko Erdiko Nabe Nagusia, Tokiko Intereseko Ondare (BCIL) babestua',
        '• Etorkizuneko Hiriaren Artxiboa (Udal Artxibo Historikoa · «Àgora» proiektua)',
        '• 20 egoitza baino gehiagotan sakabanatutako >50 km dokumentu bilduko ditu',
      ],
      speech:
        'Konplexu osoko eraikin monumentalenean sartzen gara: 1880ko Erdiko Nabe Nagusian, Tokiko Intereseko Kultura Ondare gisa babestua eta gaur Bloc 8 bezala ezagutua. Coòpolis bezalako ekonomia kooperatiboko proiektuak hartu ondoren, Bloc 8 aukeratu da Bartzelonako etorkizuneko Udal Artxibo Historikoa —Hiriaren Artxibo handia— hartzeko, Àgora proiektu arkitektonikoaren bidez. Adreiluzko fatxada hauen eta barne-atrio handiaren azpian, gaur hogei zentro baino gehiagotan sakabanatuta dauden berrogeita hamar kilometro baino gehiago dokumentu historiko, plano eta argazki bilduko dira, auzoari irekitako kontsulta-gela, erakusketa eta auditoriumarekin batera.',
    },
    actual_parc_can_batllo: {
      badge: '10 / 10. Geldialdia · Hegoaldeko Zerrenda (Baratzeak → Parkea)',
      title: 'Can Batlló Parkea: 1976tik Aldarrikatutako Birika Berdea',
      keyFacts: [
        '• Antzinako Can Mangala Baratzeen eta Infantaren Ubidearen gainean eraikia',
        '• Birika berde handia belardi, zuhaizti, kirol-pista eta Baratze Komunitarioarekin',
        '• 1976ko PGMarekin eta 11Jrekin hasitako auzo-aldarrikapenaren gailurra',
      ],
      speech:
        'Ibilbide hau esparruaren hegoaldeko zerrendan amaitzen dugu. 1912an Can Mangala baratzeek eta Infantaren Ubide historikoak hartzen zuten korridore oso honen gainean —Bloc 11ko nabeen eta Parcerisa kalearen artean— zabaltzen da gaur Can Batlló Parke handia. Belardi zabalekin, oinezkoen bideekin, kirol-guneekin eta mendebaldeko muturreko Baratze Komunitarioarekin, parke honek 1976an jaio eta 2011ko ekainaren hamaikan indarra hartu zuen auzo-aldarrikapena burutzen du. B teklarekin 1912ko panelak, C teklarekin gaur egungoak aktibatu edo desaktibatu ditzakezu, edo nahi duzunean 1912ko bisitara itzuli.',
    },
  },

  gl: {
    // ── VISITA 1912 (12 paradas) ──
    entrada_constitucio: {
      badge: 'Parada 1 / 12 · 1878–1880',
      title: 'Portón da Rúa Constitució: Nace Sobrinos de Juan Batlló',
      keyFacts: [
        '• Xaneiro 1878: Joan Batlló merca 5 mujades da finca Can Mangala',
        '• Marzo 1878: Proxecto do enxeñeiro Juan Antonio Molinero',
        '• Muro perimetral de 2,45 m esixido polo Concello de Sants',
      ],
      speech:
        '__INTRO__ Estamos diante do portón de ferro da Rúa da Constitución. En xaneiro de 1878, o industrial téxtil Joan Batlló —de familia procedente de Olot que xa erguera a fábrica da rúa Urgell— mercou aquí a finca agrícola de Can Mangala. O enxeñeiro Juan Antonio Molinero asinou o proxecto en marzo de 1878, rodeando o recinto con este muro de ladrillo de 2,45 metros. En 1880 a fábrica abriu as súas portas.',
    },
    calle_oceania_tren: {
      badge: 'Parada 2 / 12 · Rúas dos 5 Continentes',
      title: 'Rúa de África, Rúa de Oceanía e Rede de Vagonetas (1912)',
      keyFacts: [
        '• Rúas de 1912: África, Oceanía, Europa, América, Asia e Virxe do Rosario',
        '• Tracción mixta sen faíscas: cabalo de tiro e vagonetas a man',
        '• Pasarela elevada conectando Portaría (#15–17) coa Gran Nave Central',
      ],
      speech:
        'Adiante! Cruzamos a estreita Rúa de África —flanqueada por Portaría e Dirección á dereita e o Gran Almacén de Algodón á esquerda— ata a Rúa de Oceanía, baixo a pasarela metálica elevada. O recinto funciona como unha pequena cidade con rúas bautizadas como os cinco continentes. Para evitar faíscas preto das balas de algodón, aquí dentro non entran locomotoras de carbón: os vagóns arrástranos cabalos de tiro polo anel principal e os obreiros empurran vagonetas a man ata o corredor interior detrás do almacén.',
    },
    nau_central_telares: {
      badge: 'Parada 3 / 12 · Gran Nave Central (#45–53)',
      title: 'Interior da Gran Nave Central de Fiados e Tecidos',
      keyFacts: [
        '• Edificio monumental de 3 plantas e ás laterais (1880)',
        '• Teares mecánicos Lancashire con embarrados aéreos e correas de coiro',
        '• Ata 700 teares e máis dun milleiro de operarios en produción',
      ],
      speech:
        'Entramos no corazón produtivo de Sobrinos de Juan Batlló: a Gran Nave Central de Fiados e Tecidos, erguida en 1880. Observade as longas ringleiras de teares mecánicos Lancashire en movemento: as correas de coiro baixan desde os embarrados xiratorios do teito, mentres os lizos soben e baixan e as lanzadeiras cruzan a urdime de algodón entre columnas de ferro fundido.',
    },
    nau_central_obreras: {
      badge: 'Parada 4 / 12 · Gran Nave Central (Raios X)',
      title: 'As Tecedoras de La Bordeta, Galerías e Lanterna Cenital',
      keyFacts: [
        '• Cadro de persoal maioritariamente feminino de La Bordeta e Sants',
        '• Xornadas de 65 horas semanais e estrita disciplina de campá',
        '• Lanterna cenital de cuberta: luz natural e extracción de calor e borra',
      ],
      speech:
        'Levantamos as cubertas en modo Raios X para contemplar toda a sala de teares e as súas galerías superiores. A forza desta fábrica son sobre todo as mulleres e mozas de La Bordeta e Sants, que atenden varios teares á vez durante xornadas de sesenta e cinco horas semanais ao compás do asubío e da campá. No alto da cuberta, a lanterna acristalada achega luz natural ao centro da nave e evacúa a calor e a borra de algodón.',
    },
    naves_sur_blanqueo: {
      badge: 'Parada 5 / 12 · Naves Sur (#22–31 · Interior)',
      title: 'Naves de Branqueo e Tinguidura: O Ciclo da Auga',
      keyFacts: [
        '• Pías de branqueo xabonoso e baños de tinte anil xunto á Rúa de América',
        '• Abastecemento directo grazas á auga da Canle da Infanta',
        '• Acabado dos famosos xéneros brancos de algodón da casa Batlló',
      ],
      speech:
        'Cruzamos a Rúa de América para entrar nas Naves Sur de Branqueo e Tinguidura. Nada máis saír dos teares, as pezas de algodón cru chegan a estas oito pías de pedra alimentadas directamente con auga da Canle da Infanta. Desde os corredores secos laterais, branqueadores e tinguidoras mergullan e aclaran as teas en baños xabonosos e tintes anil antes de pasar ao secado e á estampación.',
    },
    calderas_chimenea: {
      badge: 'Parada 6 / 12 · Casa de Caldeiras (Quenda de Noite)',
      title: 'Sala de Caldeiras, Máquina de Vapor Corliss e Cheminea (b)',
      keyFacts: [
        '• Dúas caldeiras Lancashire alimentadas con carbón mineral en quenda continua',
        '• Máquina de vapor Corliss con volante de 4 m e dinamo eléctrica',
        '• Cheminea octogonal (b) de 35 m rodeada pola curva en S das vías',
      ],
      speech:
        'Entramos no corazón enerxético da fábrica en quenda de noite: a Casa de Caldeiras, no extremo leste da Rúa de América. Vede os fogueiros botando carbón nas lareiras incandescentes das dúas caldeiras Lancashire. O vapor acciona o pistón e o volante de catro metros que move os embarrados e a dinamo eléctrica, enviando o fume cara á gran cheminea octogonal de trinta e cinco metros, que a vía de vagonetas esquiva coa súa característica curva en S.',
    },
    nau_granvia_estampats: {
      badge: 'Parada 7 / 12 · Nave de Estampados (#55 · 1883)',
      title: 'Nave de Estampación e Aprestos: Bóveda Catalá e Cerchas',
      keyFacts: [
        '• 1883: gran nave xemelga de estampación xunto á Rúa de Asia e Gran Via',
        '• Bóvedas catalás de ladrillo en planta baixa e cerchas Polonceau arriba',
        '• 1888: Medalla de Prata na Exposición Universal de Barcelona',
      ],
      speech:
        'Estamos dentro da gran nave xemelga de Estampación e Aprestos, inaugurada en 1883 xunto á Rúa de Asia. Levantade a vista para apreciar a súa arquitectura: bóvedas catalás de ladrillo sobre columnas de fundición nas crujías laterais e, no alto, as espectaculares cerchas Polonceau de madeira e ferro sostendo a cuberta. Aquí estámpanse os tecidos con cilindros gravados de cobre, sección premiada coa Medalla de Prata na Exposición Universal de 1888.',
    },
    paso_ferroviario_magoria: {
      badge: 'Parada 8 / 12 · Patio Nordés (1912)',
      title: 'Torre da Auga, Subestación e Paso ao Camiño de Ferro',
      keyFacts: [
        '• Único paso ferroviario exterior do plano de 1912 cara á Magòria',
        '• 1912: nova liña de vía métrica Barcelona–Martorell (Est. Magòria)',
        '• Depósito elevado de auga, subestación e almacéns #56–60 ao norte',
      ],
      speech:
        'Saímos ao Patio Nordés, xunto á Torre do Depósito de Auga, a subestación eléctrica e o conxunto de almacéns cincuenta e seis a sesenta. Diante nosa ábrese o único paso ferroviario do muro leste cara ao Camiño de Ferro da Magòria, acabado de inaugurar en 1912. Aquí quedan estacionados os vagóns de carbón e mercadorías da liña exterior para transbordar a carga ás nosas vagonetas interiores.',
    },
    bloc4_dents_de_serra: {
      badge: 'Parada 9 / 12 · Naves en Sheds (#63 · Interior)',
      title: 'Nave de Teceduría en Dentes de Serra (Sheds)',
      keyFacts: [
        '• Cubertas en dentes de serra (sheds): luz cenital norte sen sombras',
        '• Planta baixa diáfana de 6 crujías continuas de teares de algodón',
        '• Conectada á Rúa de Europa e aos depósitos norte #62',
      ],
      speech:
        'Entramos agora na nave de cubertas en dentes de serra ou sheds, situada ao norte da Rúa de Europa. Levantade a ollada cara aos lucernarios orientados ao norte: este enxeñoso sistema inglés deixa entrar luz natural constante e sen cegamentos durante todo o día, imprescindible para que as tecedoras detecten calquera rotura nos fíos máis finos do algodón.',
    },
    bloc11_interior: {
      badge: 'Parada 10 / 12 · Gran Almacén de Algodón (#62)',
      title: 'Almacén de Algodón, Clasificación e Corredor Ferroviario 12\'',
      keyFacts: [
        '• Nave de dúas plantas entre Rúa de África, Oceanía e o corredor 12\'',
        '• Recepción de balas de algodón en rama chegadas en carros desde o porto',
        '• Clasificación, dobrado e expedición de pezas rematadas',
      ],
      speech:
        'Entramos no Gran Almacén de Algodón e Expedición, a nave número sesenta e dous situada entre a Rúa de África e a Rúa de Oceanía. Aquí empíllanse as grandes balas de algodón en rama que chegan en carros desde o porto pola Rúa da Constitución, e nestas mesas revísanse e dóbranse as pezas acabadas. Xusto detrás do seu muro oeste discorre o estreito corredor interior doce prima por onde soben as vagonetas empurradas a man.',
    },
    calle_europa_memoria: {
      badge: 'Parada 11 / 12 · Rúa de Europa e Obradoiros Norte',
      title: 'Rúa de Europa, Nave de Repaso (#8–11) e Virxe do Rosario',
      keyFacts: [
        '• Rúa de Europa: arteria interior entre a Nave Central e o sector norte',
        '• Nave de Repaso (#8–11, 1902): revisión de teas e empaquetado',
        '• Rúa da Virxe do Rosario: obradoiros de carpintaría e mecánica (#1–7\')',
      ],
      speech:
        'Saímos á estreita Rúa de Europa, arteria interior que une a Rúa de Oceanía coa Rúa de Asia. Á nosa dereita érguese a Nave de Repaso e Clasificación, levantada en 1902, onde as operarias revisan cada metro de tecido; e máis ao norte, ao longo da Rúa da Virxe do Rosario, alíñanse os pequenos obradoiros compartimentados de carpintaría, forxa, reparación de teares e almacéns de recambios.',
    },
    canal_infanta_horts: {
      badge: 'Parada 12 / 12 · Paseo Sur e Canle da Infanta (1820)',
      title: 'Paseo Sur, Hortas de Can Mangala e Canle da Infanta',
      keyFacts: [
        '• 1820: a Canle da Infanta (17 km desde o Llobregat) trouxo a auga',
        '• Hortas de Can Mangala regadas na franxa sur do recinto (plano 1912)',
        '• Auga esencial para caldeiras de vapor, branqueo e tinguidura',
      ],
      speech:
        'Rematamos o noso percorrido pola fábrica de 1912 xunto á orixe de todo: o Paseo Sur, as hortas de Can Mangala e a Canle da Infanta, construída en 1820 desde o Llobregat. Sen esta corrente de auga constante, Joan Batlló nunca podería instalar aquí as súas caldeiras de vapor nin as súas naves de branqueo. Agora podes explorar libremente cada rúa e nave de 1912, levantar os tellados coa tecla T ou cambiar á visita de Can Batlló Hoxe para descubrir que hai actualmente en cada edificio.',
    },
    // ── VISITA ACTUAL / 11J 2011 (10 paradas) ──
    actual_11j_porton: {
      badge: 'Parada 1 / 10 · 11 de Xuño de 2011',
      title: 'C/ Constitució 19: O «Tic-Tac» e a Recuperación do 11X',
      keyFacts: [
        '• 1976: o PGM xa cualificaba Can Batlló como parque e equipamentos',
        '• 2009–2011: campaña veciñal «Tic-Tac Can Batlló» tras 35 anos de espera',
        '• 11 de xuño de 2011: entrada veciñal e nacemento do C/ de l\'Onze de Juny',
      ],
      speech:
        '__INTRO__ Estamos diante do acceso histórico da Rúa da Constitución. Cando a gran fábrica téxtil pechou en 1964, o recinto fragmentouse en pequenos obradoiros. En 1976 o Plan Xeral Metropolitano prometeu aquí un gran parque e equipamentos públicos, pero pasaron trinta e cinco anos de bloqueos e promesas incumpridas. Ante a espera, a Comissió de Veïns de la Bordeta lanzou a conta atrás «Tic-Tac Can Batlló»: se non comezaban as obras, o barrio entraría o once de xuño de dous mil once. Aquel sábado histórico centos de veciños entraron por primeira vez, abriron o recinto á cidade, inauguraron o Carrer de l\'Onze de Juny e lograron a cesión do Bloc 11 para xestión comunitaria.',
    },
    actual_zona_juego: {
      badge: 'Parada 2 / 10 · Antigo Bloc 12 (Exterior Oeste)',
      title: 'Superárea de Xogo Infantil (La Batllona · Antigo Bloc 12)',
      keyFacts: [
        '• Situada xusto fóra do portón de 1912 (ampliación posterior: Bloc 12)',
        '• Máis de 1.000 m² de xogo ao aire libre inaugurados en 2023',
        '• Torre de 9 m, tobogán de 11 m e xogos inclusivos e accesibles',
      ],
      speech:
        'Fixádevos ben neste espazo situado xusto no exterior do portón orixinal de 1912, sobre a parcela onde no plano antigo figuraba a fábrica de curtidos contigua e onde décadas despois se construíu o Bloc 12. Hoxe érguese aquí a Superárea de Xogo Infantil de Can Batlló, inaugurada en 2023: máis de mil metros cadrados ao aire libre encaixados entre os muros perimetrais conservados do antigo Bloc 12, cunha gran torre de xogos de nove metros de altura, tobogáns cubertos e elementos inclusivos para todas as idades.',
    },
    actual_bloc11_bar: {
      badge: 'Parada 3 / 10 · Bloc 11 (Á Oeste · Planta Baixa)',
      title: 'Bloc 11: O Bar Comunitario de Can Batlló',
      keyFacts: [
        '• Antigo Almacén de Algodón #62 (1912) → primeiro edificio cedido o 11X',
        '• Bar Comunitario en planta baixa: corazón social de asembleas e actos',
        '• Financiamento colectivo para soster actividades e proxectos do recinto',
      ],
      speech:
        'Entramos no edificio que o cambiou todo o once de xuño de dous mil once: o que en 1912 era o Gran Almacén de Algodón número sesenta e dous é hoxe a á oeste do Bloc 11, o primeiro espazo recuperado pola veciñanza. Aquí, na planta baixa, funciona o Bar Comunitario de Can Batlló: un punto de encontro aberto ao barrio e xestionado colectivamente que acolle asembleas, charlas, concertos e ceas populares, e axuda a autofinanciar a vida cultural do espazo.',
    },
    actual_bloc11_biblioteca: {
      badge: 'Parada 4 / 10 · Bloc 11 (Á Oeste · Plantas e Salas)',
      title: 'Bloc 11: A Biblioteca Popular Josep Pons e Comisións',
      keyFacts: [
        '• Biblioteca Popular Josep Pons: nacida o mesmo 11 de xuño de 2011',
        '• Erguida con decenas de miles de libros doados pola veciñanza',
        '• Comparte o Bloc 11 co auditorio, rocódromo, imprenta e obradoiros',
      ],
      speech:
        'Desde a antiga Rúa de Oceanía contemplamos ao completo a á oeste do Bloc 11. Xusto aquí naceu o mesmo once de xuño de dous mil once a Biblioteca Popular Josep Pons, bautizada en homenaxe a un histórico activista de Sants. Montouse desde cero con andeis construídos por voluntarios e miles de libros doados polas familias do barrio, e hoxe convive dentro do Bloc 11 co auditorio, o rocódromo, a imprenta colectiva, a sala infantil e as distintas comisións autoxestionadas.',
    },
    actual_bloc11_ala_sur: {
      badge: 'Parada 5 / 10 · Bloc 11 (Á Sur en forma de L)',
      title: 'O Bloc 11 en «L»: Obradoiros Veciñais ata a Cheminea',
      keyFacts: [
        '• Na actualidade, «Bloc 11» designa toda a L continua ata a cheminea',
        '• Antigas Naves Sur de Branqueo (#22–31) entre o Bloc 8 e o Parque',
        '• Alberga carpintaría, obradoiro de bicis, artes escénicas e proxectos',
      ],
      speech:
        'Seguimos avanzando pola antiga Rúa de América, xusto entre a Gran Nave Central e as naves do sur. Hoxe no barrio chámase Bloc 11 a toda esta gran ele continua que baixa desde o Bar e a Biblioteca, dobra pola esquina suroeste e percorre todas estas antigas naves de branqueo ata chegar á gran cheminea de trinta e cinco metros. Onde antes había tinas de anil e lixivia hoxe funcionan obradoiros comunitarios de carpintaría, mobilidade e bicicletas, artes escénicas, cervexa artesá e creación colectiva.',
    },
    actual_bloc2_salvador_segui: {
      badge: 'Parada 6 / 10 · Bloc 2 (Antiga Nave Norte #8–11)',
      title: 'Bloc 2: Fundació Salvador Seguí e Memoria Obreira',
      keyFacts: [
        '• Antiga Nave de Repaso (#8–11, 1902) → actual Bloc 2 de Can Batlló',
        '• Fundació Salvador Seguí (Bloc 2, local 8): arquivo e memoria libertaria',
        '• Sede de entidades do barrio, crianza compartida e economía solidaria',
      ],
      speech:
        'Cruzamos agora cara á fachada norte, na antiga Rúa de Europa. Esta nave alongada de 1902, onde as operarias revisaban as teas, corresponde ao actual Bloc 2 de Can Batlló. Aquí, concretamente no Bloc 2, local oito, ten a súa sede a Fundació Salvador Seguí, centro de estudos libertarios dedicado a preservar a memoria histórica do movemento obreiro e o anarcosindicalismo —en homenaxe ao Noi del Sucre— xunto a outras entidades veciñais e proxectos comunitarios de La Bordeta.',
    },
    actual_bloc4_bloc4bcn: {
      badge: 'Parada 7 / 10 · Bloc 4 (Antigos Sheds #63)',
      title: 'Bloc 4: BLOC4BCN, Polo Cooperativo e Economía Social',
      keyFacts: [
        '• Antigas Naves en Sheds (#63) con cubertas en dentes de serra',
        '• BLOC4BCN: 4.500 m² dedicados á Economía Social e Solidaria (ESS)',
        '• Incubadora de cooperativas, aulas de formación, cotraballo e auditorio',
      ],
      speech:
        'Entramos baixo as icónicas cubertas en dentes de serra orientadas ao norte. Estas antigas naves de tecidos en sheds de 1912 foron rehabilitadas como o Bloc 4 para acoller BLOC4BCN, un gran polo cooperativo de catro mil cincocentos metros cadrados de referencia en Cataluña e Europa para a Economía Social e Solidaria. O espazo ofrece acompañamento a novas cooperativas, salas de cotraballo, aulas de formación e unha gran sala de actos aberta á cidadanía.',
    },
    actual_bloc7_emav: {
      badge: 'Parada 8 / 10 · Bloc 7 (Gran Via 173 · Nave #55)',
      title: 'Bloc 7: A EMAV (Escola de Medios Audiovisuais)',
      keyFacts: [
        '• Antiga Nave de Estampación e Aprestos (#55) xunto á Gran Via',
        '• Actual Bloc 7: sede pública da EMAV (cine, TV, son e fotografía)',
        '• Rehabilitación conservando bóvedas catalás e cerchas históricas',
      ],
      speech:
        'Chegamos á fachada de Gran Via, no interior da antiga Nave de Estampación número cincuenta e cinco, hoxe convertida no Bloc 7 e sede da EMAV, a Escola de Medios Audiovisuais de Barcelona. A súa rehabilitación foi clave para abrir Can Batlló cara á Gran Via, integrando platós de televisión, estudos de son, aulas de montaxe e auditorio baixo estas mesmas bóvedas catalás de ladrillo e cerchas históricas de madeira e ferro. Como curiosidade, a coñecida torre cadrada de ladrillo que hoxe coroa a EMAV engadiuse despois de 1930, por iso non aparece nesta maqueta fiel a 1912.',
    },
    actual_bloc8_arxiu: {
      badge: 'Parada 9 / 10 · Bloc 8 (Gran Nave Central · BCIL)',
      title: 'Bloc 8: O Futuro Arquivo Histórico / Arxiu de la Ciutat',
      keyFacts: [
        '• Gran Nave Central de 1880 protexida como Ben Cultural (BCIL)',
        '• Futuro Arxiu de la Ciutat (Arquivo Histórico Municipal · proxecto «Àgora»)',
        '• Reunirá >50 km de documentos, fotos e planos hoxe dispersos en >20 sedes',
      ],
      speech:
        'Entramos no edificio máis monumental de todo o complexo: a Gran Nave Central de 1880, protexida como Ben Cultural de Interese Local e coñecida hoxe como o Bloc 8. Tras acoller proxectos de economía cooperativa como Coòpolis, o Bloc 8 é o edificio elixido para albergar o futuro Arquivo Histórico Municipal —o gran Arxiu de la Ciutat de Barcelona— mediante o proxecto arquitectónico Àgora. Baixo estas fachadas de ladrillo e o seu gran atrio interior reuniranse máis de cincuenta quilómetros de documentos históricos, planos e fotografías hoxe repartidos por máis de vinte centros, xunto con salas de consulta, exposicións e un auditorio aberto ao barrio.',
    },
    actual_parc_can_batllo: {
      badge: 'Parada 10 / 10 · Franxa Sur (Hortas e Canle → Parque)',
      title: 'O Parc de Can Batlló: O Pulmón Verde Reivindicado desde 1976',
      keyFacts: [
        '• Construído sobre as antigas Hortas de Can Mangala e a Canle da Infanta',
        '• Gran pulmón verde con prados, arboredo, pistas deportivas e Horta Comunitaria',
        '• Culmina a reivindicación veciñal iniciada co PGM de 1976 e o 11X',
      ],
      speech:
        'Rematamos este percorrido na franxa sur do recinto. Sobre todo este corredor que en 1912 ocupaban as Hortas de Can Mangala e a histórica Canle da Infanta —entre as naves do Bloc 11 e a rúa Parcerisa— esténdese hoxe o gran Parc de Can Batlló. Con amplos prados, camiños peonís, zonas deportivas e a Horta Comunitaria no extremo oeste, este parque culmina por fin a reivindicación veciñal que naceu en 1976 e cobrou forza o once de xuño de dous mil once. Podes activar ou desactivar os paneis de 1912 coa tecla B, os actuais coa tecla C, ou volver á visita de 1912 cando queiras.',
    },
  },

  en: {
    // ── 1912 TOUR (12 stops) ──
    entrada_constitucio: {
      badge: 'Stop 1 / 12 · 1878–1880',
      title: 'C/ Constitució Gate: The Birth of Sobrinos de Juan Batlló',
      keyFacts: [
        '• January 1878: Joan Batlló buys 5 mujades of the Can Mangala estate',
        '• March 1878: Architectural plan signed by engineer Juan Antonio Molinero',
        '• 2.45 m brick perimeter wall mandated by the Sants Town Council',
      ],
      speech:
        '__INTRO__ We stand before the iron gate on Carrer de la Constitució. In January 1878, textile industrialist Joan Batlló —whose family came from Olot and had already built the factory on Carrer d\'Urgell— bought the Can Mangala farmland here. Engineer Juan Antonio Molinero signed the blueprint in March 1878, enclosing the site with this 2.45-metre brick wall. The factory opened its gates in 1880.',
    },
    calle_oceania_tren: {
      badge: 'Stop 2 / 12 · Streets of the 5 Continents',
      title: 'Africa Street, Oceania Street & Internal Rail Network (1912)',
      keyFacts: [
        '• 1912 streets: Africa, Oceania, Europe, America, Asia & Virgen del Rosario',
        '• Spark-free mixed traction: draft horse & hand-pushed Decauville carts',
        '• Raised iron footbridge linking Gatehouse (#15–17) and Central Hall',
      ],
      speech:
        'Come inside! We cross narrow Africa Street —flanked by the Gatehouse and Offices on the right and the Cotton Warehouse on the left— onto Oceania Street beneath the elevated iron footbridge. The complex works like a miniature city whose lanes are named after the five continents. To avoid sparks near raw cotton bales, steam locomotives never enter here: draft horses pull flatbed wagons along the main loop while workers push handcarts down the narrow lane behind the warehouse.',
    },
    nau_central_telares: {
      badge: 'Stop 3 / 12 · Grand Central Hall (#45–53)',
      title: 'Inside the Grand Central Spinning & Weaving Hall',
      keyFacts: [
        '• Monumental 3-storey hall with side wings built in 1880',
        '• Lancashire power looms driven by overhead shafts and leather belts',
        '• Up to 700 looms and over a thousand workers in full production',
      ],
      speech:
        'We step into the productive heart of Sobrinos de Juan Batlló: the Grand Central Spinning and Weaving Hall, erected in 1880. Look down the long rows of Lancashire power looms in motion: leather drive belts descend from the spinning overhead line shafts while heddles rise and fall and wooden shuttles shoot across the cotton warp between cast-iron columns.',
    },
    nau_central_obreras: {
      badge: 'Stop 4 / 12 · Grand Central Hall (X-Ray View)',
      title: 'The Weavers of La Bordeta, Galleries & Clerestory Lantern',
      keyFacts: [
        '• Predominantly female workforce from La Bordeta and Sants',
        '• 65-hour workweeks governed by the factory whistle and bell',
        '• Roof clerestory lantern bringing daylight and venting heat & lint',
      ],
      speech:
        'We have lifted the roofs in X-Ray mode to take in the entire weaving hall and its upper galleries. The backbone of this factory is made up mainly of women and young girls from La Bordeta and Sants, tending several looms at once across sixty-five-hour weeks paced by the whistle and bell. High on the ridge, the glazed roof lantern floods the nave with natural daylight while venting heat and cotton lint.',
    },
    naves_sur_blanqueo: {
      badge: 'Stop 5 / 12 · South Halls (#22–31 · Interior)',
      title: 'Bleaching & Dyeing Halls: The Water Cycle',
      keyFacts: [
        '• Soap bleaching vats and indigo dye baths beside America Street',
        '• Direct water supply drawn from the Canal de la Infanta',
        '• Finishing of the famous white cotton fabrics of Casa Batlló',
      ],
      speech:
        'We cross America Street into the South Bleaching and Dyeing Halls. Straight off the looms, raw cotton lengths reach these eight stone vats fed directly by water from the Canal de la Infanta. Standing along the dry side walkways, bleachers and dyers dip and rinse the cloth in soap baths and deep indigo vats before sending it on to drying and printing.',
    },
    calderas_chimenea: {
      badge: 'Stop 6 / 12 · Boiler House (Night Shift)',
      title: 'Boiler Room, Corliss Steam Engine & 35 m Chimney (b)',
      keyFacts: [
        '• Two coal-fired Lancashire boilers running on continuous shifts',
        '• Corliss steam engine with 4 m flywheel and electric dynamo',
        '• 35 m octagonal brick chimney (b) dodged by the S-curve track',
      ],
      speech:
        'We enter the powerhouse of the mill during the night shift: the Boiler House at the eastern end of America Street. Watch the stokers shovelling coal into the glowing furnaces of the two Lancashire boilers. Steam drives the piston and four-metre flywheel powering the overhead shafts and electric dynamo, sending exhaust smoke up the thirty-five-metre octagonal chimney, which the rail line neatly dodges with its distinctive S-curve.',
    },
    nau_granvia_estampats: {
      badge: 'Stop 7 / 12 · Printing Hall (#55 · 1883)',
      title: 'Printing & Finishing Hall: Catalan Vaults & Polonceau Trusses',
      keyFacts: [
        '• 1883: twin printing hall along Asia Street and Gran Via',
        '• Catalan brick vaults on the ground floor & Polonceau trusses above',
        '• 1888: Silver Medal at the Barcelona Universal Exposition',
      ],
      speech:
        'We are inside the grand twin Printing and Finishing Hall, inaugurated in 1883 beside Asia Street. Look up to admire its historic ceilings: shallow Catalan brick vaults resting on cast-iron columns in the side aisles, and spectacular timber-and-iron Polonceau trusses supporting the roof high above. Here cotton fabrics are printed with engraved copper rollers, a craft awarded the Silver Medal at the 1888 Barcelona Universal Exposition.',
    },
    paso_ferroviario_magoria: {
      badge: 'Stop 8 / 12 · Northeast Yard (1912)',
      title: 'Water Tower, Substation & Magòria Railway Gate',
      keyFacts: [
        '• Only exterior rail exit on the 1912 plan linking to Magòria',
        '• 1912: new metre-gauge Barcelona–Martorell railway line (Magòria Stn.)',
        '• Elevated water tank, substation and warehouses #56–60 to the north',
      ],
      speech:
        'We step out into the Northeast Yard beside the Water Tower, the electrical substation and warehouses fifty-six through sixty. Right ahead lies the sole railway gateway through the eastern wall connecting to the Magòria railway line, newly opened in 1912. Coal and freight wagons from the main line wait on the siding outside to transship cargo onto our internal factory carts.',
    },
    bloc4_dents_de_serra: {
      badge: 'Stop 9 / 12 · Shed Halls (#63 · Interior)',
      title: 'Sawtooth Roof Weaving Sheds',
      keyFacts: [
        '• Sawtooth (shed) roofs: shadow-free north zenithal daylight',
        '• Open ground floor with 6 continuous bays of cotton looms',
        '• Linked directly to Europe Street and northern stores #62',
      ],
      speech:
        'Now we step into the sawtooth weaving sheds just north of Europe Street. Look up at the north-facing roof skylights: this ingenious English design brings even, glare-free natural light throughout the entire workday, allowing weavers to spot the slightest snapped thread in fine cotton cloth.',
    },
    bloc11_interior: {
      badge: 'Stop 10 / 12 · Grand Cotton Warehouse (#62)',
      title: 'Cotton Warehouse, Sorting & Rail Corridor 12\'',
      keyFacts: [
        '• Two-storey hall between Africa Street, Oceania Street and lane 12\'',
        '• Intake of raw cotton bales arriving by cart from Barcelona port',
        '• Inspection, folding and dispatch of finished textile bolts',
      ],
      speech:
        'We enter the Grand Cotton Warehouse and Dispatch Hall, building number sixty-two standing between Africa Street and Oceania Street. Towering bales of raw cotton arriving by cart from the port along Carrer de la Constitució are stacked here, while finished cloth is inspected and folded on these long tables. Right behind its western wall runs narrow corridor twelve-prime, where hand-pushed carts haul goods northward.',
    },
    calle_europa_memoria: {
      badge: 'Stop 11 / 12 · Europe Street & North Workshops',
      title: 'Europe Street, Inspection Hall (#8–11) & Virgen del Rosario',
      keyFacts: [
        '• Europe Street: inner spine linking Oceania Street and Asia Street',
        '• Inspection Hall (#8–11, 1902): cloth grading and packaging',
        '• Virgen del Rosario Street: carpentry & machine shops (#1–7\')',
      ],
      speech:
        'We walk out onto narrow Europe Street, the internal artery connecting Oceania Street and Asia Street. To our right rises the 1902 Inspection and Grading Hall where workers check every metre of woven cloth; further north along Virgen del Rosario Street stand the compartmentalised carpentry, blacksmith, loom-repair and spare-parts workshops.',
    },
    canal_infanta_horts: {
      badge: 'Stop 12 / 12 · South Promenade & Canal de la Infanta (1820)',
      title: 'South Promenade, Can Mangala Orchards & Canal de la Infanta',
      keyFacts: [
        '• 1820: the 17 km Canal de la Infanta brought Llobregat river water here',
        '• Irrigated Can Mangala orchards along the southern strip (1912 plan)',
        '• Essential water supply for steam boilers, bleaching and dyeing',
      ],
      speech:
        'We conclude our 1912 factory tour where it all began: the South Promenade, the Can Mangala orchards and the Canal de la Infanta, engineered in 1820 from the Llobregat river. Without this steady flow of water, Joan Batlló could never have run his steam boilers or bleaching halls here. You can now explore every 1912 lane and hall freely, lift the roofs with the T key, or switch to the Can Batlló Today tour to discover what occupies each building now.',
    },
    // ── TODAY / 11 JUNE 2011 TOUR (10 stops) ──
    actual_11j_porton: {
      badge: 'Stop 1 / 10 · 11 June 2011',
      title: 'C/ Constitució 19: "Tic-Tac" & the 11 June 2011 Takeover',
      keyFacts: [
        '• 1976: Metropolitan Plan already zoned Can Batlló for parks & facilities',
        '• 2009–2011: "Tic-Tac Can Batlló" campaign after 35 years of waiting',
        '• 11 June 2011: community entry & birth of Carrer de l\'Onze de Juny',
      ],
      speech:
        '__INTRO__ We stand at the historic entrance on Carrer de la Constitució. After the great textile mill closed in 1964, the site was subdivided into small workshops. In 1976 Barcelona\'s Metropolitan Plan promised a major park and public facilities here, yet thirty-five years passed amid delays and broken promises. Tired of waiting, La Bordeta\'s neighbourhood committee launched the "Tic-Tac Can Batlló" countdown: if works did not start, residents would walk in on 11 June 2011. On that historic Saturday hundreds of neighbours entered for the first time, opened the walled compound to the city, named the entrance Carrer de l\'Onze de Juny, and secured Bloc 11 for community self-management.',
    },
    actual_zona_juego: {
      badge: 'Stop 2 / 10 · Former Bloc 12 (Outside West Gate)',
      title: 'Children\'s Super-Playground (La Batllona · Former Bloc 12)',
      keyFacts: [
        '• Located right outside the 1912 gate (later post-1912 Bloc 12 plot)',
        '• Over 1,000 m² open-air playground inaugurated in 2023',
        '• 9 m play tower, 11 m slide and fully inclusive accessible features',
      ],
      speech:
        'Look closely at this area just outside the original 1912 iron gate, on the plot where an adjacent tannery stood in 1912 and where Bloc 12 was built decades later. Today this is the Can Batlló Children\'s Super-Playground, opened in 2023: over one thousand square metres of open-air play framed by the preserved brick walls of former Bloc 12, featuring an iconic nine-metre tower, covered slides and inclusive equipment for all ages.',
    },
    actual_bloc11_bar: {
      badge: 'Stop 3 / 10 · Bloc 11 (West Wing · Ground Floor)',
      title: 'Bloc 11: The Can Batlló Community Bar',
      keyFacts: [
        '• Former Cotton Warehouse #62 (1912) → first hall handed over on 11J',
        '• Ground-floor Community Bar: social heart of assemblies & events',
        '• Collectively run to help sustain cultural and neighbourhood projects',
      ],
      speech:
        'We step inside the building that changed everything on 11 June 2011: what was the Grand Cotton Warehouse number sixty-two in 1912 is now the west wing of Bloc 11, the first space reclaimed by residents. Here on the ground floor runs the Can Batlló Community Bar, a collectively managed neighbourhood hub hosting assemblies, talks, concerts and popular dinners while helping self-fund the complex\'s cultural life.',
    },
    actual_bloc11_biblioteca: {
      badge: 'Stop 4 / 10 · Bloc 11 (West Wing · Upper Floors)',
      title: 'Bloc 11: Josep Pons Popular Library & Community Commissions',
      keyFacts: [
        '• Josep Pons Popular Library: founded on 11 June 2011 itself',
        '• Built from scratch with tens of thousands of neighbour-donated books',
        '• Shares Bloc 11 with the auditorium, climbing wall, print shop & rooms',
      ],
      speech:
        'From old Oceania Street we take in the entire west wing of Bloc 11. Right here on 11 June 2011 itself, the Josep Pons Popular Library was born, named in honour of a beloved Sants activist. Built from scratch with volunteer-made shelves and thousands of books donated by local families, it now shares Bloc 11 with the auditorium, climbing wall, collective print shop, children\'s room and self-managed commissions.',
    },
    actual_bloc11_ala_sur: {
      badge: 'Stop 5 / 10 · Bloc 11 (L-Shaped South Wing)',
      title: 'The L-Shaped Bloc 11: Community Workshops to the Chimney',
      keyFacts: [
        '• Today "Bloc 11" spans the entire continuous L-shape up to the chimney',
        '• Former South Bleaching Halls (#22–31) between Bloc 8 and the Park',
        '• Houses carpentry, bike workshop, performing arts and local projects',
      ],
      speech:
        'We continue down old America Street between the Central Hall and the southern buildings. Today local residents use the name Bloc 11 for this entire continuous L-shape running down from the Bar and Library, turning the southwest corner and stretching all the way along these former bleaching halls to the thirty-five-metre chimney. Where soap and indigo vats once stood, you now find community carpentry, bicycle and mobility workshops, performing arts, craft brewing and collective studios.',
    },
    actual_bloc2_salvador_segui: {
      badge: 'Stop 6 / 10 · Bloc 2 (Former North Hall #8–11)',
      title: 'Bloc 2: Fundació Salvador Seguí & Labour Memory',
      keyFacts: [
        '• Former 1902 Inspection Hall (#8–11) → today\'s Bloc 2 of Can Batlló',
        '• Fundació Salvador Seguí (Bloc 2, unit 8): libertarian history archive',
        '• Home to neighbourhood associations, family spaces & solidarity groups',
      ],
      speech:
        'Now we cross to the northern side on old Europe Street. This elongated 1902 hall, where workers once inspected woven cloth, is today\'s Bloc 2 of Can Batlló. Here —specifically in Bloc 2, unit eight— sits the Fundació Salvador Seguí, a libertarian research centre dedicated to preserving the historical memory of the labour movement and anarcho-syndicalism in tribute to "El Noi del Sucre", alongside local associations and neighbourhood initiatives.',
    },
    actual_bloc4_bloc4bcn: {
      badge: 'Stop 7 / 10 · Bloc 4 (Former Sheds #63)',
      title: 'Bloc 4: BLOC4BCN, Cooperative Hub & Social Economy',
      keyFacts: [
        '• Former sawtooth weaving sheds (#63) bathed in north daylight',
        '• BLOC4BCN: 4,500 m² hub for the Social & Solidarity Economy (SSE)',
        '• Cooperative incubator, training rooms, coworking and auditorium',
      ],
      speech:
        'We enter beneath the iconic north-facing sawtooth roofs. These former 1912 weaving sheds have been restored as Bloc 4 to house BLOC4BCN, a four-thousand-five-hundred-square-metre cooperative hub and a European benchmark for the Social and Solidarity Economy. It provides support for emerging cooperatives, coworking areas, training classrooms and a public assembly hall.',
    },
    actual_bloc7_emav: {
      badge: 'Stop 8 / 10 · Bloc 7 (Gran Via 173 · Hall #55)',
      title: 'Bloc 7: EMAV (Barcelona School of Audiovisual Media)',
      keyFacts: [
        '• Former Printing & Finishing Hall (#55) facing Gran Via',
        '• Today\'s Bloc 7: public headquarters of EMAV (film, TV, sound & photo)',
        '• Restored preserving its Catalan brick vaults and historic roof trusses',
      ],
      speech:
        'We arrive along Gran Via inside former Printing Hall number fifty-five, now transformed into Bloc 7 and home to EMAV, Barcelona\'s public School of Audiovisual Media. Its restoration was pivotal in opening Can Batlló toward Gran Via, fitting television studios, sound stages, editing suites and an auditorium beneath these very Catalan brick vaults and historic timber-and-iron trusses. As an architectural note, the square brick tower that tops EMAV today was added after 1930, which is why it does not appear in this faithful 1912 model.',
    },
    actual_bloc8_arxiu: {
      badge: 'Stop 9 / 10 · Bloc 8 (Grand Central Hall · BCIL)',
      title: 'Bloc 8: The Future Municipal Historical Archive (Arxiu de la Ciutat)',
      keyFacts: [
        '• 1880 Grand Central Hall listed as Local Cultural Heritage (BCIL)',
        '• Future Arxiu de la Ciutat (Barcelona Municipal Archive · "Àgora" project)',
        '• Will unify >50 km of documents, maps & photos from over 20 sites',
      ],
      speech:
        'We enter the most monumental building on the entire site: the 1880 Grand Central Hall, listed as Local Cultural Heritage and known today as Bloc 8. After hosting cooperative projects such as Coòpolis, Bloc 8 has been chosen to become Barcelona\'s future Municipal Historical Archive —the great Arxiu de la Ciutat— under the winning "Àgora" architectural design. Behind these brick facades and its central atrium it will bring together over fifty kilometres of historical records, maps and photographs currently scattered across more than twenty sites, alongside reading rooms, exhibition galleries and a neighbourhood auditorium.',
    },
    actual_parc_can_batllo: {
      badge: 'Stop 10 / 10 · South Strip (Orchards & Canal → Park)',
      title: 'Parc de Can Batlló: The Green Lung Claimed Since 1976',
      keyFacts: [
        '• Built across the former Can Mangala orchards and Canal de la Infanta',
        '• Expansive lawns, trees, sports courts and the Community Garden',
        '• Fulfils the neighbourhood green-space demand dating back to 1976 & 11J',
      ],
      speech:
        'We end this tour along the southern edge of the grounds. Across this entire green strip once occupied by the Can Mangala orchards and the historic Canal de la Infanta —between Bloc 11 and Carrer Parcerisa— now stretches the expansive Parc de Can Batlló. With open lawns, pedestrian paths, sports areas and the Community Garden at the western corner, this park finally fulfils the neighbourhood demand born in 1976 and catalysed on 11 June 2011. You can toggle the 1912 panels with B, today\'s panels with C, or switch back to the 1912 tour anytime.',
    },
  },
};

export function getUiStrings(lang) {
  return UI_STRINGS[lang] || UI_STRINGS.es;
}

export function getLocalizedGuide(baseGuide, lang) {
  const override = GUIDE_I18N[lang]?.[baseGuide.id];
  if (!override) return baseGuide;
  return { ...baseGuide, ...override };
}

export function getLocalizedStop(baseStop, lang) {
  const tr = STOP_TRANSLATIONS[lang]?.[baseStop.id];
  if (!tr) return baseStop;
  return {
    ...baseStop,
    badge: tr.badge,
    title: tr.title,
    keyFacts: tr.keyFacts,
    speech: tr.speech,
  };
}

export function pickBestVoice(langCode) {
  if (!('speechSynthesis' in window)) return null;
  const meta = LANG_MAP[langCode] || LANG_MAP.es;
  const voices = window.speechSynthesis.getVoices() || [];
  for (const pref of meta.prefixes) {
    const exact = voices.find((v) => v.lang && v.lang.toLowerCase() === pref);
    if (exact) return exact;
    const partial = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(pref));
    if (partial) return partial;
  }
  return null;
}
