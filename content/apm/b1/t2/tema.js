import { modelos, selectiva, auditiva, filtros, broadbent, treisman, tardia, flexible, criticas, neisser } from './parte-1.js';
import { kahneman, datos, especificos, automaticos } from './parte-2.js';
import { vigilancia, expectativa, tds, activacion, habituacion } from './parte-3.js';
import tarjetas from './tarjetas.js';
import test from './test.js';

export default {
  id: 't2',
  num: 2,
  titulo: 'Atención selectiva, dividida y sostenida: tipos de atención, modelos y características',
  corto: 'Selectiva, dividida y sostenida',
  resumen: 'Las tres variedades de la atención y sus modelos: filtros temprano, atenuado, tardío y flexible; recursos de Kahneman, datos frente a recursos, recursos específicos y automaticidad; y las teorías de la vigilancia (expectativa, detección de señales, activación y habituación).',
  redes: ['base', 'orient', 'consc', 'control', 'alerta'],
  partes: {
    I: { titulo: 'Modelos y atención selectiva', red: 'orient', desc: 'Tres familias de modelos, escucha dicótica y los modelos de filtro: Broadbent, Treisman, Deutsch y Deutsch, Norman, Johnston y Heinz y Neisser.' },
    II: { titulo: 'La atención dividida', red: 'control', desc: 'Del dónde al cuánto: los recursos de Kahneman, procesos limitados por datos o por recursos, recursos específicos y procesos automáticos frente a controlados.' },
    III: { titulo: 'La atención sostenida', red: 'alerta', desc: 'Vigilancia y su decremento, ritmos circadianos y cuatro teorías: expectativa, detección de señales, activación y habituación.' },
  },
  // Nodos del mapa conceptual del tema (pages.js → mapaTema)
  mapa: {
    centro: ['Selectiva · dividida · sostenida', 'MODELOS · TEMA 2'],
    nodos: [
      { label: 'Familias', red: 'base', sec: 'modelos' },
      { label: 'Dicótica', red: 'orient', sec: 'auditiva' },
      { label: 'Broadbent', red: 'orient', sec: 'broadbent' },
      { label: 'Treisman', red: 'orient', sec: 'treisman' },
      { label: 'Tardía', red: 'consc', sec: 'tardia' },
      { label: 'Flexible', red: 'control', sec: 'flexible' },
      { label: 'Kahneman', red: 'control', sec: 'kahneman' },
      { label: 'Automático', red: 'control', sec: 'automaticos' },
      { label: 'Vigilancia', red: 'alerta', sec: 'vigilancia' },
      { label: 'Señales', red: 'alerta', sec: 'tds' },
      { label: 'Habituación', red: 'alerta', sec: 'habituacion' },
    ],
  },
  secciones: [modelos, selectiva, auditiva, filtros, broadbent, treisman, tardia, flexible, criticas, neisser, kahneman, datos, especificos, automaticos, vigilancia, expectativa, tds, activacion, habituacion],
  tarjetas,
  test,
  referencias: [
    { t: 'Bajo Molina, M. T., Fuentes, L. J., Lupiáñez, J. y Rueda, M. R. (Coords.) (s. f.). Mente y cerebro: De la Psicología experimental a la Neurociencia cognitiva. Alianza.', main: true, nota: 'Fuente de las figuras de los modelos de Broadbent y Treisman.' },
    { t: 'Ballesteros Jiménez, S. (2002). Psicología general I: Atención y percepción (Vol. II). UNED.' },
    { t: 'Castillo-Moreno, A. y Paternina-Marin, A. (2006). Redes atencionales y sistema visual selectivo. Universitas Psychologica, 5(2), 305-326.', nota: 'Fuente de los esquemas de Deutsch y Deutsch (según Norman) y de Kahneman.' },
    { t: 'Castillo Villar, M. D. (2011). La atención. Ediciones Pirámide.', nota: 'Temas 3, 4 y 5.' },
    { t: 'Colmenero, J. M., Catena, A. y Fuentes, L. J. (2001). Atención visual: una revisión sobre las redes atencionales del cerebro. Anales de Psicología, 17(1), 45-67.' },
  ],
};
