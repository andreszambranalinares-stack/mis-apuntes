import { receptores, oido, espacio, olfato, gusto } from './parte-1.js';
import { tacto, vias, dolor, haptica, multimodal, predictiva } from './parte-2.js';
import tarjetas from './tarjetas.js';
import test from './test.js';

export default {
  id: 't5',
  num: 5,
  titulo: 'Percepción auditiva, olfativa, gustativa, táctil/háptica e integración multisensorial',
  corto: 'Audición, olfato, gusto, tacto e integración',
  resumen: 'Receptores y transducción; el sistema auditivo y la localización del sonido; olfato y gusto; tacto, vías somatosensoriales, dolor y percepción háptica; integración multimodal y codificación predictiva.',
  redes: ['sensa', 'audic', 'quimio', 'somato', 'teoria'],
  partes: {
    I: { titulo: 'Sentidos y receptores', red: 'sensa', desc: 'Campo receptor, transducción, sentidos somáticos y cuatro criterios para clasificar receptores.' },
    II: { titulo: 'Percepción auditiva', red: 'audic', desc: 'Del oído externo a la corteza auditiva, teoría del lugar y tonotopía; localización, distancia, precedencia y cono de confusión.' },
    III: { titulo: 'Olfato y gusto', red: 'quimio', desc: 'Sentidos químicos, neurogénesis periférica, glomérulos y código combinatorio; papilas, nervios, sabores básicos y modelos de codificación.' },
    IV: { titulo: 'Percepción táctil y háptica', red: 'somato', desc: 'Propiocepción y husos musculares, mecanorreceptores cutáneos, vías lemniscal y espinotalámica, S1/S2 y homúnculos, dolor y percepción háptica.' },
    V: { titulo: 'Integración y expectativas', red: 'teoria', desc: 'Jerarquía de la sensación a la cognición, nodos transmodales y redes a gran escala; codificación predictiva.' },
  },
  mapa: {
    centro: ['Los otros sentidos', 'PERCEPCIÓN · TEMA 5'],
    nodos: [
      { label: 'Receptores', red: 'sensa', sec: 'receptores' },
      { label: 'Oído', red: 'audic', sec: 'oido' },
      { label: 'Localizar', red: 'audic', sec: 'espacio' },
      { label: 'Olfato', red: 'quimio', sec: 'olfato' },
      { label: 'Gusto', red: 'quimio', sec: 'gusto' },
      { label: 'Tacto', red: 'somato', sec: 'tacto' },
      { label: 'Homúnculo', red: 'somato', sec: 'vias' },
      { label: 'Dolor', red: 'somato', sec: 'dolor' },
      { label: 'Háptica', red: 'somato', sec: 'haptica' },
      { label: 'Multimodal', red: 'teoria', sec: 'multimodal' },
      { label: 'Predicción', red: 'teoria', sec: 'predictiva' },
    ],
  },
  secciones: [receptores, oido, espacio, olfato, gusto, tacto, vias, dolor, haptica, multimodal, predictiva],
  tarjetas,
  test,
  referencias: [
    { t: 'Ballesteros Jiménez, S. (2002). Psicología general I: Atención y percepción (Vol. II). UNED.', main: true, nota: 'Capítulos 23 y 24.' },
    { t: 'De Lange, F. P., Heilbron, M. y Kok, P. (2018). How do expectations shape perception? Trends in Cognitive Sciences, 22(9), 764–779.' },
    { t: 'Groome, D. (2014). An introduction to cognitive psychology: Processes and disorders. Psychology Press.', nota: 'Capítulo 2.' },
    { t: 'Mesulam, M. (1998). From sensation to cognition. Brain, 121(6), 1013–1052.' },
    { t: 'Peñalver, J. M. G., González-García, C. y Ruz, M. (2023). La experiencia cambia la percepción: codificación predictiva. Ciencia Cognitiva, 17:1, 8-10.' },
    { t: 'Pérez Ruiz, A. O., Jiménez Gutiérrez, M. B. y Vega Cisneros, L. (2018). Regiones del encéfalo vinculadas a la interpretación del dolor. Revista Habanera de Ciencias Médicas, 17(3), 386-395.' },
  ],
};
