import { ciclo, temporales, niveles, dominios, generacion, tap, consolidacion, reconsolidacion } from './parte-1.js';
import { olvidoMcp, olvidoMlp, accesibilidad, acceso, especificidad, fuente } from './parte-2.js';
import tarjetas from './tarjetas.js';
import test from './test.js';

export default {
  id: 't7',
  num: 7,
  titulo: 'Procesos de memoria: codificación, consolidación, recuperación y olvido',
  corto: 'Procesos de memoria',
  resumen: 'Cómo se codifica (tiempo y espaciado, niveles de procesamiento, elaboración, distintividad, esfuerzo, generación y TAP), cómo se consolida (sináptica y sistémica, reconsolidación, emoción, sueño y entorno), por qué olvidamos (MCP y MLP, interferencia, accesibilidad y olvido intrínseco) y cómo recuperamos (recuerdo y reconocimiento, especificidad de la codificación y monitorización de la fuente).',
  redes: ['codif', 'consol', 'olvido', 'recup'],
  partes: {
    I: { titulo: 'Codificación', red: 'codif', desc: 'El ciclo de la memoria, variables temporales, niveles y dominios de procesamiento, efecto de generación y TAP.' },
    II: { titulo: 'Consolidación', red: 'consol', desc: 'Consolidación sináptica y sistémica, modelos estándar y de huellas múltiples, reconsolidación, emoción, sueño y entorno.' },
    III: { titulo: 'Olvido', red: 'olvido', desc: 'Olvido en la MCP (Brown–Peterson, interferencia proactiva), en la MLP (desuso, consolidación, interferencia) y su neurobiología.' },
    IV: { titulo: 'Recuperación', red: 'recup', desc: 'Recuerdo y reconocimiento, modelos de acceso, especificidad de la codificación, práctica de recuperación y monitorización de la fuente.' },
  },
  mapa: {
    centro: ['Procesos de memoria', 'MEMORIA · TEMA 7'],
    nodos: [
      { label: 'Espaciado', red: 'codif', sec: 'temporales' },
      { label: 'Niveles', red: 'codif', sec: 'niveles' },
      { label: 'Dominios', red: 'codif', sec: 'dominios' },
      { label: 'Generación', red: 'codif', sec: 'generacion' },
      { label: 'TAP', red: 'codif', sec: 'tap' },
      { label: 'Consolidación', red: 'consol', sec: 'consolidacion' },
      { label: 'Reconsolidación', red: 'consol', sec: 'reconsolidacion' },
      { label: 'Olvido MCP', red: 'olvido', sec: 'olvidoMcp' },
      { label: 'Olvido MLP', red: 'olvido', sec: 'olvidoMlp' },
      { label: 'Recuperación', red: 'recup', sec: 'acceso' },
      { label: 'Especificidad', red: 'recup', sec: 'especificidad' },
      { label: 'Fuente', red: 'recup', sec: 'fuente' },
    ],
  },
  secciones: [ciclo, temporales, niveles, dominios, generacion, tap, consolidacion, reconsolidacion, olvidoMcp, olvidoMlp, accesibilidad, acceso, especificidad, fuente],
  tarjetas,
  test,
  referencias: [
    { t: 'Baddeley, A., Eysenck, M. W. y Anderson, M. C. (2020). Memoria (2.ª ed.). Alianza Editorial.', main: true },
    { t: 'Baddeley, A. (2000). The episodic buffer: a new component of working memory? Trends in Cognitive Sciences, 4(11), 417-423.' },
    { t: 'Bajo Molina, M. T., Fuentes Melero, L. J., Lupiáñez Castillo, J. y Rueda Cuerva, C. (2016). Mente y cerebro: de la psicología experimental a la neurociencia cognitiva. Alianza Editorial.' },
    { t: 'Davis, R. L. y Zhong, Y. (2017). The biology of forgetting: a perspective. Neuron, 95(3), 490-503.' },
    { t: 'Fernández-Abascal, E. G., Martín Díaz, M. D. y Domínguez Sánchez, J. (2009). Procesos psicológicos. Pirámide.' },
    { t: 'Groome, D. (2014). An introduction to cognitive psychology: Processes and disorders. Psychology Press.' },
    { t: 'Vásquez Echeverría, A. (2015). Manual de introducción a la psicología cognitiva. Comisión Sectorial de Enseñanza.' },
  ],
};
