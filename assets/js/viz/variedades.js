// Interactivos del Tema 2 de APM (atención selectiva, dividida y sostenida).
// Solo tokens CSS; todo con <button>/<input> o puntero + teclado. Cada uno devuelve su cleanup.
import { esc, shuffle, clamp, mean, sleep, pick } from '../util.js';

const seg = (opts, cur, attr = 'data-k') => `<div class="seg" role="group">${opts.map(([k, l]) => `<button type="button" ${attr}="${k}" aria-pressed="${String(k) === String(cur)}">${l}</button>`).join('')}</div>`;
const press = (el, attr, k) => el.querySelectorAll(`[${attr}]`).forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute(attr) === String(k))));
const nota = t => `<p style="font-size:.8rem;color:var(--muted);margin:10px 0 0">${t}</p>`;
const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const T2 = '#/tema/apm-b1-t2/';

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
const ms = v => Math.round(v) + ' ms';

// ============================================================ PRISMA 3D: TRES FAMILIAS DE MODELOS
const FAM = [
  { n: 'Selección', e: '🔍', c: 'var(--orient)', q: '¿<b>Dónde</b> y con qué criterio se selecciona? Temprano o tarde, por rasgos físicos o por significado.', m: [
    ['Modelos de filtro', 'Broadbent (1958), Treisman, Deutsch y Deutsch (1963). Se ven a fondo en este tema.', 'filtros'],
    ['Foco y zoom', 'Eriksen y Eriksen (1974).', null],
    ['Filtro flexible', 'Johnston y Heinz (1978): mueve el momento del filtrado según el criterio y la demanda de recursos. Hace de puente con la familia de recursos.', 'flexible'],
  ] },
  { n: 'Recursos limitados', e: '⚖️', c: 'var(--control)', q: '¿<b>Cuánta</b> capacidad puede repartirse entre procesos simultáneos y con qué coste?', m: [
    ['Capacidad única', 'Kahneman (1973): una reserva general y amodal.', 'kahneman'],
    ['Capacidad múltiple', 'Navon y Gopher (1979); Wickens: recursos parcialmente específicos.', 'especificos'],
  ] },
  { n: 'Integradores', e: '🧩', c: 'var(--consc)', q: '¿Cómo se <b>coordina</b> un sistema con subsistemas (orientación, alerta, control)? Integra datos conductuales y neurofuncionales.', m: [
    ['Sistema Atencional Supervisor', 'Baddeley (2010). Se ve en el tema siguiente.', null],
    ['Problema del binding', 'Treisman y Zhang (2006). Se ve en el tema siguiente.', null],
    ['Redes atencionales', 'Posner y Petersen (1990). Se ven en el tema siguiente.', null],
  ] },
];
export function familias(el) {
  let i = 0, ang = 0, mi = 0;
  const N = FAM.length;
  el.innerHTML = `<div class="viz-body">
    <div class="scene3d wide" tabindex="0" aria-label="Prisma de las tres familias: usa las flechas para girarlo"><div class="carrusel prisma" id="ca">
      ${FAM.map((f, k) => `<div class="card3d" data-i="${k}" style="--c:${f.c};transform:rotateY(${k * 120}deg) translateZ(var(--rad))"><span class="emo">${f.e}</span><b>${f.n}</b></div>`).join('')}
    </div></div>
    <div class="ctrls" style="justify-content:center"><button type="button" class="btn sm" data-mv="-1" aria-label="Familia anterior">◀</button><span id="nm" style="font:700 1.05rem var(--f-display);min-width:170px;text-align:center"></span><button type="button" class="btn sm" data-mv="1" aria-label="Familia siguiente">▶</button></div>
    <svg viewBox="0 0 600 130" class="chart big grande" role="img" aria-label="Metáfora animada de la familia"><g id="m"></g></svg>
    <div id="chips" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center"></div>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const ca = el.querySelector('#ca'), sc = el.querySelector('.scene3d'), M = el.querySelector('#m');
  const info = () => {
    const f = FAM[i], m = f.m[mi];
    el.querySelector('#chips').innerHTML = f.m.map((x, k) => `<button type="button" class="netchip" data-m="${k}" aria-pressed="${k === mi}" style="--c:${f.c}">${x[0]}</button>`).join('');
    el.querySelector('#t').innerHTML = `${f.q}<br><b style="color:${f.c}">${m[0]}:</b> ${m[1]}${m[2] ? ` <a href="${T2}${m[2]}">Ver apartado →</a>` : ''}`;
  };
  const set = k => {
    const d = k - i; i = (k % N + N) % N; ang -= d * 120; mi = 0;
    ca.style.transform = `rotateX(-8deg) rotateY(${ang}deg)`;
    ca.querySelectorAll('.card3d').forEach(c => c.classList.toggle('on', +c.dataset.i === i));
    el.querySelector('#nm').innerHTML = `${FAM[i].e} ${FAM[i].n}`;
    info();
  };
  const dots = Array.from({ length: 12 }, (_, k) => ({ x: 30 + (k * 83) % 230, y: 15 + (k * 37) % 100 }));
  const draw = t => {
    const f = FAM[i], c = f.c; let s = '';
    if (i === 0) s = dots.map((d, k) => { const x = 30 + ((d.x + t * 50) % 230); return `<circle cx="${x}" cy="${d.y}" r="6" fill="${k % 4 === 0 ? c : 'var(--line-2)'}"/>`; }).join('')
      + `<path d="M285 8 L335 58 L335 72 L285 122" fill="none" stroke="var(--ink-2)" stroke-width="3"/><circle cx="${345 + ((t * .5) % 1) * 220}" cy="65" r="8" fill="${c}"/><text x="460" y="120" text-anchor="middle">pasa lo seleccionado</text>`;
    if (i === 1) { const a = .5 + .35 * Math.sin(t * 1.3); s = `<rect x="150" y="30" width="300" height="34" rx="17" fill="var(--paper-3)"/><rect x="150" y="30" width="${300 * a}" height="34" rx="17" fill="${c}"/><rect x="${150 + 300 * a}" y="30" width="${300 * (1 - a) * .9}" height="34" rx="0" fill="var(--orient)" opacity=".7"/>
      <text x="300" y="95" text-anchor="middle">una reserva limitada que se reparte entre dos tareas</text><text x="150" y="22">tarea A</text><text x="450" y="22" text-anchor="end">tarea B</text>`; }
    if (i === 2) { const P = [[300, 25], [200, 100], [400, 100]], L = ['alerta', 'orientación', 'control']; const on = Math.floor(t * 1.2) % 3;
      s = `<path d="M300 25 L200 100 L400 100 Z" fill="none" stroke="var(--line-2)" stroke-width="2"/>` + P.map((p, k) => `<circle cx="${p[0]}" cy="${p[1]}" r="${k === on ? 16 : 11}" fill="${c}" opacity="${k === on ? 1 : .45}"/><text x="${p[0] + (k ? (k === 1 ? -24 : 24) : 0)}" y="${p[1] + (k ? 5 : -2)}" text-anchor="${k === 1 ? 'end' : k === 2 ? 'start' : 'middle'}" ${k ? '' : 'dy="-18"'}>${L[k]}</text>`).join(''); }
    M.innerHTML = s;
  };
  const lp = visLoop(el, t => draw(RM() ? 1.5 : t));
  dragX(sc, dx => { ca.style.transform = `rotateX(-8deg) rotateY(${ang + dx * .4}deg)`; }, dx => { const st = Math.round(-dx * .4 / 120); ca.style.transform = `rotateX(-8deg) rotateY(${ang}deg)`; if (st) set(i + st); });
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-mv]'); if (b) set(i + +b.dataset.mv);
    const c = e.target.closest('.card3d'); if (c && +c.dataset.i !== i) set(i + ((+c.dataset.i - i + N) % N === 1 ? 1 : -1));
    const m = e.target.closest('[data-m]'); if (m) { mi = +m.dataset.m; info(); el.querySelector(`[data-m="${mi}"]`)?.focus(); }
  });
  sc.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { set(i + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { set(i - 1); e.preventDefault(); } });
  set(0); draw(1.5);
  return () => lp.stop();
}

// ============================================================ JUEGO: INHIBICIÓN DE RETORNO
export function ior(el) {
  const SOA = { corto: 100, largo: 700 };
  let modo = 'largo', running = false, cur = null;
  const data = { corto: { s: [], n: [] }, largo: { s: [], n: [] } };
  const cleanups = [];
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['corto', 'Intervalo corto (~100 ms)'], ['largo', 'Intervalo largo (~700 ms)']], modo)}</div>
    <div class="arena" id="ar"></div>
    <div class="respond"><button type="button" data-r="L">◀ Izquierda <kbd>←</kbd></button><button type="button" data-r="R">Derecha ▶ <kbd>→</kbd></button></div>
    <div class="results" id="res"></div>
    ${nota('Tiempos reales tuyos, con pocos ensayos: es una demostración, no una medida fiable. Los intervalos del juego son orientativos; el tema sitúa el efecto a partir de unos 300 ms.')}</div>`;
  const ar = el.querySelector('#ar');
  const scene = (cue, target) => `<svg viewBox="0 0 600 300" style="width:100%;height:100%">
    ${['L', 'R'].map(s => { const x = s === 'L' ? 70 : 430, on = cue === s; return `<rect x="${x}" y="100" width="100" height="100" rx="10" fill="${on ? '#f4eee2' : 'none'}" fill-opacity="${on ? .25 : 0}" stroke="#f4eee2" stroke-width="${on ? 8 : 2}" opacity="${on ? 1 : .5}"/>`; }).join('')}
    <text x="300" y="164" text-anchor="middle" style="font:400 40px var(--f-mono);fill:#f4eee2">+</text>
    ${target ? `<text x="${target === 'L' ? 120 : 480}" y="166" text-anchor="middle" style="font:700 52px var(--f-body);fill:#E39A2D">★</text>` : ''}</svg>`;
  const intro = () => { ar.innerHTML = `<div class="msg"><h4>Mira siempre la cruz</h4><p>Una caja se iluminará un instante (la pista no predice nada). Después aparecerá una ★ en una de las dos cajas: pulsa su lado lo antes posible.</p><button type="button" class="btn" data-start>Empezar (16 ensayos)</button></div>`; };
  intro();
  const show = () => {
    const out = k => { const d = data[k]; if (!d.s.length && !d.n.length) return '—'; return `misma caja <b>${d.s.length ? ms(mean(d.s)) : '—'}</b> · caja nueva <b>${d.n.length ? ms(mean(d.n)) : '—'}</b>`; };
    const d = data[modo]; let ins = '';
    if (d.s.length && d.n.length) {
      const dif = mean(d.s) - mean(d.n);
      ins = modo === 'largo'
        ? (dif > 0 ? `Con intervalo largo has tardado <b>${ms(dif)} más</b> en la caja que se iluminó: eso es la <b>inhibición de retorno</b>. La atención "evita" volver a donde ya estuvo.` : 'Con tan pocos ensayos puede no salir. El efecto típico es que, con intervalos de unos 300 ms o más, la caja ya señalada se responde <b>más lento</b> que la nueva.')
        : 'Con intervalo corto el tema no describe este efecto: compáralo con el largo. La inhibición de retorno aparece cuando ha pasado un intervalo moderado (unos 300 ms o más).';
    }
    el.querySelector('#res').innerHTML = `<div class="readout"><div><div class="v" style="font-size:1rem">${out('corto')}</div><div class="l">intervalo corto</div></div><div><div class="v" style="font-size:1rem">${out('largo')}</div><div class="l">intervalo largo</div></div></div>${ins ? `<div class="insight" style="margin-top:10px">${ins}</div>` : ''}`;
  };
  async function start() {
    if (running) return; running = true;
    const m = modo; data[m] = { s: [], n: [] };
    const trials = shuffle(Array.from({ length: 16 }, (_, k) => ({ cue: k % 2 ? 'L' : 'R', same: k % 4 < 2 })));
    for (const tr of trials) {
      if (!running) return;
      ar.innerHTML = scene(null); await sleep(700 + Math.random() * 500); if (!running) return;
      ar.innerHTML = scene(tr.cue); await sleep(90); if (!running) return;
      ar.innerHTML = scene(null); await sleep(Math.max(0, SOA[m] - 90)); if (!running) return;
      const tg = tr.same ? tr.cue : (tr.cue === 'L' ? 'R' : 'L');
      ar.innerHTML = scene(null, tg);
      const t0 = performance.now();
      const r = await new Promise(res => { cur = { tg, res, t0 }; setTimeout(() => { if (cur?.tg === tg && cur.t0 === t0) { cur = null; res(null); } }, 1600); });
      if (!running) return;
      if (r && r.ok && r.rt > 120) data[m][tr.same ? 's' : 'n'].push(r.rt);
    }
    running = false;
    ar.innerHTML = `<div class="msg"><h4>¡Hecho!</h4><p>Mira abajo tus tiempos. Prueba también el otro intervalo.</p><button type="button" class="btn" data-start>Repetir</button></div>`;
    show();
  }
  const answer = side => { if (!cur) return false; const c = cur; cur = null; c.res({ ok: side === c.tg, rt: performance.now() - c.t0 }); return true; };
  el.addEventListener('click', e => {
    if (e.target.closest('[data-start]')) start();
    const r = e.target.closest('[data-r]'); if (r) answer(r.dataset.r);
    const k = e.target.closest('[data-k]'); if (k && !running) { modo = k.dataset.k; press(el, 'data-k', modo); show(); }
  });
  keys({ ArrowLeft: () => answer('L'), ArrowRight: () => answer('R') }, cleanups);
  show();
  return () => { running = false; cur = null; cleanups.forEach(f => f()); };
}

// ============================================================ JUEGO: SOMBREADO (¿QUÉ SE CUELA?)
const SOMB = [
  { n: 'Cambia la voz', tipo: 'fisico', ev: 'voz', t: 'El mensaje ignorado pasa de una voz grave a una aguda.' },
  { n: 'Sube mucho el volumen', tipo: 'fisico', ev: 'vol', t: 'De repente el mensaje ignorado suena mucho más fuerte.' },
  { n: 'Cambia el tono', tipo: 'fisico', ev: 'tono', t: 'La voz del mensaje ignorado sube y baja de tono.' },
  { n: 'Pasa a otro idioma', tipo: 'sem', ev: 'idioma', t: 'El mensaje ignorado continúa en otro idioma.' },
  { n: 'Repite una palabra', tipo: 'sem', ev: 'rep', t: 'En el mensaje ignorado se repite muchas veces la misma palabra.' },
];
export function sombreado(el) {
  const ATT = ['el', 'barco', 'salió', 'del', 'puerto', 'al', 'amanecer', 'con', 'rumbo', 'a', 'la', 'isla'];
  const IGN = ['mi', 'abuela', 'cocinaba', 'cada', 'domingo', 'un', 'guiso', 'que', 'olía', 'a', 'canela', 'y', 'laurel'];
  const OTRO = ['the', 'garden', 'was', 'full', 'of', 'old', 'trees', 'and', 'birds'];
  let order = shuffle(SOMB), idx = 0, ok = 0, fb = '', lp = null, phase = 'play';
  el.innerHTML = `<div class="viz-body">
    <p style="margin:0 0 8px;font-size:.9rem">Imagina que <b>repites en voz alta</b> lo que oyes por el oído <b>izquierdo</b> (azul) e ignoras el derecho. A mitad del mensaje, en el derecho pasa algo.</p>
    <svg viewBox="0 0 600 200" class="chart big grande" role="img" aria-label="Escucha dicótica: dos mensajes, uno por cada oído"><g id="g"></g></svg>
    <div id="c"></div></div>`;
  const G = el.querySelector('#g'), C = el.querySelector('#c');
  const draw = t => {
    const it = order[Math.min(idx, order.length - 1)], ev = t > 2.2;
    const flow = (arr, y, col, i0, sty) => arr.slice(0, 7).map((w, k) => { const x = 30 + (((k * 88 - t * 70 - i0) % 616) + 616) % 616; return `<text x="${x}" y="${y}" text-anchor="middle" style="${sty(k)};fill:${col}">${esc(w)}</text>`; }).join('');
    let ign = IGN, sty = () => 'font:600 20px var(--f-body)', col = 'var(--muted)';
    if (ev && it.ev === 'voz') { col = 'var(--control)'; sty = () => 'font:italic 700 16px var(--f-body)'; }
    if (ev && it.ev === 'vol') sty = () => 'font:800 24px var(--f-body)';
    if (ev && it.ev === 'tono') sty = k => `font:600 20px var(--f-body);transform:translateY(${Math.sin(t * 6 + k) * 10}px);transform-box:fill-box`;
    if (ev && it.ev === 'idioma') ign = OTRO;
    if (ev && it.ev === 'rep') ign = Array(8).fill('canela');
    G.innerHTML = `<text x="16" y="30" class="ttl" style="fill:var(--orient)">🎧 Oído izquierdo · atendido (lo repites)</text>${flow(ATT, 70, 'var(--orient)', 0, () => 'font:700 17px var(--f-body)')}
      <line x1="10" y1="100" x2="590" y2="100" stroke="var(--line)" stroke-dasharray="4 5"/>
      <text x="16" y="130" class="ttl" style="fill:var(--muted)">🎧 Oído derecho · ignorado</text>${flow(ign, 172, col, 40, sty)}
      ${ev ? `<text x="590" y="130" text-anchor="end" style="fill:var(--control);font-weight:700">¡algo cambia!</text>` : ''}`;
  };
  const render = () => {
    if (idx >= order.length) { C.innerHTML = `<div class="readout"><div><div class="v">${ok}<small style="font-size:.9rem">/${order.length}</small></div><div class="l">predicciones correctas</div></div></div><div class="results"><div class="insight">Patrón clásico de Cherry: del canal ignorado se notan los cambios <b>físicos</b> (voz, volumen, tono), pero no los <b>semánticos</b> (idioma, repeticiones). Broadbent lo interpretó como un <b>filtro temprano</b>.</div></div><div class="ctrls" style="margin-top:10px"><button type="button" class="btn" id="again">Otra vez</button></div>`; return; }
    const it = order[idx];
    C.innerHTML = `<div style="font:600 .72rem var(--f-mono);color:var(--muted)">${idx + 1} / ${order.length} · aciertos: ${ok}</div>
      <div style="margin:8px 0;font-weight:700">${it.n}. ${it.t} Al terminar, ¿la persona lo recordaría?</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button type="button" class="btn" data-a="1" ${fb ? 'disabled' : ''}>Sí, lo notaría</button><button type="button" class="btn" data-a="0" ${fb ? 'disabled' : ''}>No, pasaría desapercibido</button></div>
      ${fb ? `<div class="results"><div class="insight">${fb}</div></div><div class="ctrls" style="margin-top:10px"><button type="button" class="btn accent" id="next">Siguiente →</button></div>` : ''}`;
    if (fb) C.querySelector('#next').focus();
  };
  el.addEventListener('click', e => {
    const a = e.target.closest('[data-a]');
    if (a && !fb) { const it = order[idx], yes = it.tipo === 'fisico', right = (a.dataset.a === '1') === yes; if (right) ok++;
      fb = `${right ? '✅ <b>¡Bien!</b>' : '❌'} ${yes ? 'Es un cambio <b>físico</b> saliente: sí se detecta en el canal ignorado.' : 'Es un cambio <b>semántico</b>: en la variante clásica suele pasar desapercibido.'}`; render(); return; }
    if (e.target.closest('#next')) { idx++; fb = ''; lp.reset(); render(); return; }
    if (e.target.closest('#again')) { order = shuffle(SOMB); idx = 0; ok = 0; fb = ''; lp.reset(); render(); }
  });
  lp = visLoop(el, t => draw(RM() ? 3 : t % 8));
  render(); draw(0);
  return () => lp.stop();
}

// ============================================================ JUEGO: AMPLITUD DE MEMORIA DIVIDIDA
export function splitSpan(el) {
  let running = false, pairs = [], typed = [], awaiting = false;
  const score = { oido: 0, orden: 0, otro: 0, ok: 0, n: 0 };
  const cleanups = [];
  el.innerHTML = `<div class="viz-body">
    <div class="arena light" id="ar" style="aspect-ratio:auto;min-height:220px"></div>
    <div id="pad" style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:10px"></div>
    <div class="results" id="res"></div>
    ${nota('Simulación visual del experimento auditivo: cada dígito aparece junto al oído por el que "suena". Los pares salen a la vez y muy seguidos, como en el original.')}</div>`;
  const ar = el.querySelector('#ar'), pad = el.querySelector('#pad');
  const head = (l, r) => `<svg viewBox="0 0 600 220" style="width:100%;height:auto"><circle cx="300" cy="115" r="62" fill="var(--paper-3)"/><text x="300" y="128" text-anchor="middle" style="font-size:44px">🙂</text>
    <rect x="212" y="95" width="22" height="42" rx="8" fill="var(--orient)"/><rect x="366" y="95" width="22" height="42" rx="8" fill="var(--control)"/>
    <text x="110" y="60" text-anchor="middle" style="font:700 19px var(--f-body);fill:var(--orient)">oído izquierdo</text><text x="490" y="60" text-anchor="middle" style="font:700 19px var(--f-body);fill:var(--control)">oído derecho</text>
    ${l != null ? `<text x="110" y="140" text-anchor="middle" style="font:800 64px var(--f-mono);fill:var(--orient)">${l}</text>` : ''}${r != null ? `<text x="490" y="140" text-anchor="middle" style="font:800 64px var(--f-mono);fill:var(--control)">${r}</text>` : ''}</svg>`;
  const intro = () => { ar.innerHTML = `<div class="msg"><h4>Tres pares de dígitos</h4><p>Saldrán a la vez un dígito por cada oído, tres veces seguidas y rápido. Luego escribe los <b>seis</b> en el orden que te resulte más fácil.</p><button type="button" class="btn" data-start>Escuchar</button></div>`; };
  intro();
  const drawPad = () => {
    pad.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<button type="button" class="btn sm" data-d="${d}" ${awaiting ? '' : 'disabled'}>${d}</button>`).join('')
      + `<button type="button" class="btn sm" data-del ${awaiting ? '' : 'disabled'} aria-label="Borrar">⌫</button>`;
  };
  drawPad();
  const showTyped = () => { ar.innerHTML = `<div class="msg"><h4>Escribe los 6 dígitos</h4><p style="font:800 2rem var(--f-mono);letter-spacing:.2em;min-height:1.3em">${typed.join('') || '·'}</p><p style="font-size:.85rem">Usa los botones o el teclado. ${typed.length}/6</p></div>`; };
  async function start() {
    if (running) return; running = true; awaiting = false; typed = []; drawPad();
    const dig = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6);
    pairs = [[dig[0], dig[1]], [dig[2], dig[3]], [dig[4], dig[5]]];
    ar.innerHTML = head(); await sleep(700);
    for (const [l, r] of pairs) { if (!running) return; ar.innerHTML = head(l, r); await sleep(520); if (!running) return; ar.innerHTML = head(); await sleep(130); }
    if (!running) return;
    awaiting = true; drawPad(); showTyped();
  }
  const finish = () => {
    awaiting = false; running = false; drawPad();
    const L = pairs.map(p => p[0]), R = pairs.map(p => p[1]);
    const s = typed.join(''), byEar = [L.concat(R).join(''), R.concat(L).join('')], byTime = [pairs.flat().join(''), pairs.map(p => [p[1], p[0]]).flat().join('')];
    const allIn = new Set(typed).size === 6 && typed.every(d => L.includes(d) || R.includes(d));
    const how = byEar.includes(s) ? 'oido' : byTime.includes(s) ? 'orden' : 'otro';
    score[how]++; score.n++; if (allIn) score.ok++;
    ar.innerHTML = `<div class="msg"><h4>${how === 'oido' ? 'Has agrupado por oído' : how === 'orden' ? 'Has seguido el orden par a par' : 'Otra organización'}</h4><p>Izquierdo: <b>${L.join(' ')}</b> · derecho: <b>${R.join(' ')}</b><br>Tú: <b>${s}</b></p><button type="button" class="btn" data-start>Otra ronda</button></div>`;
    el.querySelector('#res').innerHTML = `<div class="readout"><div><div class="v">${score.oido}</div><div class="l">rondas por oído</div></div><div><div class="v">${score.orden}</div><div class="l">rondas por orden</div></div><div><div class="v">${score.ok}/${score.n}</div><div class="l">rondas con los 6 dígitos</div></div></div>
      <div class="insight" style="margin-top:10px">Resultado clásico de Broadbent: casi todo el mundo recuerda <b>agrupando por oído</b> (primero un oído, luego el otro). El oído funciona como <b>canal</b> y unidad de selección; seguir el orden obliga a <b>conmutar</b> entre canales, y eso cuesta.</div>`;
  };
  const type = d => { if (!awaiting || typed.length >= 6) return false; typed.push(d); showTyped(); if (typed.length === 6) setTimeout(finish, 250); return true; };
  const del = () => { if (!awaiting) return false; typed.pop(); showTyped(); return true; };
  el.addEventListener('click', e => {
    if (e.target.closest('[data-start]')) start();
    const d = e.target.closest('[data-d]'); if (d) type(+d.dataset.d);
    if (e.target.closest('[data-del]')) del();
  });
  const km = { Backspace: del }; [1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(d => { km[String(d)] = () => type(d); });
  keys(km, cleanups);
  return () => { running = false; awaiting = false; cleanups.forEach(f => f()); };
}

// ============================================================ LABORATORIO DE FILTROS (5 MODELOS + SALTO DE CANAL)
const MOD = {
  broadbent: { n: 'Broadbent', c: 'var(--orient)', f: 'temprano', t: '<b>Filtro rígido (1958).</b> Todo entra al registro sensorial, pero el filtro deja pasar <b>un solo canal</b> por rasgos físicos (el oído). Lo demás decae sin llegar al significado.', salto: 'Se queda con el <b>oído izquierdo</b>: pasa a repetir el relato nuevo <b>C</b>. El contenido de A, ahora en el oído ignorado, no llega al significado.' },
  treisman: { n: 'Treisman', c: 'var(--consc)', f: 'temprano', t: '<b>Filtro atenuado (1964).</b> El canal ignorado <b>no se bloquea: se debilita</b>. En el "diccionario", las palabras de umbral bajo (★, como tu nombre) se reconocen igualmente.', salto: 'Con frecuencia <b>sigue el sentido</b> y continúa con <b>A</b> aunque llegue por el oído ignorado: aparecen intrusiones con significado.' },
  deutsch: { n: 'Deutsch y Deutsch', c: 'var(--control)', f: 'tardio', t: '<b>Selección tardía (1963).</b> Los dos mensajes llegan hasta el <b>significado</b>. La selección ocurre <b>a la salida</b>: solo uno pasa a la respuesta, según su <b>relevancia</b>.', salto: 'Tiende a elegir el relato <b>más coherente</b> y sigue con <b>A</b>, porque ya hay análisis de significado de A y de C.' },
  norman: { n: 'Norman', c: 'var(--control)', f: 'tardio', t: '<b>Selección tardía con pertinencia (1968).</b> Todo se identifica; gana la representación con más <b>evidencia sensorial + pertinencia</b> (metas, expectativas, memoria).', salto: 'Como Deutsch y Deutsch: compiten A y C ya identificadas y "gana" la más <b>pertinente</b>, la continuación de <b>A</b>.' },
  jh: { n: 'Johnston y Heinz', c: 'var(--alerta)', f: 'flex', t: '<b>Filtro flexible (1978).</b> El filtro <b>se mueve</b> según el criterio: físico → temprano (barato); semántico → tardío (más recursos).', salto: '' },
};
export function laboratorioFiltros(el, props = {}) {
  let m = MOD[props.modelo] ? props.modelo : 'broadbent', att = 'L', jump = false, crit = 'fisico', lp = null;
  const fijo = !!props.fijo;
  el.innerHTML = `<div class="viz-body">
    ${fijo ? '' : `<div class="ctrls">${seg(Object.entries(MOD).map(([k, v]) => [k, v.n]), m)}</div>`}
    <div class="ctrls" id="c2"></div>
    <svg viewBox="0 0 600 270" class="chart big flow-svg grande" role="img" aria-label="Flujo de información desde los dos oídos"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Las letras son relatos: A (el que se atiende al principio), B (el del otro oído) y C (el nuevo tras el salto). Animación ilustrativa de la comparativa del tema.')}</div>`;
  const G = el.querySelector('#g');
  const locus = () => { const f = MOD[m].f; return f === 'flex' ? (crit === 'fisico' ? 'temprano' : 'tardio') : f; };
  // relato que lleva cada oído
  const story = ch => !jump ? (ch === 'L' ? 'A' : 'B') : (ch === 'L' ? 'C' : 'A');
  // ¿hasta dónde llega una partícula? 'resp' (respuesta), 'sem' (significado y se para), 'fil' (se para en el filtro)
  const fate = ch => {
    const s = story(ch), early = locus() === 'temprano', attended = ch === att;
    if (!jump) {
      if (early) return attended ? 'resp' : (m === 'treisman' ? 'tenue' : 'fil');
      return attended ? 'resp' : 'sem';
    }
    // tras el salto (oído atendido = izquierdo)
    if (m === 'broadbent' || (m === 'jh' && crit === 'fisico')) return ch === 'L' ? 'resp' : 'fil';
    if (m === 'treisman') return s === 'A' ? 'tenuePasa' : 'sem';
    return s === 'A' ? 'resp' : 'sem';
  };
  const col = s => s === 'A' ? 'var(--alerta)' : s === 'B' ? 'var(--line-2)' : 'var(--orient)';
  const draw = t => {
    const lo = locus(), fX = lo === 'temprano' ? 213 : 427;
    const box = (x, y, w, h, l1, l2, on, acc) => `<g class="flow-node${on ? ' on' : ''}" style="--accent:${acc}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/><text x="${x + w / 2}" y="${y + h / 2 - 4}" text-anchor="middle" style="font-size:21px">${l1}</text><text class="sub" x="${x + w / 2}" y="${y + h / 2 + 18}" text-anchor="middle" style="font-size:16px">${l2}</text></g>`;
    let s = box(62, 92, 128, 86, 'Registro', 'sensorial', true, 'var(--base)')
      + box(236, 92, 160, 86, m === 'treisman' ? 'Diccionario' : 'Significado', m === 'treisman' ? 'umbrales ★' : 'semántico', true, 'var(--consc)')
      + box(458, 92, 136, 86, 'Respuesta', 'cap. limitada', true, 'var(--control)');
    s += `<rect x="${fX - 6}" y="70" width="12" height="130" rx="4" fill="${m === 'treisman' ? 'none' : 'var(--ink-2)'}" stroke="var(--ink-2)" stroke-width="3" ${m === 'treisman' ? 'stroke-dasharray="6 4"' : ''}/><text x="${fX}" y="60" text-anchor="middle" class="ttl" style="font-size:19px">${m === 'treisman' ? 'ATENUADOR' : 'FILTRO'}</text>`;
    s += `<text x="8" y="80" style="font-size:22px">👂</text><text x="8" y="215" style="font-size:22px">👂</text><text x="36" y="76" style="font:700 19px var(--f-body);fill:var(--muted)">izq.${att === 'L' ? ' ✓' : ''}</text><text x="36" y="232" style="font:700 19px var(--f-body);fill:var(--muted)">der.${att === 'R' ? ' ✓' : ''}</text>`;
    ['L', 'R'].forEach((ch, ci) => {
      const y0 = ci ? 205 : 70, st = story(ch), fa = fate(ch);
      for (let k = 0; k < 4; k++) {
        const ph = ((t * .22) + k / 4 + ci * .11) % 1, x = 30 + ph * 560;
        let y = y0 + (135 - y0) * clamp((x - 60) / 120, 0, 1), op = 1, r = 14, stop = 9999;
        if (fa === 'fil') stop = fX - 16;
        if (fa === 'sem') stop = 440;
        if (x > 180 && fa === 'tenue') { op = .35; r = 10; if (x > 330) { stop = 340; } }
        if (fa === 'tenuePasa' && x > 180) { op = x > 330 ? 1 : .45; r = x > 330 ? 14 : 10; }
        const xx = Math.min(x, stop); if (x > stop) op *= Math.max(0, 1 - (x - stop) / 50);
        if (op <= .02) continue;
        y += ci ? -4 : 4;
        s += `<g opacity="${op.toFixed(2)}"><circle cx="${xx}" cy="${y}" r="${r}" fill="${col(st)}"/><text x="${xx}" y="${y + 5}" text-anchor="middle" style="font:800 15px var(--f-mono);fill:var(--paper)">${st}</text></g>`;
      }
    });
    s += `<text x="300" y="264" text-anchor="middle" style="font:600 19px var(--f-body);fill:var(--muted)">${jump ? 'tras el salto: A → oído der. · C → oído izq.' : 'antes del salto: A por el izq. · B por el der.'}</text>`;
    G.innerHTML = s;
  };
  const show = () => {
    if (!fijo) press(el, 'data-k', m);
    el.querySelector('#c2').innerHTML = (m === 'jh' ? seg([['fisico', 'Regla: "sigue el oído izquierdo"'], ['sem', 'Regla: "sigue la historia con sentido"']], crit, 'data-cr') : '')
      + (fijo ? `<button type="button" class="btn sm" data-att>Atender al oído ${att === 'L' ? 'derecho' : 'izquierdo'}</button>` : `<button type="button" class="btn sm accent" data-jump>${jump ? '↺ Volver al inicio' : '⇄ Salto de canal'}</button>`);
    const v = MOD[m];
    let salto = v.salto;
    if (m === 'jh') salto = crit === 'fisico' ? 'Con la regla física se comporta como un filtro <b>temprano</b>: mantiene el oído izquierdo y repite <b>C</b>. Barato en recursos.' : 'Con la regla semántica opera <b>tarde</b>: sigue la historia con sentido, <b>A</b>. Más sensible al significado, pero más costoso (ley de costes).';
    el.querySelector('#t').innerHTML = `<span style="color:${v.c}">●</span> ${v.t}${jump ? `<br><b>¿Qué repite tras el salto?</b> ${salto}` : ''}`;
  };
  el.addEventListener('click', e => {
    const k = e.target.closest('[data-k]'); if (k) { m = k.dataset.k; show(); }
    const c = e.target.closest('[data-cr]'); if (c) { crit = c.dataset.cr; show(); }
    if (e.target.closest('[data-jump]')) { jump = !jump; att = 'L'; show(); el.querySelector('[data-jump]')?.focus(); }
    if (e.target.closest('[data-att]')) { att = att === 'L' ? 'R' : 'L'; show(); el.querySelector('[data-att]')?.focus(); }
  });
  lp = visLoop(el, t => draw(RM() ? 1.2 : t));
  show(); draw(0);
  return () => lp.stop();
}

// ============================================================ TREISMAN: DICCIONARIO DE UMBRALES
export function diccionario(el) {
  const W = [
    { w: '[tu nombre]', u: .18, por: 'relevancia biográfica' },
    { w: '«casa»', u: .36, por: 'palabra muy frecuente' },
    { w: '«ancla»', u: .62, por: 'palabra corriente', prim: .3 },
    { w: '«ornitorrinco»', u: .85, por: 'palabra rara' },
  ];
  let at = 60, ctx = false, lp = null;
  el.innerHTML = `<div class="viz-body">
    <p style="margin:0 0 8px;font-size:.9rem">Atiendes al oído izquierdo. Estas palabras llegan por el <b>derecho</b> (ignorado). Si la señal supera el <b>umbral</b> de la palabra (rayita), se reconoce.</p>
    <div class="ctrls"><div class="slider" style="flex:1;min-width:220px"><label for="at">Atenuación del canal ignorado <output id="ao"></output></label><input id="at" type="range" min="0" max="100" value="60"><div class="ends"><span>sin atenuar</span><span>muy atenuado</span></div></div>
      <button type="button" class="btn sm" id="ctx" aria-pressed="false">Contexto: "el barco echó el…"</button></div>
    <svg viewBox="0 0 600 330" class="chart big grande" role="img" aria-label="Activación de cada palabra frente a su umbral"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Valores ilustrativos: el tema no da cifras. La idea es que la señal ignorada llega debilitada y solo cruzan las palabras de umbral bajo.')}</div>`;
  const G = el.querySelector('#g');
  const draw = t => {
    const gain = 1 - at / 100 * .85;
    let s = `<text x="590" y="22" text-anchor="end" class="ttl">activación →</text>`;
    const rows = [{ w: '«ola» (oído atendido)', u: .5, por: 'canal atendido', att: true }, ...W];
    rows.forEach((r, k) => {
      const y = 30 + k * 60, u = r.prim && ctx ? r.prim : r.u, a = clamp((r.att ? .95 : .9 * gain) + .03 * Math.sin(t * 3 + k * 1.7), 0, 1), pass = a >= u;
      s += `<text x="10" y="${y + 16}" style="font:700 19px var(--f-body);fill:${r.att ? 'var(--orient)' : 'var(--ink)'}">${esc(r.w)}${pass ? ' ✔' : ''}</text>
        <rect x="10" y="${y + 26}" width="560" height="20" rx="10" fill="var(--paper-3)"/><rect x="10" y="${y + 26}" width="${560 * a}" height="20" rx="10" fill="${pass ? (r.att ? 'var(--orient)' : 'var(--consc)') : 'var(--line-2)'}"/>
        <line x1="${10 + 560 * u}" y1="${y + 20}" x2="${10 + 560 * u}" y2="${y + 52}" stroke="var(--ink)" stroke-width="4"/>`;
    });
    G.innerHTML = s;
  };
  const show = () => {
    el.querySelector('#ao').textContent = at + ' %';
    el.querySelector('#ctx').setAttribute('aria-pressed', String(ctx));
    const gain = 1 - at / 100 * .85, pas = W.filter(r => .9 * gain >= (r.prim && ctx ? r.prim : r.u));
    el.querySelector('#t').innerHTML = pas.length
      ? `Se reconocen: <b>${pas.map(r => esc(r.w)).join(', ')}</b> (${pas.map(r => r.prim && ctx ? 'primada por el contexto' : r.por).join('; ')}). La señal ignorada está <b>debilitada pero operativa</b>: por eso oyes tu nombre en una fiesta (efecto cóctel).`
      : 'Con tanta atenuación no cruza nada… salvo que el umbral sea muy bajo. Prueba a bajar la atenuación o a activar el contexto.';
  };
  el.querySelector('#at').addEventListener('input', e => { at = +e.target.value; show(); });
  el.querySelector('#ctx').addEventListener('click', () => { ctx = !ctx; show(); });
  lp = visLoop(el, t => draw(RM() ? 0 : t));
  show(); draw(0);
  return () => lp.stop();
}

// ============================================================ NORMAN: COMPETENCIA POR PERTINENCIA
export function pertinencia(el) {
  const MSG = [
    { l: '«…el tren de las ocho sale por la vía 2…»', d: .5, p: { tren: .45, amiga: .05, nada: .05 } },
    { l: '«…¡[tu nombre], estoy aquí!…»', d: .35, p: { tren: .2, amiga: .5, nada: .3 } },
    { l: '«…QUÉ CALOR HACE HOY…» (en voz muy alta)', d: .75, p: { tren: 0, amiga: 0, nada: 0 } },
  ];
  const META = [['tren', 'Esperas tu tren'], ['amiga', 'Buscas a una amiga'], ['nada', 'Sin meta concreta']];
  const OPS = ['1 · activación por los datos', '2 · asignación de pertinencia', '3 · mantenimiento en memoria inmediata', '4 · competencia', '5 · selección'];
  let meta = 'tren', lp = null;
  el.innerHTML = `<div class="viz-body">
    <p style="margin:0 0 8px;font-size:.9rem">En la estación te llegan tres mensajes y <b>los tres se identifican</b>. ¿Cuál gana la competencia final?</p>
    <div class="ctrls">${seg(META, meta)}<button type="button" class="btn sm accent" data-play>▶ Repetir</button></div>
    <svg viewBox="0 0 600 260" class="chart big grande" role="img" aria-label="Activación por datos y por pertinencia de tres mensajes"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Valores ilustrativos. Barra clara: activación por los datos (bottom-up). Barra intensa: pertinencia que aportan metas y expectativas (top-down).')}</div>`;
  const G = el.querySelector('#g');
  const tot = m => m.d + m.p[meta];
  const draw = t => {
    const step = Math.min(4, Math.floor(t / 1.1)), fd = clamp(t / 1.1, 0, 1), fp = clamp((t - 1.1) / 1.1, 0, 1);
    const win = MSG.reduce((b, m) => tot(m) > tot(b) ? m : b, MSG[0]);
    let s = `<text x="10" y="24" class="ttl" style="fill:var(--control);font-size:20px">${OPS[step]}</text>`;
    MSG.forEach((m, k) => {
      const y = 56 + k * 70, wd = 380 * m.d * fd / 1.25, wp = 380 * m.p[meta] * fp / 1.25, w = step >= 4 && m === win;
      s += `<text x="10" y="${y}" style="font:700 19px var(--f-body);fill:var(--ink)">${esc(m.l)}</text>
        <rect x="10" y="${y + 8}" width="${wd}" height="22" rx="6" fill="var(--control)" opacity=".35"/><rect x="${10 + wd}" y="${y + 8}" width="${wp}" height="22" rx="6" fill="var(--control)"/>
        ${step >= 3 ? `<text x="${20 + wd + wp}" y="${y + 25}" style="font:700 18px var(--f-mono);fill:var(--muted)">${Math.round(tot(m) * 100)}</text>` : ''}
        ${w ? `<text x="560" y="${y + 26}" text-anchor="middle" style="font-size:26px">🏆</text>` : ''}`;
    });
    G.innerHTML = s;
  };
  const show = () => {
    press(el, 'data-k', meta);
    const win = MSG.reduce((b, m) => tot(m) > tot(b) ? m : b, MSG[0]), loud = MSG[2];
    el.querySelector('#t').innerHTML = `Gana <b>${esc(win.l)}</b>. ${win === loud ? 'Sin una meta que dé pertinencia a otro mensaje, se impone el de más <b>evidencia sensorial</b>.' : 'No es el más intenso físicamente (el de la voz alta), sino el que suma más <b>evidencia + pertinencia</b>. La memoria aporta la pertinencia; la selección ocurre <b>a la salida</b>.'}`;
    lp?.reset();
  };
  lp = visLoop(el, t => draw(RM() ? 6 : t));
  el.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { meta = b.dataset.k; show(); } if (e.target.closest('[data-play]')) lp.reset(); });
  show(); draw(6);
  return () => lp.stop();
}

// ============================================================ JOHNSTON Y HEINZ: LEY DE COSTES
export function multimodo(el) {
  let pos = 20;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['20', 'Criterio físico (oído, timbre)'], ['80', 'Criterio semántico (categoría)']], '20')}</div>
    <div class="ctrls"><div class="slider" style="flex:1;min-width:220px"><label for="lo">Momento de la selección <output id="lout"></output></label><input id="lo" type="range" min="0" max="100" value="20"><div class="ends"><span>temprano</span><span>tardío</span></div></div></div>
    <svg viewBox="0 0 600 230" class="chart big grande" role="img" aria-label="Posición del filtro y costes"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Esquema ilustrativo de la "ley de costes": el tema no da cifras, solo la dirección del efecto.')}</div>`;
  const G = el.querySelector('#g');
  const draw = () => {
    const p = pos / 100, fx = 120 + p * 360;
    const bar = (y, l, v, c) => `<text x="20" y="${y + 14}" style="font:700 18px var(--f-body)">${l}</text><rect x="230" y="${y}" width="350" height="18" rx="9" fill="var(--paper-3)"/><rect x="230" y="${y}" width="${350 * v}" height="18" rx="9" fill="${c}"/>`;
    G.innerHTML = `<rect x="100" y="20" width="400" height="34" rx="10" fill="var(--paper-2)"/><text x="130" y="42" style="font:600 17px var(--f-body);fill:var(--muted)">rasgos físicos</text><text x="300" y="42" text-anchor="middle" style="font:600 17px var(--f-body);fill:var(--muted)">→</text><text x="470" y="42" text-anchor="end" style="font:600 17px var(--f-body);fill:var(--muted)">significado</text>
      <rect x="${fx - 6}" y="10" width="12" height="54" rx="4" fill="var(--alerta)"/><text x="${fx}" y="80" text-anchor="middle" class="ttl" style="fill:var(--alerta)">filtro</text>
      ${bar(100, 'Recursos consumidos', .15 + .8 * p * p, 'var(--control)')}${bar(135, 'Interferencia / latencia', .1 + .8 * p * p, 'var(--bad)')}${bar(170, 'Sensibilidad al significado', .1 + .85 * p, 'var(--consc)')}`;
    el.querySelector('#lout').textContent = p < .4 ? 'temprano' : p > .6 ? 'tardío' : 'intermedio';
    el.querySelector('#t').innerHTML = p < .4 ? 'Selección <b>temprana</b> (modo precategorial): eficiente en recursos, pero menos sensible al contenido. Es lo que hace el sistema si la regla es física.'
      : p > .6 ? 'Selección <b>tardía</b> (modo postcategorial): más sensible al significado, pero <b>costosa</b>: más recursos, latencias, errores e interferencia. Es la <b>ley de costes</b>.'
      : 'Un punto intermedio: el filtro <b>no tiene un locus fijo</b>; lo colocan las metas y el criterio de selección.';
    press(el, 'data-k', pos <= 40 ? '20' : pos >= 60 ? '80' : '');
  };
  el.querySelector('#lo').addEventListener('input', e => { pos = +e.target.value; draw(); });
  el.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { pos = +b.dataset.k; el.querySelector('#lo').value = pos; draw(); } });
  draw();
}

// ============================================================ NEISSER: CICLO PERCEPTIVO
export function neisser(el) {
  const P = [
    { n: 'Esquema', t: 'Esperas que las llaves estén en la mesa de la entrada.' },
    { n: 'Exploración', t: 'El esquema dirige la mirada hacia la mesa.' },
    { n: 'Muestreo', t: 'Recoges información: en la mesa no hay llaves, pero ves tu chaqueta.' },
    { n: 'Actualización', t: 'El esquema se corrige: "estarán en el bolsillo de la chaqueta". Y el ciclo vuelve a empezar.' },
  ];
  const SORP = { n: 'Sorpresa', t: 'Algo inesperado (un ruido en la cocina) obliga a <b>revisar el esquema</b> enseguida: la evidencia manda y se construye una hipótesis nueva.' };
  let surprise = 0, lp = null;
  el.innerHTML = `<div class="viz-body"><div class="ctrls"><button type="button" class="btn sm accent" data-s>⚡ Sorpresa</button></div>
    <svg viewBox="0 0 600 300" class="chart big grande" role="img" aria-label="Ciclo esquema, exploración, muestreo y actualización"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Ejemplo cotidiano ilustrativo; el ciclo y sus cuatro pasos son los del tema.')}</div>`;
  const G = el.querySelector('#g');
  const cx = 300, cy = 145, R = 105, pos = k => { const a = -Math.PI / 2 + k * Math.PI / 2; return [cx + Math.cos(a) * R * 1.55, cy + Math.sin(a) * R]; };
  let lastK = -1;
  const draw = t => {
    const ph = (t / 2.2) % 4, k = Math.floor(ph), a = -Math.PI / 2 + ph * Math.PI / 2;
    const tx = cx + Math.cos(a) * R * 1.55, ty = cy + Math.sin(a) * R, sp = surprise > 0;
    let s = `<ellipse cx="${cx}" cy="${cy}" rx="${R * 1.55}" ry="${R}" fill="none" stroke="var(--line-2)" stroke-width="3" stroke-dasharray="6 6"/>`;
    s += `<text x="${cx}" y="${cy - 8}" text-anchor="middle" style="font:700 19px var(--f-body);fill:var(--consc)">↓ top-down: esquemas</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" style="font:700 19px var(--f-body);fill:var(--alerta)">↑ bottom-up: la señal</text>`;
    P.forEach((p, i) => { const [x, y] = pos(i), on = i === k && !sp; s += `<g><rect x="${x - 76}" y="${y - 24}" width="152" height="48" rx="12" fill="${on ? 'var(--consc)' : 'var(--card)'}" stroke="var(--consc)" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" style="font:700 19px var(--f-body);fill:${on ? 'var(--paper)' : 'var(--ink)'}">${p.n}</text></g>`; });
    s += `<circle cx="${tx}" cy="${ty}" r="${sp ? 14 : 9}" fill="${sp ? 'var(--bad)' : 'var(--alerta)'}"/>`;
    G.innerHTML = s;
    if (sp) { surprise -= 1 / 60; if (surprise <= 0) { lastK = -1; } }
    if (k !== lastK && !sp) { lastK = k; el.querySelector('#t').innerHTML = `<b>${P[k].n}.</b> ${P[k].t}`; }
  };
  el.addEventListener('click', e => { if (e.target.closest('[data-s]')) { surprise = 2.5; el.querySelector('#t').innerHTML = `<b>${SORP.n}.</b> ${SORP.t}`; } });
  lp = visLoop(el, t => draw(RM() ? 0 : t));
  draw(0);
  return () => lp.stop();
}

// ============================================================ KAHNEMAN: UNA RESERVA COMÚN (CON PUPILA)
export function kahneman(el) {
  let ar = 55, a = 30, b = 30, auto = false, pup = .3, lp = null;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">
      <div class="slider"><label for="ka">Arousal <output id="kao"></output></label><input id="ka" type="range" min="0" max="100" value="55"><div class="ends"><span>muy bajo</span><span>muy alto</span></div></div>
      <div class="slider"><label for="kt1">Exigencia tarea A <output id="k1o"></output></label><input id="kt1" type="range" min="0" max="70" value="30"></div>
      <div class="slider"><label for="kt2">Exigencia tarea B <output id="k2o"></output></label><input id="kt2" type="range" min="0" max="70" value="30"></div>
      <button type="button" class="btn sm" id="au" aria-pressed="false">Tarea B automatizada</button></div>
    <svg viewBox="0 0 600 260" class="chart big grande" role="img" aria-label="Capacidad disponible, demanda de dos tareas y pupila"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Simulación ilustrativa: el tema describe la U invertida y la pupila como índice de esfuerzo, sin cifras.')}</div>`;
  const G = el.querySelector('#g');
  const cap = () => 25 + 75 * Math.exp(-((ar - 55) ** 2) / 900);
  const dem = () => a + (auto ? b * .3 : b);
  const draw = () => {
    const C = cap(), D = dem(), used = Math.min(C, D), over = D > C;
    const X = v => 30 + v / 100 * 330;
    let s = `<text x="30" y="24" class="ttl" style="font-size:20px">Capacidad disponible (según el arousal)</text>
      <rect x="30" y="36" width="330" height="40" rx="10" fill="var(--paper-3)"/><rect x="30" y="36" width="${X(C) - 30}" height="40" rx="10" fill="var(--control)" opacity=".18" stroke="var(--control)" stroke-width="2"/>
      <rect x="30" y="44" width="${X(Math.min(a, C)) - 30}" height="24" rx="6" fill="var(--alerta)"/><rect x="${X(Math.min(a, C))}" y="44" width="${Math.max(0, X(Math.min(D, C)) - X(Math.min(a, C)))}" height="24" rx="6" fill="var(--orient)"/>
      ${over ? `<rect x="${X(C)}" y="44" width="${Math.min(330, X(D)) - X(C)}" height="24" rx="6" fill="var(--bad)" opacity=".75"/>` : ''}
      <text x="30" y="100" style="font:700 19px var(--f-body);fill:var(--alerta)">■ tarea A</text><text x="140" y="100" style="font:700 19px var(--f-body);fill:var(--orient)">■ tarea B${auto ? ' (auto)' : ''}</text>${over ? '<text x="30" y="126" style="font:700 19px var(--f-body);fill:var(--bad)">■ no cabe → interferencia</text>' : ''}`;
    // mini U invertida
    const ux = v => 40 + v / 100 * 300, uy = c => 245 - (c - 25) / 75 * 80; let path = ''; for (let i = 0; i <= 100; i += 4) path += `${i ? 'L' : 'M'}${ux(i)} ${uy(25 + 75 * Math.exp(-((i - 55) ** 2) / 900))} `;
    s += `<text x="40" y="156" style="font:600 17px var(--f-body);fill:var(--muted)">U invertida del arousal</text><path d="${path}" fill="none" stroke="var(--control)" stroke-width="3.5"/><circle cx="${ux(ar)}" cy="${uy(C)}" r="9" fill="var(--control)"/><line x1="40" y1="247" x2="340" y2="247" class="axis"/>`;
    // ojo
    const pr = 14 + pup * 34;
    s += `<g transform="translate(480 150)"><path d="M-95 0 Q0 -70 95 0 Q0 70 -95 0 Z" fill="var(--card)" stroke="var(--ink-2)" stroke-width="3"/><circle r="48" fill="var(--orient)" opacity=".55"/><circle r="${pr.toFixed(1)}" fill="var(--ink)"/><circle cx="-12" cy="-14" r="6" fill="var(--paper)" opacity=".8"/></g>
      <text x="480" y="250" text-anchor="middle" style="font:600 18px var(--f-body);fill:var(--muted)">pupila (esfuerzo)</text>`;
    G.innerHTML = s;
  };
  const text = () => {
    const C = cap(), D = dem();
    el.querySelector('#kao').textContent = ar < 30 ? 'bajo' : ar > 80 ? 'excesivo' : 'adecuado';
    el.querySelector('#k1o').textContent = a; el.querySelector('#k2o').textContent = auto ? Math.round(b * .3) + ' (auto)' : b;
    el.querySelector('#au').setAttribute('aria-pressed', String(auto));
    el.querySelector('#t').innerHTML = D > C
      ? `La demanda conjunta (<b>${Math.round(D)}</b>) <b>supera</b> la capacidad del momento (<b>${Math.round(C)}</b>): aparece <b>interferencia</b> (más latencias, errores o abandono de una tarea). ${ar < 30 || ar > 80 ? 'Además, el arousal está lejos del óptimo y la capacidad baja.' : auto ? '' : 'Prueba a automatizar la tarea B.'}`
      : `Las dos tareas caben en la reserva común (<b>${Math.round(D)}</b> de <b>${Math.round(C)}</b>): pueden hacerse a la vez <b>si y solo si</b> la demanda conjunta no rebasa la capacidad. La pupila se dilata con el esfuerzo.`;
  };
  const upd = () => { text(); draw(); };
  el.querySelector('#ka').addEventListener('input', e => { ar = +e.target.value; upd(); });
  el.querySelector('#kt1').addEventListener('input', e => { a = +e.target.value; upd(); });
  el.querySelector('#kt2').addEventListener('input', e => { b = +e.target.value; upd(); });
  el.querySelector('#au').addEventListener('click', () => { auto = !auto; upd(); });
  lp = visLoop(el, () => { const tgt = clamp(Math.min(cap(), dem()) / 100, 0, 1); const np = pup + (tgt - pup) * .08; if (Math.abs(np - pup) > .001) { pup = np; draw(); } });
  pup = clamp(Math.min(cap(), dem()) / 100, 0, 1); upd();
  return () => lp.stop();
}

// ============================================================ NORMAN Y BOBROW: CURVAS RECURSO–RENDIMIENTO
export function normanBobrow(el) {
  let q = 80, r = 40, modo = 'una';
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['una', 'Una tarea'], ['sim', 'Doble: las dos por recursos'], ['asim', 'Doble: una por datos']], modo)}</div>
    <div class="ctrls" id="sl"></div>
    <svg viewBox="0 0 600 250" class="chart big grande" role="img" aria-label="Rendimiento según los recursos invertidos"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Curvas ilustrativas (como la Figura 6 del tema): el techo lo pone la calidad de los datos.')}</div>`;
  const G = el.querySelector('#g');
  const perf = (qq, rr) => { const Q = qq / 100, k = 1.4 / Math.pow(Math.max(Q, .08), 1.6); return Q * (1 - Math.exp(-rr / 100 * k)); };
  const X = v => 60 + v / 100 * 500, Y = v => 210 - v * 180;
  const curve = (qq, c, dash) => { let p = ''; for (let i = 0; i <= 100; i += 2) p += `${i ? 'L' : 'M'}${X(i)} ${Y(perf(qq, i))} `; return `<path d="${p}" fill="none" stroke="${c}" stroke-width="3.5" ${dash ? 'stroke-dasharray="7 5"' : ''}/><line x1="60" y1="${Y(qq / 100)}" x2="560" y2="${Y(qq / 100)}" stroke="${c}" stroke-dasharray="3 5" opacity=".6"/>`; };
  const axes = `<line x1="60" y1="210" x2="560" y2="210" class="axis"/><line x1="60" y1="25" x2="60" y2="210" class="axis"/><text x="56" y="20" class="ttl">rendimiento</text><text x="560" y="236" text-anchor="end">recursos invertidos →</text>`;
  const sliders = () => {
    el.querySelector('#sl').innerHTML = modo === 'una'
      ? `<div class="slider"><label for="q">Calidad de los datos <output id="qo"></output></label><input id="q" type="range" min="5" max="100" value="${q}"><div class="ends"><span>señal pobre</span><span>señal clara</span></div></div><div class="slider"><label for="r">Recursos invertidos <output id="ro"></output></label><input id="r" type="range" min="0" max="100" value="${r}"><div class="ends"><span>poco esfuerzo</span><span>mucho esfuerzo</span></div></div>`
      : `<div class="slider" style="flex:1"><label for="rp">Recursos para la tarea A (el resto, para B) <output id="rpo"></output></label><input id="rp" type="range" min="0" max="100" value="${r}"></div>`;
    el.querySelector('#q')?.addEventListener('input', e => { q = +e.target.value; draw(); });
    el.querySelector('#r')?.addEventListener('input', e => { r = +e.target.value; draw(); });
    el.querySelector('#rp')?.addEventListener('input', e => { r = +e.target.value; draw(); });
  };
  const draw = () => {
    let s = axes, txt = '';
    if (modo === 'una') {
      const p = perf(q, r), slope = perf(q, Math.min(100, r + 5)) - p;
      s += curve(q, 'var(--control)') + `<circle cx="${X(r)}" cy="${Y(p)}" r="9" fill="var(--control)" stroke="var(--card)" stroke-width="3"/><text x="558" y="${Y(q / 100) - 8}" text-anchor="end" style="font:700 18px var(--f-body);fill:var(--muted)">techo = calidad de los datos</text>`;
      el.querySelector('#qo').textContent = q + ' %'; el.querySelector('#ro').textContent = r + ' %';
      txt = slope > .01 ? 'Aquí la tarea está <b>limitada por los recursos</b>: si inviertes más atención, el rendimiento <b>sube</b> (hasta el techo que fijan los datos).'
        : q < 35 ? 'Aquí la tarea está <b>limitada por los datos</b>: la curva es una <b>meseta</b>. Esforzarse más no sirve; hay que <b>mejorar la señal</b> (más duración, contraste, menos ruido).'
          : 'Has llegado cerca del <b>techo</b>: más esfuerzo ya no mejora. A partir de aquí manda la <b>calidad de los datos</b>.';
    } else {
      const qa = 85, qb = modo === 'sim' ? 85 : 18, ra = r, rb = 100 - r;
      const sa = perf(qa, 100), sb = perf(qb, 100), da = perf(qa, ra), db = perf(qb, rb);
      s += curve(qa, 'var(--alerta)') + curve(qb, 'var(--orient)', true)
        + `<circle cx="${X(ra)}" cy="${Y(da)}" r="9" fill="var(--alerta)" stroke="var(--card)" stroke-width="3"/><circle cx="${X(rb)}" cy="${Y(db)}" r="9" fill="var(--orient)" stroke="var(--card)" stroke-width="3"/>
        <text x="70" y="40" style="font:700 18px var(--f-body);fill:var(--alerta)">A: pierde ${Math.round((sa - da) * 100)} puntos</text><text x="70" y="60" style="font:700 18px var(--f-body);fill:var(--orient)">B: pierde ${Math.round((sb - db) * 100)} puntos</text>`;
      el.querySelector('#rpo').textContent = `A ${ra} % · B ${rb} %`;
      txt = modo === 'sim' ? 'Las dos están limitadas por los recursos y compiten por la misma reserva: interferencia <b>simétrica</b>, rinden peor las dos.'
        : 'B (línea discontinua) está limitada por los <b>datos</b>: con menos recursos apenas cambia. Sufre A, la que necesita capacidad: interferencia <b>asimétrica</b>.';
    }
    G.innerHTML = s; el.querySelector('#t').innerHTML = txt;
  };
  el.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { modo = b.dataset.k; r = modo === 'una' ? 40 : 50; press(el, 'data-k', modo); sliders(); draw(); } });
  sliders(); draw();
}

// ============================================================ CUBO 3D DE RECURSOS MÚLTIPLES
const EJES = [
  { k: 'mod', n: 'Modalidad', v: ['visual', 'auditiva'] },
  { k: 'cod', n: 'Código', v: ['verbal', 'espacial'] },
  { k: 'res', n: 'Respuesta', v: ['manual', 'verbal'] },
];
const PRESETS = [
  { n: 'Dos tareas visuales y manuales', a: [0, 1, 0], b: [0, 1, 0] },
  { n: 'Visual + auditiva, ambas manuales', a: [0, 1, 0], b: [1, 1, 0] },
  { n: 'Conducir y conversar', a: [0, 1, 0], b: [1, 0, 1] },
];
export function recursosMultiples(el) {
  const T = { a: [0, 1, 0], b: [1, 0, 1] };
  let ry = -.6, rx = -.45, drag = null, lp = null;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls" style="gap:6px">${PRESETS.map((p, i) => `<button type="button" class="btn sm" data-p="${i}">${p.n}</button>`).join('')}</div>
    <svg viewBox="0 0 600 300" class="chart big grande" role="img" aria-label="Cubo de recursos: modalidad, código y respuesta" style="touch-action:pan-y;cursor:grab" tabindex="0" id="sv"><g id="g"></g></svg>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;margin-top:8px">
      ${['a', 'b'].map(t => `<div class="axis-card" style="--c:${t === 'a' ? 'var(--alerta)' : 'var(--orient)'}"><h5>Tarea ${t.toUpperCase()}</h5>${EJES.map((e, i) => `<div style="display:flex;align-items:center;gap:6px;margin-top:6px;flex-wrap:wrap"><span style="font-size:.8rem;min-width:74px">${e.n}</span>${seg(e.v.map((v, j) => [`${t}${i}${j}`, v]), `${t}${i}${T[t][i]}`, 'data-ax')}</div>`).join('')}</div>`).join('')}
    </div>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Arrastra o usa las flechas para girar el cubo. El grado de interferencia es ilustrativo: el tema solo dice que crece con el solapamiento y que nunca es nulo del todo (acoplamiento entre modalidades).')}</div>`;
  const G = el.querySelector('#g'), sv = el.querySelector('#sv');
  const proj = ([x, y, z]) => { const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx); const x1 = x * cy + z * sy, z1 = -x * sy + z * cy; const y1 = y * cx - z1 * sx, z2 = y * cx * 0 + y * sx + z1 * cx; const f = 520 / (520 + z2 * 60); return [300 + x1 * 88 * f, 150 + y1 * 88 * f, z2]; };
  const cell = v => v.map(i => i ? .5 : -.5);
  const draw = () => {
    const V = []; for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) V.push([x, y, z]);
    let s = '';
    const edges = []; V.forEach((a, i) => V.forEach((b, j) => { if (j > i && a.filter((c, k) => c !== b[k]).length === 1) edges.push([a, b]); }));
    edges.forEach(([a, b]) => { const p = proj(a), q = proj(b); s += `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="var(--line-2)" stroke-width="2"/>`; });
    // planos medios
    [[0, 0], [1, 0], [2, 0]].forEach(([ax]) => { const pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, w]) => { const v = [0, 0, 0]; v[ax] = 0; v[(ax + 1) % 3] = u; v[(ax + 2) % 3] = w; return proj(v); }); s += `<path d="M${pts.map(p => p[0] + ' ' + p[1]).join(' L')} Z" fill="none" stroke="var(--line)" stroke-dasharray="3 5"/>`; });
    // etiquetas de ejes
    EJES.forEach((e, i) => { [0, 1].forEach(j => { const v = [0, 0, 0]; v[i] = j ? 1.32 : -1.32; const p = proj(v); s += `<text x="${p[0]}" y="${p[1] + 6}" text-anchor="middle" style="font:700 21px var(--f-body);fill:var(--muted)">${e.v[j]}</text>`; }); });
    const same = T.a.every((v, i) => v === T.b[i]);
    const blobs = ['a', 'b'].map(t => { const p = proj(cell(T[t])); return { t, p }; }).sort((u, w) => w.p[2] - u.p[2]);
    blobs.forEach(({ t, p }, i) => { const c = t === 'a' ? 'var(--alerta)' : 'var(--orient)'; const dx = same ? (t === 'a' ? -10 : 10) : 0; s += `<circle cx="${p[0] + dx}" cy="${p[1]}" r="${same ? 30 : 22}" fill="${same ? 'var(--bad)' : c}" opacity=".18"/><circle cx="${p[0] + dx}" cy="${p[1]}" r="16" fill="${c}" stroke="var(--card)" stroke-width="3"/><text x="${p[0] + dx}" y="${p[1] + 5}" text-anchor="middle" style="font:800 16px var(--f-mono);fill:var(--paper)">${t.toUpperCase()}</text>`; });
    G.innerHTML = s;
  };
  const text = () => {
    const sh = EJES.filter((e, i) => T.a[i] === T.b[i]), n = sh.length;
    const lvl = ['baja (pero no nula)', 'moderada', 'alta', 'máxima'][n];
    el.querySelector('#t').innerHTML = `Comparten <b>${n}</b> de 3 ejes${n ? ` (${sh.map(e => e.n.toLowerCase()).join(', ')})` : ''}: interferencia <b>${lvl}</b>. ${n === 0 ? 'Usan recursos distintos, pero hay <b>conexiones entre modalidades</b>: por ejemplo, el habla concurrente perturba la atención visual al conducir. Parcial segregación, parcial acoplamiento.' : n === 3 ? 'Mismo sentido, mismo código y misma salida: compiten por los mismos recursos específicos.' : 'Cuanto más se solapan en modalidad, código o salida, más coste conjunto.'}`;
    ['a', 'b'].forEach(t => EJES.forEach((e, i) => [0, 1].forEach(j => el.querySelector(`[data-ax="${t}${i}${j}"]`)?.setAttribute('aria-pressed', String(T[t][i] === j)))));
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-ax]'); if (b) { const [t, i, j] = [b.dataset.ax[0], +b.dataset.ax[1], +b.dataset.ax[2]]; T[t][i] = j; text(); draw(); }
    const p = e.target.closest('[data-p]'); if (p) { const pr = PRESETS[+p.dataset.p]; T.a = [...pr.a]; T.b = [...pr.b]; text(); draw(); }
  });
  sv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, ry, rx }; sv.setPointerCapture?.(e.pointerId); });
  sv.addEventListener('pointermove', e => { if (!drag) return; ry = drag.ry + (e.clientX - drag.x) * .01; rx = clamp(drag.rx - (e.clientY - drag.y) * .01, -1.2, 1.2); draw(); });
  const up = () => { drag = null; }; sv.addEventListener('pointerup', up); sv.addEventListener('pointercancel', up);
  sv.addEventListener('keydown', e => { const m = { ArrowLeft: [-.15, 0], ArrowRight: [.15, 0], ArrowUp: [0, -.15], ArrowDown: [0, .15] }[e.key]; if (m) { ry += m[0]; rx = clamp(rx + m[1], -1.2, 1.2); draw(); e.preventDefault(); } });
  lp = visLoop(el, () => { if (!drag && !RM()) { ry += .004; draw(); } });
  text(); draw();
  return () => lp.stop();
}

// ============================================================ RELOJ CIRCADIANO DE LA VIGILANCIA
export function circadiano(el) {
  let h = 10, auto = true, mono = false, carga = false, lp = null;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><div class="slider" style="flex:1;min-width:220px"><label for="hh">Hora del día <output id="ho"></output></label><input id="hh" type="range" min="0" max="23.75" step=".25" value="10"></div>
      <button type="button" class="btn sm" id="mo" aria-pressed="false">+ Tarea monótona y larga</button><button type="button" class="btn sm" id="ca" aria-pressed="false">+ Carga de trabajo</button></div>
    <svg viewBox="0 0 600 300" class="chart big grande" role="img" aria-label="Reloj de 24 horas con la vigilancia"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('La forma de la curva es ilustrativa; las dos franjas de valle (03–05 h y 13–15 h) son las del tema.')}</div>`;
  const G = el.querySelector('#g');
  const vig = x => { const d = (a, b) => { const z = Math.abs(a - b); return Math.min(z, 24 - z); }; let v = .85 - .5 * Math.exp(-(d(x, 4) ** 2) / 3) - .25 * Math.exp(-(d(x, 14) ** 2) / 1.6); if (mono) v -= .12; if (carga) v -= .08; return clamp(v, .05, 1); };
  const valle = x => (x >= 3 && x < 5) || (x >= 13 && x < 15);
  const draw = () => {
    const cx = 170, cy = 150, R0 = 50, R1 = 125;
    const ang = x => x / 24 * Math.PI * 2 - Math.PI / 2;
    let path = ''; for (let i = 0; i <= 96; i++) { const x = i / 4, r = R0 + (R1 - R0) * vig(x); path += `${i ? 'L' : 'M'}${cx + Math.cos(ang(x)) * r} ${cy + Math.sin(ang(x)) * r} `; }
    let s = `<circle cx="${cx}" cy="${cy}" r="${R1}" fill="none" stroke="var(--line)"/><circle cx="${cx}" cy="${cy}" r="${R0}" fill="var(--paper-2)"/>`;
    [[3, 5], [13, 15]].forEach(([a, b]) => { const p1 = [cx + Math.cos(ang(a)) * (R1 + 10), cy + Math.sin(ang(a)) * (R1 + 10)], p2 = [cx + Math.cos(ang(b)) * (R1 + 10), cy + Math.sin(ang(b)) * (R1 + 10)]; s += `<path d="M${cx} ${cy} L${p1[0]} ${p1[1]} A${R1 + 10} ${R1 + 10} 0 0 1 ${p2[0]} ${p2[1]} Z" fill="var(--bad)" opacity=".12"/>`; });
    s += `<path d="${path}Z" fill="var(--alerta)" opacity=".25" stroke="var(--alerta)" stroke-width="3"/>`;
    [0, 3, 6, 9, 12, 15, 18, 21].forEach(x => { s += `<text x="${cx + Math.cos(ang(x)) * (R1 + 22)}" y="${cy + Math.sin(ang(x)) * (R1 + 22) + 5}" text-anchor="middle" style="font:700 19px var(--f-mono);fill:var(--muted)">${String(x).padStart(2, '0')}</text>`; });
    const hx = cx + Math.cos(ang(h)) * (R1 + 4), hy = cy + Math.sin(ang(h)) * (R1 + 4);
    s += `<line x1="${cx}" y1="${cy}" x2="${hx}" y2="${hy}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="7" fill="var(--ink)"/>`;
    const v = vig(h);
    s += `<text x="350" y="60" class="ttl" style="font-size:20px">Vigilancia ahora</text><rect x="350" y="72" width="220" height="22" rx="11" fill="var(--paper-3)"/><rect x="350" y="72" width="${220 * v}" height="22" rx="11" fill="${valle(h) ? 'var(--bad)' : 'var(--alerta)'}"/>
      <text x="350" y="130" class="ttl" style="font-size:20px">Riesgo de lapsos</text><rect x="350" y="142" width="220" height="22" rx="11" fill="var(--paper-3)"/><rect x="350" y="142" width="${220 * (1 - v)}" height="22" rx="11" fill="var(--bad)" opacity=".75"/>
      <text x="350" y="205" style="font:800 34px var(--f-mono);fill:var(--ink)">${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}</text>`;
    G.innerHTML = s;
  };
  const text = () => {
    el.querySelector('#ho').textContent = `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;
    el.querySelector('#mo').setAttribute('aria-pressed', String(mono)); el.querySelector('#ca').setAttribute('aria-pressed', String(carga));
    el.querySelector('#t').innerHTML = (h >= 3 && h < 5) ? '<b>Valle de madrugada (03:00–05:00).</b> Suben los lapsos y los errores: mala hora para conducir largo o vigilar monitores.'
      : (h >= 13 && h < 15) ? '<b>Valle posprandial (13:00–15:00).</b> La depresión de después de comer: conviene evitar tareas críticas o repartir turnos.'
      : `Fuera de los valles. ${mono || carga ? 'Aun así, la monotonía y la carga <b>se suman</b> y bajan la vigilancia a cualquier hora.' : 'En pruebas cognitivas, anota la hora: así no confundes el efecto de la hora con diferencias entre personas.'}`;
  };
  el.querySelector('#hh').addEventListener('input', e => { h = +e.target.value; auto = false; text(); draw(); });
  el.querySelector('#mo').addEventListener('click', () => { mono = !mono; text(); draw(); });
  el.querySelector('#ca').addEventListener('click', () => { carga = !carga; text(); draw(); });
  let last = 0;
  lp = visLoop(el, t => { if (!auto || RM()) return; h = (10 + t * 1.2) % 24; el.querySelector('#hh').value = h; if (t - last > .2) { last = t; text(); } draw(); });
  text(); draw();
  return () => lp.stop();
}

// ============================================================ JUEGO: CLAVES TEMPORALES (EXPECTATIVA)
export function expectativa(el) {
  const ISI = { pronto: 450, tarde: 1500 };
  let running = false, cur = null; const cleanups = [];
  el.innerHTML = `<div class="viz-body"><div class="arena" id="ar"></div>
    <div class="respond" style="grid-template-columns:1fr"><button type="button" data-hit>¡Ya! <kbd>Espacio</kbd></button></div>
    <div class="results" id="res"></div>
    ${nota('En este juego la pista acierta 4 de cada 5 veces (dato del juego, no del tema). Tus tiempos son reales, pero con pocos ensayos: es una demostración.')}</div>`;
  const ar = el.querySelector('#ar');
  const intro = () => { ar.innerHTML = `<div class="msg"><h4>¿Pronto o tarde?</h4><p>Verás la pista <b>PRONTO</b> o <b>TARDE</b>. Después aparecerá un círculo: pulsa en cuanto lo veas. No te adelantes.</p><button type="button" class="btn" data-start>Empezar (20 ensayos)</button></div>`; };
  intro();
  const scene = (cue, tg) => `<svg viewBox="0 0 600 300" style="width:100%;height:100%">${cue ? `<text x="300" y="70" text-anchor="middle" style="font:800 34px var(--f-display);fill:#E39A2D">${cue === 'pronto' ? '⏩ PRONTO' : '⏳ TARDE'}</text>` : ''}
    <text x="300" y="170" text-anchor="middle" style="font:400 40px var(--f-mono);fill:#f4eee2">+</text>${tg ? '<circle cx="300" cy="225" r="34" fill="#E39A2D"/>' : ''}</svg>`;
  async function start() {
    if (running) return; running = true;
    const R = { v: [], i: [], early: 0 };
    const trials = shuffle(Array.from({ length: 20 }, (_, k) => ({ cue: k % 2 ? 'pronto' : 'tarde', valid: k % 10 < 8 })));
    for (const tr of trials) {
      if (!running) return;
      ar.innerHTML = scene(null); await sleep(600 + Math.random() * 400); if (!running) return;
      ar.innerHTML = scene(tr.cue);
      const when = tr.valid ? tr.cue : (tr.cue === 'pronto' ? 'tarde' : 'pronto');
      let early = false; cur = { early: () => { early = true; } };
      await sleep(ISI[when]); if (!running) return;
      if (early) { R.early++; ar.innerHTML = `<div class="msg"><h4>¡Te adelantaste!</h4></div>`; cur = null; await sleep(700); continue; }
      ar.innerHTML = scene(tr.cue, true);
      const t0 = performance.now();
      const rt = await new Promise(res => { const tok = {}; cur = { tok, hit: () => res(performance.now() - t0) }; setTimeout(() => { if (cur?.tok === tok) { cur = null; res(null); } }, 1500); });
      cur = null; if (!running) return;
      if (rt && rt > 100) R[tr.valid ? 'v' : 'i'].push(rt);
    }
    running = false;
    ar.innerHTML = `<div class="msg"><h4>Fin</h4><button type="button" class="btn" data-start>Repetir</button></div>`;
    const mv = mean(R.v), mi = mean(R.i);
    el.querySelector('#res').innerHTML = `<div class="readout"><div><div class="v">${R.v.length ? ms(mv) : '—'}</div><div class="l">pista válida</div></div><div><div class="v">${R.i.length ? ms(mi) : '—'}</div><div class="l">pista inválida</div></div><div><div class="v">${R.early}</div><div class="l">anticipaciones</div></div></div>
      <div class="insight" style="margin-top:10px">${R.v.length && R.i.length ? (mi > mv ? `Has tardado <b>${ms(mi - mv)} más</b> cuando la pista te engañaba: es el <b>coste</b> de la clave inválida. La atención se había preparado para otro <b>momento</b>.` : 'Esta vez no ha salido la diferencia (son pocos ensayos). Lo típico: clave válida → TR más breves; inválida → TR más largos y más errores.') : ''} La atención no solo va al <b>dónde</b>: también al <b>cuándo</b>.</div>`;
  }
  const hit = () => { if (!cur) return false; if (cur.hit) { const c = cur; cur = null; c.hit(); } else cur.early?.(); return true; };
  el.addEventListener('click', e => { if (e.target.closest('[data-start]')) start(); if (e.target.closest('[data-hit]')) hit(); });
  ar.addEventListener('pointerdown', e => { if (running && !e.target.closest('button')) hit(); });
  keys({ ' ': () => { if (!running) return false; hit(); return true; } }, cleanups);
  return () => { running = false; cur = null; cleanups.forEach(f => f()); };
}

// ============================================================ JUEGO: DETECCIÓN DE SEÑALES
export function deteccion(el) {
  let inten = 'media', freq = 'rara', running = false, cur = null, stats = null; const cleanups = [];
  const OP = { debil: .16, media: .3, fuerte: .55 }, PR = { rara: .2, frecuente: .5 };
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['debil', 'Señal débil'], ['media', 'Media'], ['fuerte', 'Fuerte']], inten, 'data-i')}${seg([['rara', 'Señales raras (20 %)'], ['frecuente', 'Frecuentes (50 %)']], freq, 'data-f')}</div>
    <div class="arena light" id="ar"></div>
    <div class="respond"><button type="button" data-a="1">Sí, hay señal <kbd>S</kbd></button><button type="button" data-a="0">No hay <kbd>N</kbd></button></div>
    <div class="tds-matrix" id="m" style="margin-top:12px"></div>
    <div class="results" id="res"></div>
    ${nota('La señal es un anillo tenue en el centro del ruido. Porcentajes del juego, no del tema.')}</div>`;
  const ar = el.querySelector('#ar');
  const intro = () => { ar.innerHTML = `<div class="msg"><h4>¿Hay un anillo en el ruido?</h4><p>Cada imagen dura medio segundo. Después responde si había señal (un anillo en el centro) o solo ruido.</p><button type="button" class="btn" data-start>Empezar (20 ensayos)</button></div>`; };
  intro();
  const noise = sig => { let s = ''; for (let k = 0; k < 260; k++) { const x = Math.random() * 600, y = Math.random() * 300; s += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="10" height="10" fill="var(--ink)" opacity="${(Math.random() * .35).toFixed(2)}"/>`; } return `<svg viewBox="0 0 600 300" style="width:100%;height:100%">${s}${sig ? `<circle cx="300" cy="150" r="46" fill="none" stroke="var(--ink)" stroke-width="12" opacity="${OP[inten]}"/>` : ''}</svg>`; };
  const paint = () => {
    const s = stats || { hit: 0, miss: 0, fa: 0, cr: 0 };
    const c = (cls, t, v) => `<div class="c ${cls}"><b>${t}</b><span class="pct">${v}</span></div>`;
    el.querySelector('#m').innerHTML = `<div></div><div class="h">Dijiste "sí"</div><div class="h">Dijiste "no"</div><div class="h">Había señal</div>${c('ok', 'Aciertos', s.hit)}${c('bad', 'Omisiones', s.miss)}<div class="h">Solo ruido</div>${c('bad', 'Falsas alarmas', s.fa)}${c('ok', 'Rechazos correctos', s.cr)}`;
  };
  paint();
  async function start() {
    if (running) return; running = true; stats = { hit: 0, miss: 0, fa: 0, cr: 0 }; paint(); el.querySelector('#res').innerHTML = '';
    const nSig = Math.round(20 * PR[freq]);
    const trials = shuffle(Array.from({ length: 20 }, (_, k) => k < nSig));
    for (const sig of trials) {
      if (!running) return;
      ar.innerHTML = `<div class="fix">+</div>`; await sleep(500); if (!running) return;
      ar.innerHTML = noise(sig); await sleep(500); if (!running) return;
      ar.innerHTML = `<div class="msg"><h4>¿Había señal?</h4></div>`;
      const yes = await new Promise(res => { cur = res; });
      if (!running) return;
      stats[sig ? (yes ? 'hit' : 'miss') : (yes ? 'fa' : 'cr')]++; paint();
    }
    running = false;
    ar.innerHTML = `<div class="msg"><h4>Fin</h4><p>Cambia la intensidad o la frecuencia y vuelve a probar.</p><button type="button" class="btn" data-start>Repetir</button></div>`;
    const s = stats, hr = s.hit / Math.max(1, s.hit + s.miss), far = s.fa / Math.max(1, s.fa + s.cr);
    el.querySelector('#res').innerHTML = `<div class="insight">Tasa de aciertos <b>${Math.round(hr * 100)} %</b> · tasa de falsas alarmas <b>${Math.round(far * 100)} %</b>. ${far < .1 && hr < .7 ? 'Has usado un criterio <b>conservador</b>: pocos "sí", pocas falsas alarmas pero más omisiones. Es lo típico cuando las señales son raras.' : far > .25 ? 'Has usado un criterio <b>liberal</b>: muchos "sí", más aciertos pero también más falsas alarmas.' : 'Un criterio equilibrado.'} ${inten === 'debil' ? 'Con señal débil baja la <b>sensibilidad (d′)</b>: cuesta distinguir señal y ruido, por mucho que cambies el criterio.' : ''}</div>`;
  }
  const answer = y => { if (!cur) return false; const c = cur; cur = null; c(y); return true; };
  el.addEventListener('click', e => {
    if (e.target.closest('[data-start]')) start();
    const a = e.target.closest('[data-a]'); if (a) answer(a.dataset.a === '1');
    const i = e.target.closest('[data-i]'); if (i && !running) { inten = i.dataset.i; press(el, 'data-i', inten); }
    const f = e.target.closest('[data-f]'); if (f && !running) { freq = f.dataset.f; press(el, 'data-f', freq); }
  });
  keys({ s: () => answer(true), S: () => answer(true), n: () => answer(false), N: () => answer(false) }, cleanups);
  return () => { running = false; cur = null; cleanups.forEach(f => f()); };
}

// ============================================================ ACTIVACIÓN: U INVERTIDA + EEG
const ONDAS = [
  { n: 'Delta', hz: 1.2, a: 34, t: 'sueño profundo', max: 15 },
  { n: 'Theta', hz: 2.6, a: 26, t: 'somnolencia o activación baja', max: 32 },
  { n: 'Alfa', hz: 4.5, a: 20, t: 'reposo relajado (ojos cerrados)', max: 50 },
  { n: 'Beta', hz: 9, a: 11, t: 'alerta y actividad mental sostenida', max: 101 },
];
export function activacion(el) {
  let act = 50, tarea = 'simple', lp = null;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['simple', 'Tarea sencilla'], ['compleja', 'Tarea compleja']], tarea)}</div>
    <div class="ctrls"><div class="slider" style="flex:1;min-width:220px"><label for="ac">Nivel de activación <output id="aco"></output></label><input id="ac" type="range" min="0" max="100" value="50"><div class="ends"><span>somnolencia</span><span>sobreexcitación</span></div></div></div>
    <div class="ctrls" style="gap:6px"><button type="button" class="btn sm" data-f="-22">😴 Poco sueño</button><button type="button" class="btn sm" data-f="15">☕ Café</button><button type="button" class="btn sm" data-f="-25">🍷 Alcohol / sedantes</button><button type="button" class="btn sm" data-f="30">😰 Estrés alto</button></div>
    <svg viewBox="0 0 600 300" class="chart big grande" role="img" aria-label="Curva en U invertida y ondas del EEG"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Curva y ondas ilustrativas. Gamma (la más rápida) se asocia al procesamiento rápido y la integración, no a un nivel de activación concreto, así que no aparece en el deslizador.')}</div>`;
  const G = el.querySelector('#g');
  const opt = () => tarea === 'simple' ? 62 : 44, wid = () => tarea === 'simple' ? 1100 : 600;
  const perf = v => Math.exp(-((v - opt()) ** 2) / wid());
  const onda = () => ONDAS.find(o => act < o.max);
  const draw = t => {
    const X = v => 40 + v / 100 * 520, Y = p => 170 - p * 130;
    let path = ''; for (let i = 0; i <= 100; i += 2) path += `${i ? 'L' : 'M'}${X(i)} ${Y(perf(i))} `;
    let s = `<line x1="40" y1="172" x2="560" y2="172" class="axis"/><path d="${path}" fill="none" stroke="var(--alerta)" stroke-width="3.5"/>
      <text x="${X(10)}" y="40" text-anchor="middle" style="fill:var(--bad);font-weight:700">lentitud</text><text x="${X(92)}" y="40" text-anchor="middle" style="fill:var(--bad);font-weight:700">precipitación</text>
      <text x="${X(opt())}" y="28" text-anchor="middle" style="fill:var(--ok);font-weight:700">óptimo</text>
      <circle cx="${X(act)}" cy="${Y(perf(act))}" r="10" fill="var(--alerta)" stroke="var(--card)" stroke-width="3"/><text x="40" y="190" style="font:600 17px var(--f-body);fill:var(--muted)">rendimiento según la activación</text>`;
    const o = onda(); let w = '';
    for (let x = 0; x <= 520; x += 3) { const y = 250 + Math.sin((x / 520) * o.hz * Math.PI * 2 * 2 - t * o.hz * 2) * o.a * (.85 + .15 * Math.sin(x * .05 + t)); w += `${x ? 'L' : 'M'}${40 + x} ${y.toFixed(1)} `; }
    s += `<path d="${w}" fill="none" stroke="var(--consc)" stroke-width="2.5"/><text x="40" y="214" style="font:700 18px var(--f-body);fill:var(--consc)">EEG: domina ${o.n} · ${o.t}</text>`;
    G.innerHTML = s;
  };
  const text = () => {
    const p = perf(act), o = onda();
    el.querySelector('#aco').textContent = act < 30 ? 'baja' : act > 75 ? 'excesiva' : 'media';
    el.querySelector('#t').innerHTML = (act < opt() - 25 ? '<b>Activación baja:</b> respuestas lentas y más fallos de control.'
      : act > opt() + 22 ? `<b>Activación excesiva:</b> respuestas precipitadas y más errores${tarea === 'compleja' ? '; en una tarea compleja el exceso <b>satura el control</b> antes' : ''}.`
        : '<b>Zona óptima:</b> despierta para responder con agilidad, sin perder finura.') + ` ${o.n === 'Alfa' ? 'Más alfa = relajación y menor disponibilidad atencional.' : o.n === 'Beta' ? 'Más beta = alerta y procesamiento activo.' : ''} Rendimiento: ${Math.round(p * 100)} %.`;
    press(el, 'data-k', tarea);
  };
  el.querySelector('#ac').addEventListener('input', e => { act = +e.target.value; text(); });
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-k]'); if (b) { tarea = b.dataset.k; text(); }
    const f = e.target.closest('[data-f]'); if (f) { act = clamp(act + +f.dataset.f, 0, 100); el.querySelector('#ac').value = act; text(); }
  });
  lp = visLoop(el, t => draw(RM() ? 0 : t));
  text(); draw(0);
  return () => lp.stop();
}

// ============================================================ HABITUACIÓN: EL TREN DE CADA NOCHE
export function habituacion(el) {
  let R = [], cur = 1, inten = 'suave', pausa = false, anim = 0, timer = null, lp = null, autoOn = false;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['suave', 'Estímulo frecuente y suave'], ['intenso', 'Intenso o espaciado']], inten)}</div>
    <div class="ctrls" style="gap:6px"><button type="button" class="btn sm accent" data-tren>🚆 Pasa el tren</button><button type="button" class="btn sm" data-auto aria-pressed="false">▶ Automático</button><button type="button" class="btn sm" data-pausa>⏸ Unos días fuera</button><button type="button" class="btn sm" data-sirena>🚨 Algo nuevo e intenso</button><button type="button" class="btn sm" data-reset>↺ Reiniciar</button></div>
    <svg viewBox="0 0 600 260" class="chart big grande" role="img" aria-label="Respuesta de orientación en cada presentación"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Valores ilustrativos. Barras: respuesta de orientación (como la respuesta electrodérmica o la dilatación pupilar) en cada presentación.')}</div>`;
  const G = el.querySelector('#g');
  const msgs = { start: 'Pulsa "Pasa el tren" varias veces y mira cómo baja la respuesta de orientación.' };
  const draw = t => {
    const last = R[R.length - 1], k = anim > 0 ? anim : 0;
    let s = `<line x1="40" y1="200" x2="580" y2="200" class="axis"/><text x="40" y="20" class="ttl">respuesta de orientación</text>`;
    R.slice(-18).forEach((r, i) => { const x = 50 + i * 29, h = r.v * 150; s += `<rect x="${x}" y="${200 - h}" width="22" height="${h}" rx="5" fill="${r.tipo === 'sirena' ? 'var(--bad)' : r.tipo === 'pausa' ? 'var(--consc)' : 'var(--alerta)'}"/><text x="${x + 11}" y="216" text-anchor="middle" style="font:600 13px var(--f-mono);fill:var(--muted)">${r.tipo === 'sirena' ? '🚨' : R.length - Math.min(18, R.length) + i + 1}</text>`; });
    if (k > 0 && last) { const x = 600 - (1 - k) * 700; s += `<text x="${x}" y="250" style="font-size:30px">${last.tipo === 'sirena' ? '🚨' : '🚆'}</text>`; const e = (last.v || 0) * k; s += `<text x="560" y="60" text-anchor="middle" style="font-size:${26 + 30 * e}px">${e > .5 ? '😳' : e > .2 ? '😐' : '😴'}</text>`; }
    else s += `<text x="560" y="60" text-anchor="middle" style="font-size:26px">😴</text>`;
    G.innerHTML = s;
    if (anim > 0) anim = Math.max(0, anim - 1 / 70);
  };
  const say = h => { el.querySelector('#t').innerHTML = h; };
  const tren = () => {
    if (pausa) { cur = cur + (1 - cur) * .6; pausa = false; R.push({ v: cur, tipo: 'pausa' }); say('<b>Recuperación espontánea:</b> tras un tiempo sin el estímulo, la respuesta <b>reaparece</b> en parte.'); }
    else { R.push({ v: cur, tipo: 'tren' }); say(R.length < 3 ? msgs.start : cur < .2 ? 'El tren ya es <b>ruido de fondo</b>: sin novedad ni consecuencias, el sistema reduce la ganancia atencional y libera recursos.' : `La respuesta baja ${inten === 'suave' ? '<b>rápido</b>: estímulo frecuente y suave' : '<b>más despacio</b>: estímulo intenso o espaciado'}.`); }
    cur = Math.max(.03, cur * (inten === 'suave' ? .68 : .86)); anim = 1;
  };
  el.addEventListener('click', e => {
    if (e.target.closest('[data-tren]')) tren();
    if (e.target.closest('[data-pausa]')) { pausa = true; say('Pasan unos días sin oír el tren… Pulsa "Pasa el tren" para ver qué ocurre.'); }
    if (e.target.closest('[data-sirena]')) { R.push({ v: 1, tipo: 'sirena' }); cur = Math.max(cur, .8); anim = 1; say('<b>Deshabituación:</b> un evento nuevo o más intenso hace reaparecer con fuerza la respuesta de orientación.'); }
    if (e.target.closest('[data-reset]')) { R = []; cur = 1; pausa = false; say(msgs.start); }
    const b = e.target.closest('[data-k]'); if (b) { inten = b.dataset.k; press(el, 'data-k', inten); R = []; cur = 1; say(msgs.start); }
    const au = e.target.closest('[data-auto]'); if (au) { autoOn = !autoOn; au.setAttribute('aria-pressed', String(autoOn)); clearInterval(timer); if (autoOn) timer = setInterval(tren, 1100); }
  });
  lp = visLoop(el, t => draw(t));
  say(msgs.start); draw(0);
  return () => { lp.stop(); clearInterval(timer); };
}
