// Interactivos del Tema 1 de APM (introducción a la atención).
// Solo tokens CSS; todo con <button>/<input> o puntero + teclado. Cada uno devuelve su cleanup.
import { esc, shuffle, clamp, mean, sleep, pick } from '../util.js';

const seg = (opts, cur, attr = 'data-k') => `<div class="seg" role="group">${opts.map(([k, l]) => `<button type="button" ${attr}="${k}" aria-pressed="${k === cur}">${l}</button>`).join('')}</div>`;
const press = (el, attr, k) => el.querySelectorAll(`[${attr}]`).forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute(attr) === k)));
const nota = t => `<p style="font-size:.8rem;color:var(--muted);margin:10px 0 0">${t}</p>`;
const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Bucle de animación que solo corre mientras el interactivo está en pantalla.
function visLoop(el, fn) {
  let raf = null, vis = false, t0 = performance.now();
  const f = now => { fn((now - t0) / 1000); raf = vis ? requestAnimationFrame(f) : null; };
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(f); });
  io.observe(el);
  return { stop() { io.disconnect(); cancelAnimationFrame(raf); raf = null; vis = false; }, reset() { t0 = performance.now(); } };
}
// Arrastre horizontal con puntero (toque y ratón). onMove(dx) durante; onEnd(dx) al soltar.
function dragX(node, onMove, onEnd) {
  let x0 = null;
  const down = e => { x0 = e.clientX; node.setPointerCapture?.(e.pointerId); node.classList.add('drag'); };
  const move = e => { if (x0 != null) onMove(e.clientX - x0); };
  const up = e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; node.classList.remove('drag'); onEnd(dx); };
  node.addEventListener('pointerdown', down); node.addEventListener('pointermove', move);
  node.addEventListener('pointerup', up); node.addEventListener('pointercancel', up);
}

// ============================================================ CUBO 3D: 4 DIMENSIONES
export function cuboDimensiones(el) {
  const D = [
    { n: 'Conductual', e: '⏱️', c: 'var(--orient)', t: 'Se mira lo que <b>se ve en la conducta</b>: tiempos de reacción, orientación motora hacia un estímulo, ejecución más eficiente cuando estamos focalizados.' },
    { n: 'Fisiológica', e: '👁️', c: 'var(--alerta)', t: 'Se miran los <b>correlatos biológicos</b>: dilatación pupilar, cambios en el EEG (ondas alfa y beta) y activación del sistema nervioso autónomo que prepara para responder.' },
    { n: 'Cognitiva', e: '🧩', c: 'var(--control)', t: 'Se miran los <b>mecanismos de selección, filtrado y control</b>: inhibir distractores, repartir recursos limitados y la supervisión ejecutiva de estructuras prefrontales.' },
    { n: 'Fenomenológica', e: '💭', c: 'var(--consc)', t: 'Se mira la <b>vivencia subjetiva</b> de "estar atento": la experiencia consciente del propio foco. Conecta con la psicología de la consciencia.' },
  ];
  let i = 0, ang = 0;
  el.innerHTML = `<div class="viz-body">
    <div class="scene3d" tabindex="0" aria-label="Cubo de las dimensiones: usa las flechas para girarlo"><div class="cubo" id="cb">
      ${D.map((d, k) => `<div class="cara" style="--c:${d.c};transform:rotateY(${k * 90}deg) translateZ(var(--half))"><span class="emo">${d.e}</span>${d.n}</div>`).join('')}
      <div class="cara tapa" style="transform:rotateX(90deg) translateZ(var(--half))">atención</div>
      <div class="cara tapa" style="transform:rotateX(-90deg) translateZ(var(--half))">atención</div>
    </div></div>
    <div class="ctrls" style="justify-content:center">${seg(D.map((d, k) => [k, d.n]), 0, 'data-d')}</div>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const cb = el.querySelector('#cb'), sc = el.querySelector('.scene3d');
  const show = () => { cb.style.transform = `rotateX(-12deg) rotateY(${ang}deg)`; press(el, 'data-d', String(i)); el.querySelector('#t').innerHTML = `<b style="color:${D[i].c}">${D[i].n}.</b> ${D[i].t}`; };
  const set = k => { i = (k % 4 + 4) % 4; const tg = -i * 90; ang = tg + 360 * Math.round((ang - tg) / 360); show(); };
  dragX(sc, dx => { cb.style.transform = `rotateX(-12deg) rotateY(${ang + dx * .6}deg)`; }, dx => { ang = Math.round((ang + dx * .6) / 90) * 90; i = (Math.round(-ang / 90) % 4 + 4) % 4; show(); });
  el.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) set(+b.dataset.d); });
  sc.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { set(i + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { set(i - 1); e.preventDefault(); } });
  // pequeña vuelta de presentación
  let timer = null;
  if (!RM()) { ang = -200; cb.style.transform = `rotateX(-12deg) rotateY(${ang}deg)`; timer = setTimeout(() => set(0), 60); } else set(0);
  return () => clearTimeout(timer);
}

// ============================================================ MAPA DE SALIENCIA
export function saliencia(el) {
  const COLS = 8, ROWS = 5, W = 600, H = 330;
  let items = [], w = .2;
  const mk = () => {
    // Escena: casi todo círculos grises; un elemento muy contrastado (salida bottom-up)
    // y unos pocos cuadrados azules (lo que buscas: top-down).
    items = [];
    const cells = shuffle(Array.from({ length: COLS * ROWS }, (_, k) => k));
    cells.forEach((c, k) => {
      const kind = k === 0 ? 'pop' : k < 4 ? 'meta' : k < 9 ? 'sq' : 'ci';
      items.push({ c, kind, x: 50 + (c % COLS) * 71, y: 45 + Math.floor(c / COLS) * 60 });
    });
  };
  el.innerHTML = `<div class="viz-body">
    <p style="margin:0 0 8px;font-size:.9rem">Tu meta: <b>encontrar los cuadrados azules</b> <span style="display:inline-block;width:12px;height:12px;background:var(--orient);vertical-align:-1px"></span>. Pero hay un elemento que <b>salta a la vista</b> por su contraste.</p>
    <svg viewBox="0 0 ${W} ${H}" class="chart big" role="img" aria-label="Mapa de saliencia"><g id="g"></g></svg>
    <div class="ctrls"><div class="slider" style="flex:1;min-width:220px"><label for="w">Peso del procesamiento <output id="wo"></output></label><input id="w" type="range" min="0" max="100" value="20"><div class="ends"><span>bottom-up (estímulo)</span><span>top-down (meta)</span></div></div>
      <button type="button" class="btn sm" id="nv">Nueva escena</button></div>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Simulación ilustrativa: el "calor" de cada elemento mezcla su contraste con lo que buscas. El tema no da cifras.')}</div>`;
  const G = el.querySelector('#g');
  let fx = 300, fy = 160, tx = 300, ty = 160;
  const sal = it => {
    const bu = it.kind === 'pop' ? 1 : it.kind === 'meta' ? .35 : it.kind === 'sq' ? .3 : .08;
    const td = it.kind === 'meta' ? 1 : it.kind === 'sq' ? .45 : it.kind === 'pop' ? .1 : .05;
    return (1 - w) * bu + w * td;
  };
  const draw = () => {
    const best = items.reduce((a, b) => sal(b) > sal(a) ? b : a, items[0]);
    tx = best.x; ty = best.y;
    G.innerHTML = items.map(it => {
      const s = sal(it);
      const halo = `<circle cx="${it.x}" cy="${it.y}" r="${16 + s * 20}" fill="var(--alerta)" opacity="${(s * .55).toFixed(2)}"/>`;
      const shape = it.kind === 'ci' ? `<circle cx="${it.x}" cy="${it.y}" r="11" fill="var(--line-2)"/>`
        : it.kind === 'pop' ? `<circle cx="${it.x}" cy="${it.y}" r="13" fill="var(--control)" stroke="var(--ink)" stroke-width="2"/>`
        : `<rect x="${it.x - 11}" y="${it.y - 11}" width="22" height="22" rx="2" fill="${it.kind === 'meta' ? 'var(--orient)' : 'var(--line-2)'}"/>`;
      return halo + shape;
    }).join('') + `<circle id="foco" r="30" fill="none" stroke="var(--ink)" stroke-width="3" stroke-dasharray="6 5"/>`;
    el.querySelector('#wo').textContent = w < .35 ? 'más bottom-up' : w > .65 ? 'más top-down' : 'equilibrado';
    el.querySelector('#t').innerHTML = best.kind === 'pop'
      ? 'Gana lo <b>saliente</b>: el elemento de alto contraste capta la atención de forma automática (<b>bottom-up</b>), aunque no sea lo que buscas.'
      : 'Gana lo que <b>buscas</b>: tus objetivos y expectativas (<b>top-down</b>) suben el valor de los cuadrados azules en el mapa.';
    placeFoco();
  };
  const placeFoco = () => { const f = G.querySelector('#foco'); if (f) { f.setAttribute('cx', fx); f.setAttribute('cy', fy); } };
  const lp = visLoop(el, () => { fx += (tx - fx) * .12; fy += (ty - fy) * .12; placeFoco(); });
  el.querySelector('#w').addEventListener('input', e => { w = e.target.value / 100; draw(); });
  el.querySelector('#nv').addEventListener('click', () => { mk(); draw(); });
  mk(); draw();
  if (RM()) { fx = tx; fy = ty; placeFoco(); }
  return () => lp.stop();
}

// ============================================================ MODELO DE LENTE (BRUNSWIK)
export function lente(el) {
  const CUES = [
    { n: 'Indicador A', v: .9, l: 'muy fiable' },
    { n: 'Indicador B', v: .6, l: 'fiable' },
    { n: 'Indicador C', v: .3, l: 'poco fiable' },
    { n: 'Indicador D', v: .05, l: 'casi no informa' },
  ];
  let peso = [.25, .25, .25, .25], uso = [true, true, true, true], ronda = 0, hist = [];
  el.innerHTML = `<div class="viz-body">
    <svg viewBox="0 0 600 260" class="chart big" role="img" aria-label="Modelo de lente"><g id="g"></g></svg>
    <div class="ctrls" id="cu" style="justify-content:center"></div>
    <div class="ctrls" style="justify-content:center"><button type="button" class="btn accent" id="act">Actuar y recibir retroalimentación ↻</button><button type="button" class="btn sm" id="rs">Empezar de cero</button></div>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Ilustrativo: la fiabilidad de cada indicador (validez ecológica) está inventada para el ejemplo. Lo que importa es la lógica del modelo.')}</div>`;
  const G = el.querySelector('#g');
  const prec = () => { const sw = uso.reduce((s, u, k) => s + (u ? peso[k] : 0), 0) || 1; return uso.reduce((s, u, k) => s + (u ? peso[k] / sw * CUES[k].v : 0), 0); };
  const draw = () => {
    const ys = [50, 100, 150, 200];
    const pr = prec();
    G.innerHTML = `<defs><marker id="lnA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink-2)"/></marker></defs>
      <rect x="10" y="95" width="100" height="60" rx="12" fill="var(--base-tint)" stroke="var(--base)" stroke-width="2"/><text x="60" y="122" text-anchor="middle" class="ttl">Entorno</text><text x="60" y="140" text-anchor="middle">lo que hay</text>
      <rect x="490" y="95" width="100" height="60" rx="12" fill="var(--consc-tint)" stroke="var(--consc)" stroke-width="2"/><text x="540" y="122" text-anchor="middle" class="ttl">Juicio</text><text x="540" y="140" text-anchor="middle">lo percibido</text>
      ${CUES.map((c, k) => `<path d="M110 125 Q200 ${ys[k]} 250 ${ys[k]}" fill="none" stroke="var(--base)" stroke-width="${1 + c.v * 6}" opacity=".55"/>
        <path d="M350 ${ys[k]} Q400 ${ys[k]} 490 125" fill="none" stroke="var(--consc)" stroke-width="${uso[k] ? 1 + peso[k] * 14 : 1}" opacity="${uso[k] ? .8 : .15}" ${uso[k] ? '' : 'stroke-dasharray="4 5"'}/>
        <rect x="250" y="${ys[k] - 17}" width="100" height="34" rx="9" fill="var(--card)" stroke="var(--line-2)"/><text x="300" y="${ys[k] + 5}" text-anchor="middle" style="font:700 13px var(--f-body);fill:var(--ink)">${c.n.replace('Indicador ', 'Ind. ')}</text>
        ${uso[k] ? `<circle r="5" fill="var(--consc)"><animateMotion dur="${2.2 - peso[k] * 1.5}s" repeatCount="indefinite" path="M350 ${ys[k]} Q400 ${ys[k]} 490 125"/></circle>` : ''}`).join('')}
      <path d="M540 155 Q540 245 300 245 Q60 245 60 155" fill="none" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#lnA)"/>
      <text x="300" y="238" text-anchor="middle">acción → retroalimentación</text>
      <text x="200" y="25" text-anchor="middle">validez ecológica</text><text x="420" y="25" text-anchor="middle">peso que les das</text>`;
    el.querySelector('#cu').innerHTML = CUES.map((c, k) => `<button type="button" class="netchip" data-c="${k}" aria-pressed="${uso[k]}" style="--c:var(--consc)">${c.n} · ${c.l}</button>`).join('');
    el.querySelector('#t').innerHTML = `Precisión del juicio: <b>${Math.round(pr * 100)} %</b>${ronda ? ` (ronda ${ronda})` : ''}. ${ronda === 0 ? 'Al principio el observador da el <b>mismo peso</b> a todos los indicadores. Pulsa "Actuar": la acción le dirá cuánto se ha equivocado.' : pr > .8 ? 'El observador ya <b>pondera según la fiabilidad</b>: confía en los indicadores válidos y casi ignora los que no informan.' : 'Cada acción da <b>retroalimentación</b> y el observador reajusta los pesos hacia los indicadores más fiables.'}`;
  };
  el.addEventListener('click', e => {
    const c = e.target.closest('[data-c]');
    if (c) { const k = +c.dataset.c; uso[k] = !uso[k]; if (!uso.some(Boolean)) uso[k] = true; draw(); el.querySelector(`[data-c="${k}"]`)?.focus(); }
    if (e.target.closest('#act')) { ronda++; const tgt = CUES.map(c => c.v * c.v); const s = tgt.reduce((a, b) => a + b, 0); peso = peso.map((p, k) => p + (tgt[k] / s - p) * .45); draw(); }
    if (e.target.closest('#rs')) { peso = [.25, .25, .25, .25]; uso = [true, true, true, true]; ronda = 0; draw(); }
  });
  draw();
}

// ============================================================ CARRUSEL 3D DE CONCEPCIONES
const CONC = [
  { n: 'Unificadora', e: '🔗', c: 'var(--consc)', q: 'Da unidad a la experiencia consciente.', a: 'Plotino · Descartes · Leibniz · Wolff · Ribot · Titchener', m: 'unir' },
  { n: 'Claridad', e: '🔍', c: 'var(--base)', q: 'Hace más nítido lo que percibimos.', a: 'Aristóteles · Descartes · Leibniz · Wolff · Müller · Lotze · James · Herbart · Wundt · Titchener', m: 'clar' },
  { n: 'Selección', e: '🎯', c: 'var(--orient)', q: 'Elige qué entra y qué se descarta.', a: 'San Agustín · Descartes · Wolff · Bonnet · Helmholtz · James', m: 'sel' },
  { n: 'Predisposición', e: '⏳', c: 'var(--alerta)', q: 'Nos prepara antes de percibir.', a: 'Lucrecio · Descartes · Herbart · Lewes · James · Titchener · Külpe', m: 'pre' },
  { n: 'Acto motor', e: '✋', c: 'var(--control)', q: 'Destaca lo pertinente para actuar.', a: 'Bain · Fechner · Ribot · James', m: 'mot' },
  { n: 'Apercepción', e: '💡', c: 'var(--sal)', q: 'Lleva unas pocas ideas al foco de la consciencia.', a: 'Leibniz · Herbart · Helmholtz · Wundt', m: 'ape' },
];
export function concepciones(el) {
  let i = 0, ang = 0;
  const N = CONC.length;
  el.innerHTML = `<div class="viz-body">
    <div class="scene3d wide" tabindex="0" aria-label="Carrusel de concepciones: usa las flechas"><div class="carrusel" id="ca">
      ${CONC.map((c, k) => `<div class="card3d" data-i="${k}" style="--c:${c.c};transform:rotateY(${k * 360 / N}deg) translateZ(var(--rad))"><span class="emo">${c.e}</span><b>${c.n}</b><small>2.${k + 1}</small></div>`).join('')}
    </div></div>
    <div class="ctrls" style="justify-content:center"><button type="button" class="btn sm" data-mv="-1" aria-label="Anterior">◀</button><span id="nm" style="font:700 1.05rem var(--f-display);min-width:150px;text-align:center"></span><button type="button" class="btn sm" data-mv="1" aria-label="Siguiente">▶</button></div>
    <svg viewBox="0 0 600 150" class="chart big" role="img" aria-label="Metáfora animada"><g id="m"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const ca = el.querySelector('#ca'), sc = el.querySelector('.scene3d'), M = el.querySelector('#m');
  const set = k => {
    const d = k - i; i = (k % N + N) % N; ang -= d * 360 / N;
    ca.style.transform = `rotateY(${ang}deg)`;
    ca.querySelectorAll('.card3d').forEach(c => c.classList.toggle('on', +c.dataset.i === i));
    const c = CONC[i];
    el.querySelector('#nm').innerHTML = `${c.e} ${c.n}`;
    el.querySelector('#t').innerHTML = `<b style="color:${c.c}">${c.q}</b><br><span style="font-size:.88rem">Autores: ${c.a}.</span>`;
    lp.reset();
  };
  // Metáforas: cada una se dibuja en función del tiempo t (s)
  const dots = Array.from({ length: 14 }, (_, k) => ({ x: 40 + (k * 97) % 520, y: 20 + (k * 53) % 110 }));
  const draw = t => {
    const c = CONC[i], ph = (t % 4) / 4, e = .5 - .5 * Math.cos(Math.min(1, ph * 1.6) * Math.PI);
    let s = '';
    if (c.m === 'unir') s = dots.map(d => `<circle cx="${d.x + (300 - d.x) * e}" cy="${d.y + (75 - d.y) * e}" r="6" fill="${c.c}" opacity=".75"/>`).join('') + `<circle cx="300" cy="75" r="${10 + 30 * e}" fill="none" stroke="${c.c}" stroke-width="3" opacity="${e}"/><text x="300" y="145" text-anchor="middle">piezas sueltas → una sola experiencia</text>`;
    if (c.m === 'clar') s = `<defs><filter id="cbl"><feGaussianBlur stdDeviation="${(6 * (1 - e)).toFixed(2)}"/></filter></defs><text x="300" y="90" text-anchor="middle" filter="url(#cbl)" style="font:800 46px var(--f-display);fill:${c.c}">nítido</text><text x="300" y="140" text-anchor="middle">al atender, más claro (¿y más intenso? depende del autor)</text>`;
    if (c.m === 'sel') s = dots.map((d, k) => { const pass = k === 3; const x = 40 + ((d.x + t * 60) % 230); return `<circle cx="${x}" cy="${d.y}" r="6" fill="${pass ? c.c : 'var(--line-2)'}"/>`; }).join('') + `<path d="M280 10 L330 65 L330 85 L280 140" fill="none" stroke="var(--ink-2)" stroke-width="3"/><circle cx="${340 + ph * 230}" cy="75" r="8" fill="${c.c}"/><text x="460" y="140" text-anchor="middle">solo pasa lo elegido</text>`;
    if (c.m === 'pre') { const show = ph > .55; s = `<rect x="250" y="25" width="100" height="100" rx="10" fill="none" stroke="${c.c}" stroke-width="3" stroke-dasharray="8 6" opacity="${ph < .55 ? .4 + ph : 1}"/><text x="300" y="20" text-anchor="middle">lo que espero</text>${show ? `<rect x="${250 + (1 - Math.min(1, (ph - .55) * 6)) * 200}" y="25" width="100" height="100" rx="10" fill="${c.c}" opacity=".8"/>` : ''}<text x="300" y="145" text-anchor="middle">lo anticipado se percibe antes</text>`; }
    if (c.m === 'mot') { const hx = 120 + e * 300; s = `<rect x="440" y="45" width="60" height="60" rx="8" fill="${c.c}" opacity=".85"/><circle cx="470" cy="75" r="${40 + 6 * Math.sin(t * 5)}" fill="none" stroke="${c.c}" stroke-width="2" opacity=".5"/><text x="${hx}" y="92" text-anchor="middle" style="font-size:40px">✋</text><text x="300" y="145" text-anchor="middle">atender = preparar la acción</text>`; }
    if (c.m === 'ape') { const fx = 300 + Math.sin(t * .9) * 200; s = dots.map(d => { const inF = Math.hypot(d.x - fx, d.y - 75) < 55; return `<circle cx="${d.x}" cy="${d.y}" r="${inF ? 8 : 5}" fill="${inF ? c.c : 'var(--line-2)'}"/>`; }).join('') + `<circle cx="${fx}" cy="75" r="55" fill="${c.c}" opacity=".12" stroke="${c.c}" stroke-width="2"/><text x="300" y="148" text-anchor="middle">campo de consciencia · foco = lo apercibido</text>`; }
    M.innerHTML = s;
  };
  const lp = visLoop(el, t => draw(RM() ? 2.6 : t));
  dragX(sc, dx => { ca.style.transform = `rotateY(${ang + dx * .4}deg)`; }, dx => { const st = Math.round(-dx * .4 / (360 / N)); ca.style.transform = `rotateY(${ang}deg)`; if (st) set(i + st); });
  el.addEventListener('click', e => { const b = e.target.closest('[data-mv]'); if (b) set(i + +b.dataset.mv); const c = e.target.closest('.card3d'); if (c) set(+c.dataset.i + (Math.round((i - +c.dataset.i) / N) * N)); });
  sc.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { set(i + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { set(i - 1); e.preventDefault(); } });
  set(0); draw(2.6);
  return () => lp.stop();
}

// ============================================================ CLARIDAD VS. INTENSIDAD
export function claridad(el) {
  const A = {
    james: { l: 'James y Külpe', s: 'Atención', f: a => ({ cl: .15 + .85 * a, in: .35, di: 0 }), t: 'Sube la <b>claridad</b> (discriminamos mejor) pero la <b>intensidad no cambia</b>: un estímulo débil se vuelve más claro, no más fuerte.' },
    herbart: { l: 'Herbart', s: 'Atención', f: a => ({ cl: .15 + .85 * a, in: .2 + .8 * a, di: 0 }), t: 'Para Herbart <b>claridad = intensidad</b>: al atender, el estímulo se vuelve más claro y también más intenso.' },
    wundt: { l: 'Wundt', s: 'Atención', f: a => ({ cl: .15 + .85 * a, in: .35 + .2 * a, di: a }), t: 'Intensificación solo <b>relativa</b>. La atención mejora la <b>claridad</b> y la <b>distinción</b> (separar el estímulo de los vecinos), como la <b>fóvea</b>. Enfoque <b>top-down</b>.' },
    titchener: { l: 'Titchener', s: 'Viveza del estímulo', f: a => ({ cl: .15 + .85 * a, in: .2 + .8 * a, di: 0 }), t: 'La claridad (<b>"attensity"</b>) es un <b>atributo de la sensación</b>: depende más de cómo es el estímulo que de una fuerza interna. Enfoque <b>bottom-up</b>. Por eso aquí el deslizador mueve el <b>estímulo</b>, no tu atención.' },
  };
  let au = 'james', a = .2;
  el.innerHTML = `<div class="viz-body">${seg(Object.entries(A).map(([k, v]) => [k, v.l]), au)}
    <svg viewBox="0 0 600 190" class="chart big" role="img" aria-label="Estímulo y medidores"><defs><filter id="clb"><feGaussianBlur id="clbs" stdDeviation="4"/></filter></defs><g id="g"></g></svg>
    <div class="ctrls"><div class="slider" style="flex:1"><label for="a"><span id="sl"></span> <output id="ao"></output></label><input id="a" type="range" min="0" max="100" value="20"></div></div>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const draw = () => {
    const v = A[au], r = v.f(a);
    el.querySelector('#clbs').setAttribute('stdDeviation', (7 * (1 - r.cl)).toFixed(2));
    const gap = 30 * r.di;
    const bar = (y, lab, val, col) => `<text x="360" y="${y}" class="ttl">${lab}</text><rect x="360" y="${y + 6}" width="220" height="14" rx="7" fill="var(--paper-3)"/><rect x="360" y="${y + 6}" width="${220 * val}" height="14" rx="7" fill="${col}"/>`;
    el.querySelector('#g').innerHTML = `<rect x="10" y="10" width="320" height="170" rx="14" fill="var(--paper-2)"/>
      <g filter="url(#clb)"><circle cx="${125 - gap}" cy="95" r="34" fill="var(--line-2)" opacity=".7"/><circle cx="${215 + gap}" cy="95" r="34" fill="var(--line-2)" opacity=".7"/>
      <circle cx="170" cy="95" r="40" fill="var(--consc)" opacity="${(.15 + .85 * r.in).toFixed(2)}"/></g>
      <text x="170" y="172" text-anchor="middle">el estímulo atendido (centro)</text>
      ${bar(40, 'Claridad', r.cl, 'var(--consc)')}${bar(95, 'Intensidad', r.in, 'var(--alerta)')}${au === 'wundt' ? bar(150, 'Distinción', .1 + .9 * r.di, 'var(--base)') : ''}`;
    el.querySelector('#sl').textContent = v.s;
    el.querySelector('#ao').textContent = Math.round(a * 100) + ' %';
    el.querySelector('#t').innerHTML = v.t;
  };
  el.querySelector('#a').addEventListener('input', e => { a = e.target.value / 100; draw(); });
  el.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { au = b.dataset.k; press(el, 'data-k', au); draw(); } });
  draw();
}

// ============================================================ FIESTA DE CÓCTEL
export function coctel(el) {
  const V = [
    { n: 'Grupo 1', x: 110, y: 60, f: ['…el partido de anoche…', '…no me lo puedo creer…', '…en el último minuto…'] },
    { n: 'Grupo 2', x: 490, y: 60, f: ['…la receta lleva limón…', '…y un poco de sal…', '…al horno veinte minutos…'] },
    { n: 'Grupo 3', x: 110, y: 200, f: ['…el viaje fue largo…', '…perdimos el tren…', '…al final llegamos…'] },
    { n: 'Grupo 4', x: 490, y: 200, f: ['…la película acaba fatal…', '…no te la cuento…', '…ya la verás…'] },
  ];
  let at = 0, k = 0, nombre = -1, timer = null, t2 = null;
  el.innerHTML = `<div class="viz-body">
    <svg viewBox="0 0 600 260" class="chart big" role="img" aria-label="Fiesta con cuatro conversaciones"><g id="g"></g></svg>
    <div class="ctrls" style="justify-content:center">${seg(V.map((v, i) => [i, 'Escuchar ' + v.n.toLowerCase()]), 0, 'data-v')}</div>
    <div class="results"><div class="insight" id="t">Estás en una fiesta con cuatro conversaciones. Elige a quién escuchar.</div></div>
    ${nota('Ilustrativo. Lo de tu nombre enlaza con el apartado 3.1, donde el tema dice que los nombres propios captan la atención de forma privilegiada.')}</div>`;
  const draw = () => {
    el.querySelector('#g').innerHTML = `<circle cx="300" cy="130" r="26" fill="var(--orient)"/><text x="300" y="136" text-anchor="middle" style="font:800 14px var(--f-body);fill:#fff">TÚ</text>
      ${V.map((v, i) => { const on = i === at, nm = i === nombre; const txt = nm ? '¡…tu nombre…!' : v.f[k % v.f.length];
        return `<line x1="300" y1="130" x2="${v.x}" y2="${v.y}" stroke="${on ? 'var(--orient)' : nm ? 'var(--control)' : 'var(--line)'}" stroke-width="${on ? 4 : nm ? 3 : 1.5}" ${on || nm ? '' : 'stroke-dasharray="4 6"'}/>
        <g style="filter:${on || nm ? 'none' : 'blur(2.2px)'};opacity:${on || nm ? 1 : .45}"><rect x="${v.x - 100}" y="${v.y - 24}" width="200" height="48" rx="14" fill="${nm ? 'var(--control-tint)' : on ? 'var(--orient-tint)' : 'var(--paper-2)'}" stroke="${nm ? 'var(--control)' : on ? 'var(--orient)' : 'var(--line-2)'}" stroke-width="2"/>
        <text x="${v.x}" y="${v.y - 4}" text-anchor="middle" class="ttl">${v.n}</text><text x="${v.x}" y="${v.y + 14}" text-anchor="middle" style="font:600 13px var(--f-body);fill:var(--ink)">${on || nm ? txt : '· · · · · ·'}</text></g>`; }).join('')}`;
  };
  const tick = () => {
    k++;
    if (nombre < 0 && k % 5 === 3) {
      nombre = pick([0, 1, 2, 3].filter(i => i !== at));
      el.querySelector('#t').innerHTML = `🔔 ¡Alguien del <b>${V[nombre].n.toLowerCase()}</b> ha dicho tu nombre! No lo escuchabas, pero <b>se ha colado</b>: los nombres propios (y las palabras con carga emocional) captan la atención de forma privilegiada.`;
      clearTimeout(t2); t2 = setTimeout(() => { nombre = -1; draw(); }, 2600);
    }
    draw(); timer = setTimeout(tick, 1600);
  };
  el.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) { at = +b.dataset.v; press(el, 'data-v', String(at)); el.querySelector('#t').innerHTML = `Escuchas al <b>${V[at].n.toLowerCase()}</b>: las demás voces siguen ahí, pero quedan de fondo. Es el efecto <i class="en">cocktail-party</i>: <b>seleccionamos</b> una conversación entre muchas.`; draw(); } });
  draw(); timer = setTimeout(tick, 1600);
  return () => { clearTimeout(timer); clearTimeout(t2); };
}

// ============================================================ JUEGO: ENTRADA PRIORITARIA
export function entradaPrioritaria(el) {
  const SH = [['círculo', '●'], ['cuadrado', '■']];
  let running = false, cur = null; const offs = [];
  el.innerHTML = `<div class="viz-body"><div class="arena light" id="ar"></div>
    <div class="respond" style="grid-template-columns:1fr 1fr">${SH.map((s, i) => `<button type="button" data-s="${i}">${s[1]} ${s[0]} <kbd>${i ? 'J' : 'F'}</kbd></button>`).join('')}</div>
    <div class="results" id="res"></div></div>`;
  const ar = el.querySelector('#ar');
  const intro = () => { ar.innerHTML = `<div class="msg"><h4>¿Qué figura esperas?</h4><p>Antes de cada figura verás una pista ("espera un ●"). Casi siempre acierta, pero no siempre. Responde lo más rápido que puedas qué figura sale (botones o teclas <b>F</b> / <b>J</b>).</p><button class="btn" data-start>Empezar (16 ensayos)</button></div>`; };
  intro();
  async function start() {
    if (running) return; running = true;
    const tr = shuffle(Array.from({ length: 16 }, (_, k) => ({ ok: k < 12 })));
    const res = { esp: [], no: [], err: 0 };
    for (let n = 0; n < tr.length && running; n++) {
      const cue = Math.floor(Math.random() * 2), sh = tr[n].ok ? cue : 1 - cue;
      ar.innerHTML = `<div style="text-align:center"><div style="font:700 1rem var(--f-body);color:var(--muted)">espera un</div><div style="font-size:3rem;color:var(--alerta)">${SH[cue][1]}</div></div>`;
      await sleep(900); if (!running) return;
      ar.innerHTML = `<div class="fix">+</div>`; await sleep(300 + Math.random() * 500); if (!running) return;
      ar.innerHTML = `<div style="font-size:5rem;line-height:1;color:var(--ink)">${SH[sh][1]}</div><div class="hud" style="color:var(--ink)"><span>${n + 1}/16</span></div>`;
      const t0 = performance.now();
      const r = await new Promise(rs => { cur = rs; setTimeout(() => rs(null), 2500); }); cur = null;
      if (!running) return;
      const rt = performance.now() - t0;
      if (r === sh) (tr[n].ok ? res.esp : res.no).push(rt); else res.err++;
      ar.classList.remove('flashok', 'flashbad'); void ar.offsetWidth; ar.classList.add(r === sh ? 'flashok' : 'flashbad');
      await sleep(250);
    }
    running = false;
    const a = mean(res.esp), b = mean(res.no), d = Math.round(b - a);
    ar.innerHTML = `<div class="msg"><h4>${d > 0 ? `Lo esperado: ${d} ms más rápido` : 'Esta vez no hubo ventaja'}</h4><button class="btn" data-start>Repetir</button></div>`;
    const mx = Math.max(a || 0, b || 0, 600);
    const bar = (l, v, c) => `<div class="ns-bar"><span>${l}</span><div class="track"><div class="fill" style="width:${(v || 0) / mx * 100}%;background:${c}"></div></div><span class="val">${Math.round(v || 0)}</span></div>`;
    el.querySelector('#res').innerHTML = `<div class="ns-bars">${bar('Figura esperada', a, 'var(--ok)')}${bar('Figura inesperada', b, 'var(--control)')}</div>
      <div class="insight">${d > 0 ? 'Como dice la <b>ley de la entrada prioritaria</b> (Titchener, 1898), respondemos <b>más rápido a lo que hemos anticipado</b>: la expectativa prepara la percepción.' : 'Con tan pocos ensayos puede pasar. La <b>ley de la entrada prioritaria</b> (Titchener, 1898) predice que lo anticipado se procesa antes: prueba otra vez.'} Errores: ${res.err}. (Tiempos en ms.)</div>`;
  }
  const answer = i => { if (!cur) return false; cur(i); return true; };
  el.addEventListener('click', e => { if (e.target.closest('[data-start]')) start(); const b = e.target.closest('[data-s]'); if (b) answer(+b.dataset.s); });
  const onKey = e => { if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName)) return; const k = e.key.toLowerCase(); if ((k === 'f' && answer(0)) || (k === 'j' && answer(1))) e.preventDefault(); };
  addEventListener('keydown', onKey); offs.push(() => removeEventListener('keydown', onKey));
  return () => { running = false; offs.forEach(f => f()); };
}

// ============================================================ BLICKFELD / BLICKPUNKT (WUNDT)
export function blickfeld(el) {
  const W = 600, H = 300;
  const WORDS = ['mesa', 'lluvia', 'reloj', '7', '★', 'azul', 'tren', 'café', 'voz', 'luz', 'pato', '42', 'nube', '♪', 'llave', 'pan', 'mar', 'rojo', 'gato', '△', 'silla', 'eco', 'lápiz', 'sol'];
  const pts = WORDS.map((w, k) => ({ w, x: 40 + ((k * 137) % 520), y: 30 + ((k * 89) % 240) }));
  let fx = 300, fy = 150, R = 70;
  el.innerHTML = `<div class="viz-body">
    <svg viewBox="0 0 ${W} ${H}" class="chart big" tabindex="0" style="touch-action:none;cursor:grab" role="img" aria-label="Campo de consciencia: arrastra el foco o usa las flechas"><defs><filter id="bfb"><feGaussianBlur stdDeviation="2.2"/></filter></defs><g id="g"></g></svg>
    <div class="ctrls"><div class="slider" style="flex:1"><label for="r">Tamaño del foco</label><input id="r" type="range" min="45" max="120" value="70"></div></div>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const svg = el.querySelector('svg'), G = el.querySelector('#g');
  const draw = () => {
    const inF = p => Math.hypot(p.x - fx, p.y - fy) < R;
    const n = pts.filter(inF).length;
    G.innerHTML = `<rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="16" fill="var(--paper-2)" stroke="var(--line)"/><text x="18" y="24" class="ttl">Blickfeld · campo de consciencia</text>
      <circle cx="${fx}" cy="${fy}" r="${R}" fill="var(--consc)" opacity=".13" stroke="var(--consc)" stroke-width="3"/>
      ${pts.map(p => inF(p) ? `<text x="${p.x}" y="${p.y}" text-anchor="middle" style="font:800 19px var(--f-body);fill:var(--consc-ink)">${esc(p.w)}</text>` : `<text x="${p.x}" y="${p.y}" text-anchor="middle" filter="url(#bfb)" style="font:600 15px var(--f-body);fill:var(--muted)">${esc(p.w)}</text>`).join('')}
      <text x="${fx}" y="${fy + R + 18}" text-anchor="middle" class="ttl" style="fill:var(--consc)">Blickpunkt · foco</text>`;
    el.querySelector('#t').innerHTML = `Hay <b>${pts.length}</b> cosas en tu campo de consciencia, pero solo <b>${n}</b> ${n === 1 ? 'está' : 'están'} en el foco: ${n === 1 ? 'es la que <b>apercibes</b>' : 'son las que <b>apercibes</b>'}. Para Wundt, esta percepción consciente va unida a la <b>sensación de esfuerzo</b>.`;
  };
  const toSvg = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
  let drag = false;
  svg.addEventListener('pointerdown', e => { drag = true; svg.setPointerCapture?.(e.pointerId); [fx, fy] = toSvg(e); draw(); });
  svg.addEventListener('pointermove', e => { if (!drag) return; [fx, fy] = toSvg(e); fx = clamp(fx, 10, W - 10); fy = clamp(fy, 10, H - 10); draw(); });
  const up = () => { drag = false; };
  svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  svg.addEventListener('keydown', e => { const d = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key]; if (d) { fx = clamp(fx + d[0], 10, W - 10); fy = clamp(fy + d[1], 10, H - 10); draw(); e.preventDefault(); } });
  el.querySelector('#r').addEventListener('input', e => { R = +e.target.value; draw(); });
  draw();
}

// ============================================================ LAS 4 EXPLICACIONES DE LOS LÍMITES
export function limites(el) {
  const T = [['est', 'Estructural'], ['rec', 'Recursos (Kahneman)'], ['coh', 'Coherencia'], ['pra', 'Práctica']];
  let tab = 'est', st = { b: 'forma', a1: 40, a2: 40, asa: 1, peli: false, p: 0 }, lp = null;
  el.innerHTML = `<div class="viz-body">${seg(T, tab, 'data-tb')}<div id="c" style="margin-top:12px"></div>${nota('Valores ilustrativos: el tema explica cada hipótesis sin dar cifras.')}</div>`;
  const C = el.querySelector('#c');
  const bars = rows => `<div class="ns-bars">${rows.map(([l, v, c]) => `<div class="ns-bar"><span>${l}</span><div class="track"><div class="fill" style="width:${clamp(v, 0, 100)}%;background:${c}"></div></div><span class="val">${Math.round(clamp(v, 0, 100))}</span></div>`).join('')}</div>`;
  const render = () => {
    lp?.stop(); lp = null;
    if (tab === 'est') {
      const same = st.b !== 'sonido';
      C.innerHTML = `<p style="margin:0 0 8px;font-size:.9rem">Tarea A: juzgar el <b>color</b> de un objeto. Elige la tarea B:</p>${seg([['forma', 'Forma del objeto'], ['sonido', 'Un sonido']], st.b, 'data-b')}
        <svg viewBox="0 0 600 170" class="chart big flow-svg"><g id="g"></g></svg>
        ${bars([['Rendimiento en A', same ? 58 : 92, 'var(--control)'], ['Rendimiento en B', same ? 55 : 90, 'var(--orient)']])}
        <div class="results"><div class="insight">${same ? '¡<b>Choque</b>! Color y forma los gestionan subsistemas parcialmente <b>solapados</b>: las dos tareas compiten por la misma "estructura".' : 'Sin choque: la tarea B usa <b>otro subsistema</b>. Para esta hipótesis, el límite depende del <b>tipo</b> de tareas.'} Lo mismo pasa en el <b>efecto Stroop</b>: leer y nombrar el color compiten.</div></div>`;
      const g = C.querySelector('#g');
      lp = visLoop(C, t => {
        const p = (t % 2) / 2;
        g.innerHTML = `<g class="flow-node on" style="--accent:var(--control)"><rect x="20" y="20" width="120" height="44" rx="10"/><text x="80" y="47" text-anchor="middle">Tarea A</text></g>
          <g class="flow-node on" style="--accent:var(--orient)"><rect x="20" y="106" width="120" height="44" rx="10"/><text x="80" y="133" text-anchor="middle">Tarea B</text></g>
          <g class="flow-node" style="--accent:var(--control)"><rect x="380" y="20" width="200" height="44" rx="10"/><text x="480" y="47" text-anchor="middle">Subsistema visual</text></g>
          <g class="flow-node" style="--accent:var(--orient)"><rect x="380" y="106" width="200" height="44" rx="10"/><text x="480" y="133" text-anchor="middle">Subsistema auditivo</text></g>
          <circle cx="${140 + p * 240}" cy="${42}" r="8" fill="var(--control)"/>
          <circle cx="${140 + p * 240}" cy="${same ? 128 - p * 86 : 128}" r="8" fill="var(--orient)"/>
          ${same && p > .8 ? `<text x="365" y="50" text-anchor="middle" style="font-size:26px">💥</text>` : ''}`;
      });
    }
    if (tab === 'rec') {
      const cap = 120;
      C.innerHTML = `<div class="split pair" style="align-items:center"><svg viewBox="0 0 280 200" class="chart big"><g id="g"></g></svg>
        <div><div class="slider"><label for="a1">Dificultad de la tarea 1 (música)</label><input id="a1" type="range" min="0" max="100" value="${st.a1}"></div>
        <div class="slider" style="margin-top:10px"><label for="a2">Dificultad de la tarea 2 (problema)</label><input id="a2" type="range" min="0" max="100" value="${st.a2}"></div></div></div>
        <div id="rb"></div>`;
      const g = C.querySelector('#g'); let rr = 20;
      const upd = () => {
        const dem = st.a1 + st.a2, over = Math.max(0, dem - cap), perf = v => 95 - over * (v / (dem || 1)) * 1.1;
        C.querySelector('#rb').innerHTML = bars([['Esfuerzo pedido', dem / 2, over ? 'var(--bad)' : 'var(--alerta)'], ['Rendimiento tarea 1', perf(st.a1), 'var(--control)'], ['Rendimiento tarea 2', perf(st.a2), 'var(--orient)']])
          + `<div class="results"><div class="insight">${over ? 'Las dos piden <b>más esfuerzo del que hay</b>: el rendimiento cae, <b>aunque sean de modalidades distintas</b>.' : 'Hay recursos para las dos: no hay interferencia.'} Para Kahneman la interferencia depende de la <b>cantidad</b> de recursos y de su reparto, no del tipo de tarea. La <b>pupila</b> se dilata con el esfuerzo.</div></div>`;
      };
      upd();
      lp = visLoop(C, t => { const tgt = 16 + (st.a1 + st.a2) / 200 * 42; rr += (tgt - rr) * .1; g.innerHTML = `<ellipse cx="140" cy="95" rx="120" ry="70" fill="var(--card)" stroke="var(--line-2)" stroke-width="2"/><circle cx="140" cy="95" r="62" fill="var(--orient)" opacity=".75"/><circle cx="140" cy="95" r="${rr + Math.sin(t * 3) * .6}" fill="#15120e"/><circle cx="${125}" cy="80" r="7" fill="#fff" opacity=".8"/><text x="140" y="190" text-anchor="middle">pupila: indicador del esfuerzo</text>`; });
      C.querySelectorAll('input').forEach(i => i.addEventListener('input', () => { st[i.id] = +i.value; upd(); }));
    }
    if (tab === 'coh') {
      const ok = st.asa === 1 && !st.peli;
      C.innerHTML = `<div class="ctrls">${seg([['1', 'Asa hacia tu mano'], ['0', 'Asa hacia el otro lado']], String(st.asa), 'data-asa')}<button type="button" class="btn sm" data-peli aria-pressed="${st.peli}">🎬 Estás viendo una película</button></div>
        <svg viewBox="0 0 600 170" class="chart big"><g id="g"></g></svg>
        ${st.peli ? '' : bars([['Atención a la taza', ok ? 90 : 55, 'var(--control)'], ['Facilidad para agarrarla', ok ? 92 : 50, 'var(--ok)']])}
        <div class="results"><div class="insight">${st.peli ? 'Ves al protagonista y le atiendes <b>sin ninguna intención motora</b>. Es el límite de esta hipótesis: la atención también funciona en <b>contextos pasivos</b>.' : ok ? 'El asa sugiere una acción <b>congruente</b> con la respuesta que preparas: la atención se centra antes y agarrar es más fácil. Atención = <b>preparación de la respuesta motora</b> (teoría premotora).' : 'El estímulo no encaja con la acción prevista: la atención se centra con menos facilidad.'}</div></div>`;
      const g = C.querySelector('#g');
      lp = visLoop(C, t => {
        const pul = 1 + Math.sin(t * 4) * .06;
        g.innerHTML = st.peli
          ? `<rect x="150" y="15" width="300" height="140" rx="10" fill="var(--ink)"/><text x="300" y="100" text-anchor="middle" style="font-size:54px">🦸</text><circle cx="300" cy="80" r="${50 * pul}" fill="none" stroke="var(--alerta)" stroke-width="3"/>`
          : `<g transform="translate(300 90)"><circle r="${(ok ? 70 : 48) * pul}" fill="var(--control)" opacity=".14"/><rect x="-35" y="-40" width="70" height="80" rx="10" fill="var(--paper-3)" stroke="var(--ink-2)" stroke-width="3"/><path d="${st.asa === 1 ? 'M35 -20 C70 -20 70 20 35 20' : 'M-35 -20 C-70 -20 -70 20 -35 20'}" fill="none" stroke="var(--ink-2)" stroke-width="7"/></g><text x="520" y="100" text-anchor="middle" style="font-size:40px">🫲</text><text x="520" y="150" text-anchor="middle">tu mano dominante</text>`;
      });
    }
    if (tab === 'pra') {
      const X = v => 50 + v / 100 * 520, Y = v => 160 - v / 100 * 130;
      const cur = (f, c) => `<path d="M ${Array.from({ length: 51 }, (_, k) => `${X(k * 2)} ${Y(f(k * 2))}`).join(' L ')}" fill="none" stroke="${c}" stroke-width="3"/>`;
      const fig = () => { const p = st.p, letra = 90 - 75 * (1 - Math.exp(-p / 25)), sent = 85 - 8 * (1 - Math.exp(-p / 25)); return `<svg viewBox="0 0 600 190" class="chart big"><line x1="50" y1="160" x2="570" y2="160" class="axis"/><line x1="50" y1="25" x2="50" y2="160" class="axis"/><text x="54" y="20" class="ttl">demanda de atención</text><text x="570" y="180" text-anchor="end">práctica →</text>
        ${cur(v => 90 - 75 * (1 - Math.exp(-v / 25)), 'var(--orient)')}${cur(v => 85 - 8 * (1 - Math.exp(-v / 25)), 'var(--control)')}
        <line x1="${X(p)}" y1="25" x2="${X(p)}" y2="160" class="gridl"/><circle cx="${X(p)}" cy="${Y(letra)}" r="7" fill="var(--orient)"/><circle cx="${X(p)}" cy="${Y(sent)}" r="7" fill="var(--control)"/>
        <text x="${X(100) - 4}" y="${Y(17) - 8}" text-anchor="end" style="fill:var(--orient)">buscar una letra</text><text x="${X(100) - 4}" y="${Y(78) - 8}" text-anchor="end" style="fill:var(--control)">¿tiene sentido la frase?</text></svg>
        <div class="results"><div class="insight">${p < 20 ? 'Tarea nueva: las <b>dos</b> piden mucha atención.' : 'Con práctica, buscar la letra se <b>automatiza</b>; juzgar si "El sol sabe a chocolate" tiene sentido <b>sigue costando</b>: pide procesamiento profundo. La automatización <b>reduce</b> los límites, <b>sin eliminarlos</b>.'}</div></div>`; };
      C.innerHTML = `<div id="pf">${fig()}</div><div class="slider"><label for="p">Práctica</label><input id="p" type="range" min="0" max="100" value="${st.p}"></div>`;
      C.querySelector('#p').addEventListener('input', e => { st.p = +e.target.value; C.querySelector('#pf').innerHTML = fig(); });
    }
  };
  el.addEventListener('click', e => {
    const tb = e.target.closest('[data-tb]'); if (tb) { tab = tb.dataset.tb; press(el, 'data-tb', tab); render(); return; }
    const b = e.target.closest('[data-b]'); if (b) { st.b = b.dataset.b; render(); return; }
    const a = e.target.closest('[data-asa]'); if (a) { st.asa = +a.dataset.asa; render(); return; }
    if (e.target.closest('[data-peli]')) { st.peli = !st.peli; render(); }
  });
  render();
  return () => lp?.stop();
}

// ============================================================ CINCO DICOTOMÍAS DEL PROCESAMIENTO
export function dicotomias(el) {
  const P = [
    ['sp', 'Serial / paralelo'], ['bt', 'Abajo-arriba / arriba-abajo'], ['ha', 'Holístico / analítico'], ['dc', 'Discreto / continuo'], ['ac', 'Automático / controlado'],
  ];
  const TXT = {
    sp: '<b>Serial</b>: uno tras otro (letra a letra). <b>Paralelo</b>: forma, color, significado y posición a la vez; <b>más rápido</b> y ligado a lo automático.',
    bt: '<b>Bottom-up</b>: los datos físicos (tamaño, color, forma) suben y dirigen la atención. <b>Top-down</b>: metas, expectativas y conocimientos bajan e interpretan. Lo normal es que <b>interactúen</b>.',
    ha: '<b>Holístico</b>: el rostro como un todo. <b>Analítico</b>: ojos, boca… por separado. Primero suele llegar lo global: <b>primacía del procesamiento global</b>.',
    dc: '<b>Discreto</b>: cada etapa espera a terminar y su salida es la entrada de la siguiente. <b>Continuo</b>: la información fluye sin esperar.',
    ac: '<b>Controlado</b>: atención consciente en tareas nuevas (aprender a conducir). Con práctica se <b>automatiza</b>: poca demanda atencional, sin esfuerzo consciente (conducir tras años).',
  };
  let k = 'sp', lp = null, prac = 10;
  el.innerHTML = `<div class="viz-body"><div class="ctrls">${seg(P, k)}<button type="button" class="btn sm accent" data-play>▶ Repetir</button></div>
    <svg viewBox="0 0 600 230" class="chart big" role="img" aria-label="Animación de formas de procesar"><g id="g"></g></svg>
    <div id="ex"></div><div class="results"><div class="insight" id="t"></div></div></div>`;
  const G = el.querySelector('#g');
  const lane = (y, l) => `<text x="12" y="${y}" class="ttl">${l}</text>`;
  const D = {
    sp: t => {
      const L = 'MESA'.split(''), dims = ['forma', 'color', 'significado', 'posición'];
      const sOn = Math.min(4, Math.floor(t / .8)), pOn = t > .6;
      return lane(30, 'Serial') + L.map((c, i) => `<rect x="${60 + i * 60}" y="42" width="50" height="50" rx="8" fill="${i < sOn ? 'var(--orient)' : 'var(--paper-3)'}"/><text x="${85 + i * 60}" y="76" text-anchor="middle" style="font:800 24px var(--f-body);fill:${i < sOn ? '#fff' : 'var(--muted)'}">${c}</text>`).join('') + `<text x="330" y="74">${sOn >= 4 ? '✓ letra a letra: tarda más' : '…'}</text>`
        + lane(130, 'Paralelo') + dims.map((d, i) => `<rect x="${60 + i * 125}" y="142" width="115" height="40" rx="8" fill="${pOn ? 'var(--base)' : 'var(--paper-3)'}"/><text x="${117 + i * 125}" y="167" text-anchor="middle" style="font:700 13px var(--f-body);fill:${pOn ? '#fff' : 'var(--muted)'}">${d}</text>`).join('') + `<text x="60" y="210">${pOn ? '✓ todo a la vez: termina antes' : '…'}</text>`;
    },
    bt: t => {
      const p = (t % 2.4) / 2.4;
      return `<rect x="200" y="12" width="200" height="40" rx="10" fill="var(--consc-tint)" stroke="var(--consc)"/><text x="300" y="37" text-anchor="middle" class="ttl">metas · expectativas · esquemas</text>
        <rect x="200" y="95" width="200" height="40" rx="10" fill="var(--card)" stroke="var(--line-2)"/><text x="300" y="120" text-anchor="middle" class="ttl">lo que percibimos</text>
        <rect x="200" y="178" width="200" height="40" rx="10" fill="var(--alerta-tint)" stroke="var(--alerta)"/><text x="300" y="203" text-anchor="middle" class="ttl">estímulo: tamaño, color, forma</text>
        <line x1="250" y1="178" x2="250" y2="135" stroke="var(--alerta)" stroke-width="3"/><circle cx="250" cy="${178 - p * 43}" r="7" fill="var(--alerta)"/><text x="190" y="165" text-anchor="end" style="fill:var(--alerta)">bottom-up ↑</text>
        <line x1="350" y1="52" x2="350" y2="95" stroke="var(--consc)" stroke-width="3"/><circle cx="350" cy="${52 + p * 43}" r="7" fill="var(--consc)"/><text x="410" y="80" style="fill:var(--consc)">↓ top-down</text>`;
    },
    ha: t => {
      const whole = t > .3, eyes = t > 1.3, mouth = t > 2.1;
      const face = (cx, hl, e, m) => `<circle cx="${cx}" cy="110" r="70" fill="none" stroke="${hl ? 'var(--base)' : 'var(--line-2)'}" stroke-width="${hl ? 5 : 2}"/><circle cx="${cx - 25}" cy="95" r="${e ? 11 : 8}" fill="${e ? 'var(--orient)' : 'var(--ink-2)'}"/><circle cx="${cx + 25}" cy="95" r="${e ? 11 : 8}" fill="${e ? 'var(--orient)' : 'var(--ink-2)'}"/><path d="M${cx - 28} 140 Q${cx} ${m ? 168 : 158} ${cx + 28} 140" fill="none" stroke="${m ? 'var(--orient)' : 'var(--ink-2)'}" stroke-width="${m ? 6 : 3}"/>`;
      return lane(24, 'Holístico: el todo') + face(150, whole, false, false) + `<text x="380" y="24" class="ttl">Analítico: las partes</text>` + face(450, false, eyes, mouth) + `<text x="300" y="222" text-anchor="middle">${whole && !eyes ? 'lo global llega primero…' : eyes ? '…luego los detalles' : ''}</text>`;
    },
    dc: t => {
      const st = [80, 260, 440];
      const box = x => `<rect x="${x}" y="40" width="110" height="50" rx="10" fill="var(--card)" stroke="var(--line-2)" stroke-width="2"/>`;
      const p = (t % 3) / 3, stage = Math.min(2, Math.floor(p * 3)), fill = (p * 3) % 1;
      const disc = st.map((x, i) => box(x) + `<rect x="${x}" y="40" width="${i < stage ? 110 : i === stage ? 110 * fill : 0}" height="50" rx="10" fill="var(--orient)" opacity=".6"/><text x="${x + 55}" y="70" text-anchor="middle" class="ttl">etapa ${i + 1}</text>`).join('');
      const cont = Array.from({ length: 14 }, (_, i) => `<circle cx="${60 + ((i * 38 + t * 90) % 500)}" cy="165" r="6" fill="var(--base)"/>`).join('');
      return lane(28, 'Discreto: espera a terminar cada etapa') + disc + lane(130, 'Continuo: fluye sin parar') + st.map(x => `<rect x="${x}" y="140" width="110" height="50" rx="10" fill="none" stroke="var(--line-2)" stroke-width="2"/>`).join('') + cont;
    },
    ac: t => {
      const dem = 90 - 70 * (1 - Math.exp(-prac / 25));
      const wob = Math.sin(t * 6) * (dem / 100) * 14;
      return `<text x="300" y="30" text-anchor="middle" class="ttl">${prac < 30 ? 'Aprendiendo a conducir: atención a cada paso' : prac < 70 ? 'Cada vez más fluido' : 'Conducir tras años de práctica'}</text>
        <path d="M40 160 Q300 120 560 160" fill="none" stroke="var(--line-2)" stroke-width="30" stroke-linecap="round"/><text x="${300 + wob}" y="150" text-anchor="middle" style="font-size:38px">🚗</text>
        <text x="40" y="205" class="ttl">demanda atencional</text><rect x="200" y="192" width="360" height="16" rx="8" fill="var(--paper-3)"/><rect x="200" y="192" width="${3.6 * dem}" height="16" rx="8" fill="var(--control)"/>`;
    },
  };
  const show = () => {
    press(el, 'data-k', k);
    el.querySelector('#t').innerHTML = TXT[k];
    el.querySelector('#ex').innerHTML = k === 'ac' ? `<div class="slider"><label for="pr">Práctica</label><input id="pr" type="range" min="0" max="100" value="${prac}"><div class="ends"><span>controlado</span><span>automático</span></div></div>` : '';
    el.querySelector('#pr')?.addEventListener('input', e => { prac = +e.target.value; });
    lp?.reset();
  };
  lp = visLoop(el, t => { G.innerHTML = D[k](RM() ? 4 : t); });
  el.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { k = b.dataset.k; show(); } if (e.target.closest('[data-play]')) lp.reset(); });
  show(); G.innerHTML = D[k](0);
  return () => lp.stop();
}

// ============================================================ FILTRO TEMPRANO / TARDÍO
export function filtro(el) {
  const MSG = [
    { v: 'aguda', s: 'tema de clase', rel: true, l: '«…el examen es el jueves…»' },
    { v: 'aguda', s: 'tema de clase', rel: true, l: '«…entra el tema 1…»' },
    { v: 'grave', s: 'charla ajena', rel: false, l: '«…qué calor hace…»' },
    { v: 'grave', s: 'tu nombre', rel: true, l: '«…¡oye, [tu nombre]!…»' },
  ];
  let pos = 'temprano', lp = null;
  el.innerHTML = `<div class="viz-body">
    <p style="margin:0 0 8px;font-size:.9rem">Atiendes a la <b>voz aguda</b> (por ejemplo, la de un compañero que te cuenta algo del examen) e ignoras la <b>voz grave</b>.</p>
    <div class="ctrls">${seg([['temprano', 'Filtro temprano'], ['tardio', 'Filtro tardío']], pos)}</div>
    <svg viewBox="0 0 600 220" class="chart big flow-svg" role="img" aria-label="Etapas de procesamiento con filtro"><g id="g"></g></svg>
    <div id="out"></div>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Ejemplo ilustrativo de la diferencia entre filtro temprano y tardío: los mensajes son inventados y el tema no lo plantea con un nombre.')}</div>`;
  const G = el.querySelector('#g');
  const pass = m => pos === 'temprano' ? m.v === 'aguda' : (m.v === 'aguda' || m.rel);
  const X = { in: 20, fis: 150, sem: 320, out: 490 };
  const draw = t => {
    const fX = pos === 'temprano' ? 270 : 440;
    const nodes = `<g class="flow-node"><rect x="${X.in}" y="85" width="100" height="50" rx="10"/><text x="${X.in + 50}" y="115" text-anchor="middle">Oídos</text></g>
      <g class="flow-node on" style="--accent:var(--alerta)"><rect x="${X.fis}" y="85" width="110" height="50" rx="10"/><text x="${X.fis + 55}" y="108" text-anchor="middle">Análisis</text><text class="sub" x="${X.fis + 55}" y="124" text-anchor="middle">físico (tono)</text></g>
      <g class="flow-node${pos === 'tardio' ? ' on' : ''}" style="--accent:var(--consc)"><rect x="${X.sem}" y="85" width="110" height="50" rx="10"/><text x="${X.sem + 55}" y="108" text-anchor="middle">Análisis</text><text class="sub" x="${X.sem + 55}" y="124" text-anchor="middle">semántico</text></g>
      <g class="flow-node on" style="--accent:var(--orient)"><rect x="${X.out}" y="85" width="100" height="50" rx="10"/><text x="${X.out + 50}" y="108" text-anchor="middle">Procesos</text><text class="sub" x="${X.out + 50}" y="124" text-anchor="middle">de alto nivel</text></g>
      <rect x="${fX - 6}" y="60" width="12" height="100" rx="4" fill="var(--ink-2)"/><text x="${fX}" y="52" text-anchor="middle" class="ttl">FILTRO</text>`;
    const pk = MSG.map((m, i) => {
      const ph = ((t * .32) + i * .25) % 1, x = 70 + ph * 480, ok = pass(m);
      const stop = fX - 14; const xx = ok ? x : Math.min(x, stop);
      const fade = !ok && x > stop ? Math.max(0, 1 - (x - stop) / 60) : 1;
      const y = m.v === 'aguda' ? 100 : 122;
      return `<circle cx="${xx}" cy="${y}" r="9" fill="${m.v === 'aguda' ? 'var(--orient)' : m.rel ? 'var(--control)' : 'var(--line-2)'}" opacity="${fade.toFixed(2)}"/>`;
    }).join('');
    G.innerHTML = nodes + pk + `<text x="20" y="40" style="fill:var(--orient);font-size:18px">● voz aguda (atendida)</text><text x="20" y="200" style="fill:var(--control);font-size:18px">● voz grave: tu nombre</text><text x="590" y="200" text-anchor="end" style="fill:var(--muted);font-size:18px">● voz grave: otra charla</text>`;
  };
  const show = () => {
    press(el, 'data-k', pos);
    el.querySelector('#out').innerHTML = `<div style="display:grid;gap:6px">${MSG.map(m => `<div class="netchip" style="--c:${pass(m) ? 'var(--ok)' : 'var(--bad)'};justify-content:space-between;cursor:default"><span>${esc(m.l)} <small style="color:var(--muted)">(voz ${m.v})</small></span><b>${pass(m) ? 'pasa' : 'bloqueado'}</b></div>`).join('')}</div>`;
    el.querySelector('#t').innerHTML = pos === 'temprano'
      ? 'Filtro <b>temprano</b>: actúa al principio y se basa <b>principalmente en propiedades físicas</b> (intensidad, tono). Todo lo que viene en la voz grave se queda fuera, <b>aunque sea tu nombre</b>: no llega a analizarse su significado.'
      : 'Filtro <b>tardío</b>: todo se analiza hasta el <b>significado</b> y luego se filtra por <b>relevancia</b>. Por eso tu nombre, aunque venga de la voz ignorada, consigue pasar.';
  };
  lp = visLoop(el, t => draw(RM() ? 1 : t));
  el.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { pos = b.dataset.k; show(); } });
  show(); draw(0);
  return () => lp.stop();
}

// ============================================================ DIVIDIDA VS. ALTERNANTE
export function dividida(el) {
  let modo = 'div', lp = null;
  el.innerHTML = `<div class="viz-body"><div class="ctrls">${seg([['div', 'Atención dividida'], ['alt', 'Atención alternante']], modo)}<button type="button" class="btn sm accent" data-play>▶ Repetir</button></div>
    <svg viewBox="0 0 600 200" class="chart big" role="img" aria-label="Dos tareas a la vez"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Animación ilustrativa: el tema plantea las preguntas (cuántas tareas, con qué eficiencia, cuánto cuesta pasar de una a otra) sin dar cifras.')}</div>`;
  const G = el.querySelector('#g');
  const tasks = ['🥘 Vigilar el guiso', '🗣️ Atender al ayudante'];
  const draw = t => {
    const T = Math.min(t, 8);
    let p = [0, 0], foco = [.5, .5];
    if (modo === 'div') { p = [T / 8 * .8, T / 8 * .8]; }
    else {
      // bloques de 1 s con 0,25 s de cambio (coste de reenfocar)
      let a = 0, b = 0;
      for (let s = 0; s < T; s += .05) { const cyc = s % 2.5; if (cyc < 1) a += .05; else if (cyc >= 1.25 && cyc < 2.25) b += .05; }
      p = [a / 8 * 1.6 * .8, b / 8 * 1.6 * .8];
      const cyc = T % 2.5; foco = cyc < 1 ? [1, 0] : cyc < 1.25 || cyc >= 2.25 ? [0, 0] : [0, 1];
    }
    G.innerHTML = tasks.map((n, i) => { const y = 40 + i * 90; return `<text x="20" y="${y}" class="ttl">${n}</text>
      <rect x="20" y="${y + 10}" width="460" height="26" rx="13" fill="var(--paper-3)"/><rect x="20" y="${y + 10}" width="${460 * Math.min(1, p[i])}" height="26" rx="13" fill="${i ? 'var(--orient)' : 'var(--alerta)'}"/>
      <circle cx="540" cy="${y + 22}" r="${10 + 22 * foco[i]}" fill="var(--consc)" opacity="${.15 + .7 * foco[i]}"/>`; }).join('')
      + `<text x="540" y="190" text-anchor="middle">foco</text>${modo === 'alt' && foco[0] + foco[1] === 0 && T < 8 ? '<text x="300" y="190" text-anchor="middle" style="fill:var(--control)">cambiando de tarea…</text>' : ''}`;
  };
  const show = () => {
    press(el, 'data-k', modo);
    el.querySelector('#t').innerHTML = modo === 'div'
      ? '<b>Dividida</b>: el cocinero <b>reparte</b> sus recursos y las dos tareas avanzan <b>a la vez</b>.'
      : '<b>Alternante</b>: en realidad no atiende a las dos a la vez: <b>cambia rápidamente el foco</b> de una a otra, y cada cambio tiene un pequeño coste. Son habilidades distintas que a menudo trabajan juntas.';
    lp.reset();
  };
  lp = visLoop(el, t => draw(RM() ? 8 : t));
  el.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { modo = b.dataset.k; show(); } if (e.target.closest('[data-play]')) lp.reset(); });
  show();
  return () => lp.stop();
}

// ============================================================ TIPOS DE ATENCIÓN (EXPLORADOR + JUEGO)
const TIPOS = [
  { c: 'Mecanismo', t: [['Selectiva', 'Centrarse en un estímulo o tarea ignorando distracciones.', 'Leer en una cafetería ruidosa.'], ['Dividida', 'Atender a más de un estímulo o tarea a la vez.', 'Escuchar música mientras estudias.'], ['Sostenida', 'Mantener la atención mucho tiempo.', 'Vigilar las cámaras de seguridad en un turno de noche.']] },
  { c: 'Foco al que se dirige', t: [['Externa', 'Hacia estímulos del entorno.', 'Observar un ave en el parque.'], ['Interna', 'Hacia procesos o pensamientos propios.', 'Reflexionar sobre una decisión importante.']] },
  { c: 'Modalidad sensorial', t: [['Visual', 'Estímulos que se ven.', 'Mirar una pintura en un museo.'], ['Auditiva', 'Estímulos que se oyen.', 'Escuchar una conferencia.']] },
  { c: 'Amplitud del foco', t: [['Global', 'La escena entera, sin detalles.', 'Apreciar un paisaje montañoso sin fijarte en un árbol.'], ['Local', 'Un elemento concreto, ignorando el contexto.', 'En una foto de grupo, mirar solo a una persona.']] },
  { c: 'Grado de control', t: [['Concentrada', 'Centrada de forma voluntaria y enfocada.', 'Resolver un problema matemático complejo.'], ['Dispersa', 'Fluctúa entre estímulos; cuesta focalizarla.', 'Pasar por una web sin leer nada concreto.']] },
  { c: 'Dirección de los sentidos', t: [['Abierta', 'Va donde apuntan los sentidos.', 'Mirar unas montañas y atender a ellas.'], ['Encubierta', 'Va a un sitio distinto del que apuntan los sentidos.', 'Mirar al profesor mientras atiendes a un pájaro que canta fuera.']] },
  { c: 'Intencionalidad', t: [['Voluntaria', 'Dirigida de forma consciente y deliberada.', 'Escuchar activamente en clase.'], ['Involuntaria', 'Captada sin intención por algo llamativo.', 'Girar la vista hacia un destello repentino.']] },
  { c: 'Grado de procesamiento', t: [['Consciente', 'Con plena consciencia.', 'Leer un artículo que te interesa.'], ['Inconsciente', 'Atender sin darse cuenta.', 'Ajustar la postura al sentarte sin pensarlo.']] },
];
export function tiposAtencion(el) {
  let modo = 'exp', ci = 0, q = null, n = 0, ok = 0, fb = '';
  const ALL = TIPOS.flatMap((g, gi) => g.t.map(t => ({ g: gi, n: t[0], d: t[1], e: t[2] })));
  el.innerHTML = `<div class="viz-body"><div class="ctrls">${seg([['exp', 'Explorar'], ['test', 'Ponte a prueba']], modo)}</div><div id="c" style="margin-top:12px"></div></div>`;
  const C = el.querySelector('#c');
  const newQ = () => { const a = pick(ALL); const mates = ALL.filter(x => x.g === a.g && x !== a); const others = shuffle(ALL.filter(x => x.g !== a.g)).slice(0, 4 - 1 - mates.length); q = { a, o: shuffle([a, ...mates, ...others]) }; fb = ''; };
  const render = () => {
    if (modo === 'exp') {
      const g = TIPOS[ci];
      C.innerHTML = `<div class="netchips" style="display:flex;flex-wrap:wrap;gap:6px">${TIPOS.map((x, i) => `<button type="button" class="netchip" data-ci="${i}" aria-pressed="${i === ci}" style="--c:var(--alerta)">${i + 1}. ${x.c}</button>`).join('')}</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-top:14px">${g.t.map(t => `<div class="axis-card tipo-pop" style="--c:var(--alerta)"><h5>${t[0]}</h5><p>${t[1]}</p><p style="margin-top:6px"><i>Ej.: ${t[2]}</i></p></div>`).join('')}</div>`;
    } else {
      if (n >= 10 && !fb) { C.innerHTML = `<div class="readout"><div><div class="v">${ok}<small style="font-size:.9rem">/10</small></div><div class="l">aciertos</div></div></div><div class="ctrls" style="margin-top:12px"><button type="button" class="btn" id="again">Otra vez</button></div>`; return; }
      C.innerHTML = `<div style="font:600 .72rem var(--f-mono);color:var(--muted)">${n + 1} / 10 · aciertos: ${ok}</div>
        <div style="margin:10px 0 4px;font-size:.9rem;text-align:center">Según el criterio <b>${esc(TIPOS[q.a.g].c.toLowerCase())}</b>, ¿qué tipo de atención es?</div><div style="margin:6px 0 14px;padding:18px;border-radius:12px;background:var(--paper-2);font:700 1.1rem/1.3 var(--f-display);text-align:center">${esc(q.a.e)}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${q.o.map(x => `<button type="button" class="btn" data-o="${esc(x.n)}" ${fb ? 'disabled' : ''}>${esc(x.n)}</button>`).join('')}</div>
        ${fb ? `<div class="results"><div class="insight">${fb}</div></div><div class="ctrls" style="margin-top:10px"><button type="button" class="btn accent" id="next">Siguiente →</button></div>` : ''}`;
      if (fb) C.querySelector('#next').focus();
    }
  };
  el.addEventListener('click', e => {
    const m = e.target.closest('[data-k]'); if (m) { modo = m.dataset.k; press(el, 'data-k', modo); if (modo === 'test') { n = 0; ok = 0; newQ(); } render(); return; }
    const c = e.target.closest('[data-ci]'); if (c) { ci = +c.dataset.ci; render(); el.querySelector(`[data-ci="${ci}"]`)?.focus(); return; }
    const o = e.target.closest('[data-o]'); if (o && !fb) { const r = o.dataset.o === q.a.n; if (r) ok++; fb = `${r ? '✅ <b>¡Bien!</b>' : `❌ <b>Era: ${esc(q.a.n)}.</b>`} Criterio: <b>${TIPOS[q.a.g].c.toLowerCase()}</b>. ${esc(q.a.d)}`; render(); return; }
    if (e.target.closest('#next')) { n++; newQ(); if (n >= 10) fb = ''; render(); return; }
    if (e.target.closest('#again')) { n = 0; ok = 0; newQ(); render(); }
  });
  render();
}
