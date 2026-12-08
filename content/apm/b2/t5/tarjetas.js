// Tarjetas del Tema 5. id único y estable (no cambiarlo: guarda el progreso Leitner).
export default [
  // 1 · Receptores
  { id: 't5-rec-1', sec: 'receptores', frente: '¿Qué es el campo receptor de una neurona sensorial?', dorso: 'La región del organismo (piel, retina, rango de frecuencias…) cuya estimulación <b>cambia de forma sistemática su tasa de descarga</b>.' },
  { id: 't5-rec-2', sec: 'receptores', frente: 'Transducción sensorial', dorso: 'Conversión de la energía física o química del estímulo en <b>cambios eléctricos</b>. Si se supera el umbral, potenciales de acción. Punto de partida de toda percepción.' },
  { id: 't5-rec-3', sec: 'receptores', frente: '¿Qué incluyen los sentidos somáticos?', dorso: 'Sentidos <b>cutáneos</b> (tacto fino, presión, vibración, temperatura, dolor), <b>propiocepción</b> (posición) y <b>cinestesia</b> (movimiento). Su integración activa = percepción <b>háptica</b>.' },
  { id: 't5-rec-4', sec: 'receptores', frente: 'Clasificación funcional de receptores (por energía)', dorso: '<b>Mecanorreceptores</b>, <b>termorreceptores</b>, <b>quimiorreceptores</b> y <b>nociceptores</b>.' },
  { id: 't5-rec-5', sec: 'receptores', frente: 'Exteroceptores, propioceptores e interoceptores', dorso: 'Clasificación por <b>procedencia</b>: superficie corporal / músculos, tendones y articulaciones (esquema corporal) / vísceras y vasos (homeostasis, sensaciones viscerales difusas).' },
  { id: 't5-rec-6', sec: 'receptores', frente: 'Terminaciones libres vs. encapsuladas', dorso: 'Libres: axón desnudo (casi todos los <b>nociceptores</b>, muchos termorreceptores). Encapsuladas: con cápsulas que filtran la energía (Merkel, Meissner, Pacini, Ruffini, husos, órganos tendinosos de Golgi).' },
  { id: 't5-rec-7', sec: 'receptores', frente: 'Adaptación lenta vs. rápida', dorso: 'Lenta: descarga <b>sostenida</b> (presencia e intensidad). Rápida: responde al <b>inicio, final y cambios</b> (vibración, exploración fina, ajuste del agarre). Adaptación = menos respuesta ante estímulo mantenido.' },

  // 2.1 · Oído
  { id: 't5-oid-1', sec: 'oido', frente: 'Función del oído externo', dorso: 'El pabellón recoge el sonido; el conducto auditivo actúa como <b>resonador</b> que potencia frecuencias en torno al rango del <b>habla</b>.' },
  { id: 't5-oid-2', sec: 'oido', frente: '¿Para qué sirven los huesecillos?', dorso: 'Martillo, yunque y estribo: <b>palancas y acoplamiento de impedancias</b> (aire → líquido). Aumentan la presión sobre la <b>ventana oval</b>.' },
  { id: 't5-oid-3', sec: 'oido', frente: 'Células ciliadas internas vs. externas', dorso: 'Internas: <b>transducción</b> (desviación de cilios → señal eléctrica al nervio coclear). Externas: <b>amplificador activo</b> (sensibilidad y discriminación de frecuencias).' },
  { id: 't5-oid-4', sec: 'oido', frente: 'Vía auditiva en orden', dorso: 'Nervio coclear → <b>núcleos cocleares</b> → <b>complejo olivar superior</b> → <b>colículo inferior</b> → <b>geniculado medial</b> → <b>A1</b> (Heschl) → secundaria y asociación.', region: 'a1' },
  { id: 't5-oid-5', sec: 'oido', frente: 'Teoría del lugar de Békésy', dorso: 'La frecuencia se codifica por <b>dónde vibra más</b> la membrana basilar: agudos en la <b>base</b>, graves en el <b>ápice</b>.' },
  { id: 't5-oid-6', sec: 'oido', frente: 'Principio de volley', dorso: 'En frecuencias <b>bajas</b>, las fibras sincronizan su disparo con la fase de la onda: código <b>temporal</b> que complementa al de lugar.' },
  { id: 't5-oid-7', sec: 'oido', frente: 'Organización tonotópica de A1', dorso: 'Neuronas ordenadas por la frecuencia preferida, de graves a agudos (aprox. 500–16 000 Hz en el esquema), análoga a la retinotopía.', region: 'a1' },
  { id: 't5-oid-8', sec: 'oido', frente: '¿Qué depende sobre todo de la corteza auditiva?', dorso: 'Discriminación fina de patrones, <b>segmentación de la mezcla acústica</b> (voz en ruido) y localización. Niveles altos: secuencias, melodías, rasgos fonéticos.', region: 'a2' },

  // 2.2 · Espacio auditivo
  { id: 't5-esp-1', sec: 'espacio', frente: 'Pistas binaurales en el plano horizontal', dorso: '<b>Diferencias temporales interaurales</b> (graves) y <b>diferencias de nivel interaural</b> por la sombra acústica de la cabeza (medios y agudos).' },
  { id: 't5-esp-2', sec: 'espacio', frente: '¿Cómo sabemos si un sonido está arriba o detrás?', dorso: 'Por la <b>forma del pabellón</b>: patrones espectrales <b>monaurales</b> que dependen de la dirección y se aprenden con la experiencia.' },
  { id: 't5-esp-3', sec: 'espacio', frente: 'Cuatro pistas de distancia', dorso: 'Nivel de presión sonora; atenuación de agudos; proporción sonido directo/reflejado; conocimiento previo de la intensidad típica.' },
  { id: 't5-esp-4', sec: 'espacio', frente: 'Efecto de precedencia (Haas, ley de la primera onda)', dorso: 'Con dos señales casi idénticas desfasadas, la dirección la marca la <b>primera</b> llegada; las demás se integran como reverberación.' },
  { id: 't5-esp-5', sec: 'espacio', frente: 'Cono de confusión y cómo se resuelve', dorso: 'Puntos con las mismas diferencias interaurales (delante/detrás ambiguos). Se resuelve con <b>movimientos de cabeza</b>, la vista y señales propioceptivas y vestibulares.' },
  { id: 't5-esp-6', sec: 'espacio', frente: 'Corrientes auditivas dorsal y ventral', dorso: 'Dorsal (postero-dorsal): "dónde/cómo", hacia parietal y frontal, orientar cabeza o mirada. Ventral (anteroventral): "qué", objetos sonoros y habla.' },
  { id: 't5-esp-7', sec: 'espacio', frente: '"Oír sin escuchar"', dorso: 'La atención auditiva selecciona qué llega a la conciencia (efecto <b>cocktail party</b>). Influyen factores personales, situacionales y ambientales.' },

  // 3.1 · Olfato
  { id: 't5-olf-1', sec: 'olfato', frente: '¿Por qué olfato y gusto se ligan a la emoción y la memoria?', dorso: 'Por su estrecha conexión con el <b>sistema límbico</b>; generan respuestas <b>hedónicas</b> rápidas y evocan recuerdos autobiográficos.', region: 'amig' },
  { id: 't5-olf-2', sec: 'olfato', frente: 'Neurogénesis periférica en olfato y gusto', dorso: 'Neuronas olfatorias: renovación cada ~<b>5–8 semanas</b>. Células gustativas: ~<b>1–2 semanas</b>. Permite recuperarse de irritantes (p. ej., cloro).' },
  { id: 't5-olf-3', sec: 'olfato', frente: 'Microsmático vs. macrosmático', dorso: 'Humanos: microsmáticos (menos dependencia del olfato); perros y roedores: macrosmáticos. No implica que el olfato humano sea irrelevante.' },
  { id: 't5-olf-4', sec: 'olfato', frente: 'Olfato retronasal y anosmia', dorso: 'Retronasal: moléculas de la boca a la nariz al tragar (gran parte del "sabor"). Anosmia: pérdida del olfato → menos disfrute, cambios de ánimo, peor calidad de vida.' },
  { id: 't5-olf-5', sec: 'olfato', frente: 'Glomérulo olfatorio', dorso: 'Unidad del <b>bulbo olfatorio</b> donde convergen las fibras con el <b>mismo tipo de receptor</b>. Cada olor = patrón de glomérulos activos.', region: 'bulbo' },
  { id: 't5-olf-6', sec: 'olfato', frente: '¿Qué tiene de especial la vía olfatoria?', dorso: 'Llega a la corteza olfatoria primaria (<b>piriforme</b> y parte de la amígdala) <b>sin relevo talámico</b>; el tálamo interviene después, hacia la orbitofrontal.', region: 'piri' },
  { id: 't5-olf-7', sec: 'olfato', frente: 'Teoría cromatográfica y código combinatorio', dorso: 'El aroma se "descompone" en componentes que activan subconjuntos de receptores. La discriminación viene del <b>patrón conjunto</b>, no de un receptor por olor. 350–400 genes de receptores.' },
  { id: 't5-olf-8', sec: 'olfato', frente: 'Papel de la orbitofrontal en olfato y gusto', dorso: 'Integra los sentidos con la valoración afectiva: <b>valor hedónico</b>, selección de alimentos, decisiones.', region: 'ofc' },

  // 3.2 · Gusto
  { id: 't5-gus-1', sec: 'gusto', frente: '¿Qué modula la percepción del gusto?', dorso: 'Saciedad, diferencias genéticas, comida previa y estado emocional. Preferencia temprana por el dulce; rechazo de amargo y muy ácido.' },
  { id: 't5-gus-2', sec: 'gusto', frente: 'Aversión condicionada al sabor', dorso: 'Rechazo duradero a un alimento cuyo sabor se asoció a malestar o náusea.' },
  { id: 't5-gus-3', sec: 'gusto', frente: '¿Qué papilas tienen botones gustativos?', dorso: '<b>Fungiformes, foliadas y circunvaladas</b>. Las <b>filiformes</b> no: función mecánica.' },
  { id: 't5-gus-4', sec: 'gusto', frente: 'Nervios del gusto', dorso: '<b>Facial (VII)</b>: 2/3 anteriores. <b>Glosofaríngeo (IX)</b>: 1/3 posterior. <b>Vago (X)</b>: zonas más posteriores y faringe.' },
  { id: 't5-gus-5', sec: 'gusto', frente: 'Vía gustativa central', dorso: '<b>NTS</b> (bulbo) → tálamo (<b>ventral posteromedial</b>) → córtex gustativo primario (<b>ínsula</b> y opérculo) → <b>orbitofrontal</b>.', region: 'insula' },
  { id: 't5-gus-6', sec: 'gusto', frente: 'Cinco sabores básicos y su transducción', dorso: 'Dulce, salado, ácido, amargo, umami (glutamato). Salado y ácido: cambios <b>directos</b>; dulce, amargo y umami: <b>reconocimiento</b> de moléculas.' },
  { id: 't5-gus-7', sec: 'gusto', frente: 'Líneas etiquetadas vs. patrón de población', dorso: 'Líneas: vías específicas por cualidad. Población: cada fibra responde a varias y el patrón codifica. En el gusto <b>coexisten</b>.' },

  // 4.1 · Tacto
  { id: 't5-tac-1', sec: 'tacto', frente: 'Propiocepción vs. cinestesia', dorso: 'Propiocepción: <b>posición</b> y ángulos articulares. Cinestesia: <b>movimiento</b> (posición y velocidad que cambian).' },
  { id: 't5-tac-2', sec: 'tacto', frente: 'Husos musculares: estáticos y dinámicos', dorso: 'En paralelo a las fibras musculares. Estáticos: longitud mantenida (posición). Dinámicos: velocidad y magnitud del cambio (cinestesia).' },
  { id: 't5-tac-3', sec: 'tacto', frente: 'Corpúsculos de Meissner', dorso: 'Superficiales, <b>adaptación rápida</b>: contacto dinámico, deslizamiento, vibración de <b>baja</b> frecuencia. Abundan en yemas y labios.' },
  { id: 't5-tac-4', sec: 'tacto', frente: 'Discos de Merkel', dorso: 'Superficiales, <b>adaptación lenta</b>: formas y texturas <b>estáticas</b> (relieve, reconocer objetos al tacto).' },
  { id: 't5-tac-5', sec: 'tacto', frente: 'Corpúsculos de Pacini', dorso: 'Profundos, <b>adaptación rápida</b>: cambios bruscos de presión y vibración de <b>alta</b> frecuencia (vibración del móvil).' },
  { id: 't5-tac-6', sec: 'tacto', frente: 'Corpúsculos de Ruffini', dorso: 'Profundos, <b>adaptación lenta</b>: estiramiento sostenido de la piel; control del agarre y fuerzas continuas.' },
  { id: 't5-tac-7', sec: 'tacto', frente: 'Cómo se codifican duración, intensidad y localización del tacto', dorso: 'Duración: mezcla de receptores rápidos y lentos. Intensidad: frecuencia de impulsos y nº de receptores (umbrales distintos). Localización: <b>somatotopía</b>.' },
  { id: 't5-tac-8', sec: 'tacto', frente: 'Piel glabra', dorso: 'Piel sin vello (yemas, palmas, plantas, labios): inervación muy densa → discriminación táctil fina.' },

  // 4.2 · Vías
  { id: 't5-via-1', sec: 'vias', frente: 'Vía de los cordones dorsales–lemnisco medial', dorso: 'Tacto fino, vibración, propiocepción consciente. Sube por cordones dorsales, <b>sinapsis en el bulbo</b>, tálamo, corteza.' },
  { id: 't5-via-2', sec: 'vias', frente: 'Vía anterolateral o espinotalámica', dorso: 'Dolor, temperatura y tacto grueso. <b>Cruza en la médula</b> y sube por el cordón anterolateral hasta el tálamo.' },
  { id: 't5-via-3', sec: 'vias', frente: 'Localización y función de S1', dorso: 'Circunvolución <b>poscentral</b>, parietal, áreas <b>3, 1 y 2</b>. Tactopresión, vibración, posición y movimiento articular, con somatotopía.', region: 's1' },
  { id: 't5-via-4', sec: 'vias', frente: 'Homúnculo somatosensorial y motor (Penfield)', dorso: 'Por estimulación cortical directa. Sensorial (S1): tamaño según <b>sensibilidad</b>. Motor (M1, precentral): según <b>precisión del control motor</b>. Manos, labios y cara agrandados.', region: 'm1' },
  { id: 't5-via-5', sec: 'vias', frente: 'Funciones de S2', dorso: 'Integración bilateral, <b>estereognosia</b> (reconocer objetos al tacto) y enlace con memoria y emoción (límbico).', region: 's2' },
  { id: 't5-via-6', sec: 'vias', frente: 'Corteza parietal posterior en la somatosensación', dorso: 'Une tacto con visión y sistema vestibular: representación espacial, movimientos dirigidos a metas, esquema corporal.', region: 'ipl' },

  // 4.3 · Dolor
  { id: 't5-dol-1', sec: 'dolor', frente: 'Tres componentes del dolor', dorso: '<b>Sensorial-discriminativo</b> (dónde, cuánto, cómo), <b>afectivo-motivacional</b> (desagrado, sufrimiento), <b>cognitivo-evaluativo</b> (significado, expectativas).' },
  { id: 't5-dol-2', sec: 'dolor', frente: 'Fibras Aδ vs. C', dorso: 'Aδ: mielínicas, rápidas, dolor agudo, localizado, punzante. C: amielínicas, lentas, dolor difuso, sordo o urente, persistente.' },
  { id: 't5-dol-3', sec: 'dolor', frente: 'Modulación descendente del dolor', dorso: 'Desde la sustancia gris periacueductal, núcleos del tronco y la corteza: puede <b>potenciar o reducir</b> la transmisión en la médula.', region: 'tronco' },
  { id: 't5-dol-4', sec: 'dolor', frente: 'Dolor referido', dorso: 'Se siente lejos de la lesión (brazo en un problema cardíaco) porque fibras viscerales y somáticas <b>convergen</b> en las mismas neuronas medulares.' },
  { id: 't5-dol-5', sec: 'dolor', frente: 'Hiperalgesia vs. alodinia', dorso: 'Hiperalgesia: dolor <b>exagerado</b> ante algo doloroso. Alodinia: dolor ante algo que <b>no suele doler</b> (un roce). Por sensibilización tras inflamación o daño.' },
  { id: 't5-dol-6', sec: 'dolor', frente: 'Matriz del dolor', dorso: 'Red distribuida: S1, S2, ínsula, cingulada anterior, amígdala… En dolor crónico, cambios de plasticidad que lo mantienen.', region: 'acc' },

  // 4.4 · Háptica
  { id: 't5-hap-1', sec: 'haptica', frente: 'Definición de percepción háptica', dorso: 'Integración de información <b>táctil, propioceptiva y cinestésica</b> para representar objetos y el propio cuerpo (forma, tamaño, textura, peso, temperatura aparente).' },
  { id: 't5-hap-2', sec: 'haptica', frente: 'Procedimientos exploratorios', dorso: 'Deslizar → textura; contornear → forma; levantar y balancear → peso. Percepción activa (<b>Gibson</b>).' },
  { id: 't5-hap-3', sec: 'haptica', frente: 'Tres rasgos de la percepción háptica', dorso: 'Precisión comparable a la vista en muchas tareas; principios de categorización similares a los visuales; <b>asimetría manual</b> (ventaja de la dominante).' },
  { id: 't5-hap-4', sec: 'haptica', frente: '¿Qué muestran las ilusiones hápticas?', dorso: 'Que el tacto se equivoca sistemáticamente cuando expectativas o visión chocan con lo táctil: procesamiento descendente e integración multimodal.' },
  { id: 't5-hap-5', sec: 'haptica', frente: 'Duplicidad funcional en lo háptico', dorso: 'Circuitos para <b>reconocer</b> (¿qué es?) y para <b>guiar la acción</b> (¿cómo interactúo?), como en visión.' },

  // 5 · Multimodal
  { id: 't5-mul-1', sec: 'multimodal', frente: 'Jerarquía de la sensación a la cognición', dorso: 'Primarias → unimodales de orden superior → <b>heteromodales/transmodales</b> → paralímbicas y límbicas (memoria y emoción).' },
  { id: 't5-mul-2', sec: 'multimodal', frente: 'Nodos transmodales', dorso: 'Puntos de convergencia: corteza medio-temporal, área de Wernicke, complejo hipocampal-entorrinal y corteza parietal posterior.' },
  { id: 't5-mul-3', sec: 'multimodal', frente: 'Las cinco redes neurocognitivas a gran escala', dorso: 'Consciencia espacial (parietal posterior + FEF); lenguaje (Broca y Wernicke); memoria/emoción (hipocampo, entorrinal, amígdala); caras y objetos (temporal ventral); MT–ejecutiva (prefrontal lateral + parietal posterior).' },
  { id: 't5-mul-4', sec: 'multimodal', frente: '¿Por qué estímulos idénticos dan respuestas distintas?', dorso: 'Porque las áreas asociativas integran contexto, aprendizaje, necesidades y anticipación; y las conexiones recíprocas dejan que lo de arriba module lo de abajo.' },
  { id: 't5-mul-5', sec: 'multimodal', frente: 'Papel del SARA', dorso: 'Sistema activador reticular ascendente: vías colinérgicas y monoaminérgicas (acetilcolina, dopamina, noradrenalina) que regulan vigilancia y capacidad de respuesta cortical.' },

  // 6 · Predictiva
  { id: 't5-pre-1', sec: 'predictiva', frente: 'Codificación predictiva', dorso: 'El cerebro genera <b>predicciones</b> y las compara con la entrada; la discrepancia (<b>error de predicción</b>) actualiza los modelos internos.' },
  { id: 't5-pre-2', sec: 'predictiva', frente: 'Ejemplo de la taza', dorso: 'Se predice tamaño, posición y peso → se preajusta mano, fuerza y trayectoria → al tocar se compara → el error corrige el movimiento y actualiza el modelo.' },
  { id: 't5-pre-3', sec: 'predictiva', frente: 'Hipocampo y expectativas', dorso: 'Integra modalidades y es muy plástico: puede anticipar qué estímulos son probables en un contexto y ajustarlo cuando cambia.', region: 'hipp' },
  { id: 't5-pre-4', sec: 'predictiva', frente: 'Capas corticales en la codificación predictiva', dorso: 'Predicciones (top-down) por capas <b>profundas</b>; errores (bottom-up) por capas <b>superficiales</b>.' },
  { id: 't5-pre-5', sec: 'predictiva', frente: 'Preconfiguración de la corteza visual', dorso: 'Esperar una figura induce patrones parecidos (no idénticos) a verla; con fMRI de alta resolución, en capas externas y antes del estímulo.' },
];
