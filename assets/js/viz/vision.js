// Interactivos del Tema 4 de APM (Parte III: sistemas sensoriales y sistema visual).
// Solo tokens CSS; todo con <button>/<input> o puntero + teclado. Cada uno devuelve su cleanup.
import { esc, shuffle, clamp, mean, sleep, pick } from '../util.js';

const seg = (opts, cur, attr = 'data-k') => `<div class="seg" role="group">${opts.map(([k, l]) => `<button type="button" ${attr}="${k}" aria-pressed="${String(k) === String(cur)}">${l}</button>`).join('')}</div>`;
const press = (el, attr, k) => el.querySelectorAll(`[${attr}]`).forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute(attr) === String(k))));
const nota = t => `<p style="font-size:.8rem;color:var(--muted);margin:10px 0 0">${t}</p>`;
const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const ms = v => Math.round(v) + ' ms';

function visLoop(el, fn) {
  let raf = null, vis = false, t0 = performance.now();
  const f = now => { fn((now - t0) / 1000); raf = vis ? requestAnimationFrame(f) : null; };
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(f); });
  io.observe(el);
  return { stop() { io.disconnect(); cancelAnimationFrame(raf); raf = null; vis = false; } };
}
function keys(map, cleanups) {
  const on = e => {
    if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName)) return;
    const f = map[e.key] || map[e.code]; if (f && f() === true) e.preventDefault();
  };
  addEventListener('keydown', on); cleanups.push(() => removeEventListener('keydown', on));
}

// ============================================================ 3.1 · TRANSDUCCIÓN Y CÓDIGO
const MODS = [
  ['vista', '👁️ Vista', 'fotones', 'fotorreceptores (retina)'],
  ['oido', '👂 Oído', 'ondas mecánicas', 'mecanorreceptores (oído)'],
  ['tacto', '✋ Tacto', 'presión y vibración', 'mecanorreceptores (piel)'],
  ['olfato', '👃 Olfato', 'moléculas químicas', 'quimiorreceptores'],
  ['calor', '🌡️ Temperatura', 'cambios térmicos', 'termorreceptores'],
];
export function transduccion(el) {
  let m = 0, pulso = false, spikes = [];
  const UMB = [.08, .25, .45, .65, .82];
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg(MODS.map((x, i) => [i, x[1]]), 0)}</div>
    <div class="ctrls"><div class="slider"><label for="i">Intensidad del estímulo <output id="io"></output></label><input id="i" type="range" min="0" max="1" step=".01" value=".35"></div>
      <button type="button" class="btn sm" id="pu" aria-pressed="false">Estímulo breve (pulso)</button></div>
    <svg viewBox="0 0 600 270" class="chart big grande" role="img" aria-label="Estímulo, receptor y trenes de impulsos de cinco fibras"><g id="g"></g></svg>
    <div class="results"><div class="readout" id="r"></div><div class="insight" id="t" style="margin-top:10px"></div></div>
    ${nota('Esquema ilustrativo: los umbrales y las tasas no son datos reales.')}</div>`;
  const G = el.querySelector('#g'), I = el.querySelector('#i');
  let lastT = 0;
  const on = t => !pulso || (t % 3) < .8;
  const draw = t => {
    const v = +I.value, dt = Math.min(.05, t - lastT); lastT = t;
    UMB.forEach((u, k) => { const rate = on(t) && v > u ? (v - u) * 28 : 0; if (Math.random() < rate * dt) spikes.push({ k, t }); });
    spikes = spikes.filter(s => t - s.t < 2.5);
    const x0 = 230, W = 350;
    let s = `<text x="20" y="30" style="font-weight:700;fill:var(--ink-2)">${MODS[m][2]}</text>`;
    const a = on(t) ? v : 0;
    for (let k = 0; k < 6; k++) { const y = 60 + k * 30; s += `<path d="M20 ${y} q 15 ${-10 * a} 30 0 t 30 0 t 30 0" fill="none" stroke="var(--sensa)" stroke-width="${1 + a * 4}" opacity="${.2 + .8 * a}"/>`; }
    s += `<rect x="125" y="45" width="70" height="170" rx="16" fill="var(--sensa-tint)" stroke="var(--sensa)" stroke-width="2"/><text x="160" y="240" text-anchor="middle" style="font-size:13px;fill:var(--muted)">receptor</text><text x="160" y="135" text-anchor="middle" style="font-size:14px;font-weight:700;fill:var(--sensa-ink)">⚡</text>`;
    UMB.forEach((u, k) => { const y = 52 + k * 38; const act = on(t) && v > u; s += `<line x1="195" y1="${130}" x2="${x0}" y2="${y}" stroke="${act ? 'var(--sensa)' : 'var(--line)'}" stroke-width="2"/><line x1="${x0}" y1="${y}" x2="${x0 + W}" y2="${y}" stroke="var(--line)" stroke-width="1"/><text x="${x0 + W}" y="${y - 6}" text-anchor="end" style="font-size:12px;fill:var(--muted)">fibra ${k + 1}</text>`; });
    spikes.forEach(sp => { const x = x0 + (t - sp.t) / 2.5 * W, y = 52 + sp.k * 38; s += `<line x1="${x}" y1="${y - 13}" x2="${x}" y2="${y + 4}" stroke="var(--accent)" stroke-width="3"/>`; });
    G.innerHTML = s;
  };
  const text = () => {
    const v = +I.value, rec = UMB.filter(u => v > u).length;
    el.querySelector('#io').textContent = Math.round(v * 100) + ' %';
    el.querySelector('#r').innerHTML = `<div><div class="v">${rec}/5</div><div class="l">fibras reclutadas</div></div><div><div class="v">${MODS[m][3].split(' (')[0]}</div><div class="l">receptor</div></div>`;
    el.querySelector('#t').innerHTML = `La energía (${MODS[m][2]}) se <b>transduce</b> en impulsos: el mismo <b>código neural común</b> para todos los sentidos. Al subir la intensidad, cada fibra dispara <b>más rápido</b> (tasa de descarga) y se suman <b>más fibras</b> (reclutamiento). ${pulso ? 'Con el pulso, la <b>duración</b> se lee en el <b>patrón temporal</b>: los disparos empiezan y acaban con el estímulo.' : 'Prueba el estímulo breve para ver cómo se codifica la duración.'}`;
  };
  I.addEventListener('input', text);
  el.addEventListener('click', e => {
    const k = e.target.closest('[data-k]'); if (k) { m = +k.dataset.k; press(el, 'data-k', m); text(); }
    if (e.target.closest('#pu')) { pulso = !pulso; el.querySelector('#pu').setAttribute('aria-pressed', String(pulso)); text(); }
  });
  const lp = visLoop(el, t => draw(t));
  text(); draw(0);
  return () => lp.stop();
}

// ============================================================ 3.2 · INHIBICIÓN LATERAL EN LA RETINA
export function inhibicionRetina(el) {
  let inh = true;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><button type="button" class="btn sm accent" id="in" aria-pressed="true">Inhibición lateral: activada</button>
      <div class="slider"><label for="k">Fuerza de la inhibición <output id="ko"></output></label><input id="k" type="range" min="0" max=".9" step=".05" value=".6"></div></div>
    <svg viewBox="0 0 600 280" class="chart big grande" role="img" aria-label="Fila de fotorreceptores ante un borde de luz y su respuesta"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const G = el.querySelector('#g'), K = el.querySelector('#k');
  const N = 22;
  const draw = () => {
    const k = inh ? +K.value : 0;
    const inp = Array.from({ length: N }, (_, i) => i < N / 2 ? .25 : .85);
    const out = inp.map((v, i) => clamp(v - k * ((inp[i - 1] ?? v) + (inp[i + 1] ?? v)) / 2 + k * .55, 0, 1.1));
    const X = i => 40 + i * 24.5;
    let s = `<text x="20" y="22" style="font-size:14px;fill:var(--muted)">luz que llega</text>`;
    inp.forEach((v, i) => { const c = Math.round(v * 230 + 15); s += `<rect x="${X(i)}" y="30" width="22" height="40" rx="4" fill="rgb(${c},${c},${c})"/>`; });
    s += `<text x="20" y="98" style="font-size:14px;fill:var(--muted)">fotorreceptores ${inh ? '(con células horizontales)' : ''}</text>`;
    inp.forEach((v, i) => { s += `<circle cx="${X(i) + 11}" cy="118" r="9" fill="var(--vision)" opacity="${.3 + .7 * v}"/>`; if (inh && i < N - 1) s += `<path d="M${X(i) + 18} 130 q 6 8 12 0" fill="none" stroke="var(--teoria)" stroke-width="2"/>`; });
    s += `<text x="20" y="160" style="font-size:14px;fill:var(--muted)">respuesta que sale</text><line class="axis" x1="40" x2="580" y1="268" y2="268"/>`;
    let d = ''; out.forEach((v, i) => { d += (i ? 'L' : 'M') + (X(i) + 11) + ' ' + (268 - v * 90); }); s += `<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="4"/>`;
    let d0 = ''; inp.forEach((v, i) => { d0 += (i ? 'L' : 'M') + (X(i) + 11) + ' ' + (268 - v * 90); }); s += `<path d="${d0}" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 6"/>`;
    G.innerHTML = s;
    el.querySelector('#ko').textContent = Math.round(+K.value * 100) + ' %';
    el.querySelector('#t').innerHTML = inh ? 'Justo en el <b>borde</b>, el lado claro sube y el oscuro baja: la respuesta <b>exagera el contraste</b> (línea de color frente a la discontinua). Cada fotorreceptor muy estimulado <b>inhibe a sus vecinos</b> a través de las <b>células horizontales</b>. La misma idea explica las manchas de la cuadrícula de Hermann.' : 'Sin inhibición lateral, la respuesta copia la luz: el borde no se realza.';
  };
  el.querySelector('#in').addEventListener('click', e => { inh = !inh; e.currentTarget.setAttribute('aria-pressed', String(inh)); e.currentTarget.textContent = 'Inhibición lateral: ' + (inh ? 'activada' : 'desactivada'); draw(); });
  K.addEventListener('input', draw); draw();
}

// ============================================================ 3.2 · QUIASMA ÓPTICO
export function quiasma(el) {
  let campo = 'D';
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['I', 'Estímulo en el campo visual izquierdo'], ['D', 'Estímulo en el campo visual derecho']], campo)}</div>
    <svg viewBox="0 0 600 380" class="chart big grande" role="img" aria-label="Vías visuales vistas desde arriba: campos, ojos, quiasma, NGL y corteza"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const G = el.querySelector('#g');
  // ojos en x=220 y x=380, y=90; quiasma en 300,170; NGL en 230/370, 250; V1 en 210/390, 350
  const P = {
    // hemirretina: [ojo, lado] → ruta
    'Lt': [[195, 100], [215, 135], [235, 175], [228, 250], [215, 345]], // ojo izq., temporal (izquierda) → hemisferio izq.
    'Ln': [[240, 100], [270, 140], [300, 170], [330, 200], [372, 250], [388, 345]], // ojo izq., nasal → cruza a derecho
    'Rn': [[360, 100], [330, 140], [300, 170], [270, 200], [228, 250], [212, 345]], // ojo dcho., nasal → cruza a izquierdo
    'Rt': [[405, 100], [385, 135], [365, 175], [372, 250], [385, 345]],
  };
  const path = pts => 'M' + pts.map(p => p.join(' ')).join(' L');
  const along = (pts, u) => { const L = []; let tot = 0; for (let i = 0; i < pts.length - 1; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); L.push(l); tot += l; } let d = u * tot; for (let i = 0; i < L.length; i++) { if (d <= L[i]) { const r = d / L[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * r, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * r]; } d -= L[i]; } return pts[pts.length - 1]; };
  const draw = t => {
    const act = campo === 'D' ? ['Lt', 'Rn'] : ['Ln', 'Rt'];
    const cI = 'var(--teoria)', cD = 'var(--vision)', col = campo === 'D' ? cD : cI;
    let s = `<rect x="20" y="10" width="270" height="40" rx="10" fill="${cI}" opacity="${campo === 'I' ? .9 : .2}"/><text x="155" y="37" text-anchor="middle" style="font-weight:700;fill:var(--paper)">campo visual izquierdo</text>
      <rect x="310" y="10" width="270" height="40" rx="10" fill="${cD}" opacity="${campo === 'D' ? .9 : .2}"/><text x="445" y="37" text-anchor="middle" style="font-weight:700;fill:var(--paper)">campo visual derecho</text>`;
    // ojos
    [[218, 'Ojo izq.'], [382, 'Ojo dcho.']].forEach(([x, n]) => { s += `<circle cx="${x}" cy="92" r="28" fill="var(--card)" stroke="var(--ink-2)" stroke-width="3"/><path d="M${x - 24} 104 A 28 28 0 0 0 ${x + 24} 104" fill="none" stroke="var(--line-2)" stroke-width="6"/><text x="${x + (x < 300 ? -40 : 40)}" y="80" text-anchor="${x < 300 ? 'end' : 'start'}" style="font-size:14px;fill:var(--muted)">${n}</text>`; });
    s += `<text x="300" y="120" text-anchor="middle" style="font-size:12px;fill:var(--muted)">nasal · nasal</text>`;
    Object.entries(P).forEach(([k, pts]) => { const a = act.includes(k); s += `<path d="${path(pts)}" fill="none" stroke="${a ? col : 'var(--line-2)'}" stroke-width="${a ? 5 : 3}" opacity="${a ? 1 : .6}"/>`; });
    s += `<ellipse cx="300" cy="170" rx="34" ry="14" fill="var(--paper-3)" stroke="var(--ink-2)"/><text x="345" y="175" style="font-size:14px;font-weight:700;fill:var(--ink-2)">quiasma</text>`;
    [[228, 250], [372, 250]].forEach(([x, y]) => { s += `<rect x="${x - 26}" y="${y - 12}" width="52" height="24" rx="12" fill="var(--paper-3)" stroke="var(--ink-2)"/><text x="${x}" y="${y + 5}" text-anchor="middle" style="font-size:13px;font-weight:700;fill:var(--ink-2)">NGL</text>`; });
    [[212, 'V1 izquierda'], [388, 'V1 derecha']].forEach(([x, n]) => { const on = (campo === 'D') === (x < 300); s += `<rect x="${x - 70}" y="335" width="140" height="34" rx="10" fill="${on ? col : 'var(--paper-3)'}" opacity="${on ? .9 : 1}"/><text x="${x}" y="357" text-anchor="middle" style="font-weight:700;fill:${on ? 'var(--paper)' : 'var(--muted)'}">${n}</text>`; });
    if (!RM()) act.forEach((k, j) => { const p = along(P[k], ((t * .35) + j * .5) % 1); s += `<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="${col}" stroke="var(--card)" stroke-width="2"/>`; });
    G.innerHTML = s;
  };
  const text = () => {
    el.querySelector('#t').innerHTML = campo === 'D' ? 'La luz del <b>campo visual derecho</b> cae en la mitad <b>izquierda</b> de cada retina: la <b>temporal</b> del ojo izquierdo (no cruza) y la <b>nasal</b> del ojo derecho (cruza en el quiasma). Las dos llegan al <b>hemisferio izquierdo</b>, pasando por el NGL.' : 'La luz del <b>campo visual izquierdo</b> cae en la mitad <b>derecha</b> de cada retina: la <b>nasal</b> del ojo izquierdo (cruza) y la <b>temporal</b> del ojo derecho (no cruza). Las dos llegan al <b>hemisferio derecho</b>.';
    press(el, 'data-k', campo);
  };
  el.addEventListener('click', e => { const k = e.target.closest('[data-k]'); if (k) { campo = k.dataset.k; text(); draw(0); } });
  const lp = visLoop(el, t => draw(t));
  text(); draw(0);
  return () => lp.stop();
}

// ============================================================ 3.2 · RIVALIDAD BINOCULAR
export function rivalidad(el) {
  let modo = 'rival', dom = 0, next = 2.5, last = 0;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['rival', 'Lo que pasa: rivalidad'], ['fusion', 'Lo que NO pasa: fusión']], modo)}</div>
    <svg viewBox="0 0 600 240" class="chart big grande" role="img" aria-label="Imagen de cada ojo y experiencia resultante"><defs>
      <pattern id="rv1" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="8" height="16" fill="var(--vision)"/></pattern>
      <pattern id="rv2" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="8" fill="var(--teoria)"/></pattern></defs><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const G = el.querySelector('#g');
  const draw = t => {
    if (modo === 'rival' && t - last > next) { last = t; dom = 1 - dom; next = 1.8 + Math.random() * 2.2; }
    const mix = modo === 'fusion' ? .5 : clamp((t - last) / .5, 0, 1);
    const a1 = modo === 'fusion' ? .5 : dom === 0 ? mix : 1 - mix;
    G.innerHTML = `<text x="80" y="24" text-anchor="middle" style="font-weight:700;fill:var(--ink-2)">ojo izquierdo</text><circle cx="80" cy="110" r="64" fill="url(#rv1)" stroke="var(--line-2)" stroke-width="3"/>
      <text x="520" y="24" text-anchor="middle" style="font-weight:700;fill:var(--ink-2)">ojo derecho</text><circle cx="520" cy="110" r="64" fill="url(#rv2)" stroke="var(--line-2)" stroke-width="3"/>
      <path d="M150 110 L215 110 M450 110 L385 110" stroke="var(--line-2)" stroke-width="3" stroke-dasharray="6 6"/>
      <text x="300" y="24" text-anchor="middle" style="font-weight:700;fill:var(--ink)">lo que ves</text>
      <circle cx="300" cy="115" r="82" fill="var(--card)" stroke="var(--ink-2)" stroke-width="3"/><circle cx="300" cy="115" r="78" fill="url(#rv1)" opacity="${a1}"/><circle cx="300" cy="115" r="78" fill="url(#rv2)" opacity="${1 - a1}"/>
      <text x="300" y="225" text-anchor="middle" style="font-size:15px;fill:var(--muted)">${modo === 'fusion' ? 'mezcla (no ocurre así)' : (a1 > .5 ? 'domina el ojo izquierdo' : 'domina el ojo derecho')}</text>`;
  };
  const text = () => { el.querySelector('#t').innerHTML = modo === 'rival' ? 'Cada ojo recibe una imagen distinta y, en vez de fusionarlas, la experiencia <b>alterna</b>: una se "enciende" mientras la otra se "apaga". La entrada sensorial no cambia; cambia lo que <b>selecciona</b> el cerebro. El <b>NGL</b> participa activamente en este fenómeno.' : 'Si la visión fuera un calco de lo que entra por los ojos, veríamos una <b>mezcla</b> estable. No es lo que ocurre: por eso la rivalidad muestra mecanismos de <b>selección y atención</b>.'; press(el, 'data-k', modo); };
  el.addEventListener('click', e => { const k = e.target.closest('[data-k]'); if (k) { modo = k.dataset.k; text(); } });
  const lp = visLoop(el, t => draw(RM() ? (Math.floor(Date.now() / 3000) % 2 ? 3 : 3) : t));
  text(); draw(0);
  return () => lp.stop();
}

// ============================================================ 3.3 · CONOS Y CANALES OPONENTES
const PRES = [['Luz rojiza', [0, .15, .9]], ['Verdosa', [.05, .85, .55]], ['Azulada', [.9, .2, .1]], ['Amarillenta', [.05, .8, .9]], ['Blanca', [.8, .8, .8]]];
export function conos(el) {
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls" style="gap:6px">${PRES.map((p, i) => `<button type="button" class="btn sm" data-p="${i}">${p[0]}</button>`).join('')}</div>
    <div class="ctrls">${[['S', 'Conos S (corta, azuladas)', '#3b6fd8'], ['M', 'Conos M (media, verdosas)', '#2e9a52'], ['L', 'Conos L (larga, rojizas)', '#d2453a']].map(([k, n, c], i) => `<div class="slider"><label for="c${k}" style="color:${c}">${n} <output id="o${k}"></output></label><input id="c${k}" type="range" min="0" max="1" step=".01" value="${[.2, .6, .8][i]}"></div>`).join('')}</div>
    <svg viewBox="0 0 600 250" class="chart big grande" role="img" aria-label="Muestra de color y respuesta de los canales oponentes"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('La muestra de color es una aproximación en pantalla. Los canales siguen las comparaciones del tema: rojo–verde = L frente a M; azul–amarillo = S frente a (L + M); luminancia = L + M.')}</div>`;
  const G = el.querySelector('#g'), [S, M, L] = ['S', 'M', 'L'].map(k => el.querySelector('#c' + k));
  const draw = () => {
    const s = +S.value, m = +M.value, l = +L.value;
    const rg = l - m, by = s - (l + m) / 2, lum = (l + m) / 2;
    const r = clamp(l * 1.1 - m * .15, 0, 1), g = clamp(m * 1.0 - l * .1 + .05, 0, 1), b = clamp(s * 1.05 - (l + m) * .05, 0, 1);
    const col = `rgb(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)})`;
    const bar = (y, v, a, bn, n) => { const c = 420, w = 140 * clamp(v, -1, 1); return `<text x="300" y="${y + 6}" style="font-weight:700;fill:var(--ink-2)">${n}</text><text x="${c - 150}" y="${y + 34}" text-anchor="end" style="font-size:13px;fill:var(--muted)">${bn}</text><text x="${c + 150}" y="${y + 34}" style="font-size:13px;fill:var(--muted)">${a}</text><rect x="${c - 140}" y="${y + 18}" width="280" height="22" rx="11" fill="var(--paper-3)"/><rect x="${w >= 0 ? c : c + w}" y="${y + 18}" width="${Math.abs(w)}" height="22" rx="4" fill="var(--accent)"/><line x1="${c}" x2="${c}" y1="${y + 14}" y2="${y + 44}" stroke="var(--ink-2)" stroke-width="2"/>`; };
    G.innerHTML = `<rect x="20" y="30" width="200" height="190" rx="20" fill="${col}" stroke="var(--line-2)" stroke-width="2"/><text x="120" y="244" text-anchor="middle" style="font-size:13px;fill:var(--muted)">color aproximado</text>
      ${bar(6, rg, 'rojo', 'verde', 'Rojo–verde (L vs M)')}${bar(86, by, 'azul', 'amarillo', 'Azul–amarillo (S vs L+M)')}${bar(166, lum * 2 - 1, 'claro', 'oscuro', 'Luminancia (L + M)')}`;
    ['S', 'M', 'L'].forEach((k, i) => { el.querySelector('#o' + k).textContent = Math.round([s, m, l][i] * 100) + ' %'; });
    const pol = (v, a, b) => Math.abs(v) < .12 ? 'neutro' : v > 0 ? a : b;
    el.querySelector('#t').innerHTML = `<b>Teoría tricromática:</b> el color sale de la <b>combinación relativa</b> de los tres conos. <b>Procesos oponentes:</b> el NGL lo recodifica en pares que se inhiben. Ahora el canal rojo–verde marca <b>${pol(rg, 'rojo', 'verde')}</b> y el azul–amarillo, <b>${pol(by, 'azul', 'amarillo')}</b>. Un canal no puede marcar sus dos polos a la vez: por eso no existe un "rojo verdoso".`;
  };
  [S, M, L].forEach(i => i.addEventListener('input', draw));
  el.addEventListener('click', e => { const p = e.target.closest('[data-p]'); if (p) { const v = PRES[+p.dataset.p][1]; S.value = v[0]; M.value = v[1]; L.value = v[2]; draw(); } });
  draw();
}

// ============================================================ 3.3 · POSIMAGEN
const POS = [
  { n: 'rojo', c: '#d8282a', ok: 'verde' }, { n: 'verde', c: '#1d9a3a', ok: 'rojo' },
  { n: 'amarillo', c: '#f2cc12', ok: 'azul' }, { n: 'azul', c: '#2350d8', ok: 'amarillo' },
];
export function posimagen(el) {
  let timer = null, seg0 = 20, cur = null;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><div class="slider"><label for="s">Segundos mirando <output id="so"></output></label><input id="s" type="range" min="10" max="30" step="1" value="20"></div></div>
    <div class="arena light" id="ar" style="background:#fff;color:#16120d"></div>
    <div class="ctrls" id="op" style="justify-content:center"></div>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const AR = el.querySelector('#ar'), OP = el.querySelector('#op'), T = el.querySelector('#t'), S = el.querySelector('#s');
  const fig = c => `<svg viewBox="0 0 300 200" style="width:min(80%,360px)"><path d="M150 40 L180 100 L245 108 L196 150 L210 195 L150 168 L90 195 L104 150 L55 108 L120 100 Z" fill="${c}"/><circle cx="150" cy="122" r="5" fill="#16120d"/></svg>`;
  const idle = () => { AR.innerHTML = `<div class="msg"><h4>Fija la vista en el punto negro</h4><p>Durante la cuenta atrás, mira <b>solo el punto</b>, sin mover los ojos. Cuando la figura desaparezca, sigue mirando el mismo sitio.</p><button type="button" class="btn" data-go>Empezar</button></div>`; OP.innerHTML = ''; T.innerHTML = 'Funciona mejor con el brillo de la pantalla alto.'; };
  const go = () => {
    clearInterval(timer); cur = pick(POS); let n = +S.value;
    const tick = () => { AR.innerHTML = `<div style="display:grid;place-items:center;gap:6px">${fig(cur.c)}<div style="font:700 .9rem var(--f-mono);color:#555">${n}</div></div>`; };
    tick();
    timer = setInterval(() => { n--; if (n > 0) { tick(); return; } clearInterval(timer); AR.innerHTML = `<svg viewBox="0 0 300 200" style="width:min(80%,360px)"><circle cx="150" cy="122" r="5" fill="#16120d"/></svg>`; T.innerHTML = 'Sigue mirando el punto… ¿de qué color ves la estrella fantasma?'; OP.innerHTML = ['rojo', 'verde', 'amarillo', 'azul'].map(c => `<button type="button" class="btn sm" data-a="${c}">${c}</button>`).join('') + `<button type="button" class="btn sm" data-a="nada">no veo nada</button>`; }, 1000);
  };
  el.addEventListener('click', e => {
    if (e.target.closest('[data-go]')) go();
    const a = e.target.closest('[data-a]'); if (a && cur) {
      const v = a.dataset.a;
      T.innerHTML = `${v === cur.ok ? '¡Eso es!' : v === 'nada' ? 'A veces cuesta: prueba más segundos y sin mover los ojos.' : `Lo esperable era <b>${cur.ok}</b>.`} Tras mirar el <b>${cur.n}</b>, aparece su <b>complementario</b> (${cur.ok}). Es la teoría de los <b>procesos oponentes</b> (Hering): el canal ${cur.n === 'rojo' || cur.n === 'verde' ? 'rojo–verde' : 'azul–amarillo'} se "cansa" de un polo y, al quitar el estímulo, rebota hacia el otro.`;
      OP.innerHTML = '<button type="button" class="btn sm" data-go>Otra vez</button>'; cur = null;
    }
  });
  S.addEventListener('input', () => { el.querySelector('#so').textContent = S.value + ' s'; });
  el.querySelector('#so').textContent = S.value + ' s';
  idle();
  return () => clearInterval(timer);
}

// ============================================================ 3.3 · CONTRASTE DE COLOR
const FONDOS = [['Claro / oscuro', '#f0ece4', '#2a2622'], ['Amarillo / azul', '#e9c531', '#2f4fb0'], ['Rojo / verde', '#c8433a', '#3d9a5b']];
export function contrasteColor(el) {
  let f = 0, puente = false;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg(FONDOS.map((x, i) => [i, x[0]]), 0)}<button type="button" class="btn sm" id="pu" aria-pressed="false">Unir los dos cuadrados</button></div>
    <svg viewBox="0 0 600 240" class="chart" role="img" aria-label="Dos cuadrados del mismo color sobre fondos distintos" style="border-radius:12px"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const G = el.querySelector('#g'), MID = '#8f8a6e';
  const draw = () => {
    const [, a, b] = FONDOS[f];
    G.innerHTML = `<rect x="0" y="0" width="300" height="240" fill="${a}"/><rect x="300" y="0" width="300" height="240" fill="${b}"/>
      <rect x="100" y="70" width="100" height="100" fill="${MID}"/><rect x="400" y="70" width="100" height="100" fill="${MID}"/>${puente ? `<rect x="150" y="110" width="300" height="20" fill="${MID}"/>` : ''}`;
    press(el, 'data-k', f);
    el.querySelector('#t').innerHTML = puente ? 'Unidos por una franja del mismo color, ya se nota que son <b>idénticos</b>. El color percibido depende del <b>entorno</b>: es el <b>contraste de color</b>.' : 'Los dos cuadrados centrales son <b>exactamente del mismo color</b>, pero cada fondo los "empuja" hacia el lado contrario. Únelos para comprobarlo.';
  };
  el.addEventListener('click', e => { const k = e.target.closest('[data-k]'); if (k) { f = +k.dataset.k; draw(); } });
  el.querySelector('#pu').addEventListener('click', e => { puente = !puente; e.currentTarget.setAttribute('aria-pressed', String(puente)); draw(); });
  draw();
}

// ============================================================ 3.4 · MOVIMIENTO (MT) Y AKINETOPSIA
export function movimientoMT(el) {
  let coh = .3, akin = false, dir = 1, pts = [], lastDraw = 0, respondido = false, ok = 0, n = 0;
  const cleanups = [];
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><div class="slider"><label for="c">Coherencia (puntos que van juntos) <output id="co"></output></label><input id="c" type="range" min="0" max="1" step=".05" value=".3"></div>
      <button type="button" class="btn sm" id="ak" aria-pressed="false">Modo akinetopsia</button></div>
    <canvas id="cv" width="600" height="260" style="width:100%;height:auto;border-radius:12px;background:#121010;display:block" role="img" aria-label="Nube de puntos en movimiento"></canvas>
    <div class="respond"><button type="button" data-r="-1">◀ Van a la izquierda <kbd>←</kbd></button><button type="button" data-r="1">Van a la derecha ▶ <kbd>→</kbd></button></div>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const cv = el.querySelector('#cv'), ctx = cv.getContext('2d'), C = el.querySelector('#c'), T = el.querySelector('#t');
  const reset = () => { dir = Math.random() < .5 ? -1 : 1; respondido = false; pts = Array.from({ length: 160 }, () => ({ x: Math.random() * 600, y: Math.random() * 260, a: Math.random() * Math.PI * 2, c: Math.random() < coh })); };
  const step = dt => pts.forEach(p => { if (p.c) p.x += dir * 90 * dt; else { p.x += Math.cos(p.a) * 90 * dt; p.y += Math.sin(p.a) * 90 * dt; if (Math.random() < .03) p.a = Math.random() * Math.PI * 2; } p.x = (p.x + 600) % 600; p.y = (p.y + 260) % 260; });
  const paint = () => { ctx.fillStyle = '#121010'; ctx.fillRect(0, 0, 600, 260); ctx.fillStyle = '#f4eee2'; pts.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 3.2, 0, 7); ctx.fill(); }); };
  let prev = 0;
  const lp = visLoop(el, t => {
    const dt = Math.min(.05, t - prev); prev = t; if (!RM()) step(dt);
    if (!akin || t - lastDraw > .7) { paint(); lastDraw = t; }
  });
  const text = () => {
    el.querySelector('#co').textContent = Math.round(coh * 100) + ' %';
    T.innerHTML = akin ? 'Así sería con <b>akinetopsia</b> (lesión <b>bilateral</b> de MT): el movimiento no fluye, el mundo salta de una <b>imagen fija</b> a otra. Imagina cruzar una calle o servir agua así.' : `${n ? `Aciertos: <b>${ok}/${n}</b>. ` : ''}Cada punto por separado se mueve un poco; con suficiente <b>coherencia</b> ves una <b>dirección global</b>. Integrar muchas señales locales en un movimiento global es justo lo que hacen las neuronas de <b>MT/V5</b>, con campos receptivos amplios.`;
  };
  const resp = r => { if (respondido) return; respondido = true; n++; ok += r === dir; T.innerHTML = `${r === dir ? '¡Bien!' : 'No: iban hacia el otro lado.'} Aciertos: <b>${ok}/${n}</b>. Baja la coherencia para buscar tu límite.`; setTimeout(() => { reset(); }, 700); };
  C.addEventListener('input', () => { coh = +C.value; reset(); text(); });
  el.querySelector('#ak').addEventListener('click', e => { akin = !akin; e.currentTarget.setAttribute('aria-pressed', String(akin)); text(); });
  el.addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) resp(+b.dataset.r); });
  keys({ ArrowLeft: () => { if (!respondido) { resp(-1); return true; } }, ArrowRight: () => { if (!respondido) { resp(1); return true; } } }, cleanups);
  reset(); paint(); text();
  return () => { lp.stop(); cleanups.forEach(f => f()); };
}

// ============================================================ 3.5 · SIGUE LA MIRADA
export function mirada(el) {
  let running = false, cur = null, t0 = 0;
  const data = { c: [], i: [] }, cleanups = [];
  el.innerHTML = `<div class="viz-body">
    <div class="arena" id="ar"></div>
    <div class="respond"><button type="button" data-r="L">◀ Izquierda <kbd>←</kbd></button><button type="button" data-r="R">Derecha ▶ <kbd>→</kbd></button></div>
    <div class="results" id="res"></div>
    ${nota('La mirada <b>no predice</b> dónde saldrá la estrella (acierta la mitad de las veces). Tiempos reales tuyos con pocos ensayos: es una demostración, no una medida.')}</div>`;
  const AR = el.querySelector('#ar');
  const cara = (g, star) => `<svg viewBox="0 0 600 300" style="width:100%;height:100%"><circle cx="300" cy="150" r="80" fill="none" stroke="#f4eee2" stroke-width="5"/>
    ${[268, 332].map(x => `<ellipse cx="${x}" cy="135" rx="20" ry="13" fill="#f4eee2"/><circle cx="${x + (g === 'L' ? -9 : g === 'R' ? 9 : 0)}" cy="135" r="7.5" fill="#121010"/>`).join('')}
    <path d="M270 190 Q300 205 330 190" fill="none" stroke="#f4eee2" stroke-width="5"/>
    ${star ? `<text x="${star === 'L' ? 90 : 510}" y="166" text-anchor="middle" style="font:700 52px var(--f-body);fill:#E39A2D">★</text>` : ''}</svg>`;
  const intro = () => { AR.innerHTML = `<div class="msg"><h4>Sigue (o no) la mirada</h4><p>Aparecerá una cara que mira a un lado. Después saldrá una ★ a la izquierda o a la derecha: pulsa su lado lo antes posible.</p><button type="button" class="btn" data-go>Empezar (16 ensayos)</button></div>`; };
  const show = () => {
    const out = a => a.length ? ms(mean(a)) : '—';
    const dif = data.c.length && data.i.length ? mean(data.i) - mean(data.c) : null;
    el.querySelector('#res').innerHTML = `<div class="readout"><div><div class="v">${out(data.c)}</div><div class="l">la mirada señalaba la estrella</div></div><div><div class="v">${out(data.i)}</div><div class="l">miraba al otro lado</div></div></div>${dif != null ? `<div class="insight" style="margin-top:10px">${dif > 0 ? `Has tardado <b>${ms(dif)} más</b> cuando la cara miraba al lado contrario.` : 'Esta vez no ha salido diferencia (con pocos ensayos pasa).'} La dirección de la mirada ajena, procesada sobre todo en el <b>STS</b>, se integra con los circuitos atencionales y <b>redirige tu atención</b> aunque no te ayude: base de la cognición social temprana y de la <b>teoría de la mente</b>.</div>` : ''}`;
  };
  async function start() {
    if (running) return; running = true; data.c = []; data.i = [];
    const trials = shuffle(Array.from({ length: 16 }, (_, k) => ({ g: k % 2 ? 'L' : 'R', s: k % 4 < 2 ? 'L' : 'R' })));
    for (const tr of trials) {
      if (!running) return;
      AR.innerHTML = cara(null); await sleep(600 + Math.random() * 400); if (!running) return;
      AR.innerHTML = cara(tr.g); await sleep(300); if (!running) return;
      AR.innerHTML = cara(tr.g, tr.s); cur = tr; t0 = performance.now();
      const ok = await new Promise(res => { cur.res = res; setTimeout(() => res(null), 2000); });
      if (ok != null) (tr.g === tr.s ? data.c : data.i).push(ok);
      cur = null; show();
    }
    running = false; AR.innerHTML = `<div class="msg"><h4>¡Hecho!</h4><button type="button" class="btn" data-go>Repetir</button></div>`;
  }
  const resp = side => { if (!cur?.res) return false; const rt = performance.now() - t0; cur.res(side === cur.s ? rt : null); cur.res = null; return true; };
  keys({ ArrowLeft: () => resp('L'), ArrowRight: () => resp('R') }, cleanups);
  el.addEventListener('click', e => { if (e.target.closest('[data-go]')) start(); const b = e.target.closest('[data-r]'); if (b) resp(b.dataset.r); });
  intro();
  return () => { running = false; cleanups.forEach(f => f()); };
}

// ============================================================ 3.6 · LESIONES: AGNOSIA VS. ATAXIA
export function viasLesion(el) {
  let les = 'no', tarea = null, t0 = 0;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['no', 'Sin lesión'], ['ventral', 'Lesión ventral'], ['dorsal', 'Lesión dorsal']], les)}</div>
    <div class="ctrls"><button type="button" class="btn sm accent" data-t="que">"¿Qué es esto?"</button><button type="button" class="btn sm accent" data-t="coge">"Cógelo"</button></div>
    <svg viewBox="0 0 600 260" class="chart big grande" role="img" aria-label="Una persona ante una taza: reconocer y coger"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const G = el.querySelector('#g');
  const draw = t => {
    const u = tarea === 'coge' ? clamp((t - t0) / 1.6, 0, 1) : 0;
    const tx = 430, ty = 170;
    const fin = les === 'dorsal' ? [tx - 70, ty - 60] : [tx - 20, ty - 5];
    const wob = les === 'dorsal' ? Math.sin(u * 14) * 18 * u : 0;
    const hx = 190 + (fin[0] - 190) * u, hy = 150 + (fin[1] - 150) * u + wob;
    let s = `<rect x="0" y="205" width="600" height="55" fill="var(--paper-3)"/><rect x="330" y="200" width="240" height="10" rx="4" fill="var(--line-2)"/>
      <path d="M${tx - 28} ${ty - 30} L${tx - 24} ${ty + 30} L${tx + 24} ${ty + 30} L${tx + 28} ${ty - 30} Z" fill="var(--teoria)"/><path d="M${tx + 26} ${ty - 18} C ${tx + 55} ${ty - 18}, ${tx + 55} ${ty + 18}, ${tx + 24} ${ty + 18}" fill="none" stroke="var(--teoria)" stroke-width="8"/>
      <circle cx="110" cy="80" r="34" fill="var(--card)" stroke="var(--ink-2)" stroke-width="3"/><circle cx="124" cy="76" r="4" fill="var(--ink-2)"/><path d="M80 116 L80 205 M140 205 L80 205" stroke="var(--ink-2)" stroke-width="6" stroke-linecap="round"/>
      <path d="M90 140 Q 140 150 ${hx} ${hy}" fill="none" stroke="var(--ink-2)" stroke-width="7" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="11" fill="var(--vision)"/>`;
    if (tarea === 'que') { const r = les === 'ventral' ? '"Pues… no sé qué es."' : '"Una taza."'; s += `<rect x="150" y="18" width="230" height="44" rx="14" fill="var(--card)" stroke="var(--line-2)"/><text x="265" y="46" text-anchor="middle" style="font-weight:700;fill:var(--ink)">${r}</text>`; }
    G.innerHTML = s;
  };
  const text = () => {
    const T = {
      no: 'Sin lesión, las dos vías cooperan: la <b>ventral</b> dice qué es y la <b>dorsal</b> guía la mano.',
      ventral: 'Con lesión de la vía <b>ventral</b> (temporal inferior): <b>agnosia visual</b>. No reconoce la taza… pero la coge sin problema, porque la vía dorsal está intacta.',
      dorsal: 'Con lesión de la vía <b>dorsal</b> (parietal posterior): <b>ataxia óptica</b>. Sabe que es una taza, pero la mano no acierta: no puede coordinar la acción con la vista.',
    };
    el.querySelector('#t').innerHTML = T[les]; press(el, 'data-k', les);
  };
  el.addEventListener('click', e => {
    const k = e.target.closest('[data-k]'); if (k) { les = k.dataset.k; tarea = null; text(); draw(0); }
    const b = e.target.closest('[data-t]'); if (b) { tarea = b.dataset.t; t0 = performance.now() / 1000; draw(RM() ? t0 + 2 : t0); }
  });
  const lp = visLoop(el, () => { if (tarea === 'coge') draw(RM() ? t0 + 2 : performance.now() / 1000); });
  text(); draw(0);
  return () => lp.stop();
}
