// Registro de interactivos: id usado en el contenido → [módulo, export].
// Para añadir uno nuevo: crea la función mount(el, props) en un módulo de esta
// carpeta y regístrala aquí. Ver CLAUDE.md → "Interactivos".
const REG = {
  brain: ['./brain.js', 'default'],
  escalas: ['./escalas.js', 'default'],

  redesTres: ['./diagramas.js', 'redesTres'],
  tdsMatrix: ['./diagramas.js', 'tdsMatrix'],
  dosEjes: ['./diagramas.js', 'dosEjes'],
  vertientes: ['./diagramas.js', 'vertientes'],
  rasgos: ['./diagramas.js', 'rasgos'],
  corbetta: ['./diagramas.js', 'corbetta'],
  redesSwitch: ['./diagramas.js', 'redesSwitch'],
  proactivo: ['./diagramas.js', 'proactivo'],

  tonicaFasica: ['./charts.js', 'tonicaFasica'],
  sdt: ['./charts.js', 'sdt'],
  uInvertida: ['./charts.js', 'uInvertida'],
  soaCurve: ['./charts.js', 'soaCurve'],

  mackworth: ['./juegos.js', 'mackworth'],
  posner: ['./juegos.js', 'posner'],
  busqueda: ['./juegos.js', 'busqueda'],
  conjuncion: ['./juegos.js', 'conjuncion'],
  stroop: ['./juegos.js', 'stroop'],
  gonogo: ['./juegos.js', 'gonogo'],

  negligencia: ['./negligencia.js', 'default'],

  normanShallice: ['./modelos.js', 'normanShallice'],
  inhibicionLateral: ['./modelos.js', 'inhibicionLateral'],
  teatro: ['./modelos.js', 'teatro'],
  reentrante: ['./modelos.js', 'reentrante'],
  gnw: ['./modelos.js', 'gnw'],
  cnc: ['./modelos.js', 'cnc'],

  rangos: ['./ciclo.js', 'rangos'],
  relojEdad: ['./ciclo.js', 'relojEdad'],
  sentidos: ['./ciclo.js', 'sentidos'],
  mielina: ['./ciclo.js', 'mielina'],
  menopausia: ['./ciclo.js', 'menopausia'],
  barras: ['./ciclo.js', 'barras'],
  clasifica: ['./ciclo.js', 'clasifica'],
  habitos: ['./ciclo.js', 'habitos'],
  balanzaTH: ['./ciclo.js', 'balanzaTH'],
  ucv: ['./ciclo.js', 'ucv'],
  agudoCronico: ['./ciclo.js', 'agudoCronico'],

  cuboDimensiones: ['./atencion.js', 'cuboDimensiones'],
  saliencia: ['./atencion.js', 'saliencia'],
  lente: ['./atencion.js', 'lente'],
  concepciones: ['./atencion.js', 'concepciones'],
  claridad: ['./atencion.js', 'claridad'],
  coctel: ['./atencion.js', 'coctel'],
  entradaPrioritaria: ['./atencion.js', 'entradaPrioritaria'],
  blickfeld: ['./atencion.js', 'blickfeld'],
  limites: ['./atencion.js', 'limites'],
  dicotomias: ['./atencion.js', 'dicotomias'],
  filtro: ['./atencion.js', 'filtro'],
  dividida: ['./atencion.js', 'dividida'],
  tiposAtencion: ['./atencion.js', 'tiposAtencion'],

  familias: ['./variedades.js', 'familias'],
  ior: ['./variedades.js', 'ior'],
  sombreado: ['./variedades.js', 'sombreado'],
  splitSpan: ['./variedades.js', 'splitSpan'],
  laboratorioFiltros: ['./variedades.js', 'laboratorioFiltros'],
  diccionario: ['./variedades.js', 'diccionario'],
  pertinencia: ['./variedades.js', 'pertinencia'],
  multimodo: ['./variedades.js', 'multimodo'],
  neisser: ['./variedades.js', 'neisser'],
  kahneman: ['./variedades.js', 'kahneman'],
  normanBobrow: ['./variedades.js', 'normanBobrow'],
  recursosMultiples: ['./variedades.js', 'recursosMultiples'],
  circadiano: ['./variedades.js', 'circadiano'],
  expectativa: ['./variedades.js', 'expectativa'],
  deteccion: ['./variedades.js', 'deteccion'],
  activacion: ['./variedades.js', 'activacion'],
  habituacion: ['./variedades.js', 'habituacion'],
};

export const VIZ_IDS = Object.keys(REG);

export async function loadViz(id) {
  const r = REG[id];
  if (!r) throw new Error('Interactivo no registrado: ' + id);
  const mod = await import(r[0]);
  const fn = mod[r[1]];
  if (typeof fn !== 'function') throw new Error('Export no encontrado: ' + r.join('#'));
  return fn;
}
