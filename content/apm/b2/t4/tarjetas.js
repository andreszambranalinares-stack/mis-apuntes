// Tarjetas del Tema 4. id único y estable (no cambiarlo: guarda el progreso Leitner).
// sec = id de la sección; region = id de content/atlas.js (pinta el mini-cerebro).
export default [
  // 1.1 · Procesos y fases
  { id: 't4-pro-1', sec: 'procesos', frente: '¿Qué estudia la psicología cognitiva y cómo entiende la cognición?', dorso: 'Cómo el SNC <b>capta, transforma y utiliza</b> la información. La cognición: procesos interrelacionados (atención, percepción, memoria, pensamiento, lenguaje) <b>dinámicos y no estrictamente secuenciales</b>.' },
  { id: 't4-pro-2', sec: 'procesos', frente: 'El bucle del flujo perceptivo-cognitivo', dorso: 'Estímulo → actividad eléctrica (<b>transducción</b>) → experiencia y acción, modulado continuamente por el <b>conocimiento previo</b>.' },
  { id: 't4-pro-3', sec: 'procesos', frente: 'Cuatro funciones de los sistemas sensoriales', dorso: '<b>Percepción</b>, <b>control motor</b>, <b>regulación interna</b> (homeostasis) y <b>estado de alerta</b>. A su vez influyen en la percepción.' },
  { id: 't4-pro-4', sec: 'procesos', frente: 'Las cinco fases didácticas del procesamiento', dorso: 'a) Captación (distal → proximal); b) transducción y codificación; c) análisis perceptivo e identificación; d) aprendizaje y memoria; e) pensamiento y decisión.' },
  { id: 't4-pro-5', sec: 'procesos', frente: '¿Por qué las "fases" son solo didácticas?', dorso: 'Se solapan e influyen: el <b>priming</b> top-down (prefrontal, memoria) cambia la <b>ganancia</b> sensorial antes de procesar el estímulo. Cognición = sistema distribuido con bucles; el límite percepción/memoria es difuso.' },
  { id: 't4-pro-6', sec: 'procesos', frente: 'Estímulo distal vs. estímulo proximal', dorso: '<b>Distal</b>: la fuente física en el mundo. <b>Proximal</b>: la energía tal como incide en el receptor.' },

  // 1.2 · Percepción vs. sensación
  { id: 't4-sen-1', sec: 'sensacion', frente: 'Definición de percepción', dorso: 'Proceso por el que el SN construye <b>representaciones con significado</b> a partir de la estimulación: detección, discriminación, reconocimiento e identificación. Es proceso y producto (<b>percepto</b>).' },
  { id: 't4-sen-2', sec: 'sensacion', frente: 'Reconocimiento vs. identificación vs. discriminación', dorso: 'Discriminación: diferenciar pequeñas variaciones. Reconocimiento: asignar <b>identidad</b>. Identificación: acceder a la <b>etiqueta semántica</b>.' },
  { id: 't4-sen-3', sec: 'sensacion', frente: 'Representaciones egocéntricas y alocéntricas', dorso: 'Egocéntricas: referidas al <b>propio cuerpo</b>. Alocéntricas: referidas a la <b>disposición del entorno</b>.' },
  { id: 't4-sen-4', sec: 'sensacion', frente: 'Constancias perceptivas (y ejemplo)', dorso: 'Mantener tamaño, forma o color pese a grandes cambios en la estimulación. Una persona que se aleja: su imagen retiniana encoge, pero la vemos de su tamaño real.' },
  { id: 't4-sen-5', sec: 'sensacion', frente: 'Integración amodal', dorso: 'Percibir un objeto <b>completo</b> aunque parte esté oculta, sin imagen explícita de la parte oculta (taza tapada por un libro). Se apoya en buena continuación, simetría y conocimiento previo.' },
  { id: 't4-sen-6', sec: 'sensacion', frente: 'El problema inverso de la percepción', dorso: 'El estímulo proximal es ambiguo (<b>mapeo muchos-a-uno</b>): la imagen retiniana 2D no basta para fijar el mundo 3D. Hay que reconstruir las causas combinando bottom-up y top-down.' },
  { id: 't4-sen-7', sec: 'sensacion', frente: 'Feedforward vs. feedback', dorso: '<b>Feedforward</b>: ascendente (receptores → NGL → V1 → asociativas), primera hipótesis. <b>Feedback</b>: descendente (prefrontal, parietal posterior, temporal inferior) que ajusta ganancia y resuelve ambigüedad. Juntos: bucles de reentrada.' },
  { id: 't4-sen-8', sec: 'sensacion', frente: '¿Son sinónimos bottom-up/top-down y feedforward/feedback?', dorso: 'No. Bottom-up/top-down = <b>origen funcional</b> de la influencia. Feedforward/feedback = <b>dirección</b> anatómica de la conexión. Se alinean, pero no son lo mismo.' },
  { id: 't4-sen-9', sec: 'sensacion', frente: 'Rasgos de la percepción constructiva', dorso: 'Inferencia inconsciente, integración amodal, resolución de la ambigüedad (hipótesis activa), orientada a la acción y <b>multisensorial</b> (combinación ponderada según fiabilidad).' },

  // 1.3 · Psicofísica
  { id: 't4-psi-1', sec: 'psicofisica', frente: '¿Qué es la psicofísica?', dorso: 'Estudio experimental de la <b>relación cuantitativa</b> entre atributos físicos del estímulo y experiencia perceptiva. Usa tareas de detección y discriminación.' },
  { id: 't4-psi-2', sec: 'psicofisica', frente: 'Función psicométrica y umbral', dorso: 'Curva de probabilidad de respuesta según la intensidad. Umbral: <b>50 %</b> en sí/no o <b>75 %</b> en elección forzada de 2 alternativas.' },
  { id: 't4-psi-3', sec: 'psicofisica', frente: '¿Qué indica la pendiente de la función psicométrica?', dorso: 'Precisión: <b>pronunciada</b> = pequeños cambios dan respuestas claras; <b>suave</b> = más incertidumbre o variabilidad.' },
  { id: 't4-psi-4', sec: 'psicofisica', frente: 'Fracción de Weber', dorso: 'Solo notamos una diferencia si el cambio supera una <b>proporción mínima del nivel inicial</b>. Define el incremento mínimo detectable de cada modalidad.' },
  { id: 't4-psi-5', sec: 'psicofisica', frente: 'Crecimiento comprimido vs. expansivo de la sensación', dorso: 'Comprimido: la sensación crece <b>menos</b> que el estímulo; expansivo: <b>más</b>. Depende de la modalidad (no lineal).' },
  { id: 't4-psi-6', sec: 'psicofisica', frente: 'Umbral absoluto vs. JND', dorso: 'Absoluto: menor intensidad detectable (no fijo: ruido, adaptación, ambiente, estado). JND o umbral relativo: mínima diferencia detectable; proporcional al nivel en rangos medios.' },
  { id: 't4-psi-7', sec: 'psicofisica', frente: 'Componentes de la TDS', dorso: '<b>Sensibilidad (d′)</b>: separación entre "señal + ruido" y "solo ruido". <b>Criterio</b>: punto de corte para decir sí/no (instrucciones, costes, motivación, expectativas).' },

  // 2 · Panorama
  { id: 't4-teo-1', sec: 'teorias', frente: 'Cuatro grandes propuestas sobre la percepción visual', dorso: 'Coincidencia con <b>plantillas</b>; <b>prototipos o esquemas</b>; extracción de <b>rasgos</b>; modelos <b>jerárquicos</b> computacionales (Marr). Complementarias: ninguna basta sola.' },
  { id: 't4-teo-2', sec: 'teorias', frente: 'Qué deben explicar las teorías de la percepción visual', dorso: 'Identificar formas, reconocer objetos y segmentar escenas pese a cambios de perspectiva, luminancia, orientación, oclusión parcial o ruido contextual.' },

  // 2.1 · Plantillas
  { id: 't4-pla-1', sec: 'plantillas', frente: 'Teoría de comparación por plantillas', dorso: 'Contrastar la entrada con <b>patrones completos</b> guardados hasta la mejor coincidencia (letra "V" con su plantilla). Útil en el reconocimiento óptico de caracteres.' },
  { id: 't4-pla-2', sec: 'plantillas', frente: 'Dos problemas de las plantillas', dorso: '<b>Invarianza</b> (escala, rotación, perspectiva, oclusión, luminancia) y <b>explosión combinatoria</b> (plantillas astronómicas).' },
  { id: 't4-pla-3', sec: 'plantillas', frente: 'Esquemas o prototipos de categoría', dorso: 'Conocimiento de regularidades típicas de una clase ("rostro humano"). Restricciones top-down que sesgan lo ambiguo y generalizan a ejemplares no idénticos.' },
  { id: 't4-pla-4', sec: 'plantillas', frente: 'Modelos de rasgos y descripciones estructurales', dorso: 'Descomponen el objeto en unidades y relaciones; toleran cambios de vista y degradación. Marr y Biederman.' },

  // 2.2 · Gestalt
  { id: 't4-ges-1', sec: 'gestalt', frente: 'Idea central de la Gestalt', dorso: 'El sistema visual sigue <b>leyes organizativas innatas</b> que estructuran el campo perceptivo, sin necesitar coincidencias exactas con la memoria.' },
  { id: 't4-ges-2', sec: 'gestalt', frente: 'Figura vs. fondo según Rubin', dorso: 'Figura: forma propia, bordes definidos, estructura interna, saliencia. Fondo: continuo homogéneo, sin forma, que se extiende por detrás.' },
  { id: 't4-ges-3', sec: 'gestalt', frente: '¿Qué demuestra el jarrón de Rubin?', dorso: 'Que la asignación figura-fondo es <b>reversible</b>, no la determina el estímulo y depende de criterios perceptivos dinámicos.' },
  { id: 't4-ges-4', sec: 'gestalt', frente: 'Características estructurales que favorecen la figura', dorso: 'Contornos cerrados, tamaño menor, convexidad, simetría y regularidad, envolvimiento, orientación canónica, familiaridad o significado.' },
  { id: 't4-ges-5', sec: 'gestalt', frente: 'Factores de prominencia de la figura', dorso: 'Contraste diferencial, densidad cromática, límites definidos, resalte espacial, proximidad aparente, orientación con estructuras dominantes, codificación en memoria.' },
  { id: 't4-ges-6', sec: 'gestalt', frente: 'Leyes de agrupamiento de Wertheimer', dorso: 'Proximidad, semejanza, destino común, buena continuación, cierre, región común y conectividad. Más la ley general de <b>pregnancia</b>.' },
  { id: 't4-ges-7', sec: 'gestalt', frente: 'Ley de la pregnancia', dorso: 'Preferimos la interpretación más <b>simple, regular, simétrica y predecible</b> (ley de la simplicidad): círculo incompleto → círculo; cuatro triángulos → cuadrado; formas sueltas → estrella.' },
  { id: 't4-ges-8', sec: 'gestalt', frente: 'Región común vs. conectividad', dorso: 'Región común: elementos dentro de un <b>área delimitada</b>. Conectividad: elementos <b>unidos por líneas</b>.' },
  { id: 't4-ges-9', sec: 'gestalt', frente: 'Base neural de figura-fondo', dorso: 'Activación jerárquica de <b>V1 y V2</b> a la vía ventral (<b>giro fusiforme</b>, corteza inferotemporal): temprana y recursiva, modulable por atención y expectativa.', region: 'ffa' },
  { id: 't4-ges-10', sec: 'gestalt', frente: 'Límites de la Gestalt', dorso: 'No explica cómo se <b>reconocen</b> los objetos ni su integración con la <b>memoria</b>. Sí la fase inicial de organización (influye en diseño, arquitectura, IPO y visión artificial).' },

  // 2.3 · Rasgos
  { id: 't4-ras-1', sec: 'rasgos', frente: 'Teorías de extracción de características', dorso: 'Evolución de las plantillas: el reconocimiento depende de detectar y comparar <b>rasgos simples</b> (líneas, curvas, ángulos, orientación).' },
  { id: 't4-ras-2', sec: 'rasgos', frente: 'Niveles del modelo jerárquico de rasgos', dorso: 'Rasgos elementales (V1) → detectores de configuraciones (vertical + curva cerrada = "P") → unidades complejas → <b>ejecutivo de decisión</b>.' },
  { id: 't4-ras-3', sec: 'rasgos', frente: 'Hubel y Wiesel', dorso: 'En la corteza visual primaria de <b>gatos y monos</b>, neuronas que detectan bordes, líneas y orientación. Base de las <b>columnas corticales</b>.', region: 'v1' },
  { id: 't4-ras-4', sec: 'rasgos', frente: 'Hipercolumna de V1', dorso: 'Módulo con todas las <b>columnas de orientación</b> y las de <b>dominancia ocular</b> (L/R) para un pequeño fragmento del campo visual. Columnas perpendiculares a la superficie y paralelas entre sí.', region: 'v1' },
  { id: 't4-ras-5', sec: 'rasgos', frente: 'Limitaciones de las teorías de rasgos', dorso: 'Peor con formas naturales complejas (importan las <b>relaciones espaciales</b>, p. ej., en caras) y el <b>problema del reensamblaje</b> o <i>binding</i>.' },

  // 2.4 · Marr
  { id: 't4-mar-1', sec: 'marr', frente: 'Los tres bocetos de Marr', dorso: '<b>Primal en bruto</b> (primitivas: bordes, líneas, círculos) → <b>2½-D</b> (superficies, profundidad y orientación respecto al observador) → <b>3-D</b> (independiente del punto de vista).' },
  { id: 't4-mar-2', sec: 'marr', frente: 'Restricciones naturales en el boceto primal', dorso: 'Ayudan a saber qué bordes son límites de objetos: los bordes reales dan cambios de <b>luminancia</b> más bruscos que los de las sombras.' },
  { id: 't4-mar-3', sec: 'marr', frente: '¿Por qué el boceto 2½-D no es 3D completo?', dorso: 'Porque representa profundidad y orientación de superficies <b>respecto al observador</b>: está limitado a su perspectiva.' },
  { id: 't4-mar-4', sec: 'marr', frente: 'Reconocimiento por componentes (RBC)', dorso: '<b>Biederman</b>: objetos = combinaciones de <b>geones</b> (cilindros, prismas, conos) + relaciones espaciales. Se reconoce con pocos geones y con oclusión.' },
  { id: 't4-mar-5', sec: 'marr', frente: 'Propiedades no accidentales (NAPs)', dorso: 'Paralelismo, curvatura, vértices de unión: estables en la mayoría de vistas → <b>invariancia al punto de vista</b>.' },

  // 2.5 · PDP
  { id: 't4-pdp-1', sec: 'pdp', frente: 'Modelo PDP (conexionista)', dorso: 'Percepción y reconocimiento por la <b>activación simultánea</b> de muchas unidades interconectadas en paralelo; información en patrones <b>distribuidos</b>.' },
  { id: 't4-pdp-2', sec: 'pdp', frente: 'Gracia degradada', dorso: 'La red da una respuesta <b>aproximada</b> aunque la entrada no coincida con lo aprendido: robustez ante lo incompleto, ambiguo o ruidoso.' },
  { id: 't4-pdp-3', sec: 'pdp', frente: '¿Cómo aprende una red PDP?', dorso: 'Ajustando los <b>pesos sinápticos</b> con la experiencia mediante retroalimentación (feedback).' },
  { id: 't4-pdp-4', sec: 'pdp', frente: '¿Por qué sirve el PDP para explicar ilusiones?', dorso: 'Porque integra procesamiento <b>bottom-up</b> y <b>top-down</b> (conocimiento, expectativas, metas).' },

  // 2.6 · Ilusiones
  { id: 't4-ilu-1', sec: 'ilusiones', frente: 'Continuo de ilusiones de Gregory', dorso: '<b>Físicas</b> (arcoíris, espejismos) → del <b>sistema perceptivo</b> (Hermann) → <b>cognitivas/top-down</b> (Müller-Lyer).' },
  { id: 't4-ilu-2', sec: 'ilusiones', frente: 'Cuadrícula de Hermann: qué y por qué', dorso: 'Manchas oscuras en los cruces de una retícula blanca. <b>Inhibición lateral</b>; desaparecen al fijar la vista (la fóvea tiene más resolución y menos superposición).' },
  { id: 't4-ilu-3', sec: 'ilusiones', frente: 'Müller-Lyer: qué línea parece más larga', dorso: 'La de ángulos <b>cerrados hacia el interior</b> (vértices hacia el centro, como una esquina interior), aunque ambas son iguales. La de extremos <b>abiertos hacia el exterior</b> parece más corta.' },
  { id: 't4-ilu-4', sec: 'ilusiones', frente: 'Explicación de Müller-Lyer', dorso: 'Inferencia inconsciente de profundidad: ángulos hacia dentro = esquina interna alejada; hacia fuera = esquina saliente cercana. Se ajusta el tamaño por <b>constancia</b>.' },
  { id: 't4-ilu-5', sec: 'ilusiones', frente: 'Müller-Lyer y cultura', dorso: 'Comunidades con entornos de formas <b>redondeadas</b> y pocas esquinas son <b>menos susceptibles</b>: la percepción se modula por la cultura y el aprendizaje.' },

  // 2.7 · Constructivismo
  { id: 't4-con-1', sec: 'constructivista', frente: 'Idea del enfoque constructivista', dorso: 'El cerebro genera <b>hipótesis</b> sobre los estímulos y las contrasta con los datos hasta validar una (inconsciente, iterativo, dinámico).' },
  { id: 't4-con-2', sec: 'constructivista', frente: '¿Qué muestra el ejemplo del perro dálmata?', dorso: 'Una pista verbal reorganiza las mismas manchas en un perro: la interpretación cambia con el <b>conocimiento activado</b>, y después cuesta "no verlo".' },
  { id: 't4-con-3', sec: 'constructivista', frente: '¿Por qué necesita el sistema visual construir?', dorso: 'Información pobre: <b>agudeza baja en la periferia</b>, estímulos breves, ruidosos o parcialmente ocultos.' },
  { id: 't4-con-4', sec: 'constructivista', frente: 'Enmascaramiento visual', dorso: 'Un <b>objetivo</b> seguido muy rápido de una <b>máscara</b> que dificulta reconocerlo. Estudia límites temporales, acceso a la consciencia y atención.' },

  // 2.8 · Acción
  { id: 't4-acc-1', sec: 'accion', frente: 'Teoría ecológica de Gibson', dorso: 'Percibimos para <b>actuar</b>. Percepción <b>directa</b>: el entorno da información rica y suficiente; no hace falta inferir ni reconstruir (sin top-down).' },
  { id: 't4-acc-2', sec: 'accion', frente: 'Affordances', dorso: 'Posibilidades de acción que ofrece un objeto según sus propiedades <b>y</b> las capacidades del organismo. Inmediatas, sin aprendizaje, específicas de especie (martillo → golpear).' },
  { id: 't4-acc-3', sec: 'accion', frente: 'El niño y la taza', dorso: 'La agarra no porque sepa qué es una taza, sino porque percibe que puede <b>asirla, contener y transportar</b>: detectar oportunidades de interacción.' },

  // 3.1 · Sistemas sensoriales
  { id: 't4-sis-1', sec: 'sistemas', frente: 'Tres operaciones comunes a todos los sistemas sensoriales', dorso: 'Estímulo físico → <b>transducción</b> en señales electroquímicas → respuesta (experiencia y acción).' },
  { id: 't4-sis-2', sec: 'sistemas', frente: 'Tipos de receptores sensoriales', dorso: 'Fotorreceptores (luz), mecanorreceptores (presión, vibración, sonido), quimiorreceptores (moléculas), termorreceptores (temperatura), nociceptores (daño).' },
  { id: 't4-sis-3', sec: 'sistemas', frente: 'Cómo se codifican intensidad, duración y localización', dorso: 'Intensidad: <b>tasa de descarga y reclutamiento</b>. Duración: <b>patrón temporal</b>. Localización: <b>campos receptivos y mapas topográficos</b>.' },
  { id: 't4-sis-4', sec: 'sistemas', frente: 'Retinotopía, somatotopía y tonotopía', dorso: 'Mapas topográficos de la visión, el tacto y la audición, respectivamente.' },
  { id: 't4-sis-5', sec: 'sistemas', frente: 'Convergencia, divergencia y realimentación descendente', dorso: 'Convergencia: más <b>sensibilidad</b>. Divergencia: <b>distribuir</b> a varios circuitos. Realimentación: <b>seleccionar</b> lo relevante.' },

  // 3.2 · Visión
  { id: 't4-vis-1', sec: 'vision', frente: 'Rango de luz visible en humanos', dorso: 'De <b>380 a 760 nanómetros</b> del espectro electromagnético.' },
  { id: 't4-vis-2', sec: 'vision', frente: 'Bastones vs. conos', dorso: 'Bastones: poca luz, visión nocturna, sin color ni detalle. Conos: más luz, <b>color</b> y <b>agudeza central</b>.' },
  { id: 't4-vis-3', sec: 'vision', frente: 'Inhibición lateral en la retina', dorso: 'Células <b>horizontales</b>: un fotorreceptor muy estimulado inhibe a sus vecinos → realza bordes y contraste.' },
  { id: 't4-vis-4', sec: 'vision', frente: '¿Qué ocurre en el quiasma óptico?', dorso: 'Cruce parcial: cruzan las fibras <b>nasales</b>; las temporales no. El campo visual derecho va al hemisferio <b>izquierdo</b>.', region: 'quiasma' },
  { id: 't4-vis-5', sec: 'vision', frente: 'NGL y rivalidad binocular', dorso: 'El NGL del tálamo es relevo y filtrado, y participa en la <b>rivalidad binocular</b>: con una imagen distinta en cada ojo, se alterna entre ellas.', region: 'ngl' },
  { id: 't4-vis-6', sec: 'vision', frente: 'V1: otros nombres y organización', dorso: 'Corteza <b>estriada</b>, <b>área 17</b> de Brodmann. Recibe canales magno-, parvo- y koniocelular; mapa <b>retinotópico</b> con magnificación de la fóvea.', region: 'v1' },
  { id: 't4-vis-7', sec: 'vision', frente: 'Selectividad de las neuronas de V1', dorso: 'Orientación, frecuencia espacial y fase, contraste; en menor medida, dirección local y <b>disparidad binocular</b> (estereopsis).', region: 'v1' },
  { id: 't4-vis-8', sec: 'vision', frente: 'Salidas de V1', dorso: 'V2/V3; <b>MT/V5</b> (movimiento, vía dorsal, magnocelular); <b>V4</b> (color y forma, vía ventral, parvo/koniocelular). Recibe feedback prefrontal.' },

  // 3.3 · Color
  { id: 't4-col-1', sec: 'color', frente: 'Teoría tricromática', dorso: '<b>Young–Helmholtz</b>: tres conos S (corta, azul), M (media, verde), L (larga, rojo). Fase de captación.' },
  { id: 't4-col-2', sec: 'color', frente: 'Teoría de los procesos oponentes', dorso: '<b>Hering</b>: canales rojo–verde, azul–amarillo y claro–oscuro. Explica que no haya "rojo verdoso", las posimágenes y el contraste cromático.' },
  { id: 't4-col-3', sec: 'color', frente: 'Canales oponentes en el NGL', dorso: 'Rojo–verde: L vs M. Azul–amarillo: S vs (L+M). Luminancia: L + M.', region: 'ngl' },
  { id: 't4-col-4', sec: 'color', frente: 'Neuronas doble-oponentes', dorso: 'En <b>V1</b>: respuestas opuestas en centro y periferia; detectan <b>contornos cromáticos</b>.', region: 'v1' },
  { id: 't4-col-5', sec: 'color', frente: 'Papel de V4 en el color', dorso: 'Color consciente: combina forma, color e iluminación → <b>constancia de color</b>. Lesión → <b>acromatopsia cortical</b>.', region: 'v4' },
  { id: 't4-col-6', sec: 'color', frente: 'Recorrido funcional del color', dorso: 'Conos → oponencia (retina y NGL) → bordes en V1 → superficies en V2 → constancia en V4 → representación estable inferotemporal.' },

  // 3.4 · Movimiento
  { id: 't4-mov-1', sec: 'movimiento', frente: '¿Es el movimiento una deducción a partir de posiciones?', dorso: 'No: es un <b>proceso perceptivo primario</b> con codificación especializada.' },
  { id: 't4-mov-2', sec: 'movimiento', frente: 'MT/V5', dorso: 'Área mediotemporal de la vía <b>dorsal</b>: selectiva a dirección, velocidad y coherencia; campos receptivos amplios; movimiento global.', region: 'mt' },
  { id: 't4-mov-3', sec: 'movimiento', frente: 'Akinetopsia', dorso: 'Lesión <b>bilateral</b> de MT: el entorno se ve como imágenes fijas sucesivas (cruzar la calle, servir un líquido…).', region: 'mt' },

  // 3.5 · Social
  { id: 't4-soc-1', sec: 'social', frente: 'FFA', dorso: 'Área fusiforme de las caras (temporal ventral): responde más a rostros, incluso degradados o invertidos → procesamiento <b>holístico</b>.', region: 'ffa' },
  { id: 't4-soc-2', sec: 'social', frente: 'Funciones del STS en la percepción social', dorso: 'Cambios dinámicos de expresión, <b>dirección de la mirada</b> y, en su parte posterior, <b>movimiento biológico</b>.', region: 'sts' },
  { id: 't4-soc-3', sec: 'social', frente: 'EBA', dorso: 'Área extraestriada del cuerpo (occipitotemporal lateral): cuerpos o partes del cuerpo, incluso sin rostro.', region: 'eba' },
  { id: 't4-soc-4', sec: 'social', frente: 'Amígdala en la percepción de caras', dorso: 'Sensible a señales emocionales de <b>amenaza</b> o relevancia afectiva.', region: 'amig' },
  { id: 't4-soc-5', sec: 'social', frente: 'Prosopagnosia', dorso: 'No se reconocen rostros familiares, pero sí objetos. Asociada a lesiones de la <b>FFA</b>.', region: 'ffa' },
  { id: 't4-soc-6', sec: 'social', frente: 'Seguimiento de la mirada', dorso: 'La mirada ajena (STS + circuitos atencionales) redirige nuestra atención; clave en la cognición social temprana y la <b>teoría de la mente</b>.' },

  // 3.6 · Vías
  { id: 't4-via-1', sec: 'vias', frente: 'Vía magnocelular vs. parvocelular', dorso: 'Magno: células grandes, rápida; movimiento, luminancia, periferia. Parvo: células pequeñas; color, detalles finos, contraste espacial.' },
  { id: 't4-via-2', sec: 'vias', frente: 'Vía ventral', dorso: '"Qué": hacia el <b>temporal inferior</b>; reconocimiento de objetos, formas, colores y rostros; lenta, detallada, consciente, con memoria a largo plazo.', region: 'octemp' },
  { id: 't4-via-3', sec: 'vias', frente: 'Vía dorsal', dorso: '"Dónde/cómo": hacia el <b>parietal posterior</b>; espacial y visomotora; rápida, transitoria, automática, poco consciente.', region: 'ipl' },
  { id: 't4-via-4', sec: 'vias', frente: 'Agnosia visual vs. ataxia óptica', dorso: 'Lesión <b>ventral</b> → agnosia (no reconoce, pero interactúa). Lesión <b>dorsal</b> → ataxia óptica (no coordina la acción con la vista, pero reconoce).' },
  { id: 't4-via-5', sec: 'vias', frente: 'Enfoque dual de Norman (2002)', dorso: 'Ventral = sistema <b>constructivista</b>. Dorsal = teoría <b>ecológica de Gibson</b>.' },
  { id: 't4-via-6', sec: 'vias', frente: 'La metáfora de la luz del frigorífico', dorso: 'La vía ventral reconstruye un mundo nítido a partir de fijaciones sucesivas: parece que todo está siempre "encendido" mientras el entorno sea estable.' },
];
