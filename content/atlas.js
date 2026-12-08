// ============================================================================
// ATLAS CEREBRAL COMPARTIDO
// Todas las regiones y redes que aparecen en el temario. Cualquier tema nuevo
// (percepción, memoria…) debe AÑADIR aquí sus regiones/redes en vez de
// duplicarlas. Coordenadas en el viewBox 600×400 de brain-geo.js
// (polo frontal a la derecha).
//   vista: 'lateral' | 'medial'   profundo: true = estructura no visible en
//   superficie (se dibuja con borde discontinuo).
// ============================================================================

export const REDES = {
  alerta:   { nombre: 'Red de alerta',               color: 'var(--alerta)',  corto: 'Alerta' },
  orient:   { nombre: 'Red de orientación',          color: 'var(--orient)',  corto: 'Orientación' },
  control:  { nombre: 'Red de control ejecutivo',    color: 'var(--control)', corto: 'Control' },
  dorsal:   { nombre: 'Red dorsal (Corbetta y Shulman)',  color: '#2E5BA6', corto: 'Dorsal' },
  ventral:  { nombre: 'Red ventral (Corbetta y Shulman)', color: '#1FA1B8', corto: 'Ventral' },
  dmn:      { nombre: 'Red por defecto (RND / DMN)', color: 'var(--dmn)',     corto: 'Por defecto' },
  sal:      { nombre: 'Red de saliencia',            color: 'var(--sal)',     corto: 'Saliencia' },
  gnw:      { nombre: 'Espacio neuronal global (GNW)', color: 'var(--consc)', corto: 'GNW' },
  posterior:{ nombre: '"Zona posterior caliente"',   color: '#9A5FD0',        corto: 'Posterior' },
  // APM · Percepción (Tema 4)
  vision:   { nombre: 'Vía visual primaria (ojo → NGL → V1)', color: 'var(--vision)', corto: 'Vía visual' },
  que:      { nombre: 'Vía ventral · "qué"',          color: '#7B4FC0',        corto: 'Ventral (qué)' },
  como:     { nombre: 'Vía dorsal · "dónde/cómo"',    color: '#1E9A86',        corto: 'Dorsal (cómo)' },
  social:   { nombre: 'Percepción social (caras, cuerpos, mirada)', color: '#E08A2E', corto: 'Social' },
  // APM · Percepción (Tema 5) y Memoria (Temas 6–7)
  auditiva: { nombre: 'Vía auditiva (cóclea → tronco → tálamo → A1)', color: 'var(--audic)', corto: 'Auditiva' },
  quimio:   { nombre: 'Olfato y gusto (sentidos químicos)', color: 'var(--quimio)', corto: 'Olfato y gusto' },
  somato:   { nombre: 'Sistema somatosensorial (tacto, propiocepción)', color: 'var(--somato)', corto: 'Somatosensorial' },
  dolor:    { nombre: '"Matriz del dolor"', color: '#C8452F', corto: 'Dolor' },
  memMT:    { nombre: 'Red fronto-parietal de la memoria de trabajo', color: 'var(--breve)', corto: 'Memoria de trabajo' },
  memDecl:  { nombre: 'Memoria declarativa (lóbulo temporal medial)', color: 'var(--mlp)', corto: 'Declarativa' },
  memProc:  { nombre: 'Memoria no declarativa (hábitos, condicionamiento)', color: '#8A6D1E', corto: 'No declarativa' },
};

export const REGIONES = {
  // ---------------- Vista lateral ----------------
  fef: {
    nombre: 'Campos oculares frontales', aka: 'FEF · frontal eye fields', vista: 'lateral', x: 395, y: 104,
    lugar: 'Corteza frontal, área premotora',
    funcion: 'Planifican e inician los movimientos sacádicos de los ojos y desplazan la atención SIN mover los ojos (atención encubierta). Nodo de la red dorsal.',
    lesion: 'Peor preparación de sacadas y de desplazamientos del foco.',
    redes: ['orient', 'dorsal'],
  },
  dlpfc: {
    nombre: 'Corteza prefrontal lateral (dorsolateral)', aka: 'CPF lateral · dlPFC', vista: 'lateral', x: 472, y: 150,
    lugar: 'Lóbulo frontal, cara lateral, por delante de áreas motoras y premotoras',
    funcion: 'Configura y reconfigura la regla que gobierna la conducta; mantiene el set de tarea. En alerta, las regiones frontales evalúan las demandas momento a momento y ajustan el nivel de alerta (más peso cuando la alerta es endógena). Centro de conexión del GNW. En memoria: núcleo, con la parietal posterior, de la red fronto-parietal que sostiene y manipula la información en la memoria de trabajo. Con la ventrolateral, inhibe las huellas que compiten en la recuperación (interferencia) y monitoriza la fuente de los recuerdos.',
    lesion: 'Perseveración, más interferencia y dificultad para cambiar de regla.',
    redes: ['control', 'alerta', 'gnw', 'memMT'],
  },
  vlpfc: {
    nombre: 'Corteza frontal inferior derecha', aka: 'CPF ventrolateral · giro frontal inferior', vista: 'lateral', x: 470, y: 236,
    lugar: 'Lóbulo frontal, parte inferior, hemisferio derecho',
    funcion: 'Junto a la TPJ forma la red ventral: reorientación ante eventos inesperados. También forma parte del eje fronto-parietal lateral del control ejecutivo y de las áreas frontales derechas de la alerta.',
    lesion: 'Problemas de control y de reorientación ante lo inesperado.',
    redes: ['ventral', 'control', 'alerta'],
  },
  spl: {
    nombre: 'Lóbulo parietal superior', aka: 'LPS · SPL', vista: 'lateral', x: 250, y: 86,
    lugar: 'Lóbulo parietal, parte superior',
    funcion: 'Nodo de la red dorsal: orientación guiada por metas (endógena) y "mapa de prioridad". En alerta, las regiones parietales sostienen una preparación de base y la distribuyen espacialmente (más peso cuando la alerta es exógena). En memoria de trabajo, el surco intraparietal es nodo de la red fronto-parietal de mantenimiento.',
    lesion: 'Dificultad para desplazar y mantener el foco hacia donde marca la meta. En percepción, las lesiones de la vía dorsal pueden producir ataxia óptica (dificultad para coordinar acciones con la visión).',
    redes: ['orient', 'dorsal', 'alerta', 'control', 'gnw', 'como', 'memMT'],
  },
  ipl: {
    nombre: 'Parietal inferior · giro angular', aka: 'LPI · corteza parietal posterior', vista: 'lateral', x: 198, y: 176,
    lugar: 'Lóbulo parietal, parte inferior y posterior',
    funcion: 'Parietal posterior (sobre todo derecho): asociado al DESENGANCHE de la atención. El giro angular es nodo de la red por defecto. Parte del circuito fronto-parietal de alerta y del eje posterior que construye contenidos conscientes. En percepción, el parietal posterior es el destino de la vía dorsal ("dónde/cómo"): análisis espacial, direccional y visomotor para guiar la acción. Integra la información somatosensorial con la visual y la vestibular (esquema corporal, alcanzar y asir). En memoria de trabajo, el parietal inferior izquierdo participa en el bucle fonológico.',
    lesion: 'Lesión derecha → heminegligencia del lado izquierdo (fallo de desenganche).',
    redes: ['orient', 'alerta', 'dmn', 'posterior', 'control', 'como', 'somato', 'memMT'],
  },
  tpj: {
    nombre: 'Unión temporoparietal', aka: 'TPJ · temporo-parietal junction', vista: 'lateral', x: 258, y: 230,
    lugar: 'Donde se unen lóbulo temporal y parietal (hemisferio derecho)',
    funcion: 'Núcleo de la red ventral: detecta lo saliente y lo no previsto y manda la señal de "soltar" el foco actual (desenganche ante señales relevantes no previstas). Incluida en la región parietal posterior del desenganche.',
    lesion: 'Heminegligencia (sobre todo lesión derecha): omisión sistemática del hemicampo contralateral.',
    redes: ['orient', 'ventral', 'posterior'],
  },
  insula: {
    nombre: 'Ínsula anterior', aka: 'corteza insular', vista: 'lateral', x: 380, y: 262, profundo: true,
    lugar: 'Escondida bajo la cisura lateral (Silvio)',
    funcion: 'Con la corteza cingulada anterior detecta conflicto, error y carga, e indica que hace falta más control. Núcleo de la red de saliencia: conmutador entre modos internos (RND) y externos (redes de tarea). En percepción, en la profundidad de la cisura lateral (con el opérculo frontal y parietal) está el córtex gustativo primario. Forma parte de la "matriz del dolor".',
    lesion: 'Pobre detección de errores y ajustes insuficientes tras el conflicto.',
    redes: ['control', 'sal', 'quimio', 'dolor'],
  },
  occ: {
    nombre: 'Corteza occipital (visual)', aka: 'cortezas posteriores', vista: 'lateral', x: 112, y: 210,
    lugar: 'Lóbulo occipital',
    funcion: 'Construye los detalles específicos de lo que vemos. Parte de la "zona posterior caliente": el contenido perceptivo consciente requiere bucles recurrentes en estas áreas.',
    lesion: '—',
    redes: ['posterior'],
  },
  octemp: {
    nombre: 'Corteza occipitotemporal', aka: 'vía ventral · temporal inferior', vista: 'lateral', x: 210, y: 300,
    lugar: 'Cara inferior entre lóbulo occipital y temporal',
    funcion: 'Codifica rasgos y objetos (color, forma). En el GNW, la primera condición para la consciencia es que existan representaciones activas aquí (p. ej., neuronas occipitotemporales que codifican el objeto). En percepción, la vía ventral ("qué") acaba en el lóbulo temporal inferior: reconocimiento de objetos, formas, colores y rostros, con acceso a la memoria visual a largo plazo. En memoria, las regiones temporales laterales e inferiores se reclutan sobre todo en las tareas semánticas (representación de conceptos y significados).',
    lesion: 'Lesión de la vía ventral → agnosia visual: no se reconocen objetos o caras, aunque se interactúa con ellos con eficacia.',
    redes: ['posterior', 'que', 'memDecl'],
  },

  // ---- Percepción visual (Tema 4 de APM) ----
  v1: {
    nombre: 'V1 · corteza visual primaria', aka: 'corteza estriada · área 17 de Brodmann', vista: 'lateral', x: 100, y: 240,
    lugar: 'Lóbulo occipital (polo occipital)',
    funcion: 'Primera estación cortical. Recibe del NGL (canales magnocelular, parvocelular y koniocelular) y mantiene un mapa retinotópico con magnificación cortical de la fóvea. Neuronas con campos receptivos pequeños, selectivas a orientación, frecuencia espacial, contraste y, en menor medida, dirección local y disparidad binocular. Organizada en columnas de orientación y de dominancia ocular (hipercolumnas): detector de contornos y texturas; sus neuronas doble-oponentes detectan bordes de color.',
    lesion: '—',
    redes: ['vision', 'que', 'como'],
  },
  mt: {
    nombre: 'MT/V5 · área mediotemporal', aka: 'vía dorsal · movimiento', vista: 'lateral', x: 172, y: 240,
    lugar: 'Unión occipitotemporal lateral (vía dorsal)',
    funcion: 'Especialización clara para el movimiento: neuronas selectivas a dirección, velocidad y coherencia, con campos receptivos más extensos que V1, que integran señales locales en un movimiento global. Fuerte contribución magnocelular.',
    lesion: 'Lesión bilateral → akinetopsia: el entorno se ve como una sucesión de imágenes fijas.',
    redes: ['como'],
  },
  eba: {
    nombre: 'EBA · área extraestriada del cuerpo', aka: 'Extrastriate Body Area', vista: 'lateral', x: 128, y: 268,
    lugar: 'Corteza occipitotemporal lateral',
    funcion: 'Se activa de forma selectiva ante imágenes de cuerpos o partes del cuerpo, incluso sin rostro.',
    lesion: '—',
    redes: ['social'],
  },
  v4: {
    nombre: 'V4', aka: 'vía ventral · color y forma', vista: 'lateral', x: 152, y: 294,
    lugar: 'Corteza occipital ventral (vía ventral)',
    funcion: 'Región crucial para la percepción consciente del color: combina forma, color y contexto de iluminación y permite la constancia de color. Mayor peso parvocelular/koniocelular.',
    lesion: 'Lesión de V4 y zonas occipitotemporales próximas → acromatopsia cortical: se pierde la experiencia consciente del color, pero se mantienen agudeza, brillo y formas.',
    redes: ['que'],
  },
  ffa: {
    nombre: 'FFA · área fusiforme de las caras', aka: 'giro fusiforme · Fusiform Face Area', vista: 'lateral', x: 262, y: 330,
    lugar: 'Región ventral del lóbulo temporal',
    funcion: 'Responde con más intensidad a rostros que a cualquier otro estímulo visual, incluso degradados o invertidos: procesamiento holístico de la cara. El giro fusiforme también interviene en la diferenciación figura-fondo dentro de la vía ventral.',
    lesion: 'Prosopagnosia: no se reconocen rostros familiares aunque se identifiquen objetos.',
    redes: ['social', 'que'],
  },
  sts: {
    nombre: 'STS · surco temporal superior', aka: 'STS posterior', vista: 'lateral', x: 305, y: 288,
    lugar: 'Lóbulo temporal, cara lateral',
    funcion: 'Se activa ante cambios dinámicos de la expresión facial y de la dirección de la mirada (seguimiento de la mirada, integrado con circuitos atencionales). Su parte posterior analiza el movimiento biológico: caminar, gesticular.',
    lesion: '—',
    redes: ['social'],
  },

  // ---------------- Vista medial ----------------
  acc: {
    nombre: 'Corteza cingulada anterior', aka: 'CCA · ACC', vista: 'medial', x: 418, y: 140,
    lugar: 'Cara medial del frontal, encima del cuerpo calloso',
    funcion: 'Monitorización: detecta conflicto, error y carga, y avisa de que hace falta más control (eje cingulado-insular, mantenimiento del set). Nodo de la red de saliencia y centro de conexión del GNW. Forma parte de la "matriz del dolor": aspectos afectivos (desagrado, sufrimiento) y evaluativos.',
    lesion: 'Pobre detección de errores y ajustes insuficientes tras el conflicto.',
    redes: ['control', 'sal', 'gnw', 'dolor'],
  },
  presma: {
    nombre: 'Área presuplementaria motora', aka: 'pre-SMA', vista: 'medial', x: 362, y: 88,
    lugar: 'Cara medial del frontal, delante del área motora suplementaria',
    funcion: 'Forma parte del eje cingulado-insular (CCA/pre-SMA + ínsula anterior): mantenimiento del set y vigilancia del rendimiento.',
    lesion: '—',
    redes: ['control'],
  },
  mpfc: {
    nombre: 'Corteza prefrontal medial', aka: 'CPFm', vista: 'medial', x: 494, y: 196,
    lugar: 'Cara medial del lóbulo frontal',
    funcion: 'Nodo principal de la red por defecto: autorreferencia, recuerdo autobiográfico, prospección y "divagación".',
    lesion: '—',
    redes: ['dmn', 'memDecl'],
  },
  pcc: {
    nombre: 'Cingulado posterior / precúneo', aka: 'CCP · precuneus', vista: 'medial', x: 222, y: 132,
    lugar: 'Cara medial del parietal',
    funcion: 'Nodo principal de la red por defecto (más activa en reposo y procesos dirigidos internamente).',
    lesion: '—',
    redes: ['dmn'],
  },
  tal: {
    nombre: 'Tálamo', aka: 'núcleos intralaminares · núcleo reticular', vista: 'medial', x: 312, y: 208, profundo: true,
    lugar: 'Diencéfalo, en el centro del cerebro',
    funcion: 'Mucho más que un relevo: organiza la conectividad efectiva entre cortezas y sincroniza la comunicación entre nodos. Alerta: actividad anticipatoria ante señales de aviso (pulvinar e intralaminares). Control: sincroniza nodos y estabiliza la coordinación con sistemas sensoriales y motores. Consciencia: sistema talamocortical (núcleo reticular regulador). En percepción, casi todas las vías sensoriales hacen relevo aquí: el geniculado medial (audición), el núcleo ventral posteromedial (gusto) y los núcleos que reciben las vías lemniscal y espinotalámica (tacto, dolor, temperatura). El olfato es la excepción: llega a la corteza sin relevo talámico previo. En memoria, con los ganglios basales, participa en seleccionar y actualizar lo que se mantiene en la memoria de trabajo y en la consolidación sistémica.',
    lesion: 'Enlentecimiento, variabilidad excesiva y desorganización del set atencional.',
    redes: ['alerta', 'control', 'gnw', 'auditiva', 'quimio', 'somato', 'dolor', 'memMT', 'memProc'],
  },
  pulv: {
    nombre: 'Pulvinar (tálamo)', aka: 'tálamo posterior', vista: 'medial', x: 278, y: 222, profundo: true,
    lugar: 'Parte posterior del tálamo',
    funcion: 'REENGANCHE: estabiliza el foco en la nueva localización y eleva su prioridad, acoplando cortezas visuales y redes fronto-parietales. También papel destacado en la alerta, y conmutador/sincronizador de rutas en el GNW.',
    lesion: 'Selección inestable: cuesta mantener la prioridad del objetivo y filtrar distractores cercanos → más TR y errores.',
    redes: ['orient', 'alerta', 'gnw'],
  },
  bg: {
    nombre: 'Ganglios basales', aka: 'estriado', vista: 'medial', x: 356, y: 210, profundo: true,
    lugar: 'Núcleos profundos (más laterales que el tálamo)',
    funcion: 'Abren o bloquean la compuerta de acceso a la memoria de trabajo y pueden aplicar un freno global para aplazar o detener la respuesta. En memoria: aprendizaje de habilidades y hábitos (memoria procedimental); en la memoria de trabajo, modulan qué patrones se refuerzan y cuáles se debilitan.',
    lesion: 'Impulsividad o fallos al detener respuestas ya iniciadas.',
    redes: ['control', 'memProc', 'memMT'],
  },
  bfcol: {
    nombre: 'Prosencéfalo basal colinérgico', aka: 'sistema colinérgico basal', vista: 'medial', x: 392, y: 236, profundo: true,
    lugar: 'Base del prosencéfalo',
    funcion: 'Subsistema neuromodulador de la alerta (acetilcolina): priorización sensorial. Se coordina con el sistema noradrenérgico.',
    lesion: '—',
    redes: ['alerta'],
  },
  sc: {
    nombre: 'Colículo superior', aka: 'mesencéfalo', vista: 'medial', x: 270, y: 252,
    lugar: 'Techo del mesencéfalo (tronco encefálico)',
    funcion: 'DESPLAZAMIENTO: integra señales sensoriales y programas de orientación; programación rápida de cambios de mirada y de foco.',
    lesion: 'Empeora tanto la iniciación de sacadas como la orientación encubierta.',
    redes: ['orient'],
  },
  lc: {
    nombre: 'Locus coeruleus', aka: 'sistema noradrenérgico · LC–NA', vista: 'medial', x: 296, y: 290,
    lugar: 'Tronco encefálico (protuberancia)',
    funcion: 'Libera noradrenalina y ajusta la GANANCIA de los circuitos. Actividad fásica (por señal de aviso o meta interna) → pico de preparación y TR más cortos. Actividad tónica → mantiene la vigilancia en el tiempo.',
    lesion: 'Nivel demasiado bajo → lapsos. Nivel demasiado alto → impulsividad.',
    redes: ['alerta'],
  },
  rf: {
    nombre: 'Formación reticular', aka: 'sistema reticular activador', vista: 'medial', x: 300, y: 338,
    lugar: 'Núcleo del tronco encefálico',
    funcion: 'Moruzzi y Magoun (1949): su estimulación aumentaba la activación (arousal). Hoy la idea de un "centro" único se ha sustituido por varios subsistemas neuromoduladores.',
    lesion: '—',
    redes: ['alerta'],
  },
  hipp: {
    nombre: 'Hipocampo', aka: 'lóbulo temporal medial', vista: 'medial', x: 352, y: 284, profundo: true,
    lugar: 'Cara medial del lóbulo temporal',
    funcion: 'Estructura relacionada con la memoria que contribuye a la red por defecto. Núcleo del lóbulo temporal medial: imprescindible para formar nuevos recuerdos declarativos (episódicos y semánticos); liga el estímulo con su contexto espacio-temporal (evocación contextual). En la consolidación sistémica, su papel disminuye con el tiempo (modelo estándar) o sigue siendo necesario para los detalles episódicos (huellas múltiples). Integra varias modalidades y puede generar expectativas perceptivas.',
    lesion: 'Amnesia anterógrada: no se forman nuevos recuerdos declarativos, pero se conservan la memoria a corto plazo, el priming y el aprendizaje de habilidades (caso H.M.).',
    redes: ['dmn', 'memDecl'],
  },  ngl: {
    nombre: 'NGL · núcleo geniculado lateral', aka: 'tálamo visual', vista: 'medial', x: 232, y: 214, profundo: true,
    lugar: 'Tálamo',
    funcion: 'Estación de relevo y filtrado entre la retina y V1. No solo retransmite: participa en la rivalidad binocular. Recodifica la señal de los conos en tres canales oponentes (rojo–verde, azul–amarillo y luminancia).',
    lesion: '—',
    redes: ['vision'],
  },
  quiasma: {
    nombre: 'Quiasma óptico', aka: 'cruce de los nervios ópticos', vista: 'medial', x: 425, y: 262,
    lugar: 'Base del cerebro, donde se unen los dos nervios ópticos',
    funcion: 'Cruce parcial de fibras: las de la mitad interna (nasal) de cada retina pasan al hemisferio opuesto; las de la mitad externa (temporal) siguen en el mismo lado. Así el campo visual derecho se procesa en el hemisferio izquierdo, y viceversa.',
    lesion: '—',
    redes: ['vision'],
  },
  amig: {
    nombre: 'Amígdala', aka: 'lóbulo temporal medial', vista: 'medial', x: 405, y: 302, profundo: true,
    lugar: 'Cara medial del lóbulo temporal',
    funcion: 'En la percepción de caras, especialmente sensible a señales emocionales de amenaza o de relevancia afectiva. En el olfato, parte del complejo amigdalino pertenece a la corteza olfatoria primaria. Participa en el componente emocional del dolor y en el aprendizaje de respuestas emocionales condicionadas (sobre todo ante estímulos aversivos).',
    lesion: '—',
    redes: ['social', 'quimio', 'dolor', 'memProc'],
  },
  // ---------------- APM · Tema 5 (percepción no visual) y Temas 6–7 (memoria) ----------------
  a1: {
    nombre: 'A1 · corteza auditiva primaria', aka: 'circunvolución de Heschl', vista: 'lateral', x: 330, y: 262,
    lugar: 'Lóbulo temporal, cara superior, dentro de la cisura lateral',
    funcion: 'Primera estación cortical de la audición. Organización tonotópica: las neuronas se ordenan según la frecuencia a la que responden mejor, de graves a agudos. Responde a propiedades relativamente simples (bandas de frecuencia, cambios de intensidad). En memoria, la corteza auditiva sostiene la memoria ecoica.',
    lesion: '—',
    redes: ['auditiva'],
  },
  a2: {
    nombre: 'Corteza auditiva secundaria y de asociación', aka: 'giro temporal superior', vista: 'lateral', x: 372, y: 292,
    lugar: 'Lóbulo temporal superior, alrededor de A1',
    funcion: 'Análisis más complejos: patrones sonoros, secuencias temporales, contornos melódicos, rasgos fonéticos del habla. De aquí salen una corriente dorsal ("dónde/cómo", hacia parietal y frontal) y otra ventral ("qué", identificación de objetos sonoros y habla).',
    lesion: '—',
    redes: ['auditiva'],
  },
  s1: {
    nombre: 'S1 · corteza somatosensorial primaria', aka: 'circunvolución poscentral · áreas 3, 1 y 2', vista: 'lateral', x: 300, y: 122,
    lugar: 'Lóbulo parietal, justo detrás del surco central',
    funcion: 'Procesamiento inicial del tacto (tactopresión, vibración), la propiocepción y la cinestesia. Organización somatotópica: el homúnculo somatosensorial de Penfield, con manos, labios y cara agrandados según su sensibilidad. Forma parte de la "matriz del dolor" (aspectos sensoriales).',
    lesion: '—',
    redes: ['somato', 'dolor'],
  },
  m1: {
    nombre: 'M1 · corteza motora primaria', aka: 'circunvolución precentral', vista: 'lateral', x: 352, y: 120,
    lugar: 'Lóbulo frontal, justo delante del surco central',
    funcion: 'Homúnculo motor de Penfield: representación somatotópica según la precisión del control motor (manos y cara muy amplias). Mantiene una retroalimentación estrecha con las áreas somatosensoriales para ajustar el movimiento.',
    lesion: '—',
    redes: ['somato'],
  },
  s2: {
    nombre: 'S2 · corteza somatosensorial secundaria', aka: 'opérculo parietal', vista: 'lateral', x: 292, y: 226,
    lugar: 'Lóbulo parietal, borde superior de la cisura lateral',
    funcion: 'Recibe del tálamo y de S1. Integración bilateral, reconocimiento táctil de objetos (estereognosia) y enlace con memoria y emoción a través del sistema límbico. Parte de la "matriz del dolor".',
    lesion: '—',
    redes: ['somato', 'dolor'],
  },
  cereb: {
    nombre: 'Cerebelo', aka: 'cerebellum', vista: 'lateral', x: 180, y: 342,
    lugar: 'Parte posterior e inferior, bajo el lóbulo occipital',
    funcion: 'En memoria no declarativa: aprendizaje de habilidades y respuestas motoras condicionadas (p. ej., el parpadeo condicionado ante un tono asociado a un soplo de aire).',
    lesion: '—',
    redes: ['memProc'],
  },
  ofc: {
    nombre: 'Corteza orbitofrontal', aka: 'COF · prefrontal ventral', vista: 'medial', x: 486, y: 258,
    lugar: 'Base de los lóbulos frontales, sobre las órbitas',
    funcion: 'Integra olfato, gusto y somatosensación oral (textura, temperatura) con la valoración afectiva: valor hedónico (agradable/desagradable), selección de alimentos, control de la ingesta y decisiones.',
    lesion: '—',
    redes: ['quimio'],
  },
  bulbo: {
    nombre: 'Bulbo olfatorio', aka: 'glomérulos olfatorios', vista: 'medial', x: 512, y: 288,
    lugar: 'Base del encéfalo, encima de la cavidad nasal',
    funcion: 'Recibe los axones de las neuronas receptoras olfatorias. Las fibras con el mismo tipo de receptor convergen en un glomérulo: cada olor es un patrón espacial de glomérulos activos (código combinatorio).',
    lesion: '—',
    redes: ['quimio'],
  },
  piri: {
    nombre: 'Corteza piriforme', aka: 'corteza olfatoria primaria', vista: 'medial', x: 378, y: 326, profundo: true,
    lugar: 'Regiones basales y mediales del lóbulo temporal',
    funcion: 'Corteza olfatoria primaria (con parte del complejo amigdalino), integrada en el sistema límbico. Recibe directamente del bulbo, sin relevo previo en el tálamo.',
    lesion: '—',
    redes: ['quimio'],
  },
  peri: {
    nombre: 'Corteza perirrinal', aka: 'lóbulo temporal medial', vista: 'medial', x: 328, y: 318, profundo: true,
    lugar: 'Cara medial del lóbulo temporal, junto al hipocampo',
    funcion: 'Sustenta la familiaridad en el reconocimiento: procesa la fuerza e intensidad del estímulo de forma rápida, sin reconstruir el marco episódico.',
    lesion: '—',
    redes: ['memDecl'],
  },
  tronco: {
    nombre: 'Tronco del encéfalo', aka: 'bulbo raquídeo · protuberancia · mesencéfalo', vista: 'medial', x: 316, y: 372,
    lugar: 'Entre la médula espinal y el diencéfalo',
    funcion: 'Primeros relevos centrales: núcleos cocleares, complejo olivar superior (diferencias entre oídos) y colículo inferior en audición; núcleo del tracto solitario en el gusto; núcleos donde hace sinapsis la vía lemniscal (tacto fino). La sustancia gris periacueductal y otros núcleos envían vías descendentes que modulan el dolor en la médula.',
    lesion: '—',
    redes: ['auditiva', 'quimio', 'somato', 'dolor'],
  },
};

// Recorridos "cómo viaja la señal" que el cerebro puede animar
export const RUTAS = {
  auditiva: {
    titulo: 'Del oído a la corteza auditiva',
    red: 'auditiva',
    pasos: [
      { r: 'tronco', t: 'Tronco del encéfalo', d: 'El nervio coclear llega a los núcleos cocleares; el complejo olivar superior compara los dos oídos (localización binaural) y la señal sube al colículo inferior.' },
      { r: 'tal', t: 'Geniculado medial', d: 'Relevo en el núcleo geniculado medial del tálamo.' },
      { r: 'a1', t: 'A1 (Heschl)', d: 'Corteza auditiva primaria, con mapa tonotópico de graves a agudos.' },
      { r: 'a2', t: 'Secundaria y asociación', d: 'Patrones complejos, habla y música. Se separan una corriente dorsal ("dónde/cómo") y otra ventral ("qué").' },
    ],
  },
  olfato: {
    titulo: 'Del olor a la emoción',
    red: 'quimio',
    pasos: [
      { r: 'bulbo', t: 'Bulbo olfatorio', d: 'Los axones de las neuronas receptoras convergen en glomérulos: cada olor, un patrón.' },
      { r: 'piri', t: 'Corteza piriforme', d: 'Corteza olfatoria primaria, alcanzada directamente, sin relevo en el tálamo.' },
      { r: 'amig', t: 'Amígdala', d: 'Parte del complejo amigdalino: conexión límbica con la emoción y la memoria.' },
      { r: 'ofc', t: 'Orbitofrontal', d: 'Valor hedónico del olor e integración con otros sentidos (el tálamo interviene en esta fase posterior).' },
    ],
  },
  gusto: {
    titulo: 'De la lengua al córtex gustativo',
    red: 'quimio',
    pasos: [
      { r: 'tronco', t: 'Núcleo del tracto solitario', d: 'Los nervios facial (VII), glosofaríngeo (IX) y vago (X) convergen en el NTS del bulbo raquídeo.' },
      { r: 'tal', t: 'Tálamo', d: 'Núcleo ventral posteromedial.' },
      { r: 'insula', t: 'Córtex gustativo primario', d: 'En la profundidad de la cisura lateral: ínsula y opérculo frontal y parietal.' },
      { r: 'ofc', t: 'Orbitofrontal', d: 'Se integra con olfato, textura y temperatura: ¿me gusta?, ¿sigo comiendo?' },
    ],
  },
  tacto: {
    titulo: 'Tacto fino: vía lemniscal',
    red: 'somato',
    pasos: [
      { r: 'tronco', t: 'Bulbo raquídeo', d: 'Las fibras suben por los cordones dorsales de la médula y hacen sinapsis en el bulbo.' },
      { r: 'tal', t: 'Tálamo', d: 'Se integran las señales de las vías lemniscal y espinotalámica.' },
      { r: 's1', t: 'S1', d: 'Circunvolución poscentral, con su mapa somatotópico (homúnculo).' },
      { r: 's2', t: 'S2', d: 'Integración bilateral y reconocimiento táctil de objetos (estereognosia).' },
      { r: 'ipl', t: 'Parietal posterior', d: 'Se une a la visión y al sistema vestibular: esquema corporal y movimientos dirigidos a metas.' },
    ],
  },
  dolor: {
    titulo: 'La matriz del dolor',
    red: 'dolor',
    pasos: [
      { r: 'tal', t: 'Tálamo', d: 'La vía espinotalámica (sistema anterolateral) lleva dolor y temperatura hasta el tálamo.' },
      { r: 's1', t: 'S1 y S2', d: 'Aspectos sensoriales: dónde duele y cuánto.' },
      { r: 'insula', t: 'Ínsula', d: 'Parte de la red distribuida del dolor.' },
      { r: 'acc', t: 'Cingulada anterior', d: 'Aspectos afectivos y evaluativos: desagrado, sufrimiento, valoración de amenaza.' },
      { r: 'amig', t: 'Amígdala', d: 'Componente emocional del dolor.' },
    ],
  },
  mt: {
    titulo: 'Mantener y manipular: memoria de trabajo',
    red: 'memMT',
    pasos: [
      { r: 'dlpfc', t: 'Prefrontal dorsolateral', d: 'Control ejecutivo: activación sostenida mientras hay que retener; equilibra estabilidad y flexibilidad.' },
      { r: 'spl', t: 'Surco intraparietal', d: 'Núcleo parietal de la red fronto-parietal de mantenimiento.' },
      { r: 'ipl', t: 'Parietal inferior izq.', d: 'Material verbal: bucle fonológico (con regiones frontales inferiores y premotoras del plan articulatorio).' },
      { r: 'bg', t: 'Ganglios basales y tálamo', d: 'Seleccionan, mantienen y actualizan qué patrones se refuerzan y cuáles se debilitan.' },
    ],
  },
  orientacion: {
    titulo: 'Orientar la atención',
    red: 'orient',
    pasos: [
      { r: 'tpj', t: 'Desenganche', d: 'La corteza parietal posterior derecha (incluida la TPJ) retira la prioridad del lugar que estabas atendiendo.' },
      { r: 'fef', t: 'Desplazamiento (1)', d: 'Los campos oculares frontales preparan el movimiento del foco (con o sin mover los ojos).' },
      { r: 'sc', t: 'Desplazamiento (2)', d: 'El colículo superior programa rápido el cambio de mirada y de foco. Eje fronto-parietal–colicular.' },
      { r: 'pulv', t: 'Reenganche', d: 'El pulvinar estabiliza el foco en el nuevo sitio y le da prioridad frente a la competencia.' },
    ],
  },
  alerta: {
    titulo: 'Señal de aviso → respuesta más rápida',
    red: 'alerta',
    pasos: [
      { r: 'lc', t: 'Descarga fásica', d: 'El pitido de aviso dispara el locus coeruleus: liberación de noradrenalina.' },
      { r: 'tal', t: 'Tálamo anticipa', d: 'Aumento anticipatorio de la actividad en el tálamo (pulvinar, intralaminares).' },
      { r: 'ipl', t: 'Parietal prepara', d: 'Las regiones parietales sostienen la preparación de base y la distribuyen en el espacio.' },
      { r: 'dlpfc', t: 'Frontal ajusta', d: 'Las regiones frontales evalúan la demanda y ajustan el nivel de alerta → tiempos de reacción más cortos.' },
    ],
  },
  control: {
    titulo: 'Resolver un conflicto (p. ej., Stroop)',
    red: 'control',
    pasos: [
      { r: 'acc', t: 'Detecta el conflicto', d: 'La cingulada anterior (con la ínsula anterior) detecta conflicto o error: "¡hace falta más control!".' },
      { r: 'dlpfc', t: 'Refuerza la regla', d: 'La prefrontal lateral aumenta la ganancia de la regla correcta ("nombra el color").' },
      { r: 'bg', t: 'Compuerta y freno', d: 'Los ganglios basales abren/cierran el paso a la memoria de trabajo y frenan la respuesta inadecuada.' },
      { r: 'tal', t: 'Sincroniza', d: 'El tálamo sincroniza los nodos y los coordina con sistemas sensoriales y motores.' },
    ],
  },
  vision: {
    titulo: 'Del ojo a la corteza visual',
    red: 'vision',
    pasos: [
      { r: 'quiasma', t: 'Cruce parcial', d: 'Las fibras nasales de cada retina cruzan al hemisferio opuesto; las temporales siguen en su lado. Campo visual derecho → hemisferio izquierdo.' },
      { r: 'ngl', t: 'Relevo y filtrado', d: 'El núcleo geniculado lateral del tálamo filtra la señal y la recodifica (canales oponentes). Participa en la rivalidad binocular.' },
      { r: 'v1', t: 'Primera estación cortical', d: 'V1 conserva el mapa retinotópico y extrae rasgos locales: orientación, frecuencia espacial, contraste, movimiento elemental.' },
    ],
  },
  que: {
    titulo: 'Vía ventral: ¿qué es?',
    red: 'que',
    pasos: [
      { r: 'v1', t: 'Rasgos locales', d: 'V1 detecta bordes y contornos (también de color).' },
      { r: 'v4', t: 'Color y forma', d: 'V4 combina forma, color e iluminación: constancia de color.' },
      { r: 'octemp', t: 'Objetos', d: 'El temporal inferior reconoce objetos y formas, con acceso a la memoria visual a largo plazo.' },
      { r: 'ffa', t: 'Caras', d: 'El área fusiforme responde de forma preferente a los rostros.' },
    ],
  },
  como: {
    titulo: 'Vía dorsal: ¿dónde está y cómo actúo?',
    red: 'como',
    pasos: [
      { r: 'v1', t: 'Rasgos locales', d: 'La señal magnocelular (rápida, movimiento, periferia) sale de V1.' },
      { r: 'mt', t: 'Movimiento', d: 'MT/V5 integra el movimiento global: dirección, velocidad y coherencia.' },
      { r: 'ipl', t: 'Espacio y acción', d: 'El parietal posterior analiza el espacio y guía la acción en tiempo real, de forma rápida y poco consciente.' },
    ],
  },
};
