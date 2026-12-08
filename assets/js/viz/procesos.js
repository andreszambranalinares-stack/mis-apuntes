// Interactivos del Tema 7 de APM: codificación, consolidación, olvido y recuperación.
// Solo tokens CSS; todo con <button>/<input> o puntero + teclado. Cada uno devuelve su cleanup.
import { shuffle, clamp } from '../util.js';

const seg = (opts, cur, attr = 'data-k') => `<div class="seg" role="group">${opts.map(([k, l]) => `<button type="button" ${attr}="${k}" aria-pressed="${String(k) === String(cur)}">${l}</button>`).join('')}</div>`;
const press = (el, attr, k) => el.querySelectorAll(`[${attr}]`).forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute(attr) === String(k))));
const nota = t => `<p style="font-size:.8rem;color:var(--muted);margin:10px 0 0">${t}</p>`;
const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const big = t => `<div style="margin:10px 0;padding:18px;border-radius:12px;background:var(--paper-2);font:800 1.5rem/1.3 var(--f-display);text-align:center">${t}</div>`;
const meter = (v, lab) => `<div style="display:grid;gap:4px"><div style="font-size:.82rem;font-weight:700;color:var(--ink-2)">${lab}</div><div style="height:16px;border-radius:99px;background:var(--paper-3);overflow:hidden"><div style="height:100%;width:${Math.round(clamp(v, 0, 1) * 100)}%;background:var(--accent);transition:width .3s"></div></div></div>`;

function visLoop(el, fn) {
  let raf = null, vis = false; const t0 = performance.now();
  const f = now => { fn((now - t0) / 1000); raf = vis ? requestAnimationFrame(f) : null; };
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(f); });
  io.observe(el);
  return { stop() { io.disconnect(); cancelAnimationFrame(raf); raf = null; vis = false; } };
}
function timers() {
  const ids = new Set();
  return {
    after(ms, fn) { const id = setTimeout(() => { ids.delete(id); fn(); }, ms); ids.add(id); return id; },
    every(ms, fn) { const id = setInterval(fn, ms); ids.add(id); return id; },
    clear() { ids.forEach(id => { clearTimeout(id); clearInterval(id); }); ids.clear(); },
  };
}
// Botón "siguiente" tras un paso
const nextBtn = (host, label, fn) => { const d = document.createElement('div'); d.className = 'ctrls'; d.style.marginTop = '10px'; d.innerHTML = `<button type="button" class="btn accent">${label}</button>`; host.append(d); const b = d.querySelector('button'); b.addEventListener('click', fn); b.focus(); };

// ============================================================ 1 · EL CICLO DE LA MEMORIA
const FASES = [
  ['Codificación', 'Las señales del entorno se transforman en una <b>representación mental</b>.', 'Si apenas prestas atención o el análisis es superficial, la huella nace frágil.'],
  ['Consolidación y almacenamiento', 'La huella se <b>estabiliza</b> biológicamente (engrama) y queda guardada, expuesta al <b>olvido</b>.', 'Lesión, sustancias, estrés agudo o falta de sueño pueden impedir que se almacene; y la interferencia y el olvido intrínseco erosionan lo que no se usa.'],
  ['Recuperación', 'Se <b>reconstruye</b> el recuerdo en el presente según las claves del contexto.', 'Sin las claves adecuadas, el recuerdo está disponible pero inaccesible.'],
];
export function cicloMemoria(el) {
  let i = 0, fallo = false;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><button type="button" class="btn sm" id="p">← Anterior</button><button type="button" class="btn sm accent" id="n">Siguiente →</button><button type="button" class="btn sm" id="f" aria-pressed="false">⚠ ¿Y si falla aquí?</button></div>
    <svg viewBox="0 0 600 310" class="chart big grande" role="img" aria-label="Ciclo de tres fases con el olvido en el centro"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const R = 120, CX = 300, CY = 160, ANG = [-90, 30, 150].map(a => a * Math.PI / 180);
  const P = ANG.map(a => [CX + R * Math.cos(a), CY + R * Math.sin(a)]);
  const CORTO = ['Codificación', 'Consolidación', 'Recuperación'];
  const draw = t => {
    let s = `<circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="var(--line-2)" stroke-width="3" stroke-dasharray="6 6"/>
      <circle cx="${CX}" cy="${CY}" r="42" fill="var(--paper-3)"/><text x="${CX}" y="${CY + 5}" text-anchor="middle" style="font-size:calc(14px * var(--svgk, 1));font-weight:800;fill:var(--muted)">olvido</text>`;
    const a = ANG[i] + (RM() ? 0 : (t % 1.5) / 1.5) * Math.PI * 2 / 3;
    if (fallo) s += `<line x1="${P[i][0]}" y1="${P[i][1]}" x2="${CX}" y2="${CY}" stroke="var(--bad)" stroke-width="3" stroke-dasharray="5 4"/>`;
    else s += `<circle cx="${CX + R * Math.cos(a)}" cy="${CY + R * Math.sin(a)}" r="9" fill="var(--accent)"/>`;
    P.forEach(([x, y], k) => { s += `<rect x="${x - 95}" y="${y - 22}" width="190" height="44" rx="22" fill="${k === i ? 'var(--accent)' : 'var(--card)'}" stroke="var(--accent)" stroke-width="2"/><text x="${x}" y="${y + 6}" text-anchor="middle" style="font-size:calc(14px * var(--svgk, 1));font-weight:800;fill:${k === i ? '#fff' : 'var(--ink)'}">${CORTO[k]}</text>`; });
    el.querySelector('#g').innerHTML = s;
  };
  const text = () => { el.querySelector('#t').innerHTML = `<b>${FASES[i][0]}.</b> ${fallo ? FASES[i][2] : FASES[i][1]}`; };
  const go = d => { i = (i + d + 3) % 3; fallo = false; el.querySelector('#f').setAttribute('aria-pressed', 'false'); text(); };
  el.querySelector('#p').addEventListener('click', () => go(-1));
  el.querySelector('#n').addEventListener('click', () => go(1));
  el.querySelector('#f').addEventListener('click', e => { fallo = !fallo; e.currentTarget.setAttribute('aria-pressed', fallo); text(); });
  const lp = visLoop(el, draw); text(); draw(0);
  return () => lp.stop();
}

// ============================================================ 2.1 · ESPACIADO
export function espaciado(el) {
  const D = 8; let on = new Set([7]);
  const CTX = ['🏠', '📚', '🌳', '☕', '🚌', '🛋️', '🌙', '🏠'];
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><button type="button" class="btn sm" id="mas">Todo el último día</button><button type="button" class="btn sm" id="rep">Repartido</button><span style="font-size:.85rem;color:var(--muted)">o toca los días (máx. 4 sesiones)</span></div>
    <div id="d" style="display:grid;grid-template-columns:repeat(8,1fr);gap:4px;margin-top:12px"></div>
    <div style="text-align:right;font-weight:800;margin-top:4px">📝 examen</div>
    <div class="results" id="r"></div>
    ${nota('Mismo tiempo total en ambos casos. Barras cualitativas: no son datos.')}</div>`;

  const draw = () => {
    el.querySelector('#d').innerHTML = Array.from({ length: D }, (_, k) => `<button type="button" class="netchip" data-d="${k}" aria-pressed="${on.has(k)}" style="--c:var(--accent);flex-direction:column;justify-content:center;min-height:62px;padding:4px"><span style="font-size:.7rem">día ${k + 1}</span><span>${on.has(k) ? CTX[k] : '·'}</span></button>`).join('');
    const ses = [...on], n = ses.length, dias = new Set(ses).size;
    const masivo = n === 1;
    el.querySelector('#r').innerHTML = `<div class="readout"><div><div class="v">=</div><div class="l">mismo tiempo total</div></div><div><div class="v">${dias}</div><div class="l">contextos distintos</div></div></div>
      ${meter(.2 + dias * .2, 'Claves de recuperación (variabilidad en la codificación)')}${meter(masivo ? .3 : .3 + (dias - 1) * .2, 'Retención a largo plazo')}
      <div class="insight">${masivo ? 'Práctica <b>masiva</b> ("maratón"): todo en un bloque y en un único contexto. Recluta sobre todo prefrontal, parietal y temporal (MT y atención).' : `Práctica <b>distribuida</b>: ${dias} sesiones en momentos y contextos distintos crean <b>trazas complementarias</b> y más claves. Se asocia a más activación del <b>hipocampo</b>.`}</div>`;
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-d]');
    if (b) { const k = +b.dataset.d; if (on.has(k)) { if (on.size > 1) on.delete(k); } else { if (on.size >= 4) on.delete([...on][0]); on.add(k); } draw(); el.querySelector(`[data-d="${k}"]`)?.focus(); }
    if (e.target.id === 'mas') { on = new Set([7]); draw(); }
    if (e.target.id === 'rep') { on = new Set([0, 2, 4, 7]); draw(); }
  });
  draw();

}

// ============================================================ 2.2 · NIVELES DE PROCESAMIENTO
const NIV = [
  ['GATO', 'f', '¿Está escrita en MAYÚSCULAS?', true], ['mesa', 'f', '¿Está escrita en MAYÚSCULAS?', false], ['LUNA', 'f', '¿Está escrita en MAYÚSCULAS?', true], ['nube', 'f', '¿Está escrita en MAYÚSCULAS?', false],
  ['RATÓN', 'r', '¿Rima con «cajón»?', true], ['vela', 'r', '¿Rima con «tela»?', true], ['PLATO', 'r', '¿Rima con «flor»?', false], ['carro', 'r', '¿Rima con «barro»?', true],
  ['MANZANA', 's', '¿Encaja en «La … madura estaba buenísima»?', true], ['abrigo', 's', '¿Encaja en «Me puse el … porque hacía frío»?', true], ['TIJERA', 's', '¿Encaja en «El … ladró toda la noche»?', false], ['barco', 's', '¿Encaja en «El … zarpó del puerto»?', true],
];
const DIST = ['silla', 'pino', 'TECHO', 'reloj', 'CAMPO', 'gorra', 'hoja', 'PIANO', 'cueva', 'faro', 'LIBRO', 'tren'];
export function nivelesJuego(el) {
  let fase, ord, k, prueba, res;
  const C = document.createElement('div'); el.innerHTML = '<div class="viz-body"></div>'; el.firstChild.append(C);
  const NOM = { f: 'Físico (mayúsculas)', r: 'Fonológico (rima)', s: 'Semántico (frase)' };
  const intro = () => { C.innerHTML = '<p>Responde a una pregunta sobre cada palabra. No te diremos para qué.</p><button type="button" class="btn accent" id="go">▶ Empezar</button>'; C.querySelector('#go').addEventListener('click', () => { ord = shuffle(NIV); k = 0; res = []; estudio(); }); };
  const estudio = () => {
    if (k >= ord.length) { prueba = shuffle([...NIV.map(x => [x[0], true, x]), ...DIST.map(w => [w, false])]); k = 0; C.innerHTML = '<p>¡Examen sorpresa! Di si cada palabra estaba antes.</p>'; nextBtn(C, 'Empezar la prueba', test); return; }
    const w = ord[k];
    C.innerHTML = `<div style="font-weight:700;color:var(--muted)">${k + 1}/${ord.length} · ${w[2]}</div>` + big(w[0]) + `<div class="ctrls" style="justify-content:center"><button type="button" class="btn" data-a="1">Sí</button><button type="button" class="btn" data-a="0">No</button></div>`;
    C.querySelector('[data-a]').focus();
    C.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => { k++; estudio(); }));
  };
  const test = () => {
    if (k >= prueba.length) return fin();
    const [w, viejo, it] = prueba[k];
    C.innerHTML = `<div style="font-weight:700;color:var(--muted)">${k + 1}/${prueba.length}</div>` + big(w.toLowerCase()) + `<div class="ctrls" style="justify-content:center"><button type="button" class="btn" data-a="1">Estaba</button><button type="button" class="btn" data-a="0">No estaba</button></div>`;
    C.querySelector('[data-a]').focus();
    C.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => { res.push({ viejo, it, si: b.dataset.a === '1' }); k++; test(); }));
  };
  const fin = () => {
    const by = n => { const r = res.filter(x => x.viejo && x.it[1] === n); return `${r.filter(x => x.si).length}/${r.length}`; };
    const si = (n, v) => { const r = res.filter(x => x.viejo && x.it[1] === n && x.it[3] === v); return r.filter(x => x.si).length + '/' + r.length; };
    const fa = res.filter(x => !x.viejo && x.si).length;
    C.innerHTML = `<div class="readout">${['f', 'r', 's'].map(n => `<div><div class="v">${by(n)}</div><div class="l">${NOM[n]}</div></div>`).join('')}<div><div class="v">${fa}</div><div class="l">falsas alarmas</div></div></div>
      <div class="results"><div class="insight">Lo típico: más reconocimiento con la pregunta <b>semántica</b> que con las superficiales, aunque todas duraron lo mismo. En las semánticas: respuesta «sí» ${si('s', true)} frente a «no» ${si('s', false)} (<b>asimetría de la respuesta afirmativa</b>).</div></div>`;
    nextBtn(C, 'Otra vez', intro);
  };
  intro();
}

// ============================================================ 2.3 · DOMINIOS: ELABORACIÓN, DISTINTIVIDAD, ESFUERZO
export function dominios(el, props = {}) {
  let tab = props.tab || 'elab', nivel = 0, lista = 'ang', esf = null;
  const T = timers();
  el.innerHTML = `<div class="viz-body"><div class="ctrls">${seg([['elab', 'Elaboración'], ['dist', 'Distintividad'], ['esf', 'Esfuerzo']], tab)}</div><div id="c" style="margin-top:12px"></div></div>`;
  const C = el.querySelector('#c');
  const FR = [['Baja', 'La copa …… está rota', 'de vino', 2], ['Media', 'El …… asustó a los niños de la escuela', 'lobo', 4], ['Alta', 'Un pájaro muy grande bajó en picado y se llevó el ……', 'ratón', 7]];
  const AP = { ang: ['Jones', 'Smith', 'Brown', 'Pérez', 'Taylor', 'Wilson', 'Miller'], hom: ['Gómez', 'López', 'Rodríguez', 'Pérez', 'Martínez', 'Sánchez', 'García'] };
  const ANA = [['ERCOARDLAPO', 'LOCOMOTORA'], ['PRAIOMAS', 'MARIPOSA'], ['ATACCUSIRE', 'CARACTERES']];
  const draw = () => {
    T.clear();
    if (tab === 'elab') {
      const f = FR[nivel];
      C.innerHTML = `<div class="ctrls">${seg(FR.map((x, k) => [k, x[0]]), nivel, 'data-n')}</div>${big(f[1].replace('……', `<u style="color:var(--accent)">${f[2]}</u>`))}
        <svg viewBox="0 0 600 120" class="chart grande" role="img" aria-label="Conexiones de la palabra"><circle cx="300" cy="60" r="22" fill="var(--accent)"/>${Array.from({ length: f[3] }, (_, k) => { const a = k / f[3] * Math.PI * 2; return `<line x1="300" y1="60" x2="${300 + 120 * Math.cos(a)}" y2="${60 + 45 * Math.sin(a)}" stroke="var(--accent)" stroke-width="2"/><circle cx="${300 + 120 * Math.cos(a)}" cy="${60 + 45 * Math.sin(a)}" r="8" fill="var(--accent-tint)" stroke="var(--accent)"/>`; }).join('')}</svg>
        <div class="results"><div class="insight">Marco de complejidad <b>${f[0].toLowerCase()}</b>. Craik y Tulving: cuanto más complejo el marco, más <b>conexiones</b> y rutas de acceso, y <b>mejor recuerdo</b> (los puntos son ilustrativos).</div></div>`;
    } else if (tab === 'dist') {
      C.innerHTML = `<div class="ctrls">${seg([['ang', 'Lista anglosajona'], ['hom', 'Lista homogénea']], lista, 'data-l')}</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0">${AP[lista].map(a => `<span style="padding:8px 14px;border-radius:10px;font-weight:700;${a === 'Pérez' && lista === 'ang' ? 'background:var(--accent);color:#fff;transform:scale(1.12)' : 'background:var(--paper-2)'}">${a}</span>`).join('')}</div>
        <div class="results"><div class="insight">${lista === 'ang' ? '«Pérez» es <b>singular</b> frente al ruido de fondo: su huella se distingue de las demás.' : 'En una lista homogénea, «Pérez» <b>pierde su singularidad</b> y compite con huellas parecidas.'}</div></div>`;
    } else {
      C.innerHTML = `<p style="margin:0">Haz la tarea principal y pulsa <b>🔔</b> en cuanto aparezca (tarea secundaria).</p><div class="ctrls">${seg([['leer', 'Leer una palabra'], ['ana', 'Resolver un anagrama']], esf?.modo || 'leer', 'data-e')}<button type="button" class="btn accent" id="go">▶ Ensayo</button></div><div id="z" style="min-height:130px"></div><div class="results"><div class="insight" id="t">${esfTxt()}</div></div>`;
    }
  };
  const rts = { leer: [], ana: [] };
  const esfTxt = () => { const m = k => rts[k].length ? (rts[k].reduce((a, b) => a + b, 0) / rts[k].length).toFixed(0) + ' ms' : '—'; return `Tiempo medio al 🔔 — leer: <b>${m('leer')}</b> · anagrama: <b>${m('ana')}</b>. Si respondes más lento mientras resuelves anagramas, esa tarea consume <b>más recursos</b>: y lo procesado con más esfuerzo suele recordarse mejor.`; };
  const ensayo = () => {
    const modo = esf?.modo || 'leer', Z = C.querySelector('#z'), a = ANA[Math.floor(Math.random() * ANA.length)];
    Z.innerHTML = big(modo === 'leer' ? a[1] : a[0].split('').join(' ')) + (modo === 'ana' ? `<input class="vin" id="an" autocomplete="off" aria-label="Solución del anagrama">` : '') + '<div class="ctrls" style="margin-top:8px"><button type="button" class="btn" id="bell" disabled style="min-width:120px">🔔</button></div>';
    Z.querySelector('#an')?.focus();
    let t0 = 0; const B = Z.querySelector('#bell');
    T.after(1200 + Math.random() * 2500, () => { B.disabled = false; B.style.background = 'var(--accent)'; B.style.color = '#fff'; t0 = performance.now(); });
    B.addEventListener('click', () => { if (!t0) return; rts[modo].push(performance.now() - t0); B.disabled = true; B.style.background = ''; B.style.color = ''; C.querySelector('#t').innerHTML = esfTxt() + (modo === 'ana' ? ` (Solución: ${a[1]}.)` : ''); });
  };
  el.addEventListener('click', e => {
    const k = e.target.closest('[data-k]'); if (k) { tab = k.dataset.k; press(el, 'data-k', tab); draw(); return; }
    const n = e.target.closest('[data-n]'); if (n) { nivel = +n.dataset.n; draw(); return; }
    const l = e.target.closest('[data-l]'); if (l) { lista = l.dataset.l; draw(); return; }
    const m = e.target.closest('[data-e]'); if (m) { esf = { modo: m.dataset.e }; press(el, 'data-e', m.dataset.e); return; }
    if (e.target.id === 'go') ensayo();
  });
  draw();
  return () => T.clear();
}

// ============================================================ 2.4 · EFECTO DE GENERACIÓN
const GEN = [
  ['frío', 'caliente', 'Antónimo'], ['lámpara', 'luz', 'Asociación'], ['alto', 'bajo', 'Antónimo'], ['abeja', 'miel', 'Asociación'], ['rápido', 'lento', 'Antónimo'],
  ['nieve', 'blanca', 'Asociación'], ['día', 'noche', 'Antónimo'], ['llave', 'puerta', 'Asociación'], ['lleno', 'vacío', 'Antónimo'], ['sartén', 'aceite', 'Asociación'],
];
export function generacionJuego(el) {
  let ord, k, res;
  const C = document.createElement('div'); el.innerHTML = '<div class="viz-body"></div>'; el.firstChild.append(C);
  const intro = () => { C.innerHTML = '<p>Verás 10 pares. La mitad los <b>lees</b>; en la otra mitad <b>generas</b> tú la segunda palabra con una regla y su primera letra.</p><button type="button" class="btn accent" id="go">▶ Empezar</button>'; C.querySelector('#go').addEventListener('click', () => { ord = shuffle(GEN).map((p, i) => [...p, i % 2 === 0]); k = 0; res = []; estudio(); }); };
  const estudio = () => {
    if (k >= ord.length) { ord = shuffle(ord); k = 0; C.innerHTML = '<p>Prueba: te damos la primera palabra; escribe la segunda.</p>'; nextBtn(C, 'Empezar la prueba', test); return; }
    const [a, b, regla, gen] = ord[k];
    if (!gen) { C.innerHTML = `<div style="font-weight:700;color:var(--muted)">${k + 1}/10 · Lee en voz alta</div>` + big(`${a} – ${b}`); nextBtn(C, 'Siguiente', () => { k++; estudio(); }); return; }
    C.innerHTML = `<div style="font-weight:700;color:var(--muted)">${k + 1}/10 · ${regla}</div>` + big(`${a} – ${b[0]}${'_'.repeat(b.length - 1)}`) + `<input class="vin" id="an" autocomplete="off" aria-label="Segunda palabra"> <button type="button" class="btn accent" id="ok">OK</button><p id="fb"></p>`;
    const A = C.querySelector('#an'); A.focus();
    const ok = () => { C.querySelector('#fb').innerHTML = norm(A.value) === norm(b) ? '✅' : `Era <b>${b}</b>.`; A.disabled = true; C.querySelector('#ok').remove(); nextBtn(C, 'Siguiente', () => { k++; estudio(); }); };
    A.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); ok(); } });
    C.querySelector('#ok').addEventListener('click', ok);
  };
  const test = () => {
    if (k >= ord.length) return fin();
    const [a, b, , gen] = ord[k];
    C.innerHTML = `<div style="font-weight:700;color:var(--muted)">${k + 1}/10</div>` + big(`${a} – ?`) + `<input class="vin" id="an" autocomplete="off" aria-label="Palabra emparejada"> <button type="button" class="btn accent" id="ok">OK</button>`;
    const A = C.querySelector('#an'); A.focus();
    const go = () => { res.push({ gen, ok: norm(A.value) === norm(b) }); k++; test(); };
    A.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
    C.querySelector('#ok').addEventListener('click', go);
  };
  const fin = () => {
    const c = g => res.filter(x => x.gen === g && x.ok).length;
    C.innerHTML = `<div class="readout"><div><div class="v">${c(false)}/5</div><div class="l">pares leídos</div></div><div><div class="v">${c(true)}/5</div><div class="l">pares generados</div></div></div>
      <div class="results"><div class="insight">Slamecka y Graf: lo <b>generado</b> se recuerda mejor que lo leído, sobre todo con reglas <b>semánticas</b> (antónimos, asociaciones). Con tan pocos pares tu resultado puede variar.</div></div>`;
    nextBtn(C, 'Otra vez', intro);
  };
  intro();
}

// ============================================================ 2.5 · TAP
export function tap(el) {
  let cod = 'sem', pr = 'est';
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><span style="font-weight:700;font-size:.85rem">Codificación</span>${seg([['sem', 'Semántica'], ['fon', 'Fonológica']], cod, 'data-c')}</div>
    <div class="ctrls"><span style="font-weight:700;font-size:.85rem">Prueba</span>${seg([['est', 'Reconocimiento estándar'], ['rim', 'Reconocimiento de rimas']], pr, 'data-p')}</div>
    <svg viewBox="0 0 600 230" class="chart big grande" role="img" aria-label="Diseño cruzado de codificación y prueba"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Alturas cualitativas: indican qué condición fue mejor, no los porcentajes del experimento.')}</div>`;
  const V = { sem: { est: .85, rim: .4 }, fon: { est: .45, rim: .75 } };
  const draw = () => {
    let s = `<line x1="40" y1="190" x2="580" y2="190" class="axis"/>`;
    [['est', 'Prueba estándar', 60], ['rim', 'Prueba de rimas', 330]].forEach(([p, n, x]) => {
      s += `<text x="${x + 105}" y="214" text-anchor="middle" style="font-size:calc(13px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">${n}</text>`;
      [['sem', 'semántica', 0], ['fon', 'fonológica', 110]].forEach(([c, cn, dx]) => {
        const h = V[c][p] * 150, sel = c === cod && p === pr;
        s += `<rect x="${x + dx}" y="${190 - h}" width="100" height="${h}" rx="8" fill="${sel ? 'var(--accent)' : 'var(--paper-3)'}" stroke="var(--accent)" stroke-width="${sel ? 0 : 1.5}"/><text x="${x + dx + 50}" y="${184 - h}" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">${cn}</text>`;
      });
    });
    el.querySelector('#g').innerHTML = s;
    const ej = cod === 'sem' ? '«El _____ tiene un motor plateado» → <i>tren</i>' : '«¿Rima con águila?» → <i>fábula</i>';
    const match = (cod === 'sem') === (pr === 'est');
    el.querySelector('#t').innerHTML = `Codificas así: ${ej}. ${match ? '<b>Coinciden</b> lo que hiciste al codificar y lo que pide la prueba: mejor rendimiento.' : '<b>No coinciden</b>: aunque ' + (cod === 'sem' ? 'lo semántico sea "profundo", una prueba de rimas pide rasgos sonoros que no procesaste.' : 'procesaste el sonido, la prueba estándar pide el significado.')} Es el <b>procesamiento apropiado para la transferencia</b>.`;
  };
  el.addEventListener('click', e => {
    const c = e.target.closest('[data-c]'); if (c) { cod = c.dataset.c; press(el, 'data-c', cod); draw(); }
    const p = e.target.closest('[data-p]'); if (p) { pr = p.dataset.p; press(el, 'data-p', pr); draw(); }
  });
  draw();
}

// ============================================================ 3.1 · CONSOLIDACIÓN SISTÉMICA
export function consolidacionViz(el) {
  let t = .2, mod = 'est', les = false;
  const ET = ['horas', 'días', 'semanas', 'meses', 'años', 'décadas'];
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['est', 'Modelo estándar'], ['hm', 'Huellas múltiples']], mod)}<button type="button" class="btn sm" id="l" aria-pressed="false">Lesión del hipocampo: no</button></div>
    <div class="ctrls"><div class="slider"><label for="s">Antigüedad del recuerdo <output id="so"></output></label><input id="s" type="range" min="0" max="1" step=".01" value="${t}"><div class="ends"><span>reciente</span><span>remoto</span></div></div></div>
    <svg viewBox="0 0 600 230" class="chart big grande" role="img" aria-label="Hipocampo y corteza a lo largo del tiempo"><g id="g"></g></svg>
    <div class="results" id="r"></div>
    ${nota('Esquema cualitativo de los dos modelos.')}</div>`;
  const draw = () => {
    const hip = mod === 'est' ? 1 - t : .55 + .45 * (1 - t), ctx = t, nH = mod === 'hm' ? 1 + Math.round(t * 4) : 1;
    let s = `<ellipse cx="160" cy="130" rx="90" ry="55" fill="var(--paper-2)" stroke="var(--line-2)" stroke-width="2"/><text x="160" y="70" text-anchor="middle" style="font-size:calc(14px * var(--svgk, 1));font-weight:800;fill:var(--ink)">Hipocampo</text>
      <rect x="340" y="60" width="230" height="140" rx="20" fill="var(--paper-2)" stroke="var(--line-2)" stroke-width="2"/><text x="455" y="50" text-anchor="middle" style="font-size:calc(14px * var(--svgk, 1));font-weight:800;fill:var(--ink)">Red cortical</text>`;
    for (let k = 0; k < nH; k++) s += `<circle cx="${110 + k * 25}" cy="130" r="11" fill="var(--accent)" opacity="${les ? .15 : .35 + hip * .6}"/>`;
    if (les) s += `<line x1="90" y1="90" x2="230" y2="170" stroke="var(--bad)" stroke-width="5"/><line x1="230" y1="90" x2="90" y2="170" stroke="var(--bad)" stroke-width="5"/>`;
    for (let k = 0; k < 8; k++) { const x = 370 + (k % 4) * 55, y = 100 + Math.floor(k / 4) * 60; s += `<circle cx="${x}" cy="${y}" r="10" fill="var(--accent)" opacity="${.12 + ctx * .85}"/>`; if (k % 4) s += `<line x1="${x - 45}" y1="${y}" x2="${x - 10}" y2="${y}" stroke="var(--accent)" stroke-width="${1 + ctx * 4}" opacity="${.2 + ctx * .8}"/>`; }
    s += `<path d="M250 130 L335 130" stroke="var(--ink-2)" stroke-width="${1 + hip * 4}" stroke-dasharray="6 4"/>`;
    el.querySelector('#g').innerHTML = s;
    el.querySelector('#so').textContent = ET[Math.min(5, Math.floor(t * 6))];
    let det, gen;
    if (!les) { det = 1; gen = 1; }
    else if (mod === 'est') { det = t; gen = t; }
    else { det = .08; gen = t; }
    el.querySelector('#r').innerHTML = `${meter(gen, 'Recuerdo general (lo esencial)')}${meter(det, 'Detalle episódico vívido')}<div class="insight">${
      !les ? (mod === 'est' ? 'Modelo estándar (Squire): con el tiempo, las reactivaciones fortalecen la <b>red cortical</b> y el hipocampo deja de ser necesario.' : 'Huellas múltiples (Nadel y Moscovitch): cada recuperación deja una <b>nueva huella hipocampal</b>; la corteza extrae lo común y se vuelve más semántica.')
      : mod === 'est' ? 'Con lesión: se pierden los recuerdos <b>recientes</b> y se conservan los <b>remotos</b>, ya independientes del hipocampo: el <b>gradiente de Ribot</b>.'
      : 'Con lesión: se conserva lo general de los recuerdos antiguos, pero el <b>detalle episódico</b> se pierde <b>sea cual sea su antigüedad</b>.'}</div>`;
  };
  el.querySelector('#s').addEventListener('input', e => { t = +e.target.value; draw(); });
  el.addEventListener('click', e => {
    const k = e.target.closest('[data-k]'); if (k) { mod = k.dataset.k; press(el, 'data-k', mod); draw(); }
    if (e.target.id === 'l') { les = !les; e.target.setAttribute('aria-pressed', les); e.target.textContent = 'Lesión del hipocampo: ' + (les ? 'sí' : 'no'); draw(); }
  });
  draw();
}

// ============================================================ 3.3 · RECONSOLIDACIÓN
export function reconsolidacionViz(el) {
  let estado = 'estable', rasgos = ['🎂 cumpleaños', '🏖️ en la playa', '👨‍👩‍👧 con la familia'], carga = .9, fin = 0;
  const T = timers(), VENT = 6000;
  const EXTRA = [['☔ llovía', 'add'], ['🐕 había un perro', 'add'], ['😌 lo recuerdas con calma', 'calma']];
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><button type="button" class="btn accent" id="ev">💭 Evocar el recuerdo</button></div>
    <div id="c" style="margin-top:12px"></div>
    <div class="ctrls" style="margin-top:10px">${EXTRA.map((x, i) => `<button type="button" class="btn sm" data-x="${i}">${x[0]}</button>`).join('')}</div>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Ventana acortada a unos segundos para la demostración.')}</div>`;
  const draw = msg => {
    const lab = estado === 'labil';
    const rest = lab ? Math.max(0, (fin - performance.now()) / VENT) : 0;
    el.querySelector('#c').innerHTML = `<div style="padding:14px;border-radius:14px;border:3px ${lab ? 'dashed var(--accent)' : 'solid var(--line-2)'};background:${lab ? 'var(--accent-tint)' : 'var(--paper-2)'}">
      <div style="font-weight:800;margin-bottom:8px">${lab ? '🔓 Lábil: se puede modificar' : '🔒 Estable'}</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">${rasgos.map(r => `<span style="padding:6px 10px;border-radius:9px;background:var(--card);font-weight:700">${r}</span>`).join('')}</div>
      <div style="margin-top:10px">${meter(carga, 'Carga emocional')}</div>${lab ? `<div style="margin-top:8px">${meter(rest, 'Tiempo de la ventana de reactivación')}</div>` : ''}</div>`;
    if (msg) el.querySelector('#t').innerHTML = msg;
  };
  el.querySelector('#ev').addEventListener('click', () => {
    if (estado === 'labil') return;
    estado = 'labil'; fin = performance.now() + VENT;
    const id = T.every(200, () => draw());
    T.after(VENT, () => { clearInterval(id); estado = 'estable'; draw('Se ha <b>reconsolidado</b>: lo añadido durante la ventana forma parte del recuerdo. Los recuerdos son construcciones dinámicas, no copias inmutables.'); });
    draw('Al <b>evocarlo</b>, la traza se vuelve <b>lábil</b>. Añade información o atenúa la carga antes de que se cierre la ventana.');
  });
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-x]'); if (!b) return;
    const [r, tipo] = EXTRA[+b.dataset.x];
    if (estado !== 'labil') { draw('El recuerdo está <b>estable</b>: fuera de la ventana de reactivación no se modifica. Evócalo primero.'); return; }
    if (tipo === 'add' && !rasgos.includes(r)) rasgos.push(r);
    if (tipo === 'calma') carga = Math.max(.25, carga - .3);
    draw(tipo === 'calma' ? 'Reducir la carga emocional durante la reconsolidación es la idea en que se apoya en parte la <b>EMDR</b>.' : 'Información nueva incorporada mientras la traza es lábil.');
  });
  draw('Pulsa <b>Evocar</b> para reactivar el recuerdo.');
  return () => T.clear();
}

// ============================================================ 3.3 · SUEÑO
export function sueno(el) {
  let h = 0;
  const CIC = 5;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><div class="slider"><label for="s">Momento de la noche <output id="so"></output></label><input id="s" type="range" min="0" max="0.999" step=".005" value="0"><div class="ends"><span>al dormirte</span><span>al despertar</span></div></div></div>
    <svg viewBox="0 0 600 180" class="chart big grande" role="img" aria-label="Alternancia de sueño de ondas lentas y REM"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Hipnograma esquemático: solo muestra que las fases se alternan, no su duración real.')}</div>`;
  const fase = u => { const c = (u * CIC) % 1; return c < .65 ? 'ol' : 'rem'; };
  const draw = () => {
    const X = u => 40 + u * 540;
    let d = '', s = '';
    for (let u = 0; u <= 1.0001; u += .002) d += (u ? 'L' : 'M') + X(u).toFixed(1) + ' ' + (fase(u) === 'ol' ? 120 : 50);
    s += `<text x="10" y="54" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">REM</text><text x="2" y="124" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">lentas</text><path d="${d}" fill="none" stroke="var(--accent)" stroke-width="3"/>
      <line x1="${X(h)}" x2="${X(h)}" y1="30" y2="150" stroke="var(--ink)" stroke-width="2.5"/><circle cx="${X(h)}" cy="${fase(h) === 'ol' ? 120 : 50}" r="8" fill="var(--ink)"/>`;
    el.querySelector('#g').innerHTML = s;
    const f = fase(h);
    el.querySelector('#so').textContent = f === 'ol' ? 'ondas lentas' : 'REM';
    el.querySelector('#t').innerHTML = f === 'ol'
      ? '<b>Sueño de ondas lentas:</b> ráfagas de reactivación <b>hipocámpico-cortical</b> que transfieren y estabilizan las trazas <b>declarativas</b> (episódicas y semánticas) en la corteza. Es un reprocesamiento <i>offline</i>, sin estímulos que interfieran.'
      : '<b>Fase REM:</b> consolidación de aprendizajes <b>procedimentales</b>, integración en redes semánticas complejas y modulación o <b>desensibilización emocional</b>.';
  };
  el.querySelector('#s').addEventListener('input', e => { h = +e.target.value; draw(); });
  draw();
}

// ============================================================ 4.1 · BROWN–PETERSON
const CNS = 'BCDFGHJKLMNPRSTVZ';
export function brownPeterson(el) {
  let res = [], tri = '', dly = 3;
  const T = timers();
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([[3, '3 s'], [6, '6 s'], [9, '9 s'], [12, '12 s'], [18, '18 s']], dly)}<span style="font-size:.82rem;color:var(--muted)">tiempo contando</span></div>
    <div id="st" style="min-height:130px;display:grid;place-items:center;margin-top:12px;border-radius:12px;background:var(--paper-2)"></div>
    <div id="in" style="margin-top:10px"></div>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Cuenta hacia atrás de uno en uno, en voz alta, al ritmo de la pantalla: así no puedes repasar.')}</div>`;
  const ST = el.querySelector('#st'), IN = el.querySelector('#in');
  const ready = () => { ST.innerHTML = '<button type="button" class="btn accent" id="go">▶ Ensayo</button>'; ST.querySelector('#go').addEventListener('click', run); };
  const run = () => {
    tri = shuffle([...CNS]).slice(0, 3).join(''); IN.innerHTML = '';
    ST.innerHTML = `<span style="font:800 3rem var(--f-mono);letter-spacing:.2em">${tri}</span>`;
    let n = 300 + Math.floor(Math.random() * 600), left = dly;
    T.after(1500, () => {
      const show = () => { ST.innerHTML = `<div style="text-align:center"><div style="font:800 2.6rem var(--f-mono)">${n}</div><div style="color:var(--muted);font-weight:700">¡Sigue contando en voz alta! (${left} s)</div></div>`; };
      show();
      const id = T.every(1000, () => { n--; left--; if (left <= 0) { clearInterval(id); ask(); } else show(); });
    });
  };
  const ask = () => {
    ST.innerHTML = '<span style="font-weight:700;color:var(--muted)">¿Qué tres letras eran?</span>';
    IN.innerHTML = `<input class="vin" id="an" maxlength="6" autocomplete="off" autocapitalize="characters" aria-label="Trigrama"> <button type="button" class="btn accent" id="ok">Comprobar</button>`;
    const A = IN.querySelector('#an'); A.focus();
    const go = () => { const a = norm(A.value), ok = [...tri].filter((c, i) => a[i] === c).length; res.push({ d: dly, ok }); IN.innerHTML = `<p>Era <b>${tri}</b>: ${ok}/3 en su posición.</p>`; text(); ready(); };
    A.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
    IN.querySelector('#ok').addEventListener('click', go);
  };
  const text = () => {
    el.querySelector('#t').innerHTML = res.length ? `Tus ensayos: ${res.map((r, i) => `<b>${i + 1}.º</b> ${r.d} s → ${r.ok}/3`).join(' · ')}.<br>Sin repaso, el recuerdo cae hacia el azar en unos <b>15–18 s</b>. Fíjate también en tu <b>primer ensayo</b>: Keppel y Underwood vieron que solía salir casi perfecto, y que el olvido crecía ensayo a ensayo por <b>interferencia proactiva</b>.` : 'Memoriza el trigrama y, cuando aparezca el número, cuenta hacia atrás en voz alta.';
  };
  el.addEventListener('click', e => { const k = e.target.closest('[data-k]'); if (k) { dly = +k.dataset.k; press(el, 'data-k', dly); } });
  ready(); text();
  return () => T.clear();
}

// ============================================================ 4.1 · INTERFERENCIA PROACTIVA Y SU LIBERACIÓN
export function interferenciaProactiva(el) {
  let cambio = 0;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><span style="font-weight:700;font-size:.85rem">Cambiar de dígitos a letras en el ensayo</span>${seg([[0, 'Nunca'], [3, '3.º'], [4, '4.º'], [5, '5.º']], cambio)}</div>
    <svg viewBox="0 0 600 240" class="chart big grande" role="img" aria-label="Recuerdo por ensayo"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Valores ilustrativos: solo reproducen la forma de los resultados (primer ensayo casi perfecto, caída y rebote).')}</div>`;
  const draw = () => {
    const N = 6, v = []; let k0 = 1;
    for (let i = 1; i <= N; i++) { if (cambio && i === cambio) k0 = i; const j = i - k0; v.push(.3 + .65 * Math.exp(-j / 1.1)); }
    const X = i => 80 + (i - 1) * 95, Y = r => 200 - r * 170;
    let s = `<line x1="50" y1="200" x2="580" y2="200" class="axis"/><line x1="50" y1="20" x2="50" y2="200" class="axis"/><text x="315" y="232" text-anchor="middle" style="font-size:calc(13px * var(--svgk, 1));fill:var(--muted)">ensayo</text>`;
    v.forEach((r, i) => { const cat = cambio && i + 1 >= cambio ? 'letras' : 'dígitos'; s += `<rect x="${X(i + 1) - 26}" y="${Y(r)}" width="52" height="${200 - Y(r)}" rx="6" fill="${cat === 'letras' ? 'var(--accent)' : 'var(--paper-3)'}" stroke="var(--accent)" stroke-width="1.5"/><text x="${X(i + 1)}" y="216" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">${i + 1}</text><text x="${X(i + 1)}" y="${Y(r) - 6}" text-anchor="middle" style="font-size:calc(11px * var(--svgk, 1));fill:var(--ink-2)">${cat}</text>`; });
    el.querySelector('#g').innerHTML = s;
    el.querySelector('#t').innerHTML = cambio ? `Al cambiar de categoría en el ensayo ${cambio}, el rendimiento <b>rebota</b> casi al nivel del primero: <b>liberación de la interferencia proactiva</b> (Wickens, Born y Allen, 1963). La interferencia es específica del material.` : 'Con la misma categoría, el primer ensayo es casi perfecto y los siguientes empeoran: lo anterior interfiere con lo nuevo (<b>interferencia proactiva</b>; Keppel y Underwood, 1962). La <b>práctica intercalada</b> aprovecha esta liberación.';
  };
  el.addEventListener('click', e => { const k = e.target.closest('[data-k]'); if (k) { cambio = +k.dataset.k; press(el, 'data-k', cambio); draw(); } });
  draw();
}

// ============================================================ 4.2 · INTERFERENCIA PROACTIVA / RETROACTIVA
export function interferencia(el) {
  let ev = 'nueva', sem = .8, inm = true, f1 = .5, f2 = .5;
  const EJ = [['perro', 'casa', 'comida'], ['libro', 'estante', 'página']];
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><span style="font-weight:700;font-size:.85rem">Se evalúa</span>${seg([['nueva', 'La lista nueva (A–C)'], ['vieja', 'La lista antigua (A–B)']], ev)}</div>
    <div class="ctrls"><div class="slider"><label for="s">Semejanza entre listas</label><input id="s" type="range" min="0" max="1" step=".05" value="${sem}"></div>
      <div class="slider"><label for="a">Práctica de A–B</label><input id="a" type="range" min="0" max="1" step=".05" value="${f1}"></div>
      <div class="slider"><label for="b">Práctica de A–C</label><input id="b" type="range" min="0" max="1" step=".05" value="${f2}"></div></div>
    <div class="ctrls"><button type="button" class="btn sm" id="i" aria-pressed="true">A–C justo después de A–B: sí</button></div>
    <div id="c" style="margin-top:12px"></div>
    <div class="results" id="r"></div>
    ${nota('Medidor cualitativo de cuánto compite la otra asociación.')}</div>`;
  const draw = () => {
    const [a, b, c] = EJ[ev === 'nueva' ? 0 : 1];
    const objetivo = ev === 'nueva' ? c : b, rival = ev === 'nueva' ? b : c;
    const fR = ev === 'nueva' ? f1 : f2, fO = ev === 'nueva' ? f2 : f1;
    let comp = sem * (.4 + .6 * fR) * (1.2 - .7 * fO);
    if (ev === 'vieja' && inm) comp *= 1.3; if (ev === 'vieja' && !inm) comp *= .7;
    comp = clamp(comp, 0, 1);
    el.querySelector('#c').innerHTML = `<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center;font-weight:800">
      <span style="padding:10px 14px;border-radius:10px;background:var(--paper-2)">${a}</span><span>→</span>
      <span style="padding:10px 14px;border-radius:10px;background:var(--accent);color:#fff">${objetivo} ✔</span>
      <span style="padding:10px 14px;border-radius:10px;border:2px dashed var(--bad);opacity:${.3 + comp * .7}">${rival} ✖</span></div>`;
    el.querySelector('#r').innerHTML = meter(comp, 'Competición de la otra respuesta (interferencia)') + `<div class="insight">${ev === 'nueva'
      ? `<b>Interferencia proactiva:</b> al evocar «${a}–${c}», irrumpe la asociación antigua «${b}». Como el PIN viejo que se te escapa.`
      : `<b>Interferencia retroactiva:</b> la asociación nueva «${c}» desplaza a la original «${b}». Como la dirección del piso anterior.${inm ? ' Es <b>máxima</b> si el segundo aprendizaje sigue <b>inmediatamente</b> al primero (choca con su consolidación).' : ''}`} Cuanto más <b>parecidas</b> y más <b>fuerte</b> la rival, más compite; gana la asociación más fuerte, aunque la otra siga almacenada.</div>`;
  };
  el.querySelector('#s').addEventListener('input', e => { sem = +e.target.value; draw(); });
  el.querySelector('#a').addEventListener('input', e => { f1 = +e.target.value; draw(); });
  el.querySelector('#b').addEventListener('input', e => { f2 = +e.target.value; draw(); });
  el.addEventListener('click', e => {
    const k = e.target.closest('[data-k]'); if (k) { ev = k.dataset.k; press(el, 'data-k', ev); draw(); }
    if (e.target.id === 'i') { inm = !inm; e.target.setAttribute('aria-pressed', inm); e.target.textContent = 'A–C justo después de A–B: ' + (inm ? 'sí' : 'no'); draw(); }
  });
  draw();
}

// ============================================================ 4.2.2 · PUNTA DE LA LENGUA
const TOT = [
  ['Instrumento con un péndulo o un pitido que marca el ritmo a los músicos', 'METRÓNOMO', 'me-tró-no-mo', 'gnomo'],
  ['Tubo con espejos y cristalitos de colores que forman figuras al girarlo', 'CALEIDOSCOPIO', 'ca-lei-dos-co-pio', 'microscopio'],
  ['Reloj antiguo que mide el tiempo con agua', 'CLEPSIDRA', 'clep-si-dra', 'hidra'],
  ['Marco con bolitas ensartadas en varillas para contar', 'ÁBACO', 'á-ba-co', 'tabaco'],
  ['Instrumento que usa el médico para escuchar el corazón', 'ESTETOSCOPIO', 'es-te-tos-co-pio', 'telescopio'],
  ['Persona que dibuja mapas', 'CARTÓGRAFO', 'car-tó-gra-fo', 'fotógrafo'],
];
export function puntaLengua(el) {
  let ord = shuffle(TOT), k = 0, pist = 0, tot = 0, ok = 0;
  el.innerHTML = `<div class="viz-body"><div id="c"></div><div class="results"><div class="insight" id="t"></div></div></div>`;
  const C = el.querySelector('#c');
  const draw = () => {
    if (k >= ord.length) { C.innerHTML = `<div class="readout"><div><div class="v">${ok}/${ord.length}</div><div class="l">acertadas</div></div><div><div class="v">${tot}</div><div class="l">veces "en la punta de la lengua"</div></div></div>`; nextBtn(C, 'Otra vez', () => { ord = shuffle(TOT); k = 0; pist = 0; tot = 0; ok = 0; draw(); }); text(); return; }
    const [d, w, sil, rima] = ord[k];
    const P = [`Empieza por <b>${w[0]}</b>`, `Tiene <b>${sil.split('-').length}</b> sílabas`, `Rima con <b>${rima}</b>`, `Sílabas: <b>${sil.split('-').map((s, i) => i === 0 ? s : '_'.repeat(s.length)).join('-')}</b>`];
    C.innerHTML = `<div style="font-weight:700;color:var(--muted)">${k + 1}/${ord.length}</div>${big(d)}
      <ul style="margin:0 0 8px">${P.slice(0, pist).map(p => `<li>${p}</li>`).join('')}</ul>
      <input class="vin" id="an" autocomplete="off" aria-label="Palabra"> <button type="button" class="btn accent" id="ok">OK</button>
      <div class="ctrls" style="margin-top:8px"><button type="button" class="btn sm" id="tot">😖 ¡La tengo en la punta de la lengua!</button><button type="button" class="btn sm" id="pi" ${pist >= P.length ? 'disabled' : ''}>💡 Pista</button><button type="button" class="btn sm" id="sk">Ver solución</button></div>`;
    const A = C.querySelector('#an'); A.focus();
    const check = () => { if (norm(A.value) === norm(w)) { ok++; k++; pist = 0; C.innerHTML = `<p>✅ ¡<b>${w}</b>!</p>`; nextBtn(C, 'Siguiente', draw); } else A.select(); };
    A.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    C.querySelector('#ok').addEventListener('click', check);
    C.querySelector('#pi').addEventListener('click', () => { pist++; draw(); });
    C.querySelector('#tot').addEventListener('click', e => { tot++; e.currentTarget.disabled = true; text(); });
    C.querySelector('#sk').addEventListener('click', () => { C.innerHTML = `<p>Era <b>${w}</b>.</p>`; k++; pist = 0; nextBtn(C, 'Siguiente', draw); });
  };
  const text = () => { el.querySelector('#t').innerHTML = 'Si sabes la primera letra o las sílabas pero no sale la palabra, está <b>disponible pero inaccesible</b>. Las pistas son <b>claves</b>: el olvido cotidiano es sobre todo un problema de claves, no de borrado.'; };
  draw(); text();
}

// ============================================================ 4.2.3 · OLVIDO INTRÍNSECO
export function olvidoIntrinseco(el) {
  let modo = 'vigilia', syn = Array.from({ length: 12 }, () => .9), last = 0, ref = new Set();
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['vigilia', '☀️ Vigilia activa'], ['sueno', '🌙 Sueño']], modo)}<button type="button" class="btn sm" id="rs">↺ Reiniciar</button></div>
    <p style="margin:8px 0 0;font-size:.88rem">Toca una sinapsis para <b>reactivarla</b> (reforzarla).</p>
    <div id="s" style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin-top:10px"></div>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Simulación cualitativa de la idea de Davis y Zhong (2017).')}</div>`;
  const S = el.querySelector('#s');
  const draw = () => {
    S.innerHTML = syn.map((v, i) => `<button type="button" data-s="${i}" aria-label="Sinapsis ${i + 1}, fuerza ${Math.round(v * 100)} %" style="min-height:54px;border-radius:12px;border:2px solid var(--accent);cursor:pointer;background:color-mix(in srgb, var(--accent) ${Math.round(v * 100)}%, var(--paper-2));color:${v > .5 ? '#fff' : 'var(--ink)'};font-weight:800">${v < .08 ? '✖' : Math.round(v * 100)}</button>`).join('');
    const vivas = syn.filter(v => v >= .08).length;
    el.querySelector('#t').innerHTML = `${vivas}/12 sinapsis siguen en pie. ${modo === 'vigilia' ? 'En <b>vigilia activa</b> las "células del olvido" trabajan al máximo y erosionan las sinapsis <b>no reforzadas</b>.' : 'Durante el <b>sueño</b> la erosión baja mucho: lo relevante queda a resguardo para consolidarse.'} Olvidar así es <b>adaptativo</b>: evita saturar la memoria y permite generalizar.`;
  };
  const lp = visLoop(el, t => {
    const dt = Math.min(.1, t - last); last = t; if (RM() && dt < .05) return;
    const er = modo === 'vigilia' ? .06 : .008;
    syn = syn.map((v, i) => ref.has(i) && modo === 'sueno' ? Math.min(1, v + .05 * dt) : Math.max(0, v - er * dt));
    if (Math.floor(t * 4) !== Math.floor((t - dt) * 4)) { const f = document.activeElement?.dataset?.s; draw(); if (f != null) S.querySelector(`[data-s="${f}"]`)?.focus(); }
  });
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-s]'); if (b) { const i = +b.dataset.s; if (syn[i] >= .08) { syn[i] = Math.min(1, syn[i] + .35); ref.add(i); } draw(); S.querySelector(`[data-s="${i}"]`)?.focus(); }
    const k = e.target.closest('[data-k]'); if (k) { modo = k.dataset.k; press(el, 'data-k', modo); draw(); }
    if (e.target.id === 'rs') { syn = syn.map(() => .9); ref.clear(); draw(); }
  });
  draw();
  return () => lp.stop();
}

// ============================================================ 5.2 · GENERACIÓN–RECONOCIMIENTO Y UMBRAL
export function dosEtapas(el) {
  let tab = 'etapas', modo = 'recuerdo', paso = 0, fuerza = .55;
  const T = timers();
  const CAND = ['La sombra del viento', 'Cien años de soledad', 'El túnel', 'Rayuela'];
  el.innerHTML = `<div class="viz-body"><div class="ctrls">${seg([['etapas', 'Dos etapas'], ['umbral', 'Fuerza y umbral']], tab)}</div><div id="c" style="margin-top:12px"></div><div class="results"><div class="insight" id="t"></div></div></div>`;
  const C = el.querySelector('#c');
  const draw = () => {
    T.clear();
    if (tab === 'umbral') {
      const rec = fuerza >= .7, recon = fuerza >= .4;
      C.innerHTML = `<div class="slider"><label for="f">Fuerza de la huella <output>${Math.round(fuerza * 100)}</output></label><input id="f" type="range" min="0" max="1" step=".01" value="${fuerza}"></div>
        <svg viewBox="0 0 600 110" class="chart grande" role="img" aria-label="Fuerza de la huella frente a dos umbrales"><rect x="40" y="40" width="520" height="26" rx="13" fill="var(--paper-3)"/><rect x="40" y="40" width="${520 * fuerza}" height="26" rx="13" fill="var(--accent)"/>
        <line x1="${40 + 520 * .4}" x2="${40 + 520 * .4}" y1="22" y2="84" stroke="var(--ink)" stroke-width="2.5"/><text x="${40 + 520 * .4}" y="100" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">umbral reconocer</text>
        <line x1="${40 + 520 * .7}" x2="${40 + 520 * .7}" y1="22" y2="84" stroke="var(--ink)" stroke-width="2.5"/><text x="${40 + 520 * .7}" y="16" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">umbral recordar</text></svg>`;
      el.querySelector('#t').innerHTML = `${recon ? '✅ La <b>reconoces</b>' : '✖ No la reconoces'} · ${rec ? '✅ la <b>recuerdas</b>' : '✖ no la recuerdas'}. En los modelos de fuerza del trazo, el umbral para <b>reconocer</b> es más bajo que para <b>recordar</b>: sientes que una cara te suena antes de poder decir su nombre.`;
      C.querySelector('#f').addEventListener('input', e => { fuerza = +e.target.value; draw(); C.querySelector('#f').focus(); });
      return;
    }
    const steps = modo === 'recuerdo' ? ['Clave: «aquella novela que leíste en verano»', 'Etapa 1 · Generar candidatos', 'Etapa 2 · Reconocer y verificar'] : ['Te dan las opciones', 'Etapa 1 · (te la ahorras)', 'Etapa 2 · Reconocer y verificar'];
    C.innerHTML = `<div class="ctrls">${seg([['recuerdo', 'Pregunta de recuerdo'], ['recon', 'Pregunta tipo test']], modo, 'data-m')}<button type="button" class="btn accent sm" id="go">▶ Reproducir</button></div>
      <div style="display:grid;gap:8px;margin-top:12px">${steps.map((s, i) => `<div style="padding:10px 12px;border-radius:10px;font-weight:700;background:${i <= paso ? 'var(--accent-tint)' : 'var(--paper-2)'};${modo === 'recon' && i === 1 ? 'text-decoration:line-through;opacity:.6' : ''}">${s}${i === 1 && paso >= 1 && modo === 'recuerdo' ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">${CAND.map(c => `<span style="padding:4px 8px;border-radius:8px;background:var(--card);font-weight:600">${c}</span>`).join('')}</div>` : ''}${i === 2 && paso >= 2 ? ' ✔' : ''}</div>`).join('')}</div>`;
    el.querySelector('#t').innerHTML = 'Modelo de <b>generación–reconocimiento</b>: recordar exige <b>generar</b> candidatos a partir de las claves y luego <b>reconocer</b> el correcto; en el reconocimiento te ahorras la primera etapa. Una red semántica rica hace que el candidato correcto salga antes.';
    C.querySelector('#go').addEventListener('click', () => { paso = 0; draw(); T.after(700, () => { paso = 1; draw(); }); T.after(1700, () => { paso = 2; draw(); }); });
  };
  el.addEventListener('click', e => {
    const k = e.target.closest('[data-k]'); if (k) { tab = k.dataset.k; press(el, 'data-k', tab); draw(); }
    const m = e.target.closest('[data-m]'); if (m) { modo = m.dataset.m; paso = 0; draw(); }
  });
  draw();
  return () => T.clear();
}

// ============================================================ 5.2 · RECORDAR / SABER
const RS = ['FARO', 'CEREZA', 'TAMBOR', 'GLOBO', 'PIRATA', 'NIEVE', 'CASTILLO', 'ARAÑA', 'VIOLÍN', 'COHETE', 'DESIERTO', 'CORONA', 'ANCLA', 'BOSQUE', 'MOLINO', 'PALOMA', 'VOLCÁN', 'ESPEJO'];
export function recordarSaber(el) {
  let est, prueba, k, res, pos;
  const T = timers(), POS = ['arriba a la izquierda', 'arriba a la derecha', 'abajo a la izquierda', 'abajo a la derecha'];
  const C = document.createElement('div'); el.innerHTML = '<div class="viz-body"></div>'; el.firstChild.append(C);
  const intro = () => { C.innerHTML = '<p>Verás 9 palabras en distintas esquinas. Luego, en la prueba, di si cada palabra es <b>nueva</b>, si <b>sabes</b> que estaba (sin detalles) o si la <b>recuerdas</b> (revives algo del momento).</p><button type="button" class="btn accent" id="go">▶ Empezar</button>'; C.querySelector('#go').addEventListener('click', estudio); };
  const estudio = () => {
    const sel = shuffle(RS); est = sel.slice(0, 9); prueba = shuffle(sel.slice(0, 18)); pos = {}; k = 0; res = [];
    est.forEach((w, i) => { pos[w] = Math.floor(Math.random() * 4); T.after(300 + i * 1600, () => { const p = pos[w]; C.innerHTML = `<div style="position:relative;height:150px;border-radius:12px;background:var(--paper-2)"><span style="position:absolute;${p < 2 ? 'top:14px' : 'bottom:14px'};${p % 2 ? 'right:16px' : 'left:16px'};font:800 1.6rem var(--f-display)">${w}</span></div>`; }); });
    T.after(300 + est.length * 1600, () => { C.innerHTML = '<p>Fin del estudio.</p>'; nextBtn(C, 'Empezar la prueba', test); });
  };
  const test = () => {
    if (k >= prueba.length) return fin();
    const w = prueba[k];
    C.innerHTML = `<div style="font-weight:700;color:var(--muted)">${k + 1}/${prueba.length}</div>${big(w)}<div class="ctrls" style="justify-content:center"><button type="button" class="btn" data-r="N">Nueva</button><button type="button" class="btn" data-r="S">La sé</button><button type="button" class="btn" data-r="R">La recuerdo</button></div>`;
    C.querySelector('[data-r]').focus();
    C.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => {
      const r = b.dataset.r, vieja = est.includes(w);
      if (r !== 'R') { res.push({ w, vieja, r }); k++; return test(); }
      C.innerHTML = big(w) + `<p style="text-align:center;font-weight:700">¿Dónde estaba?</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${POS.map((p, i) => `<button type="button" class="btn sm" data-p="${i}">${p}</button>`).join('')}</div>`;
      C.querySelector('[data-p]').focus();
      C.querySelectorAll('[data-p]').forEach(q => q.addEventListener('click', () => { res.push({ w, vieja, r, det: vieja && +q.dataset.p === pos[w] }); k++; test(); }));
    }));
  };
  const fin = () => {
    const v = res.filter(x => x.vieja), n = res.filter(x => !x.vieja);
    const R = v.filter(x => x.r === 'R'), S = v.filter(x => x.r === 'S');
    C.innerHTML = `<div class="readout"><div><div class="v">${R.length}</div><div class="l">«Recordar» (${R.filter(x => x.det).length} con la esquina bien)</div></div><div><div class="v">${S.length}</div><div class="l">«Saber»</div></div><div><div class="v">${n.filter(x => x.r !== 'N').length}/${n.length}</div><div class="l">falsas alarmas</div></div></div>
      <div class="results"><div class="insight">«Recordar» = <b>recolección</b>: revives detalles (por eso solías acertar la esquina). «Saber» = <b>familiaridad</b>: seguridad sin detalles. Son disociables: la profundidad y la atención dividida afectan sobre todo a «Recordar».</div></div>`;
    nextBtn(C, 'Otra vez', intro);
  };
  intro();
  return () => T.clear();
}

// ============================================================ 5.3 · CONTEXTO Y CLAVES
export function contexto(el) {
  const DIM = [['lugar', 'Lugar', [['bib', '📚 Biblioteca'], ['casa', '🏠 Casa']]], ['estado', 'Estado', [['calma', '😌 Tranquilo'], ['act', '⚡ Activado']]], ['codigo', 'Cómo estudias / qué pide', [['sem', '🧠 Significado'], ['fon', '🔤 Sonido y forma']]]];
  const st = { lugar: 'bib', estado: 'calma', codigo: 'sem' }, ex = { lugar: 'casa', estado: 'act', codigo: 'sem' };
  el.innerHTML = `<div class="viz-body"><div id="c" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px"></div><div class="results" id="r"></div>
    ${nota('Medidor cualitativo: cuenta claves que coinciden, no predice una nota.')}</div>`;
  const draw = () => {
    el.querySelector('#c').innerHTML = [['st', 'Al estudiar', st], ['ex', 'En el examen', ex]].map(([id, t, o]) => `<div style="padding:12px;border-radius:12px;background:var(--paper-2)"><div style="font-weight:800;margin-bottom:8px">${t}</div>${DIM.map(([k, n, ops]) => `<div style="margin-bottom:6px"><div style="font-size:.8rem;color:var(--muted);font-weight:700">${n}</div>${seg(ops, o[k], `data-${id}-${k}`)}</div>`).join('')}</div>`).join('');
    const m = DIM.filter(([k]) => st[k] === ex[k]).length;
    el.querySelector('#r').innerHTML = meter(.15 + m * .28, `Facilidad de recuperación · ${m}/3 claves coinciden`) + `<div class="insight">Especificidad de la codificación (<b>Tulving</b>): recuperas mejor cuanto más se parecen las claves del examen a las del estudio. ${st.lugar === ex.lugar ? 'Mismo <b>lugar</b> (dependencia del contexto). ' : ''}${st.estado === ex.estado ? 'Mismo <b>estado interno</b> (dependencia del estado). ' : ''}${st.codigo === ex.codigo ? 'El tipo de procesamiento encaja con lo que pide la prueba (<b>TAP</b>).' : 'Codificaste de una forma y la prueba pide otra: peor transferencia (TAP).'}</div>`;
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const a = [...b.attributes].find(x => /^data-(st|ex)-/.test(x.name)); if (!a) return;
    const [, id, k] = a.name.split('-'); (id === 'st' ? st : ex)[k] = a.value; draw();
    el.querySelector(`[${a.name}="${a.value}"]`)?.focus();
  });
  draw();
}

// ============================================================ 5.4 · MONITORIZACIÓN DE LA FUENTE
const OBJ = [['🍎', 'una manzana'], ['🚲', 'una bicicleta'], ['🎸', 'una guitarra'], ['☂️', 'un paraguas'], ['🐢', 'una tortuga'], ['🔑', 'una llave'], ['🎈', 'un globo'], ['🧦', 'un calcetín'], ['🕯️', 'una vela'], ['🐙', 'un pulpo'], ['🥕', 'una zanahoria'], ['⏰', 'un despertador'], ['🦒', 'una jirafa'], ['🍄', 'una seta'], ['🪁', 'una cometa']];
export function fuenteJuego(el) {
  let fase, k, est, prueba, res;
  const T = timers();
  const C = document.createElement('div'); el.innerHTML = '<div class="viz-body"></div>'; el.firstChild.append(C);
  const intro = () => { C.innerHTML = '<p>Unos objetos los <b>verás</b> en dibujo; otros solo se nombrarán y tendrás que <b>imaginarlos</b> con detalle. Después, di de dónde viene cada uno.</p><button type="button" class="btn accent" id="go">▶ Empezar</button>'; C.querySelector('#go').addEventListener('click', estudio); };
  const estudio = () => {
    const sel = shuffle(OBJ); est = sel.slice(0, 10).map((o, i) => [...o, i % 2 ? 'I' : 'V']); prueba = shuffle([...est, ...sel.slice(10, 15).map(o => [...o, 'N'])]); res = [];
    shuffle(est).forEach((o, i) => T.after(300 + i * 2600, () => { C.innerHTML = o[2] === 'V' ? `<div style="text-align:center;font-size:5rem;padding:10px;border-radius:12px;background:var(--paper-2)">${o[0]}</div>` : big(`Imagina ${o[1]} con todo detalle…`); }));
    T.after(300 + est.length * 2600, () => { C.innerHTML = '<p>Fin del estudio.</p>'; k = 0; nextBtn(C, 'Empezar la prueba', test); });
  };
  const test = () => {
    if (k >= prueba.length) return fin();
    const o = prueba[k];
    C.innerHTML = `<div style="font-weight:700;color:var(--muted)">${k + 1}/${prueba.length}</div>${big(o[1])}<div class="ctrls" style="justify-content:center"><button type="button" class="btn" data-f="V">Lo vi</button><button type="button" class="btn" data-f="I">Lo imaginé</button><button type="button" class="btn" data-f="N">Nuevo</button></div>`;
    C.querySelector('[data-f]').focus();
    C.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => { res.push([o[2], b.dataset.f]); k++; test(); }));
  };
  const fin = () => {
    const c = (a, b) => res.filter(r => r[0] === a && r[1] === b).length;
    C.innerHTML = `<div class="readout"><div><div class="v">${c('V', 'V') + c('I', 'I')}/10</div><div class="l">fuente correcta</div></div><div><div class="v">${c('I', 'V')}</div><div class="l">imaginado → "lo vi"</div></div><div><div class="v">${c('V', 'I')}</div><div class="l">visto → "lo imaginé"</div></div><div><div class="v">${c('N', 'V') + c('N', 'I')}</div><div class="l">nuevos que creíste conocer</div></div></div>
      <div class="results"><div class="insight">Lo vivido suele traer más detalle <b>perceptivo</b>; lo imaginado, más marcas de <b>esfuerzo</b> mental. Confundirlos es un fallo de <b>monitorización de la fuente</b> (prefrontal dorsolateral y ventrolateral), como la criptomnesia.</div></div>`;
    nextBtn(C, 'Otra vez', intro);
  };
  intro();
  return () => T.clear();
}
