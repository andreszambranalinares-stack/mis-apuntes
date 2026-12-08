// Tarjetas del Tema 6. id único y estable (no cambiarlo: guarda el progreso Leitner).
export default [
  // 1 · Estudio
  { id: 't6-est-1', sec: 'estudio', frente: '¿Cómo concibe hoy la memoria la psicología?', dorso: 'No como un almacén único, sino como un conjunto de <b>subsistemas interconectados</b> que codifican, almacenan y recuperan de forma coordinada.' },
  { id: 't6-est-2', sec: 'estudio', frente: 'Aportaciones de Ebbinghaus (1885)', dorso: 'Estudio experimental con <b>sílabas sin sentido</b> (CVC); <b>curva del olvido</b>; <b>método de los ahorros</b>; importancia de la repetición y de <b>repartir</b> el estudio.' },
  { id: 't6-est-3', sec: 'estudio', frente: 'Aportaciones de Bartlett (1932)', dorso: 'Materiales significativos (narraciones) por validez ecológica; <b>reproducción repetida</b>; concepto de <b>esquema</b>; memoria <b>reconstructiva</b>.' },
  { id: 't6-est-4', sec: 'estudio', frente: 'Modelo multialmacén o modal', dorso: '<b>Atkinson y Shiffrin (1968)</b>, metáfora del ordenador: sensorial → MCP → MLP, con distinta duración, capacidad y código.' },
  { id: 't6-est-5', sec: 'estudio', frente: 'Niveles de procesamiento', dorso: '<b>Craik y Lockhart (1972)</b>: la retención depende de la <b>profundidad</b> de la codificación (semántico > físico o fonológico), no del tiempo en un almacén.' },
  { id: 't6-est-6', sec: 'estudio', frente: 'Enfoques unitarios de la MCP', dorso: 'La MCP es la <b>porción activada de la MLP</b> sobre la que opera el foco atencional; la MT, ligada a las funciones ejecutivas.' },
  { id: 't6-est-7', sec: 'estudio', frente: 'Tres horizontes de la memoria retrospectiva', dorso: 'Memoria <b>sensorial</b>, memorias <b>breves</b> (MCP y MT) y memoria a <b>largo plazo</b> (declarativa y no declarativa). Marco heurístico, no "cajones".' },

  // 2 · Sensorial
  { id: 't6-sen-1', sec: 'sensorial', frente: 'Memoria sensorial', dorso: 'Almacén transitorio y <b>precategorial</b> que conserva unos instantes la huella del estímulo: puente para que la atención seleccione.' },
  { id: 't6-sen-2', sec: 'sensorial', frente: 'Memoria icónica', dorso: 'Visual, <b>250–300 ms</b>, <b>capacidad muy elevada</b>. Integración temporal y experiencia continua. Sustrato: V1 y V2-V4.', region: 'v1' },
  { id: 't6-sen-3', sec: 'sensorial', frente: 'Memoria ecoica', dorso: 'Auditiva, <b>2–3 s</b>, por la naturaleza secuencial del sonido. Sustrato: corteza auditiva (Heschl, giro temporal superior).', region: 'a1' },
  { id: 't6-sen-4', sec: 'sensorial', frente: 'Sperling (1960): informe total vs. parcial', dorso: 'Matriz de 12 letras 50 ms. Total: 4–5 letras. Parcial (tono tras el estímulo): casi toda la fila → casi todo estaba disponible.' },
  { id: 't6-sen-5', sec: 'sensorial', frente: '¿Qué pasa al retrasar el tono en Sperling?', dorso: 'Con 150, 300 o 500 ms, el informe parcial cae rápido hasta el nivel del total: la huella icónica se desvanece.' },
  { id: 't6-sen-6', sec: 'sensorial', frente: '¿Dónde "está" la memoria sensorial?', dorso: 'En las mismas cortezas que procesan el estímulo: una prolongación muy breve de la percepción.' },

  // 3.1 · MCP
  { id: 't6-mcp-1', sec: 'mcp', frente: 'MCP vs. memoria de trabajo', dorso: 'MCP: mantener poco tiempo, de forma relativamente <b>pasiva</b>. MT: mantener y <b>manipular</b> para tareas complejas.' },
  { id: 't6-mcp-2', sec: 'mcp', frente: 'Capacidad y duración de la MCP clásica', dorso: '<b>7 ± 2</b> elementos (matizado después); <b>15–30 s</b> con atención activa.' },
  { id: 't6-mcp-3', sec: 'mcp', frente: 'Chunking', dorso: 'Agrupar elementos simples en unidades con significado (dígitos como fechas) para aprovechar la capacidad.' },
  { id: 't6-mcp-4', sec: 'mcp', frente: 'Decaimiento vs. interferencia', dorso: 'Decaimiento: la huella se desvanece con el tiempo sin repaso. Interferencia: información similar compite. Contra ambos: <b>repaso subvocal</b>.' },
  { id: 't6-mcp-5', sec: 'mcp', frente: 'Efectos de primacía y recencia', dorso: 'Primacía: primeros ítems, más repaso → <b>MLP</b>. Recencia: últimos, huella activa en <b>MCP</b>. Curva de posición serial en U.' },
  { id: 't6-mcp-6', sec: 'mcp', frente: 'Doble disociación MCP/MLP', dorso: 'Korsakoff: MLP dañada, MCP intacta. Lesiones perisilvianas izquierdas: MCP dañada, MLP intacta.' },
  { id: 't6-mcp-7', sec: 'mcp', frente: 'Conrad y Baddeley: similitud', dorso: 'En recuerdo inmediato confunde lo que <b>suena</b> parecido; en MLP, lo que <b>significa</b> parecido. Hoy: códigos flexibles en ambas.' },

  // 3.2 · MT
  { id: 't6-mt-1', sec: 'mt', frente: '¿Qué mostró el paciente K.F.?', dorso: 'Span de solo 1–2 dígitos, pero consolidaba recuerdos a largo plazo: la MCP no es paso obligatorio hacia la MLP.' },
  { id: 't6-mt-2', sec: 'mt', frente: 'Experimentos de tarea dual (Baddeley y Hitch, 1974)', dorso: 'Se verificaban frases complejas mientras se retenían dígitos: no hay un depósito único → modelo de <b>memoria de trabajo</b>.' },
  { id: 't6-mt-3', sec: 'mt', frente: 'Ejecutivo central', dorso: 'Control atencional limitado: selecciona, cambia el foco, coordina tareas y regula subsistemas. Su alteración: <b>síndrome disejecutivo</b>.' },
  { id: 't6-mt-4', sec: 'mt', frente: 'Bucle fonológico', dorso: 'Almacén fonológico + <b>circuito articulatorio</b> (repetición subvocal). Clave en vocabulario infantil y segundas lenguas.' },
  { id: 't6-mt-5', sec: 'mt', frente: 'Agenda visoespacial y buffer episódico', dorso: 'Agenda: información visual y espacial (rotación, localización). Buffer (añadido después): integra subsistemas y MLP en escenas episódicas.' },
  { id: 't6-mt-6', sec: 'mt', frente: 'Red cerebral de la MT', dorso: 'Fronto-parietal: <b>prefrontal dorsolateral</b> + <b>parietal posterior</b> (surco intraparietal). Bucle: parietal inferior izq.; agenda: occipito-parietal dcha. Ganglios basales y tálamo actualizan.', region: 'dlpfc' },

  // 3.3 · Contemporáneos
  { id: 't6-con-1', sec: 'contemporaneos', frente: 'Modelo de Cowan', dorso: 'Procesos de activación incrustados: MT = <b>porción activada de la MLP</b> con un foco atencional de ≈ <b>3–4</b> ítems (detección de cambios).' },
  { id: 't6-con-2', sec: 'contemporaneos', frente: 'Tres niveles de Oberauer', dorso: 'MLP activada (sin límite) → <b>región de acceso directo</b> (3–4, binding) → <b>foco atencional de 1 ítem</b>.' },
  { id: 't6-con-3', sec: 'contemporaneos', frente: 'Binding en el modelo de Oberauer', dorso: 'Enlace asociativo temporal que une conceptos activados con roles de la tarea (orden, posición): estructura relacional efímera.' },
  { id: 't6-con-4', sec: 'contemporaneos', frente: '¿Por qué olvidamos en la MT según Oberauer?', dorso: 'Por <b>interferencia entre bindings</b> (solo 3–4 a la vez), no por el paso del tiempo.' },
  { id: 't6-con-5', sec: 'contemporaneos', frente: 'Modelo TBRS (Barrouillet y Camos)', dorso: 'Las representaciones se <b>refrescan con la atención</b> en las pausas; cuanto más tiempo ocupa el procesamiento, peor el recuerdo.' },
  { id: 't6-con-6', sec: 'contemporaneos', frente: 'Modelos de recursos continuos', dorso: 'El límite es la <b>precisión</b>: en reproducción continua (rueda de colores), al aumentar ítems la desviación crece gradualmente.' },
  { id: 't6-con-7', sec: 'contemporaneos', frente: 'Modelo de Engle', dorso: 'Atención ejecutiva: la capacidad de MT refleja mantener objetivos, resistir la interferencia y controlar la atención.' },

  // R1 · Laboratorio MCP/MT
  { id: 't6-lab1-1', sec: 'labBreve', frente: 'Span simple y Corsi', dorso: 'Repetir una serie en el mismo orden: capacidad inmediata. Corsi: versión visoespacial con bloques.' },
  { id: 't6-lab1-2', sec: 'labBreve', frente: 'Tarea de Brown–Peterson', dorso: 'Trigrama (JKB) + contar hacia atrás de 3 en 3 → duración de la huella <b>sin repaso subvocal</b>.' },
  { id: 't6-lab1-3', sec: 'labBreve', frente: 'Paradigma de similitud y confusión', dorso: 'Errores por sonido (B-V, P-T) y apenas por forma (F-E): la MCP recodifica <b>fonológicamente</b>.' },
  { id: 't6-lab1-4', sec: 'labBreve', frente: 'Span complejo', dorso: 'Reading span (frases + última palabra) y operation span (cálculos + letras): capacidad global de MT y control ejecutivo.' },
  { id: 't6-lab1-5', sec: 'labBreve', frente: 'Paradigma de doble tarea', dorso: 'Tarea principal + carga secundaria (supresión articulatoria, seguimiento espacial) para ver si los subsistemas son <b>independientes</b>.' },
  { id: 't6-lab1-6', sec: 'labBreve', frente: 'N-back y actualización selectiva', dorso: 'N-back: ¿coincide con el de N atrás? Actualización selectiva: cambiar un valor de la lista. Miden la actualización del ejecutivo central.' },

  // 4.1 · Declarativa
  { id: 't6-dec-1', sec: 'declarativa', frente: 'Características de la MLP', dorso: 'Capacidad casi ilimitada, de minutos a décadas. Fallos sobre todo de recuperación, interferencia o reorganización, no de decaimiento rápido.' },
  { id: 't6-dec-2', sec: 'declarativa', frente: 'Memoria episódica', dorso: 'Sucesos en un contexto espacio-temporal; conciencia <b>autonoética</b> ("viaje mental en el tiempo"). Vulnerable a interferencia y reconstrucción.', region: 'hipp' },
  { id: 't6-dec-3', sec: 'declarativa', frente: 'Memoria semántica', dorso: 'Conocimiento general (hechos, conceptos, reglas, significados), independiente del contexto de aprendizaje; conciencia <b>noética</b> ("saber que").', region: 'octemp' },
  { id: 't6-dec-4', sec: 'declarativa', frente: 'Semantización', dorso: 'Los recuerdos episódicos pierden detalles y se vuelven conocimiento general (París capital de Francia sin recordar cuándo lo aprendiste).' },
  { id: 't6-dec-5', sec: 'declarativa', frente: 'Memoria autobiográfica', dorso: 'Une lo episódico y lo semántico de la propia vida; jerárquica (periodos → eventos generales → específicos); ligada al concepto de yo.' },
  { id: 't6-dec-6', sec: 'declarativa', frente: '¿Toda memoria episódica es autobiográfica?', dorso: 'No: muchas huellas episódicas son triviales (dónde dejaste las llaves) y no forman parte de tu biografía.' },
  { id: 't6-dec-7', sec: 'declarativa', frente: 'Sustrato de la memoria declarativa', dorso: 'Lóbulo temporal medial (hipocampo y parahipocampales). Episódica: + prefrontal medial y lateral. Semántica: + temporal lateral e inferior.', region: 'hipp' },

  // 4.2 · No declarativa
  { id: 't6-nod-1', sec: 'nodeclarativa', frente: 'Cuatro formas de memoria no declarativa (Squire, 2004)', dorso: 'SRP (priming), procedimental, condicionamiento y aprendizaje no asociativo.' },
  { id: 't6-nod-2', sec: 'nodeclarativa', frente: 'SRP y priming', dorso: 'SRP (Schacter): procesamiento <b>presemántico</b>. Priming: la exposición previa facilita el procesamiento; va con <b>supresión por repetición</b>.' },
  { id: 't6-nod-3', sec: 'nodeclarativa', frente: 'Bases del condicionamiento', dorso: '<b>Cerebelo</b>: respuestas motoras (parpadeo condicionado). <b>Amígdala</b>: respuestas emocionales, sobre todo aversivas.', region: 'cereb' },
  { id: 't6-nod-4', sec: 'nodeclarativa', frente: 'Efecto de la mera exposición', dorso: 'La exposición repetida aumenta la fluidez de procesamiento, interpretada como agrado: preferimos lo visto antes sin recordarlo.' },
  { id: 't6-nod-5', sec: 'nodeclarativa', frente: 'Habituación vs. sensibilización', dorso: 'Habituación: menos respuesta a un estímulo repetido sin consecuencias. Sensibilización: más reactividad tras algo intenso o aversivo.' },
  { id: 't6-nod-6', sec: 'nodeclarativa', frente: 'Caso H.M.', dorso: 'Resección bilateral del lóbulo temporal medial → amnesia anterógrada declarativa; mejoraba en el <b>dibujo en espejo</b> sin recordar haberlo hecho.', region: 'hipp' },
  { id: 't6-nod-7', sec: 'nodeclarativa', frente: 'Sustrato de habilidades y hábitos', dorso: '<b>Ganglios basales</b> y <b>cerebelo</b> (frente al lóbulo temporal medial para lo declarativo).', region: 'bg' },
  { id: 't6-nod-8', sec: 'nodeclarativa', frente: 'Desvanecimiento (fading)', dorso: 'Ayudas iniciales que se retiran progresivamente: permite a pacientes amnésicos aprender rutinas sin recordar las sesiones.' },

  // R2 · Laboratorio MLP
  { id: 't6-lab2-1', sec: 'labMlp', frente: 'Métodos directos vs. indirectos', dorso: 'Directos (explícitos): recuperación consciente → declarativa. Indirectos (implícitos): cambio de conducta sin recuperación consciente → no declarativa.' },
  { id: 't6-lab2-2', sec: 'labMlp', frente: 'Recuerdo con claves y especificidad de la codificación', dorso: 'Las claves del aprendizaje ayudan a recuperar: una huella puede estar <b>disponible</b> pero <b>inaccesible</b> sin la clave adecuada (Tulving).' },
  { id: 't6-lab2-3', sec: 'labMlp', frente: 'Reconocimiento y TDS', dorso: 'Decidir viejo/nuevo. La TDS separa <b>sensibilidad</b> (discriminar) y <b>sesgo</b> (arriesgado o conservador).' },
  { id: 't6-lab2-4', sec: 'labMlp', frente: 'Recuerdo vs. reconocimiento', dorso: 'Recuerdo: reconstruir información <b>ausente</b>. Reconocimiento: identificar como conocido un estímulo <b>presente</b> (familiaridad + evocación).' },
  { id: 't6-lab2-5', sec: 'labMlp', frente: 'Tres métodos indirectos', dorso: 'Priming (completar fragmentos, identificación, decisión léxica), aprendizaje de destrezas (Torre de Hanoi/Londres) y condicionamiento clásico.' },
];
