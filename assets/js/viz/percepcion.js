// Interactivos del Tema 4 de APM (Partes I y II: sensación, psicofísica y teorías de la percepción visual).
// Solo tokens CSS; todo con <button>/<input> o puntero + teclado. Cada uno devuelve su cleanup.
import { esc, shuffle, clamp, mean, sleep, pick } from '../util.js';

const seg = (opts, cur, attr = 'data-k') => `<div class="seg" role="group">${opts.map(([k, l]) => `<button type="button" ${attr}="${k}" aria-pressed="${String(k) === String(cur)}">${l}</button>`).join('')}</div>`;
const press = (el, attr, k) => el.querySelectorAll(`[${attr}]`).forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute(attr) === String(k))));
const nota = t => `<p style="font-size:.8rem;color:var(--muted);margin:10px 0 0">${t}</p>`;
const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const T4 = '#/tema/apm-b2-t4/';
const pct = v => Math.round(v * 100) + ' %';

// Bucle de animación que solo corre mientras el interactivo está en pantalla.
function visLoop(el, fn) {
  let raf = null, vis = false, t0 = performance.now();
  const f = now => { fn((now - t0) / 1000); raf = vis ? requestAnimationFrame(f) : null; };
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(f); });
  io.observe(el);
  return { stop() { io.disconnect(); cancelAnimationFrame(raf); raf = null; vis = false; }, reset() { t0 = performance.now(); } };
}
// Arrastre horizontal con puntero (toque y ratón).
function dragX(node, onMove, onEnd) {
  let x0 = null;
  const down = e => { x0 = e.clientX; node.setPointerCapture?.(e.pointerId); node.classList.add('drag'); };
  const move = e => { if (x0 != null) onMove(e.clientX - x0); };
  const up = e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; node.classList.remove('drag'); onEnd(dx); };
  node.addEventListener('pointerdown', down); node.addEventListener('pointermove', move);
  node.addEventListener('pointerup', up); node.addEventListener('pointercancel', up);
}
// Teclas de juego: solo se "come" la tecla si el juego la ha usado (devuelve true).
function keys(map, cleanups) {
  const on = e => {
    if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName)) return;
    const f = map[e.key] || map[e.code]; if (f && f() === true) e.preventDefault();
  };
  addEventListener('keydown', on); cleanups.push(() => removeEventListener('keydown', on));
}
// Normal acumulada (para la TDS)
function erf(x) { const s = Math.sign(x); x = Math.abs(x); const t = 1 / (1 + .3275911 * x); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-x * x); return s * y; }
const Phi = x => .5 * (1 + erf(x / Math.SQRT2));
const gauss = (x, m) => Math.exp(-((x - m) ** 2) / 2) / Math.sqrt(2 * Math.PI);

// ============================================================ 1.1 · CICLO PERCEPTIVO
const CICLO = [
  { n: 'Estímulo', t: '<b>Estímulo</b>: energía física disponible en el entorno (fotones, ondas, moléculas…).' },
  { n: 'Actividad eléctrica', t: '<b>Actividad eléctrica neuronal</b>: la <b>transducción</b> convierte la energía física en potenciales de membrana.' },
  { n: 'Experiencia y acción', t: '<b>Experiencia y acción</b>: el percepto consciente, útil para actuar.' },
  { n: 'Conocimiento previo', t: '<b>Conocimiento previo</b>: representaciones almacenadas que <b>modulan</b> todo el ciclo y sesgan la interpretación.' },
];
const FASES = ['a) Captación', 'b) Transducción', 'c) Análisis e identificación', 'd) Memoria', 'e) Decisión'];
export function cicloPerceptivo(el) {
  let modo = 'bucle', foco = 0;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['bucle', 'El bucle'], ['didactico', 'Fases: versión didáctica'], ['real', 'Fases: lo que pasa de verdad']], modo)}</div>
    <svg viewBox="0 0 600 300" class="chart big grande" role="img" aria-label="Ciclo perceptivo animado"><g id="g"></g></svg>
    <div class="ctrls" id="nodos" style="justify-content:center"></div>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const G = el.querySelector('#g'), T = el.querySelector('#t'), N = el.querySelector('#nodos');
  const P = [[300, 42], [470, 150], [300, 258], [130, 150]];
  const info = () => {
    if (modo === 'bucle') { N.innerHTML = seg(CICLO.map((c, i) => [i, c.n]), foco, 'data-n'); T.innerHTML = CICLO[foco].t + ' El ciclo no se detiene: es un <b>flujo continuo</b>.'; }
    else { N.innerHTML = ''; T.innerHTML = modo === 'didactico' ? 'En los libros se cuenta como una <b>cadena</b>: una fase empieza cuando termina la anterior. Es útil para estudiar, pero es una simplificación.' : 'En el cerebro real las fases <b>se solapan</b>: la memoria y la corteza prefrontal mandan señales hacia atrás (<b><i class="en">priming</i></b>) que cambian la <b>ganancia</b> de los sistemas sensoriales antes de que el estímulo esté procesado del todo. El límite entre "percibir" y "almacenar" es difuso.'; }
  };
  const draw = t => {
    let s = '';
    if (modo === 'bucle') {
      s += `<ellipse cx="300" cy="150" rx="170" ry="108" fill="none" stroke="var(--line-2)" stroke-width="3" stroke-dasharray="6 8"/>`;
      for (let k = 0; k < 3; k++) { const a = ((t * .18 + k / 3) % 1) * Math.PI * 2 - Math.PI / 2; s += `<circle cx="${300 + 170 * Math.cos(a)}" cy="${150 + 108 * Math.sin(a)}" r="8" fill="var(--accent)"/>`; }
      // conocimiento modula: flechas hacia el centro
      const pul = .5 + .5 * Math.sin(t * 3);
      s += `<path d="M130 150 C 210 150, 250 110, 300 72" fill="none" stroke="var(--teoria)" stroke-width="2.5" opacity="${.3 + .5 * pul}" stroke-dasharray="4 5"/><path d="M130 150 C 220 150, 300 150, 440 150" fill="none" stroke="var(--teoria)" stroke-width="2.5" opacity="${.3 + .5 * (1 - pul)}" stroke-dasharray="4 5"/>`;
      P.forEach(([x, y], i) => { const on = i === foco; s += `<g data-n="${i}" style="cursor:pointer"><rect x="${x - 100}" y="${y - 22}" width="200" height="44" rx="22" fill="${on ? 'var(--accent)' : 'var(--card)'}" stroke="${i === 3 ? 'var(--teoria)' : 'var(--accent)'}" stroke-width="2.5"/><text x="${x}" y="${y + 6}" text-anchor="middle" style="fill:${on ? 'var(--paper)' : 'var(--ink)'};font-weight:700">${CICLO[i].n}</text></g>`; });
    } else {
      const real = modo === 'real', cur = (t * .22) % 1.15;
      FASES.forEach((f, i) => {
        const y = 22 + i * 52, x0 = real ? 150 + i * 70 : 150 + i * 88, w = real ? 200 : 88;
        const on = cur * 450 + 150 > x0 && cur * 450 + 150 < x0 + w;
        s += `<text x="140" y="${y + 24}" text-anchor="end" style="font-size:15px;fill:var(--ink-2)">${f}</text><rect x="${x0}" y="${y + 6}" width="${w}" height="26" rx="8" fill="var(--accent)" opacity="${on ? .95 : .3}"/>`;
      });
      s += `<line x1="${150 + Math.min(cur, 1) * 450}" y1="14" x2="${150 + Math.min(cur, 1) * 450}" y2="284" stroke="var(--ink)" stroke-width="2" opacity=".5"/>`;
      if (real) s += `<path d="M 520 200 C 560 120, 470 40, 300 30" fill="none" stroke="var(--teoria)" stroke-width="3" marker-end="url(#ah)"/><text x="580" y="120" text-anchor="end" style="font-size:14px;fill:var(--teoria)">priming</text>`;
      s += `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--teoria)"/></marker></defs>`;
    }
    G.innerHTML = s;
  };
  const lp = visLoop(el, t => draw(RM() ? 1 : t));
  el.addEventListener('click', e => {
    const k = e.target.closest('[data-k]'); if (k) { modo = k.dataset.k; press(el, 'data-k', modo); info(); draw(1); }
    const n = e.target.closest('[data-n]'); if (n) { foco = +n.dataset.n; info(); draw(1); }
  });
  info(); draw(1);
  return () => lp.stop();
}

// ============================================================ 1.2 · CONSTANCIA DE TAMAÑO
export function constancia(el) {
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><div class="slider"><label for="d">Distancia <output id="o"></output></label><input id="d" type="range" min="1" max="8" step=".1" value="1.5"><div class="ends"><span>cerca</span><span>lejos</span></div></div></div>
    <svg viewBox="0 0 600 260" class="chart big grande" role="img" aria-label="Persona que se aleja por una calle"><g id="g"></g></svg>
    <div class="results"><div class="readout" id="r"></div><div class="insight" id="t" style="margin-top:10px"></div></div></div>`;
  const G = el.querySelector('#g'), I = el.querySelector('#d');
  const persona = (x, yb, h) => `<g fill="var(--accent)"><circle cx="${x}" cy="${yb - h * .9}" r="${h * .1}"/><rect x="${x - h * .12}" y="${yb - h * .78}" width="${h * .24}" height="${h * .42}" rx="${h * .06}"/><rect x="${x - h * .11}" y="${yb - h * .38}" width="${h * .09}" height="${h * .38}"/><rect x="${x + h * .02}" y="${yb - h * .38}" width="${h * .09}" height="${h * .38}"/></g>`;
  const draw = () => {
    const d = +I.value, ret = 1 / d;
    const vx = 200, vy = 70; // punto de fuga
    const yb = vy + (230 - vy) / d, x = vx + (150 - vx) / d, h = 150 / d;
    let s = `<path d="M0 230 L${vx} ${vy} L400 230 Z" fill="var(--paper-3)"/><line x1="${vx}" y1="${vy}" x2="${vx}" y2="230" stroke="var(--line-2)" stroke-dasharray="6 8"/>
      <rect x="0" y="230" width="400" height="30" fill="var(--paper-2)"/>${persona(x, yb, h)}
      <text x="430" y="40" style="font-weight:700;fill:var(--ink-2)">En la retina</text><rect x="430" y="52" width="${150 * ret}" height="22" rx="6" fill="var(--sensa)"/>
      <text x="430" y="130" style="font-weight:700;fill:var(--ink-2)">Lo que ves</text><rect x="430" y="142" width="150" height="22" rx="6" fill="var(--teoria)"/>
      <text x="430" y="200" style="font-size:14px;fill:var(--muted)">tamaño relativo</text>`;
    G.innerHTML = s;
    el.querySelector('#o').textContent = d.toFixed(1) + '×';
    el.querySelector('#r').innerHTML = `<div><div class="v">${pct(ret)}</div><div class="l">imagen retiniana</div></div><div><div class="v">100 %</div><div class="l">tamaño percibido</div></div>`;
    el.querySelector('#t').innerHTML = d < 1.6 ? 'Aleja a la persona con el deslizador.' : `Su imagen en la retina ha bajado al <b>${pct(ret)}</b>, pero no la ves encogerse: la <b>constancia de tamaño</b> mantiene su tamaño real. El percepto no es un calco de la sensación.`;
  };
  I.addEventListener('input', draw); draw();
}

// ============================================================ 1.2 · INTEGRACIÓN AMODAL
export function amodal(el) {
  let libro = true, resp = null, real = 'entera';
  el.innerHTML = `<div class="viz-body">
    <svg viewBox="0 0 600 240" class="chart big grande" role="img" aria-label="Una taza con un libro delante del asa"><g id="g"></g></svg>
    <div class="ctrls" id="c"></div>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const G = el.querySelector('#g'), C = el.querySelector('#c'), T = el.querySelector('#t');
  const draw = () => {
    const asa = real === 'entera' ? `<path d="M360 80 C 440 80, 440 170, 360 170" fill="none" stroke="var(--accent)" stroke-width="18"/>` : `<path d="M360 80 C 410 80, 425 100, 425 112" fill="none" stroke="var(--accent)" stroke-width="18"/><path d="M425 150 C 420 165, 400 170, 360 170" fill="none" stroke="var(--accent)" stroke-width="18"/>`;
    G.innerHTML = `<rect x="0" y="200" width="600" height="40" fill="var(--paper-3)"/>${asa}<rect x="230" y="55" width="140" height="150" rx="16" fill="var(--accent)"/><ellipse cx="300" cy="58" rx="70" ry="12" fill="var(--accent-tint)" stroke="var(--accent)" stroke-width="4"/>
      ${libro ? `<g><rect x="390" y="60" width="70" height="150" rx="4" fill="var(--teoria)"/><rect x="398" y="70" width="10" height="130" fill="var(--paper)" opacity=".5"/><text x="438" y="140" text-anchor="middle" transform="rotate(-90 438 140)" style="fill:var(--paper);font-weight:700">LIBRO</text></g>` : ''}`;
    if (libro && resp == null) { C.innerHTML = `<span style="font-weight:700">El libro tapa parte del asa. ¿Cómo es el asa?</span><button type="button" class="btn sm" data-r="entera">Entera, como cualquier asa</button><button type="button" class="btn sm" data-r="nose">No puedo saberlo</button>`; T.innerHTML = 'Mira la taza y responde con lo primero que "veas".'; }
    else if (libro) { C.innerHTML = `<button type="button" class="btn sm accent" data-q>Quitar el libro</button>`; T.innerHTML = resp === 'entera' ? 'Lo normal: ves la taza <b>completa</b>. No tienes una imagen de la parte oculta, pero reconstruyes su <b>continuidad</b> (buena continuación, simetría, conocimiento de cómo son las tazas): eso es la <b>integración amodal</b>.' : 'Lógicamente no puedes saberlo… y sin embargo, ¿a que la "ves" entera? El sistema completa la parte oculta: <b>integración amodal</b>.'; }
    else { C.innerHTML = `<button type="button" class="btn sm" data-otra>Otra taza</button>`; T.innerHTML = real === 'entera' ? 'Esta vez el asa estaba entera: la hipótesis del sistema acertó, como casi siempre.' : '¡Esta vez el asa estaba rota! La integración amodal es una <b>hipótesis</b>: muy útil, pero no infalible.'; }
  };
  el.addEventListener('click', e => {
    const r = e.target.closest('[data-r]'); if (r) { resp = r.dataset.r; draw(); }
    if (e.target.closest('[data-q]')) { libro = false; draw(); }
    if (e.target.closest('[data-otra]')) { libro = true; resp = null; real = Math.random() < .7 ? 'entera' : 'rota'; draw(); }
  });
  draw();
}

// ============================================================ 1.2 · BUCLES FEEDFORWARD / FEEDBACK
export function bucles(el) {
  let fb = false, vueltas = 0, conf = 0;
  const NIV = ['Receptores', 'NGL (tálamo)', 'V1', 'Áreas asociativas'];
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['0', 'Solo feedforward'], ['1', 'Feedforward + feedback']], '0')}<button type="button" class="btn sm" id="re">Reiniciar</button></div>
    <svg viewBox="0 0 600 300" class="chart big grande" role="img" aria-label="Niveles del sistema visual con señales que suben y bajan"><g id="g"></g></svg>
    <div class="results"><div class="readout" id="r"></div><div class="insight" id="t" style="margin-top:10px"></div></div>
    ${nota('Esquema ilustrativo: la barra de "hipótesis" no es una medida real; muestra la idea de que los ciclos de reentrada refinan la representación.')}</div>`;
  const G = el.querySelector('#g');
  const Y = i => 255 - i * 62;
  const out = () => {
    el.querySelector('#r').innerHTML = `<div><div class="v">${vueltas}</div><div class="l">vueltas del bucle</div></div><div><div class="v">${pct(conf)}</div><div class="l">estabilidad de la hipótesis</div></div>`;
    el.querySelector('#t').innerHTML = fb ? 'El <b>feedback</b> baja desde corteza prefrontal, parietal posterior y temporal inferior: ajusta la <b>ganancia</b>, prioriza lo relevante y ayuda a resolver la ambigüedad. Cada vuelta (reentrada) afina la hipótesis hasta que es estable.' : 'Solo <b>feedforward</b>: la señal sube de los receptores al NGL, a V1 y a las asociativas, y da una <b>primera hipótesis</b>. Sin vuelta atrás, la ambigüedad no se resuelve del todo.';
  };
  const draw = t => {
    let s = '';
    NIV.forEach((n, i) => { s += `<rect x="40" y="${Y(i) - 20}" width="250" height="40" rx="10" fill="var(--card)" stroke="var(--sensa)" stroke-width="2"/><text x="165" y="${Y(i) + 6}" text-anchor="middle" style="fill:var(--ink);font-weight:700">${n}</text>`; });
    s += `<rect x="380" y="40" width="190" height="82" rx="12" fill="var(--teoria-tint)" stroke="var(--teoria)" stroke-width="2"/><text x="475" y="72" text-anchor="middle" style="fill:var(--teoria-ink);font-weight:700">Prefrontal · parietal</text><text x="475" y="98" text-anchor="middle" style="fill:var(--teoria-ink);font-weight:700">temporal inferior</text>`;
    s += `<line x1="310" y1="${Y(0)}" x2="310" y2="${Y(3)}" stroke="var(--sensa)" stroke-width="4"/><text x="320" y="${Y(0) - 4}" style="font-size:13px;fill:var(--sensa-ink)">sube</text>`;
    const ph = (t * .5) % 1;
    s += `<circle cx="310" cy="${Y(0) - ph * (Y(0) - Y(3))}" r="9" fill="var(--sensa)"/>`;
    if (fb) {
      s += `<path d="M380 90 C 340 90, 350 ${Y(2)}, 300 ${Y(2)} M380 110 C 350 140, 350 ${Y(1)}, 300 ${Y(1)}" fill="none" stroke="var(--teoria)" stroke-width="3" stroke-dasharray="6 6"/>`;
      const q = (t * .5 + .5) % 1;
      s += `<circle cx="${380 - q * 80}" cy="${90 + q * (Y(2) - 90)}" r="8" fill="var(--teoria)"/><circle cx="${380 - q * 80}" cy="${110 + q * (Y(1) - 110)}" r="8" fill="var(--teoria)"/>`;
    }
    // barra de hipótesis
    s += `<text x="380" y="180" style="font-size:15px;fill:var(--ink-2);font-weight:700">Hipótesis</text><rect x="380" y="192" width="190" height="20" rx="10" fill="var(--paper-3)"/><rect x="380" y="192" width="${190 * conf}" height="20" rx="10" fill="var(--accent)"/>`;
    G.innerHTML = s;
  };
  let last = 0;
  const lp = visLoop(el, t => {
    if (!RM() && Math.floor(t * .5) !== last) { last = Math.floor(t * .5); vueltas++; conf = fb ? Math.min(.97, conf + (1 - conf) * .35) : Math.min(.45, conf + (.45 - conf) * .6); out(); }
    draw(RM() ? .3 : t);
  });
  el.addEventListener('click', e => {
    const k = e.target.closest('[data-k]'); if (k) { fb = k.dataset.k === '1'; press(el, 'data-k', k.dataset.k); out(); }
    if (e.target.closest('#re')) { vueltas = 0; conf = 0; out(); }
    if (RM() && (k || e.target.closest('#re'))) { vueltas++; conf = fb ? .9 : .45; out(); draw(.3); }
  });
  out(); draw(0);
  return () => lp.stop();
}

// ============================================================ 1.3 · FUNCIÓN PSICOMÉTRICA
export function psicometrica(el) {
  let tarea = 'sino';
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['sino', 'Tarea sí/no'], ['2afc', 'Elección forzada (2 alternativas)']], tarea)}
      <div class="slider"><label for="p">Pendiente <output id="po"></output></label><input id="p" type="range" min=".4" max="4" step=".05" value="1.4"><div class="ends"><span>suave</span><span>pronunciada</span></div></div></div>
    <svg viewBox="0 0 600 280" class="chart big grande" role="img" aria-label="Función psicométrica"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const G = el.querySelector('#g'), P = el.querySelector('#p');
  const X = v => 70 + v / 10 * 500, Yv = p => 240 - p * 210;
  const draw = () => {
    const k = +P.value, x0 = 5, F = v => 1 / (1 + Math.exp(-k * (v - x0)));
    const f = tarea === 'sino' ? F : v => .5 + .5 * F(v), crit = tarea === 'sino' ? .5 : .75;
    let d = ''; for (let v = 0; v <= 10.01; v += .1) d += (v ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Yv(f(v)).toFixed(1);
    let s = `<line class="axis" x1="70" y1="240" x2="570" y2="240"/><line class="axis" x1="70" y1="30" x2="70" y2="240"/>`;
    [0, .25, .5, .75, 1].forEach(p => { s += `<line class="gridl" x1="70" x2="570" y1="${Yv(p)}" y2="${Yv(p)}"/><text x="62" y="${Yv(p) + 5}" text-anchor="end">${p * 100}%</text>`; });
    s += `<text x="320" y="272" text-anchor="middle">intensidad del estímulo →</text>`;
    if (tarea === '2afc') s += `<rect x="70" y="${Yv(.5)}" width="500" height="${Yv(0) - Yv(.5)}" fill="var(--paper-3)" opacity=".7"/><text x="320" y="${Yv(.25)}" text-anchor="middle">por debajo del 50 %: el azar ya acierta la mitad</text>`;
    s += `<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="4"/><line x1="70" x2="${X(x0)}" y1="${Yv(crit)}" y2="${Yv(crit)}" stroke="var(--teoria)" stroke-width="2" stroke-dasharray="6 5"/><line x1="${X(x0)}" x2="${X(x0)}" y1="${Yv(crit)}" y2="240" stroke="var(--teoria)" stroke-width="2" stroke-dasharray="6 5"/><circle cx="${X(x0)}" cy="${Yv(crit)}" r="8" fill="var(--teoria)"/><text x="${X(x0) + 12}" y="${Yv(crit) + 24}" style="fill:var(--teoria-ink);font-weight:700">umbral</text>`;
    G.innerHTML = s;
    el.querySelector('#po').textContent = k < 1 ? 'suave' : k > 2.5 ? 'pronunciada' : 'media';
    el.querySelector('#t').innerHTML = `${tarea === 'sino' ? 'En una tarea <b>sí/no</b> el umbral es el nivel que da un <b>50 %</b> de respuestas "sí".' : 'En <b>elección forzada con dos alternativas</b> el azar ya da un 50 %, así que el umbral se fija en el <b>75 %</b>.'} ${k > 2.5 ? 'Con pendiente <b>pronunciada</b>, un pequeño cambio del estímulo cambia mucho la respuesta: <b>alta precisión</b>.' : k < 1 ? 'Con pendiente <b>suave</b>, la respuesta cambia poco a poco: más <b>incertidumbre o variabilidad</b>.' : 'Mueve la pendiente y mira cómo cambia la precisión.'}`;
  };
  el.addEventListener('click', e => { const k = e.target.closest('[data-k]'); if (k) { tarea = k.dataset.k; press(el, 'data-k', tarea); draw(); } });
  P.addEventListener('input', draw); draw();
}

// ============================================================ 1.3 · JUEGO WEBER
const srgb = L => { const c = L <= .0031308 ? 12.92 * L : 1.055 * L ** (1 / 2.4) - .055; return Math.round(clamp(c, 0, 1) * 255); };
const gris = L => { const v = srgb(L); return `rgb(${v},${v},${v})`; };
export function weber(el) {
  const DL = .035, BASE = { oscuro: .03, claro: .72 };
  let ronda = [], i = 0, res = { oscuro: [], claro: [] }, cur = null;
  el.innerHTML = `<div class="viz-body"><div id="c"></div>
    ${nota('La diferencia de luz entre los dos cuadrados es la misma en las dos condiciones (calculada para una pantalla estándar). Es una demostración, no una medida.')}</div>`;
  const C = el.querySelector('#c');
  const start = () => { ronda = shuffle([...Array(6).fill('oscuro'), ...Array(6).fill('claro')]); i = 0; res = { oscuro: [], claro: [] }; next(); };
  const intro = () => { C.innerHTML = `<div class="arena light" style="aspect-ratio:auto;min-height:220px"><div class="msg"><h4>¿Cuál es más claro?</h4><p>Verás dos cuadrados. Uno es un poco más claro que el otro: elige cuál. A veces estarán sobre luz tenue y a veces sobre luz intensa.</p><button type="button" class="btn" data-go>Empezar (12 ensayos)</button></div></div>`; };
  const next = () => {
    if (i >= ronda.length) return fin();
    const cond = ronda[i], lado = Math.random() < .5 ? 0 : 1, b = BASE[cond];
    cur = { cond, lado };
    const col = k => gris(k === lado ? b + DL : b);
    C.innerHTML = `<div style="background:${gris(b)};border-radius:12px;padding:24px;display:grid;grid-template-columns:1fr 1fr;gap:18px">
      ${[0, 1].map(k => `<button type="button" data-l="${k}" aria-label="Cuadrado ${k ? 'derecho' : 'izquierdo'}" style="aspect-ratio:1;border:0;border-radius:10px;background:${col(k)};cursor:pointer;outline-offset:3px"></button>`).join('')}</div>
      <p style="text-align:center;font-size:.85rem;color:var(--muted)">Ensayo ${i + 1} de ${ronda.length} · ${cond === 'oscuro' ? 'luz tenue' : 'luz intensa'} · teclas <kbd>←</kbd> <kbd>→</kbd></p>`;
  };
  const responde = k => { if (!cur) return; res[cur.cond].push(k === cur.lado ? 1 : 0); cur = null; i++; next(); };
  const fin = () => {
    const o = mean(res.oscuro), c = mean(res.claro);
    C.innerHTML = `<div class="readout"><div><div class="v">${pct(o)}</div><div class="l">aciertos con luz tenue</div></div><div><div class="v">${pct(c)}</div><div class="l">aciertos con luz intensa</div></div></div>
      <div class="results"><div class="insight">${o > c ? 'Con la misma diferencia física, acertaste <b>más con luz tenue</b>.' : 'Esta vez no salió la diferencia esperada (con pocos ensayos pasa).'} Es la <b>fracción de Weber</b>: notamos un cambio solo si supera una <b>proporción</b> del nivel de partida. Sobre luz intensa, el mismo incremento es una proporción muy pequeña y cuesta verlo: la sensación crece de forma <b>no lineal</b>.</div></div>
      <div class="ctrls" style="margin-top:10px"><button type="button" class="btn" data-go>Otra vez</button></div>`;
  };
  const cleanups = [];
  keys({ ArrowLeft: () => { if (cur) { responde(0); return true; } }, ArrowRight: () => { if (cur) { responde(1); return true; } } }, cleanups);
  el.addEventListener('click', e => { if (e.target.closest('[data-go]')) start(); const l = e.target.closest('[data-l]'); if (l) responde(+l.dataset.l); });
  intro();
  return () => cleanups.forEach(f => f());
}

// ============================================================ 1.3 · DOS OBSERVADORES (TDS)
export function dosObservadores(el) {
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">
      <div class="slider"><label for="d">Sensibilidad d′ (la misma para los dos) <output id="do"></output></label><input id="d" type="range" min="0" max="3" step=".05" value="1.5"></div>
      <div class="slider"><label for="a" style="color:var(--teoria-ink)">Criterio del observador A <output id="ao"></output></label><input id="a" type="range" min="-1" max="3.5" step=".05" value=".3"><div class="ends"><span>liberal</span><span>conservador</span></div></div>
      <div class="slider"><label for="b" style="color:var(--vision-ink)">Criterio del observador B <output id="bo"></output></label><input id="b" type="range" min="-1" max="3.5" step=".05" value="1.9"><div class="ends"><span>liberal</span><span>conservador</span></div></div></div>
    <svg viewBox="0 0 600 240" class="chart big grande" role="img" aria-label="Distribuciones de ruido y de señal más ruido con dos criterios"><g id="g"></g></svg>
    <div class="results"><div class="readout" id="r"></div><div class="insight" id="t" style="margin-top:10px"></div></div></div>`;
  const G = el.querySelector('#g'), [D, A, B] = ['#d', '#a', '#b'].map(s => el.querySelector(s));
  const X = v => 40 + (v + 3) / 8 * 520, Yv = p => 200 - p * 420;
  const draw = () => {
    const d = +D.value, ca = +A.value, cb = +B.value;
    const curve = m => { let s = ''; for (let v = -3; v <= 5.01; v += .05) s += (v > -3 ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Yv(gauss(v, m)).toFixed(1); return s; };
    let s = `<line class="axis" x1="40" y1="200" x2="560" y2="200"/><path d="${curve(0)}" fill="none" stroke="var(--muted)" stroke-width="3"/><path d="${curve(d)}" fill="none" stroke="var(--sensa)" stroke-width="3"/>
      <text x="${X(0)}" y="22" text-anchor="middle">solo ruido</text><text x="${X(d)}" y="${d < .6 ? 44 : 22}" text-anchor="middle" style="fill:var(--sensa-ink)">señal + ruido</text>`;
    [[ca, 'var(--teoria)', 'A'], [cb, 'var(--vision)', 'B']].forEach(([c, col, n]) => { s += `<line x1="${X(c)}" x2="${X(c)}" y1="30" y2="215" stroke="${col}" stroke-width="3"/><text x="${X(c)}" y="232" text-anchor="middle" style="fill:${col};font-weight:700">${n}</text>`; });
    G.innerHTML = s;
    const h = c => 1 - Phi(c - d), fa = c => 1 - Phi(c);
    el.querySelector('#do').textContent = d.toFixed(2); el.querySelector('#ao').textContent = ca.toFixed(2); el.querySelector('#bo').textContent = cb.toFixed(2);
    el.querySelector('#r').innerHTML = `<div><div class="v" style="color:var(--teoria-ink)">${pct(h(ca))} · ${pct(fa(ca))}</div><div class="l">Observador A: aciertos · falsas alarmas</div></div><div><div class="v" style="color:var(--vision-ink)">${pct(h(cb))} · ${pct(fa(cb))}</div><div class="l">Observador B: aciertos · falsas alarmas</div></div>`;
    el.querySelector('#t').innerHTML = `Los dos tienen la <b>misma sensibilidad</b> (d′ = ${d.toFixed(2)}: la separación entre las curvas), pero ${Math.abs(ca - cb) > .3 ? `el observador ${ca < cb ? 'A' : 'B'} usa un criterio más <b>liberal</b>: dice "sí" más a menudo, con más aciertos <b>y</b> más falsas alarmas.` : 'ahora sus criterios casi coinciden y rinden igual.'} El criterio cambia con las instrucciones, los costes de cada error, la motivación o las expectativas.`;
  };
  [D, A, B].forEach(i => i.addEventListener('input', draw)); draw();
}

// ============================================================ 2 · CARRUSEL 3D DE TEORÍAS
const TEO = [
  { n: 'Plantillas', e: '🧩', c: 'var(--teoria)', t: 'Comparar la entrada con <b>representaciones completas</b> almacenadas. Ej.: identificar letras impresas con patrones fijos.', s: 'plantillas' },
  { n: 'Esquemas', e: '🪑', c: 'var(--sensa)', t: '<b>Estructuras prototípicas</b> o esquemas categoriales. Ej.: el esquema de "silla" que reconoce sillas de cualquier forma y material.', s: 'plantillas' },
  { n: 'Rasgos', e: '📐', c: 'var(--vision)', t: '<b>Extraer y combinar rasgos</b>: líneas, vértices, curvas.', s: 'rasgos' },
  { n: 'Jerárquicos', e: '🏗️', c: 'var(--base)', t: 'Modelos <b>computacionales en etapas</b> (Marr): de lo elemental a lo tridimensional.', s: 'marr' },
];
export function teoriasCarrusel(el) {
  let i = 0, ang = 0; const N = TEO.length;
  el.innerHTML = `<div class="viz-body">
    <div class="scene3d wide" tabindex="0" aria-label="Carrusel de teorías: usa las flechas para girarlo"><div class="carrusel" id="ca">
      ${TEO.map((f, k) => `<div class="card3d" data-i="${k}" style="--c:${f.c};transform:rotateY(${k * 360 / N}deg) translateZ(var(--rad))"><span class="emo">${f.e}</span><b>${f.n}</b></div>`).join('')}
    </div></div>
    <div class="ctrls" style="justify-content:center"><button type="button" class="btn sm" data-mv="-1" aria-label="Anterior">◀</button><span id="nm" style="font:700 1.05rem var(--f-display);min-width:150px;text-align:center"></span><button type="button" class="btn sm" data-mv="1" aria-label="Siguiente">▶</button></div>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Ninguna basta por sí sola: son perspectivas complementarias. La Gestalt, el PDP, el constructivismo y Gibson se ven después.')}</div>`;
  const ca = el.querySelector('#ca'), sc = el.querySelector('.scene3d');
  const set = k => {
    const d = k - i; i = (k % N + N) % N; ang -= d * 360 / N;
    ca.style.transform = `rotateX(-8deg) rotateY(${ang}deg)`;
    ca.querySelectorAll('.card3d').forEach(c => c.classList.toggle('on', +c.dataset.i === i));
    el.querySelector('#nm').innerHTML = `${TEO[i].e} ${TEO[i].n}`;
    el.querySelector('#t').innerHTML = `${TEO[i].t} <a href="${T4}${TEO[i].s}">Ver apartado →</a>`;
  };
  dragX(sc, dx => { ca.style.transform = `rotateX(-8deg) rotateY(${ang + dx * .4}deg)`; }, dx => { const st = Math.round(-dx * .4 / 90); ca.style.transform = `rotateX(-8deg) rotateY(${ang}deg)`; if (st) set(i + st); });
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-mv]'); if (b) set(i + +b.dataset.mv);
    const c = e.target.closest('.card3d'); if (c && +c.dataset.i !== i) set(+c.dataset.i);
  });
  sc.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { set(i + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { set(i - 1); e.preventDefault(); } });
  let timer = null;
  if (!RM()) { ang = -270; ca.style.transform = `rotateX(-8deg) rotateY(${ang}deg)`; timer = setTimeout(() => { ang = 0; set(0); }, 60); } else set(0);
  return () => clearTimeout(timer);
}

// ============================================================ 2.1 · LABORATORIO DE PLANTILLAS
export function plantillas(el) {
  const TPL = [[[-60, -70], [0, 70], [60, -70]]]; // la "V" guardada (polilínea)
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">
      <div class="slider"><label for="r">Rotación <output id="ro"></output></label><input id="r" type="range" min="-90" max="90" step="1" value="0"></div>
      <div class="slider"><label for="s">Tamaño <output id="so"></output></label><input id="s" type="range" min=".5" max="1.5" step=".01" value="1"></div>
      <button type="button" class="btn sm" id="oc" aria-pressed="false">Tapar una parte</button><button type="button" class="btn sm" id="z">Volver a la plantilla</button></div>
    <svg viewBox="0 0 600 240" class="chart big grande" role="img" aria-label="Letra V comparada con su plantilla"><g id="g"></g></svg>
    <div class="results"><div class="readout" id="rd"></div><div class="insight" id="t" style="margin-top:10px"></div></div></div>`;
  const G = el.querySelector('#g'), R = el.querySelector('#r'), S = el.querySelector('#s'), OC = el.querySelector('#oc');
  let occ = false;
  const sample = (poly, n = 60) => { const pts = []; for (let k = 0; k < poly.length - 1; k++) { const [a, b] = [poly[k], poly[k + 1]]; for (let j = 0; j < n; j++) { const u = j / n; pts.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); } } return pts; };
  const tf = (p, rot, sc) => { const c = Math.cos(rot), s = Math.sin(rot); return [sc * (p[0] * c - p[1] * s), sc * (p[0] * s + p[1] * c)]; };
  const draw = () => {
    const rot = +R.value * Math.PI / 180, sc = +S.value;
    const inp = TPL[0].map(p => tf(p, rot, sc));
    let ip = sample(inp); if (occ) ip = ip.filter(p => !(p[0] > 10 && p[1] < 0));
    const tp = sample(TPL[0]);
    const near = (p, set) => set.some(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < 11);
    const m = (ip.filter(p => near(p, tp)).length / ip.length + tp.filter(q => near(q, ip)).length / tp.length) / 2;
    const path = poly => 'M' + poly.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
    G.innerHTML = `<text x="150" y="24" text-anchor="middle" style="font-weight:700;fill:var(--ink-2)">Plantilla guardada</text><g transform="translate(150 130)"><path d="${path(TPL[0])}" fill="none" stroke="var(--teoria)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/></g>
      <text x="430" y="24" text-anchor="middle" style="font-weight:700;fill:var(--ink-2)">Lo que llega · superpuesto</text><g transform="translate(430 130)"><path d="${path(TPL[0])}" fill="none" stroke="var(--teoria)" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" opacity=".18"/><path d="${path(inp)}" fill="none" stroke="var(--accent)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>${occ ? `<rect x="8" y="-100" width="100" height="100" rx="8" fill="var(--ink-2)"/>` : ''}</g>`;
    el.querySelector('#ro').textContent = R.value + '°'; el.querySelector('#so').textContent = Math.round(sc * 100) + ' %';
    const ok = m > .72;
    el.querySelector('#rd').innerHTML = `<div><div class="v">${pct(m)}</div><div class="l">coincidencia con la plantilla</div></div><div><div class="v" style="color:${ok ? 'var(--ok)' : 'var(--bad)'}">${ok ? 'Es una V' : '¿?'}</div><div class="l">decisión por plantillas</div></div>`;
    el.querySelector('#t').innerHTML = ok ? (Math.abs(+R.value) < 5 && Math.abs(sc - 1) < .05 && !occ ? 'Misma posición, mismo tamaño, sin oclusión: la plantilla encaja. Así funciona el <b>reconocimiento óptico de caracteres</b>.' : 'Todavía encaja, pero la coincidencia ya ha bajado.') : 'Tú sigues viendo una V, pero la plantilla ya no encaja. Es el <b>problema de la invarianza</b>. Para arreglarlo harían falta plantillas para cada giro, tamaño y oclusión: la <b>explosión combinatoria</b>.';
  };
  [R, S].forEach(i => i.addEventListener('input', draw));
  OC.addEventListener('click', () => { occ = !occ; OC.setAttribute('aria-pressed', String(occ)); draw(); });
  el.querySelector('#z').addEventListener('click', () => { R.value = 0; S.value = 1; occ = false; OC.setAttribute('aria-pressed', 'false'); draw(); });
  draw();
}

// ============================================================ 2.2 · JARRÓN DE RUBIN
function rubinPath() {
  // perfil derecho del jarrón (y, semiancho); el borde es a la vez el perfil de las caras
  const P = [[10, 126], [36, 120], [62, 100], [80, 104], [96, 112], [116, 70], [130, 92], [142, 80], [152, 90], [164, 78], [184, 98], [204, 74], [226, 100], [256, 122], [290, 128]];
  const cx = 300, pts = P.map(([y, w]) => [cx + w, y]);
  const cr = (p) => { let d = `M${p[0][0]} ${p[0][1]}`; for (let i = 0; i < p.length - 1; i++) { const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2; d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6}, ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6}, ${p2[0]} ${p2[1]}`; } return d; };
  const right = cr(pts), leftPts = pts.map(([x, y]) => [2 * cx - x, y]).reverse();
  return `${right} L${2 * cx - pts[pts.length - 1][0]} ${pts[pts.length - 1][1]} ${cr(leftPts).replace(/^M[^C]*/, '')} Z`;
}
export function rubin(el) {
  let fig = 'copa', auto = !RM(), last = 0;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['copa', 'Figura: la copa'], ['caras', 'Figura: las caras']], fig)}<button type="button" class="btn sm" id="au" aria-pressed="${auto}">Alternar solo</button></div>
    <svg viewBox="0 0 600 300" class="chart big grande" role="img" aria-label="Jarrón de Rubin: copa o dos perfiles"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const G = el.querySelector('#g'), AU = el.querySelector('#au'), d = rubinPath();
  const draw = () => {
    const copa = fig === 'copa';
    G.innerHTML = `<rect x="120" y="0" width="360" height="300" fill="${copa ? '#16120d' : '#f4eee2'}"/><path d="${d}" fill="${copa ? '#f4eee2' : '#16120d'}" style="${copa ? 'filter:drop-shadow(0 6px 10px rgba(0,0,0,.45))' : ''}"/>
      ${copa ? '' : `<rect x="120" y="0" width="360" height="300" fill="none" style="filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))"/>`}
      <text x="60" y="150" text-anchor="middle" style="font-weight:700;fill:var(--ink-2)">${copa ? 'fondo' : 'figura'}</text><text x="540" y="150" text-anchor="middle" style="font-weight:700;fill:var(--ink-2)">${copa ? 'fondo' : 'figura'}</text>
      <text x="300" y="296" text-anchor="middle" style="font-weight:700;fill:${copa ? '#16120d' : '#f4eee2'}">${copa ? 'figura' : 'fondo'}</text>`;
    press(el, 'data-k', fig);
    el.querySelector('#t').innerHTML = copa ? 'Ahora la <b>copa</b> es la figura: tiene forma, bordes y parece <b>delante</b>; lo negro es fondo continuo que se extiende <b>por detrás</b>.' : 'Ahora la figura son <b>dos perfiles enfrentados</b>: el mismo borde pertenece a las caras y la zona central pasa a ser fondo. Los contornos no han cambiado: la asignación figura-fondo es <b>reversible</b> y no la decide el estímulo.';
  };
  const lp = visLoop(el, t => { if (auto && Math.floor(t / 3.2) !== last) { last = Math.floor(t / 3.2); fig = last % 2 ? 'caras' : 'copa'; draw(); } });
  el.addEventListener('click', e => { const k = e.target.closest('[data-k]'); if (k) { fig = k.dataset.k; auto = false; AU.setAttribute('aria-pressed', 'false'); draw(); } });
  AU.addEventListener('click', () => { auto = !auto; AU.setAttribute('aria-pressed', String(auto)); });
  draw();
  return () => lp.stop();
}

// ============================================================ 2.2 · LEYES DE AGRUPAMIENTO
const LEYES = [
  ['prox', 'Proximidad', 'Los puntos están en filas y columnas iguales, pero los ves como <b>columnas por parejas</b>: lo cercano se agrupa.'],
  ['sem', 'Semejanza', 'Misma distancia entre todos, pero ves <b>columnas de color</b>: lo parecido (color, forma, tamaño, textura) se agrupa.'],
  ['dest', 'Destino común', 'Los que se mueven <b>a la vez y en la misma dirección</b> forman un grupo, como una bandada.'],
  ['cont', 'Buena continuación', 'Ves <b>dos líneas suaves que se cruzan</b>, no dos "picos" que se tocan: preferimos lo continuo.'],
  ['cierre', 'Cierre', 'Ves un <b>triángulo</b> y un <b>círculo</b> aunque les falten trozos: completamos las figuras.'],
  ['region', 'Región común', 'Lo que está dentro del <b>mismo contorno</b> se agrupa, aunque esté más lejos que su vecino de fuera.'],
  ['conec', 'Conectividad', 'Los puntos <b>unidos por una línea</b> forman una unidad, aunque la proximidad diga otra cosa.'],
  ['preg', 'Pregnancia', 'Ley general: elegimos la forma <b>más simple, regular y simétrica</b>. Un círculo incompleto, cuatro triángulos que forman un cuadrado y piezas sueltas que forman una estrella.'],
];
export function leyesGestalt(el) {
  let ley = 'prox';
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg(LEYES.map(l => [l[0], l[1]]), ley)}</div>
    <svg viewBox="0 0 600 260" class="chart big grande" role="img" aria-label="Demostración de la ley de agrupamiento"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const G = el.querySelector('#g');
  const dot = (x, y, c = 'var(--ink-2)', r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const draw = t => {
    let s = '';
    if (ley === 'prox') for (let c = 0; c < 8; c++) for (let r = 0; r < 4; r++) s += dot(96 + Math.floor(c / 2) * 120 + (c % 2) * 42, 50 + r * 52);
    if (ley === 'sem') for (let c = 0; c < 8; c++) for (let r = 0; r < 4; r++) s += dot(104 + c * 56, 50 + r * 52, c % 2 ? 'var(--teoria)' : 'var(--line-2)');
    if (ley === 'dest') for (let c = 0; c < 8; c++) for (let r = 0; r < 4; r++) { const g = (c + r) % 3 === 0; s += dot(104 + c * 56, 50 + r * 52 + (g ? 18 * Math.sin(t * 2.4) : 0), g ? 'var(--teoria)' : 'var(--line-2)'); }
    if (ley === 'cont') { for (let k = 0; k <= 20; k++) { const x = 100 + k * 20; s += dot(x, 40 + 180 * k / 20, 'var(--ink-2)', 8) + dot(x, 130 + 80 * Math.sin(k / 20 * Math.PI * 2), 'var(--ink-2)', 8); } }
    if (ley === 'cierre') s += `<path d="M110 210 L190 60 M210 85 L270 210 L230 210 M160 210 L110 210" fill="none" stroke="var(--ink-2)" stroke-width="9" stroke-linecap="round"/><path d="M450 70 A 75 75 0 1 1 383 115 M402 90 A 75 75 0 0 1 430 73" fill="none" stroke="var(--ink-2)" stroke-width="9" stroke-linecap="round"/>`;
    if (ley === 'region') { for (let k = 0; k < 8; k++) s += dot(92 + k * 60, 130); for (let k = 0; k < 4; k++) s += `<ellipse cx="${152 + k * 120 - 30}" cy="130" rx="48" ry="44" fill="none" stroke="var(--teoria)" stroke-width="4"/>`; }
    if (ley === 'conec') { for (let k = 0; k < 8; k++) s += dot(92 + k * 60, 130); for (let k = 0; k < 4; k++) { const a = 92 + (k * 2 + 1) * 60, b = a + 60; if (b < 560) s += `<line x1="${a}" y1="130" x2="${b}" y2="130" stroke="var(--teoria)" stroke-width="6"/>`; } }
    if (ley === 'preg') {
      s += `<path d="M150 70 A 65 65 0 1 1 100 100" fill="none" stroke="var(--ink-2)" stroke-width="14"/>`;
      const tri = (x, y, a) => { const r = 34; return `<path d="M${x} ${y} L${x + r * Math.cos(a - .5)} ${y + r * Math.sin(a - .5)} L${x + r * Math.cos(a + .5)} ${y + r * Math.sin(a + .5)} Z" fill="var(--ink-2)"/>`; };
      [[240, 70], [360, 70], [360, 190], [240, 190]].forEach(([x, y]) => { const ang = Math.atan2(130 - y, 300 - x); s += tri(x + Math.cos(ang) * 34, y + Math.sin(ang) * 34, ang + Math.PI); });
      for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5, x = 485 + 72 * Math.cos(a), y = 135 + 72 * Math.sin(a); s += `<path d="M${485 + 22 * Math.cos(a - .5)} ${135 + 22 * Math.sin(a - .5)} L${x} ${y} L${485 + 22 * Math.cos(a + .5)} ${135 + 22 * Math.sin(a + .5)}" fill="var(--ink-2)" stroke="var(--card)" stroke-width="3"/><circle cx="${x}" cy="${y}" r="7" fill="var(--teoria)"/>`; }
    }
    G.innerHTML = s;
  };
  const info = () => { el.querySelector('#t').innerHTML = `<b>${LEYES.find(l => l[0] === ley)[1]}.</b> ${LEYES.find(l => l[0] === ley)[2]}`; press(el, 'data-k', ley); };
  const lp = visLoop(el, t => { if (ley === 'dest') draw(RM() ? .6 : t); });
  el.addEventListener('click', e => { const k = e.target.closest('[data-k]'); if (k) { ley = k.dataset.k; info(); draw(.6); } });
  info(); draw(.6);
  return () => lp.stop();
}

// ============================================================ 2.3 · DETECTORES DE RASGOS
const RASG = [['V', 'vertical', '|'], ['H', 'horizontal', '—'], ['D1', 'diagonal /', '/'], ['D2', 'diagonal \\', '\\'], ['CC', 'curva cerrada', '◯'], ['CA', 'curva abierta', '⊂']];
const LETR = { P: ['V', 'CC'], O: ['CC'], C: ['CA'], L: ['V', 'H'], T: ['V', 'H'], V: ['D1', 'D2'], A: ['D1', 'D2', 'H'], K: ['V', 'D1', 'D2'] };
export function detectorRasgos(el) {
  const on = new Set(['V', 'CC']);
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls" id="f">${RASG.map(([k, n, g]) => `<button type="button" class="btn sm" data-f="${k}" aria-pressed="false"><b style="font-family:var(--f-mono)">${esc(g)}</b> ${n}</button>`).join('')}</div>
    <svg viewBox="0 0 600 300" class="chart big grande" role="img" aria-label="Rasgos, detectores de letras y ejecutivo de decisión"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const G = el.querySelector('#g');
  const L = Object.keys(LETR);
  const act = l => { const need = LETR[l]; const hit = need.filter(f => on.has(f)).length; const extra = [...on].filter(f => !need.includes(f)).length; return Math.max(0, (hit - .6 * extra) / need.length); };
  const draw = t => {
    const A = L.map(act), mx = Math.max(...A), win = L.filter((l, i) => A[i] === mx && mx > .99);
    let s = `<text x="10" y="40" style="font-size:14px;fill:var(--muted)">RASGOS</text><text x="10" y="160" style="font-size:14px;fill:var(--muted)">DETECTORES</text><text x="10" y="272" style="font-size:14px;fill:var(--muted)">DECISIÓN</text>`;
    RASG.forEach(([k, , g], i) => { const x = 110 + i * 82, o = on.has(k); s += `<circle cx="${x}" cy="45" r="22" fill="${o ? 'var(--teoria)' : 'var(--paper-3)'}"/><text x="${x}" y="52" text-anchor="middle" style="font:800 20px var(--f-mono);fill:${o ? 'var(--paper)' : 'var(--muted)'}">${esc(g)}</text>`; });
    L.forEach((l, i) => { const x = 95 + i * 64, a = A[i];
      LETR[l].forEach(f => { const fi = RASG.findIndex(r => r[0] === f), fx = 110 + fi * 82, o = on.has(f); s += `<line x1="${fx}" y1="67" x2="${x}" y2="${150 - 20}" stroke="${o ? 'var(--teoria)' : 'var(--line)'}" stroke-width="${o ? 2.5 : 1}" opacity="${o ? .75 : .6}"/>`; if (o && !RM()) { const u = (t * .9 + fi * .13) % 1; s += `<circle cx="${fx + (x - fx) * u}" cy="${67 + (130 - 67) * u}" r="4" fill="var(--teoria)"/>`; } });
      s += `<rect x="${x - 24}" y="132" width="48" height="60" rx="8" fill="var(--card)" stroke="${a > .99 ? 'var(--accent)' : 'var(--line-2)'}" stroke-width="2.5"/><rect x="${x - 24}" y="${192 - 60 * a}" width="48" height="${60 * a}" rx="8" fill="var(--accent)" opacity=".35"/><text x="${x}" y="171" text-anchor="middle" style="font:800 24px var(--f-display);fill:var(--ink)">${l}</text>`; });
    s += `<rect x="190" y="236" width="300" height="52" rx="14" fill="${win.length === 1 ? 'var(--accent)' : 'var(--paper-3)'}"/><text x="340" y="270" text-anchor="middle" style="font-weight:800;fill:${win.length === 1 ? 'var(--paper)' : 'var(--ink-2)'}">${win.length === 1 ? 'Ejecutivo: es una ' + win[0] : win.length > 1 ? 'Empate: ' + win.join(' o ') : 'Sin decisión'}</text>`;
    G.innerHTML = s;
    el.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', String(on.has(b.dataset.f))));
    el.querySelector('#t').innerHTML = win.length === 1 ? `Los rasgos activos encajan del todo con el detector de <b>${win[0]}</b>, y el <b>ejecutivo de decisión</b> elige esa hipótesis. Reconocer es una decisión <b>jerárquica y acumulativa</b>.` : win.length > 1 ? `<b>${win.join(' y ')}</b> tienen los mismos rasgos: solo cambia <b>cómo se relacionan en el espacio</b>. Contar rasgos no basta; esa es una de las limitaciones del modelo (y con formas naturales, como caras, pesa aún más).` : 'Ningún detector encaja del todo con esta combinación. Prueba a activar otros rasgos.';
  };
  const lp = visLoop(el, t => draw(t));
  el.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) { const k = b.dataset.f; on.has(k) ? on.delete(k) : on.add(k); draw(0); } });
  draw(0);
  return () => lp.stop();
}

// ============================================================ 2.3 · HIPERCOLUMNA (3D)
export function hipercolumna(el) {
  let ry = -.55, rx = -.5, drag = null, ojo = 'L', ori = 45;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><div class="slider"><label for="o">Orientación de la barra de luz <output id="oo"></output></label><input id="o" type="range" min="0" max="165" step="15" value="45"></div>${seg([['L', 'Ojo izquierdo (L)'], ['R', 'Ojo derecho (R)']], ojo)}</div>
    <div style="display:grid;grid-template-columns:110px 1fr;gap:10px;align-items:center">
      <svg viewBox="0 0 110 110" class="chart" role="img" aria-label="Barra de luz"><rect x="0" y="0" width="110" height="110" rx="12" fill="#121010"/><g id="bar"></g></svg>
      <svg viewBox="0 0 600 300" class="chart big grande" role="img" aria-label="Hipercolumna en 3D: arrastra para girarla" tabindex="0" id="sv" style="touch-action:pan-y;cursor:grab"><g id="g"></g></svg></div>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Arrastra o usa las flechas para girar el bloque. Cada tira de color es una columna de orientación; las dos franjas, las columnas de dominancia ocular (L y R).')}</div>`;
  const G = el.querySelector('#g'), sv = el.querySelector('#sv'), O = el.querySelector('#o');
  const NO = 12;
  const proj = ([x, y, z]) => { const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx); const x1 = x * cy + z * sy, z1 = -x * sy + z * cy; const y1 = y * cx - z1 * sx, z2 = y * sx + z1 * cx; const f = 600 / (600 + z2 * 50); return [300 + x1 * 34 * f, 160 + y1 * 34 * f, z2]; };
  const draw = (t = 0) => {
    const k = Math.round(ori / 15) % NO, zi = ojo === 'L' ? 0 : 1;
    const faces = [];
    for (let i = 0; i < NO; i++) for (let j = 0; j < 2; j++) {
      const x0 = -6 + i, z0 = -2 + j * 2, act = i === k && j === zi;
      const hue = Math.round(i / NO * 300);
      const top = [[x0, -1.2, z0], [x0 + 1, -1.2, z0], [x0 + 1, -1.2, z0 + 2], [x0, -1.2, z0 + 2]];
      const h = act ? -1.2 - .6 * (.5 + .5 * Math.sin(t * 8)) : -1.2;
      const tp = top.map(p => [p[0], h, p[2]]);
      faces.push({ pts: tp, z: mean(tp.map(p => proj(p)[2])), fill: `hsl(${hue} 55% ${act ? 55 : 62}%)`, op: act ? 1 : .55, stroke: act ? 'var(--ink)' : 'var(--card)' });
      // cara frontal
      const fr = [[x0, h, z0 + 2], [x0 + 1, h, z0 + 2], [x0 + 1, 1.2, z0 + 2], [x0, 1.2, z0 + 2]];
      if (j === 1 || act) faces.push({ pts: fr, z: mean(fr.map(p => proj(p)[2])) + .01, fill: `hsl(${hue} 45% ${act ? 45 : 52}%)`, op: act ? 1 : .45, stroke: 'var(--card)' });
    }
    faces.sort((a, b) => b.z - a.z);
    let s = faces.map(f => `<path d="M${f.pts.map(p => proj(p).slice(0, 2).map(v => v.toFixed(1)).join(' ')).join(' L')} Z" fill="${f.fill}" fill-opacity="${f.op}" stroke="${f.stroke}" stroke-width="1.5"/>`).join('');
    [['L', -1], ['R', 1]].forEach(([e, z]) => { const p = proj([-7.4, -1.2, z]); s += `<text x="${p[0]}" y="${p[1] + 6}" text-anchor="middle" style="font:800 22px var(--f-mono);fill:${e === ojo ? 'var(--accent)' : 'var(--muted)'}">${e}</text>`; });
    G.innerHTML = s;
    const a = (90 - ori) * Math.PI / 180;
    el.querySelector('#bar').innerHTML = `<line x1="${55 - 40 * Math.cos(a)}" y1="${55 + 40 * Math.sin(a)}" x2="${55 + 40 * Math.cos(a)}" y2="${55 - 40 * Math.sin(a)}" stroke="#f4eee2" stroke-width="9" stroke-linecap="round"/>`;
    el.querySelector('#oo').textContent = ori + '°';
  };
  const text = () => { el.querySelector('#t').innerHTML = `Una barra a <b>${ori}°</b> vista por el <b>ojo ${ojo === 'L' ? 'izquierdo' : 'derecho'}</b> dispara la columna de esa orientación dentro de la franja <b>${ojo}</b>. La hipercolumna tiene <b>todas las orientaciones para los dos ojos</b> y analiza un trocito del campo visual; las columnas son <b>perpendiculares</b> a la superficie y <b>paralelas</b> entre sí.`; press(el, 'data-k', ojo); };
  O.addEventListener('input', () => { ori = +O.value; text(); draw(); });
  el.addEventListener('click', e => { const k = e.target.closest('[data-k]'); if (k) { ojo = k.dataset.k; text(); draw(); } });
  sv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, ry, rx }; sv.setPointerCapture?.(e.pointerId); });
  sv.addEventListener('pointermove', e => { if (!drag) return; ry = drag.ry + (e.clientX - drag.x) * .01; rx = clamp(drag.rx - (e.clientY - drag.y) * .01, -1.2, .3); draw(); });
  const up = () => { drag = null; }; sv.addEventListener('pointerup', up); sv.addEventListener('pointercancel', up);
  sv.addEventListener('keydown', e => { const m = { ArrowLeft: [-.15, 0], ArrowRight: [.15, 0], ArrowUp: [0, -.12], ArrowDown: [0, .12] }[e.key]; if (m) { ry += m[0]; rx = clamp(rx + m[1], -1.2, .3); draw(); e.preventDefault(); } });
  const lp = visLoop(el, t => draw(RM() ? 0 : t));
  text(); draw();
  return () => lp.stop();
}

// ============================================================ 2.4 · LOS TRES BOCETOS DE MARR (3D)
export function marr(el) {
  let etapa = 0, ry = .6, rx = -.35, drag = null;
  const ET = [
    ['Boceto primal en bruto', 'Solo <b>primitivas</b>: bordes, líneas, arcos. Las <b>restricciones naturales</b> ayudan a separar bordes reales (cambio de luminancia <b>brusco</b>, línea gruesa) de bordes de sombra (cambio <b>suave</b>, línea tenue).'],
    ['Boceto 2½-D', 'Los rasgos se agrupan (Gestalt) en <b>superficies</b>. Cada aguja indica hacia dónde mira la superficie <b>respecto a ti</b>: hay profundidad, pero solo desde tu punto de vista (gira y verás que no se actualiza).'],
    ['Boceto 3-D', 'Una descripción <b>independiente del punto de vista</b>: un cilindro con un asa. Gírala como quieras: sigue siendo el mismo objeto y se puede comparar con modelos guardados en memoria → <b>"una taza"</b>.'],
  ];
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg(ET.map((e, i) => [i, `${i + 1}. ${e[0].replace('Boceto ', '')}`]), 0)}</div>
    <svg viewBox="0 0 600 300" class="chart big grande" role="img" aria-label="Taza en los tres bocetos de Marr: arrastra para girar" tabindex="0" id="sv" style="touch-action:pan-y;cursor:grab"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Arrastra o usa las flechas para cambiar el punto de vista.')}</div>`;
  const G = el.querySelector('#g'), sv = el.querySelector('#sv');
  const proj = ([x, y, z], vy = ry, vx = rx) => { const cy = Math.cos(vy), sy = Math.sin(vy), cx = Math.cos(vx), sx = Math.sin(vx); const x1 = x * cy + z * sy, z1 = -x * sy + z * cy; const y1 = y * cx - z1 * sx, z2 = y * sx + z1 * cx; const f = 700 / (700 + z2 * 60); return [300 + x1 * 75 * f, 150 + y1 * 75 * f, z2]; };
  const ring = (y, r, n = 36) => Array.from({ length: n + 1 }, (_, i) => { const a = i / n * Math.PI * 2; return [r * Math.cos(a), y, r * Math.sin(a)]; });
  const asa = Array.from({ length: 19 }, (_, i) => { const a = -Math.PI / 2 + i / 18 * Math.PI; return [1 + .55 * Math.cos(a), .55 * Math.sin(a) * 1.1, 0]; });
  const pl = (pts, vy, vx) => 'M' + pts.map(p => proj(p, vy, vx).slice(0, 2).map(v => v.toFixed(1)).join(' ')).join(' L');
  const draw = () => {
    let s = '';
    if (etapa === 0) {
      const vy = .6, vx = -.35;
      s += `<path d="${pl(ring(-1.1, 1), vy, vx)}" fill="none" stroke="var(--ink)" stroke-width="4" stroke-dasharray="40 10"/><path d="${pl(ring(1.1, 1).slice(0, 19), vy, vx)}" fill="none" stroke="var(--ink)" stroke-width="4" stroke-dasharray="30 12"/>`;
      [[1, -1.1, 0], [-1, -1.1, 0]].forEach(([x]) => { s += `<path d="${pl([[x, -1.1, 0], [x, 1.1, 0]], vy, vx)}" stroke="var(--ink)" stroke-width="4" stroke-dasharray="26 10"/>`; });
      s += `<path d="${pl(asa, vy, vx)}" fill="none" stroke="var(--ink)" stroke-width="4" stroke-dasharray="14 8"/>`;
      s += `<path d="${pl(ring(1.12, 1.7).slice(6, 16).map(p => [p[0] + .9, p[1], p[2] + .6]), vy, vx)}" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 9" opacity=".7"/><text x="520" y="290" text-anchor="end" style="font-size:14px;fill:var(--muted)">sombra: borde suave</text><text x="70" y="40" style="font-size:14px;fill:var(--ink-2)">borde real: cambio brusco</text>`;
    } else if (etapa === 1) {
      const vy = .6, vx = -.35;
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; for (const y of [-.6, .2, .9]) { const p = [Math.cos(a), y, Math.sin(a)], q = [Math.cos(a) * 1.45, y, Math.sin(a) * 1.45]; const P = proj(p, vy, vx), Q = proj(q, vy, vx); if (P[2] < .2) s += `<line x1="${P[0]}" y1="${P[1]}" x2="${Q[0]}" y2="${Q[1]}" stroke="var(--teoria)" stroke-width="3"/><circle cx="${Q[0]}" cy="${Q[1]}" r="4" fill="var(--teoria)"/>`; } }
      s += `<path d="${pl(ring(-1.1, 1), vy, vx)} ${pl(ring(1.1, 1), vy, vx)}" fill="var(--teoria-tint)" fill-opacity=".5" stroke="var(--teoria)" stroke-width="2"/><path d="${pl(asa, vy, vx)}" fill="none" stroke="var(--teoria)" stroke-width="12" opacity=".5"/>`;
      s += `<g transform="translate(70 250)"><path d="M-22 0 Q0 -18 22 0 Q0 18 -22 0Z" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/><circle r="7" fill="var(--ink-2)"/></g><text x="100" y="256" style="font-size:14px;fill:var(--muted)">tu punto de vista</text>`;
    } else {
      const parts = [[ring(-1.1, 1), 'var(--accent)', 3], [ring(1.1, 1), 'var(--accent)', 3], [ring(0, 1), 'var(--accent)', 1.5]];
      parts.forEach(([p, c, w]) => { s += `<path d="${pl(p)}" fill="none" stroke="${c}" stroke-width="${w}"/>`; });
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; s += `<path d="${pl([[Math.cos(a), -1.1, Math.sin(a)], [Math.cos(a), 1.1, Math.sin(a)]])}" stroke="var(--accent)" stroke-width="1.2" opacity=".6"/>`; }
      s += `<path d="${pl(asa)}" fill="none" stroke="var(--vision)" stroke-width="6"/><path d="${pl([[0, -1.6, 0], [0, 1.6, 0]])}" stroke="var(--muted)" stroke-dasharray="5 6"/>`;
      s += `<rect x="410" y="22" width="170" height="70" rx="12" fill="var(--accent-tint)"/><text x="495" y="50" text-anchor="middle" style="font-size:15px;fill:var(--accent-ink);font-weight:700">cilindro + asa</text><text x="495" y="76" text-anchor="middle" style="font-size:15px;fill:var(--accent-ink);font-weight:700">→ "una taza"</text>`;
    }
    G.innerHTML = s;
  };
  const info = () => { el.querySelector('#t').innerHTML = `<b>${ET[etapa][0]}.</b> ${ET[etapa][1]}`; press(el, 'data-k', etapa); };
  el.addEventListener('click', e => { const k = e.target.closest('[data-k]'); if (k) { etapa = +k.dataset.k; info(); draw(); } });
  sv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, ry, rx }; sv.setPointerCapture?.(e.pointerId); });
  sv.addEventListener('pointermove', e => { if (!drag) return; ry = drag.ry + (e.clientX - drag.x) * .01; rx = clamp(drag.rx - (e.clientY - drag.y) * .01, -1.3, 1.3); draw(); });
  const up = () => { drag = null; }; sv.addEventListener('pointerup', up); sv.addEventListener('pointercancel', up);
  sv.addEventListener('keydown', e => { const m = { ArrowLeft: [-.15, 0], ArrowRight: [.15, 0], ArrowUp: [0, -.15], ArrowDown: [0, .15] }[e.key]; if (m) { ry += m[0]; rx = clamp(rx + m[1], -1.3, 1.3); draw(); e.preventDefault(); } });
  const lp = visLoop(el, () => { if (etapa === 2 && !drag && !RM()) { ry += .008; draw(); } });
  info(); draw();
  return () => lp.stop();
}

// ============================================================ 2.4 · GEONES (BIEDERMAN)
const GEON = {
  cil: (x, y, w, h, c) => `<path d="M${x - w / 2} ${y - h / 2} L${x - w / 2} ${y + h / 2} A ${w / 2} ${w / 7} 0 0 0 ${x + w / 2} ${y + h / 2} L${x + w / 2} ${y - h / 2}" fill="${c}" opacity=".85"/><ellipse cx="${x}" cy="${y - h / 2}" rx="${w / 2}" ry="${w / 7}" fill="${c}" stroke="var(--card)" stroke-width="2"/>`,
  cono: (x, y, w, h, c) => `<path d="M${x - w * .18} ${y - h / 2} L${x - w / 2} ${y + h / 2} A ${w / 2} ${w / 7} 0 0 0 ${x + w / 2} ${y + h / 2} L${x + w * .18} ${y - h / 2} Z" fill="${c}" opacity=".85"/>`,
  prisma: (x, y, w, h, c) => `<path d="M${x - w / 2} ${y - h / 2 + 10} L${x + w / 2 - 14} ${y - h / 2 + 10} L${x + w / 2} ${y - h / 2} L${x + w / 2} ${y + h / 2 - 10} L${x + w / 2 - 14} ${y + h / 2} L${x - w / 2} ${y + h / 2} Z" fill="${c}" opacity=".85"/><path d="M${x - w / 2} ${y - h / 2 + 10} L${x - w / 2 + 14} ${y - h / 2} L${x + w / 2} ${y - h / 2}" fill="none" stroke="${c}" stroke-width="3"/>`,
  asaL: (x, y, w, h, c) => `<path d="M${x} ${y - h / 2} C ${x + w} ${y - h / 2}, ${x + w} ${y + h / 2}, ${x} ${y + h / 2}" fill="none" stroke="${c}" stroke-width="12"/>`,
  asaA: (x, y, w, h, c) => `<path d="M${x - w / 2} ${y} C ${x - w / 2} ${y - h}, ${x + w / 2} ${y - h}, ${x + w / 2} ${y}" fill="none" stroke="${c}" stroke-width="10"/>`,
  disco: (x, y, w, h, c) => `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${h / 2}" fill="${c}" opacity=".9"/>`,
};
const OBJ = [
  { n: 'Taza', g: [['cil', 300, 150, 120, 130, 'var(--teoria)'], ['asaL', 360, 150, 80, 80, 'var(--vision)']] },
  { n: 'Cubo de agua', g: [['cil', 300, 165, 130, 110, 'var(--teoria)'], ['asaA', 300, 110, 130, 90, 'var(--vision)']] },
  { n: 'Lámpara', g: [['cono', 300, 85, 150, 80, 'var(--teoria)'], ['cil', 300, 170, 22, 110, 'var(--vision)'], ['disco', 300, 232, 120, 26, 'var(--sensa)']] },
  { n: 'Maletín', g: [['prisma', 300, 175, 200, 110, 'var(--teoria)'], ['asaA', 300, 120, 70, 40, 'var(--vision)']] },
];
export function geones(el) {
  let cur = 0, quitar = 0, done = 0, ok = 0, fb = '';
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['0', 'Completo'], ['1', 'Tapado en parte'], ['2', 'Solo los geones clave']], '0', 'data-q')}<button type="button" class="btn sm accent" id="nx">Otro objeto</button></div>
    <svg viewBox="0 0 600 270" class="chart big grande" role="img" aria-label="Objeto hecho de geones"><g id="g"></g></svg>
    <div class="ctrls" id="op" style="justify-content:center"></div>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Fíjate en la taza y el cubo de agua: los mismos geones (cilindro + asa) en otra relación espacial dan otro objeto.')}</div>`;
  const G = el.querySelector('#g'), OP = el.querySelector('#op'), T = el.querySelector('#t');
  const draw = () => {
    const o = OBJ[cur];
    let s = o.g.map(([k, ...a]) => GEON[k](...a)).join('');
    if (quitar === 1) s += `<rect x="290" y="40" width="160" height="110" rx="10" fill="var(--paper-3)"/><rect x="290" y="40" width="160" height="110" rx="10" fill="none" stroke="var(--line-2)" stroke-dasharray="6 6"/><text x="370" y="100" text-anchor="middle" style="fill:var(--muted)">oclusión</text>`;
    if (quitar === 2) s = o.g.slice(0, 2).map(([k, ...a]) => GEON[k](...a)).join('');
    G.innerHTML = s;
    OP.innerHTML = shuffle(OBJ.map(x => x.n)).map(n => `<button type="button" class="btn sm" data-a="${esc(n)}">${esc(n)}</button>`).join('');
    T.innerHTML = fb || `¿Qué objeto es? Lleva <b>${o.g.length} geones</b>. ${done ? `Aciertos: <b>${ok}/${done}</b>.` : ''}`;
  };
  el.addEventListener('click', e => {
    const q = e.target.closest('[data-q]'); if (q) { quitar = +q.dataset.q; press(el, 'data-q', quitar); fb = ''; draw(); }
    if (e.target.closest('#nx')) { cur = (cur + 1 + Math.floor(Math.random() * (OBJ.length - 1))) % OBJ.length; fb = ''; draw(); }
    const a = e.target.closest('[data-a]'); if (a) { done++; const good = a.dataset.a === OBJ[cur].n; ok += good; fb = `${good ? '¡Bien!' : `Era: <b>${OBJ[cur].n}</b>.`} Con pocos geones y sus <b>relaciones espaciales</b> basta para reconocer, incluso con parte tapada: las <b>propiedades no accidentales</b> (paralelismo, curvatura, uniones) se mantienen. Aciertos: <b>${ok}/${done}</b>.`; draw(); }
  });
  draw();
}

// ============================================================ 2.5 · RED PDP
const PAT = {
  T: '11111,00100,00100,00100,00100', L: '10000,10000,10000,10000,11111', X: '10001,01010,00100,01010,10001', O: '01110,10001,10001,10001,01110',
};
export function redPDP(el) {
  const K = Object.keys(PAT), V = K.map(k => PAT[k].replace(/,/g, '').split('').map(Number));
  let W = K.map(() => Array.from({ length: 25 }, () => Math.random() * .4 - .2)), ent = 0, ruido = 0, borra = false, sel = 0, seed = 1;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg(K.map((k, i) => [i, 'Entrada: ' + k]), 0)}</div>
    <div class="ctrls"><div class="slider"><label for="n">Ruido en la entrada <output id="no"></output></label><input id="n" type="range" min="0" max=".4" step=".02" value="0"></div>
      <button type="button" class="btn sm" id="bo" aria-pressed="false">Borrar media figura</button><button type="button" class="btn sm accent" id="tr">Entrenar (ajustar pesos)</button><button type="button" class="btn sm" id="rs">Red nueva</button></div>
    <svg viewBox="0 0 600 260" class="chart big grande" role="img" aria-label="Red conexionista: entrada, conexiones y salidas"><g id="g"></g></svg>
    <div class="results"><div class="readout" id="r"></div><div class="insight" id="t" style="margin-top:10px"></div></div></div>`;
  const G = el.querySelector('#g'), N = el.querySelector('#n');
  const input = () => { seed = 7 + sel * 13; return V[sel].map((v, i) => { let x = v; if (rnd() < ruido) x = 1 - x; if (borra && i % 5 >= 3) x = 0; return x; }); };
  const out = x => W.map(w => { const s = w.reduce((a, wi, i) => a + wi * (x[i] ? 1 : -.15), 0); return 1 / (1 + Math.exp(-(s - 2) * 1.2)); });
  const draw = t => {
    const x = input(), y = out(x), win = y.indexOf(Math.max(...y));
    let s = '';
    x.forEach((v, i) => { s += `<rect x="${30 + (i % 5) * 30}" y="${60 + Math.floor(i / 5) * 30}" width="27" height="27" rx="4" fill="${v ? 'var(--teoria)' : 'var(--paper-3)'}"/>`; });
    s += `<text x="105" y="44" text-anchor="middle" style="font-weight:700;fill:var(--ink-2)">entrada</text>`;
    K.forEach((k, j) => { const yy = 50 + j * 52; x.forEach((v, i) => { if (!v) return; const w = W[j][i]; if (Math.abs(w) < .15) return; s += `<line x1="${180}" y1="${73 + Math.floor(i / 5) * 30 - 10 + (i % 5) * 4}" x2="440" y2="${yy + 18}" stroke="${w > 0 ? 'var(--teoria)' : 'var(--vision)'}" stroke-width="${Math.min(3, Math.abs(w) * 2.5)}" opacity="${.15 + .35 * (.5 + .5 * Math.sin(t * 3 + i))}"/>`; });
      s += `<rect x="440" y="${yy}" width="${140}" height="36" rx="8" fill="var(--paper-3)"/><rect x="440" y="${yy}" width="${140 * y[j]}" height="36" rx="8" fill="${j === win ? 'var(--accent)' : 'var(--line-2)'}"/><text x="450" y="${yy + 25}" style="font-weight:800;fill:var(--ink)">${k}</text>`; });
    s += `<text x="510" y="34" text-anchor="middle" style="font-weight:700;fill:var(--ink-2)">salidas</text>`;
    G.innerHTML = s;
    el.querySelector('#no').textContent = pct(ruido);
    el.querySelector('#r').innerHTML = `<div><div class="v">${ent}</div><div class="l">vueltas de entrenamiento</div></div><div><div class="v">${K[win]} · ${pct(y[win])}</div><div class="l">respuesta más activa</div></div>`;
    el.querySelector('#t').innerHTML = ent < 3 ? 'La red aún no ha aprendido: sus <b>pesos</b> son casi aleatorios. Pulsa <b>Entrenar</b> varias veces: cada vuelta ajusta los pesos con retroalimentación.' : (ruido > 0 || borra) ? `Con la entrada ${borra ? 'a medias' : 'llena de ruido'}, la salida correcta ${K[win] === K[sel] ? 'sigue ganando, aunque con menos activación' : 'ya no gana: hay un límite'}. Es la <b>gracia degradada</b>: el sistema se degrada poco a poco, no se rompe de golpe.` : 'La red reconoce la letra: el conocimiento no está en una casilla, sino <b>distribuido</b> en los pesos de muchas conexiones (las mismas entradas sirven a varias letras). Ahora añade ruido o borra media figura.';
  };
  const train = () => { for (let r = 0; r < 3; r++) K.forEach((k, j) => { V.forEach((v, p) => { const target = p === j ? 1 : 0, y = out(v)[j], err = target - y; W[j] = W[j].map((w, i) => w + .12 * err * (v[i] ? 1 : -.15)); }); }); ent++; };
  N.addEventListener('input', () => { ruido = +N.value; draw(0); });
  el.addEventListener('click', e => {
    const k = e.target.closest('[data-k]'); if (k) { sel = +k.dataset.k; press(el, 'data-k', sel); draw(0); }
    if (e.target.closest('#bo')) { borra = !borra; el.querySelector('#bo').setAttribute('aria-pressed', String(borra)); draw(0); }
    if (e.target.closest('#tr')) { train(); draw(0); }
    if (e.target.closest('#rs')) { W = K.map(() => Array.from({ length: 25 }, () => Math.random() * .4 - .2)); ent = 0; draw(0); }
  });
  const lp = visLoop(el, t => draw(RM() ? 0 : t));
  draw(0);
  return () => lp.stop();
}

// ============================================================ 2.6 · CUADRÍCULA DE HERMANN
export function hermann(el) {
  let fija = false;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><div class="slider"><label for="w">Anchura de las calles <output id="wo"></output></label><input id="w" type="range" min="6" max="26" step="1" value="13"></div><button type="button" class="btn sm" id="fx" aria-pressed="false">Marcar un cruce para fijar la vista</button></div>
    <svg viewBox="0 0 600 340" class="chart" role="img" aria-label="Cuadrícula de Hermann" style="background:#000;border-radius:12px"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const G = el.querySelector('#g'), W = el.querySelector('#w');
  const draw = () => {
    const w = +W.value, sq = 62; let s = '';
    for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) s += `<rect x="${12 + i * (sq + w)}" y="${12 + j * (sq + w)}" width="${sq}" height="${sq}" fill="#000"/>`;
    G.innerHTML = `<rect width="600" height="340" fill="#fff"/>${s}${fija ? `<circle cx="${12 + 4 * (sq + w) - w / 2}" cy="${12 + 2 * (sq + w) - w / 2}" r="5" fill="#E0523A"/>` : ''}`;
    el.querySelector('#wo').textContent = w + ' px';
    el.querySelector('#t').innerHTML = fija ? 'Fija la vista en el punto rojo: <b>ese</b> cruce se ve limpio, mientras los de alrededor siguen "manchados". La <b>fóvea</b> tiene más resolución y menos superposición de campos receptivos.' : 'Mira la cuadrícula sin fijarte en un punto: aparecen <b>manchas grises</b> en los cruces blancos que no existen. Las crea la <b>inhibición lateral</b> (retina y primeras etapas corticales), sin intervención del conocimiento: es una ilusión del <b>propio sistema visual</b>.';
  };
  W.addEventListener('input', draw);
  el.querySelector('#fx').addEventListener('click', e => { fija = !fija; e.currentTarget.setAttribute('aria-pressed', String(fija)); draw(); });
  draw();
}

// ============================================================ 2.6 · JUEGO MÜLLER-LYER
export function mullerLyer(el) {
  let fin = false, intentos = [];
  const REF = 220;
  el.innerHTML = `<div class="viz-body">
    <svg viewBox="0 0 600 230" class="chart big grande" role="img" aria-label="Ilusión de Müller-Lyer: ajusta la línea de abajo"><g id="g"></g></svg>
    <div class="ctrls"><div class="slider"><label for="l">Longitud de la línea de abajo</label><input id="l" type="range" min="120" max="340" step="1" value="${Math.random() < .5 ? 150 : 300}"></div><button type="button" class="btn sm accent" id="ok">Me parecen iguales</button><button type="button" class="btn sm" id="ot">Otra vez</button></div>
    <div class="results"><div class="readout" id="r"></div><div class="insight" id="t" style="margin-top:10px"></div></div></div>`;
  const G = el.querySelector('#g'), L = el.querySelector('#l');
  const linea = (cx, y, len, haciaDentro, col, regla) => {
    const a = len / 2, f = 26, d = haciaDentro ? 1 : -1;
    // haciaDentro: vértices hacia el centro (>—<); fuera: puntas de flecha (<—>)
    const end = (x, s) => `<path d="M${x + s * d * f} ${y - f} L${x} ${y} L${x + s * d * f} ${y + f}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;
    return `<line x1="${cx - a}" y1="${y}" x2="${cx + a}" y2="${y}" stroke="${col}" stroke-width="5"/>${end(cx - a, -1)}${end(cx + a, 1)}${regla ? `<line x1="${cx - a}" y1="${y + 34}" x2="${cx + a}" y2="${y + 34}" stroke="var(--ok)" stroke-width="3"/>` : ''}`;
  };
  const draw = () => {
    const len = +L.value;
    G.innerHTML = linea(300, 60, REF, false, 'var(--ink)', fin) + linea(300, 160, len, true, 'var(--teoria)', fin) + (fin ? `<line x1="${300 - REF / 2}" y1="20" x2="${300 - REF / 2}" y2="210" stroke="var(--ok)" stroke-dasharray="4 5"/><line x1="${300 + REF / 2}" y1="20" x2="${300 + REF / 2}" y2="210" stroke="var(--ok)" stroke-dasharray="4 5"/>` : '');
  };
  const res = () => {
    if (!intentos.length) { el.querySelector('#r').innerHTML = ''; el.querySelector('#t').innerHTML = 'Mueve el deslizador hasta que la línea de abajo (vértices hacia dentro) te parezca <b>igual de larga</b> que la de arriba (puntas de flecha hacia fuera).'; return; }
    const e = intentos[intentos.length - 1], m = mean(intentos);
    el.querySelector('#r').innerHTML = `<div><div class="v">${e > 0 ? '+' : ''}${Math.round(e)} %</div><div class="l">tu último ajuste frente a la real</div></div><div><div class="v">${intentos.length}</div><div class="l">intentos</div></div>`;
    el.querySelector('#t').innerHTML = (m < -2 ? `La has dejado <b>más corta</b> de lo que es la de arriba: la línea con los <b>vértices hacia dentro</b> te parecía más larga, así que la acortaste para "igualarlas".` : 'Esta vez casi no te has dejado engañar (o ya conocías el truco).') + ' Explicación top-down: los vértices hacia dentro recuerdan una <b>esquina interior</b> (lejana) y las puntas de flecha, una <b>esquina saliente</b> (cercana); el cerebro corrige el tamaño por <b>constancia</b>. En el texto del tema los símbolos aparecen al revés (ver la trampa más abajo).';
  };
  L.addEventListener('input', draw);
  el.querySelector('#ok').addEventListener('click', () => { intentos.push((+L.value - REF) / REF * 100); fin = true; draw(); res(); });
  el.querySelector('#ot').addEventListener('click', () => { fin = false; L.value = Math.random() < .5 ? 140 + Math.random() * 40 : 280 + Math.random() * 50; draw(); res(); });
  draw(); res();
}

// ============================================================ 2.7 · LA FIGURA OCULTA
export function figuraOculta(el) {
  const uid = 'fo' + Math.random().toString(36).slice(2, 7);
  let paso = 0, seed = 3;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const holes = Array.from({ length: 70 }, () => [40 + rnd() * 520, 30 + rnd() * 160, 8 + rnd() * 18]);
  const noise = Array.from({ length: 46 }, () => [20 + rnd() * 560, 15 + rnd() * 190, 4 + rnd() * 11, rnd() * 3]);
  el.innerHTML = `<div class="viz-body">
    <svg viewBox="0 0 600 220" class="chart" role="img" aria-label="Manchas negras sobre fondo claro" style="background:#f4eee2;border-radius:12px">
      <defs><mask id="${uid}"><rect width="600" height="220" fill="#fff"/>${holes.map(([x, y, r]) => `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="#000"/>`).join('')}</mask></defs>
      <g id="pal"><text x="300" y="168" text-anchor="middle" mask="url(#${uid})" style="font:900 150px var(--f-body);letter-spacing:6px;fill:#16120d">PERRO</text></g>
      ${noise.map(([x, y, r, k]) => k < 1.5 ? `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="#16120d"/>` : `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${(r * 2.2).toFixed(0)}" height="${(r * 1.2).toFixed(0)}" fill="#16120d" transform="rotate(${(k * 40).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`).join('')}
      <text id="out" x="300" y="168" text-anchor="middle" style="font:900 150px var(--f-body);letter-spacing:6px;fill:none;stroke:#E0523A;stroke-width:3;opacity:0">PERRO</text>
    </svg>
    <div class="ctrls" style="justify-content:center"><button type="button" class="btn sm accent" id="pi">Dame una pista</button><button type="button" class="btn sm" id="re">Empezar de nuevo</button></div>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Ejemplo propio inspirado en el del perro dálmata: aquí lo oculto es una palabra hecha de manchas.')}</div>`;
  const PIS = ['Mira las manchas unos segundos. ¿Ves algo con sentido o solo ruido?', 'Pista 1: hay <b>una palabra</b> escrita en grande.', 'Pista 2: es <b>un animal</b> de cinco letras.', 'Pista 3: el animal del ejemplo del tema.', '¡Ahí está! Las manchas no han cambiado: lo que cambió es el <b>conocimiento activado</b>. Prueba ahora a <b>no verla</b>: una vez construida la representación, cuesta volver atrás.'];
  const set = () => { el.querySelector('#t').innerHTML = PIS[paso]; el.querySelector('#out').style.opacity = paso === 4 ? .9 : 0; el.querySelector('#pi').textContent = paso >= 3 ? 'Muéstramela' : 'Dame una pista'; el.querySelector('#pi').disabled = paso === 4; };
  el.querySelector('#pi').addEventListener('click', () => { paso = Math.min(4, paso + 1); set(); });
  el.querySelector('#re').addEventListener('click', () => { paso = 0; set(); });
  set();
}

// ============================================================ 2.7 · ENMASCARAMIENTO
export function enmascaramiento(el) {
  const LET = 'ABDEHKMNRSUZ'.split('');
  let dur = 120, mascara = true, running = false, cur = null, log = {};
  const cleanups = [];
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><div class="slider"><label for="d">Tiempo de la letra antes de la máscara <output id="do"></output></label><input id="d" type="range" min="16" max="250" step="1" value="120"><div class="ends"><span>muy breve</span><span>largo</span></div></div>
      <button type="button" class="btn sm" id="mk" aria-pressed="true">Con máscara</button></div>
    <div class="arena" id="ar"></div>
    <div class="ctrls" id="op" style="justify-content:center"></div>
    <div class="results" id="res"></div>
    ${nota('Los tiempos son orientativos: dependen de la frecuencia de refresco de tu pantalla (normalmente unos 16 ms por fotograma).')}</div>`;
  const AR = el.querySelector('#ar'), OP = el.querySelector('#op'), D = el.querySelector('#d');
  const idle = () => { AR.innerHTML = `<div class="msg"><h4>Atrapa la letra</h4><p>Mira la cruz. Aparecerá una letra durante un instante y después una máscara la tapará. Di qué letra era.</p><button type="button" class="btn" data-go>Lanzar</button></div>`; };
  const frame = () => new Promise(r => requestAnimationFrame(r));
  const wait = async ms => { const t0 = performance.now(); while (performance.now() - t0 < ms - 4) { await frame(); if (!running) return; } };
  async function go() {
    if (running) return; running = true; OP.innerHTML = '';
    const l = pick(LET); cur = l;
    AR.innerHTML = `<div class="fix">+</div>`; await sleep(600); if (!running) return;
    AR.innerHTML = `<div style="font:800 76px var(--f-mono)">${l}</div>`; await frame(); await wait(dur); if (!running) return;
    AR.innerHTML = mascara ? `<div style="font:800 76px var(--f-mono);letter-spacing:-18px;opacity:.95">▓#▒</div>` : ''; await sleep(mascara ? 350 : 50); if (!running) return;
    AR.innerHTML = `<div class="msg"><p>¿Qué letra era?</p></div>`;
    const ops = shuffle([l, ...shuffle(LET.filter(x => x !== l)).slice(0, 3)]);
    OP.innerHTML = ops.map(o => `<button type="button" class="btn" data-a="${o}" style="min-width:56px;font:800 1.2rem var(--f-mono)">${o}</button>`).join('');
    running = false;
  }
  const show = () => {
    const ks = Object.keys(log).map(Number).sort((a, b) => a - b);
    el.querySelector('#res').innerHTML = ks.length ? `<div class="readout">${ks.slice(-4).map(k => `<div><div class="v">${pct(mean(log[k]))}</div><div class="l">~${k} ms</div></div>`).join('')}</div>
      <div class="insight" style="margin-top:10px">Cuanto <b>menos tiempo</b> tiene la letra antes de la máscara, más cuesta reconocerla: la máscara <b>interrumpe su procesamiento</b>. Así se estudia cuánto necesita un estímulo para hacerse <b>consciente</b> y se delimitan los <b>umbrales de consciencia</b>. ${mascara ? 'Prueba sin máscara al mismo tiempo.' : 'Sin máscara, la huella de la letra dura más y suele reconocerse mejor.'}</div>` : '';
  };
  el.addEventListener('click', e => {
    if (e.target.closest('[data-go]')) go();
    const a = e.target.closest('[data-a]'); if (a && cur) { const k = Math.round(dur / 10) * 10 * (mascara ? 1 : 1); (log[k] = log[k] || []).push(a.dataset.a === cur ? 1 : 0); AR.innerHTML = `<div class="msg"><h4>${a.dataset.a === cur ? '¡Correcto!' : 'Era la ' + cur}</h4><button type="button" class="btn" data-go>Otra</button></div>`; OP.innerHTML = ''; cur = null; show(); }
  });
  D.addEventListener('input', () => { dur = +D.value; el.querySelector('#do').textContent = '~' + dur + ' ms'; });
  el.querySelector('#mk').addEventListener('click', e => { mascara = !mascara; e.currentTarget.setAttribute('aria-pressed', String(mascara)); e.currentTarget.textContent = mascara ? 'Con máscara' : 'Sin máscara'; log = {}; show(); });
  keys({ Space: () => { if (!running && !cur) { go(); return true; } } }, cleanups);
  el.querySelector('#do').textContent = '~' + dur + ' ms';
  idle();
  return () => { running = false; cleanups.forEach(f => f()); };
}

// ============================================================ 2.8 · AFFORDANCES
const AFF = {
  martillo: { e: '🔨', n: 'Martillo', a: { adulto: ['golpear', 'agarrar', 'transportar'], nino: ['agarrar', 'golpear (con esfuerzo)'], gato: ['olfatear', 'apartar con la pata'] } },
  taza: { e: '☕', n: 'Taza', a: { adulto: ['asir', 'contener', 'transportar', 'beber'], nino: ['asir', 'contener', 'transportar'], gato: ['beber si está en el suelo', 'tirar'] } },
  silla: { e: '🪑', n: 'Silla', a: { adulto: ['sentarse', 'apoyar cosas', 'subirse'], nino: ['trepar', 'esconderse debajo'], gato: ['subirse de un salto', 'dormir encima'] } },
};
const ORG = [['adulto', '🧍 Persona adulta'], ['nino', '🧒 Niño pequeño'], ['gato', '🐈 Gato']];
export function affordances(el) {
  let o = 'taza', g = 'nino', lens = 'gibson';
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg(Object.entries(AFF).map(([k, v]) => [k, v.e + ' ' + v.n]), o, 'data-o')}</div>
    <div class="ctrls">${seg(ORG, g, 'data-g')}</div>
    <div class="ctrls">${seg([['constr', 'Pregunta constructivista'], ['gibson', 'Pregunta de Gibson']], lens, 'data-l')}</div>
    <div id="sc" style="display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center;background:var(--paper-2);border-radius:14px;padding:16px"></div>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Ejemplos ilustrativos: el tema solo pone los del martillo y la taza. La idea clave es que lo que se ofrece depende del objeto y de quién lo percibe.')}</div>`;
  const draw = () => {
    const A = AFF[o];
    el.querySelector('#sc').innerHTML = `<div style="font-size:4rem;line-height:1">${A.e}</div><div>${lens === 'gibson' ? `<div style="font-weight:700;margin-bottom:8px">¿Qué puedo hacer con esto?</div><div style="display:flex;flex-wrap:wrap;gap:6px">${A.a[g].map((x, i) => `<span class="netchip" style="--c:var(--teoria);animation:fadeUp .4s ${i * .08}s both">${esc(x)}</span>`).join('')}</div>` : `<div style="font-weight:700;margin-bottom:8px">¿Qué es esto?</div><div>Hipótesis → comparar con lo que sé → "<b>es un${o === 'taza' || o === 'silla' ? 'a' : ''} ${A.n.toLowerCase()}</b>".</div>`}</div>`;
    ['data-o', 'data-g', 'data-l'].forEach((a, i) => press(el, a, [o, g, lens][i]));
    el.querySelector('#t').innerHTML = lens === 'gibson' ? `Para Gibson no hace falta saber qué es: se percibe <b>directamente</b> lo que el objeto <b>ofrece</b> a <b>este</b> organismo (sus affordances). Cambia de organismo: las posibilidades cambian porque dependen también de sus capacidades.` : 'El enfoque constructivista pregunta <b>qué es</b> y lo resuelve con conocimiento previo e hipótesis. Gibson cambia la pregunta: <b>qué puedo hacer</b>.';
  };
  el.addEventListener('click', e => {
    const a = e.target.closest('[data-o]'); if (a) o = a.dataset.o;
    const b = e.target.closest('[data-g]'); if (b) g = b.dataset.g;
    const c = e.target.closest('[data-l]'); if (c) lens = c.dataset.l;
    if (a || b || c) draw();
  });
  draw();
}
