import { estudio, sensorial, mcp, mt, contemporaneos, labBreve } from './parte-1.js';
import { declarativa, nodeclarativa, labMlp } from './parte-2.js';
import tarjetas from './tarjetas.js';
import test from './test.js';

export default {
  id: 't6',
  num: 6,
  titulo: 'Introducción al estudio de la memoria y sus modelos básicos',
  corto: 'Memoria: estudio y modelos básicos',
  resumen: 'Historia y modelos (Ebbinghaus, Bartlett, Atkinson y Shiffrin, Craik y Lockhart, Baddeley y Hitch); memoria sensorial (Sperling); MCP, memoria de trabajo y modelos actuales (Cowan, Oberauer, TBRS, recursos continuos, Engle); MLP declarativa y no declarativa; y cómo se investiga cada una.',
  redes: ['base', 'breve', 'mlp'],
  partes: {
    I: { titulo: 'El estudio de la memoria', red: 'base', desc: 'Sistemas de memoria, hitos históricos, el modelo multialmacén y el mapa de la memoria retrospectiva.' },
    II: { titulo: 'Memoria sensorial y memorias breves', red: 'breve', desc: 'Icónica y ecoica (Sperling); MCP clásica; memoria de trabajo multicomponente; modelos contemporáneos; y métodos de laboratorio.' },
    III: { titulo: 'Memoria a largo plazo', red: 'mlp', desc: 'Declarativa (episódica, semántica, autobiográfica), no declarativa (SRP, procedimental, condicionamiento, no asociativo) y métodos directos e indirectos.' },
  },
  mapa: {
    centro: ['Sistemas de memoria', 'MEMORIA · TEMA 6'],
    nodos: [
      { label: 'Historia', red: 'base', sec: 'estudio' },
      { label: 'Sensorial', red: 'breve', sec: 'sensorial' },
      { label: 'MCP', red: 'breve', sec: 'mcp' },
      { label: 'Baddeley', red: 'breve', sec: 'mt' },
      { label: 'Modelos actuales', red: 'breve', sec: 'contemporaneos' },
      { label: 'Lab. MCP/MT', red: 'breve', sec: 'labBreve' },
      { label: 'Declarativa', red: 'mlp', sec: 'declarativa' },
      { label: 'No declarativa', red: 'mlp', sec: 'nodeclarativa' },
      { label: 'Lab. MLP', red: 'mlp', sec: 'labMlp' },
    ],
  },
  secciones: [estudio, sensorial, mcp, mt, contemporaneos, labBreve, declarativa, nodeclarativa, labMlp],
  tarjetas,
  test,
  referencias: [
    { t: 'Baddeley, A., Eysenck, M. W. y Anderson, M. C. (2020). Memoria (2.ª ed.). Alianza Editorial.', main: true },
    { t: 'Baddeley, A. (2000). The episodic buffer: a new component of working memory? Trends in Cognitive Sciences, 4(11), 417-423.' },
    { t: 'Bajo Molina, M. T., Fuentes Melero, L. J., Lupiáñez Castillo, J. y Rueda Cuerva, C. (2016). Mente y cerebro: de la psicología experimental a la neurociencia cognitiva. Alianza Editorial.', nota: 'Capítulo 7.' },
    { t: 'Fernández-Abascal, E. G., Martín Díaz, M. D. y Domínguez Sánchez, J. (2009). Procesos psicológicos. Pirámide.' },
    { t: 'Groome, D. (2014). An introduction to cognitive psychology: Processes and disorders. Psychology Press.', nota: 'Capítulo 2.' },
    { t: 'Vásquez Echeverría, A. (2015). Manual de introducción a la psicología cognitiva. Comisión Sectorial de Enseñanza.', nota: 'Capítulo 4. Fuente de la figura de la memoria retrospectiva.' },
  ],
};
