// Tarjetas del Tema 7. id único y estable (no cambiarlo: guarda el progreso Leitner).
export default [
  // 1 · Ciclo
  { id: 't7-cic-1', sec: 'ciclo', frente: 'Fases del ciclo de la memoria', dorso: '<b>Codificación</b> (señales → representaciones), <b>consolidación y almacenamiento</b> (estabilizar el engrama) y <b>búsqueda y recuperación</b> (reconstruir en el presente). Más el <b>olvido</b>.' },
  { id: 't7-cic-2', sec: 'ciclo', frente: '¿Cómo se entiende el olvido en este tema?', dorso: 'Como un proceso <b>natural y a menudo beneficioso</b>: interferencia, falta de recuperación o alteraciones de las redes neuronales.' },
  { id: 't7-cic-3', sec: 'ciclo', frente: '¿Qué cambió a principios de los 70?', dorso: 'El foco pasó de los <b>almacenes</b> (dónde está el recuerdo) a las <b>operaciones</b> que se hacen con el material.' },
  { id: 't7-cic-4', sec: 'ciclo', frente: 'Procesos automáticos vs. controlados', dorso: 'Automáticos: sin esfuerzo ni atención intencionada (reconocer una cara). Controlados: esfuerzo y atención deliberada (aprender un concepto nuevo).' },
  { id: 't7-cic-5', sec: 'ciclo', frente: '¿Qué es el engrama?', dorso: 'La <b>huella mnésica</b>: una red distribuida de neuronas que se estabiliza biológicamente durante la consolidación.' },

  // 2.1 · Temporales
  { id: 't7-tem-1', sec: 'temporales', frente: 'Hipótesis del tiempo total', dorso: 'Desde Ebbinghaus: la cantidad total de tiempo de estudio predice de forma aproximadamente proporcional la retención y el reaprendizaje.' },
  { id: 't7-tem-2', sec: 'temporales', frente: 'Práctica distribuida vs. masiva', dorso: 'Distribuida (sesiones espaciadas) > masiva ("maratón") en aprendizaje <b>verbal declarativo, perceptivo y motor</b>.' },
  { id: 't7-tem-3', sec: 'temporales', frente: 'Variabilidad en la codificación', dorso: 'Estudiar en momentos y contextos distintos crea <b>múltiples trazas</b> y más <b>claves de recuperación</b>: explica la ventaja del espaciado.' },
  { id: 't7-tem-4', sec: 'temporales', frente: 'Correlatos cerebrales del espaciado y del estudio masivo', dorso: 'Espaciado: más activación del <b>hipocampo</b> (consolidación). Masivo: prefrontal, parietal y temporal (MT y atención).', region: 'hipp' },

  // 2.2 · Niveles
  { id: 't7-niv-1', sec: 'niveles', frente: 'Niveles de procesamiento (Craik y Lockhart, 1972)', dorso: 'La durabilidad de la huella depende de la <b>profundidad</b> del análisis: físico/superficial (frágil) → semántico/profundo (estable).' },
  { id: 't7-niv-2', sec: 'niveles', frente: 'Repaso tipo I vs. tipo II', dorso: 'Tipo I (<b>mantenimiento</b>): recircula en el mismo nivel, no consolida. Tipo II (<b>elaborativo</b>): reestructura y conecta con esquemas, consolida.' },
  { id: 't7-niv-3', sec: 'niveles', frente: 'Tareas de orientación: ¿qué mostraron?', dorso: 'Con tiempo equiparable, una tarea semántica breve da mejor recuerdo que una superficial minuciosa: importa el <b>código de análisis</b>, no la duración.' },
  { id: 't7-niv-4', sec: 'niveles', frente: 'Asimetría de la respuesta afirmativa', dorso: 'Se recuerdan mejor las palabras que <b>sí</b> encajan en la frase: el "sí" integra; el "no" deja la palabra aislada.' },

  // 2.3 · Dominios
  { id: 't7-dom-1', sec: 'dominios', frente: '¿Por qué se introdujeron elaboración, distintividad y esfuerzo?', dorso: 'Para evitar la <b>circularidad</b> de la "profundidad" y operativizar qué fija un recuerdo.' },
  { id: 't7-dom-2', sec: 'dominios', frente: 'Elaboración: experimento de Craik y Tulving', dorso: 'Frases de complejidad baja ("La copa … está rota"), media y alta ("Un pájaro muy grande bajó en picado y se llevó el …"): mejor recuerdo con <b>alta</b>.' },
  { id: 't7-dom-3', sec: 'dominios', frente: 'Distintividad', dorso: 'Singularidad de una huella frente al ruido de fondo. "Pérez" destaca entre apellidos anglosajones, no entre Gómez, López, Rodríguez.' },
  { id: 't7-dom-4', sec: 'dominios', frente: 'Esfuerzo cognitivo y tarea secundaria', dorso: 'Tareas costosas (anagramas) → mejor recuerdo. Se verifica con tiempos de reacción a <b>tonos</b>: si se ralentizan, la tarea principal consume más recursos.' },
  { id: 't7-dom-5', sec: 'dominios', frente: 'Teoría de los dominios de procesamiento', dorso: 'Varias modalidades representacionales (semántica, fonológica, visoespacial, sensoriomotora). Codificar = interacción entre estímulo, contexto y los tres factores.' },

  // 2.4 · Generación
  { id: 't7-gen-1', sec: 'generacion', frente: 'Efecto de generación', dorso: 'Lo <b>producido</b> por uno mismo se recuerda y reconoce mejor que lo leído (<b>Slamecka y Graf</b>).' },
  { id: 't7-gen-2', sec: 'generacion', frente: '¿Con qué reglas es mayor el efecto de generación?', dorso: 'Con reglas <b>semánticas</b> (sinónimos, antónimos, categorías) más que con reglas superficiales o acústicas (rimas).' },
  { id: 't7-gen-3', sec: 'generacion', frente: 'Generación con números y calculadora', dorso: 'Se recuerda mejor un resultado calculado mentalmente que uno leído; con <b>calculadora</b> el efecto se debilita.' },
  { id: 't7-gen-4', sec: 'generacion', frente: 'Tres hipótesis del efecto de generación', dorso: '<b>Esfuerzo cognitivo</b>, <b>repaso elaborativo y activación de redes</b>, y <b>enfoque multiproceso</b> (atencional, léxico, semántico, motor).' },
  { id: 't7-gen-5', sec: 'generacion', frente: 'Aplicaciones del efecto de generación', dorso: 'Metodologías activas (autoevaluación, problemas antes de la solución, esquemas) y rehabilitación cognitiva (daño cerebral, deterioro cognitivo leve).' },

  // 2.5 · TAP
  { id: 't7-tap-1', sec: 'tap', frente: 'Dos objeciones a los niveles de procesamiento', dorso: '<b>Circularidad</b> (la profundidad solo se mide por el recuerdo) y <b>premisa absolutista</b> (lo semántico siempre mejor).' },
  { id: 't7-tap-2', sec: 'tap', frente: 'Procesamiento Apropiado para la Transferencia', dorso: '<b>Morris, Bransford y Franks</b>: lo que cuenta es el <b>solapamiento</b> entre las operaciones de codificación y las demandas de la prueba.' },
  { id: 't7-tap-3', sec: 'tap', frente: 'Resultado del diseño cruzado de Morris, Bransford y Franks', dorso: 'Reconocimiento estándar: gana lo <b>semántico</b>. Reconocimiento de <b>rimas</b>: gana lo <b>fonológico</b>.' },

  // 3.1 · Consolidación
  { id: 't7-con-1', sec: 'consolidacion', frente: 'Consolidación', dorso: 'Proceso biológico y en gran parte autónomo que estabiliza las huellas y las hace resistentes al tiempo y a la interferencia.' },
  { id: 't7-con-2', sec: 'consolidacion', frente: 'Consolidación sináptica', dorso: 'Rápida (<b>minutos a horas o días</b>), local: síntesis de proteínas y <b>LTP</b>. Fortalece las conexiones del circuito.' },
  { id: 't7-con-3', sec: 'consolidacion', frente: 'Consolidación sistémica', dorso: 'Lenta (<b>meses a décadas</b>): reactivaciones (sueño, evocación) reorganizan la huella hacia una red cortical y disminuye la dependencia del hipocampo.', region: 'hipp' },
  { id: 't7-con-4', sec: 'consolidacion', frente: 'Modelo Estándar de Consolidación', dorso: '<b>Squire</b>: el hipocampo participa de forma <b>transitoria</b>. Explica el <b>gradiente de Ribot</b>: en la amnesia retrógrada se conservan mejor los recuerdos antiguos.' },
  { id: 't7-con-5', sec: 'consolidacion', frente: 'Teoría de las Huellas Múltiples', dorso: '<b>Nadel y Moscovitch</b>: el hipocampo es siempre necesario para el detalle episódico; cada recuperación crea una nueva huella y la corteza extrae lo general (semántico).', region: 'hipp' },
  { id: 't7-con-6', sec: 'consolidacion', frente: '¿Qué otras estructuras participan en la reorganización?', dorso: 'El <b>tálamo</b> y los <b>ganglios basales</b>, que regulan el flujo hacia el córtex e integran lo atencional, emocional y motor.', region: 'tal' },

  // 3.3 · Reconsolidación y moduladores
  { id: 't7-rec-1', sec: 'reconsolidacion', frente: 'Reconsolidación', dorso: 'Al evocar un recuerdo episódico, la traza se vuelve <b>lábil</b>; en esa ventana debe reconsolidarse y puede <b>modificarse</b>.' },
  { id: 't7-rec-2', sec: 'reconsolidacion', frente: 'Reconsolidación y EMDR', dorso: 'La EMDR se apoya en parte en que durante la reconsolidación se puede atenuar la carga emocional de recuerdos traumáticos.' },
  { id: 't7-rec-3', sec: 'reconsolidacion', frente: 'Emoción y consolidación', dorso: 'Las emociones intensas, <b>positivas o negativas</b>, potencian la consolidación (también de recuerdos traumáticos).' },
  { id: 't7-rec-4', sec: 'reconsolidacion', frente: 'Sueño de ondas lentas vs. REM', dorso: 'Ondas lentas: memoria <b>declarativa</b> (reactivación hipocámpico-cortical). REM: <b>procedimental</b>, integración semántica y modulación y desensibilización emocional.' },
  { id: 't7-rec-5', sec: 'reconsolidacion', frente: 'Entorno y consolidación', dorso: 'Inmediato: descanso, sueño y poca interferencia ayudan; estrés crónico y privación de sueño perjudican. Enriquecido a largo plazo: neurotróficos, neurogénesis, densidad sináptica.' },

  // 4.1 · Olvido MCP
  { id: 't7-omc-1', sec: 'olvidoMcp', frente: 'Paradigma de Brown–Peterson', dorso: 'Trigrama de consonantes (RBG) + contar hacia atrás en voz alta desde un número de tres cifras (436, 435, 434…). Sin repaso, el recuerdo cae cerca del azar hacia los <b>15–18 s</b>.' },
  { id: 't7-omc-2', sec: 'olvidoMcp', frente: 'Decaimiento vs. interferencia en la MCP', dorso: 'Decaimiento: la activación cae sola con el tiempo. Interferencia: otros estímulos compiten y desplazan la huella.' },
  { id: 't7-omc-3', sec: 'olvidoMcp', frente: 'Keppel y Underwood (1962)', dorso: 'El primer ensayo era casi perfecto incluso a 18 s y empeoraba en los siguientes → el olvido es sobre todo <b>interferencia proactiva</b>.' },
  { id: 't7-omc-4', sec: 'olvidoMcp', frente: 'Liberación de la interferencia proactiva', dorso: '<b>Wickens, Born y Allen (1963)</b>: al cambiar de categoría (dígitos → letras) el rendimiento rebota. La IP es específica del material.' },
  { id: 't7-omc-5', sec: 'olvidoMcp', frente: 'Práctica intercalada', dorso: 'Alternar materias o formatos rompe la saturación categorial y reduce la interferencia proactiva.' },

  // 4.2 · Olvido MLP
  { id: 't7-oml-1', sec: 'olvidoMlp', frente: 'Teoría del desuso', dorso: '<b>Thorndike y Ebbinghaus</b>, ley del ejercicio: lo que se practica se refuerza; lo que no se usa se atenúa.' },
  { id: 't7-oml-2', sec: 'olvidoMlp', frente: 'Olvido por fallo de consolidación', dorso: 'Lesión, sustancias, estrés agudo o falta de sueño en la ventana crítica: la información <b>nunca llegó a almacenarse</b> de forma estable.' },
  { id: 't7-oml-3', sec: 'olvidoMlp', frente: 'Interferencia proactiva vs. retroactiva', dorso: 'IP: lo <b>antiguo</b> estorba a lo nuevo (te sale el PIN viejo). IR: lo <b>nuevo</b> estorba a lo antiguo (no recuerdas tu dirección anterior).' },
  { id: 't7-oml-4', sec: 'olvidoMlp', frente: 'Cuatro factores de la interferencia', dorso: '<b>Semejanza</b>, <b>orden y foco</b> de la evaluación, <b>fuerza asociativa</b> y <b>intervalo/consolidación</b> (IR máxima si el 2.º aprendizaje sigue inmediatamente).' },
  { id: 't7-oml-5', sec: 'olvidoMlp', frente: 'Competición de respuestas y sobrecarga de la clave', dorso: 'Huellas ligadas a la misma clave compiten; gana la más fuerte ("malo–bueno" bloquea "malo–papel"), aunque la otra siga almacenada.' },
  { id: 't7-oml-6', sec: 'olvidoMlp', frente: '¿Desaprendizaje o inhibición?', dorso: 'El desaprendizaje está descartado: el original reaparece con buenas claves. Hoy: <b>inhibición</b> por el prefrontal dorsolateral y ventrolateral.', region: 'dlpfc' },

  // 4.2.2 · Accesibilidad
  { id: 't7-acc-1', sec: 'accesibilidad', frente: 'Disponibilidad vs. accesibilidad', dorso: 'Disponible: la huella está en la MLP. Accesible: se puede recuperar en ese momento con esas claves.' },
  { id: 't7-acc-2', sec: 'accesibilidad', frente: 'Fenómeno de la punta de la lengua', dorso: 'Sabes la palabra (primera letra, sílabas, rimas) pero no sale: <b>disponible pero inaccesible</b>.' },
  { id: 't7-acc-3', sec: 'accesibilidad', frente: 'Olvido intrínseco', dorso: '<b>Davis y Zhong (2017)</b>: programas que erosionan los engramas lábiles ("células del olvido"); máximos en <b>vigilia</b>, mínimos en <b>sueño</b>.' },
  { id: 't7-acc-4', sec: 'accesibilidad', frente: 'Neurogénesis hipocámpica adulta y olvido', dorso: 'Integrar neuronas nuevas reconfigura circuitos, desestabiliza recuerdos antiguos y favorece un olvido <b>adaptativo</b>.', region: 'hipp' },
  { id: 't7-acc-5', sec: 'accesibilidad', frente: 'Despotenciación a largo plazo', dorso: 'Poda o desensibilización de sinapsis que no se reactivan: permite generalizar y abstraer.' },

  // 5.1–5.2 · Acceso
  { id: 't7-ace-1', sec: 'acceso', frente: 'Recuperación implícita', dorso: 'Sin intención ni vivencia de recordar: priming <b>perceptivo</b> (M_ _Z_NA tras ver MANZANA) y <b>semántico</b> (frutas → pera).' },
  { id: 't7-ace-2', sec: 'acceso', frente: 'Tipos de recuerdo explícito', dorso: '<b>Libre</b> (cualquier orden), <b>serial</b> (respetando la secuencia) y <b>con claves</b> (pistas). Más el <b>reconocimiento</b>.' },
  { id: 't7-ace-3', sec: 'acceso', frente: 'Modelos de fuerza del trazo', dorso: 'Se recupera al superar un umbral; el umbral es <b>más bajo para reconocer</b> que para recordar.' },
  { id: 't7-ace-4', sec: 'acceso', frente: 'Modelo de generación–reconocimiento', dorso: 'Recordar = <b>generar</b> candidatos + <b>reconocer</b>/verificar. El reconocimiento se ahorra la generación.' },
  { id: 't7-ace-5', sec: 'acceso', frente: 'Modelos de proceso dual', dorso: '<b>Familiaridad</b> (rápida, automática, sin detalles) y <b>recolección</b> o evocación contextual (consciente, con detalles del episodio).' },
  { id: 't7-ace-6', sec: 'acceso', frente: 'Paradigma Recordar/Saber (Tulving)', dorso: '«Recordar»: revives detalles (recolección). «Saber»: seguro, sin detalles (familiaridad). La profundidad afecta sobre todo a «Recordar».' },
  { id: 't7-ace-7', sec: 'acceso', frente: 'Bases cerebrales de familiaridad y recolección', dorso: 'Familiaridad: córtex <b>perirrinal</b>. Recolección: <b>hipocampo</b> + córtex prefrontal.', region: 'peri' },

  // 5.3 · Especificidad
  { id: 't7-esp-1', sec: 'especificidad', frente: 'Especificidad de la codificación', dorso: '<b>Tulving</b>: la recuperación es óptima cuando se reactivan las mismas claves presentes al codificar.' },
  { id: 't7-esp-2', sec: 'especificidad', frente: 'Tres tipos de pistas de recuperación', dorso: '<b>Contextuales y ambientales</b>, <b>semánticas y de contenido</b>, y <b>emocionales y del estado interno</b>.' },
  { id: 't7-esp-3', sec: 'especificidad', frente: 'Dependencia del contexto y del estado', dorso: 'Contexto físico: mejor si el lugar coincide. Estado interno: mejor si vuelves al estado anímico o fisiológico del aprendizaje.' },
  { id: 't7-esp-4', sec: 'especificidad', frente: 'Práctica de recuperación', dorso: 'Extraer activamente lo aprendido (autoevaluación, simulacros) fortalece la memoria mucho más que <b>releer</b>.' },
  { id: 't7-esp-5', sec: 'especificidad', frente: 'Otros moduladores de la recuperación', dorso: 'Frecuencia y espaciado de los repasos, <b>recencia</b>, <b>familiaridad</b> y <b>distintividad</b>.' },

  // 5.4 · Fuente
  { id: 't7-fue-1', sec: 'fuente', frente: 'Monitorización de la fuente', dorso: 'Capacidad metacognitiva de atribuir el <b>origen</b> de un recuerdo (leído, oído, imaginado).' },
  { id: 't7-fue-2', sec: 'fuente', frente: 'Recuerdo vivido vs. imaginado', dorso: 'Vivido: rico en detalles perceptivos, espaciales y temporales. Imaginado: menos nitidez y más marcas de esfuerzo mental.' },
  { id: 't7-fue-3', sec: 'fuente', frente: 'Base cerebral de la monitorización de la fuente', dorso: 'Córtex <b>prefrontal dorsolateral y ventrolateral</b>; exige mucho control atencional.', region: 'dlpfc' },
  { id: 't7-fue-4', sec: 'fuente', frente: 'Criptomnesia', dorso: 'Atribuirse como propia una idea <b>ajena</b>: fallo de la monitorización de la fuente.' },
];
