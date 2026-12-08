/**
 * Visita Guiada Interactiva con Personaje 3D (Maestro Joan o Laia),
 * Narración en Voz (Web Speech API es-ES) y Cartel Flotante 3D para Meta Quest VR.
 *
 * 10 paradas documentadas en el «Inventari de Can Batlló» (LaCol / Secretariat d'Entitats
 * de Sants, Hostafrancs i la Bordeta, 2013), plano histórico 1912 (escala 1:500) y archivo municipal.
 */

import * as THREE from 'three';
import {
  LANG_MAP,
  getUiStrings,
  getLocalizedGuide,
  getLocalizedStop,
  pickBestVoice,
} from './tour_i18n.js';

export const GUIDES = {
  joan: {
    id: 'joan',
    name: 'Maestro Joan',
    panelTitle: 'Maestro Joan · Encargado de Telares (1912)',
    panelTitleActual: 'Joan · Vecino de La Bordeta y Memoria del 11J',
    gender: 'male',
    pitch: 0.90,
    rate: 0.98,
    welcomeIntro:
      '¡Bienvenidos a Sobrinos de Juan Batlló! Soy Joan, encargado de telares de esta fábrica en La Bordeta, y hoy os voy a acompañar por nuestra ciudad fabril en pleno año 1912.',
    welcomeIntroActual:
      '¡Bienvenidos al Can Batlló de hoy! Soy Joan, vecino de toda la vida de La Bordeta. Vamos a recorrer sobre estas mismas naves de 1912 cómo el barrio recuperó la fábrica el 11 de junio de 2011 y qué vida tiene hoy cada edificio.'
  },
  laia: {
    id: 'laia',
    name: 'Laia',
    panelTitle: 'Laia · Arquitecta e Historiadora Industrial',
    panelTitleActual: 'Laia · Arquitecta · Transformación de Can Batlló',
    gender: 'female',
    pitch: 1.08,
    rate: 1.00,
    welcomeIntro:
      '¡Hola y bienvenidos a la fábrica de Sobrinos de Juan Batlló! Soy Laia, historiadora de la arquitectura industrial. Recorreremos el complejo tal como funcionaba en 1912 según el plano original a escala 1:500.',
    welcomeIntroActual:
      '¡Hola y bienvenidos a esta visita de contraste! Soy Laia, arquitecta urbanista. Usando la maqueta de 1912 como mapa, vamos a descubrir la historia del 11 de junio de 2011 y los usos actuales y futuros de cada bloc de Can Batlló.'
  }
};

export const TOUR_STOPS = [
  {
    id: 'entrada_constitucio',
    badge: 'Parada 1 / 12 · 1878–1880',
    title: 'Portón de C/ Constitución: Nace Sobrinos de Juan Batlló',
    guidePos: [-98.5, 0.0, 2.8],
    visitorPos: [-107.0, 0.0, 3.2],
    visitorYaw: -Math.PI / 2,
    openMainGate: false,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• Enero 1878: Joan Batlló compra 5 mujades de la finca Can Mangala',
      '• Marzo 1878: Proyecto del ingeniero Juan Antonio Molinero',
      '• Muro perimetral de 2,45 m exigido por el Ayuntamiento de Sants'
    ],
    speech:
      '__INTRO__ Estamos ante el portón de hierro de la Calle de la Constitución. En enero de 1878, el industrial textil Joan Batlló —cuya familia procedía de Olot y ya había levantado la fábrica de la calle Urgell— compró aquí la finca agrícola de Can Mangala. El ingeniero Juan Antonio Molinero firmó el proyecto en marzo de 1878, rodeando el recinto con este muro de ladrillo de 2,45 metros. En 1880 la fábrica abrió sus puertas.'
  },
  {
    id: 'calle_oceania_tren',
    badge: 'Parada 2 / 12 · Calles de los 5 Continentes',
    title: 'Calle de África, Calle de Oceanía y Red de Vagonetas (1912)',
    guidePos: [-66.8, 0.0, 4.6],
    visitorPos: [-70.2, 0.0, 1.8],
    visitorYaw: -Math.PI / 2,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• Calles de 1912: África, Oceanía, Europa, América, Asia y Virgen del Rosario',
      '• Tracción mixta sin chispas: caballo de tiro y vagonetas a mano',
      '• Pasarela elevada conectando Portería (#15–17) con la Gran Nave Central'
    ],
    speech:
      '¡Adelante! Cruzamos la estrecha Calle de África —flanqueada por Portería y Dirección a la derecha y el Gran Almacén de Algodón a la izquierda— hasta la Calle de Oceanía, bajo la pasarela metálica elevada. El recinto funciona como una pequeña ciudad con calles bautizadas como los cinco continentes. Para evitar chispas junto a las balas de algodón, aquí dentro no entran locomotoras de carbón: los vagones los arrastran caballos de tiro por el anillo principal y los obreros empujan vagonetas a mano hasta el pasillo interior detrás del almacén.'
  },
  {
    id: 'nau_central_telares',
    badge: 'Parada 3 / 12 · Gran Nave Central (#45–53)',
    title: 'Interior de la Gran Nave Central de Hilados y Tejidos',
    guidePos: [-40.0, 0.24, 2.0],
    visitorPos: [-48.0, 0.24, 2.0],
    visitorYaw: -Math.PI / 2,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• Edificio monumental de 3 plantas y alas laterales (1880)',
      '• Telares mecánicos Lancashire con embarrados aéreos y correas de cuero',
      '• Hasta 700 telares y más de un millar de operarios en producción'
    ],
    speech:
      'Entramos en el corazón productivo de Sobrinos de Juan Batlló: la Gran Nave Central de Hilados y Tejidos, levantada en 1880. Observad las largas hileras de telares mecánicos Lancashire en movimiento: las correas de cuero bajan desde los embarrados giratorios del techo, mientras los lizos suben y bajan y las lanzaderas cruzan la urdimbre de algodón entre columnas de hierro fundido.'
  },
  {
    id: 'nau_central_obreras',
    badge: 'Parada 4 / 12 · Gran Nave Central (Rayos X)',
    title: 'Las Tejedoras de La Bordeta, Galerías y Linterna Cenital',
    guidePos: [4.0, 0.24, 2.0],
    visitorPos: [-4.5, 0.24, 2.0],
    visitorYaw: -Math.PI / 2,
    openMainGate: true,
    openRoofs: true,
    nightMode: false,
    keyFacts: [
      '• Plantilla mayoritariamente femenina del barrio de La Bordeta y Sants',
      '• Jornadas de 65 horas semanales y estricta disciplina de campana',
      '• Linterna cenital de cubierta: luz natural y extracción de calor y borra'
    ],
    speech:
      'Hemos levantado las cubiertas en modo Rayos X para contemplar toda la sala de telares y sus galerías superiores. La fuerza de esta fábrica son sobre todo las mujeres y jóvenes de La Bordeta y Sants, que atienden varios telares a la vez durante jornadas de sesenta y cinco horas semanales al compás del silbato y la campana. En lo alto de la cubierta, la linterna acristalada aporta luz natural al centro de la nave y evacúa el calor y la borra de algodón.'
  },
  {
    id: 'naves_sur_blanqueo',
    badge: 'Parada 5 / 12 · Naves Sur (#22–31 · Interior)',
    title: 'Naves de Blanqueo y Tintes: El Ciclo del Agua',
    guidePos: [-23.0, 0.24, 32.1],
    visitorPos: [-30.0, 0.24, 32.1],
    visitorYaw: -Math.PI / 2,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• Pilas de blanqueo jabonoso y baños de tinte añil junto a Calle de América',
      '• Abastecimiento directo gracias al agua del Canal de la Infanta',
      '• Acabado de los famosos géneros blancos de algodón de la casa Batlló'
    ],
    speech:
      'Cruzamos la Calle de América para entrar en las Naves Sur de Blanqueo y Tintes. Nada más salir de los telares, las piezas de algodón crudo llegan a estas ocho pilas de piedra alimentadas directamente con agua del Canal de la Infanta. Desde los pasillos secos laterales, blanqueadores y tintoreras sumergen y aclaran las telas en baños jabonosos y tintes añil antes de pasar al secado y a la estampación.'
  },
  {
    id: 'calderas_chimenea',
    badge: 'Parada 6 / 12 · Casa de Calderas (Turno de Noche)',
    title: 'Sala de Calderas, Máquina de Vapor Corliss y Chimenea (b)',
    guidePos: [28.8, 0.24, 35.2],
    visitorPos: [23.8, 0.24, 34.4],
    visitorYaw: -Math.PI * 0.62,
    openMainGate: true,
    openRoofs: false,
    nightMode: true,
    keyFacts: [
      '• Dos calderas Lancashire alimentadas con carbón mineral en turno continuo',
      '• Máquina de vapor Corliss con volante de 4 m y dinamo eléctrica',
      '• Chimenea octogonal (b) de 35 m rodeada por la curva en S de las vías'
    ],
    speech:
      'Entramos en el corazón energético de la fábrica en turno de noche: la Casa de Calderas, junto al extremo este de la Calle de América. Ved a los fogoneros paleando carbón en los hogares incandescentes de las dos calderas Lancashire. El vapor acciona el pistón y el volante de cuatro metros que mueve los embarrados y la dinamo eléctrica, enviando el humo hacia la gran chimenea octogonal de treinta y cinco metros, que la vía de vagonetas esquiva con su característica curva en S.'
  },
  {
    id: 'nau_granvia_estampats',
    badge: 'Parada 7 / 12 · Nave de Estampados (#55 · 1883)',
    title: 'Nave de Estampación y Aprestos: Volta Catalana y Cerchas',
    guidePos: [74.0, 0.24, 1.5],
    visitorPos: [74.0, 0.24, 9.0],
    visitorYaw: 0.0,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• 1883: gran nave gemela de estampación junto a Calle de Asia y C/ Cortes',
      '• Bóvedas catalanas de ladrillo en planta baja y cerchas Polonceau arriba',
      '• 1888: Medalla de Plata en la Exposición Universal de Barcelona'
    ],
    speech:
      'Estamos dentro de la gran nave gemela de Estampación y Aprestos, inaugurada en 1883 junto a la Calle de Asia. Levantad la vista para apreciar su arquitectura: bóvedas catalanas de ladrillo sobre columnas de fundición en las crujías laterales y, en lo alto, las espectaculares cerchas Polonceau de madera y hierro sosteniendo la cubierta. Aquí se estampan los tejidos con cilindros grabados de cobre, sección premiada con la Medalla de Plata en la Exposición Universal de 1888.'
  },
  {
    id: 'paso_ferroviario_magoria',
    badge: 'Parada 8 / 12 · Patio Noreste (1912)',
    title: 'Torre del Agua, Subestación y Paso al Camino de Hierro',
    guidePos: [89.0, 0.0, -39.5],
    visitorPos: [82.0, 0.0, -39.5],
    visitorYaw: -Math.PI / 2,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• Único paso ferroviario exterior del plano de 1912 hacia la Magòria',
      '• 1912: nueva línea de vía métrica Barcelona–Martorell (Est. Magòria)',
      '• Depósito elevado de agua, subestación y almacenes #56–60 al norte'
    ],
    speech:
      'Salimos al Patio Noreste, junto a la Torre del Depósito de Agua, la subestación eléctrica y el cuartel de almacenes cincuenta y seis a sesenta. Frente a nosotros se abre el único paso ferroviario del muro este hacia el Camino de Hierro de la Magòria, recién inaugurado en 1912. Aquí quedan estacionados los vagones de carbón y mercancías de la línea exterior para trasbordar la carga a nuestras vagonetas interiores.'
  },
  {
    id: 'bloc4_dents_de_serra',
    badge: 'Parada 9 / 12 · Naves en Sheds (#63 · Interior)',
    title: 'Nave de Tejeduría en Dientes de Sierra (Sheds)',
    guidePos: [20.5, 0.24, -34.2],
    visitorPos: [14.0, 0.24, -33.6],
    visitorYaw: -0.62,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• Cubiertas en dientes de sierra (sheds): luz cenital norte sin sombras',
      '• Planta baja diáfana de 6 crujías continuas de telares de algodón',
      '• Conectada a la Calle de Europa y a los depósitos norte #62'
    ],
    speech:
      'Entramos ahora en la nave de cubiertas en dientes de sierra o sheds, situada al norte de la Calle de Europa. Levantad la mirada hacia los lucernarios orientados al norte: este ingenioso sistema inglés deja entrar luz natural constante y sin deslumbramientos durante todo el día, imprescindible para que las tejedoras detecten cualquier rotura en los hilos más finos del algodón.'
  },
  {
    id: 'bloc11_interior',
    badge: 'Parada 10 / 12 · Gran Almacén de Algodón (#62)',
    title: 'Almacén de Algodón, Clasificación y Pasillo Ferroviario 12\'',
    guidePos: [-83.0, 0.24, -24.5],
    visitorPos: [-76.8, 0.24, -23.8],
    visitorYaw: Math.PI / 2,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• Nave de dos plantas entre Calle de África, Oceanía y el pasillo 12\'',
      '• Recepción de balas de algodón en rama llegadas en carros desde el puerto',
      '• Clasificación, doblado y expedición de piezas terminadas'
    ],
    speech:
      'Entramos en el Gran Almacén de Algodón y Expedición, la nave número sesenta y dos situada entre la Calle de África y la Calle de Oceanía. Aquí se apilan las grandes balas de algodón en rama que llegan en carros desde el puerto por la Calle de la Constitución, y en estas mesas se revisan y doblan las piezas acabadas. Justo detrás de su muro oeste discurre el estrecho pasillo interior doce prima por donde suben las vagonetas empujadas a mano.'
  },
  {
    id: 'calle_europa_memoria',
    badge: 'Parada 11 / 12 · Calle de Europa y Talleres Norte',
    title: 'Calle de Europa, Nave de Repaso (#8–11) y Virgen del Rosario',
    guidePos: [-37.0, 0.0, -25.4],
    visitorPos: [-44.0, 0.0, -25.4],
    visitorYaw: -Math.PI / 2,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• Calle de Europa: arteria interior entre la Nave Central y el sector norte',
      '• Nave de Repaso (#8–11, 1902): revisión de telas y empaquetado',
      '• Calle de la Virgen del Rosario: talleres de carpintería y mecánica (#1–7\')'
    ],
    speech:
      'Salimos a la estrecha Calle de Europa, arteria interior que une la Calle de Oceanía con la Calle de Asia. A nuestra derecha se alza la Nave de Repaso y Clasificación, levantada en 1902, donde las operarias revisan cada metro de tejido; y más al norte, a lo largo de la Calle de la Virgen del Rosario, se alinean los pequeños talleres compartimentados de carpintería, forja, reparación de telares y almacenes de recambios.'
  },
  {
    id: 'canal_infanta_horts',
    badge: 'Parada 12 / 12 · Paseo Sur y Canal de la Infanta (1820)',
    title: 'Paseo Sur, Horts de Can Mangala y Canal de la Infanta',
    guidePos: [-46.0, 0.85, 61.0],
    visitorPos: [-46.0, 0.25, 54.0],
    visitorYaw: Math.PI,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• 1820: el Canal de la Infanta (17 km desde el Llobregat) trajo el agua',
      '• Horts de Can Mangala regados en la franja sur del recinto (plano 1912)',
      '• Agua esencial para calderas de vapor, blanqueo y tintorería'
    ],
    speech:
      'Terminamos nuestro recorrido por la fábrica de 1912 junto al origen de todo: el Paseo Sur, los huertos de Can Mangala y el Canal de la Infanta, construido en 1820 desde el Llobregat. Sin esta corriente de agua constante, Joan Batlló nunca habría podido instalar aquí sus calderas de vapor ni sus naves de blanqueo. Ahora puedes explorar libremente cada calle y nave de 1912, levantar los tejados con la tecla T o cambiar a la visita de Can Batlló Hoy para descubrir qué hay actualmente en cada edificio.'
  }
];

/**
 * SEGUNDA VISITA GUIADA ADICIONAL:
 * Can Batlló Hoy y la Recuperación Vecinal del 11 de Junio de 2011 (10 paradas)
 */
export const TOUR_STOPS_ACTUAL = [
  {
    id: 'actual_11j_porton',
    badge: 'Parada 1 / 10 · 11 de Junio de 2011',
    title: 'C/ Constitució 19: El «Tic-Tac» y la Recuperación del 11J',
    guidePos: [-98.5, 0.0, 2.8],
    visitorPos: [-107.0, 0.0, 3.2],
    visitorYaw: -Math.PI / 2,
    openMainGate: false,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• 1976: el PGM ya calificaba Can Batlló como parque y equipamientos',
      '• 2009–2011: campaña vecinal «Tic-Tac Can Batlló» tras 35 años de espera',
      '• 11 de junio de 2011: entrada vecinal y nacimiento del C/ de l\'Onze de Juny'
    ],
    speech:
      '__INTRO__ Estamos frente al acceso histórico de la Calle de la Constitución. Cuando la gran fábrica textil cerró en 1964, el recinto se fragmentó en pequeños talleres. En 1976 el Plan General Metropolitano prometió aquí un gran parque y equipamientos públicos, pero pasaron treinta y cinco años de bloqueos y promesas incumplidas. Ante la espera, la Comissió de Veïns de la Bordeta lanzó la cuenta atrás «Tic-Tac Can Batlló»: si no empezaban las obras, el barrio entraría el once de junio de dos mil once. Aquel sábado histórico cientos de vecinos entraron por primera vez, abrieron el recinto a la ciudad, inauguraron el Carrer de l\'Onze de Juny y lograron la cesión del Bloc 11 para gestión comunitaria.'
  },
  {
    id: 'actual_zona_juego',
    badge: 'Parada 2 / 10 · Antic Bloc 12 (Exterior Oeste)',
    title: 'Superàrea de Joc Infantil (La Batllona · Antic Bloc 12)',
    guidePos: [-103.5, 0.0, -2.5],
    visitorPos: [-107.5, 0.0, -9.5],
    visitorYaw: Math.PI - 0.35,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• Situada justo fuera del portón de 1912 (ampliación posterior: Bloc 12)',
      '• Más de 1.000 m² de juego al aire libre inaugurados en 2023',
      '• Torre de 9 m, tobogán de 11 m y juegos inclusivos y accesibles'
    ],
    speech:
      'Fijaos bien en este espacio situado justo al exterior del portón original de 1912, sobre la parcela donde en el plano antiguo figuraba la fábrica de curtidos contigua y donde décadas después se construyó el Bloc 12. Hoy se levanta aquí la Superàrea de Joc Infantil de Can Batlló, inaugurada en 2023: más de mil metros cuadrados al aire libre encajados entre los muros perimetrales conservados del antiguo Bloc 12, con una gran torre de juegos de nueve metros de altura, toboganes cubiertos y elementos inclusivos para todas las edades.'
  },
  {
    id: 'actual_bloc11_bar',
    badge: 'Parada 3 / 10 · Bloc 11 (Ala Oeste · Planta Baja)',
    title: 'Bloc 11: El Bar Comunitario de Can Batlló',
    guidePos: [-83.0, 0.24, -24.5],
    visitorPos: [-76.8, 0.24, -23.8],
    visitorYaw: Math.PI / 2,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• Antiguo Almacén de Algodón #62 (1912) → primer edificio cedido el 11J',
      '• Bar Comunitario en planta baja: corazón social de las asambleas y actos',
      '• Financiación colectiva para sostener actividades y proyectos del recinto'
    ],
    speech:
      'Entramos en el edificio que lo cambió todo el once de junio de dos mil once: lo que en 1912 era el Gran Almacén de Algodón número sesenta y dos es hoy el ala oeste del Bloc 11, el primer espacio recuperado por el vecindario. Aquí, en la planta baja, funciona el Bar Comunitario de Can Batlló: un punto de encuentro abierto al barrio y gestionado colectivamente que acoge asambleas, charlas, conciertos y cenas populares, y ayuda a autofinanciar la vida cultural del espacio.'
  },
  {
    id: 'actual_bloc11_biblioteca',
    badge: 'Parada 4 / 10 · Bloc 11 (Ala Oeste · Plantas y Salas)',
    title: 'Bloc 11: La Biblioteca Popular Josep Pons y Comisiones',
    guidePos: [-70.2, 0.0, -21.0],
    visitorPos: [-68.4, 0.0, -13.5],
    visitorYaw: 0.25,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• Biblioteca Popular Josep Pons: nacida el mismo 11 de junio de 2011',
      '• Levantada con decenas de miles de libros donados por el vecindario',
      '• Comparte el Bloc 11 con el auditorio, rocódromo, imprenta y talleres'
    ],
    speech:
      'Desde la antigua Calle de Oceanía contemplamos al completo el ala oeste del Bloc 11. Justo aquí nació el mismo once de junio de dos mil once la Biblioteca Popular Josep Pons, bautizada en homenaje a un histórico activista de Sants. Se montó desde cero con estanterías construidas por voluntarios y miles de libros donados por las familias del barrio, y hoy convive dentro del Bloc 11 con el auditorio, el rocódromo, la imprenta colectiva, la sala infantil y las distintas comisiones autogestionadas.'
  },
  {
    id: 'actual_bloc11_ala_sur',
    badge: 'Parada 5 / 10 · Bloc 11 (Ala Sur en forma de L)',
    title: 'El Bloc 11 en «L»: Talleres Vecinales hasta la Chimenea',
    guidePos: [-27.5, 0.0, 29.0],
    visitorPos: [-34.0, 0.0, 27.2],
    visitorYaw: -1.85,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• En la actualidad, «Bloc 11» designa toda la L continua hasta la chimenea',
      '• Antiguas Naves Sur de Blanqueo (#22–31) entre el Bloc 8 y el Parque',
      '• Alberga carpintería, taller de bicis, artes escénicas y proyectos vecinales'
    ],
    speech:
      'Seguimos avanzando por la antigua Calle de América, justo entre la Gran Nave Central y las naves del sur. Hoy en el barrio se llama Bloc 11 a toda esta gran ele continua que baja desde el Bar y la Biblioteca, dobla por la esquina suroeste y recorre todas estas antiguas naves de blanqueo hasta llegar a la gran chimenea de treinta y cinco metros. Donde antes había tinas de añil y lejía hoy funcionan talleres comunitarios de carpintería, movilidad y bicicletas, artes escénicas, cerveza artesana y creación colectiva.'
  },
  {
    id: 'actual_bloc2_salvador_segui',
    badge: 'Parada 6 / 10 · Bloc 2 (Antigua Nave Norte #8–11)',
    title: 'Bloc 2: Fundació Salvador Seguí y Memoria Obrera',
    guidePos: [-37.0, 0.0, -26.2],
    visitorPos: [-44.0, 0.0, -25.4],
    visitorYaw: -1.42,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• Antigua Nave de Repaso (#8–11, 1902) → actual Bloc 2 de Can Batlló',
      '• Fundació Salvador Seguí (Bloc 2, local 8): archivo y memoria libertaria',
      '• Sede de entidades del barrio, crianza compartida y economía solidaria'
    ],
    speech:
      'Cruzamos ahora hacia la fachada norte, en la antigua Calle de Europa. Esta nave alargada de 1902, donde las operarias revisaban las telas, corresponde al actual Bloc 2 de Can Batlló. Aquí, concretamente en el Bloc 2, local ocho, tiene su sede la Fundació Salvador Seguí, centro de estudios libertarios dedicado a preservar la memoria histórica del movimiento obrero y el anarcosindicalismo —en homenaje al Noi del Sucre— junto a otras entidades vecinales y proyectos comunitarios de La Bordeta.'
  },
  {
    id: 'actual_bloc4_bloc4bcn',
    badge: 'Parada 7 / 10 · Bloc 4 (Antiguos Sheds #63)',
    title: 'Bloc 4: BLOC4BCN, Polo Cooperativo y Economía Social',
    guidePos: [19.2, 0.24, -40.2],
    visitorPos: [14.0, 0.24, -40.2],
    visitorYaw: -Math.PI / 2,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• Antiguas Naves en Sheds (#63) con cubiertas en dientes de sierra',
      '• BLOC4BCN: 4.500 m² dedicados a la Economía Social y Solidaria (ESS)',
      '• Incubadora de cooperativas, aulas de formación, cotrabajo y auditorio'
    ],
    speech:
      'Entramos bajo las icónicas cubiertas en dientes de sierra orientadas al norte. Estas antiguas naves de tejidos en sheds de 1912 han sido rehabilitadas como el Bloc 4 para acoger BLOC4BCN, un gran polo cooperativo de cuatro mil quinientos metros cuadrados de referencia en Cataluña y Europa para la Economía Social y Solidaria. El espacio ofrece acompañamiento a nuevas cooperativas, salas de cotrabajo, aulas de formación y una gran sala de actos abierta a la ciudadanía.'
  },
  {
    id: 'actual_bloc7_emav',
    badge: 'Parada 8 / 10 · Bloc 7 (Gran Via 173 · Nave #55)',
    title: 'Bloc 7: La EMAV (Escola de Mitjans Audiovisuals)',
    guidePos: [74.0, 0.24, 6.0],
    visitorPos: [70.0, 0.24, 14.0],
    visitorYaw: -0.45,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• Antigua Nave de Estampación y Aprestos (#55) junto a Gran Via',
      '• Actual Bloc 7: sede pública de la EMAV (cine, TV, sonido y foto)',
      '• Rehabilitación conservando voltes catalanes y cerchas históricas'
    ],
    speech:
      'Llegamos a la fachada de Gran Via, en el interior de la antigua Nave de Estampación número cincuenta y cinco, hoy convertida en el Bloc 7 y sede de la EMAV, la Escola de Mitjans Audiovisuals de Barcelona. Su rehabilitación fue clave para abrir Can Batlló hacia la Gran Via, integrando platós de televisión, estudios de sonido, aulas de montaje y auditorio bajo estas mismas voltes catalanes de ladrillo y cerchas históricas de madera y hierro. Como curiosidad, la conocida torre cuadrada de ladrillo que hoy corona la EMAV se añadió después de 1930, por eso no aparece en esta maqueta fiel a 1912.'
  },
  {
    id: 'actual_bloc8_arxiu',
    badge: 'Parada 9 / 10 · Bloc 8 (Gran Nave Central · BCIL)',
    title: 'Bloc 8: El Futuro Arxiu Històric / Arxiu de la Ciutat',
    guidePos: [-40.0, 0.24, 2.0],
    visitorPos: [-48.0, 0.24, 2.0],
    visitorYaw: -Math.PI / 2,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• Gran Nave Central de 1880 protegida como Bien Cultural (BCIL)',
      '• Futuro Arxiu de la Ciutat (Arxiu Històric Municipal · proyecto «Àgora»)',
      '• Reunirá >50 km de documentos, fotos y planos hoy dispersos en >20 sedes'
    ],
    speech:
      'Entramos en el edificio más monumental de todo el complejo: la Gran Nave Central de 1880, protegida como Bien Cultural de Interés Local y conocida hoy como el Bloc 8. Tras acoger proyectos de economía cooperativa como Coòpolis, el Bloc 8 es el edificio elegido para albergar el futuro Arxiu Històric Municipal —el gran Arxiu de la Ciutat de Barcelona— mediante el proyecto arquitectónico Àgora. Bajo estas fachadas de ladrillo y su gran atrio interior se reunirán más de cincuenta kilómetros de documentos históricos, planos y fotografías hoy repartidos por más de veinte centros, junto con salas de consulta, exposiciones y un auditorio abierto al barrio.'
  },
  {
    id: 'actual_parc_can_batllo',
    badge: 'Parada 10 / 10 · Franja Sur (Horts y Canal → Parque)',
    title: 'El Parc de Can Batlló: El Pulmón Verde Reivindicado desde 1976',
    guidePos: [-46.0, 0.85, 61.0],
    visitorPos: [-46.0, 0.25, 54.0],
    visitorYaw: Math.PI,
    openMainGate: true,
    openRoofs: false,
    nightMode: false,
    keyFacts: [
      '• Construido sobre los antiguos Horts de Can Mangala y el Canal de la Infanta',
      '• Gran pulmón verde con prados, arbolado, pistas deportivas y Hort Comunitari',
      '• Culmina la reivindicación vecinal iniciada con el PGM de 1976 y el 11J'
    ],
    speech:
      'Terminamos este recorrido en la franja sur del recinto. Sobre todo este corredor que en 1912 ocupaban los Horts de Can Mangala y el histórico Canal de la Infanta —entre las naves del Bloc 11 y la calle Parcerisa— se extiende hoy el gran Parc de Can Batlló. Con amplios prados, caminos peatonales, zonas deportivas y el Hort Comunitari en el extremo oeste, este parque culmina por fin la reivindicación vecinal que nació en 1976 y cobró fuerza el once de junio de dos mil once. Puedes activar o desactivar los paneles de 1912 con la tecla B, los actuales con la tecla C, o volver a la visita de 1912 cuando quieras.'
  }
];

export const TOURS = {
  '1912': {
    id: '1912',
    label: 'Fábrica Textil de 1912',
    shortLabel: '🏭 1912 (12)',
    subtitle: 'Inmersión histórica en Sobrinos de Juan Batlló · Calles y oficios de 1912',
    accentColor: '#f59e0b',
    defaultHistoricalLabels: true,
    defaultCurrentLabels: false,
    stops: TOUR_STOPS,
  },
  actual: {
    id: 'actual',
    label: 'Can Batlló Hoy y el 11J de 2011',
    shortLabel: '✊ Hoy · 11J (10)',
    subtitle: 'Recuperación vecinal del 11 de junio de 2011 y usos actuales de cada nave',
    accentColor: '#10b981',
    defaultHistoricalLabels: false,
    defaultCurrentLabels: true,
    stops: TOUR_STOPS_ACTUAL,
  },
};

function createGuideAvatar(guideKey) {
  const isFemale = guideKey === 'laia';
  const root = new THREE.Group();
  root.name = 'GuideAvatar';

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c29b, roughness: 0.7 });
  const coatMat = new THREE.MeshStandardMaterial({ color: isFemale ? 0x1d4ed8 : 0xa64b38, roughness: 0.68 });
  const vestMat = new THREE.MeshStandardMaterial({ color: isFemale ? 0xf8fafc : 0x262930, roughness: 0.8 });
  const hairMat = new THREE.MeshStandardMaterial({ color: isFemale ? 0x3b2416 : 0xd1d5db, roughness: 0.85 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x2b1d14, roughness: 0.85 });

  const body = new THREE.Group();
  root.add(body);

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.58, 0.25), coatMat);
  torso.position.y = 1.12;
  torso.castShadow = true;
  const front = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.48, 0.26), vestMat);
  front.position.y = 1.12;
  body.add(torso, front);

  const pantMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.85 });
  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.10, 0.82, 0);
  const llMesh = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.74, 0.17), pantMat);
  llMesh.position.y = -0.37;
  llMesh.castShadow = true;
  const shoeL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 0.24), shoeMat);
  shoeL.position.set(0, -0.77, 0.03);
  leftLeg.add(llMesh, shoeL);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.10, 0.82, 0);
  const rlMesh = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.74, 0.17), pantMat);
  rlMesh.position.y = -0.37;
  rlMesh.castShadow = true;
  const shoeR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 0.24), shoeMat);
  shoeR.position.set(0, -0.77, 0.03);
  rightLeg.add(rlMesh, shoeR);
  body.add(leftLeg, rightLeg);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 0.24), skinMat);
  head.position.y = 1.58;
  head.castShadow = true;
  const hair = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.26), hairMat);
  hair.position.set(0, 1.70, -0.01);
  body.add(head, hair);

  const leftArm = new THREE.Group();
  leftArm.position.set(-0.29, 1.34, 0);
  const laMesh = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.52, 0.12), coatMat);
  laMesh.position.y = -0.24;
  leftArm.add(laMesh);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.29, 1.34, 0);
  const raMesh = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.52, 0.12), coatMat);
  raMesh.position.y = -0.24;
  rightArm.add(raMesh);
  body.add(leftArm, rightArm);

  // Halo discreto en el suelo para localizar al guía en VR
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.55, 0.68, 24),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.04;
  root.add(ring);

  // Panel 3D flotante sobre el guía (legible directamente en Meta Quest VR!)
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const board = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 1.6),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
  );
  board.position.set(0, 2.85, 0);
  root.add(board);

  function updateBoard(stop, guideName, accentHex = '#f59e0b') {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = accentHex === '#10b981' ? 'rgba(6, 36, 32, 0.94)' : 'rgba(13, 20, 34, 0.92)';
    ctx.fillRect(8, 8, 752, 368);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 752, 368);

    ctx.fillStyle = accentHex === '#10b981' ? '#6ee7b7' : '#fde68a';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.fillText(`${guideName}  ·  ${stop.badge}`, 32, 54);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px Georgia, serif';
    const titleLines = wrapText(ctx, stop.title, 700);
    titleLines.slice(0, 2).forEach((ln, idx) => ctx.fillText(ln, 32, 102 + idx * 38));

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '22px Inter, sans-serif';
    stop.keyFacts.forEach((f, idx) => {
      ctx.fillText(f, 32, 205 + idx * 46);
    });
    tex.needsUpdate = true;
  }

  return { root, leftArm, rightArm, leftLeg, rightLeg, board, updateBoard };
}

function wrapText(ctx, text, maxW) {
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(test).width > maxW && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = test;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

/**
 * Grafo de navegación peatonal verificado contra los muros reales del GLB (0 colisiones):
 * cada arista sigue las calles de 1912 y cruza únicamente por umbrales de puertas abiertas.
 */
const NAV_NODES = {
  ext_gate:  [-107.0, 0.0,   3.2],
  ext_play:  [-107.5, 0.0,  -9.5],
  ext_mid:   [-102.0, 0.0,   0.9],
  gate:      [ -95.4, 0.0,   0.9],
  afr_w:     [ -81.2, 0.0,   0.9],
  afr_e:     [ -68.4, 0.0,   0.9],
  oc_n1:     [ -68.4, 0.0, -13.5],
  oc_n2:     [ -68.4, 0.0, -21.2],
  oc_eur:    [ -68.4, 0.0, -25.4],
  oc_s:      [ -68.4, 0.0,  27.2],
  eur_w:     [ -44.0, 0.0, -25.4],
  eur_nc:    [ -15.2, 0.0, -25.4],
  eur_sh:    [  18.0, 0.0, -25.4],
  eur_e:     [  52.4, 0.0, -25.4],
  ame_w:     [ -35.0, 0.0,  27.2],
  ame_nc:    [ -14.8, 0.0,  27.2],
  ame_cal:   [  26.5, 0.0,  27.2],
  ame_chim:  [  47.5, 0.0,  27.2],
  ame_e:     [  52.4, 0.0,  27.2],
  asia_ne:   [  52.4, 0.0, -36.5],
  patio_ne1: [  82.0, 0.0, -36.5],
  patio_ne:  [  82.0, 0.0, -39.5],
  asia_gv:   [  52.4, 0.0,   4.2],
  nc_w_out:  [ -68.4, 0.0,   4.5],
  nc_w_in:   [ -61.0, 0.24,  4.5],
  nc_p3:     [ -48.0, 0.24,  2.0],
  nc_mid:    [ -15.0, 0.24,  2.0],
  nc_p4:     [  -4.5, 0.24,  2.0],
  nc_e_in:   [  45.0, 0.24,  4.5],
  sur_in:    [ -35.0, 0.24, 32.1],
  sur_p5:    [ -30.0, 0.24, 32.1],
  cal_in:    [  26.5, 0.24, 34.4],
  cal_p6:    [  23.8, 0.24, 34.4],
  gv_in:     [  60.0, 0.24,  4.2],
  gv_p7:     [  74.0, 0.24,  9.0],
  gv_emav:   [  70.0, 0.24, 14.0],
  sh_in:     [  18.0, 0.24,-33.6],
  sh_p9:     [  14.0, 0.24,-33.6],
  sh_b4:     [  14.0, 0.24,-40.2],
  alm_in_e:  [ -76.8, 0.24,-21.2],
  alm_p10:   [ -76.8, 0.24,-23.8],
  ps_chim1:  [  47.5, 0.0,  36.0],
  ps_chim2:  [  47.5, 0.0,  51.5],
  ps_mid:    [   0.0, 0.2,  52.5],
  ps_end:    [ -46.0, 0.25, 54.0],
};

const NAV_EDGES = [
  ['ext_gate', 'ext_play'], ['ext_gate', 'ext_mid'], ['ext_play', 'ext_mid'],
  ['ext_mid', 'gate'], ['gate', 'afr_w'], ['afr_w', 'afr_e'],
  ['afr_e', 'oc_n1'], ['oc_n1', 'oc_n2'], ['oc_n2', 'oc_eur'],
  ['afr_e', 'nc_w_out'], ['nc_w_out', 'oc_s'],
  ['oc_eur', 'eur_w'], ['eur_w', 'eur_nc'], ['eur_nc', 'eur_sh'], ['eur_sh', 'eur_e'],
  ['oc_s', 'ame_w'], ['ame_w', 'ame_nc'], ['ame_nc', 'ame_cal'], ['ame_cal', 'ame_chim'], ['ame_chim', 'ame_e'],
  ['eur_e', 'asia_ne'], ['asia_ne', 'patio_ne1'], ['patio_ne1', 'patio_ne'], ['eur_e', 'asia_gv'], ['asia_gv', 'ame_e'],
  ['nc_w_out', 'nc_w_in'], ['nc_w_in', 'nc_p3'], ['nc_p3', 'nc_mid'], ['nc_mid', 'nc_p4'], ['nc_p4', 'nc_e_in'], ['nc_e_in', 'asia_gv'],
  ['ame_w', 'sur_in'], ['sur_in', 'sur_p5'], ['ame_cal', 'cal_in'], ['cal_in', 'cal_p6'],
  ['asia_gv', 'gv_in'], ['gv_in', 'gv_p7'], ['gv_in', 'gv_emav'], ['gv_p7', 'gv_emav'],
  ['eur_sh', 'sh_in'], ['sh_in', 'sh_p9'], ['sh_p9', 'sh_b4'],
  ['oc_n2', 'alm_in_e'], ['alm_in_e', 'alm_p10'],
  ['ame_chim', 'ps_chim1'], ['ps_chim1', 'ps_chim2'], ['ps_chim2', 'ps_mid'], ['ps_mid', 'ps_end'],
];

const STOP_ANCHORS = {
  entrada_constitucio: 'ext_gate',
  calle_oceania_tren: 'afr_e',
  nau_central_telares: 'nc_p3',
  nau_central_obreras: 'nc_p4',
  naves_sur_blanqueo: 'sur_p5',
  calderas_chimenea: 'cal_p6',
  nau_granvia_estampats: 'gv_p7',
  paso_ferroviario_magoria: 'patio_ne',
  bloc4_dents_de_serra: 'sh_p9',
  bloc11_interior: 'alm_p10',
  calle_europa_memoria: 'eur_w',
  canal_infanta_horts: 'ps_end',
  actual_11j_porton: 'ext_gate',
  actual_zona_juego: 'ext_play',
  actual_bloc11_bar: 'alm_p10',
  actual_bloc11_biblioteca: 'oc_n1',
  actual_bloc11_ala_sur: 'ame_w',
  actual_bloc2_salvador_segui: 'eur_w',
  actual_bloc4_bloc4bcn: 'sh_b4',
  actual_bloc7_emav: 'gv_emav',
  actual_bloc8_arxiu: 'nc_p3',
  actual_parc_can_batllo: 'ps_end',
};

const NAV_ADJ = {};
for (const k of Object.keys(NAV_NODES)) NAV_ADJ[k] = [];
for (const [a, b] of NAV_EDGES) {
  const pa = NAV_NODES[a], pb = NAV_NODES[b];
  const w = Math.hypot(pb[0] - pa[0], pb[2] - pa[2]);
  NAV_ADJ[a].push([b, w]);
  NAV_ADJ[b].push([a, w]);
}

function nearestNavNode(pos) {
  let best = 'afr_e', bestD = Infinity;
  for (const [k, p] of Object.entries(NAV_NODES)) {
    const d = Math.hypot(p[0] - pos[0], p[2] - pos[2]);
    if (d < bestD) { bestD = d; best = k; }
  }
  return best;
}

function dijkstraNodes(startKey, endKey) {
  if (startKey === endKey) return [startKey];
  const dist = {}, prev = {}, unvisited = new Set(Object.keys(NAV_NODES));
  for (const k of unvisited) dist[k] = Infinity;
  dist[startKey] = 0;

  while (unvisited.size > 0) {
    let u = null, best = Infinity;
    for (const k of unvisited) {
      if (dist[k] < best) { best = dist[k]; u = k; }
    }
    if (!u || best === Infinity) break;
    unvisited.delete(u);
    if (u === endKey) break;
    for (const [v, w] of NAV_ADJ[u]) {
      if (!unvisited.has(v)) continue;
      const alt = dist[u] + w;
      if (alt < dist[v]) { dist[v] = alt; prev[v] = u; }
    }
  }
  const path = [];
  let cur = endKey;
  while (cur) {
    path.push(cur);
    if (cur === startKey) break;
    cur = prev[cur];
  }
  path.reverse();
  return path[0] === startKey ? path : [startKey, endKey];
}

function buildWalkPolyline(startPos, endPos, startAnchor, endAnchor) {
  const sKey = startAnchor || nearestNavNode(startPos);
  const eKey = endAnchor || nearestNavNode(endPos);
  const nodeKeys = dijkstraNodes(sKey, eKey);
  const crossesGate = nodeKeys.includes('gate');

  const pts = [[startPos[0], startPos[1] || 0, startPos[2]]];
  for (const k of nodeKeys) {
    const p = NAV_NODES[k];
    const last = pts[pts.length - 1];
    if (Math.hypot(p[0] - last[0], p[2] - last[2]) > 0.35) pts.push(p);
  }
  const last = pts[pts.length - 1];
  if (Math.hypot(endPos[0] - last[0], endPos[2] - last[2]) > 0.15) {
    pts.push([endPos[0], endPos[1] || 0, endPos[2]]);
  } else {
    pts[pts.length - 1] = [endPos[0], endPos[1] || 0, endPos[2]];
  }

  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2]));
  }
  return { pts, cum, totalLen: cum[cum.length - 1], crossesGate };
}

function samplePolyline(poly, dist) {
  const d = Math.max(0, Math.min(poly.totalLen, dist));
  const { pts, cum } = poly;
  if (pts.length < 2 || poly.totalLen < 1e-4) {
    return { x: pts[0][0], y: pts[0][1], z: pts[0][2], dirX: 1, dirZ: 0 };
  }
  let seg = 0;
  while (seg < cum.length - 2 && cum[seg + 1] < d) seg++;
  const len = Math.max(1e-5, cum[seg + 1] - cum[seg]);
  const f = Math.max(0, Math.min(1, (d - cum[seg]) / len));
  const a = pts[seg], b = pts[seg + 1];
  return {
    x: a[0] + (b[0] - a[0]) * f,
    y: a[1] + (b[1] - a[1]) * f,
    z: a[2] + (b[2] - a[2]) * f,
    dirX: (b[0] - a[0]) / len,
    dirZ: (b[2] - a[2]) / len,
  };
}

function lerpAngle(a, b, alpha) {
  let diff = b - a;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * alpha;
}

export function createGuidedTour({
  scene,
  initialLang = 'es',
  getVisitorPos,
  onTeleportVisitor,
  onWalkStep,
  onSetGate,
  onSetRoofs,
  onSetNight,
  onStopChanged,
  onTourChanged,
}) {
  let tourKey = '1912';
  let guideKey = 'joan';
  let langCode = LANG_MAP[initialLang] ? initialLang : 'es';
  let currentIndex = 0;
  let lastStopId = null;
  let voiceEnabled = true;
  let autoAdvance = false;
  let speaking = false;
  let walkState = null; // { targetIdx, stop, tourMeta, guide, poly, progress, speakOnArrive, curYaw }
  let avatar = createGuideAvatar(guideKey);
  scene.add(avatar.root);

  function getActiveTour() {
    const base = TOURS[tourKey] || TOURS['1912'];
    return {
      ...base,
      stops: base.stops.map((s) => getLocalizedStop(s, langCode)),
    };
  }

  function getStops() {
    return getActiveTour().stops;
  }

  function stopVoice() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    speaking = false;
  }

  function cancelWalk() {
    if (!walkState) return;
    walkState = null;
    onWalkStep?.(null, null, false);
  }

  function setLanguage(nextLang, { speak = false } = {}) {
    langCode = LANG_MAP[nextLang] ? nextLang : 'es';
    const t = getActiveTour();
    onTourChanged?.(t, { syncLabels: false });
    if (walkState) {
      walkState.tourMeta = t;
      walkState.stop = t.stops[walkState.targetIdx];
      walkState.guide = getLocalizedGuide(GUIDES[guideKey], langCode);
      const ui = getUiStrings(langCode);
      avatar.updateBoard(walkState.stop, walkState.guide.name, t.accentColor);
      onStopChanged?.(walkState.targetIdx, walkState.stop, walkState.guide, ui.walkingSpeech(walkState.stop.title), t, { walking: true });
      return;
    }
    goToStop(currentIndex, speak, { instant: true });
  }

  function setTour(nextTourKey, { speak = true, nextGuideKey = null } = {}) {
    cancelWalk();
    tourKey = TOURS[nextTourKey] ? nextTourKey : '1912';
    if (nextGuideKey && GUIDES[nextGuideKey]) {
      guideKey = nextGuideKey;
      scene.remove(avatar.root);
      avatar = createGuideAvatar(guideKey);
      scene.add(avatar.root);
    }
    currentIndex = 0;
    const t = getActiveTour();
    onTourChanged?.(t, { syncLabels: true });
    goToStop(0, speak, { instant: true });
  }

  function setGuide(key, { speak = true } = {}) {
    guideKey = GUIDES[key] ? key : 'joan';
    scene.remove(avatar.root);
    avatar = createGuideAvatar(guideKey);
    scene.add(avatar.root);
    goToStop(currentIndex, speak, { instant: true });
  }

  function getSpeechText(stop) {
    const g = getLocalizedGuide(GUIDES[guideKey], langCode);
    const intro = tourKey === 'actual' ? g.welcomeIntroActual : g.welcomeIntro;
    return stop.speech.replace('__INTRO__', intro);
  }

  function speakCurrent() {
    stopVoice();
    if (!voiceEnabled || !('speechSynthesis' in window)) return;
    const stops = getStops();
    const stop = stops[currentIndex];
    const g = getLocalizedGuide(GUIDES[guideKey], langCode);
    const langMeta = LANG_MAP[langCode] || LANG_MAP.es;
    const utt = new SpeechSynthesisUtterance(getSpeechText(stop));
    utt.lang = langMeta.speechLang;
    utt.pitch = g.pitch;
    utt.rate = g.rate;
    const bestVoice = pickBestVoice(langCode);
    if (bestVoice) {
      utt.voice = bestVoice;
      utt.lang = bestVoice.lang;
    }
    utt.onstart = () => { speaking = true; };
    utt.onend = () => {
      speaking = false;
      if (autoAdvance && currentIndex < stops.length - 1) {
        setTimeout(() => goToStop(currentIndex + 1, true, { instant: false }), 1200);
      }
    };
    window.speechSynthesis.speak(utt);
  }

  function arriveAtStop(idx, speak = true) {
    walkState = null;
    onWalkStep?.(null, null, false);
    const t = getActiveTour();
    const stops = t.stops;
    currentIndex = (idx + stops.length) % stops.length;
    const stop = stops[currentIndex];
    const g = getLocalizedGuide(GUIDES[guideKey], langCode);
    lastStopId = stop.id;

    avatar.root.position.set(...stop.guidePos);
    const dx = stop.visitorPos[0] - stop.guidePos[0];
    const dz = stop.visitorPos[2] - stop.guidePos[2];
    avatar.root.rotation.y = Math.atan2(dx, dz);
    avatar.leftLeg.rotation.x = 0;
    avatar.rightLeg.rotation.x = 0;
    avatar.updateBoard(stop, g.name, t.accentColor);

    onSetGate?.(stop.openMainGate);
    onSetRoofs?.(stop.openRoofs);
    onSetNight?.(stop.nightMode);
    onTeleportVisitor?.(stop.visitorPos, stop.visitorYaw);
    onStopChanged?.(currentIndex, stop, g, getSpeechText(stop), t, { walking: false });

    if (speak) speakCurrent();
  }

  function goToStop(idx, speak = true, { instant = false } = {}) {
    const t = getActiveTour();
    const stops = t.stops;
    const targetIdx = (idx + stops.length) % stops.length;
    const stop = stops[targetIdx];

    // Si ya estamos caminando hacia esta misma parada y el usuario vuelve a pulsar, llegar al instante
    if (walkState && walkState.targetIdx === targetIdx) {
      arriveAtStop(targetIdx, speak);
      return;
    }

    const startPos = getVisitorPos ? getVisitorPos() : stop.visitorPos;
    const directDist = Math.hypot(stop.visitorPos[0] - startPos[0], stop.visitorPos[2] - startPos[2]);

    if (instant || directDist < 1.2) {
      arriveAtStop(targetIdx, speak);
      return;
    }

    stopVoice();
    const startAnchor = lastStopId && Math.hypot(
      (NAV_NODES[STOP_ANCHORS[lastStopId]]?.[0] ?? 9999) - startPos[0],
      (NAV_NODES[STOP_ANCHORS[lastStopId]]?.[2] ?? 9999) - startPos[2]
    ) < 4.0
      ? STOP_ANCHORS[lastStopId]
      : nearestNavNode(startPos);
    const endAnchor = STOP_ANCHORS[stop.id] || nearestNavNode(stop.visitorPos);
    const poly = buildWalkPolyline(startPos, stop.visitorPos, startAnchor, endAnchor);

    // Abrir el portón con antelación si la ruta lo atraviesa, y bajar tejados durante el paseo
    if (poly.crossesGate || stop.openMainGate) onSetGate?.(true);
    if (!stop.openRoofs) onSetRoofs?.(false);

    const g = getLocalizedGuide(GUIDES[guideKey], langCode);
    const ui = getUiStrings(langCode);
    currentIndex = targetIdx;
    const initSample = samplePolyline(poly, 0.5);
    const initYaw = Math.atan2(-initSample.dirX, -initSample.dirZ);

    walkState = {
      targetIdx,
      stop,
      tourMeta: t,
      guide: g,
      poly,
      progress: 0,
      speakOnArrive: speak,
      curYaw: initYaw,
    };

    avatar.updateBoard(stop, g.name, t.accentColor);
    onStopChanged?.(targetIdx, stop, g, ui.walkingSpeech(stop.title), t, { walking: true });
  }

  function update(elapsed, dt, cameraPos) {
    if (walkState) {
      const { poly, stop } = walkState;
      // Velocidad agradable (~9,8 m/s en rectas largas, desaceleración suave al principio y al final)
      const baseSpeed = poly.totalLen > 150 ? 15.0 : (poly.totalLen > 70 ? 11.5 : 9.2);
      const rampIn = Math.min(1, 0.45 + walkState.progress / 3.0);
      const rem = Math.max(0, poly.totalLen - walkState.progress);
      const rampOut = Math.min(1, 0.35 + rem / 3.2);
      const step = baseSpeed * Math.min(rampIn, rampOut) * Math.min(dt || 0.016, 0.05);
      walkState.progress = Math.min(poly.totalLen, walkState.progress + step);

      const vis = samplePolyline(poly, walkState.progress);
      const targetYaw = rem < 1.8
        ? stop.visitorYaw
        : Math.atan2(-vis.dirX, -vis.dirZ);
      walkState.curYaw = lerpAngle(walkState.curYaw, targetYaw, Math.min(1, (dt || 0.016) * 6.5));
      onWalkStep?.([vis.x, vis.y, vis.z], walkState.curYaw, true);

      // Guía caminando ~3 m por delante del visitante por el mismo camino real
      const guideDist = Math.min(poly.totalLen, walkState.progress + 3.0);
      const gd = samplePolyline(poly, guideDist);
      const blendToFinal = rem < 3.6 ? (1 - rem / 3.6) : 0;
      const gx = gd.x + (stop.guidePos[0] - gd.x) * blendToFinal;
      const gy = gd.y + (stop.guidePos[1] - gd.y) * blendToFinal;
      const gz = gd.z + (stop.guidePos[2] - gd.z) * blendToFinal;
      avatar.root.position.set(gx, gy, gz);

      const guideTargetRot = blendToFinal > 0.65
        ? Math.atan2(stop.visitorPos[0] - gx, stop.visitorPos[2] - gz)
        : Math.atan2(gd.dirX, gd.dirZ);
      avatar.root.rotation.y = lerpAngle(avatar.root.rotation.y, guideTargetRot, Math.min(1, (dt || 0.016) * 8.0));

      // Animación real de pasos del guía
      const swing = Math.sin(elapsed * 10.0) * 0.58;
      avatar.leftLeg.rotation.x = swing;
      avatar.rightLeg.rotation.x = -swing;
      avatar.leftArm.rotation.x = -swing * 0.72;
      avatar.rightArm.rotation.x = swing * 0.72;

      if (walkState.progress >= poly.totalLen - 0.05) {
        const doneIdx = walkState.targetIdx;
        const shouldSpeak = walkState.speakOnArrive;
        arriveAtStop(doneIdx, shouldSpeak);
      }
    } else {
      // Parado en destino: gesticulación natural del guía al hablar
      const amp = speaking ? 0.55 : 0.10;
      avatar.rightArm.rotation.x = -0.5 + Math.sin(elapsed * 4.8) * amp;
      avatar.leftArm.rotation.x = -0.25 + Math.cos(elapsed * 3.6) * (amp * 0.6);
      avatar.leftLeg.rotation.x *= 0.85;
      avatar.rightLeg.rotation.x *= 0.85;
    }

    if (cameraPos) {
      avatar.board.lookAt(cameraPos.x, avatar.root.position.y + 2.85, cameraPos.z);
    }
  }

  // Inicializar en Parada 0 en silencio hasta que el usuario elija idioma, visita y guía
  onTourChanged?.(getActiveTour(), { syncLabels: true });
  arriveAtStop(0, false);

  return {
    setLanguage,
    getLanguage: () => langCode,
    setTour,
    getTour: getActiveTour,
    getStops,
    setGuide,
    goToStop,
    cancelWalk,
    isWalking: () => !!walkState,
    next: () => {
      if (walkState) {
        // Si ya estás caminando, [G] llega directamente a esa parada para no saltar dos de golpe
        arriveAtStop(walkState.targetIdx, walkState.speakOnArrive);
      } else {
        goToStop(currentIndex + 1, true, { instant: false });
      }
    },
    prev: () => goToStop(currentIndex - 1, true, { instant: false }),
    repeat: () => speakCurrent(),
    stopVoice,
    setVoiceEnabled: (v) => { voiceEnabled = v; if (!v) stopVoice(); },
    setAutoAdvance: (v) => { autoAdvance = v; },
    getCurrentIndex: () => currentIndex,
    update,
  };
}
