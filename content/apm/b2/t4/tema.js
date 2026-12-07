import { procesos, sensacion, psicofisica } from './parte-1.js';
import { teorias, plantillas, gestalt, rasgos, marr, pdp, ilusiones, constructivista, accion } from './parte-2.js';
import { sistemas, vision, color, movimiento, social, vias } from './parte-3.js';
import tarjetas from './tarjetas.js';
import test from './test.js';

export default {
  id: 't4',
  num: 4,
  titulo: 'Bases perceptivas y percepción visual',
  corto: 'Bases perceptivas y percepción visual',
  resumen: 'Sensación, percepción y psicofísica; las teorías de la percepción visual (plantillas, Gestalt, rasgos, Marr y Biederman, PDP, ilusiones, constructivismo y Gibson); y el sistema visual: del ojo a V1, color, movimiento, caras y las vías dorsal y ventral.',
  redes: ['sensa', 'teoria', 'vision'],
  partes: {
    I: { titulo: 'Sensación, percepción y cognición', red: 'sensa', desc: 'Procesos cognitivos y fases, percepción frente a sensación (constructiva, problema inverso, feedforward y feedback) y psicofísica: función psicométrica, umbrales, Weber y detección de señales.' },
    II: { titulo: 'Percepción visual: teorías', red: 'teoria', desc: 'Plantillas y esquemas, Gestalt (figura-fondo y leyes de agrupamiento), extracción de rasgos, Marr y Biederman, PDP, ilusiones, constructivismo y percepción para la acción de Gibson.' },
    III: { titulo: 'Sistemas sensoriales y sistema visual', red: 'vision', desc: 'Principios comunes de los sistemas sensoriales; del ojo a V1; color; movimiento (MT/V5); caras, cuerpos y miradas; y las vías dorsal y ventral.' },
  },
  // Nodos del mapa conceptual del tema (pages.js → mapaTema)
  mapa: {
    centro: ['Bases perceptivas', 'PERCEPCIÓN VISUAL · TEMA 4'],
    nodos: [
      { label: 'Sensación', red: 'sensa', sec: 'sensacion' },
      { label: 'Psicofísica', red: 'sensa', sec: 'psicofisica' },
      { label: 'Plantillas', red: 'teoria', sec: 'plantillas' },
      { label: 'Gestalt', red: 'teoria', sec: 'gestalt' },
      { label: 'Rasgos', red: 'teoria', sec: 'rasgos' },
      { label: 'Marr', red: 'teoria', sec: 'marr' },
      { label: 'Ilusiones', red: 'teoria', sec: 'ilusiones' },
      { label: 'Gibson', red: 'teoria', sec: 'accion' },
      { label: 'Del ojo a V1', red: 'vision', sec: 'vision' },
      { label: 'Color', red: 'vision', sec: 'color' },
      { label: 'Caras', red: 'vision', sec: 'social' },
      { label: 'Dos vías', red: 'vision', sec: 'vias' },
    ],
  },
  secciones: [procesos, sensacion, psicofisica, teorias, plantillas, gestalt, rasgos, marr, pdp, ilusiones, constructivista, accion, sistemas, vision, color, movimiento, social, vias],
  tarjetas,
  test,
  referencias: [
    { t: 'Fernández-Abascal, E. G., Martín Díaz, D. y Domínguez Sánchez, J. (2009). Procesos psicológicos. Pirámide.', main: true, nota: 'Capítulo 3.' },
    { t: 'Groome, D. (2014). An introduction to cognitive psychology: Processes and disorders. Psychology Press.', nota: 'Capítulos 1 y 2. Fuente del esquema de fases del procesamiento y de la figura "lo que vemos frente a lo que creemos ver".' },
    { t: 'Vásquez Echevarría, A. (2015). Manual de introducción a la psicología cognitiva. Universidad de la República.', nota: 'Capítulo 2.' },
  ],
};
