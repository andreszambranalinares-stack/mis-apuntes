// Interactivos del Tema 5 de APM: audición, olfato, gusto, tacto, dolor, háptica e integración.
// Solo tokens CSS; todo con <button>/<input> o puntero + teclado. Cada uno devuelve su cleanup.
import { esc, shuffle, clamp } from '../util.js';

const seg = (opts, cur, attr = 'data-k') => `<div class="seg" role="group">${opts.map(([k, l]) => `<button type="button" ${attr}="${k}" aria-pressed="${String(k) === String(cur)}">${l}</button>`).join('')}</div>`;
const press = (el, attr, k) => el.querySelectorAll(`[${attr}]`).forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute(attr) === String(k))));
const nota = t => `<p style="font-size:.8rem;color:var(--muted);margin:10px 0 0">${t}</p>`;
const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function visLoop(el, fn) {
  let raf = null, vis = false; const t0 = performance.now();
  const f = now => { fn((now - t0) / 1000); raf = vis ? requestAnimationFrame(f) : null; };
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(f); });
  io.observe(el);
  return { stop() { io.disconnect(); cancelAnimationFrame(raf); raf = null; vis = false; } };
}
const now = () => performance.now() / 1000;

// ============================================================ 1 · ADAPTACIÓN LENTA / RÁPIDA
const REC_GEN = [['Adaptación lenta', 'L'], ['Adaptación rápida', 'R']];
const REC_PIEL = [['Meissner', 'R', 'superficial'], ['Merkel', 'L', 'superficial'], ['Pacini', 'R', 'profundo'], ['Ruffini', 'L', 'profundo']];
const ESTIM = [['presion', 'Presión mantenida'], ['vibL', 'Vibración lenta'], ['vibR', 'Vibración rápida'], ['estira', 'Estiramiento']];
export function adaptacion(el, props = {}) {
  const piel = props.modo === 'piel';
  const REC = piel ? REC_PIEL : REC_GEN;
  let on = false, tc = -9, est = 'presion', spikes = [], hist = [], last = 0;
  el.innerHTML = `<div class="viz-body">
    ${piel ? `<div class="ctrls">${seg(ESTIM, est)}</div>` : ''}
    <div class="ctrls"><button type="button" class="btn accent" id="b" aria-pressed="false">✋ Mantén pulsado para tocar</button></div>
    <svg viewBox="0 0 600 ${80 + REC.length * 50}" class="chart big grande" role="img" aria-label="Estímulo y disparos de cada receptor a lo largo del tiempo"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Esquema ilustrativo: las tasas de disparo no son datos reales. También puedes mantener pulsada la barra espaciadora con el botón enfocado.')}</div>`;
  const B = el.querySelector('#b'), G = el.querySelector('#g');
  const set = v => { if (v === on) return; on = v; tc = now(); B.setAttribute('aria-pressed', String(on)); };
  B.addEventListener('pointerdown', e => { e.preventDefault(); B.setPointerCapture?.(e.pointerId); set(true); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => B.addEventListener(ev, () => set(false)));
  B.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); set(true); } });
  B.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); set(false); } });
  const rate = (i, t) => {
    const tr = 42 * Math.exp(-(t - tc) / .12);
    if (!piel) return i === 0 ? (on ? 20 * (.75 + .25 * Math.exp(-(t - tc) / .6)) : 0) : tr;
    const n = REC[i][0];
    const T = { presion: { Meissner: tr * .9, Merkel: on ? 20 : 0, Pacini: tr, Ruffini: on ? 5 : 0 },
      vibL: { Meissner: (on ? 26 : 0) + tr * .3, Merkel: on ? 7 : 0, Pacini: on ? 6 : 0, Ruffini: 0 },
      vibR: { Meissner: on ? 5 : 0, Merkel: on ? 3 : 0, Pacini: (on ? 32 : 0) + tr * .3, Ruffini: 0 },
      estira: { Meissner: tr * .5, Merkel: on ? 5 : 0, Pacini: tr * .3, Ruffini: on ? 22 : 0 } };
    return T[est][n];
  };
  const W = 3, x0 = 150, X1 = 585;
  const draw = t => {
    const dt = Math.min(.05, t - last); last = t;
    hist.push([t, on]); hist = hist.filter(h => t - h[0] < W);
    REC.forEach((_, i) => { if (Math.random() < rate(i, now()) * dt) spikes.push({ i, t }); });
    spikes = spikes.filter(s => t - s.t < W);
    const X = tt => X1 - (t - tt) / W * (X1 - x0);
    let s = `<text x="10" y="45" style="font-size:calc(13px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">estímulo</text>`;
    let d = ''; const vib = piel && est.startsWith('vib');
    hist.forEach((h, k) => { const y = h[1] ? (vib ? 40 + Math.sin(h[0] * (est === 'vibR' ? 120 : 30)) * 10 : 28) : 58; d += (k ? 'L' : 'M') + X(h[0]).toFixed(1) + ' ' + y.toFixed(1); });
    s += `<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="3"/>`;
    REC.forEach((r, i) => {
      const y = 100 + i * 50;
      s += `<text x="10" y="${y + 4}" style="font-size:calc(13px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">${r[0]}</text>${piel ? `<text x="10" y="${y + 20}" style="font-size:calc(11px * var(--svgk, 1));fill:var(--muted)">${r[2]} · ${r[1] === 'L' ? 'lenta' : 'rápida'}</text>` : ''}<line x1="${x0}" x2="${X1}" y1="${y + 10}" y2="${y + 10}" stroke="var(--line)"/>`;
    });
    spikes.forEach(sp => { const x = X(sp.t), y = 100 + sp.i * 50; s += `<line x1="${x}" x2="${x}" y1="${y - 12}" y2="${y + 10}" stroke="${REC[sp.i][1] === 'L' ? 'var(--somato)' : 'var(--audic)'}" stroke-width="2.5"/>`; });
    G.innerHTML = s;
  };
  const text = () => {
    el.querySelector('#t').innerHTML = piel ? ({
      presion: 'Con <b>presión mantenida</b>, <b>Merkel</b> (lento) sigue disparando mientras dura; <b>Meissner</b> y <b>Pacini</b> (rápidos) solo marcan el <b>inicio y el final</b>.',
      vibL: 'La <b>vibración lenta</b> (de baja frecuencia) excita sobre todo a <b>Meissner</b>, superficial y rápido: deslizamientos y cambios sutiles del contacto.',
      vibR: 'La <b>vibración rápida</b> (de alta frecuencia) es cosa de <b>Pacini</b>, profundo y rápido: como el móvil vibrando en el bolsillo.',
      estira: 'El <b>estiramiento sostenido</b> de la piel lo señala <b>Ruffini</b>, profundo y lento: clave para controlar el agarre.',
    })[est] : 'Mantén el toque: el receptor de <b>adaptación lenta</b> sigue disparando mientras dura (informa de presencia e intensidad); el de <b>adaptación rápida</b> dispara al <b>empezar</b> y al <b>terminar</b>, y calla si el estímulo no cambia.';
  };
  el.addEventListener('click', e => { const k = e.target.closest('[data-k]'); if (k) { est = k.dataset.k; press(el, 'data-k', est); text(); } });
  const lp = visLoop(el, draw); text(); draw(0);
  return () => lp.stop();
}

// ============================================================ 2.1 · VIAJE DEL SONIDO
const OIDO = [
  ['Pabellón', 55, 'La <b>oreja</b> recoge las vibraciones del aire y las dirige hacia dentro.'],
  ['Conducto auditivo', 120, 'Actúa como <b>resonador</b>: potencia algunas frecuencias, sobre todo las del <b>rango del habla</b>.'],
  ['Tímpano', 185, 'La onda hace vibrar la <b>membrana timpánica</b>. Empieza el oído medio.'],
  ['Huesecillos', 245, '<b>Martillo, yunque y estribo</b>: palancas y <b>acoplamiento de impedancias</b>. Más presión sobre la ventana oval.'],
  ['Ventana oval', 305, 'El estribo empuja la ventana oval y crea <b>ondas de presión</b> en los líquidos de la cóclea (perilinfa y endolinfa).'],
  ['Cóclea', 390, 'Las ondas recorren la <b>partición coclear</b> y desplazan la <b>membrana basilar</b> en un punto que depende de la frecuencia.'],
  ['Órgano de Corti', 470, 'Las <b>ciliadas internas</b> transducen la desviación de sus cilios en señal eléctrica; las <b>externas</b> amplifican.'],
  ['Nervio coclear', 545, 'Trenes de potenciales de acción hacia los <b>núcleos cocleares</b> del tronco del encéfalo.'],
];
export function oidoViaje(el) {
  let i = 0, auto = null;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><button type="button" class="btn sm" id="p">← Anterior</button><button type="button" class="btn sm accent" id="n">Siguiente →</button><button type="button" class="btn sm" id="a" aria-pressed="false">▶ Automático</button></div>
    <svg viewBox="0 0 600 210" class="chart big grande" role="img" aria-label="Esquema del oído externo, medio e interno"><g id="g"></g></svg>
    <div class="results"><div class="readout"><div><div class="v" id="v"></div><div class="l" id="l"></div></div></div><div class="insight" id="t" style="margin-top:10px"></div></div></div>`;
  const G = el.querySelector('#g');
  const zona = k => k < 2 ? 'oído externo' : k < 4 ? 'oído medio' : k < 7 ? 'oído interno' : 'vía nerviosa';
  const draw = t => {
    let s = `<rect x="10" y="20" width="150" height="150" rx="14" fill="var(--paper-2)"/><rect x="160" y="20" width="120" height="150" rx="14" fill="var(--paper-3)"/><rect x="280" y="20" width="230" height="150" rx="14" fill="var(--paper-2)"/>
      <text x="85" y="195" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">externo</text><text x="220" y="195" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">medio</text><text x="395" y="195" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">interno</text>
      <path d="M30 40 C 80 30, 85 150, 35 150 C 60 120, 60 70, 30 40Z" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>
      <rect x="80" y="82" width="100" height="26" rx="8" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>
      <line x1="185" y1="70" x2="185" y2="120" stroke="var(--ink-2)" stroke-width="5"/>
      <path d="M190 95 L225 80 L260 100 L300 95" fill="none" stroke="var(--ink-2)" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="305" cy="95" rx="6" ry="16" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>
      <path d="M320 95 C 320 40, 460 40, 460 95 C 460 135, 360 135, 360 95 C 360 70, 420 70, 420 95" fill="none" stroke="var(--audic)" stroke-width="10" opacity=".5"/>
      <circle cx="470" cy="100" r="14" fill="var(--audic-tint)" stroke="var(--audic)" stroke-width="2"/>
      <path d="M484 100 C 510 100, 520 80, 590 80" fill="none" stroke="var(--ink-2)" stroke-width="3"/>`;
    OIDO.forEach((o, k) => { s += `<circle cx="${o[1]}" cy="${k % 2 ? 150 : 40}" r="${k === i ? 9 : 5}" fill="${k <= i ? 'var(--accent)' : 'var(--line-2)'}"/>`; });
    const x = OIDO[i][1];
    if (!RM()) for (let r = 0; r < 3; r++) { const rr = ((t * 30 + r * 12) % 36); s += `<circle cx="${x}" cy="95" r="${rr}" fill="none" stroke="var(--accent)" stroke-width="2" opacity="${1 - rr / 36}"/>`; }
    else s += `<circle cx="${x}" cy="95" r="14" fill="none" stroke="var(--accent)" stroke-width="3"/>`;
    G.innerHTML = s;
  };
  const text = () => { el.querySelector('#v').textContent = `${i + 1}. ${OIDO[i][0]}`; el.querySelector('#l').textContent = zona(i); el.querySelector('#t').innerHTML = OIDO[i][2]; };
  const go = d => { i = (i + d + OIDO.length) % OIDO.length; text(); };
  el.querySelector('#p').addEventListener('click', () => go(-1));
  el.querySelector('#n').addEventListener('click', () => go(1));
  el.querySelector('#a').addEventListener('click', e => { if (auto) { clearInterval(auto); auto = null; } else auto = setInterval(() => go(1), 2200); e.currentTarget.setAttribute('aria-pressed', String(!!auto)); });
  const lp = visLoop(el, draw); text(); draw(0);
  return () => { lp.stop(); clearInterval(auto); };
}

// ============================================================ 2.1 · MEMBRANA BASILAR Y TONOTOPÍA
export function membranaBasilar(el) {
  const F0 = 500, F1 = 16000;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><div class="slider"><label for="f">Frecuencia del tono <output id="fo"></output></label><input id="f" type="range" min="0" max="1" step=".005" value=".35"><div class="ends"><span>grave</span><span>agudo</span></div></div></div>
    <svg viewBox="0 0 600 330" class="chart big grande" role="img" aria-label="Membrana basilar desenrollada, mapa tonotópico de A1 y disparo de fibras"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Membrana dibujada "desenrollada". La forma de la onda y el disparo de las fibras son ilustrativos.')}</div>`;
  const G = el.querySelector('#g'), S = el.querySelector('#f');
  const fr = () => F0 * Math.pow(F1 / F0, +S.value);
  const draw = t => {
    const u = +S.value, f = fr(), xp = 60 + (1 - u) * 480, grave = u < .45;
    let s = `<text x="60" y="22" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">BASE (junto a la ventana oval) · agudos</text><text x="540" y="22" text-anchor="end" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">ÁPICE · graves</text>
      <path d="M60 60 L540 50 L540 90 L60 80Z" fill="var(--paper-3)"/>`;
    let d = ''; for (let x = 60; x <= 540; x += 4) { const env = Math.exp(-((x - xp) ** 2) / (2 * 38 ** 2)) * (x < xp ? 1 : .8); const y = 70 + env * 26 * Math.sin((x - 60) / 14 - t * 8 * (RM() ? 0 : 1)); d += (x === 60 ? 'M' : 'L') + x + ' ' + y.toFixed(1); }
    s += `<path d="${d}" fill="none" stroke="var(--audic)" stroke-width="4"/><circle cx="${xp}" cy="112" r="6" fill="var(--accent)"/><text x="${xp}" y="132" text-anchor="middle" style="font-size:calc(13px * var(--svgk, 1));font-weight:700;fill:var(--accent-ink)">máximo</text>`;
    s += `<text x="60" y="168" style="font-size:calc(13px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">A1 · mapa tonotópico</text>`;
    for (let k = 0; k < 24; k++) { const on = Math.abs(k / 23 - u) < .07; s += `<rect x="${60 + k * 20}" y="176" width="18" height="26" rx="4" fill="${on ? 'var(--accent)' : 'var(--audic-tint)'}"/>`; }
    s += `<text x="60" y="218" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">≈500 Hz</text><text x="540" y="218" text-anchor="end" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">≈16 000 Hz</text>`;
    s += `<text x="60" y="250" style="font-size:calc(13px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">${grave ? 'Fibras siguiendo el ritmo de la onda (volley)' : 'En agudos, el código es sobre todo de lugar'}</text>`;
    if (grave) {
      const per = .9; let w = ''; for (let x = 60; x <= 540; x += 4) w += (x === 60 ? 'M' : 'L') + x + ' ' + (275 + 12 * Math.sin((x - 60) / 480 * 6 * Math.PI * 2 / per - t * 2)).toFixed(1);
      s += `<path d="${w}" fill="none" stroke="var(--line-2)" stroke-width="2"/>`;
      for (let c = 0; c < 6; c++) { const ph = (c / 6) * 480 + 60 + ((t * 2 * 480 / (12 * Math.PI)) % 80); const fib = c % 3; if (ph < 540) s += `<line x1="${ph}" x2="${ph}" y1="${296 + fib * 10}" y2="${304 + fib * 10}" stroke="var(--accent)" stroke-width="3"/>`; }
      [0, 1, 2].forEach(k => { s += `<text x="20" y="${304 + k * 10}" style="font-size:calc(9px * var(--svgk, 1));fill:var(--muted)">f${k + 1}</text>`; });
    }
    G.innerHTML = s;
    el.querySelector('#fo').textContent = f < 1000 ? Math.round(f) + ' Hz' : (f / 1000).toFixed(1) + ' kHz';
  };
  const text = () => { const u = +S.value; el.querySelector('#t').innerHTML = `${u > .55 ? 'Tono <b>agudo</b>: la membrana basilar vibra más cerca de la <b>base</b>.' : u < .45 ? 'Tono <b>grave</b>: el máximo se va hacia el <b>ápice</b>.' : 'Tono medio: el máximo queda en la zona media.'} Según la <b>teoría del lugar de Békésy</b>, <b>dónde</b> está el máximo dice qué tono es, y ese orden se conserva hasta la <b>tonotopía de A1</b>. ${u < .45 ? 'En graves, además, las fibras <b>disparan al ritmo de la onda</b> y se reparten los ciclos (principio de <b>volley</b>): código temporal.' : ''}`; };
  S.addEventListener('input', text);
  const lp = visLoop(el, draw); text(); draw(0);
  return () => lp.stop();
}

// ============================================================ 2.2 · LOCALIZACIÓN
export function localizacion(el) {
  let modo = 'pistas', ang = 60, grave = true, giro = 0, delay = .5;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['pistas', 'Pistas binaurales'], ['cono', 'Cono de confusión'], ['prec', 'Precedencia']], modo, 'data-m')}</div>
    <div class="ctrls" id="c"></div>
    <svg viewBox="0 0 600 300" class="chart big grande" role="img" aria-label="Cabeza vista desde arriba con la fuente sonora y las pistas"><g id="g"></g></svg>
    <div class="results"><div class="readout" id="r"></div><div class="insight" id="t" style="margin-top:10px"></div></div>
    ${nota('Vista desde arriba, nariz hacia arriba. Magnitudes ilustrativas.')}</div>`;
  const C = el.querySelector('#c'), G = el.querySelector('#g');
  const ctrls = () => {
    C.innerHTML = modo === 'prec'
      ? `<div class="slider"><label for="d">Retraso del altavoz derecho <output id="do"></output></label><input id="d" type="range" min="-1" max="1" step=".05" value="${delay}"><div class="ends"><span>llega antes el derecho</span><span>llega antes el izquierdo</span></div></div>`
      : `<div class="slider"><label for="a">Dirección de la fuente <output id="ao"></output></label><input id="a" type="range" min="-180" max="180" step="5" value="${ang}"></div>
         ${modo === 'pistas' ? seg([['g', 'Sonido grave'], ['a', 'Sonido agudo']], grave ? 'g' : 'a', 'data-f') : `<button type="button" class="btn sm accent" id="gi">↻ Girar la cabeza</button>`}`;
  };
  const cues = a => { const r = (a - giro) * Math.PI / 180; return { itd: Math.sin(r), ild: Math.sin(r) * (grave ? .2 : 1) }; };
  const draw = () => {
    const cx = 300, cy = 150, R = 110;
    let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--line)" stroke-dasharray="4 6"/>`;
    s += `<g transform="rotate(${giro} ${cx} ${cy})"><circle cx="${cx}" cy="${cy}" r="42" fill="var(--paper-3)" stroke="var(--ink-2)" stroke-width="2"/><path d="M${cx - 8} ${cy - 40} L${cx} ${cy - 54} L${cx + 8} ${cy - 40}" fill="var(--paper-3)" stroke="var(--ink-2)" stroke-width="2"/><ellipse cx="${cx - 44}" cy="${cy}" rx="7" ry="14" fill="var(--audic-tint)" stroke="var(--audic)" stroke-width="2"/><ellipse cx="${cx + 44}" cy="${cy}" rx="7" ry="14" fill="var(--audic-tint)" stroke="var(--audic)" stroke-width="2"/></g>`;
    const P = a => [cx + R * Math.sin(a * Math.PI / 180), cy - R * Math.cos(a * Math.PI / 180)];
    if (modo === 'prec') {
      const [lx, ly] = P(-60), [rx, ry] = P(60);
      const first = delay > 0 ? 'I' : delay < 0 ? 'D' : '=';
      s += `<text x="${lx}" y="${ly + 5}" text-anchor="middle" style="font-size:calc(26px * var(--svgk, 1))">🔊</text><text x="${rx}" y="${ry + 5}" text-anchor="middle" style="font-size:calc(26px * var(--svgk, 1))">🔊</text>`;
      const [px, py] = first === 'I' ? P(-60) : first === 'D' ? P(60) : P(0);
      s += `<circle cx="${px}" cy="${py}" r="26" fill="none" stroke="var(--accent)" stroke-width="4"/><text x="${px}" y="${py + 44}" text-anchor="middle" style="font-size:calc(13px * var(--svgk, 1));font-weight:700;fill:var(--accent-ink)">lo oyes aquí</text>`;
    } else {
      const [x, y] = P(ang);
      s += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--accent)" stroke-width="2" stroke-dasharray="3 5"/><text x="${x}" y="${y + 8}" text-anchor="middle" style="font-size:calc(24px * var(--svgk, 1))">🔔</text>`;
      if (modo === 'cono') { const m = 180 - ang; const [mx, my] = P(m > 180 ? m - 360 : m); const c1 = cues(ang), c2 = cues(m); const amb = Math.abs(c1.itd - c2.itd) < .02; s += `<text x="${mx}" y="${my + 8}" text-anchor="middle" style="font-size:calc(24px * var(--svgk, 1));opacity:.45">🔔</text>${amb ? `<text x="${mx}" y="${my - 18}" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">¿o aquí?</text>` : ''}`; }
    }
    G.innerHTML = s;
    if (modo !== 'prec') {
      const c = cues(ang);
      const bar = (v, l, use) => `<div><div class="v" style="font-size:1.1rem">${v > .05 ? 'derecha' : v < -.05 ? 'izquierda' : 'ninguna'}</div><div class="l">${l}</div><div style="height:8px;border-radius:9px;background:var(--paper-3);margin-top:6px;position:relative"><div style="position:absolute;left:50%;top:0;bottom:0;width:${Math.abs(v) * 50}%;${v < 0 ? 'transform:translateX(-100%);' : ''}background:${use ? 'var(--accent)' : 'var(--line-2)'};border-radius:9px"></div></div></div>`;
      el.querySelector('#r').innerHTML = bar(c.itd, 'diferencia de tiempo (llega antes a…)', modo === 'cono' || grave) + bar(c.ild, 'diferencia de nivel (más fuerte en…)', modo === 'cono' || !grave);
      el.querySelector('#ao').textContent = ang === 0 ? 'delante' : Math.abs(ang) === 180 ? 'detrás' : `${Math.abs(ang)}° a la ${ang > 0 ? 'derecha' : 'izquierda'}`;
    } else { el.querySelector('#r').innerHTML = ''; el.querySelector('#do').textContent = delay === 0 ? 'a la vez' : 'desfase pequeño'; }
    el.querySelector('#t').innerHTML = modo === 'pistas'
      ? (grave ? 'Con un sonido <b>grave</b>, la cabeza apenas hace sombra: la pista útil es la <b>diferencia temporal interaural</b> (a qué oído llega antes).' : 'Con un sonido <b>agudo</b>, la cabeza hace de pantalla (<b>sombra acústica</b>): la <b>diferencia de nivel interaural</b> es la pista más informativa.') + ' Pon la fuente justo delante o detrás: ninguna de las dos diferencias ayuda.'
      : modo === 'cono' ? (giro ? 'Al <b>girar la cabeza</b>, las diferencias entre oídos cambian de forma distinta para la fuente de delante y para la de detrás: la ambigüedad desaparece. También ayudan la vista y las señales propioceptivas y vestibulares.' : 'La fuente y su "gemela" reflejada (delante ↔ detrás) dan <b>exactamente las mismas</b> diferencias de tiempo y nivel: están en el <b>cono de confusión</b>. Con la cabeza quieta no puedes distinguirlas por las pistas binaurales. Prueba a girarla.')
      : (delay === 0 ? 'Si las dos señales llegan a la vez, la fuente se oye en el centro.' : 'Dos señales casi idénticas con un pequeño desfase: la dirección la decide la <b>primera en llegar</b>; la otra se funde como reverberación (<b>efecto de precedencia</b> o efecto Haas).');
  };
  el.addEventListener('input', e => { if (e.target.id === 'a') { ang = +e.target.value; giro = 0; } if (e.target.id === 'd') delay = +e.target.value; draw(); });
  el.addEventListener('click', e => {
    const m = e.target.closest('[data-m]'); if (m) { modo = m.dataset.m; giro = 0; press(el, 'data-m', modo); if (modo === 'cono' && Math.abs(ang) === 90) ang = 40; ctrls(); draw(); }
    const f = e.target.closest('[data-f]'); if (f) { grave = f.dataset.f === 'g'; press(el, 'data-f', f.dataset.f); draw(); }
    if (e.target.closest('#gi')) { giro = giro ? 0 : 25; draw(); }
  });
  ctrls(); draw();
}

// ============================================================ 3.1 · GLOMÉRULOS
const OLORES = [['limon', '🍋 limón'], ['cafe', '☕ café'], ['rosa', '🌹 rosa'], ['pino', '🌲 pino'], ['vainilla', '🍦 vainilla'], ['humo', '💨 humo']];
const GLOM = { limon: [2, 7, 13, 21, 26], cafe: [4, 9, 15, 18, 28], rosa: [1, 7, 12, 19, 24], pino: [2, 10, 16, 21, 29], vainilla: [5, 11, 15, 20, 25], humo: [0, 9, 14, 22, 27] };
export function glomerulos(el) {
  const sel = new Set(['limon']);
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls" id="o" style="gap:6px">${OLORES.map(([k, l]) => `<button type="button" class="netchip" data-o="${k}" style="--c:var(--accent)" aria-pressed="${sel.has(k)}">${l}</button>`).join('')}</div>
    <svg viewBox="0 0 600 260" class="chart big grande" role="img" aria-label="Bulbo olfatorio con 30 glomérulos; se iluminan los activados"><g id="g"></g></svg>
    <div class="results"><div class="readout" id="r"></div><div class="insight" id="t" style="margin-top:10px"></div></div>
    ${nota('Patrones inventados para ilustrar el código combinatorio; no son los receptores reales de estos olores.')}</div>`;
  const G = el.querySelector('#g');
  const draw = () => {
    const act = new Array(30).fill(0); sel.forEach(k => GLOM[k].forEach(i => act[i]++));
    let s = `<text x="20" y="22" style="font-size:calc(13px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">Bulbo olfatorio: cada círculo es un glomérulo (un tipo de receptor)</text><ellipse cx="300" cy="140" rx="280" ry="105" fill="var(--quimio-tint)"/>`;
    act.forEach((a, i) => { const x = 80 + (i % 10) * 49, y = 80 + Math.floor(i / 10) * 60; s += `<circle cx="${x}" cy="${y}" r="20" fill="${a ? 'var(--accent)' : 'var(--card)'}" opacity="${a ? .55 + .45 * Math.min(1, a / 2) : 1}" stroke="var(--quimio)" stroke-width="2"/>${a > 1 ? `<text x="${x}" y="${y + 5}" text-anchor="middle" style="font-size:calc(13px * var(--svgk, 1));font-weight:700;fill:var(--paper)">×${a}</text>` : ''}`; });
    G.innerHTML = s;
    const n = act.filter(Boolean).length;
    el.querySelector('#r').innerHTML = `<div><div class="v">${sel.size}</div><div class="l">componentes</div></div><div><div class="v">${n}/30</div><div class="l">glomérulos activos</div></div>`;
    el.querySelector('#t').innerHTML = sel.size === 0 ? 'Elige al menos un componente.' : sel.size === 1 ? 'Un componente activa <b>varios</b> tipos de receptor a la vez: su "<b>huella química</b>" es el patrón entero, no un único glomérulo. Fíjate en que algunos glomérulos los comparten olores distintos.' : 'Una <b>mezcla</b> se "descompone" (<b>teoría cromatográfica</b>): cada componente aporta su patrón parcial y el resultado es una huella nueva. Con pocos tipos de receptor salen muchísimas combinaciones: <b>código combinatorio</b>.';
  };
  el.querySelector('#o').addEventListener('click', e => { const b = e.target.closest('[data-o]'); if (!b) return; const k = b.dataset.o; sel.has(k) ? sel.delete(k) : sel.add(k); b.setAttribute('aria-pressed', String(sel.has(k))); draw(); });
  draw();
}

// ============================================================ 3.2 · LENGUA
const PAP = { fung: ['Fungiformes', true, 'Repartidas por la parte <b>anterior</b> de la lengua. Tienen botones gustativos.'], fol: ['Foliadas', true, 'Pliegues en los <b>bordes laterales posteriores</b>. Tienen botones gustativos.'], circ: ['Circunvaladas', true, 'Grandes, en forma de <b>V</b> al fondo de la lengua. Tienen botones gustativos.'], fil: ['Filiformes', false, 'Las más numerosas, por toda la superficie. Función sobre todo <b>mecánica</b>: <b>no</b> tienen botones gustativos.'] };
const ZON = { ant: ['Dos tercios anteriores', 'Facial (VII)'], post: ['Tercio posterior', 'Glosofaríngeo (IX)'], far: ['Faringe y zonas más posteriores', 'Vago (X)'] };
export function lengua(el) {
  let p = 'fung', z = 'ant';
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg(Object.entries(PAP).map(([k, v]) => [k, v[0]]), p, 'data-p')}</div>
    <div class="ctrls">${seg(Object.entries(ZON).map(([k, v]) => [k, v[0].split(' ').slice(0, 2).join(' ')]), z, 'data-z')}</div>
    <svg viewBox="0 0 600 330" class="chart big grande" role="img" aria-label="Lengua vista desde arriba con sus papilas y zonas de inervación"><g id="g"></g></svg>
    <div class="results"><div class="readout" id="r"></div><div class="insight" id="t" style="margin-top:10px"></div></div></div>`;
  const G = el.querySelector('#g');
  const draw = () => {
    const zc = k => k === z ? 'var(--accent)' : 'var(--quimio-tint)';
    let s = `<rect x="200" y="10" width="200" height="40" rx="12" fill="${zc('far')}" opacity="${z === 'far' ? .5 : 1}"/><text x="300" y="35" text-anchor="middle" style="font-size:calc(13px * var(--svgk, 1));fill:var(--ink-2)">faringe</text>
      <path d="M170 60 L430 60 L430 130 L170 130Z" fill="${zc('post')}" opacity="${z === 'post' ? .45 : 1}"/>
      <path d="M170 130 L430 130 C 440 230, 380 320, 300 322 C 220 320, 160 230, 170 130Z" fill="${zc('ant')}" opacity="${z === 'ant' ? .4 : 1}"/>
      <path d="M170 60 C 150 140, 160 250, 300 322 C 440 250, 450 140, 430 60Z" fill="none" stroke="var(--quimio)" stroke-width="3"/>
      <line x1="300" y1="130" x2="300" y2="300" stroke="var(--quimio)" stroke-dasharray="4 6"/>`;
    const op = k => p === k ? 1 : .35;
    for (let i = 0; i < 70; i++) { const x = 190 + ((i * 37) % 220), y = 70 + ((i * 53) % 230); if (y > 300 - Math.abs(x - 300) * .6 || (y > 125 && (x < 175 + (y - 130) * .1 || x > 425 - (y - 130) * .1))) continue; s += `<circle cx="${x}" cy="${y}" r="2.2" fill="var(--ink-2)" opacity="${op('fil')}"/>`; }
    [[230, 180], [270, 220], [330, 210], [360, 170], [300, 260], [250, 150], [345, 250], [300, 180], [215, 220], [385, 215]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="7" fill="var(--quimio)" opacity="${op('fung')}"/>`; });
    [[178, 90], [180, 110], [422, 90], [420, 110]].forEach(([x, y]) => { s += `<rect x="${x - 6}" y="${y - 8}" width="12" height="16" rx="3" fill="var(--quimio-ink)" opacity="${op('fol')}"/>`; });
    [[230, 75], [255, 90], [280, 105], [300, 112], [320, 105], [345, 90], [370, 75]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="var(--quimio-ink)" stroke-width="4" opacity="${op('circ')}"/>`; });
    G.innerHTML = s;
    el.querySelector('#r').innerHTML = `<div><div class="v">${PAP[p][1] ? 'Sí' : 'No'}</div><div class="l">botones gustativos (${PAP[p][0].toLowerCase()})</div></div><div><div class="v" style="font-size:1.1rem">${ZON[z][1]}</div><div class="l">${ZON[z][0].toLowerCase()}</div></div>`;
    el.querySelector('#t').innerHTML = `${PAP[p][2]} La zona marcada la inerva el nervio <b>${ZON[z][1]}</b>. Los tres nervios convergen en el <b>núcleo del tracto solitario</b> del bulbo raquídeo.`;
  };
  el.addEventListener('click', e => { const a = e.target.closest('[data-p]'); if (a) { p = a.dataset.p; press(el, 'data-p', p); draw(); } const b = e.target.closest('[data-z]'); if (b) { z = b.dataset.z; press(el, 'data-z', z); draw(); } });
  draw();
}

// ============================================================ 3.2 · CÓDIGO DEL GUSTO
const SAB = ['dulce', 'salado', 'ácido', 'amargo', 'umami'];
const POB = [[.9, .2, .1, .1, .3], [.2, .9, .4, .1, .2], [.1, .5, .8, .3, .1], [.3, .1, .2, .9, .2], [.5, .3, .1, .2, .8], [.4, .6, .5, .2, .4], [.2, .2, .6, .7, .3], [.6, .2, .2, .4, .6]];
export function codigoGusto(el) {
  let s = 0;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg(SAB.map((n, i) => [i, n]), s)}</div>
    <svg viewBox="0 0 600 260" class="chart big grande" role="img" aria-label="Respuesta de fibras según dos modelos de codificación"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Sintonías inventadas para ilustrar la idea de cada modelo.')}</div>`;
  const G = el.querySelector('#g');
  const draw = () => {
    let o = `<text x="20" y="24" style="font-size:calc(13px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">Líneas etiquetadas</text><text x="320" y="24" style="font-size:calc(13px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">Patrón de población</text><line x1="300" x2="300" y1="10" y2="250" stroke="var(--line)"/>`;
    SAB.forEach((n, i) => { const h = i === s ? 150 : 6; o += `<rect x="${30 + i * 52}" y="${210 - h}" width="38" height="${h}" rx="5" fill="${i === s ? 'var(--accent)' : 'var(--line-2)'}"/><text x="${49 + i * 52}" y="232" text-anchor="middle" style="font-size:calc(11px * var(--svgk, 1));fill:var(--muted)">${n}</text>`; });
    POB.forEach((r, i) => { const h = r[s] * 160; o += `<rect x="${320 + i * 34}" y="${210 - h}" width="26" height="${h}" rx="5" fill="var(--quimio)" opacity="${.35 + .65 * r[s]}"/><text x="${333 + i * 34}" y="232" text-anchor="middle" style="font-size:calc(11px * var(--svgk, 1));fill:var(--muted)">n${i + 1}</text>`; });
    G.innerHTML = o;
    el.querySelector('#t').innerHTML = `<b>Líneas etiquetadas:</b> para "${SAB[s]}" se enciende su propia línea y las demás callan. <b>Patrón de población:</b> casi todas las neuronas responden algo; lo que distingue "${SAB[s]}" de los demás es el <b>perfil conjunto</b>, como los glomérulos en el olfato. El tema concluye que ambos principios probablemente <b>coexisten</b>.`;
  };
  el.addEventListener('click', e => { const k = e.target.closest('[data-k]'); if (k) { s = +k.dataset.k; press(el, 'data-k', s); draw(); } });
  draw();
}

// ============================================================ 4.1 · HUSOS MUSCULARES
export function husos(el) {
  let ang = 40, target = 40, vel = 60, hist = [], last = 0;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([[30, 'Despacio'], [160, 'Deprisa']], 30, 'data-v')}<button type="button" class="btn sm accent" id="fl">Doblar</button><button type="button" class="btn sm" id="ex">Estirar</button></div>
    <svg viewBox="0 0 600 280" class="chart big grande" role="img" aria-label="Brazo que se dobla y respuesta de las fibras estáticas y dinámicas del huso"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t">Dobla o estira el brazo despacio y deprisa, y compara las dos líneas.</div></div>
    ${nota('Respuestas ilustrativas.')}</div>`;
  vel = 30;
  const G = el.querySelector('#g');
  const draw = t => {
    const dt = Math.min(.05, t - last); last = t;
    const prev = ang; const d = target - ang; ang += Math.sign(d) * Math.min(Math.abs(d), vel * dt);
    const v = dt ? (ang - prev) / dt : 0;
    hist.push([t, ang, Math.abs(v)]); hist = hist.filter(h => t - h[0] < 4);
    const sx = 110, sy = 150, L = 80, a = (180 - ang) * Math.PI / 180, ex = sx + L * Math.cos(a), ey = sy - L * Math.sin(a);
    let s = `<line x1="20" y1="150" x2="${sx}" y2="${sy}" stroke="var(--ink-2)" stroke-width="12" stroke-linecap="round"/><line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="var(--ink-2)" stroke-width="10" stroke-linecap="round"/><circle cx="${sx}" cy="${sy}" r="9" fill="var(--somato)"/><text x="${ex}" y="${ey - 10}" text-anchor="middle" style="font-size:calc(20px * var(--svgk, 1))">✊</text>`;
    s += `<text x="20" y="200" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">ángulo del codo: ${Math.round(ang)}°</text>`;
    const X = tt => 230 + (4 - (t - tt)) / 4 * 350;
    const line = (k, y0, sc, col) => { let p = ''; hist.forEach((h, i) => p += (i ? 'L' : 'M') + X(h[0]).toFixed(1) + ' ' + (y0 - clamp(h[k] * sc, 0, 85)).toFixed(1)); return `<path d="${p}" fill="none" stroke="${col}" stroke-width="3"/>`; };
    s += `<text x="230" y="22" style="font-size:calc(12px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">Fibras estáticas: longitud (posición)</text><line x1="230" x2="580" y1="120" y2="120" stroke="var(--line)"/>${line(1, 120, .65, 'var(--somato)')}`;
    s += `<text x="230" y="160" style="font-size:calc(12px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">Fibras dinámicas: velocidad del cambio</text><line x1="230" x2="580" y1="260" y2="260" stroke="var(--line)"/>${line(2, 260, .5, 'var(--audic)')}`;
    G.innerHTML = s;
  };
  el.addEventListener('click', e => {
    const k = e.target.closest('[data-v]'); if (k) { vel = +k.dataset.v; press(el, 'data-v', k.dataset.v); }
    if (e.target.closest('#fl')) target = 130; if (e.target.closest('#ex')) target = 20;
    if (e.target.closest('#fl,#ex')) el.querySelector('#t').innerHTML = `La línea <b>estática</b> acompaña a la <b>longitud</b> del músculo y se queda quieta cuando el brazo para (<b>propiocepción</b>: posición). La <b>dinámica</b> solo sube <b>mientras</b> hay movimiento, y más cuanto ${vel > 100 ? 'más deprisa (como ahora)' : 'más deprisa: prueba "Deprisa"'} (<b>cinestesia</b>).`;
  });
  const lp = visLoop(el, draw); draw(0);
  return () => lp.stop();
}

// ============================================================ 4.2 · DOS VÍAS
const SENS = [['caricia', 'Caricia (tacto fino)', 'L'], ['vibra', 'Vibración', 'L'], ['pos', 'Posición del dedo', 'L'], ['pincha', 'Pinchazo', 'A'], ['calor', 'Calor', 'A'], ['grueso', 'Tacto grueso', 'A']];
export function viasSomato(el) {
  let k = 'caricia';
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg(SENS.map(s => [s[0], s[1]]), k)}</div>
    <svg viewBox="0 0 600 340" class="chart big grande" role="img" aria-label="Recorrido desde la mano derecha hasta la corteza por la médula, el bulbo y el tálamo"><g id="g"></g></svg>
    <div class="results"><div class="readout" id="r"></div><div class="insight" id="t" style="margin-top:10px"></div></div>
    ${nota('Esquema muy simplificado: estímulo en la mano derecha; cada lado del dibujo es un lado del sistema nervioso.')}</div>`;
  const G = el.querySelector('#g');
  const L = [[470, 320], [340, 300], [345, 230], [345, 160], [300, 150], [255, 140], [250, 80], [220, 30]];
  const A = [[470, 320], [340, 300], [300, 292], [255, 280], [255, 160], [250, 80], [220, 30]];
  const along = (pts, u) => { const seg = []; let tot = 0; for (let i = 0; i < pts.length - 1; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(l); tot += l; } let d = u * tot; for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) { const r = d / seg[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * r, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * r]; } d -= seg[i]; } return pts[pts.length - 1]; };
  const draw = t => {
    const v = SENS.find(s => s[0] === k)[2], P = v === 'L' ? L : A;
    let s = `<line x1="300" y1="10" x2="300" y2="335" stroke="var(--line)" stroke-dasharray="4 6"/><text x="150" y="20" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">lado izquierdo</text><text x="450" y="20" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">lado derecho</text>
      <rect x="140" y="20" width="160" height="40" rx="12" fill="var(--somato-tint)"/><text x="220" y="45" text-anchor="middle" style="font-weight:700;fill:var(--somato-ink)">S1 izquierda</text>
      <rect x="215" y="68" width="80" height="26" rx="13" fill="var(--paper-3)"/><text x="255" y="86" text-anchor="middle" style="font-size:calc(13px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">tálamo</text>
      <rect x="305" y="148" width="80" height="26" rx="13" fill="${v === 'L' ? 'var(--accent)' : 'var(--paper-3)'}" opacity="${v === 'L' ? .35 : 1}"/><text x="345" y="166" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">bulbo</text>
      <rect x="270" y="215" width="60" height="110" rx="20" fill="var(--paper-2)" stroke="var(--line-2)"/><text x="300" y="338" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">médula</text>
      <text x="490" y="318" style="font-size:calc(26px * var(--svgk, 1))">✋</text>`;
    s += `<path d="M${P.map(p => p.join(' ')).join(' L')}" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linejoin="round"/>`;
    const u = RM() ? 1 : (t * .35) % 1; const [x, y] = along(P, u); s += `<circle cx="${x}" cy="${y}" r="8" fill="var(--accent)" stroke="var(--card)" stroke-width="2"/>`;
    if (v === 'A') s += `<text x="300" y="275" text-anchor="middle" style="font-size:calc(11px * var(--svgk, 1));font-weight:700;fill:var(--accent-ink)">cruza aquí</text>`;
    G.innerHTML = s;
  };
  const text = () => {
    const v = SENS.find(s => s[0] === k)[2];
    el.querySelector('#r').innerHTML = `<div><div class="v" style="font-size:1.05rem">${v === 'L' ? 'Cordones dorsales–lemnisco medial' : 'Anterolateral (espinotalámica)'}</div><div class="l">vía</div></div>`;
    el.querySelector('#t').innerHTML = v === 'L' ? 'Tacto fino, vibración y propiocepción consciente suben por los <b>cordones dorsales</b> de la médula, hacen <b>sinapsis en el bulbo raquídeo</b> y continúan hasta el <b>tálamo</b> y la corteza (S1).' : 'Dolor, temperatura y tacto grueso <b>cruzan al lado contrario ya en la médula</b> y suben por el <b>cordón anterolateral</b> hasta el <b>tálamo</b>, donde se integran con la otra vía.';
  };
  el.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { k = b.dataset.k; press(el, 'data-k', k); text(); } });
  const lp = visLoop(el, draw); text(); draw(0);
  return () => lp.stop();
}

// ============================================================ 4.2 · HOMÚNCULOS
const PARTES = [['pie', 'Pie', 2, 2], ['pierna', 'Pierna', 2, 2], ['tronco', 'Tronco', 2, 2], ['brazo', 'Brazo', 2, 2], ['mano', 'Mano', 4, 5], ['dedos', 'Dedos', 6, 6], ['cara', 'Cara', 4, 4], ['labios', 'Labios', 6, 4], ['lengua', 'Lengua', 4, 3]];
export function homunculo(el) {
  let m = 'S', sel = 'dedos';
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['S', 'Sensorial · S1'], ['M', 'Motor · M1']], m, 'data-m')}</div>
    <div class="ctrls" style="gap:6px">${PARTES.map(p => `<button type="button" class="netchip" data-p="${p[0]}" style="--c:var(--accent)" aria-pressed="${p[0] === sel}">${p[1]}</button>`).join('')}</div>
    <svg viewBox="0 0 600 230" class="chart big grande" role="img" aria-label="Franja de corteza dividida según la parte del cuerpo representada"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Proporciones aproximadas solo para ilustrar la idea de magnificación cortical.')}</div>`;
  const G = el.querySelector('#g');
  const draw = () => {
    const w = PARTES.map(p => p[m === 'S' ? 2 : 3]), tot = w.reduce((a, b) => a + b, 0);
    let x = 20, s = `<text x="20" y="22" style="font-size:calc(13px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">${m === 'S' ? 'Circunvolución poscentral (S1)' : 'Circunvolución precentral (M1)'} · de la parte alta a la lateral</text>`;
    PARTES.forEach((p, i) => { const W = w[i] / tot * 560; const on = p[0] === sel; s += `<rect x="${x}" y="40" width="${W - 3}" height="80" rx="8" fill="${on ? 'var(--accent)' : 'var(--somato-tint)'}" stroke="var(--somato)" stroke-width="1.5"/><text x="${x + W / 2}" y="86" text-anchor="middle" style="font-size:${W > 50 ? 13 : 10}px;font-weight:700;fill:${on ? 'var(--paper)' : 'var(--somato-ink)'}">${p[1]}</text>`; x += W; });
    const p = PARTES.find(q => q[0] === sel), sz = 14 + p[m === 'S' ? 2 : 3] * 9;
    s += `<text x="300" y="${150 + sz * .4}" text-anchor="middle" style="font-size:${sz}px">${{ pie: '🦶', pierna: '🦵', tronco: '🧍', brazo: '💪', mano: '✋', dedos: '☝️', cara: '🙂', labios: '👄', lengua: '👅' }[sel]}</text>`;
    G.innerHTML = s;
    const big = p[m === 'S' ? 2 : 3] >= 4;
    el.querySelector('#t').innerHTML = m === 'S'
      ? `<b>${p[1]}</b>: ${big ? 'mucha corteza en S1 porque es una zona muy <b>sensible</b>, con gran densidad de inervación.' : 'poca corteza para su tamaño real: menos sensibilidad.'} En el <b>homúnculo somatosensorial</b> de Penfield el tamaño refleja la <b>sensibilidad</b>, no la extensión física.`
      : `<b>${p[1]}</b>: ${big ? 'representación amplia en M1 por la <b>precisión y complejidad</b> de su control motor.' : 'representación pequeña: control motor menos fino.'} Es el <b>homúnculo motor</b>, en la circunvolución precentral.`;
  };
  el.addEventListener('click', e => { const a = e.target.closest('[data-m]'); if (a) { m = a.dataset.m; press(el, 'data-m', m); draw(); } const b = e.target.closest('[data-p]'); if (b) { sel = b.dataset.p; press(el, 'data-p', sel); draw(); } });
  draw();
}

// ============================================================ 4.3 · DOLOR
const MOD = [['at', 'Atención', 'distraído', 'muy pendiente'], ['an', 'Estado emocional', 'calma', 'ansiedad'], ['ex', 'Expectativa', 'dolerá poco', 'dolerá mucho'], ['si', 'Significado', 'algo trivial', 'amenaza grave']];
export function dolor(el) {
  let t0 = -99, desc = 0;
  const val = { at: .5, an: .5, ex: .5, si: .5 };
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><button type="button" class="btn accent" id="go">📍 Pinchazo</button>${seg([[-1, 'Descendentes: reducen'], [0, 'neutras'], [1, 'potencian']], 0, 'data-d')}</div>
    <div class="ctrls">${MOD.map(([k, n, a, b]) => `<div class="slider"><label for="${k}">${n}</label><input id="${k}" type="range" min="0" max="1" step=".05" value=".5"><div class="ends"><span>${a}</span><span>${b}</span></div></div>`).join('')}</div>
    <svg viewBox="0 0 600 260" class="chart big grande" role="img" aria-label="Señales Aδ y C viajando y dolor percibido a lo largo del tiempo"><g id="g"></g></svg>
    <div class="results"><div class="readout" id="r"></div><div class="insight" id="t" style="margin-top:10px"></div></div>
    ${nota('Tiempos y magnitudes ilustrativos.')}</div>`;
  const G = el.querySelector('#g');
  const gain = () => clamp((.55 + .9 * (val.at + val.an + val.ex + val.si) / 4) * (1 + .35 * desc), .1, 2);
  const curve = tt => { if (tt < 0) return 0; const a = tt > .35 ? Math.exp(-(tt - .35) / .25) * (tt < .35 ? 0 : 1) : 0; const c = tt > 1.3 ? (1 - Math.exp(-(tt - 1.3) / .4)) * Math.exp(-(tt - 1.3) / 2.5) * .75 : 0; return [a, c]; };
  const draw = () => {
    const tt = now() - t0, g = gain();
    let s = `<text x="20" y="24" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">piel</text><text x="580" y="24" text-anchor="end" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">médula → cerebro</text>
      <line x1="40" x2="560" y1="45" y2="45" stroke="var(--audic)" stroke-width="4"/><text x="40" y="66" style="font-size:calc(12px * var(--svgk, 1));font-weight:700;fill:var(--audic)">fibra Aδ · mielínica, rápida</text>
      <line x1="40" x2="560" y1="90" y2="90" stroke="var(--somato)" stroke-width="2" stroke-dasharray="2 4"/><text x="40" y="111" style="font-size:calc(12px * var(--svgk, 1));font-weight:700;fill:var(--somato)">fibra C · amielínica, lenta</text>`;
    if (tt < 3) { const xa = 40 + Math.min(1, tt / .35) * 520, xc = 40 + Math.min(1, tt / 1.3) * 520; s += `<circle cx="${xa}" cy="45" r="8" fill="var(--audic)"/><circle cx="${xc}" cy="90" r="8" fill="var(--somato)"/>`; }
    s += `<text x="40" y="140" style="font-size:calc(12px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">dolor percibido</text><line x1="40" x2="560" y1="245" y2="245" stroke="var(--line)"/>`;
    let pa = '', pc = '';
    for (let k = 0; k <= 104; k++) { const time = k * .05, [a, c] = curve(time), x = 40 + k * 5; pa += (k ? 'L' : 'M') + x + ' ' + (245 - a * 90 * g).toFixed(1); pc += (k ? 'L' : 'M') + x + ' ' + (245 - c * 90 * g).toFixed(1); }
    s += `<path d="${pa}" fill="none" stroke="var(--audic)" stroke-width="3"/><path d="${pc}" fill="none" stroke="var(--somato)" stroke-width="3"/><text x="70" y="160" style="font-size:calc(11px * var(--svgk, 1));fill:var(--audic)">punzante, localizado</text><text x="190" y="${245 - .55 * 90 * g}" style="font-size:calc(11px * var(--svgk, 1));fill:var(--somato)">sordo, difuso</text>`;
    if (tt < 5.2) s += `<line x1="${40 + tt / .05 * 5}" x2="${40 + tt / .05 * 5}" y1="135" y2="245" stroke="var(--accent)"/>`;
    G.innerHTML = s;
  };
  const text = () => {
    const g = gain();
    el.querySelector('#r').innerHTML = `<div><div class="v">×${g.toFixed(2)}</div><div class="l">intensidad del dolor percibido</div></div>`;
    el.querySelector('#t').innerHTML = `El mismo pinchazo produce primero un dolor <b>agudo</b> (fibras <b>Aδ</b>) y después otro <b>sordo</b> (fibras <b>C</b>). ${g > 1.1 ? 'Ahora se siente <b>más</b>: atención, ansiedad, expectativa o significado de amenaza lo amplifican.' : g < .9 ? 'Ahora se siente <b>menos</b>: distracción, calma, expectativa baja o vías descendentes inhibidoras lo atenúan.' : 'Mueve los controles: el dolor no depende solo del estímulo.'} Las <b>vías descendentes</b> (sustancia gris periacueductal, tronco, corteza) pueden <b>potenciar o reducir</b> la transmisión en la médula.`;
  };
  el.addEventListener('input', e => { if (val[e.target.id] !== undefined) { val[e.target.id] = +e.target.value; text(); } });
  el.addEventListener('click', e => { if (e.target.closest('#go')) t0 = now(); const d = e.target.closest('[data-d]'); if (d) { desc = +d.dataset.d; press(el, 'data-d', desc); text(); } });
  const lp = visLoop(el, draw); text(); draw();
  return () => lp.stop();
}

// ============================================================ 4.4 · PROCEDIMIENTOS EXPLORATORIOS
const EXP = [['¿Es rugosa o lisa esta piedra?', 0], ['¿Cuánto pesa esta bolsa?', 2], ['¿Qué forma tiene la pieza escondida en la caja?', 1], ['¿Es de seda o de lana esta tela?', 0], ['¿Está llena o vacía la botella (sin abrirla)?', 2], ['¿Es redonda o cuadrada la tapa?', 1], ['¿Es áspera la lija?', 0], ['¿Pesa más este libro o aquel?', 2], ['¿Tiene esquinas esta figura?', 1]];
const MOV = [['〰️ Deslizar los dedos', 'textura'], ['🔄 Contornear los bordes', 'forma'], ['⚖️ Levantar y balancear', 'peso']];
export function exploracion(el) {
  let order, i, ok, fb;
  el.innerHTML = `<div class="viz-body"><div id="c"></div></div>`;
  const C = el.querySelector('#c');
  const reset = () => { order = shuffle(EXP); i = 0; ok = 0; fb = null; draw(); };
  const draw = () => {
    if (i >= order.length) { C.innerHTML = `<div class="readout"><div><div class="v">${ok}/${order.length}</div><div class="l">aciertos</div></div></div><div class="results"><div class="insight">Cada propiedad pide un movimiento característico: <b>deslizar → textura</b>, <b>contornear → forma</b>, <b>levantar y balancear → peso</b>. La exploración es <b>activa</b> (Gibson) y la guía lo que esperamos del objeto.</div></div><div class="ctrls" style="margin-top:12px"><button type="button" class="btn" id="again">Otra vez</button></div>`; C.querySelector('#again').addEventListener('click', reset); return; }
    const q = order[i];
    C.innerHTML = `<div style="font:600 .72rem var(--f-mono);color:var(--muted)">${i + 1} / ${order.length} · aciertos: ${ok} · con los ojos cerrados</div>
      <div style="margin:10px 0 14px;padding:18px;border-radius:12px;background:var(--paper-2);font:700 1.1rem/1.3 var(--f-display);text-align:center">${esc(q[0])}</div>
      <div style="display:grid;gap:8px">${MOV.map((m, k) => `<button type="button" class="btn" data-c="${k}" ${fb ? 'disabled' : ''}>${m[0]}</button>`).join('')}</div>
      ${fb ? `<div class="results"><div class="insight">${fb}</div></div><div class="ctrls" style="margin-top:10px"><button type="button" class="btn accent" id="next">Siguiente →</button></div>` : ''}`;
    if (fb) { const n = C.querySelector('#next'); n.addEventListener('click', () => { i++; fb = null; draw(); }); n.focus(); }
  };
  C.addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b || b.disabled) return; const q = order[i], r = +b.dataset.c === q[1]; if (r) ok++; fb = `${r ? '✅ <b>Bien.</b>' : `❌ <b>Mejor: ${MOV[q[1]][0].slice(3)}.</b>`} Aquí buscas la <b>${MOV[q[1]][1]}</b>.`; draw(); });
  reset();
}

// ============================================================ 5 · JERARQUÍA DE MESULAM
const NIV = [['Paralímbicas y límbicas', 'Memoria y emoción: "¡esto ya me quemó una vez!"'], ['Heteromodales / transmodales', 'Juntan vista, tacto y dolor en un mismo evento'], ['Unimodales de orden superior', 'Objeto: "una sartén"; sensación: "calor intenso en la mano"'], ['Sensoriales primarias', 'Bordes, contraste, temperatura, dolor en un punto']];
export function jerarquia(el) {
  let dir = 0, t0 = -9;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><button type="button" class="btn sm accent" id="up">⬆ Bottom-up: tocar la sartén</button><button type="button" class="btn sm" id="dn">⬇ Top-down: "eso quema"</button></div>
    <svg viewBox="0 0 600 300" class="chart big grande" role="img" aria-label="Cuatro niveles de la jerarquía de la sensación a la cognición"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t">Lanza la información hacia arriba o una expectativa hacia abajo.</div></div></div>`;
  const G = el.querySelector('#g');
  const draw = () => {
    const tt = now() - t0, u = clamp(tt / 2.4, 0, 1), lv = dir === 1 ? 3 - Math.min(3, Math.floor(u * 4)) : dir === -1 ? Math.min(3, Math.floor(u * 4)) : -1;
    let s = '';
    NIV.forEach((n, i) => { const y = 14 + i * 70, on = i === lv; s += `<rect x="20" y="${y}" width="560" height="58" rx="12" fill="${on ? 'var(--accent)' : 'var(--teoria-tint)'}" opacity="${on ? .9 : 1}"/><text x="40" y="${y + 25}" style="font-weight:700;fill:${on ? 'var(--paper)' : 'var(--teoria-ink)'}">${n[0]}</text><text x="40" y="${y + 45}" style="font-size:calc(12px * var(--svgk, 1));fill:${on ? 'var(--paper)' : 'var(--muted)'}">${n[1]}</text>`; });
    if (dir && tt < 2.6) { const y = dir === 1 ? 270 - u * 240 : 30 + u * 240; s += `<circle cx="540" cy="${y}" r="12" fill="var(--accent)" stroke="var(--card)" stroke-width="3"/>`; }
    G.innerHTML = s;
  };
  el.addEventListener('click', e => {
    if (e.target.closest('#up')) { dir = 1; t0 = now(); el.querySelector('#t').innerHTML = '<b>Bottom-up</b>: de las áreas <b>primarias</b> (análisis básico) a las <b>unimodales</b> (objeto, sensación), luego a las <b>transmodales</b> (un mismo evento con varios sentidos) y por fin a las <b>límbicas</b>, que lo ligan con memoria y emoción. Así la sensación se vuelve conocimiento.'; }
    if (e.target.closest('#dn')) { dir = -1; t0 = now(); el.querySelector('#t').innerHTML = '<b>Top-down</b>: lo aprendido baja por conexiones <b>recíprocas</b> y prepara a las áreas sensoriales: la próxima vez anticipas el riesgo y retiras la mano antes de tocar. Estímulos idénticos, respuestas distintas según la experiencia.'; }
  });
  const lp = visLoop(el, draw); draw();
  return () => lp.stop();
}

// ============================================================ 6 · PREDICCIÓN (LA TAZA)
export function prediccion(el) {
  let pred = .3, log = [];
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><div class="slider"><label for="w">Peso real de la taza <output id="wo"></output></label><input id="w" type="range" min=".1" max="1" step=".05" value=".8"><div class="ends"><span>vacía</span><span>llena de monedas</span></div></div>
      <button type="button" class="btn accent" id="go">☕ Levantar</button><button type="button" class="btn sm" id="rs">Reiniciar</button></div>
    <svg viewBox="0 0 600 240" class="chart big grande" role="img" aria-label="Peso predicho, peso real y error en cada intento"><g id="g"></g></svg>
    <div class="results"><div class="readout" id="r"></div><div class="insight" id="t" style="margin-top:10px"></div></div>
    ${nota('Modelo de juguete: en cada intento la predicción se corrige con la mitad del error.')}</div>`;
  const G = el.querySelector('#g'), W = el.querySelector('#w');
  const draw = () => {
    let s = `<line x1="50" x2="580" y1="210" y2="210" stroke="var(--line)"/><text x="50" y="230" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">intentos →</text><text x="20" y="20" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">peso</text>`;
    const yv = v => 210 - v * 180;
    s += `<line x1="50" x2="580" y1="${yv(+W.value)}" y2="${yv(+W.value)}" stroke="var(--teoria)" stroke-dasharray="6 5" stroke-width="2"/><text x="580" y="${yv(+W.value) - 6}" text-anchor="end" style="font-size:calc(12px * var(--svgk, 1));fill:var(--teoria)">real</text>`;
    log.forEach((l, i) => { const x = 70 + i * 50; s += `<line x1="${x}" x2="${x}" y1="${yv(l.p)}" y2="${yv(l.a)}" stroke="var(--accent)" stroke-width="3"/><circle cx="${x}" cy="${yv(l.p)}" r="7" fill="var(--card)" stroke="var(--accent)" stroke-width="3"/>`; });
    s += `<circle cx="${70 + log.length * 50}" cy="${yv(pred)}" r="7" fill="var(--accent)"/><text x="${80 + log.length * 50}" y="${yv(pred) + 4}" style="font-size:calc(12px * var(--svgk, 1));fill:var(--accent-ink)">predicción</text>`;
    G.innerHTML = s;
    el.querySelector('#wo').textContent = Math.round(+W.value * 100) + ' %';
    const e = log.length ? log[log.length - 1].a - log[log.length - 1].p : 0;
    el.querySelector('#r').innerHTML = `<div><div class="v">${log.length}</div><div class="l">intentos</div></div><div><div class="v">${log.length ? (e > 0 ? '+' : '') + Math.round(e * 100) : '—'}</div><div class="l">último error de predicción</div></div>`;
    el.querySelector('#t').innerHTML = !log.length ? 'Antes de tocarla, el cerebro <b>predice</b> el peso (por la vista y por otras tazas) y <b>preajusta</b> la fuerza. Pulsa "Levantar".' : Math.abs(e) > .08 ? `Error de predicción ${e > 0 ? 'positivo: pesa <b>más</b>' : 'negativo: pesa <b>menos</b>'} de lo esperado. Se corrige la fuerza <b>en el momento</b> y se <b>actualiza el modelo</b>: el siguiente intento empieza más cerca.` : 'La predicción ya casi coincide: el error es pequeño y la actividad refleja sobre todo la <b>expectativa</b>. Cambia el peso real para violarla.';
  };
  el.querySelector('#go').addEventListener('click', () => { if (log.length >= 10) log.shift(); const a = +W.value; log.push({ p: pred, a }); pred += .5 * (a - pred); draw(); });
  el.querySelector('#rs').addEventListener('click', () => { log = []; pred = .3; draw(); });
  W.addEventListener('input', draw);
  draw();
}
