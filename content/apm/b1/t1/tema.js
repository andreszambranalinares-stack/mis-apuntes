import { problematica, historia, unificador, seleccion, motor } from './parte-1.js';
import { limitaciones, procesamiento, dimensiones, tipos } from './parte-2.js';
import tarjetas from './tarjetas.js';
import test from './test.js';

export default {
  id: 't1',
  num: 1,
  titulo: 'Introducción al estudio de la atención como proceso cognitivo',
  corto: 'Introducción a la atención',
  resumen: 'Qué es la atención y por qué cuesta definirla: la problemática atencional, su historia y sus seis grandes concepciones, las limitaciones, la teoría del procesamiento de la información, sus dimensiones y sus tipos.',
  redes: ['base', 'consc', 'orient', 'control', 'alerta'],
  partes: {
    I: { titulo: 'La problemática atencional y su historia', red: 'consc', desc: 'Un constructo difícil de definir y las formas en que se ha entendido: unificadora, claridad, selección, predisposición, acto motor y apercepción.' },
    II: { titulo: 'Concepto, dimensiones y tipos', red: 'alerta', desc: 'Por qué no atendemos a todo, el cerebro como ordenador, atención selectiva, dividida y sostenida, y ocho criterios para clasificarla.' },
  },
  // Nodos del mapa conceptual del tema (pages.js → mapaTema)
  mapa: {
    centro: ['La atención', 'PROCESO COGNITIVO · TEMA 1'],
    nodos: [
      { label: 'Problemática', red: 'base', sec: 'problematica' },
      { label: 'Historia', red: 'consc', sec: 'historia' },
      { label: 'Claridad', red: 'consc', sec: 'unificador' },
      { label: 'Selección', red: 'orient', sec: 'seleccion' },
      { label: 'Acto motor', red: 'control', sec: 'motor' },
      { label: 'Limitaciones', red: 'control', sec: 'limitaciones' },
      { label: 'Procesamiento', red: 'orient', sec: 'procesamiento' },
      { label: 'Dimensiones', red: 'alerta', sec: 'dimensiones' },
      { label: 'Tipos', red: 'alerta', sec: 'tipos' },
    ],
  },
  secciones: [problematica, historia, unificador, seleccion, motor, limitaciones, procesamiento, dimensiones, tipos],
  tarjetas,
  test,
  referencias: [
    { t: 'Bajo Molina, T., Fuentes Melero, L. J., Lupiáñez Castillo, J. y Rueda Cuerva, C. (Coords.) (2016). Mente y cerebro. De la Psicología experimental a la Neurociencia cognitiva. Alianza Editorial.', main: true, nota: 'Citada en todo el tema (problemática atencional, top-down y bottom-up, consenso actual).' },
    { t: 'Castillo Villar (2011).', nota: 'Dimensiones de la atención, procesamiento de la información y tipos de atención (pp. 51-53).' },
    { t: 'García-Sevilla y Fuentes (2008).', nota: 'Fases del estudio de la atención y propiedades de la atención como mecanismo central.' },
    { t: 'Santiago et al. (2006). Procesos psicológicos básicos (2.ª ed.). McGraw-Hill.', nota: 'Concepto de constructo y problemática atencional.' },
    { t: 'Fernández-Abascal et al. (2009).' },
    { t: 'Hardy (2013).' },
    { t: 'Robinson (2008).', nota: 'Fuente de la cita de Roosevelt.' },
  ],
};
