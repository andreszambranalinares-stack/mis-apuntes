// Tema 7 · Partes I–II: introducción, codificación y consolidación

export const ciclo = {
  id: 'ciclo', num: '1', parte: 'I', red: 'codif',
  titulo: 'Introducción: el ciclo de la memoria',
  tituloHtml: 'El <em>ciclo</em> de la memoria',
  lead: 'Recordar es un ciclo dinámico y reconstructivo: codificar, consolidar y almacenar, y buscar y recuperar, con el olvido como proceso natural. En los años 70 el foco pasó de los almacenes a las operaciones que hacemos con el material.',
  minutos: 8, viz: ['Ciclo de la memoria'],
  bloques: [
    { t: 'proceso', pasos: [
      { titulo: 'Codificación', texto: 'Transformar las señales del entorno en <b>representaciones mentales</b> asimilables.' },
      { titulo: 'Consolidación y almacenamiento', texto: 'Estabilización biológica de la huella mnésica (<b>engrama</b>) a lo largo del tiempo, expuesta al olvido.' },
      { titulo: 'Búsqueda y recuperación', texto: 'Acceso dinámico y <b>reconstrucción</b> de las huellas en el presente según las demandas del contexto.' },
    ] },
    { t: 'concepto', tab: 'Proceso', red: 'codif', titulo: 'El olvido', def: 'No es un simple fallo, sino un proceso <b>natural y a menudo beneficioso</b> que descarta lo que ya no es relevante. Puede deberse a la <b>interferencia</b> de información nueva, a la falta de <b>recuperación</b> de información antigua o a alteraciones de las <b>redes neuronales</b> que sostienen los recuerdos.' },
    { t: 'viz', id: 'cicloMemoria', k: 'Animación', titulo: 'El ciclo en marcha', desc: 'Sigue un recuerdo por las fases y mira dónde puede perderse.', icon: 'flow' },
    { t: 'ejemplo', emoji: '🎨', titulo: 'Los autorretratos de William Utermohlen', texto: 'La serie que pintó tras su diagnóstico de alzhéimer muestra la fragilidad del ciclo: cuando la consolidación y la recuperación colapsan, no solo se pierden recuerdos sueltos, sino la arquitectura de la identidad.' },
    { t: 'h', html: 'De los almacenes a los procesos' },
    { t: 'p', html: 'A principios de los <b>70</b> se vio que saber <b>dónde</b> está un recuerdo no explica por qué recordamos con nitidez unas cosas y olvidamos otras. Ni el paso del tiempo ni la repetición mecánica garantizaban fijar un dato. El foco pasó de los almacenes estáticos a las <b>operaciones cognitivas</b> que hace el sujeto sobre el material. Los procesos de memoria pueden ser:' },
    { t: 'pares', a: { tag: 'Sin esfuerzo', titulo: 'Automáticos', texto: 'Sin esfuerzo consciente ni asignación intencionada de atención.', ej: 'Reconocer una cara familiar; comprender palabras de tu idioma.' }, b: { tag: 'Con esfuerzo', titulo: 'Controlados', texto: 'Requieren esfuerzo consciente y atención deliberada.', ej: 'Aprender un concepto nuevo en clase; recordar a propósito un evento concreto.' } },
    { t: 'trampa', items: [
      'Las fases son <b>interdependientes</b>, no compartimentos estancos.',
      'El olvido se presenta como <b>adaptativo</b>, no solo como fallo.',
    ] },
    { t: 'esencial', items: [
      'Ciclo dinámico y reconstructivo: codificación → consolidación y almacenamiento → búsqueda y recuperación; más el olvido.',
      'Olvido: natural y a menudo beneficioso (interferencia, falta de recuperación, alteraciones de redes).',
      'Años 70: de los almacenes a las operaciones sobre el material.',
      'Procesos automáticos (sin esfuerzo) y controlados (atención deliberada).',
    ] },
  ],
};

export const temporales = {
  id: 'temporales', num: '2.1', parte: 'I', red: 'codif',
  titulo: 'Codificación: las variables temporales',
  tituloHtml: 'Variables <em>temporales</em>: repartir el estudio',
  lead: 'Cuanto más tiempo se estudia, más se retiene (hipótesis del tiempo total), pero importa más cómo se reparte: la práctica distribuida supera a la masiva porque crea huellas variadas con más claves de recuperación.',
  minutos: 10, viz: ['Planifica tu estudio'],
  bloques: [
    { t: 'p', html: 'Las fases de <b>registro y codificación</b> son decisivas para construir huellas detalladas y estables. Gran parte de la evidencia viene de la memoria episódica, pero se asume que muchos mecanismos son compartidos. ¿Qué determina la solidez de una huella al codificarla?' },
    { t: 'concepto', tab: 'Hipótesis', red: 'codif', titulo: 'Hipótesis del tiempo total', def: 'Desde Ebbinghaus: la <b>cantidad total de tiempo</b> de estudio predice, de forma aproximadamente proporcional, la retención y la facilidad de reaprendizaje.' },
    { t: 'pares', a: { tag: 'Mejor', titulo: 'Práctica distribuida o espaciada', texto: 'Sesiones separadas por intervalos.', items: ['Superior en aprendizaje <b>verbal declarativo</b>, <b>perceptivo</b> (reconocer patrones visuales o auditivos) y <b>motor</b> (tocar un instrumento).'] }, b: { tag: 'Peor', titulo: 'Práctica masiva o intensiva', texto: 'Estudio concentrado en un único bloque largo: el típico "<b>maratón</b>" antes del examen.' } },
    { t: 'concepto', tab: 'Explicación', red: 'codif', titulo: 'Variabilidad en la codificación', def: 'Estudiar lo mismo en momentos (y contextos internos y externos) diferentes genera <b>múltiples trazas complementarias</b>, y con ellas más y más variadas <b>claves de recuperación</b>: es más probable que alguna esté presente al intentar recordar.' },
    { t: 'viz', id: 'espaciado', k: 'Simulación', titulo: 'Reparte cuatro sesiones', desc: 'Coloca cuatro sesiones de estudio antes del examen: juntas o repartidas. Mira cuántos contextos distintos acumulas.', icon: 'clock' },
    { t: 'h', html: 'Correlatos cerebrales' },
    { t: 'tabla', titulo: 'Tipo de práctica y activación cerebral', cols: [{ n: 'Regiones' }, { n: 'Papel' }], filas: [
      ['Espaciada', 'Más activación en regiones de <b>consolidación</b>, como el <b>hipocampo</b>', 'Transformar memorias breves en duraderas cuando se repasa a lo largo del tiempo'],
      ['Masiva', 'Regiones de <b>memoria a corto plazo y atención</b>: córtex prefrontal, parietal y temporal', 'Mantener la información en la MT y focalizar la atención en sesiones concentradas'],
    ] },
    { t: 'trampa', items: [
      'La hipótesis del tiempo total dice <b>cuánto</b>; la investigación posterior añade que importa <b>cómo se distribuye</b>.',
      'La ventaja del espaciado se explica por la <b>variabilidad en la codificación</b> (más claves), no solo por "repetir más".',
      'Espaciada → hipocampo; masiva → prefrontal, parietal y temporal (MT y atención).',
    ] },
    { t: 'esencial', items: [
      'Hipótesis del tiempo total (Ebbinghaus): más tiempo, más retención.',
      'Práctica distribuida > masiva en aprendizaje verbal, perceptivo y motor.',
      'Por la variabilidad en la codificación: más trazas y más claves de recuperación.',
      'Espaciada: más hipocampo. Masiva: prefrontal, parietal y temporal.',
    ] },
  ],
};

export const niveles = {
  id: 'niveles', num: '2.2', parte: 'I', red: 'codif',
  titulo: 'Niveles de procesamiento',
  tituloHtml: 'Niveles de <em>procesamiento</em>',
  lead: 'Para Craik y Lockhart (1972), lo que fija un recuerdo es la profundidad del análisis: lo semántico deja huellas más estables que lo físico. El repaso de mantenimiento sostiene; el elaborativo consolida.',
  minutos: 12, viz: ['Experimento de niveles'],
  bloques: [
    { t: 'p', html: 'La codificación depende de forma determinante del <b>tipo de operaciones</b> que se aplican a la información. La teoría de los <b>niveles de procesamiento</b> de <b>Craik y Lockhart (1972)</b> postula que la durabilidad de la huella es consecuencia directa de la <b>profundidad</b> del análisis, en un continuo:' },
    { t: 'pares', a: { tag: 'Superficial', titulo: 'Nivel físico', texto: 'Rasgos sensoriales o estructurales (la tipografía, el sonido literal).', items: ['Trazas <b>frágiles</b> y de rápida caducidad.'] }, b: { tag: 'Profundo', titulo: 'Nivel semántico', texto: 'Significado, análisis conceptual, vínculo con lo que ya sabes.', items: ['Huellas más <b>estables, ricas y accesibles</b>.'] } },
    { t: 'p', html: 'El <b>tiempo de exposición</b> deja de ser fiable: un análisis semántico breve puede fijar mejor que un procesamiento superficial largo o una repetición mecánica.' },
    { t: 'pares', a: { tag: 'Tipo I', titulo: 'Repaso de mantenimiento', texto: 'Recircular la información en el <b>mismo nivel</b> (superficial o fonológico). La sostiene en la conciencia, pero <b>no</b> aumenta la probabilidad de consolidarla.', ej: 'Retener un teléfono lo justo para marcarlo.' }, b: { tag: 'Tipo II', titulo: 'Repaso elaborativo', texto: 'Análisis semántico exhaustivo: la información se <b>reestructura</b> y se conecta con esquemas existentes. Promueve consolidación duradera y recuperación eficaz.' } },
    { t: 'h', html: 'Tareas de orientación' },
    { t: 'p', html: 'Tareas superficiales lentas y minuciosas (verificar letra a letra la ortografía) dan un recuerdo <b>inferior</b> al de tareas semánticas breves (clasificar en categorías, juzgar si encaja en un contexto), aun con <b>tiempo equiparable</b>. La variable crítica es el <b>código de análisis</b>, no la duración.' },
    { t: 'viz', id: 'nivelesJuego', k: 'Experimento', titulo: 'Tres preguntas, un examen sorpresa', desc: 'Responde a una pregunta sobre cada palabra (¿mayúsculas?, ¿rima?, ¿encaja en la frase?). Luego, prueba de reconocimiento.', icon: 'flask' },
    { t: 'concepto', tab: 'Hallazgo', red: 'codif', titulo: 'Asimetría de la respuesta afirmativa', def: 'Al juzgar si una palabra encaja en una frase ("manzana" en "La …… madura estaba buenísima"), se recuerda <b>mejor si la respuesta es "sí"</b>.', extra: 'El "sí" integra la palabra en una representación semántica coherente con la frase; el "no" la deja aislada, con menos elaboración y accesibilidad.' },
    { t: 'trampa', items: [
      'Repaso de <b>mantenimiento</b> (tipo I) ≠ repaso <b>elaborativo</b> (tipo II): solo el segundo favorece la consolidación.',
      'Con <b>igual tiempo</b>, lo semántico gana: no es cuestión de duración.',
      'Asimetría: se recuerdan mejor las palabras con respuesta <b>"sí"</b>.',
    ] },
    { t: 'esencial', items: [
      'Craik y Lockhart (1972): la durabilidad depende de la profundidad (superficial/físico → profundo/semántico).',
      'El tiempo de exposición no es buen predictor.',
      'Tipo I (mantenimiento) sostiene; tipo II (elaborativo) consolida.',
      'Tareas de orientación: lo semántico breve supera a lo superficial minucioso.',
      'Asimetría de la respuesta afirmativa: "sí" integra, "no" aísla.',
    ] },
  ],
};

export const dominios = {
  id: 'dominios', num: '2.3', parte: 'I', red: 'codif',
  titulo: 'Dominios de procesamiento: elaboración, distintividad y esfuerzo',
  tituloHtml: 'Elaboración, <em>distintividad</em> y esfuerzo',
  lead: 'Para evitar la circularidad de la "profundidad", se operativizaron tres factores: elaboración (cuántas conexiones), distintividad (cuán única es la huella) y esfuerzo cognitivo (cuántos recursos se invierten). Juntos dieron lugar a la teoría de los dominios de procesamiento.',
  minutos: 13, viz: ['Laboratorio de los tres factores'],
  bloques: [
    { t: 'p', html: 'La integración de estos tres factores superó el continuo rígido "superficial–profundo". Surge la <b>teoría de los dominios de procesamiento</b>: la mente trabaja con varias modalidades representacionales (<b>semántica, fonológica, visoespacial, sensoriomotora</b>), cada una con su dinámica. El éxito al codificar es el resultado <b>interactivo</b> del estímulo, las demandas del contexto y la movilización conjunta de elaboración, distintividad y esfuerzo.' },
    { t: 'h', html: 'Elaboración' },
    { t: 'concepto', tab: 'Factor', red: 'codif', titulo: 'Elaboración', def: 'Amplitud, riqueza y número de <b>conexiones</b> alrededor de un estímulo dentro de un mismo nivel semántico: integrarlo en un entramado proposicional complejo.' },
    { t: 'tabla', titulo: 'Craik y Tulving: marcos de complejidad creciente', cols: [{ n: 'Ejemplo de frase' }, { n: 'Qué exige' }], filas: [
      ['Baja', '«La copa …… está rota»', 'Asociación simple y automática ("de vino")'],
      ['Media', '«El …… asustó a los niños de la escuela»', 'Elegir un sujeto plausible ("payaso", "lobo")'],
      ['Alta', '«Un pájaro muy grande bajó en picado y se llevó el ……»', 'Recrear una escena vívida e inusual ("ratón")'],
    ], nota: 'El recuerdo fue <b>superior con las frases de alta complejidad</b>: más rasgos y rutas asociativas, más vías de acceso.' },
    { t: 'h', html: 'Distintividad' },
    { t: 'concepto', tab: 'Factor', red: 'codif', titulo: 'Distintividad', def: 'Grado de <b>singularidad</b> de una huella frente a las demás. La memoria no solo premia la riqueza asociativa, sino los rasgos que diferencian un engrama del <b>ruido de fondo</b>.', ej: 'En una lista de apellidos anglosajones (Jones, Smith, Brown), "Pérez" destaca; en una lista homogénea (Gómez, López, Rodríguez), pierde su singularidad.' },
    { t: 'h', html: 'Esfuerzo cognitivo' },
    { t: 'concepto', tab: 'Factor', red: 'codif', titulo: 'Esfuerzo cognitivo', def: 'Cantidad de recursos de procesamiento y control atencional que se asignan durante la tarea. A igual tiempo, el material que exige un procesamiento <b>activo y costoso</b> deja trazas más resistentes.', extra: 'Se manipula la dificultad (leer una palabra frente a resolver un anagrama complejo o construir oraciones). Para comprobar que consume más recursos se usa la <b>tarea secundaria concurrente</b>: tiempos de reacción a tonos imprevistos; si se ralentizan, la tarea principal es exigente, y se recuerda mejor después.' },
    { t: 'viz', id: 'dominios', k: 'Laboratorio', titulo: 'Tres factores, tres demos', desc: 'Elaboración (frases), distintividad (lista de apellidos) y esfuerzo (tarea secundaria de tonos).', icon: 'flask' },
    { t: 'trampa', items: [
      'Los tres factores se introdujeron para evitar la <b>circularidad</b> de la profundidad.',
      'Elaboración = <b>más conexiones</b>; distintividad = <b>más singular</b>; esfuerzo = <b>más recursos</b>.',
      'El experimento de los marcos oracionales es de <b>Craik y Tulving</b>.',
      'La tarea secundaria se usa para <b>verificar</b> el consumo de recursos (su ralentización), no como tarea de memoria.',
    ] },
    { t: 'esencial', items: [
      'Teoría de los dominios de procesamiento: varias modalidades representacionales; codificación = interacción estímulo × contexto × factores.',
      'Elaboración: Craik y Tulving, frases de baja, media y alta complejidad → mejor con alta.',
      'Distintividad: "Pérez" entre apellidos anglosajones frente a lista homogénea.',
      'Esfuerzo: tareas costosas (anagramas) → mejor recuerdo; verificado con tarea secundaria de tonos.',
    ] },
  ],
};

export const generacion = {
  id: 'generacion', num: '2.4', parte: 'I', red: 'codif',
  titulo: 'El efecto de generación',
  tituloHtml: 'El efecto de <em>generación</em>',
  lead: 'Lo que producimos nosotros se recuerda mejor que lo que solo leemos (Slamecka y Graf), sobre todo si la regla es semántica. Tres hipótesis lo explican, y justifica las metodologías activas de estudio y rehabilitación.',
  minutos: 12, viz: ['Leer o generar'],
  bloques: [
    { t: 'concepto', tab: 'Efecto', red: 'codif', titulo: 'Efecto de generación', def: 'La información <b>producida o transformada activamente</b> por el propio sujeto se recuerda y reconoce mejor que la recibida de forma pasiva. Derivación directa de la elaboración y el esfuerzo.' },
    { t: 'pares', a: { tag: 'Pasiva', titulo: 'Lectura', texto: 'Leer en voz alta pares completos: «frío – caliente», «lámpara – luz».' }, b: { tag: 'Activa', titulo: 'Generación', texto: 'Producir el segundo término con una regla y una clave: «Antónimo: frío – c____», «Asociación: lámpara – l____».' } },
    { t: 'p', html: 'En <b>Slamecka y Graf</b>, las palabras generadas superaron a las leídas en recuerdo y reconocimiento. Y el beneficio dependía de la regla: con reglas <b>semánticas</b> (sinónimos, antónimos, categoría) fue mucho mayor que con reglas superficiales o acústicas (<b>rimas</b>).' },
    { t: 'viz', id: 'generacionJuego', k: 'Experimento', titulo: '¿Leer o generar?', desc: 'Unos pares los lees y otros los completas tú. Después, prueba de memoria.', icon: 'flask' },
    { t: 'p', html: 'Se replica con material <b>numérico</b>: se recuerda mejor el resultado de un cálculo hecho mentalmente que el leído impreso. Y el efecto se debilita con <b>calculadora</b>: delegar el cómputo reduce la implicación a transcribir y leer.' },
    { t: 'h', html: 'Tres hipótesis complementarias' },
    { t: 'operaciones', items: [
      { titulo: 'Asignación de esfuerzo cognitivo', texto: 'Producir o calcular moviliza más atención y control ejecutivo que decodificar: trazo inicial más vigoroso.' },
      { titulo: 'Repaso elaborativo y activación de redes', texto: 'Para generar hay que rastrear la memoria semántica, activando muchos nodos: más rutas de acceso.' },
      { titulo: 'Enfoque multiproceso', texto: 'Convergen operaciones atencionales, léxicas, semánticas y de monitorización motora o subvocal: representación más rica.' },
    ] },
    { t: 'h', html: 'Aplicaciones' },
    { t: 'p', html: 'Justifica las <b>metodologías activas</b>: hacerse preguntas de autoevaluación, resolver problemas antes de ver la solución, hacer esquemas y mnemotecnias significativas dan huellas mucho más resistentes que releer o escuchar pasivamente. En <b>rehabilitación cognitiva</b> (daño cerebral adquirido, deterioro cognitivo leve) se usan estrategias de codificación elaborativa y generativa para optimizar rutas alternativas y compensar los problemas de evocación.' },
    { t: 'clave', html: '¿Garantiza la generación semántica un recuerdo superior en <b>cualquier</b> examen? La respuesta obligó a replantear la supuesta superioridad universal del procesamiento profundo (siguiente sección).' },
    { t: 'trampa', items: [
      'El efecto de generación es de <b>Slamecka y Graf</b>.',
      'Mayor con reglas <b>semánticas</b> que con rimas.',
      'Con calculadora el efecto <b>se debilita</b>.',
      'Las tres hipótesis son <b>complementarias</b>: esfuerzo, elaboración/redes y multiproceso.',
    ] },
    { t: 'esencial', items: [
      'Generar > leer, en recuerdo y reconocimiento (Slamecka y Graf, pares asociados).',
      'Más beneficio con reglas semánticas; también con números; menos con calculadora.',
      'Hipótesis: esfuerzo, repaso elaborativo y activación de redes, enfoque multiproceso.',
      'Base de las metodologías activas y de la rehabilitación cognitiva.',
    ] },
  ],
};

export const tap = {
  id: 'tap', num: '2.5', parte: 'I', red: 'codif',
  titulo: 'El Procesamiento Apropiado para la Transferencia (TAP)',
  tituloHtml: 'Procesamiento apropiado para la <em>transferencia</em>',
  lead: 'Morris, Bransford y Franks demostraron que ningún procesamiento es mejor en absoluto: lo que importa es que lo que hiciste al codificar se parezca a lo que te pide la prueba. Con un examen de rimas, la codificación fonológica gana.',
  minutos: 10, viz: ['Diseño cruzado de Morris, Bransford y Franks'],
  bloques: [
    { t: 'h', html: 'Dos objeciones a los niveles de procesamiento' },
    { t: 'operaciones', items: [
      { titulo: 'Circularidad', texto: 'Se recuerda mejor porque se procesó más profundo… pero la única prueba de esa profundidad era recordar mejor.' },
      { titulo: 'Premisa absolutista', texto: 'Suponer que lo semántico es <b>siempre</b> superior a lo superficial o fonológico.' },
    ] },
    { t: 'concepto', tab: 'Principio', red: 'codif', titulo: 'Procesamiento Apropiado para la Transferencia (TAP)', def: '<b>Morris, Bransford y Franks</b>: la eficacia de una huella no depende de su profundidad, sino del <b>solapamiento</b> entre las operaciones de la <b>codificación</b> y las demandas de la <b>prueba de recuperación</b>.' },
    { t: 'h', html: 'El experimento' },
    { t: 'tabla', titulo: 'Diseño cruzado', cols: [{ n: 'Prueba de reconocimiento estándar' }, { n: 'Prueba de reconocimiento de rimas' }], filas: [
      ['Codificación semántica («El _____ tiene un motor plateado» → <i>tren</i>)', '<b>Mejor</b> (resultado clásico)', 'Peor'],
      ['Codificación fonológica («¿Rima con águila?» → <i>fábula</i>)', 'Peor', '<b>Mejor</b> (el patrón se invierte)'],
    ] },
    { t: 'viz', id: 'tap', k: 'Simulación', titulo: 'Cruza codificación y prueba', desc: 'Elige cómo codificas y qué te preguntan en el examen.', icon: 'layers' },
    { t: 'clave', html: 'Ningún procesamiento es superior en términos absolutos. Un análisis superficial no deja un trazo defectuoso, sino una huella rica en rasgos formales y fonológicos: si la prueba los pide, es más eficaz.' },
    { t: 'p', html: 'El éxito depende de la <b>congruencia</b> entre codificación y claves de recuperación. Conecta con el <b>principio de especificidad de la codificación</b> de Tulving: codificación y recuperación son dos caras del mismo fenómeno (sección 5.3).' },
    { t: 'trampa', items: [
      'TAP = <b>Morris, Bransford y Franks</b>.',
      'Con prueba de <b>rimas</b>, gana la codificación <b>fonológica</b>.',
      'Con reconocimiento <b>estándar</b> se replica la ventaja semántica.',
      'El TAP no niega los niveles: niega que lo profundo sea <b>siempre</b> mejor.',
    ] },
    { t: 'esencial', items: [
      'Objeciones a los niveles: circularidad y premisa absolutista.',
      'TAP: importa el solapamiento entre operaciones de codificación y demandas de la prueba.',
      'Diseño cruzado: semántico gana en reconocimiento estándar; fonológico gana en reconocimiento de rimas.',
      'Enlaza con la especificidad de la codificación (Tulving).',
    ] },
  ],
};

export const consolidacion = {
  id: 'consolidacion', num: '3.1', parte: 'II', red: 'consol',
  titulo: 'Consolidación sináptica y sistémica',
  tituloHtml: 'Consolidación <em>sináptica</em> y <em>sistémica</em>',
  lead: 'La consolidación estabiliza las huellas recién codificadas. A nivel sináptico, en minutos u horas (proteínas, LTP); a nivel sistémico, durante meses o décadas, del hipocampo hacia la corteza. Dos modelos discuten cuánto sigue haciendo falta el hipocampo.',
  minutos: 14, viz: ['Del hipocampo a la corteza', 'Gradiente de Ribot'],
  bloques: [
    { t: 'concepto', tab: 'Definición', red: 'consol', titulo: 'Consolidación', def: 'Proceso <b>biológico</b> por el que las huellas recién codificadas se <b>estabilizan</b> y se vuelven resistentes al tiempo y a la interferencia. Empieza justo tras el registro y opera en gran medida de forma <b>autónoma</b>, sin control consciente.' },
    { t: 'tabla', titulo: 'Dos niveles de consolidación', cols: [{ n: 'Sináptica o celular', red: 'consol' }, { n: 'Sistémica', red: 'consol' }], filas: [
      ['Escala temporal', 'Rápida: de <b>minutos a horas o días</b>', 'Lenta: <b>meses, años o décadas</b>'],
      ['Dónde', 'Sinapsis y circuitos activados en el aprendizaje', 'Al principio, el <b>lóbulo temporal medial</b> (hipocampo como nodo central de integración); después, redes neurales a gran escala'],
      ['Mecanismo', 'Cambios moleculares y morfológicos locales: <b>síntesis de proteínas</b> y <b>potenciación a largo plazo (LTP)</b>', 'Reactivaciones sucesivas (sueño, evocación voluntaria e involuntaria) que reorganizan la huella hacia una <b>red cortical distribuida</b>'],
      ['Resultado', 'Fortalecimiento duradero de conexiones: activar parte del circuito reactiva el patrón', 'Disminuye la dependencia funcional del <b>hipocampo</b>'],
    ] },
    { t: 'h', html: '¿Cuánto tiempo hace falta el hipocampo?' },
    { t: 'pares', a: { tag: 'Squire y col.', titulo: 'Modelo Estándar de Consolidación', texto: 'El hipocampo participa de forma <b>transitoria</b>: una vez afianzado en la corteza, el recuerdo remoto se recupera de forma autónoma.', items: ['Explica el <b>gradiente temporal de Ribot</b> en la amnesia retrógrada: se conservan mejor los recuerdos <b>antiguos</b> que los inmediatamente previos a la lesión.'] }, b: { tag: 'Nadel y Moscovitch', titulo: 'Teoría de las Huellas Múltiples', texto: 'El hipocampo sigue siendo <b>indispensable</b> para revivir recuerdos episódicos ricos en detalles, <b>sea cual sea su antigüedad</b>.', items: ['Cada recuperación crea una <b>nueva huella hipocampal</b>; la corteza extrae en paralelo los rasgos comunes y generales, que se vuelven más <b>semánticos</b>.'] } },
    { t: 'viz', id: 'consolidacionViz', k: 'Simulación', titulo: 'Hipocampo y corteza con el tiempo', desc: 'Avanza en el tiempo, cambia de modelo y simula una lesión del hipocampo.', icon: 'clock' },
    { t: 'viz', id: 'brain', k: 'Cerebro', titulo: 'Hipocampo, tálamo y ganglios basales', desc: 'Toca las regiones que participan en la reorganización del recuerdo.', icon: 'brain', props: { redes: ['memDecl', 'memProc'], activa: 'memDecl', vistas: ['medial', 'lateral'] } },
    { t: 'p', html: 'La reorganización no es solo un diálogo hipocampo–corteza: participan el <b>tálamo</b> y los <b>ganglios basales</b>, que regulan el flujo de información hacia el córtex e integran lo atencional, emocional y motor. Recordar no es guardar una copia fija, sino <b>tejer una red dinámica</b> que une el nuevo recuerdo con lo que ya sabemos.' },
    { t: 'trampa', items: [
      'Sináptica = <b>rápida</b> (minutos–días, proteínas, LTP); sistémica = <b>lenta</b> (meses–décadas, hipocampo → corteza).',
      'Gradiente de Ribot: en la amnesia retrógrada se conservan mejor los recuerdos <b>antiguos</b>. Lo explica el modelo <b>estándar</b>.',
      'Huellas múltiples: el hipocampo sigue siendo necesario para los <b>detalles episódicos</b>, aunque el recuerdo sea antiguo.',
    ] },
    { t: 'esencial', items: [
      'Consolidación: estabilización biológica, autónoma, frente al tiempo y la interferencia.',
      'Sináptica (minutos–días; proteínas, LTP) y sistémica (meses–décadas; del hipocampo a red cortical, ayudada por sueño y evocación).',
      'Modelo estándar (Squire): hipocampo transitorio; gradiente de Ribot.',
      'Huellas múltiples (Nadel y Moscovitch): hipocampo siempre necesario para el detalle; cada recuperación, nueva huella; la corteza semantiza.',
      'También tálamo y ganglios basales: red dinámica, no copia fija.',
    ] },
  ],
};

export const reconsolidacion = {
  id: 'reconsolidacion', num: '3.3', parte: 'II', red: 'consol',
  titulo: 'Reconsolidación y moduladores',
  tituloHtml: 'Reconsolidación, emoción, <em>sueño</em> y entorno',
  lead: 'Cada vez que evocamos un recuerdo episódico se vuelve lábil y debe reconsolidarse, y puede cambiar. La emoción lo refuerza, el sueño de ondas lentas y el REM lo reprocesan, y el entorno lo favorece o lo perjudica.',
  minutos: 13, viz: ['Ventana de reconsolidación', 'Una noche de sueño'],
  bloques: [
    { t: 'h', html: 'Reconsolidación' },
    { t: 'concepto', tab: 'Fenómeno', red: 'consol', titulo: 'Reconsolidación', def: 'Al evocar un recuerdo episódico, su traza entra en una fase <b>lábil y desestabilizada</b>. En esa <b>ventana de reactivación</b> debe volver a consolidarse, y puede <b>actualizarse, modificarse o enriquecerse</b> con información nueva.', extra: 'Los recuerdos no son copias inmutables, sino construcciones dinámicas.' },
    { t: 'viz', id: 'reconsolidacionViz', k: 'Simulación', titulo: 'Abre el recuerdo… y vuelve a guardarlo', desc: 'Evoca un recuerdo, añade información durante la ventana lábil y mira cómo queda guardado.', icon: 'layers' },
    { t: 'p', html: 'Aplicación terapéutica: procedimientos como la <b>EMDR</b> (desensibilización y reprocesamiento por movimientos oculares) se apoyan en parte en la idea de que durante la reconsolidación se puede <b>atenuar la carga emocional</b> de recuerdos traumáticos, reencuadrarlos o integrarlos en narrativas más adaptativas.' },
    { t: 'h', html: 'Moduladores de la consolidación' },
    { t: 'operaciones', items: [
      { titulo: 'Emoción', texto: 'Las emociones intensas, <b>positivas o negativas</b>, potencian la consolidación: se mantienen acontecimientos vitales valiosos, pero también memorias dolorosas o traumáticas.' },
      { titulo: 'Sueño', texto: 'Reactivación espontánea de los patrones de actividad de lo vivido: "<b>reprocesamiento offline</b>", sin interferencia de estímulos externos.' },
      { titulo: 'Entorno inmediato', texto: 'Descanso, sueño reparador y <b>baja interferencia</b> tras aprender favorecen la estabilización; el estrés crónico y la privación de sueño la perjudican.' },
      { titulo: 'Entorno enriquecido a largo plazo', texto: 'Favorece la síntesis de <b>factores neurotróficos</b>, la <b>neurogénesis</b> hipocampal y la densidad sináptica: un cerebro más plástico para consolidar.' },
    ] },
    { t: 'pares', a: { tag: 'Declarativa', titulo: 'Sueño de ondas lentas', texto: '<b>Crítico</b> para la memoria declarativa (episódica y semántica): ráfagas de reactivación <b>hipocámpico-cortical</b> que transfieren y estabilizan las trazas en el córtex.' }, b: { tag: 'Complementario', titulo: 'Fase REM', texto: 'Consolidación de aprendizajes <b>procedimentales</b>, integración en redes semánticas complejas y modulación y <b>desensibilización emocional</b>.' } },
    { t: 'viz', id: 'sueno', k: 'Simulación', titulo: 'Una noche reprocesando', desc: 'Recorre la noche: mira qué se consolida en ondas lentas y qué en REM.', icon: 'clock' },
    { t: 'trampa', items: [
      'La reconsolidación se describe para recuerdos <b>episódicos</b> al ser <b>evocados</b>.',
      'Emoción intensa <b>positiva o negativa</b> → mejor consolidación.',
      'Ondas lentas → <b>declarativa</b>; REM → <b>procedimental</b>, integración semántica y emoción.',
      'Entorno inmediato (descanso, poca interferencia) ≠ entorno enriquecido a largo plazo (neurotróficos, neurogénesis).',
    ] },
    { t: 'esencial', items: [
      'Reconsolidación: al evocar, la traza se vuelve lábil y puede modificarse; base parcial de la EMDR.',
      'Emoción intensa potencia la consolidación (recuerdos valiosos y traumáticos).',
      'Sueño: reprocesamiento offline; ondas lentas para lo declarativo, REM para lo procedimental, semántico y emocional.',
      'Entorno: descanso y poca interferencia ayudan; estrés crónico y falta de sueño perjudican; entorno enriquecido aumenta la plasticidad.',
    ] },
  ],
};
