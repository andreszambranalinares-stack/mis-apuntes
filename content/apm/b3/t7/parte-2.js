// Tema 7 · Partes III–IV: olvido y recuperación

export const olvidoMcp = {
  id: 'olvidoMcp', num: '4.1', parte: 'III', red: 'olvido',
  titulo: 'El olvido en la memoria a corto plazo',
  tituloHtml: 'El olvido a <em>corto plazo</em>',
  lead: 'En la MCP, olvidar es necesario para no saturarse. Con Brown–Peterson el recuerdo cae a niveles de azar en unos 15–18 s. Keppel y Underwood y Wickens mostraron que buena parte de ese olvido es interferencia proactiva, y que cambiar de categoría la libera.',
  minutos: 14, viz: ['Brown–Peterson', 'Liberación de la interferencia proactiva'],
  bloques: [
    { t: 'p', html: 'La MCP tiene capacidad limitada, mantiene la información poco tiempo y depende de la atención y del repaso subvocal. En ella el olvido es una <b>condición adaptativa</b>: hay que "desalojar" lo obsoleto para no saturarse y dejar sitio a lo nuevo.' },
    { t: 'h', html: 'El paradigma de Brown–Peterson' },
    { t: 'p', html: 'Se presenta un <b>trigrama de consonantes</b> (RBG) y un número de tres dígitos desde el que hay que <b>contar hacia atrás en voz alta</b> (436, 435, 434…). La tarea distractora impide el <b>repaso subvocal</b> (como intentar retener un teléfono mientras haces una operación mental exigente). El recuerdo cae muy rápido: hacia los <b>15–18 s</b> se acerca al <b>azar</b>.' },
    { t: 'viz', id: 'brownPeterson', k: 'Experimento', titulo: 'Recuerda el trigrama… contando hacia atrás', desc: 'Memoriza tres consonantes, cuenta hacia atrás el tiempo que toque y escríbelas.', icon: 'flask' },
    { t: 'pares', a: { tag: 'Tiempo', titulo: 'Hipótesis del decaimiento', texto: 'Las representaciones se desvanecen <b>solas con el tiempo</b>: sin repaso, la activación cae por debajo del umbral de conciencia.' }, b: { tag: 'Competencia', titulo: 'Hipótesis de la interferencia', texto: 'No es el tiempo en sí, sino la <b>competencia</b> de otros estímulos: la tarea distractora desplaza la huella original.' } },
    { t: 'h', html: 'La balanza se inclina hacia la interferencia' },
    { t: 'autores', items: [
      { quien: 'Keppel y Underwood', anio: '1962', idea: 'En el <b>primer ensayo</b> el recuerdo era casi perfecto (cerca del 100 %), incluso a 18 s; empeoraba en los siguientes. Si fuera solo decaimiento, caería ya en el primero. Los trigramas anteriores interfieren con los nuevos: <b>interferencia proactiva</b> acumulada ensayo a ensayo.' },
      { quien: 'Wickens, Born y Allen', anio: '1963', idea: '<b>Liberación de la interferencia proactiva</b>: tras varios ensayos de la misma categoría (dígitos), al cambiar a otra (letras) el rendimiento <b>rebota</b> a niveles del primer ensayo. La interferencia es, al menos en parte, <b>específica del material</b>.' },
    ] },
    { t: 'viz', id: 'interferenciaProactiva', k: 'Gráfica', titulo: 'Ensayo a ensayo', desc: 'Mira cómo cae el recuerdo y elige en qué ensayo cambiar de categoría.', icon: 'chart' },
    { t: 'p', html: 'Aplicación: la <b>práctica intercalada</b> (alternar materias, tareas o formatos) rompe la saturación categorial, reduce la interferencia proactiva y favorece la retención a corto plazo.' },
    { t: 'h', html: 'Visión actual' },
    { t: 'p', html: 'Dentro del marco de la memoria de trabajo, el olvido a corto plazo se ve como <b>regulación atencional activa</b>: la actualización exige desalojar lo que ya no sirve a la meta, previniendo la interferencia y protegiendo el foco. Surge de la interacción entre <b>límites de recursos</b>, <b>mantenimiento activo</b> (repaso subvocal), <b>interferencia</b> y, posiblemente, mecanismos de <b>filtrado e inhibición</b>.' },
    { t: 'trampa', items: [
      'Brown–Peterson: cerca del azar hacia los <b>15–18 s</b> sin repaso.',
      'Keppel y Underwood (1962): primer ensayo casi perfecto → el olvido es sobre todo <b>interferencia proactiva</b>.',
      'Wickens, Born y Allen (1963): cambiar de categoría <b>libera</b> la IP.',
      'La práctica <b>intercalada</b> (alternar) reduce la IP; no confundir con la práctica distribuida (espaciar).',
    ] },
    { t: 'esencial', items: [
      'En la MCP el olvido es adaptativo: desalojar para no saturarse.',
      'Brown–Peterson: trigrama + contar hacia atrás → azar en ≈ 15–18 s.',
      'Decaimiento frente a interferencia: Keppel y Underwood (IP acumulada) y Wickens et al. (liberación) apoyan la interferencia.',
      'Práctica intercalada. Hoy: regulación atencional activa con límites, mantenimiento, interferencia e inhibición.',
    ] },
  ],
};

export const olvidoMlp = {
  id: 'olvidoMlp', num: '4.2', parte: 'III', red: 'olvido',
  titulo: 'El olvido en la MLP: modelos clásicos',
  tituloHtml: 'El olvido a <em>largo plazo</em>',
  lead: 'Hoy el olvido a largo plazo se entiende más como un problema de acceso que de pérdida. Los modelos clásicos son el desuso, el fallo de consolidación y la interferencia proactiva y retroactiva, que hoy se explica por competición de respuestas y control inhibitorio prefrontal.',
  minutos: 15, viz: ['Interferencia proactiva y retroactiva', 'Competición de respuestas'],
  bloques: [
    { t: 'p', html: 'Al principio se atribuyó al <b>deterioro de la huella</b> con el paso del tiempo, pero no encaja con la estabilidad de muchos contenidos durante décadas. Hoy se ve sobre todo como un <b>problema de acceso</b>: los códigos siguen almacenados, pero no llegamos a ellos en un momento dado.' },
    { t: 'h', html: 'Modelos clásicos' },
    { t: 'operaciones', items: [
      { titulo: 'Teoría del desuso (Thorndike y Ebbinghaus)', texto: 'Por la <b>ley del ejercicio</b>, las conexiones que se practican se refuerzan y las que caen en desuso se atenúan hasta extinguirse.', tareas: ['El amigo al que ves cada semana frente al compañero de colegio al que no ves desde hace años.'] },
      { titulo: 'Fallo de consolidación', texto: 'Si en la ventana crítica de estabilización hay lesión cerebral, consumo de sustancias, estrés agudo o falta de sueño, el engrama no llega a integrarse: no se olvida, <b>nunca llegó a almacenarse</b> de forma estable.' },
      { titulo: 'Teoría de la interferencia', texto: 'El olvido no es efecto del tiempo, sino de la <b>superposición y conflicto</b> entre recuerdos semejantes.' },
    ] },
    { t: 'h', html: 'Dos direcciones de la interferencia' },
    { t: 'pares', a: { tag: 'Lo viejo estorba a lo nuevo', titulo: 'Interferencia proactiva (IP)', texto: 'Lo aprendido <b>antes</b> obstaculiza el recuerdo de lo <b>posterior</b>.', ej: 'Cambias el PIN de 1234 a 5678 y los primeros días te sale el viejo.', items: ['Laboratorio: "perro–casa" y luego "perro–comida"; al evocar la segunda, irrumpe "casa".'] }, b: { tag: 'Lo nuevo estorba a lo viejo', titulo: 'Interferencia retroactiva (IR)', texto: 'Lo <b>nuevo</b> desdibuja el recuerdo de lo <b>anterior</b>.', ej: 'Tras mudarte, te bloqueas al dar la dirección del piso anterior.', items: ['Laboratorio: "libro–estante" y luego "libro–página"; la nueva desplaza a la original.'] } },
    { t: 'viz', id: 'interferencia', k: 'Simulación', titulo: '¿Proactiva o retroactiva?', desc: 'Aprende dos listas A–B y A–C, elige cuál se evalúa y ajusta los factores.', icon: 'layers' },
    { t: 'h', html: 'Cuatro factores' },
    { t: 'operaciones', items: [
      { titulo: 'Semejanza entre materiales y claves', texto: 'La interferencia es <b>proporcional</b> a la similitud (pares A-B / A-C). Materiales o contextos distintos compiten menos.' },
      { titulo: 'Orden temporal y foco de la evaluación', texto: 'IP: se evalúa lo <b>nuevo</b> e irrumpe lo previo. IR: se evalúa lo <b>antiguo</b> y lo nuevo lo bloquea.' },
      { titulo: 'Fuerza asociativa y grado de aprendizaje', texto: 'Domina la asociación mejor consolidada, más practicada o más reciente: un hábito antiguo arraigado → mucha IP; un ensayo masivo reciente → mucha IR.' },
      { titulo: 'Intervalo temporal y consolidación', texto: 'La IR es máxima si el segundo aprendizaje sigue <b>inmediatamente</b> al primero (interfiere con la consolidación en curso). La IP se acumula ensayo a ensayo sin pausas ni cambios de categoría.' },
    ] },
    { t: 'h', html: '¿Cómo opera la interferencia?' },
    { t: 'pares', a: { tag: 'Proceso 1', titulo: 'Competición de respuestas y sobrecarga de la clave', texto: 'Las huellas ligadas a una misma clave compiten por llegar al umbral; gana la de más fuerza asociativa.', ej: 'Tras "malo–bueno", estudias "malo–papel": "bueno" (más arraigada y con vínculo semántico) bloquea "papel", aunque esta no haya desaparecido.' }, b: { tag: 'Proceso 2', titulo: 'Control atencional e inhibitorio', texto: 'Frente al viejo modelo del <b>desaprendizaje</b> (hoy descartado: el recuerdo original reaparece con las claves adecuadas), las regiones <b>prefrontales dorsolaterales y ventrolaterales</b> <b>inhiben</b> temporalmente las trazas competidoras para seleccionar el objetivo.' } },
    { t: 'clave', html: 'El "olvido" por interferencia es el resultado de la <b>selección ejecutiva</b> y la sobrecarga de la clave, no una degradación física de la red.' },
    { t: 'trampa', items: [
      'IP: lo <b>antiguo</b> interfiere en lo <b>nuevo</b>. IR: lo <b>nuevo</b> interfiere en lo <b>antiguo</b>.',
      'Desuso = Thorndike y Ebbinghaus (ley del ejercicio).',
      'Fallo de consolidación: la información <b>nunca se almacenó</b> de forma estable.',
      'El desaprendizaje está <b>descartado</b>; hoy: competición + inhibición prefrontal.',
      'La IR es máxima con el segundo aprendizaje <b>justo después</b> del primero.',
    ] },
    { t: 'esencial', items: [
      'Olvido en MLP: más problema de acceso que de pérdida.',
      'Desuso (ley del ejercicio), fallo de consolidación (nunca se almacenó) e interferencia.',
      'IP (antiguo → nuevo; PIN) e IR (nuevo → antiguo; dirección anterior).',
      'Factores: semejanza, orden y foco de la evaluación, fuerza asociativa, intervalo y consolidación.',
      'Mecanismos: competición de respuestas/sobrecarga de la clave e inhibición prefrontal (no desaprendizaje).',
    ] },
  ],
};

export const accesibilidad = {
  id: 'accesibilidad', num: '4.2.2–4.2.3', parte: 'III', red: 'olvido',
  titulo: 'Disponibilidad, accesibilidad y neurobiología del olvido',
  tituloHtml: 'Disponible pero <em>inaccesible</em>',
  lead: 'Que un recuerdo esté guardado (disponible) no significa que podamos llegar a él (accesible): la punta de la lengua lo demuestra. Y la neurociencia añade que olvidar también es un proceso biológico activo y adaptativo.',
  minutos: 13, viz: ['Punta de la lengua', 'Olvido intrínseco'],
  bloques: [
    { t: 'pares', a: { tag: 'Está', titulo: 'Disponibilidad', texto: 'Presencia de la huella en la MLP: el recuerdo existe.' }, b: { tag: 'Se alcanza', titulo: 'Accesibilidad', texto: 'Posibilidad de localizarlo y recuperarlo en un momento concreto, con ciertas claves, contextos o tareas.' } },
    { t: 'concepto', tab: 'Fenómeno', red: 'olvido', titulo: 'La "punta de la lengua"', def: 'Certeza de conocer una palabra o un nombre, identificando su primera letra, sus sílabas o palabras que riman, sin poder decirlo. Si surge horas después, estaba <b>disponible pero temporalmente inaccesible</b> (claves insuficientes o bloqueo por candidatos competidores).' },
    { t: 'viz', id: 'puntaLengua', k: 'Juego', titulo: 'Lo tengo en la punta de la lengua', desc: 'Lee la definición. Si no te sale, pide pistas: primera letra, número de sílabas…', icon: 'bulb' },
    { t: 'clave', html: 'El olvido ordinario es, en gran medida, un problema de <b>claves</b> insuficientes o desajustadas respecto al contexto original, no un borrado físico.' },
    { t: 'h', html: 'Neurobiología del olvido' },
    { t: 'p', html: 'Un recuerdo se sustenta en un <b>engrama</b>: una red distribuida de neuronas cuyas propiedades bioeléctricas, <b>densidad de espinas dendríticas</b> y fuerza sináptica cambian con la experiencia. El olvido refleja la plasticidad y reconfiguración de esas redes por tres vías:' },
    { t: 'operaciones', items: [
      { titulo: 'Olvido intrínseco (Davis y Zhong, 2017)', texto: 'Programas neurobiológicos <b>basales</b> que erosionan activamente los engramas lábiles. En animales, circuitos ("<b>células del olvido</b>") con actividad tónica tras aprender que debilitan las sinapsis no reforzadas. Su actividad es <b>máxima en la vigilia activa</b> y <b>baja mucho durante el sueño</b>, que protege lo relevante para consolidarlo. La curva de Ebbinghaus se reinterpreta como la pugna entre consolidación y olvido intrínseco.' },
      { titulo: 'Neurogénesis hipocámpica adulta', texto: 'Se siguen generando neuronas en el hipocampo; integrarlas reconfigura circuitos, desestabiliza redes de recuerdos antiguos y favorece un olvido <b>adaptativo</b> que evita la saturación.' },
      { titulo: 'Debilitamiento sináptico y adaptación funcional', texto: 'Las sinapsis que no se reactivan sufren poda o desensibilización (<b>despotenciación a largo plazo</b>). Un cerebro que no olvidara acumularía detalles irrelevantes y perdería la capacidad de <b>generalizar y abstraer</b>.' },
    ] },
    { t: 'viz', id: 'olvidoIntrinseco', k: 'Simulación', titulo: 'Vigilia, sueño y células del olvido', desc: 'Alterna vigilia y sueño y refuerza algunas sinapsis: mira cuáles sobreviven.', icon: 'clock' },
    { t: 'clave', html: 'Dos realidades complementarias: en lo <b>psicológico</b>, un problema transitorio de accesibilidad que resuelven las claves adecuadas; en lo <b>neurobiológico</b>, un mecanismo activo y adaptativo que mantiene la memoria eficiente y flexible.' },
    { t: 'trampa', items: [
      'Punta de la lengua = <b>disponible</b> pero <b>inaccesible</b>.',
      'Olvido intrínseco: <b>Davis y Zhong (2017)</b>; máximo en <b>vigilia</b>, mínimo en sueño.',
      'La neurogénesis hipocampal favorece el <b>olvido</b> (adaptativo), no solo el aprendizaje.',
      'Despotenciación a largo plazo = debilitamiento de sinapsis no reactivadas.',
    ] },
    { t: 'esencial', items: [
      'Disponibilidad (está guardado) frente a accesibilidad (se puede recuperar ahora).',
      'Punta de la lengua: prueba de la disociación; olvido ordinario = problema de claves.',
      'Engrama: red con cambios en espinas dendríticas y fuerza sináptica.',
      'Olvido intrínseco (Davis y Zhong, 2017), neurogénesis hipocampal y despotenciación: olvido activo y adaptativo.',
    ] },
  ],
};

export const acceso = {
  id: 'acceso', num: '5.1', parte: 'IV', red: 'recup',
  titulo: 'Modalidades y modelos del acceso mnésico',
  tituloHtml: 'Recuperar: <em>recuerdo</em> y <em>reconocimiento</em>',
  lead: 'Un fallo en el examen no siempre es un mal aprendizaje: puede ser una desconexión entre claves. La recuperación va de lo implícito a lo explícito, y tres familias de modelos explican por qué reconocer es más fácil que recordar.',
  minutos: 16, viz: ['Generar y reconocer', 'Recordar o saber'],
  bloques: [
    { t: 'p', html: 'Una codificación rigurosa es indispensable, pero su utilidad depende de poder <b>acceder</b> a la información cuando hace falta. Si en el examen no sale la respuesta, puede ser una <b>desconexión entre las claves</b> de la evaluación y las activadas al estudiar, no un aprendizaje deficiente.' },
    { t: 'h', html: 'El continuo implícito–explícito' },
    { t: 'pares', a: { tag: 'No consciente', titulo: 'Recuperación implícita', texto: 'La experiencia modula percepción, pensamiento o conducta <b>sin propósito</b> ni vivencia de "estar recordando".', items: ['<b>Facilitación perceptiva</b> (priming): tras ver MANZANA, completas antes "M_ _Z_NA". Depende de rasgos físicos y del <b>SRP</b>.', '<b>Facilitación semántica</b>: activar "frutas" propaga la activación y acelera reconocer "pera" o "melón".'] }, b: { tag: 'Consciente', titulo: 'Recuperación explícita', texto: 'Acceso <b>voluntario y controlado</b>.', items: ['<b>Recuerdo</b>: reconstruir y generar sin el estímulo. Libre (sin orden ni pistas), <b>serial</b> (respetando la secuencia: un poema, una clave) o con claves (pistas que restringen la búsqueda).', '<b>Reconocimiento</b>: identificar si algo presente se vivió antes o elegir entre distractores (tipo test). Menor carga: discrimina entre familiaridad y detalles.'] } },
    { t: 'h', html: 'Tres familias de modelos' },
    { t: 'operaciones', items: [
      { titulo: 'Fuerza del trazo (modelos de umbral)', texto: 'Cada recuerdo tiene una fuerza (frecuencia de reactivación, elaboración, carga emocional). Se recupera al superar un <b>umbral</b>, más <b>bajo para reconocer</b> que para recordar.', tareas: ['Sentir que una cara es familiar frente a decir su nombre y apellidos.'] },
      { titulo: 'Generación–reconocimiento (dos etapas)', texto: '<b>1)</b> Generar candidatos a partir de las claves; <b>2)</b> reconocerlos y verificarlos. El reconocimiento se <b>ahorra la generación</b>; el recuerdo necesita ambas. Una red semántica rica hace más probable que el correcto salga entre los primeros.', tareas: ['Recordar el título de un libro: generas opciones del autor o el tema y luego verificas.'] },
      { titulo: 'Modelos de proceso dual', texto: 'El reconocimiento usa dos vías independientes: <b>familiaridad</b> (sensación difusa, rápida y automática, sin detalles; conecta con los modelos de fuerza) y <b>evocación contextual o recolección</b> (consciente y controlada, recupera detalles del episodio). La familiaridad se agota en la señal de fuerza; la recolección necesita reactivar <b>claves específicas</b> de la codificación (5.3) y verificar el <b>origen</b> del recuerdo (5.4).' },
    ] },
    { t: 'viz', id: 'dosEtapas', k: 'Animación', titulo: 'Recordar es generar y reconocer', desc: 'Compara una pregunta de recuerdo con una de reconocimiento y mira qué fase te ahorras.', icon: 'flow' },
    { t: 'h', html: 'Recordar o saber (Tulving)' },
    { t: 'pares', a: { tag: 'Recolección', titulo: '«Recordar»', texto: 'Reconoces el ítem y <b>revives detalles</b> del momento: "pensé en el perro de mi vecino", "estaba arriba a la derecha".' }, b: { tag: 'Familiaridad', titulo: '«Saber»', texto: 'Estás seguro de que estaba, pero <b>sin ningún detalle</b> episódico.' } },
    { t: 'p', html: 'Se disocian: la <b>profundidad</b> de procesamiento o la <b>atención dividida</b> cambian mucho las respuestas «Recordar» y apenas las «Saber»; cambiar de <b>modalidad sensorial</b> entre estudio y prueba (oír y luego leer) afecta más a la familiaridad que a la recolección.' },
    { t: 'viz', id: 'recordarSaber', k: 'Experimento', titulo: '¿Lo recuerdas o lo sabes?', desc: 'Estudia una lista y, en la prueba, di si cada palabra es nueva, la "sabes" o la "recuerdas".', icon: 'flask' },
    { t: 'tabla', titulo: 'Bases cerebrales del reconocimiento', cols: [{ n: 'Región' }, { n: 'Qué hace' }], filas: [
      ['Familiaridad', 'Córtex <b>perirrinal</b>', 'Procesa rápido la fuerza e intensidad del estímulo, sin reconstruir el episodio'],
      ['Evocación contextual', '<b>Hipocampo</b> + córtex <b>prefrontal</b>', 'Hipocampo: liga el estímulo con sus coordenadas espacio-temporales. Prefrontal: control, búsqueda guiada de claves y monitorización de la fuente'],
    ] },
    { t: 'viz', id: 'brain', k: 'Cerebro', titulo: 'Familiaridad y recolección en el cerebro', desc: 'Toca la corteza perirrinal y el hipocampo (vista medial).', icon: 'brain', props: { redes: ['memDecl'], activa: 'memDecl', vistas: ['medial', 'lateral'] } },
    { t: 'trampa', items: [
      'Recuerdo <b>serial</b> = respetar el orden; libre = cualquier orden; con claves = con pistas.',
      'En el modelo de dos etapas, el reconocimiento se <b>ahorra la generación</b>.',
      '«Saber» = familiaridad; «Recordar» = recolección. La profundidad afecta sobre todo a <b>«Recordar»</b>.',
      'Familiaridad → <b>perirrinal</b>; recolección → <b>hipocampo</b> + prefrontal.',
    ] },
    { t: 'esencial', items: [
      'Un fallo de recuperación puede ser desconexión de claves.',
      'Implícita (priming perceptivo y semántico) frente a explícita (recuerdo libre, serial y con claves; reconocimiento).',
      'Fuerza del trazo (umbral más bajo para reconocer), generación–reconocimiento (dos etapas) y proceso dual (familiaridad + recolección).',
      'Recordar/Saber (Tulving): disociables. Familiaridad → perirrinal; recolección → hipocampo y prefrontal.',
    ] },
  ],
};

export const especificidad = {
  id: 'especificidad', num: '5.3', parte: 'IV', red: 'recup',
  titulo: 'Especificidad, contexto y práctica de recuperación',
  tituloHtml: 'Especificidad de la <em>codificación</em>',
  lead: 'Recordamos mejor cuando en la recuperación se reactivan las claves que había al codificar: el lugar, el significado y el estado interno. Y ponerse a prueba fortalece la memoria más que releer.',
  minutos: 12, viz: ['Coincidencia de claves'],
  bloques: [
    { t: 'concepto', tab: 'Principio', red: 'recup', titulo: 'Especificidad de la codificación (Tulving)', def: 'La recuperación es óptima cuando se reactivan <b>las mismas claves</b> presentes al codificar: no guardamos un ítem aislado, sino el ítem <b>integrado en su contexto</b>.' },
    { t: 'operaciones', items: [
      { titulo: 'Pistas contextuales y ambientales', texto: 'El entorno físico (ubicación, iluminación, disposición espacial) se integra con el ítem.' },
      { titulo: 'Pistas semánticas y de contenido', texto: 'La red de significados y relaciones elaboradas al estudiar.' },
      { titulo: 'Pistas emocionales y del estado interno', texto: 'El estado anímico y fisiológico durante el aprendizaje.' },
    ] },
    { t: 'p', html: 'No basta con que la clave esté relacionada con lo que buscas: debe conectar con lo que <b>se procesó al formar el recuerdo</b>. El aroma de una comida familiar, la disposición de la mesa, quién estaba o cómo te sentías hacen que emerja una conversación que creías perdida.' },
    { t: 'pares', a: { tag: 'Fuera', titulo: 'Dependencia del contexto físico', texto: 'Mejor rendimiento si el entorno (iluminación, aula, lugar) coincide con el del aprendizaje.' }, b: { tag: 'Dentro', titulo: 'Dependencia del estado interno', texto: 'Lo aprendido en un estado fisiológico o anímico (euforia, serenidad, activación) se evoca mejor al volver a él.' } },
    { t: 'viz', id: 'contexto', k: 'Simulación', titulo: 'Estudio y examen', desc: 'Elige cómo y dónde estudias y cómo será el examen: cuantas más claves coincidan, más fácil recuperar.', icon: 'target' },
    { t: 'p', html: 'Conecta con el <b>TAP</b>: no hay procesamiento superior en absoluto. Si codificaste con elaboración semántica, esquemas o analogías, necesitarás claves <b>semánticas</b>; si te apoyaste en rasgos estructurales, sensoriales o fonológicos, funcionarán mejor indicios <b>perceptivos</b> análogos.' },
    { t: 'h', html: 'Práctica de recuperación y otros moduladores' },
    { t: 'concepto', tab: 'Efecto', red: 'recup', titulo: 'Práctica de recuperación activa', def: 'Esforzarse en extraer y reconstruir lo almacenado (autoevaluaciones, problemas, simulacros de examen) <b>no es solo comprobar</b>: es un potente mecanismo de aprendizaje que fortalece los engramas y las vías de acceso mucho más que <b>releer</b> los apuntes.' },
    { t: 'lista', items: [
      '<b>Frecuencia y distribución espaciada</b> de los repasos: previenen la degradación de la huella.',
      '<b>Recencia</b>: proximidad temporal al momento del acceso.',
      '<b>Familiaridad</b>: facilita la integración en conocimientos previos.',
      '<b>Novedad o distintividad</b> del estímulo.',
    ] },
    { t: 'p', html: 'Todos modulan la velocidad, precisión y facilidad con que los recuerdos llegan a la conciencia. (Las tarjetas y el test de esta web son, justamente, práctica de recuperación.)' },
    { t: 'trampa', items: [
      'Especificidad de la codificación = <b>Tulving</b>.',
      'La clave útil es la que conecta con lo <b>procesado al codificar</b>, no cualquier clave relacionada.',
      'Contexto físico (fuera) ≠ estado interno (dentro).',
      'La práctica de recuperación es un mecanismo de <b>aprendizaje</b>, no solo de evaluación.',
    ] },
    { t: 'esencial', items: [
      'Especificidad de la codificación: recuperar = reactivar las claves del estudio (contextuales, semánticas, emocionales).',
      'Dependencia del contexto físico y del estado interno.',
      'Enlace con el TAP: la codificación decide qué claves funcionan.',
      'Práctica de recuperación > relectura; además, espaciado, recencia, familiaridad y distintividad.',
    ] },
  ],
};

export const fuente = {
  id: 'fuente', num: '5.4', parte: 'IV', red: 'recup',
  titulo: 'Precisión y control: la monitorización de la fuente',
  tituloHtml: 'Monitorizar la <em>fuente</em>',
  lead: 'Recuperar también es saber de dónde viene un recuerdo: ¿lo leí, me lo contaron o lo imaginé? Esa monitorización depende de la corteza prefrontal, y sus fallos producen criptomnesia y falsos recuerdos.',
  minutos: 10, viz: ['¿Lo viste o lo imaginaste?'],
  bloques: [
    { t: 'concepto', tab: 'Definición', red: 'recup', titulo: 'Monitorización de la fuente', def: 'Capacidad <b>metacognitiva</b> de atribuir con exactitud el <b>origen</b> de un recuerdo: si una afirmación la leíste en un artículo, la oíste en una conversación o es una inferencia o fantasía tuya.' },
    { t: 'pares', a: { tag: 'Real', titulo: 'Recuerdos de vivencias', texto: 'Gran riqueza de detalles <b>perceptivos, espaciales, temporales y contextuales</b>.' }, b: { tag: 'Imaginado', titulo: 'Recuerdos de la imaginación', texto: 'Menos nitidez sensorial y más marcas de <b>esfuerzo mental</b> y deliberación.' } },
    { t: 'viz', id: 'fuenteJuego', k: 'Experimento', titulo: '¿Visto, imaginado o nuevo?', desc: 'Unos objetos los verás y otros solo los imaginarás. Después tendrás que decir de dónde viene cada uno.', icon: 'flask' },
    { t: 'p', html: 'Exige mucho <b>control atencional</b> e implica sobre todo al <b>córtex prefrontal dorsolateral y ventrolateral</b>. Si falla esa supervisión frontal aparecen distorsiones:' },
    { t: 'glosario', items: [
      ['Criptomnesia', 'Atribuirse como propia una idea <b>ajena</b>.'],
      ['Confusión imaginación–realidad', 'Tomar lo imaginado por algo que ocurrió.'],
      ['Incorporar sugerencias falsas', 'Meter en la propia biografía información externa falsa.'],
    ] },
    { t: 'h', html: 'Cierre: un ciclo reconstructivo' },
    { t: 'p', html: 'La memoria no es un registro fotográfico ni un archivo estático: cómo <b>codificamos</b> (atención, elaboración, esfuerzo) decide cómo se <b>consolida</b> en engramas; el <b>olvido</b> activo purga y reestructura las redes para evitar la saturación; y la <b>recuperación</b> reconstruye las trazas en el presente con las claves disponibles, la búsqueda activa y la monitorización de la fuente.' },
    { t: 'trampa', items: [
      'Criptomnesia = idea <b>ajena</b> que crees propia (no al revés).',
      'Monitorizar la fuente → prefrontal <b>dorsolateral y ventrolateral</b>.',
      'Lo imaginado tiene <b>menos</b> detalle sensorial y <b>más</b> marcas de esfuerzo.',
    ] },
    { t: 'esencial', items: [
      'Monitorización de la fuente: atribuir el origen de un recuerdo (metacognición).',
      'Vivido: rico en detalles perceptivos y contextuales; imaginado: menos nitidez y más esfuerzo.',
      'Depende del prefrontal dorsolateral y ventrolateral; sus fallos: criptomnesia, confundir imaginación y realidad, sugerencias falsas.',
      'Memoria = ciclo dinámico y reconstructivo de codificación, consolidación, olvido y recuperación.',
    ] },
  ],
};
