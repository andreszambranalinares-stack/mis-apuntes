// Interactivos del Tema 6 de APM: estudio de la memoria, memoria sensorial, MCP/MT y MLP.
// Solo tokens CSS; todo con <button>/<input> o puntero + teclado. Cada uno devuelve su cleanup.
import { esc, shuffle, clamp } from '../util.js';

const seg = (opts, cur, attr = 'data-k') => `<div class="seg" role="group">${opts.map(([k, l]) => `<button type="button" ${attr}="${k}" aria-pressed="${String(k) === String(cur)}">${l}</button>`).join('')}</div>`;
const press = (el, attr, k) => el.querySelectorAll(`[${attr}]`).forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute(attr) === String(k))));
const nota = t => `<p style="font-size:.8rem;color:var(--muted);margin:10px 0 0">${t}</p>`;
const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9Ñ]/g, '');
const big = t => `<div style="margin:10px 0;padding:18px;border-radius:12px;background:var(--paper-2);font:800 1.6rem/1.3 var(--f-display);text-align:center;letter-spacing:.04em">${t}</div>`;

function visLoop(el, fn) {
  let raf = null, vis = false; const t0 = performance.now();
  const f = now => { fn((now - t0) / 1000); raf = vis ? requestAnimationFrame(f) : null; };
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(f); });
  io.observe(el);
  return { stop() { io.disconnect(); cancelAnimationFrame(raf); raf = null; vis = false; } };
}
// Temporizadores que se liberan juntos en el cleanup
function timers() {
  const ids = new Set();
  return {
    after(ms, fn) { const id = setTimeout(() => { ids.delete(id); fn(); }, ms); ids.add(id); return id; },
    every(ms, fn) { const id = setInterval(fn, ms); ids.add(id); return id; },
    clear() { ids.forEach(id => { clearTimeout(id); clearInterval(id); }); ids.clear(); },
  };
}

// ============================================================ 1 · CURVA DEL OLVIDO Y AHORROS
export function curvaOlvido(el) {
  let modo = 'masivo', dia = 6;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['masivo', 'Una sesión concentrada'], ['repartido', 'Repasos repartidos']], modo)}</div>
    <div class="ctrls"><div class="slider"><label for="d">Reaprendes la lista el día <output id="do"></output></label><input id="d" type="range" min="1" max="14" step="1" value="${dia}"></div></div>
    <svg viewBox="0 0 600 260" class="chart big grande" role="img" aria-label="Curva de retención a lo largo de los días"><g id="g"></g></svg>
    <div class="results"><div class="readout"><div><div class="v" id="r"></div><div class="l">retención ese día</div></div><div><div class="v" id="a"></div><div class="l">ahorro al reaprender</div></div></div><div class="insight" id="t"></div></div>
    ${nota('Curva ilustrativa: la forma (caída muy rápida al principio que luego se estabiliza) es la de Ebbinghaus; los porcentajes no son datos del tema.')}</div>`;
  const REP = [1, 3, 7];
  const ret = t => {
    if (modo === 'masivo') return .22 + .78 * Math.exp(-t / .9);
    let last = 0, s = .9;
    REP.forEach(r => { if (t >= r) { last = r; s *= 2.6; } });
    return .22 + .78 * Math.exp(-(t - last) / s) * (last ? 1 : 1);
  };
  const X = t => 60 + t / 14 * 520, Y = r => 220 - r * 190;
  const draw = () => {
    let d = '', s = `<line x1="60" y1="220" x2="580" y2="220" class="axis"/><line x1="60" y1="30" x2="60" y2="220" class="axis"/>
      <text x="320" y="252" text-anchor="middle" style="font-size:calc(13px * var(--svgk, 1));fill:var(--muted)">días desde el aprendizaje</text>
      <text x="20" y="34" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">100 %</text><text x="28" y="224" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">0 %</text>`;
    for (let t = 0; t <= 14.001; t += .05) d += (t ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(ret(t)).toFixed(1);
    s += `<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="3.5"/>`;
    if (modo === 'repartido') REP.forEach(r => { s += `<line x1="${X(r)}" x2="${X(r)}" y1="30" y2="220" stroke="var(--line-2)" stroke-dasharray="4 4"/><text x="${X(r)}" y="26" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">repaso</text>`; });
    const r = ret(dia);
    s += `<line x1="${X(dia)}" x2="${X(dia)}" y1="${Y(r)}" y2="220" stroke="var(--ink-2)" stroke-width="2"/><circle cx="${X(dia)}" cy="${Y(r)}" r="7" fill="var(--ink)"/>`;
    for (let k = 0; k <= 14; k += 2) s += `<text x="${X(k)}" y="238" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">${k}</text>`;
    el.querySelector('#g').innerHTML = s;
    el.querySelector('#do').textContent = dia;
    el.querySelector('#r').textContent = Math.round(r * 100) + ' %';
    el.querySelector('#a').textContent = Math.round(r * 100) + ' %';
    el.querySelector('#t').innerHTML = modo === 'masivo'
      ? 'Tras una sola sesión, la retención cae <b>muy rápido</b> al principio y luego se <b>estabiliza</b>. Aunque ya no recuerdes la lista, reaprenderla cuesta menos: ese <b>ahorro</b> de tiempo o repeticiones es la medida de Ebbinghaus.'
      : 'Con repasos <b>repartidos</b> en sesiones, cada repaso frena la caída siguiente: Ebbinghaus ya vio la ventaja de la <b>repetición</b> y de <b>distribuir</b> el estudio.';
  };
  el.querySelector('#d').addEventListener('input', e => { dia = +e.target.value; draw(); });
  el.addEventListener('click', e => { const k = e.target.closest('[data-k]'); if (k) { modo = k.dataset.k; press(el, 'data-k', modo); draw(); } });
  draw();
}

// ============================================================ 1 · MODELO MODAL (ATKINSON Y SHIFFRIN)
export function modeloModal(el) {
  let aten = true, rep = true, toks = [], id = 0, msg = '';
  const T = timers();
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><button type="button" class="btn accent" id="go">➕ Llega un estímulo</button>
      <button type="button" class="btn sm" id="at" aria-pressed="true">Atención: sí</button><button type="button" class="btn sm" id="rp" aria-pressed="true">Repaso: sí</button></div>
    <svg viewBox="0 0 600 220" class="chart big grande" role="img" aria-label="Memoria sensorial, MCP y MLP con flechas de paso"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Animación esquemática del modelo multialmacén.')}</div>`;
  const BX = [[20, 'Sensorial', 'muy transitoria'], [220, 'MCP', 'activa, limitada'], [420, 'MLP', 'pasiva, duradera']];
  const spawn = () => {
    const t = { id: id++, x: 0, st: 'sens', a: 1, born: performance.now() / 1000 };
    toks.push(t);
    T.after(700, () => { if (!aten) { t.st = 'lost'; msg = 'Sin <b>atención</b>, la huella sensorial se desvanece en un instante: nunca llega a la MCP.'; } else t.st = 'mcp'; text(); });
    T.after(2400, () => { if (t.st !== 'mcp') return; if (rep) { t.st = 'mlp'; msg = 'Con <b>repaso</b>, la información se mantiene activa en la MCP y pasa a la <b>MLP</b>, donde se guarda de forma más duradera.'; } else { t.st = 'lost'; msg = 'Sin <b>repaso</b>, la información se pierde de la MCP en poco tiempo.'; } text(); });
    T.after(5200, () => { toks = toks.filter(k => k !== t); });
    msg = 'Entra en la <b>memoria sensorial</b>: se mantiene unos instantes, con formato próximo al estímulo.'; text();
  };
  const tgt = t => t.st === 'sens' ? 100 : t.st === 'mcp' ? 300 : t.st === 'mlp' ? 500 : t.x;
  const draw = t => {
    let s = `<defs><marker id="mmA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink-2)"/></marker></defs>`;
    BX.forEach(([x, n, d]) => { s += `<rect x="${x}" y="50" width="160" height="110" rx="16" fill="var(--paper-2)" stroke="var(--line-2)" stroke-width="2"/><text x="${x + 80}" y="40" text-anchor="middle" style="font-size:calc(15px * var(--svgk, 1));font-weight:800;fill:var(--ink)">${n}</text><text x="${x + 80}" y="182" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">${d}</text>`; });
    s += `<line x1="182" y1="105" x2="216" y2="105" stroke="var(--ink-2)" stroke-width="2.5" marker-end="url(#mmA)"/><line x1="382" y1="105" x2="416" y2="105" stroke="var(--ink-2)" stroke-width="2.5" marker-end="url(#mmA)"/>
      <text x="200" y="96" text-anchor="middle" style="font-size:calc(11px * var(--svgk, 1));fill:${aten ? 'var(--accent-ink)' : 'var(--muted)'}">atención</text>`;
    if (rep) s += `<path d="M270 160 C 250 205, 350 205, 330 160" fill="none" stroke="var(--accent)" stroke-width="2.5" marker-end="url(#mmA)"/><text x="300" y="214" text-anchor="middle" style="font-size:calc(11px * var(--svgk, 1));fill:var(--accent-ink)">repaso</text>`;
    toks.forEach((k, i) => {
      if (k.st === 'lost') k.a = Math.max(0, k.a - .03); else k.x += (tgt(k) - k.x) * (RM() ? 1 : .08);
      const y = 105 + ((k.id % 3) - 1) * 22 + (k.st === 'mcp' && rep && !RM() ? Math.sin(t * 5 + k.id) * 6 : 0);
      s += `<circle cx="${k.x}" cy="${y}" r="10" fill="var(--accent)" opacity="${k.a}"/>`;
    });
    el.querySelector('#g').innerHTML = s;
  };
  const text = () => { el.querySelector('#t').innerHTML = msg || 'Pulsa <b>Llega un estímulo</b> y cambia la atención o el repaso para ver dónde se pierde la información.'; };
  el.querySelector('#go').addEventListener('click', spawn);
  el.querySelector('#at').addEventListener('click', e => { aten = !aten; e.currentTarget.setAttribute('aria-pressed', aten); e.currentTarget.textContent = 'Atención: ' + (aten ? 'sí' : 'no'); });
  el.querySelector('#rp').addEventListener('click', e => { rep = !rep; e.currentTarget.setAttribute('aria-pressed', rep); e.currentTarget.textContent = 'Repaso: ' + (rep ? 'sí' : 'no'); });
  const lp = visLoop(el, draw); text(); draw(0);
  return () => { lp.stop(); T.clear(); };
}

// ============================================================ 1 · TAXONOMÍA DE LA MEMORIA RETROSPECTIVA
const TAX = [
  { n: 'Memoria sensorial', sec: 'sensorial', d: 'Almacén transitorio y precategorial de cada modalidad.', h: [
    ['Icónica', 'sensorial', 'Visual: 250–300 ms, capacidad muy elevada.'], ['Ecoica', 'sensorial', 'Auditiva: 2–3 s.']] },
  { n: 'Memorias breves', sec: 'mcp', d: 'Mantener (MCP) y manipular (MT) información durante poco tiempo.', h: [
    ['MCP', 'mcp', 'Mantenimiento relativamente pasivo; 15–30 s; 7 ± 2 en la versión clásica.'],
    ['Ejecutivo central', 'mt', 'Control atencional de la MT.'], ['Bucle fonológico', 'mt', 'Almacén fonológico + circuito articulatorio.'],
    ['Agenda visoespacial', 'mt', 'Información visual y espacial.'], ['Buffer episódico', 'mt', 'Integra subsistemas y MLP en escenas.']] },
  { n: 'MLP declarativa', sec: 'declarativa', d: 'Explícita: se puede traer a la conciencia y verbalizar.', h: [
    ['Episódica', 'declarativa', 'Sucesos con contexto de tiempo y lugar.'], ['Semántica', 'declarativa', 'Conocimiento general sin contexto de adquisición.'],
    ['Autobiográfica', 'declarativa', 'Integra episodios y conocimientos sobre uno mismo.']] },
  { n: 'MLP no declarativa', sec: 'nodeclarativa', d: 'Implícita: se expresa en la ejecución, sin recuerdo consciente.', h: [
    ['Priming (SRP)', 'nodeclarativa', 'Facilitación por exposición previa.'], ['Procedimental', 'nodeclarativa', 'Habilidades y hábitos.'],
    ['Condicionamiento', 'nodeclarativa', 'Asociaciones motoras o emocionales.'], ['No asociativo', 'nodeclarativa', 'Habituación y sensibilización.']] },
];
export function taxonomia(el) {
  let sel = [0, -1];
  el.innerHTML = `<div class="viz-body">
    <div style="text-align:center;font:800 1rem var(--f-display);padding:10px;border-radius:12px;background:var(--accent-tint)">Memoria retrospectiva</div>
    <div id="c" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-top:10px"></div>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const draw = () => {
    el.querySelector('#c').innerHTML = TAX.map((g, i) => `<div style="display:grid;gap:6px;align-content:start">
      <button type="button" class="btn" data-g="${i}" aria-pressed="${sel[0] === i && sel[1] < 0}" style="white-space:normal;font-weight:800">${g.n}</button>
      ${g.h.map((h, j) => `<button type="button" class="netchip" data-g="${i}" data-h="${j}" aria-pressed="${sel[0] === i && sel[1] === j}" style="--c:var(--accent);justify-content:center;min-height:40px">${h[0]}</button>`).join('')}</div>`).join('');
    const g = TAX[sel[0]], h = sel[1] >= 0 ? g.h[sel[1]] : null;
    el.querySelector('#t').innerHTML = `<b>${h ? h[0] : g.n}.</b> ${h ? h[2] : g.d} <a href="#/tema/apm-b3-t6/${h ? h[1] : g.sec}">Ir a la sección →</a>`;
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-g]'); if (!b) return;
    sel = [+b.dataset.g, b.dataset.h != null ? +b.dataset.h : -1]; draw();
    el.querySelector(`[data-g="${sel[0]}"]${sel[1] >= 0 ? `[data-h="${sel[1]}"]` : ':not([data-h])'}`)?.focus();
  });
  draw();
}

// ============================================================ 2 · SPERLING
const CONS = 'BCDFGHJKLMNPRSTVXZ';
export function sperling(el) {
  let modo = 'parcial', delay = 0, fila = 0, M = [], hist = [], ac = null;
  const T = timers();
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['total', 'Informe total'], ['parcial', 'Informe parcial']], modo)}</div>
    <div class="ctrls" id="dl">${seg([[0, '0 ms'], [150, '150 ms'], [300, '300 ms'], [500, '500 ms']], delay, 'data-d')}<span style="font-size:.82rem;color:var(--muted)">retraso de la señal</span></div>
    <div id="st" style="min-height:150px;display:grid;place-items:center;margin-top:12px;border-radius:12px;background:var(--paper-2)"></div>
    <div id="in" style="margin-top:10px"></div>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('La pantalla no garantiza exactamente 50 ms; el tono es opcional (la flecha basta).')}</div>`;
  const ST = el.querySelector('#st'), IN = el.querySelector('#in');
  const grid = (m, arrow) => `<div style="display:grid;grid-template-columns:auto repeat(4,2.2em);gap:4px 6px;font:800 1.7rem var(--f-mono);align-items:center">${m.map((r, i) => `<span style="width:1.4em;color:var(--accent)">${arrow === i ? '➜' : ''}</span>${r.map(c => `<span>${c}</span>`).join('')}`).join('')}</div>`;
  const beep = () => { try { ac = ac || new AudioContext(); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = [880, 550, 330][fila]; g.gain.value = .08; o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + .25); } catch { /* sin audio */ } };
  const start = () => {
    M = [0, 1, 2].map(() => shuffle([...CONS]).slice(0, 4)); fila = Math.floor(Math.random() * 3);
    IN.innerHTML = ''; ST.innerHTML = '<span style="font:700 1.6rem var(--f-mono)">+</span>';
    T.after(700, () => {
      ST.innerHTML = grid(M);
      T.after(50, () => {
        ST.innerHTML = '';
        if (modo === 'parcial') T.after(delay, () => { ST.innerHTML = grid([['', '', '', ''], ['', '', '', ''], ['', '', '', '']], fila); beep(); ask(); });
        else ask();
      });
    });
  };
  const ask = () => {
    IN.innerHTML = `<label style="font-weight:700;font-size:.9rem">${modo === 'parcial' ? `Escribe las letras de la fila ${['superior', 'media', 'inferior'][fila]}` : 'Escribe todas las letras que recuerdes'}
      <input class="vin" id="ans" autocomplete="off" autocapitalize="characters" spellcheck="false"></label> <button type="button" class="btn accent" id="ok">Comprobar</button>`;
    const A = IN.querySelector('#ans'); A.focus();
    A.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    IN.querySelector('#ok').addEventListener('click', check);
  };
  const check = () => {
    const a = [...new Set(norm(IN.querySelector('#ans').value))];
    let n, est;
    if (modo === 'parcial') { n = a.filter(c => M[fila].includes(c)).length; est = n * 3; }
    else { n = a.filter(c => M.flat().includes(c)).length; est = n; }
    hist.push({ modo, delay, est });
    ST.innerHTML = grid(M, modo === 'parcial' ? fila : -1);
    IN.innerHTML = `<div class="readout"><div><div class="v">${n}${modo === 'parcial' ? '/4' : '/12'}</div><div class="l">aciertos</div></div><div><div class="v">≈ ${est}</div><div class="l">letras disponibles (estimación)</div></div></div>
      <div class="ctrls" style="margin-top:10px"><button type="button" class="btn accent" id="again">Otro ensayo</button></div>`;
    IN.querySelector('#again').addEventListener('click', start);
    text();
  };
  const text = () => {
    const avg = (m, d) => { const h = hist.filter(x => x.modo === m && (d == null || x.delay === d)); return h.length ? (h.reduce((s, x) => s + x.est, 0) / h.length).toFixed(1) : '—'; };
    el.querySelector('#t').innerHTML = `Media total: <b>${avg('total')}</b> letras · parcial 0 ms: <b>${avg('parcial', 0)}</b> · 150: <b>${avg('parcial', 150)}</b> · 300: <b>${avg('parcial', 300)}</b> · 500: <b>${avg('parcial', 500)}</b>.<br>En el parcial, el disponible se estima multiplicando por 3 los aciertos de la fila. Sperling vio que el total daba 4–5, el parcial inmediato casi todo, y que con retraso caía hacia el total.`;
  };
  ST.innerHTML = '<button type="button" class="btn accent" id="s0">▶ Empezar ensayo</button>';
  ST.querySelector('#s0').addEventListener('click', start);
  el.addEventListener('click', e => {
    const k = e.target.closest('[data-k]'); if (k) { modo = k.dataset.k; press(el, 'data-k', modo); el.querySelector('#dl').style.opacity = modo === 'parcial' ? 1 : .4; }
    const d = e.target.closest('[data-d]'); if (d) { delay = +d.dataset.d; press(el, 'data-d', delay); }
  });
  text();
  return () => { T.clear(); ac?.close?.(); };
}

// ============================================================ 3 · SPAN (directo, inverso, Corsi) con chunking
const CORSI = [[60, 40], [190, 25], [320, 60], [450, 30], [110, 130], [260, 150], [400, 140], [70, 215], [330, 220]];
export function span(el, props = {}) {
  const MODOS = props.modos || ['directo'];
  const NOM = { directo: 'Directo', inverso: 'Inverso', corsi: 'Corsi' };
  let modo = MODOS[0], len = 3, fails = 0, best = 0, seq = [], clicks = [], chunk = false, busy = false;
  const T = timers();
  el.innerHTML = `<div class="viz-body">
    ${MODOS.length > 1 ? `<div class="ctrls">${seg(MODOS.map(m => [m, NOM[m]]), modo)}</div>` : ''}
    ${props.chunk ? `<div class="ctrls"><button type="button" class="btn sm" id="ch" aria-pressed="false">Agrupar en bloques: no</button></div>` : ''}
    <div id="st" style="min-height:170px;display:grid;place-items:center;margin-top:12px;border-radius:12px;background:var(--paper-2)"></div>
    <div id="in" style="margin-top:10px"></div>
    <div class="results"><div class="readout"><div><div class="v" id="l"></div><div class="l">longitud actual</div></div><div><div class="v" id="b"></div><div class="l">tu mejor span</div></div></div><div class="insight" id="t"></div></div></div>`;
  const ST = el.querySelector('#st'), IN = el.querySelector('#in');
  const svgCorsi = (lit = -1, click = false) => `<svg viewBox="0 0 520 260" class="chart" style="max-width:520px" role="img" aria-label="Bloques de Corsi">${CORSI.map(([x, y], i) => `<rect x="${x}" y="${y}" width="56" height="44" rx="8" fill="${lit === i ? 'var(--accent)' : 'var(--card)'}" stroke="var(--ink-2)" stroke-width="2" ${click ? `data-c="${i}" tabindex="0" role="button" aria-label="Bloque ${i + 1}" style="cursor:pointer"` : ''}/>`).join('')}</svg>`;
  const upd = () => {
    el.querySelector('#l').textContent = len; el.querySelector('#b').textContent = best || '—';
    el.querySelector('#t').innerHTML = modo === 'directo' ? 'Repite los dígitos <b>en el mismo orden</b>: mide la capacidad de almacenamiento inmediato (MCP).' + (props.chunk ? ' Con <b>agrupamiento</b> (chunking) los dígitos llegan en bloques con sentido y suelen caber más.' : '')
      : modo === 'inverso' ? 'Repite los dígitos <b>al revés</b>: ya no basta con mantener, hay que <b>reorganizar</b> (memoria de trabajo, ejecutivo central).'
      : 'Toca los bloques en el <b>mismo orden</b>: versión <b>visoespacial</b> del span.';
  };
  const ready = () => { busy = false; ST.innerHTML = '<button type="button" class="btn accent" id="go">▶ Empezar</button>'; ST.querySelector('#go').addEventListener('click', run); IN.innerHTML = ''; upd(); };
  const run = () => {
    busy = true; IN.innerHTML = '';
    if (modo === 'corsi') {
      seq = []; while (seq.length < len) { const r = Math.floor(Math.random() * 9); if (seq[seq.length - 1] !== r) seq.push(r); }
      ST.innerHTML = svgCorsi();
      seq.forEach((b, i) => { T.after(800 + i * 900, () => { ST.innerHTML = svgCorsi(b); }); T.after(800 + i * 900 + 600, () => { ST.innerHTML = svgCorsi(); }); });
      T.after(800 + seq.length * 900, () => { clicks = []; ST.innerHTML = svgCorsi(-1, true); IN.innerHTML = `<p style="margin:0;font-weight:700">Tu turno: toca ${len} bloques (o enfócalos con Tab y pulsa Intro).</p>`; });
      return;
    }
    seq = Array.from({ length: len }, () => Math.floor(Math.random() * 10));
    const groups = chunk ? seq.join('').match(/.{1,3}/g) : seq.map(String);
    groups.forEach((g, i) => { T.after(500 + i * 1000, () => { ST.innerHTML = `<span style="font:800 3rem var(--f-mono)">${g}</span>`; }); T.after(500 + i * 1000 + 750, () => { ST.innerHTML = ''; }); });
    T.after(500 + groups.length * 1000, () => {
      ST.innerHTML = `<span style="font-weight:700;color:var(--muted)">${modo === 'inverso' ? 'Escríbelos al revés' : 'Escríbelos en orden'}</span>`;
      IN.innerHTML = `<input class="vin" id="ans" inputmode="numeric" autocomplete="off" aria-label="Dígitos"> <button type="button" class="btn accent" id="ok">Comprobar</button>`;
      const A = IN.querySelector('#ans'); A.focus();
      A.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); judge(norm(A.value) === (modo === 'inverso' ? [...seq].reverse() : seq).join('')); } });
      IN.querySelector('#ok').addEventListener('click', () => judge(norm(A.value) === (modo === 'inverso' ? [...seq].reverse() : seq).join('')));
    });
  };
  const judge = ok => {
    const sol = modo === 'corsi' ? '' : `Era: <b>${(modo === 'inverso' ? [...seq].reverse() : seq).join(' ')}</b>. `;
    if (ok) { best = Math.max(best, len); len++; fails = 0; IN.innerHTML = `<p>✅ ¡Bien! ${sol}Subimos a ${len}.</p>`; }
    else if (++fails >= 2) { IN.innerHTML = `<p>❌ ${sol}Dos fallos seguidos: tu span ${NOM[modo].toLowerCase()} es <b>${best || len - 1}</b>.</p>`; len = 3; fails = 0; }
    else IN.innerHTML = `<p>❌ ${sol}Otra oportunidad con la misma longitud.</p>`;
    const n = document.createElement('div'); n.className = 'ctrls'; n.innerHTML = '<button type="button" class="btn accent">Siguiente</button>'; IN.append(n);
    n.querySelector('button').addEventListener('click', run); n.querySelector('button').focus(); busy = false; upd();
  };
  const tap = c => { if (modo !== 'corsi' || !ST.querySelector('[data-c]')) return; clicks.push(+c); const r = ST.querySelector(`[data-c="${c}"]`); r.setAttribute('fill', 'var(--accent-tint)'); if (clicks.length >= seq.length) judge(clicks.every((v, i) => v === seq[i])); };
  ST.addEventListener('click', e => { const c = e.target.closest('[data-c]'); if (c) tap(c.dataset.c); });
  ST.addEventListener('keydown', e => { const c = e.target.closest('[data-c]'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tap(c.dataset.c); } });
  el.addEventListener('click', e => {
    const k = e.target.closest('[data-k]'); if (k && !busy) { modo = k.dataset.k; len = 3; fails = 0; best = 0; press(el, 'data-k', modo); T.clear(); ready(); }
    if (e.target.id === 'ch' && !busy) { chunk = !chunk; e.target.setAttribute('aria-pressed', chunk); e.target.textContent = 'Agrupar en bloques: ' + (chunk ? 'sí' : 'no'); }
  });
  ready();
  return () => T.clear();
}

// ============================================================ 3 · CURVA DE POSICIÓN SERIAL
const PAL = ['PERRO', 'NUBE', 'LÁPIZ', 'MESA', 'RÍO', 'CAMPANA', 'TIGRE', 'FLOR', 'PUERTA', 'BARCO', 'QUESO', 'LUNA', 'SILLA', 'MONTE', 'CARTA', 'VASO', 'TREN', 'GORRO', 'PLAYA', 'LLAVE'];
export function posicionSerial(el) {
  let lista = [], res = [];
  const T = timers(), N = 12;
  el.innerHTML = `<div class="viz-body">
    <div id="st" style="min-height:110px;display:grid;place-items:center;border-radius:12px;background:var(--paper-2)"></div>
    <div id="in" style="margin-top:10px"></div>
    <svg viewBox="0 0 600 220" class="chart big grande" role="img" aria-label="Recuerdo por posición en la lista"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('La línea discontinua es la forma típica en U; tus barras son tu resultado (con una sola lista, es normal que salga irregular).')}</div>`;
  const ST = el.querySelector('#st'), IN = el.querySelector('#in');
  const draw = () => {
    const X = i => 70 + i * 42;
    let s = `<line x1="50" y1="180" x2="580" y2="180" class="axis"/><text x="315" y="212" text-anchor="middle" style="font-size:calc(13px * var(--svgk, 1));fill:var(--muted)">posición en la lista</text>`;
    for (let i = 0; i < N; i++) {
      s += `<text x="${X(i) + 14}" y="196" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">${i + 1}</text>`;
      if (res.length) s += `<rect x="${X(i)}" y="${res[i] ? 60 : 176}" width="28" height="${res[i] ? 120 : 4}" rx="4" fill="${res[i] ? 'var(--accent)' : 'var(--line-2)'}"/>`;
    }
    let d = ''; for (let i = 0; i < N; i++) { const u = .35 + .55 * Math.exp(-i / 1.4) + .6 * Math.exp(-(N - 1 - i) / 1.3); d += (i ? 'L' : 'M') + (X(i) + 14) + ' ' + (180 - Math.min(1, u) * 130).toFixed(1); }
    s += `<path d="${d}" fill="none" stroke="var(--ink-2)" stroke-width="2.5" stroke-dasharray="6 5"/>
      <text x="80" y="38" style="font-size:calc(12px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">primacía → MLP</text><text x="570" y="38" text-anchor="end" style="font-size:calc(12px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">recencia → MCP</text>`;
    el.querySelector('#g').innerHTML = s;
  };
  const ready = () => { ST.innerHTML = '<button type="button" class="btn accent" id="go">▶ Ver la lista (12 palabras)</button>'; ST.querySelector('#go').addEventListener('click', run); };
  const run = () => {
    lista = shuffle(PAL).slice(0, N); IN.innerHTML = '';
    lista.forEach((w, i) => { T.after(400 + i * 1200, () => { ST.innerHTML = `<span style="font:800 2.2rem var(--f-display)">${w}</span>`; }); T.after(400 + i * 1200 + 950, () => { ST.innerHTML = ''; }); });
    T.after(400 + N * 1200, () => {
      ST.innerHTML = '<span style="font-weight:700;color:var(--muted)">Escribe todas las que recuerdes, en cualquier orden</span>';
      IN.innerHTML = `<textarea class="vin" id="ans" rows="3" style="max-width:100%" aria-label="Palabras recordadas"></textarea><div class="ctrls" style="margin-top:8px"><button type="button" class="btn accent" id="ok">Comprobar</button></div>`;
      IN.querySelector('#ans').focus();
      IN.querySelector('#ok').addEventListener('click', () => {
        const got = new Set(IN.querySelector('#ans').value.split(/[\s,;.]+/).map(norm).filter(Boolean));
        res = lista.map(w => got.has(norm(w)));
        IN.innerHTML = `<p>Has recordado <b>${res.filter(Boolean).length} de ${N}</b>. Lista: ${lista.map((w, i) => res[i] ? `<b>${w}</b>` : w).join(', ')}.</p>`;
        draw(); text(); ready();
      });
    });
  };
  const text = () => {
    const a = res.slice(0, 3).filter(Boolean).length, m = res.slice(4, 8).filter(Boolean).length, z = res.slice(-3).filter(Boolean).length;
    el.querySelector('#t').innerHTML = res.length ? `Primeras 3: <b>${a}</b> · centro (5.ª–8.ª): <b>${m}</b> · últimas 3: <b>${z}</b>. Las primeras tienen más repaso y pasan a la <b>MLP</b> (primacía); las últimas siguen activas en la <b>MCP</b> (recencia). El centro, peor.` : 'Lee la lista y escribe después lo que recuerdes.';
  };
  ready(); draw(); text();
  return () => T.clear();
}

// ============================================================ 3.2 · BADDELEY: DOBLE TAREA
const PRIN = [['verbal', 'Recordar una lista de palabras', 'bucle'], ['espacial', 'Rotar mentalmente una figura', 'agenda']];
const SEC = [['nada', 'Sin carga'], ['supresion', 'Supresión articulatoria'], ['espacial', 'Seguimiento visoespacial']];
export function baddeley(el) {
  let p = 'verbal', s = 'nada';
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><span style="font-weight:700;font-size:.85rem">Tarea principal</span>${seg(PRIN.map(x => [x[0], x[1]]), p, 'data-p')}</div>
    <div class="ctrls"><span style="font-weight:700;font-size:.85rem">Carga secundaria</span>${seg(SEC, s, 'data-s')}</div>
    <svg viewBox="0 0 600 270" class="chart big grande" role="img" aria-label="Componentes de la memoria de trabajo y su carga"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Esquema cualitativo: no son datos de un experimento concreto.')}</div>`;
  const draw = () => {
    const useP = PRIN.find(x => x[0] === p)[2];
    const useS = s === 'supresion' ? 'bucle' : s === 'espacial' ? 'agenda' : null;
    const box = (x, y, w, n, k) => { const a = k === useP, b = k === useS; return `<rect x="${x}" y="${y}" width="${w}" height="62" rx="14" fill="${a && b ? 'var(--bad)' : a || b ? 'var(--accent-tint)' : 'var(--paper-2)'}" stroke="${a || b ? 'var(--accent)' : 'var(--line-2)'}" stroke-width="2.5" ${a && b ? 'opacity=".9"' : ''}/><text x="${x + w / 2}" y="${y + 37}" text-anchor="middle" style="font-size:calc(14px * var(--svgk, 1));font-weight:800;fill:${a && b ? '#fff' : 'var(--ink)'}">${n}</text>`; };
    let g = box(200, 10, 200, 'Ejecutivo central', 'ejec') + box(20, 150, 170, 'Bucle fonológico', 'bucle') + box(215, 150, 170, 'Buffer episódico', 'buffer') + box(410, 150, 170, 'Agenda visoespacial', 'agenda');
    g += `<path d="M260 72 L105 150 M300 72 L300 150 M340 72 L495 150" stroke="var(--line-2)" stroke-width="2.5" fill="none"/>`;
    const conflict = useP === useS, perf = conflict ? .35 : .9;
    g += `<text x="20" y="250" style="font-size:calc(13px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">Rendimiento en la principal</text><rect x="230" y="236" width="350" height="18" rx="9" fill="var(--paper-3)"/><rect x="230" y="236" width="${350 * perf}" height="18" rx="9" fill="${conflict ? 'var(--bad)' : 'var(--ok)'}"/>`;
    el.querySelector('#g').innerHTML = g;
    el.querySelector('#t').innerHTML = s === 'nada' ? `Sin carga secundaria, la tarea usa sobre todo el <b>${useP === 'bucle' ? 'bucle fonológico' : 'la agenda visoespacial'}</b>, coordinado por el ejecutivo central.`
      : conflict ? `<b>Interferencia:</b> la carga secundaria satura el <b>mismo subsistema</b> que necesita la tarea principal, y esta se resiente.`
      : `<b>Apenas interfiere:</b> la carga va a <b>otro subsistema</b>. Si una tarea espacial no se resiente con la supresión articulatoria (o al revés), los subsistemas son <b>independientes</b>.`;
  };
  el.addEventListener('click', e => {
    const a = e.target.closest('[data-p]'); if (a) { p = a.dataset.p; press(el, 'data-p', p); draw(); }
    const b = e.target.closest('[data-s]'); if (b) { s = b.dataset.s; press(el, 'data-s', s); draw(); }
  });
  draw();
}

// ============================================================ 3.3 · OBERAUER: 5-9-3
export function oberauer(el) {
  let vals = [5, 9, 3], foco = 0, msg = '';
  const OPS = [[1, 2, 'Suma 2 al 2.º'], [0, -1, 'Resta 1 al 1.º'], [2, 3, 'Suma 3 al 3.º']];
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${OPS.map((o, i) => `<button type="button" class="btn sm" data-o="${i}">${o[2]}</button>`).join('')}<button type="button" class="btn sm" id="add">➕ Añadir número</button><button type="button" class="btn sm" id="rs">↺ 5-9-3</button></div>
    <svg viewBox="0 0 600 270" class="chart big grande" role="img" aria-label="Tres niveles: MLP activada, región de acceso directo y foco"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div></div>`;
  const draw = () => {
    const n = vals.length, over = n > 4;
    let s = `<rect x="10" y="10" width="580" height="250" rx="22" fill="var(--paper-2)"/><text x="30" y="36" style="font-size:calc(13px * var(--svgk, 1));font-weight:700;fill:var(--muted)">MLP activada (sin límite rígido)</text>
      <text x="570" y="36" text-anchor="end" style="font-size:calc(13px * var(--svgk, 1));fill:var(--muted)">7 · casa · azul…</text>
      <rect x="60" y="56" width="480" height="160" rx="18" fill="var(--card)" stroke="var(--accent)" stroke-width="2"/><text x="80" y="80" style="font-size:calc(13px * var(--svgk, 1));font-weight:700;fill:var(--accent-ink)">Región de acceso directo (3–4 enlaces)</text>`;
    const w = 440 / n;
    vals.forEach((v, i) => {
      const cx = 80 + w * i + w / 2, f = i === foco, wob = over && i >= 3 ? 'opacity=".55"' : '';
      s += `<text x="${cx}" y="112" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">posición ${i + 1}</text>
        <line x1="${cx}" y1="118" x2="${cx}" y2="138" stroke="var(--line-2)" stroke-width="2" stroke-dasharray="3 3"/>
        ${f ? `<circle cx="${cx}" cy="170" r="34" fill="var(--accent)" opacity=".18"/><circle cx="${cx}" cy="170" r="34" fill="none" stroke="var(--accent)" stroke-width="3"/><text x="${cx}" y="234" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));font-weight:700;fill:var(--accent-ink)">foco (1)</text>` : ''}
        <text x="${cx}" y="182" text-anchor="middle" ${wob} style="font-size:calc(32px * var(--svgk, 1));font-weight:800;fill:var(--ink)">${v}</text>`;
    });
    el.querySelector('#g').innerHTML = s;
    el.querySelector('#t').innerHTML = (msg ? msg + ' ' : '') + (over ? '<b>Más de 4 enlaces:</b> los <i class="en">bindings</i> se solapan y aparecen errores de recuperación (interferencia entre enlaces, no paso del tiempo).' : 'Cada número está <b>enlazado</b> a su posición (<i class="en">binding</i>). El <b>foco</b> solo contiene <b>un</b> ítem: el que vas a operar.');
  };
  el.addEventListener('click', e => {
    const o = e.target.closest('[data-o]');
    if (o) { const [i, d] = OPS[+o.dataset.o]; if (i < vals.length) { const from = foco; foco = i; vals[i] += d; msg = from !== i ? `El foco <b>conmuta</b> a la posición ${i + 1} y la actualiza a ${vals[i]}; los demás siguen en la región de acceso directo, menos accesibles.` : `El foco ya estaba en la posición ${i + 1}: la actualiza a ${vals[i]}.`; draw(); } }
    if (e.target.id === 'add' && vals.length < 6) { vals.push(Math.floor(Math.random() * 9) + 1); msg = ''; draw(); }
    if (e.target.id === 'rs') { vals = [5, 9, 3]; foco = 0; msg = ''; draw(); }
  });
  draw();
}

// ============================================================ 3.3 · TBRS
export function tbrs(el) {
  let ops = 3, pausa = .6;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><div class="slider"><label for="o">Operaciones entre letras <output id="oo"></output></label><input id="o" type="range" min="1" max="8" step="1" value="${ops}"></div>
      <div class="slider"><label for="p">Duración de las pausas <output id="po"></output></label><input id="p" type="range" min="0" max="1" step=".05" value="${pausa}"><div class="ends"><span>sin pausas</span><span>largas</span></div></div></div>
    <svg viewBox="0 0 600 240" class="chart big grande" role="img" aria-label="Huella de memoria: cae al procesar y se refresca en las pausas"><g id="g"></g></svg>
    <div class="results"><div class="readout"><div><div class="v" id="cl"></div><div class="l">tiempo ocupado procesando</div></div><div><div class="v" id="fin"></div><div class="l">huella al final</div></div></div><div class="insight" id="t"></div></div>
    ${nota('Simulación cualitativa del modelo: la escala no corresponde a datos.')}</div>`;
  const draw = () => {
    const opT = .5, total = 10;
    const cl = (ops * opT) / (ops * opT + pausa * 1.5 + .01);
    let h = 1, d = 'M40 ' + (200 - h * 160), x = 40, s = '', t = 0;
    const dx = 540 / total, step = .02;
    while (t < total) {
      const ph = t % (ops * opT + pausa * 1.5 + .01), proc = ph < ops * opT;
      h = proc ? Math.max(0, h - step * .14) : Math.min(1, h + step * .9);
      if (proc && ph < step) s += `<rect x="${40 + t * dx}" y="208" width="${ops * opT * dx}" height="10" fill="var(--ink-2)" opacity=".35"/>`;
      t += step; d += ` L${(40 + t * dx).toFixed(1)} ${(200 - h * 160).toFixed(1)}`;
    }
    s += `<line x1="40" y1="200" x2="580" y2="200" class="axis"/><text x="40" y="234" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">barras grises = procesando · huecos = pausas para refrescar</text>
      <path d="${d}" fill="none" stroke="var(--accent)" stroke-width="3.5"/><text x="44" y="30" style="font-size:calc(12px * var(--svgk, 1));font-weight:700;fill:var(--accent-ink)">activación de las letras retenidas</text>`;
    el.querySelector('#g').innerHTML = s;
    el.querySelector('#oo').textContent = ops; el.querySelector('#po').textContent = pausa < .05 ? 'ninguna' : pausa.toFixed(2);
    el.querySelector('#cl').textContent = Math.round(cl * 100) + ' %'; el.querySelector('#fin').textContent = Math.round(h * 100) + ' %';
    el.querySelector('#t').innerHTML = cl > .8 ? 'La atención está casi siempre <b>ocupada procesando</b>: no hay pausas para refrescar y la huella se <b>desvanece</b>.' : 'En las <b>pausas</b> la atención vuelve a las letras y las <b>refresca</b>. El recuerdo depende de la <b>fracción de tiempo</b> ocupada procesando, no de un almacén lleno.';
  };
  el.querySelector('#o').addEventListener('input', e => { ops = +e.target.value; draw(); });
  el.querySelector('#p').addEventListener('input', e => { pausa = +e.target.value; draw(); });
  draw();
}

// ============================================================ 3.3 · HUECOS O RECURSOS CONTINUOS
export function capacidad(el) {
  let n = 3;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls"><div class="slider"><label for="n">Ítems que memorizas <output id="no"></output></label><input id="n" type="range" min="1" max="8" step="1" value="${n}"></div></div>
    <svg viewBox="0 0 600 250" class="chart big grande" role="img" aria-label="Rueda de colores y error medio según el número de ítems"><g id="g"></g></svg>
    <div class="results"><div class="insight" id="t"></div></div>
    ${nota('Predicciones esquemáticas de los dos modelos; el límite de 4 huecos es solo para el ejemplo.')}</div>`;
  const K = 4;
  const slots = m => m <= K ? 8 : 8 + (1 - K / m) * 80, res = m => 8 + 9 * (m - 1);
  const draw = () => {
    let s = '';
    const cx = 110, cy = 125, R = 80;
    for (let a = 0; a < 360; a += 10) { const r1 = a * Math.PI / 180, r2 = (a + 10) * Math.PI / 180; s += `<path d="M${cx + R * Math.cos(r1)} ${cy + R * Math.sin(r1)} A${R} ${R} 0 0 1 ${cx + R * Math.cos(r2)} ${cy + R * Math.sin(r2)} L${cx + (R - 18) * Math.cos(r2)} ${cy + (R - 18) * Math.sin(r2)} A${R - 18} ${R - 18} 0 0 0 ${cx + (R - 18) * Math.cos(r1)} ${cy + (R - 18) * Math.sin(r1)}Z" fill="hsl(${a} 65% 55%)"/>`; }
    const sp = res(n) / 100 * 180;
    s += `<path d="M${cx} ${cy} L${cx + (R + 8) * Math.cos((-90 - sp) * Math.PI / 180)} ${cy + (R + 8) * Math.sin((-90 - sp) * Math.PI / 180)} A${R + 8} ${R + 8} 0 0 1 ${cx + (R + 8) * Math.cos((-90 + sp) * Math.PI / 180)} ${cy + (R + 8) * Math.sin((-90 + sp) * Math.PI / 180)}Z" fill="var(--ink)" opacity=".18"/>
      <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - R - 10}" stroke="var(--ink)" stroke-width="3"/><text x="${cx}" y="232" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">dispersión de respuestas</text>`;
    const X = m => 260 + (m - 1) * 44, Y = e => 210 - e * 1.8;
    s += `<line x1="250" y1="210" x2="580" y2="210" class="axis"/><line x1="250" y1="30" x2="250" y2="210" class="axis"/><text x="415" y="240" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">número de ítems</text><text x="256" y="26" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">error medio</text>`;
    let a = '', b = ''; for (let m = 1; m <= 8; m++) { a += (m > 1 ? 'L' : 'M') + X(m) + ' ' + Y(slots(m)); b += (m > 1 ? 'L' : 'M') + X(m) + ' ' + Y(res(m)); s += `<text x="${X(m)}" y="226" text-anchor="middle" style="font-size:calc(12px * var(--svgk, 1));fill:var(--muted)">${m}</text>`; }
    s += `<path d="${a}" fill="none" stroke="var(--ink-2)" stroke-width="3" stroke-dasharray="7 5"/><path d="${b}" fill="none" stroke="var(--accent)" stroke-width="3.5"/>
      <circle cx="${X(n)}" cy="${Y(slots(n))}" r="6" fill="var(--ink-2)"/><circle cx="${X(n)}" cy="${Y(res(n))}" r="7" fill="var(--accent)"/>
      <text x="575" y="${Y(slots(8)) - 8}" text-anchor="end" style="font-size:calc(12px * var(--svgk, 1));font-weight:700;fill:var(--ink-2)">huecos</text><text x="575" y="${Y(res(8)) + 18}" text-anchor="end" style="font-size:calc(12px * var(--svgk, 1));font-weight:700;fill:var(--accent-ink)">recursos</text>`;
    el.querySelector('#g').innerHTML = s; el.querySelector('#no').textContent = n;
    el.querySelector('#t').innerHTML = 'Con <b>huecos</b>, el error se mantiene mínimo hasta llenarlos y luego salta (lo que no cabe, se pierde del todo). Con <b>recursos continuos</b>, la desviación media <b>crece gradualmente</b> con cada ítem: los recursos se reparten y la precisión baja, que es lo que se observa en la reproducción continua.';
  };
  el.querySelector('#n').addEventListener('input', e => { n = +e.target.value; draw(); });
  draw();
}

// ============================================================ R1 · 2-BACK
export function nback(el) {
  let seq = [], i = -1, resp = new Set(), run = false;
  const T = timers(), N = 20;
  el.innerHTML = `<div class="viz-body">
    <div id="st" style="min-height:120px;display:grid;place-items:center;border-radius:12px;background:var(--paper-2);font:800 3.2rem var(--f-mono)"></div>
    <div class="ctrls" style="margin-top:12px;justify-content:center"><button type="button" class="btn accent" id="go">▶ Empezar</button><button type="button" class="btn" id="m" disabled style="min-width:160px">✔ Coincide</button></div>
    <div class="results"><div class="insight" id="t">Pulsa <b>Coincide</b> (o la barra espaciadora con el botón enfocado) cuando la letra sea igual a la de <b>dos posiciones atrás</b>.</div></div></div>`;
  const ST = el.querySelector('#st'), B = el.querySelector('#m');
  const make = () => { const L = 'BFKMRTXZ'; const s = []; for (let k = 0; k < N; k++) s.push(k >= 2 && Math.random() < .3 ? s[k - 2] : L[Math.floor(Math.random() * L.length)]); return s; };
  const step = () => {
    i++;
    if (i >= N) return end();
    ST.textContent = seq[i]; T.after(1100, () => { ST.textContent = ''; }); T.after(1800, step);
  };
  const end = () => {
    run = false; B.disabled = true; ST.textContent = '🏁';
    const tgt = seq.map((c, k) => k >= 2 && c === seq[k - 2]);
    const hits = [...resp].filter(k => tgt[k]).length, fa = [...resp].filter(k => !tgt[k]).length, total = tgt.filter(Boolean).length;
    el.querySelector('#t').innerHTML = `Aciertos: <b>${hits}/${total}</b> · falsas alarmas: <b>${fa}</b>. Para hacerlo hay que <b>actualizar</b> continuamente qué letras están "dos atrás": por eso el N-back es una tarea de memoria de trabajo. (En A – M – X – M se señala la segunda M.)`;
    el.querySelector('#go').disabled = false;
  };
  el.querySelector('#go').addEventListener('click', e => { seq = make(); i = -1; resp = new Set(); run = true; B.disabled = false; e.currentTarget.disabled = true; B.focus(); T.after(600, step); });
  B.addEventListener('click', () => { if (run && i >= 0) { resp.add(i); ST.animate?.([{ opacity: .4 }, { opacity: 1 }], 200); } });
  return () => T.clear();
}

// ============================================================ R2 · DIBUJO EN ESPEJO
export function espejo(el) {
  const W = 400, H = 300, cx = 200, cy = 150;
  const pts = []; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 50 : 115; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  const CK = []; for (let k = 0; k < 10; k++) { const [a, b] = pts[k], [c, d] = pts[(k + 1) % 10]; for (let u = 0; u < 1; u += .25) CK.push([a + (c - a) * u, b + (d - b) * u]); }
  let pen = null, done = new Set(), path = '', t0 = 0, out = 0, tries = [], drawing = false, nuevo = true;
  el.innerHTML = `<div class="viz-body">
    <div class="ctrls">${seg([['h', 'Espejo izquierda↔derecha'], ['v', 'Espejo arriba↔abajo']], 'h')}<button type="button" class="btn sm" id="rs">↺ Nuevo intento</button></div>
    <div style="max-width:460px;margin:12px auto 0"><svg id="pad" viewBox="0 0 ${W} ${H}" tabindex="0" class="chart" style="touch-action:none;background:var(--paper-2);border-radius:14px;cursor:crosshair" role="img" aria-label="Estrella para recorrer; el trazo sale reflejado. También con las flechas del teclado."><g id="g"></g></svg></div>
    <div class="results"><div class="readout"><div><div class="v" id="pc">0 %</div><div class="l">estrella recorrida</div></div><div><div class="v" id="fu">0</div><div class="l">salidas del camino</div></div></div><div class="insight" id="t"></div></div>
    ${nota('Pon el dedo o el ratón y arrastra; con teclado, enfoca el recuadro y usa las flechas (también invertidas).')}</div>`;
  let ax = 'h';
  const PAD = el.querySelector('#pad');
  const mir = ([x, y]) => ax === 'h' ? [W - x, y] : [x, H - y];
  const dist = ([x, y]) => { let m = 1e9; for (let k = 0; k < 10; k++) { const [a, b] = pts[k], [c, d] = pts[(k + 1) % 10]; const dx = c - a, dy = d - b, u = clamp(((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy), 0, 1); m = Math.min(m, Math.hypot(x - a - u * dx, y - b - u * dy)); } return m; };
  const draw = () => {
    el.querySelector('#g').innerHTML = `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="var(--line-2)" stroke-width="22" stroke-linejoin="round"/>
      <polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="var(--ink-2)" stroke-width="2"/>
      ${CK.map((c, k) => done.has(k) ? `<circle cx="${c[0]}" cy="${c[1]}" r="4" fill="var(--ok)"/>` : '').join('')}
      <path d="${path}" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>${pen ? `<circle cx="${pen[0]}" cy="${pen[1]}" r="6" fill="var(--accent)"/>` : ''}`;
    const pc = Math.round(done.size / CK.length * 100);
    el.querySelector('#pc').textContent = pc + ' %'; el.querySelector('#fu').textContent = out;
    el.querySelector('#t').innerHTML = tries.length ? `Intentos: ${tries.map((x, k) => `<b>${k + 1}.º</b> ${x.s.toFixed(0)} s · ${x.o} salidas`).join(' — ')}. Con la práctica, la habilidad mejora poco a poco: memoria <b>procedimental</b>. H.M. mejoraba así sesión a sesión sin recordar haber hecho la tarea.` : 'Recorre todo el contorno de la estrella. Al terminar, se guarda tu tiempo y puedes repetir.';
  };
  const move = p => {
    if (!t0) t0 = performance.now();
    const q = mir(p);
    const wasOut = pen && dist(pen) > 12;
    path += (nuevo ? 'M' : 'L') + q[0].toFixed(1) + ' ' + q[1].toFixed(1);
    pen = q; nuevo = false;
    if (dist(q) > 12 && !wasOut) out++;
    CK.forEach((c, k) => { if (Math.hypot(c[0] - q[0], c[1] - q[1]) < 16) done.add(k); });
    if (done.size >= CK.length * .95) { tries.push({ s: (performance.now() - t0) / 1000, o: out }); reset(false); }
    draw();
  };
  const reset = (full = true) => { nuevo = true; pen = null; done = new Set(); path = ''; t0 = 0; out = 0; if (full) tries = []; draw(); };
  const loc = e => { const r = PAD.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
  PAD.addEventListener('pointerdown', e => { drawing = true; nuevo = true; PAD.setPointerCapture?.(e.pointerId); move(loc(e)); });
  PAD.addEventListener('pointermove', e => { if (drawing) move(loc(e)); });
  ['pointerup', 'pointercancel'].forEach(ev => PAD.addEventListener(ev, () => { drawing = false; }));
  PAD.addEventListener('keydown', e => {
    const d = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key]; if (!d) return;
    e.preventDefault();
    const cur = pen ? mir(pen) : mir(pts[0]);
    move([clamp(cur[0] + d[0], 0, W), clamp(cur[1] + d[1], 0, H)]);
  });
  el.addEventListener('click', e => {
    const k = e.target.closest('[data-k]'); if (k) { ax = k.dataset.k; press(el, 'data-k', ax); reset(); }
    if (e.target.id === 'rs') reset(false);
  });
  draw();
}

// ============================================================ R2 · PRIMING DE FRAGMENTOS
const PRIM = [['MANZANA', 'M__Z_NA'], ['VENTANA', 'V__T_NA'], ['TORTUGA', 'T_R__GA'], ['GUITARRA', 'G__T_R_A'], ['ESCALERA', 'E_C_L__A'], ['MARIPOSA', 'M_R__O_A'], ['CUCHARA', 'C_C__RA'], ['PELOTA', 'P_L__A'], ['BOTELLA', 'B_T__LA'], ['ELEFANTE', 'E_E_A_TE'], ['SOMBRERO', 'S_M_R_RO'], ['TELÉFONO', 'T_L_F__O']];
export function priming(el) {
  let fase = 0, viejos = new Set(), test = [], k = 0, t0 = 0, res = [];
  const T = timers();
  el.innerHTML = `<div class="viz-body"><div id="c"></div><div class="results"><div class="insight" id="t"></div></div>
    ${nota('Con pocas palabras, tu diferencia puede salir pequeña o al revés: es una demostración, no una medida.')}</div>`;
  const C = el.querySelector('#c');
  const intro = () => {
    fase = 0; res = []; const sel = shuffle(PRIM); viejos = new Set(sel.slice(0, 6).map(x => x[0])); test = shuffle(sel); k = 0;
    C.innerHTML = `<p>Fase 1: verás 6 palabras. Para cada una, di si contiene la letra <b>A</b>.</p><button type="button" class="btn accent" id="go">▶ Empezar</button>`;
    C.querySelector('#go').addEventListener('click', () => lectura(0));
    el.querySelector('#t').innerHTML = 'Es una tarea <b>indirecta</b>: no se te pedirá recordar.';
  };
  const lectura = i => {
    const v = [...viejos];
    if (i >= v.length) { C.innerHTML = '<p>Ahora otra tarea distinta: completa palabras con huecos lo más rápido que puedas.</p><button type="button" class="btn accent" id="go">▶ Empezar</button>'; C.querySelector('#go').addEventListener('click', frag); return; }
    C.innerHTML = big(v[i]) + `<div class="ctrls" style="justify-content:center"><button type="button" class="btn" data-a="1">Sí tiene A</button><button type="button" class="btn" data-a="0">No tiene A</button></div>`;
    C.querySelector('[data-a]').focus();
    C.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => lectura(i + 1)));
  };
  const frag = () => {
    if (k >= test.length) return fin();
    const [w, f] = test[k];
    C.innerHTML = big(f.split('').join(' ')) + `<input class="vin" id="ans" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Palabra completa"> <button type="button" class="btn accent" id="ok">OK</button> <button type="button" class="btn sm" id="pass">No me sale</button>`;
    const A = C.querySelector('#ans'); A.focus(); t0 = performance.now();
    const go = ok => { res.push({ w, old: viejos.has(w), ok, rt: (performance.now() - t0) / 1000 }); k++; frag(); };
    A.addEventListener('input', () => { if (norm(A.value) === norm(w)) go(true); });
    A.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go(norm(A.value) === norm(w)); } });
    C.querySelector('#ok').addEventListener('click', () => go(norm(A.value) === norm(w)));
    C.querySelector('#pass').addEventListener('click', () => go(false));
  };
  const fin = () => {
    const st = o => { const r = res.filter(x => x.old === o), ok = r.filter(x => x.ok); return [ok.length, r.length, ok.length ? ok.reduce((s, x) => s + x.rt, 0) / ok.length : 0]; };
    const [a, an, at] = st(true), [b, bn, bt] = st(false);
    C.innerHTML = `<div class="readout"><div><div class="v">${a}/${an} · ${at.toFixed(1)} s</div><div class="l">palabras vistas antes</div></div><div><div class="v">${b}/${bn} · ${bt.toFixed(1)} s</div><div class="l">palabras nuevas</div></div></div><div class="ctrls" style="margin-top:10px"><button type="button" class="btn" id="again">Otra vez</button></div>`;
    C.querySelector('#again').addEventListener('click', intro);
    el.querySelector('#t').innerHTML = 'Si completas antes o mejor las palabras que ya viste, aunque nadie te pidió recordarlas, eso es <b>priming</b>: memoria implícita, medida con un método <b>indirecto</b>.';
  };
  intro();
  return () => T.clear();
}
