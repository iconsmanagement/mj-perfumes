{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const money = n => '$' + n.toLocaleString('es-CO'), P = PERFUMES, precio = (v, n = 1) => v ? money(v * n) : 'Precio por confirmar', t0 = p => Object.keys(p.precios)[0], TODOS = [...PERFUMES, ...CATALOGO], by = id => TODOS.find(p => p.id === id), foto = p => p.precios && P.includes(p) ? `img/frasco-${p.id}.webp` : `img/p/${p.foto}.webp`;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (a, v, b) => Math.max(a, Math.min(b, v));
gsap.registerPlugin(ScrollTrigger);

/* ---------- Plantillas ---------- */
const sizes = (p, pre) => `<fieldset class="sizes" style="--c:${p.color}"><legend>Tamaño</legend>${Object.entries(p.precios).map(([t, v], i) =>
  `<label><input type="radio" id="${pre}-${p.id}-${i}" name="${pre}-${p.id}" value="${t}" ${i ? '' : 'checked'}><span>${t}</span><b>${precio(v)}</b></label>`).join('')}</fieldset>`;

$('#hall').innerHTML = P.map(p => {
  const top = .24, alto = .74; // caja .puerta, en fracción de la sala
  return `<span class="snap" style="left:${p.hall.x * 100}%"></span>
  <button class="puerta" data-open="${p.id}" style="left:${p.hall.x * 100}%" aria-label="Entrar en ${p.nombre}, de ${p.marca}">
    <span class="fr" data-top="${p.hall.y}" data-h="${p.hall.h}" data-r="${p.ratio}"><img src="img/frasco-${p.id}.webp" alt=""></span>
    <span class="rot"><strong>${p.nombre}</strong> ${p.precios[t0(p)] ? money(p.precios[t0(p)]) : p.marca}</span></button>`;
}).join('');
$('#dots').innerHTML = P.map((p, i) => `<button data-dot="${i}" aria-label="Ver ${p.nombre}"><i></i></button>`).join('');
$('#cards').innerHTML = P.map(p => `<article class="card">
  <div class="top"><div class="tx"><h3>${p.nombre}</h3><p>${p.marca}, ${p.familia.toLowerCase()}</p></div><button class="redondo" data-open="${p.id}" aria-label="Entrar en el mundo de ${p.nombre}"><i class="go"></i></button></div>
  <button class="pic" data-open="${p.id}" aria-label="Ver ${p.nombre} de cerca"><img src="img/frasco-${p.id}.webp" alt="Frasco de ${p.nombre}" loading="lazy"></button>
  <p>${p.notas.map((n, i) => i ? n[1][0].toLowerCase() + n[1].slice(1) : n[1]).join(', ')}.</p>
  ${sizes(p, 'c')}
  <button class="btn dk" data-add="${p.id}" data-pre="c">Agregar al carrito<i class="go"></i></button>
</article>`).join('');
$('#strip').innerHTML = P.flatMap(p => p.notas.map(n => `<span>${n[1]}</span>`)).slice(0, 9).join('');
$('#stE').textContent = money(TIENDA.envio); $('#stG').textContent = `Más de ${money(TIENDA.envioGratisDesde)}`;
$('#fWa').textContent = 'WhatsApp ' + TIENDA.whatsappTexto; $('#fWa').href = 'https://wa.me/' + TIENDA.whatsapp;

/* ---------- Portada ---------- */
const hero = $('.hero'), hb = $('#hb'); let hi = -1;
const heroBox = p => { const m = innerWidth <= 860, w = hero.clientWidth, h = m ? parseFloat(getComputedStyle(hero).paddingTop) + 30 : hero.clientHeight;
  const c = p.cine, W = c && m ? c.movil * h / c.alto * 16 / 9 : Math.max(w, h * 16 / 9) * (c ? c.zoom : 1), H = W * 9 / 16;
  return { m, h, W, H, x: clamp(w - W, (m ? .5 : c ? .715 : .62) * w - p.port.x * W, 0), y: m ? (c ? .875 : .86) * h - p.port.y * H : (h - H) * (c ? .5 : 1) }; };
const altoF = (p, m, h, H) => p.cine ? H * p.cine.alto : m ? h * Math.min(.47 * p.port.k, .405) : Math.min(h * .6, 560) * p.port.k;
const placeHero = () => { const p = P[hi], { m, h, W, H, x, y } = heroBox(p);
  $$('#hbg > :is(img, .cinta)').forEach(im => im.style.cssText += `;width:${W}px;height:${H}px;left:${x}px;top:${y}px`);
  const bh = altoF(p, m, h, H), bw = bh * p.ratio;
  hb.style.cssText += `;width:${bw}px;height:${bh}px;left:${x + p.port.x * W - bw / 2}px;top:${y + p.port.y * H - bh}px`; };
const conGL = () => !calm && VIAJE?.vivo, caja4 = b => [b.x, b.y, b.W, b.H];
const E3 = calm ? null : ESCENA, conE = () => E3?.vivo && E3.cv.isConnected, minus = t => t[0].toLowerCase() + t.slice(1);
const cajas = () => { const { m, h } = heroBox(P[0]); return [hero.clientWidth, Math.round(h), m, P.map(p => { const b = heroBox(p), bh = altoF(p, m, h, b.H); return { caja: caja4(b), bx: b.x + p.port.x * b.W, by: b.y + p.port.y * b.H, bh, bw: bh * p.ratio }; })]; };
$('#hbar').innerHTML = P.map((p, i) => `<button data-i="${i}" aria-label="Ver ${p.nombre}"><i></i></button>`).join('');
/* Título, notas y precio del perfume que está en la portada */
const L1 = '.htit .ln > span', C1 = '#hSub, #hcard > *';
const pone = p => { hero.classList.toggle('cine', !!p.cine); $$(L1).forEach((l, i) => l.innerHTML = p.titulo[i]); const n = p.notas.map(x => x[1]); $('#hSub').textContent = `${n[0]}, ${minus(n[1])}${/ y /.test(n[2]) ? ', ' : ' y '}${minus(n[2])}`;
  $('#hcard').innerHTML = `<p>${p.marca}, ${p.familia.toLowerCase()}</p><h3>${p.nombre}</h3><b>${precio(p.precios[t0(p)])}</b><button class="btn or" data-add="${p.id}" data-t="${t0(p)}" data-hero="1">Agregar<i class="go"></i></button>`; };
const entraTexto = p => { pone(p);
  gsap.fromTo(L1, { yPercent: 112, rotation: 5 }, { yPercent: 0, rotation: 0, duration: 1.25, stagger: .13, ease: 'expo.out', clearProps: 'transform' });
  gsap.fromTo(L1, { backgroundPositionX: '120%' }, { backgroundPositionX: '-60%', duration: 2.4, delay: .5, stagger: .15, ease: 'power1.inOut' });
  gsap.fromTo('#hSub', { opacity: 0, letterSpacing: '.18em' }, { opacity: 1, letterSpacing: '0em', duration: 1.3, delay: .35, ease: 'power3.out', clearProps: 'all' });
  gsap.fromTo('#hcard > *', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: .9, delay: .45, stagger: .08, ease: 'power3.out', clearProps: 'all' }); };
let turno = null;
const texto = (p, anima) => { turno?.kill(); gsap.killTweensOf(L1); gsap.killTweensOf(C1); gsap.set([L1, C1], { clearProps: 'all' });
  if (!anima) return pone(p);
  if (anima === 'inicio') return entraTexto(p);
  gsap.to(L1, { yPercent: -112, duration: .6, stagger: .07, ease: 'power3.in' }); gsap.to(C1, { opacity: 0, y: -12, duration: .45, ease: 'power2.in' }); turno = gsap.delayedCall(.82, entraTexto, [p]); };
const cinta = p => { const v = document.createElement('video'); v.className = 'cinta'; v.muted = v.loop = v.playsInline = v.autoplay = true; v.setAttribute('muted', ''); v.poster = `img/portada-${p.id}.webp`; v.src = `video/${p.id}.h264.mp4`; $('#hbg').prepend(v); placeHero(); v.play().catch(() => {}); };
const setHero = (i, dir) => { if (i === hi) return; const first = hi < 0, p = P[i]; hi = i;
  hb.dataset.open = p.id; hb.setAttribute('aria-label', `Entrar en el mundo de ${p.nombre}`); $$('#hbar button').forEach((b, k) => { b.firstChild.style.transform = ''; b.toggleAttribute('data-on', k === i); });
  const im = new Image(), b = hb.querySelector('img'), old = $$('#hbg > :is(img, .cinta)'); im.alt = ''; hb.toggleAttribute('data-cine', !!p.cine); im.src = `img/portada-${p.id}.webp`; $('#hbg').prepend(im); b.src = `img/frasco-${p.id}.webp`; placeHero();
  if (first || calm) { old.forEach(o => o.remove()); texto(p, first && !calm && 'inicio'); return; }
  texto(p, true);
  if (conE()) { old.forEach(o => o.remove()); E3.preparar(p, i).then(() => { if (hi === i) E3.ir(i, dir); }); return; }
  // sin tarjeta gráfica: fundido entre fotos, y el video como un video normal
  if (p.cine) cinta(p);
  old.forEach(o => { $('#hbg').append(o); gsap.to(o, { opacity: 0, duration: .9, onComplete: () => o.remove() }); });
  gsap.fromTo(b, { opacity: 0, x: 60 * dir }, { opacity: 1, x: 0, duration: 1, ease: 'power3.out', clearProps: 'all' }); };
const heroVe = { v: true }; new IntersectionObserver(e => heroVe.v = e[0].isIntersecting, { threshold: .05 }).observe(hero);
/* Avance automático: se detiene con el botón, al pasar por encima, con el teclado o al salir de la portada */
let pausa = calm, encima = false, avance = 0; const DUR = 9, dura = () => P[hi].cine ? 11 : DUR, sigue = d => { avance = 0; setHero((hi + d + 3) % 3, d); };
const pinPausa = () => { $('#hPausa').setAttribute('aria-label', pausa ? 'Reanudar el carrusel' : 'Pausar el carrusel'); $('#hPausa').classList.toggle('on', pausa); };
const quieta = () => pausa || encima || !heroVe.v || cur || $('#ficha').open || $('#cart').classList.contains('on');
gsap.ticker.add((t, dt) => { if (!heroVe.v) return; if (!quieta()) avance += Math.min(dt, 60) / 1000 / dura(); if (avance >= 1) sigue(1);
  const b = $('#hbar').children[hi]?.firstChild; if (b) b.style.transform = `scaleX(${pausa ? 1 : avance})`; });
$('#hPausa').onclick = () => { pausa = !pausa; pinPausa(); }; pinPausa();
$('#hNext').onclick = () => sigue(1); $('#hPrev').onclick = () => sigue(-1);
$('#hbar').onclick = e => { const b = e.target.closest('[data-i]'), i = b && +b.dataset.i; if (b && i !== hi) { avance = 0; setHero(i, i > hi ? 1 : -1); } };
for (const s of ['#hcard', '.hcta', '.hnav', '#hb']) { const n = $(s);
  n.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') encima = true; }); n.addEventListener('pointerleave', () => encima = false);
  n.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) encima = true; }); n.addEventListener('focusout', () => encima = false); }
const INI = 0; setHero(INI, 1); // el perfume con el que abre la tienda
if (E3) { hero.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = hero.getBoundingClientRect(); E3.puntero((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1); });
  E3.perdido = () => hero.classList.remove('gl3');
  // primero la escena que se ve; las otras dos se preparan después, sin estorbar
  const arranca = () => { if (!E3.vivo || conE() || !E3.lista(hi)) return; E3.medir(...cajas()); E3.iniciar($('#hbg'), hi, () => heroVe.v && !cur, () => hb.firstElementChild.style.visibility !== 'hidden'); hero.classList.add('gl3'); };
  (async () => { await E3.preparar(P[INI], INI); arranca();
    for (const i of [1, 2]) { await new Promise(r => (window.requestIdleCallback || setTimeout)(r, { timeout: 900 })); await E3.preparar(P[i], i); arranca(); } })().catch(() => {}); }
let tx0 = null; hero.addEventListener('touchstart', e => tx0 = e.touches[0].clientX, { passive: true });
hero.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx0; if (Math.abs(d) > 60) d < 0 ? $('#hNext').click() : $('#hPrev').click(); });

/* ---------- Sala ---------- */
const sc = $('#scroller'), hall = $('#hall');
const placeHall = () => {
  const H = hall.offsetHeight, W = hall.offsetWidth;
  $$('.puerta .fr').forEach(f => { const d = f.dataset, h = d.h * H, box = f.parentElement;
    f.style.height = h + 'px'; f.style.width = h * d.r + 'px'; f.style.top = d.top * H - h - box.offsetTop + 'px'; });
};
const toArch = (i, smooth) => sc.scrollTo({ left: P[i].hall.x * hall.offsetWidth - sc.clientWidth / 2, behavior: smooth && !calm ? 'smooth' : 'instant' });
let arch = 1;
const markDot = () => { const c = (sc.scrollLeft + sc.clientWidth / 2) / hall.offsetWidth;
  arch = P.map((p, i) => [Math.abs(p.hall.x - c), i]).sort((a, b) => a[0] - b[0])[0][1];
  $$('#dots button').forEach((b, i) => b.classList.toggle('on', i === arch)); };
sc.addEventListener('scroll', markDot, { passive: true });
sc.addEventListener('keydown', e => { if (e.target !== sc) return; const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); toArch(clamp(0, arch + d, 2), true); } });
$('#dots').addEventListener('click', e => { const b = e.target.closest('button'); if (b) toArch(+b.dataset.dot, true); });
placeHall(); toArch(1); markDot();

if (!calm) {
  gsap.set('#hb img', { transition: 'none' }); gsap.from('#hb img', { y: 70, scale: .9, duration: 1.6, ease: 'expo.out', clearProps: 'all' });
  gsap.from('.htit h1', { x: -60, duration: 1.2, ease: 'power3.out' });
  gsap.from('#hcard', { x: 60, duration: 1.2, ease: 'power3.out', clearProps: 'transform' });
  gsap.fromTo('#hall', { scale: 1.14 }, { scale: 1, transformOrigin: '50% 80%', ease: 'none', scrollTrigger: { trigger: '.arcos', start: 'top bottom', end: 'top 20%', scrub: .5 } });
  $$('.sec h2').forEach(h => gsap.fromTo(h, { x: h.closest('.r') ? 90 : -60 }, { x: 0, ease: 'none', scrollTrigger: { trigger: h, start: 'top bottom', end: 'top 60%', scrub: .5 } }));
  if (matchMedia('(hover:hover)').matches) { // profundidad con el cursor
    const q = $$('.puerta .fr').map(f => gsap.quickTo(f, 'x', { duration: .8, ease: 'power2.out' }));
    $('.arcos').addEventListener('pointermove', e => { const x = e.clientX / innerWidth - .5; q.forEach(f => f(x * -14)); });
  }
  $$('.card').forEach((c, i) => {
    gsap.fromTo(c.querySelector('.pic'), { y: 50 + i * 22 }, { y: 0, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'top 25%', scrub: .6 } });
  });
}
const solid = () => $('header').classList.toggle('solid', scrollY > 40);
addEventListener('scroll', solid, { passive: true }); solid();

/* ---------- Mundo: cruzar el arco ---------- */
const M = $('#mundo'), clip = $('#clip'), clipB = $('#clipB'), bot = $('#mBot'), panel = $('#panel');
// silueta del arco de herradura medida sobre la foto (unidades: ancho de sala / 889, centro en y = 270)
const half = [[0, -148], [20, -138], [45, -118], [64, -92], [73, -62], [71, -44], [66, -31], [72, -28], [72, 137]];
let cur = null, src = null, busy = false, state = { p: 0 }, qty = 1;

const spot = p => { // encuadre del paisaje y apoyo del frasco según la pantalla
  const vw = innerWidth, vh = innerHeight, m = vw <= 860, bh = m ? vh * .5 : vh;
  const W = Math.max(vw, bh * 16 / 9), H = W * 9 / 16;
  const x = clamp(vw - W, (m ? .5 : .28) * vw - p.slab.x * W, 0), y = m ? 0 : (vh - H) * .7;
  const h = Math.min(p.slab.h * H, m ? bh * .55 : vh * .64), w = h * p.ratio;
  return { x, y, W, H, h, w, bx: x + p.slab.x * W - w / 2, by: y + p.slab.y * H - h };
};
const paint = (el, p) => { const s = spot(p), im = el.querySelector('img');
  if (!im.src.endsWith(`mundo-${p.id}.webp`)) im.src = `img/mundo-${p.id}.webp`;
  im.style.cssText = `width:${s.W}px;height:${s.H}px;left:${s.x}px;top:${s.y}px`; return s; };
const layout = p => { const s = paint(clip, p);
  M.style.setProperty('--c', p.color); bot.src = `img/frasco-${p.id}.webp`; bot.alt = `Frasco de ${p.nombre}`;
  bot.style.height = s.h + 'px'; bot.style.width = s.w + 'px'; gsap.set(bot, { x: s.bx, y: s.by, scale: 1, opacity: 1 });
  return s; };

const fill = p => { const i = P.indexOf(p), a = P[(i + 2) % 3], b = P[(i + 1) % 3]; qty = 1;
  panel.innerHTML = `<div><p>${p.marca}, eau de parfum</p><h2 id="mName">${p.nombre}</h2></div>
  <p>${TEXTOS[p.id].t}</p>${TEXTOS[p.id].d ? `<p><b>${{ c: 'Muy parecido a', l: 'En la línea de' }[TEXTOS[p.id].d[3]]}</b> ${TEXTOS[p.id].d[0]}, de ${TEXTOS[p.id].d[1]}</p>` : `<p><b>Ideal para:</b> ${p.ideal.toLowerCase()}</p>`}
  <dl class="notas">${p.notas.map((n, j) => `<div><img src="img/nota-${p.id}-${j}.webp" alt=""><dt>${n[0]}</dt><dd>${n[1]}</dd></div>`).join('')}</dl>
  ${sizes(p, 'm')}
  <div class="buy"><div class="qty"><button data-q="-1" aria-label="Quitar uno">−</button><output id="mQ">1</output><button data-q="1" aria-label="Agregar otro">+</button></div>
  <button class="btn" id="mAdd" data-add="${p.id}" data-pre="m"></button></div>
  <div class="pn"><button data-go="${a.id}">← ${a.nombre}</button><button data-go="${b.id}">${b.nombre} →</button></div>`;
  panel.scrollTop = 0; price(); };
const price = () => { const p = cur && by(cur), r = panel.querySelector('input:checked'); if (p && r) $('#mAdd').innerHTML = `${p.precios[r.value] ? 'Agregar ' + money(p.precios[r.value] * qty) : 'Agregar al carrito'}<i class="go"></i>`; $('#mQ') && ($('#mQ').value = qty); };
panel.addEventListener('change', price);

// Un solo valor p (0 = sala, 1 = mundo) mueve cámara, arco y frasco: así abrir y cerrar son el mismo viaje.
const PTS = new Float32Array(half.flat()), hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255);
// La sala sin el frasco que viaja, una por arco. Se prepara con la página quieta: al tocar no hay nada que calcular.
const prepararSalas = async () => { const sala = new Image(); sala.src = 'img/sala.webp'; await sala.decode();
  const fr = await Promise.all(P.map(async p => { const i = new Image(); i.src = `img/frasco-${p.id}.webp`; await i.decode(); return i; }));
  for (const p of P) { const c = document.createElement('canvas'), w = c.width = 1280, h = c.height = 720, x = c.getContext('2d'); x.drawImage(sala, 0, 0, w, h);
    const g = x.createLinearGradient(0, 0, 0, h * .4); g.addColorStop(0, '#0c060466'); g.addColorStop(1, '#0c060400'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    P.forEach((q, i) => { if (q === p) return; const b = q.hall.h * h, a = b * q.ratio; x.drawImage(fr[i], q.hall.x * w - a / 2, q.hall.y * h - b, a, b); });
    VIAJE.guardar('sala-' + p.id, c); await quieto(); } };
const quieto = () => new Promise(r => (window.requestIdleCallback || setTimeout)(r, { timeout: 600 }));
const fly = (p, from, to, done) => {
  const s = layout(p), inHall = !!src?.closest('.hall'), inHero = !!src?.closest('.hero'), im = src?.querySelector('img');
  const r = im?.getBoundingClientRect(), seen = r && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
  const hr = hall.getBoundingClientRect(), u = inHall ? hr.width / 889 : (r?.height || 300) / 250;
  const cx = inHall ? hr.left + p.arco * hr.width : seen ? r.left + r.width / 2 : innerWidth / 2;
  const cy = inHall ? hr.top + 270 * u : seen ? r.top + r.height / 2 : innerHeight / 2;
  // el arco tiene que cubrir la esquina más lejana, también si se toca uno descentrado
  const S = 1.15 * Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy)) / (66 * u), rh = r ? Math.min(r.height, r.width / p.ratio) : s.h;
  const b0 = seen ? { x: r.left + r.width / 2, y: r.bottom, k: rh / s.h } : { x: s.bx + s.w / 2, y: s.by + s.h + 60, k: .9 };
  const parts = [...panel.children, $('.mTop')], wimg = clip.querySelector('img'), velo = clip.querySelector('i'), L = Math.log(S);
  const B = conGL() && VIAJE.lista(`img/mundo-${p.id}.webp`), A = B && (inHall ? VIAJE.lista('sala-' + p.id) : inHero ? VIAJE.lista(`img/portada-${p.id}.webp`) : null);
  const hb4 = inHero && hero.getBoundingClientRect(), ra = !A ? [0, 0, 1, 1] : inHall ? [hr.left, hr.top, hr.width, hr.height] : (([x, y, w, h]) => [x + hb4.left, y + hb4.top, w, h])(caja4(heroBox(p)));
  const fijo = B && { modo: 0, u, c: [cx, cy], ra, rb: [s.x, s.y, s.W, s.H], cb: [s.x + p.slab.x * s.W, s.y + p.slab.y * s.H], tint: hex(p.color), P: PTS }, z0 = Math.max(1.6, 1.15 * innerHeight / s.H);
  let ta = from, fa = -1;
  if (B) { clip.classList.add('gl'); VIAJE.montar(clip, velo); }
  const draw = () => { const t = state.p, e = t * t * (3 - 2 * t), arcoY = Math.sin(Math.PI * e);
    if (B) { VIAJE.velo(clamp(0, t * 14, 1)); VIAJE.pinta(A, B, { ...fijo, t, k: Math.exp(L * t), v: clamp(0, Math.abs(t - ta) * 38, 1), zb: lerp(z0, 1, e) }); ta = t; }
    else clip.style.opacity = clamp(0, t * 1.6, 1); // sin tarjeta gráfica: fundido, que siempre es fluido
    const z = lerp(b0.k, 1, e) * (1 + .16 * arcoY);
    bot.style.transform = `translate3d(${lerp(b0.x, s.bx + s.w / 2, e) - s.w * z / 2}px,${lerp(b0.y, s.by + s.h, e) - arcoY * innerHeight * .05 - s.h * z}px,0) scale(${z})`;
    const f = clamp(0, (t - .62) / .38, 1); if (f === fa) return; fa = f;
    velo.style.opacity = f; panel.style.visibility = f ? '' : 'hidden';
    parts.forEach((c, i) => { const o = clamp(0, f * 1.8 - i * .1, 1); c.style.opacity = o; c.style.transform = o < 1 ? `translate3d(0,${(1 - f) ** 2 * (50 + i * 22)}px,0)` : ''; }); };
  M.hidden = false; clipB.style.display = 'none'; if (im) im.style.visibility = 'hidden';
  busy = true; state.p = from; $('#fx').style.opacity = 0; draw();
  gsap.to(state, { p: to, duration: calm ? 0 : to ? 1.8 : 1.3, ease: 'sine.inOut', onUpdate: draw, onComplete: () => { draw(); velo.style.opacity = clip.style.opacity = panel.style.visibility = '';
    if (to) { parts.forEach(c => c.style.opacity = c.style.transform = ''); gsap.set(bot, { x: s.bx, y: s.by, scale: 1 }); }
    if (B) { clip.classList.remove('gl'); wimg.style.transform = ''; VIAJE.quitar(to ? .3 : 0); }
    if (im) im.style.visibility = ''; busy = false; done?.(); } });
};
const open = (id, el) => { if (busy || cur) return; const p = by(id);
  // el viaje sale de donde esté el arco: no hace falta esperar a centrarlo
  cur = id; src = el || $(`.puerta[data-open=${id}]`);
  if (!el) { $('.arcos').scrollIntoView({ behavior: 'instant', block: 'center' }); toArch(P.indexOf(p)); }
  document.documentElement.classList.add('lock'); fill(p); $('header').inert = $('#main').inert = $('footer').inert = true;
  const im = clip.querySelector('img'); im.src = `img/mundo-${id}.webp`;
  Promise.all([im.decode().catch(() => {}), conGL() && VIAJE.cargar(im.getAttribute('src'))]).then(() => { fly(p, 0, 1, () => { $('#mBack').focus({ preventScroll: true }); if (src.closest('.hall')) toArch(P.indexOf(p)); startFx(p.fx); $('#fx').style.opacity = 1; }); });
  if (location.hash !== '#' + id) history.pushState(null, '', '#' + id); };
const close = () => { if (busy || !cur) return; const p = by(cur); stopFx();
  if (src.dataset.open !== cur) { const h = src.closest('.hall'); src = $(`${h ? '.puerta' : '.pic'}[data-open=${cur}]`); }
  if (src.closest('.hall')) toArch(P.indexOf(p));
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  fly(p, 1, 0, () => { M.hidden = true; cur = null; stopFx(); document.documentElement.classList.remove('lock');
    $('header').inert = $('#main').inert = $('footer').inert = false; src.focus({ preventScroll: true }); if (src.closest('.hall')) toArch(P.indexOf(p)); }); };
const go = id => { if (busy || id === cur) return; busy = true; const old = by(cur), p = by(id), dir = P.indexOf(p) === (P.indexOf(old) + 1) % 3 ? 1 : -1;
  const im = new Image(), ua = `img/mundo-${old.id}.webp`, ub = `img/mundo-${id}.webp`; im.src = ub;
  Promise.all([im.decode().catch(() => {}), ...(conGL() ? [VIAJE.cargar(ua), VIAJE.cargar(ub)] : [])]).then(() => {
    const A = conGL() && VIAJE.lista(ua), B = A && VIAJE.lista(ub), s0 = spot(old), d = calm ? 0 : 1.5, o = { t: 0 };
    const ghost = bot.cloneNode(); ghost.removeAttribute('id'); bot.before(ghost); gsap.set(ghost, { x: gsap.getProperty(bot, 'x'), y: gsap.getProperty(bot, 'y') });
    if (!B) { clipB.style.display = ''; clipB.style.setProperty('--c', old.color); paint(clipB, old); }
    cur = id; const s = spot(p), wimg = clip.querySelector('img'); let step;
    if (B) { VIAJE.montar(clip, clip.querySelector('i')); const c4 = z => [z.x, z.y, z.W, z.H], cb = [s.x + p.slab.x * s.W, s.y + p.slab.y * s.H];
      step = () => VIAJE.pinta(A, B, { modo: 1, t: o.t, dir, ra: c4(s0), rb: c4(s), cb, zb: 1.3 - .3 * o.t }); }
    else step = () => { clip.style.opacity = o.t; };
    M.classList.add('cambia'); setTimeout(() => M.classList.remove('cambia'), 1300);
    step(); fill(p); layout(p); history.replaceState(null, '', '#' + id); startFx(p.fx);
    const lado = dir * innerWidth * (innerWidth > 860 ? .3 : .7);
    gsap.to(ghost, { x: `-=${lado}`, y: `-=${innerHeight * .04}`, rotation: -10 * dir, opacity: 0, duration: d * .45, ease: 'power2.in', onComplete: () => ghost.remove() });
    gsap.from(bot, { x: `+=${lado}`, rotation: 10 * dir, opacity: 0, duration: d * .85, delay: d * .2, ease: 'expo.out' });
    if (d) gsap.from(panel.children, { y: 46, opacity: 0, stagger: .07, duration: .9, delay: .45, ease: 'power3.out', clearProps: 'all' });
    gsap.to(o, { t: 1, duration: d, ease: 'power2.inOut', onUpdate: step, onComplete: () => { step(); if (B) VIAJE.quitar(); clip.style.opacity = ''; clipB.style.display = 'none'; busy = false; } });
  }); };
$('#mBack').onclick = close;
addEventListener('hashchange', route); addEventListener('popstate', route);
function route() { const p = P.find(p => p.id === location.hash.slice(1)); if (p) cur ? go(p.id) : open(p.id); else if (cur) close(); }
addEventListener('resize', () => { placeHall(); placeHero(); if (conE()) E3.medir(...cajas()); if (cur && !busy) layout(by(cur)); });

/* Partículas: pétalos, arena o luciérnagas */
const cv = $('#fx'), g = cv.getContext('2d'); let raf = 0;
const stopFx = () => { cancelAnimationFrame(raf); g.clearRect(0, 0, cv.width, cv.height); };
function startFx(kind) { stopFx(); if (calm) return; const W = cv.width = innerWidth, H = cv.height = innerHeight, R = Math.random;
  const a = Array.from({ length: kind === 'arena' ? 90 : 34 }, () => ({ x: R() * W, y: R() * H, s: R(), v: .4 + R(), r: R() * 6 }));
  let last = performance.now();
  const tick = now => { const d = Math.min(40, now - last) / 16; last = now; g.clearRect(0, 0, W, H);
    for (const q of a) { q.r += .02 * d;
      g.globalAlpha = W > 860 ? clamp(0, (W * .56 - q.x) / (W * .1), 1) : clamp(0, (H * .44 - q.y) / (H * .08), 1); // no cruzan el texto
      if (kind === 'petalo') { q.y += q.v * .9 * d; q.x += Math.sin(q.r) * .9 * d + .3 * d; g.fillStyle = q.s > .5 ? '#f48fb0cc' : '#d4517dcc'; g.beginPath(); g.ellipse(q.x, q.y, 4 + q.s * 6, (3 + q.s * 3) * Math.abs(Math.cos(q.r)) + 1, q.r, 0, 7); g.fill(); }
      else if (kind === 'arena') { q.x += (3 + q.v * 4) * d; q.y += Math.sin(q.r) * .5 * d; g.fillStyle = `rgba(255,205,140,${.2 + q.s * .5})`; g.fillRect(q.x, q.y, 5 + q.s * 12, 1.4); }
      else { q.x += Math.cos(q.r * .7) * .5 * d; q.y -= q.v * .22 * d; const o = .25 + .6 * Math.abs(Math.sin(q.r)); g.fillStyle = `rgba(190,240,255,${o * .22})`; g.beginPath(); g.arc(q.x, q.y, 7, 0, 7); g.fill(); g.fillStyle = `rgba(235,252,255,${o})`; g.beginPath(); g.arc(q.x, q.y, 1.6, 0, 7); g.fill(); }
      if (q.x > W + 20) q.x = -20; if (q.y > H + 20) q.y = -20; if (q.y < -20) q.y = H + 20; }
    raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); }

/* ---------- Carrito ---------- */
const store = { get(k, s = localStorage) { try { return JSON.parse(s.getItem(k)); } catch { return null; } }, set(k, v, s = localStorage) { try { s.setItem(k, JSON.stringify(v)); } catch {} } };
let bag = (store.get('bab-bolsa') || []).filter(x => x.t in (by(x.id)?.precios || {}) && x.n > 0);
const F = ['fNombre', 'fCiudad', 'fDir'], saved = store.get('bab-datos', sessionStorage) || {};
F.forEach(i => $('#' + i).value = saved[i] || '');
const total = () => bag.reduce((s, x) => s + by(x.id).precios[x.t] * x.n, 0);
const pend = () => bag.some(x => !by(x.id).precios[x.t]); // algún producto sin precio cargado
const ship = () => total() > TIENDA.envioGratisDesde ? 0 : TIENDA.envio;
/* Mensaje de WhatsApp: lista numerada con el valor de cada perfume, luego el envío y el total. Entre asteriscos sale en negrita. */
const renglon = (x, i) => { const p = by(x.id), v = p.precios[x.t]; return `${i + 1}. *${p.nombre}* de ${p.marca}, ${x.t[0].toLowerCase() + x.t.slice(1)}: ${!v ? `${x.n > 1 ? x.n + ' unidades, ' : ''}precio por confirmar` : x.n > 1 ? `${x.n} × ${money(v)} = ${money(v * x.n)}` : money(v)}`; };
const order = () => { const v = F.map(i => $('#' + i).value.trim()), gratis = `Envío gratis por superar ${money(TIENDA.envioGratisDesde)}`;
  const cuenta = pend() ? [...(total() ? [`Subtotal sin los precios por confirmar: ${money(total())}`] : []), ship() ? `Envío: ${money(TIENDA.envio)}, gratis si la compra supera ${money(TIENDA.envioGratisDesde)}` : gratis, '*TOTAL: por confirmar*']
    : [`Subtotal: ${money(total())}`, ship() ? `Más envío: ${money(ship())}` : gratis, `*TOTAL: ${money(total() + ship())} COP*`];
  const datos = ['Nombre', 'Ciudad', 'Dirección'].map((l, i) => v[i] && `${l}: ${v[i]}`).filter(Boolean);
  return [`Hola ${TIENDA.nombre}, quiero hacer este pedido:`, '', ...bag.map(renglon), '', ...cuenta, '', `Pago: ${TIENDA.pago}`, ...(datos.length ? ['', '*Datos de entrega*', ...datos] : [])].join('\n'); };
const link = () => $('#wa').href = `https://wa.me/${TIENDA.whatsapp}?text=${encodeURIComponent(order())}`;
const draw = () => { const n = bag.reduce((s, x) => s + x.n, 0); $('#bagN').textContent = $('#mBagN').textContent = n; $('#bagBtn').setAttribute('aria-label', `Carrito, ${n} ${n === 1 ? 'producto' : 'productos'}`);
  $('#cF').hidden = $('#cP').hidden = !n;
  $('#cL').innerHTML = n ? bag.map((x, i) => { const p = by(x.id); return `<div class="it"><div class="th">${p.foto ? `<img src="${foto(p)}" alt="">` : p.nombre[0]}</div><div><h3>${p.nombre}</h3>${x.t}<div class="qty"><button data-i="${i}" data-d="-1" aria-label="Quitar uno de ${p.nombre}">−</button><output>${x.n}</output><button data-i="${i}" data-d="1" aria-label="Agregar otro ${p.nombre}">+</button></div></div><b>${precio(p.precios[x.t], x.n)}</b></div>`; }).join('')
    : `<div class="vac"><p>Todavía no has elegido ningún perfume.</p><button class="btn or" id="cSee">Ver el catálogo<i class="go"></i></button></div>`;
  const sub = total(), falta = TIENDA.envioGratisDesde - sub;
  $('#cSub').textContent = money(sub); $('#cEnv').textContent = ship() ? money(ship()) : 'Gratis'; $('#cTot').textContent = money(sub + ship());
  $('#cMeta').textContent = falta < 0 ? 'Tu envío sale gratis' : falta ? `Supera ${money(TIENDA.envioGratisDesde)} y el envío es gratis: te faltan ${money(falta)}` : 'Agrega algo más y el envío es gratis';
  $('#cBar').style.width = clamp(0, sub / TIENDA.envioGratisDesde * 100, 100) + '%';
  if (pend()) { $('#cSub').textContent = $('#cTot').textContent = 'Por confirmar'; $('#cMeta').textContent = falta < 0 ? 'Tu envío sale gratis. Te confirmamos el total por WhatsApp' : `Te confirmamos el precio por WhatsApp. Si supera ${money(TIENDA.envioGratisDesde)}, el envío es gratis`; } link(); store.set('bab-bolsa', bag); };
const cart = on => { $('#toast').classList.remove('on'); $('#cart').classList.toggle('on', on); $('#cart').inert = !on; $('#velo').hidden = !on; M.inert = on;
  if (!cur) { $('header').inert = $('#main').inert = $('footer').inert = on; document.documentElement.classList.toggle('lock', on); }
  on ? $('#cX').focus() : (cur ? $('#mBack') : $('#bagBtn')).focus({ preventScroll: true }); };
let tt; const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); };
const add = (id, t, n, from) => { const x = bag.find(x => x.id === id && x.t === t); x ? x.n += n : bag.push({ id, t, n }); draw();
  const r = from?.getBoundingClientRect(), b = (cur ? $('#mBag') : $('#bagBtn')).getBoundingClientRect(), end = () => { if (cur) return cart(true); toast(`${by(id).nombre} ${t} está en tu carrito`); if (!calm) gsap.fromTo('#bagBtn', { scale: 1.18 }, { scale: 1, duration: .6, ease: 'elastic.out(1,.4)', clearProps: 'transform' }); };
  if (calm || !r) return end(); const ra = by(id).ratio || from.naturalWidth / from.naturalHeight || 1;
  const c = document.createElement('img'), h = Math.min(r.height, r.width / ra); c.src = from.src; c.alt = ''; c.className = 'vuelo'; c.style.height = h + 'px'; document.body.append(c);
  const x0 = r.left + r.width / 2 - h * ra / 2;
  gsap.set(c, { x: x0, y: r.bottom - h, transformOrigin: '0 0' });
  gsap.to(c, { x: b.left + 20, duration: .85, ease: 'power1.in' }); gsap.to(c, { y: b.top + 6, scale: 34 / h, rotation: 14, duration: .85, ease: 'power2.inOut', onComplete: () => { c.remove(); end(); } }); };

$('#bagBtn').onclick = $('#mBag').onclick = () => cart(true); $('#cX').onclick = $('#velo').onclick = () => cart(false);
$('#cL').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'cSee') { cart(false); return $('#catalogo').scrollIntoView(); }
  const x = bag[b.dataset.i]; x.n += +b.dataset.d; if (x.n < 1) bag.splice(b.dataset.i, 1); draw(); $('#cX').focus(); });
// Sin nombre, ciudad y dirección no se puede entregar: se piden antes de abrir WhatsApp.
const check = () => { const bad = F.map(i => $('#' + i)).filter(e => { const b = !e.value.trim(); e.setAttribute('aria-invalid', b); return b; });
  $('#cErr').hidden = !bad.length; return bad[0]; };
$('#wa').addEventListener('click', e => { const b = check(); if (b) { e.preventDefault(); b.focus(); } });
$('#cF').addEventListener('input', () => { if (!$('#cErr').hidden) check(); link(); store.set('bab-datos', Object.fromEntries(F.map(i => [i, $('#' + i).value])), sessionStorage); });
$('#cF').addEventListener('submit', e => e.preventDefault());
$('#cCopy').onclick = () => navigator.clipboard.writeText(order()).then(() => toast('Pedido copiado'), () => toast('No se pudo copiar'));

/* Menú del celular: se cierra al elegir o al tocar fuera */
const mn = $('.menu'); document.addEventListener('click', e => { if (mn.open && (!mn.contains(e.target) || e.target.closest('.menu a'))) mn.open = false; });
addEventListener('keydown', e => { if (e.key === 'Escape' && mn.open) { mn.open = false; mn.firstElementChild.focus(); } });

/* ---------- Catálogo ---------- */
const GEN = { H: 'Hombre', M: 'Mujer', U: 'Unisex' }, FAM = { F: 'Fresco', D: 'Dulce', M: 'Maderas', L: 'Floral' };
const plano = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g, '');
const notasDe = p => p.notas.flatMap(n => Array.isArray(n) && !/^(Salida|Corazón|Fondo)$/.test(n[0]) ? n : [n[1]]);
TODOS.forEach(p => { const x = TEXTOS[p.id] || {}; p.desc = x.t || ''; p.d = x.d; p.propio = x.propio; });
const TIPO = { N: 'nicho', D: 'diseñador' }, CERCA = { c: 'Muy parecido a', l: 'En la línea de' };
TODOS.forEach(p => p.busca = plano([p.nombre, p.marca, GEN[p.g], FAM[p.fam], ...notasDe(p), ...(p.d ? [p.d[0], p.d[1], 'dupe'] : [])].join(' ') + ' ' + plano(p.nombre).replace(/\s/g, '')));
const pic = (p, alt = '') => p.foto ? `<img src="${foto(p)}" alt="${alt}" loading="lazy">` : `<span class="nofoto"><b>${p.nombre}</b>Foto en camino</span>`;
const mini = (p, n) => `<article class="mini">${n ? `<b class="num">${n}</b>` : ''}<button class="mp" data-ficha="${p.id}" aria-label="Ver ${p.nombre} de ${p.marca}">${pic(p)}</button>
    <p class="mm">${p.marca}</p><h3>${p.nombre}</h3><p class="mt">${t0(p)}, ${GEN[p.g].toLowerCase()}</p>${p.d ? `<p class="md">${CERCA[p.d[3]]} <b>${p.d[0]}</b></p>` : ''}
    <div class="mb"><b>${precio(p.precios[t0(p)])}</b><button class="mas1" data-add="${p.id}" data-t="${t0(p)}" data-mini="1" aria-label="Agregar ${p.nombre} al carrito">+</button></div></article>`;
const CAT = Object.fromEntries(CATEGORIAS.map(c => [c[0], c[1]]));
const chico = innerWidth <= 860, PAG = chico ? 12 : 24;
const f = { dupe: '', cat: '', g: '', fam: '', marca: '', orden: 'top', q: '', n: PAG };
const chips = (id, k, o, todo) => { $(id).innerHTML = [['', todo], ...Object.entries(o)].map(([v, t]) => `<label><input type="radio" id="${k}-${v || 'x'}" name="${k}" value="${v}" ${v ? '' : 'checked'}>${t}</label>`).join('');
  $(id).addEventListener('change', e => { f[k] = e.target.value; f.n = PAG; pinta(); }); };
const pinta = () => { const q = plano(f.q).split(/\s+/).filter(Boolean), val = p => p.precios[t0(p)];
  const l = TODOS.filter(p => (!f.cat || p.cat.includes(f.cat)) && (!f.dupe || (f.dupe === 'P' ? p.propio : p.d?.[2] === f.dupe)) && (!f.g || p.g === f.g) && (!f.fam || p.fam === f.fam) && (!f.marca || p.marca === f.marca) && q.every(w => p.busca.includes(w)));
  const az = (a, b) => (a.marca + a.nombre).localeCompare(b.marca + b.nombre, 'es', { numeric: true });
  l.sort({ top: (a, b) => a.top - b.top || az(a, b), az: (a, b) => a.nombre.localeCompare(b.nombre, 'es', { numeric: true }), menor: (a, b) => (val(a) || 1e9) - (val(b) || 1e9), mayor: (a, b) => (val(b) || 0) - (val(a) || 0) }[f.orden]);
  $('#cuenta').textContent = l.length ? `${l.length} ${l.length === 1 ? 'perfume' : 'perfumes'}` : 'No encontramos ese perfume. Prueba con otra palabra o quita un filtro.';
  const na = [f.dupe, f.g, f.fam, f.marca].filter(Boolean).length; $('#fmas span').textContent = na ? `Más filtros (${na})` : 'Más filtros';
  $('#grid').innerHTML = l.slice(0, f.n).map(p => mini(p)).join('');
  $('#mas').hidden = l.length <= f.n; ScrollTrigger.refresh(); };
chips('#fc', 'cat', CAT, 'Todos'); chips('#fd', 'dupe', { N: 'Dupes de nicho', D: 'Dupes de diseñador', P: 'Creaciones propias' }, 'Con o sin dupe'); chips('#fg', 'g', GEN, 'Para todos'); chips('#ff', 'fam', FAM, 'Todo aroma');
const masF = v => { $('#filtros').classList.toggle('ver', v); $('#fmas').setAttribute('aria-expanded', v); }; $('#fmas').onclick = () => masF(!$('#filtros').classList.contains('ver'));
$('#fm').innerHTML = '<option value="">Todas las marcas</option>' + [...new Set(TODOS.map(p => p.marca))].sort((a, b) => a.localeCompare(b)).map(m => `<option>${m}</option>`).join('');
$('#fm').onchange = e => { f.marca = e.target.value; f.n = PAG; pinta(); }; $('#fo').onchange = e => { f.orden = e.target.value; f.n = PAG; pinta(); };
$('#fq').addEventListener('input', e => { f.q = e.target.value; f.n = PAG; pinta(); }); $('#filtros').addEventListener('submit', e => e.preventDefault());
$('#mas').onclick = () => { const k = f.n; f.n += 24; pinta(); $$('.mp')[k]?.focus({ preventScroll: true }); };

/* Top 20 y categorías */
$('#topG').innerHTML = TODOS.filter(p => p.top <= 20).sort((a, b) => a.top - b.top).map(p => mini(p, p.top)).join('');
$('#cats').innerHTML = CATEGORIAS.map(([k, t, d, c, ids]) => `<button class="cat" data-cat="${k}" style="--k:${c}"><span class="ci">${ids.map(by).map(p => `<span><img src="${foto(p)}" alt="" loading="lazy"></span>`).join('')}</span><b>${t}</b><span class="cd">${d}</span><span class="cn">${TODOS.filter(p => p.cat.includes(k)).length} perfumes<i class="go"></i></span></button>`).join('');
$('#cats').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return;
  filtra('cat', b.dataset.cat); });
function filtra(k, v) { Object.assign(f, { dupe: '', cat: '', g: '', fam: '', marca: '', q: '', n: PAG }); $('#filtros').reset(); $('#fo').value = f.orden = 'top';
  masF(!!k && k !== 'cat'); if (k) { f[k] = v; const c = $(`#${k}-${v}`), z = c.closest('.chips'); c.checked = true; z.scrollLeft = c.parentElement.offsetLeft - z.offsetLeft - 16; } pinta(); $('#catalogo').scrollIntoView(); }
$('#guia').addEventListener('click', e => { const b = e.target.closest('[data-filtro]'); if (b) filtra(...b.dataset.filtro.split(':')); });

/* Dupes: de la fragancia famosa al perfume árabe */
const dl = { t: '', q: '', todo: false }, REF = TODOS.filter(p => p.d).sort((a, b) => a.top - b.top || a.d[0].localeCompare(b.d[0]));
const pintaD = () => { const q = plano(dl.q).split(/\s+/).filter(Boolean), l = REF.filter(p => (!dl.t || p.d[2] === dl.t) && q.every(w => plano(p.d[0] + ' ' + p.d[1] + ' ' + p.nombre + ' ' + p.marca).includes(w))), v = dl.todo || q.length ? l : l.slice(0, chico ? 5 : 12);
  $('#dl').innerHTML = v.map(p => `<button class="dr" data-ficha="${p.id}"><span class="di">${pic(p)}</span><span class="dx"><span class="da">${CERCA[p.d[3]]}</span><b>${p.d[0]}</b><span>${p.d[1]}, ${TIPO[p.d[2]]}</span></span><span class="dy"><b>${p.nombre}</b><span>${p.marca}</span><span>${precio(p.precios[t0(p)])}</span></span></button>`).join('');
  $('#dn').textContent = l.length ? (q.length ? `${l.length} ${l.length === 1 ? 'parecido' : 'parecidos'}` : '') : 'Todavía no tenemos un parecido con ese nombre. Escríbenos por WhatsApp y te recomendamos uno.'; $('#dm').hidden = v.length === l.length; ScrollTrigger.refresh(); };
$('#dt').innerHTML = [['', 'Todas'], ['N', 'De nicho'], ['D', 'De diseñador']].map(([v, t]) => `<label><input type="radio" name="dt" value="${v}" ${v ? '' : 'checked'}>${t}</label>`).join('');
$('#dt').addEventListener('change', e => { dl.t = e.target.value; dl.todo = false; pintaD(); }); $('#dq').addEventListener('input', e => { dl.q = e.target.value; pintaD(); }); $('#dm').onclick = () => { dl.todo = true; pintaD(); };
/* WhatsApp flotante */
$('#flota').href = `https://wa.me/${TIENDA.whatsapp}?text=${encodeURIComponent('Hola MJ Perfumes, quiero información sobre sus perfumes.')}`;

/* Ficha de un perfume */
const D = $('#ficha'); let fq = 1;
const ficha = id => { const p = by(id), t = t0(p), v = p.precios[t], tri = p.notas.length === 3; fq = 1;
  const n = p.id in { rome: 1, khamrah: 1, hawas: 1 } ? p.notas : p.notas.map((x, i) => [tri ? ['Salida', 'Corazón', 'Fondo'][i] : 'Notas', x.join(', ')]);
  D.innerHTML = `<button class="fx" data-cierra aria-label="Cerrar">×</button><div class="fp">${pic(p, `${p.nombre} de ${p.marca}`)}</div>
  <div class="fi"><p>${p.marca}</p><h2 id="fiN">${p.nombre}</h2><p class="ft"><span>${GEN[p.g]}</span><span>${FAM[p.fam]}</span><span>${t}</span></p>
  <p class="fd">${p.desc}</p>
  ${p.d ? `<p class="fdu"><span>${p.d[3] === 'c' ? 'Dupe' : 'Alternativa'} de ${TIPO[p.d[2]]}</span>${CERCA[p.d[3]]} <b>${p.d[0]}</b>, de ${p.d[1]}. Es una creación de ${p.marca}, no una réplica.</p>` : p.propio ? `<p class="fdu"><span>Creación propia</span>No sigue a ninguna fragancia famosa: es la firma de ${p.marca}.</p>` : ''}
  ${n.length ? `<dl>${n.map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>` : ''}
  <p class="fv">${precio(v)}</p>
  <div class="buy"><div class="qty"><button data-f="-1" aria-label="Quitar uno">−</button><output id="fiQ">1</output><button data-f="1" aria-label="Agregar otro">+</button></div><button class="btn or" id="fiA">Agregar al carrito<i class="go"></i></button></div>
  ${P.includes(p) ? `<button class="link" id="fiM">Entrar en su mundo</button>` : ''}</div>`;
  D.showModal(); D.scrollTop = 0;
  if (!calm) gsap.from('.fp > *', { y: 40, opacity: 0, duration: .6, ease: 'power3.out' });
  $('#fiA').onclick = () => { D.close(); add(id, t, fq); };
  if ($('#fiM')) $('#fiM').onclick = () => { D.close(); open(id, $(`.pic[data-open=${id}]`)); }; };
D.addEventListener('click', e => { if (e.target === D || e.target.closest('[data-cierra]')) return D.close(); const b = e.target.closest('[data-f]'); if (b) { fq = clamp(1, fq + +b.dataset.f, 20); $('#fiQ').value = fq; } });

/* ---------- Recomendador ---------- */
$('#qs').innerHTML = PREGUNTAS.map(([q, o], i) => `<fieldset><legend>${q}</legend><div class="chips">${o.map(([t], j) => `<label><input type="radio" id="q${i}-${j}" name="q${i}" value="${j}" ${j === [2, 0, 2][i] ? 'checked' : ''}>${t}</label>`).join('')}</div></fieldset>`).join('');
let fondo = null;
const reco = () => { const [g, fam, max] = PREGUNTAS.map(([, o], i) => o[$(`input[name=q${i}]:checked`).value][1]);
  const pts = p => (g && p.g === g ? 0 : g && p.g !== 'U' ? 1e4 : g ? 30 : 0) + (p.fam === fam ? 0 : 3e3) + p.top;
  const l = TODOS.filter(p => p.foto && p.precios[t0(p)] && p.precios[t0(p)] <= max).sort((a, b) => pts(a) - pts(b)).slice(0, 3);
  $('#qres').innerHTML = `<p>Tus tres opciones</p>${l.map(p => `<button class="op" data-ficha="${p.id}"><span class="oi">${pic(p)}</span><span class="ox"><b>${p.nombre}</b>${p.marca}<br>${precio(p.precios[t0(p)])}</span><i class="go"></i></button>`).join('')}`;
  const b = { F: 'hawas', D: 'khamrah', M: 'khamrah', L: 'rome' }[fam], first = !fondo; if (!first && !calm) gsap.from('.op', { x: 40, opacity: 0, duration: .5, stagger: .08, clearProps: 'all' });
  if (b === fondo) return; fondo = b;
  const im = new Image(); im.src = `img/fondo-${b}.webp`; im.alt = ''; const old = $('#qbg').querySelectorAll('img'); $('#qbg').append(im);
  if (first || calm) return old.forEach(o => o.remove());
  gsap.from(im, { opacity: 0, duration: .8, onComplete: () => old.forEach(o => o.remove()) }); };
$('#qform').addEventListener('change', reco); $('#qform').addEventListener('submit', e => e.preventDefault()); pinta(); pintaD(); reco(); draw();

/* ---------- Clics y teclado ---------- */
document.addEventListener('click', e => { const o = e.target.closest('[data-open]'), a = e.target.closest('[data-add]'), q = e.target.closest('[data-q]'), fi = e.target.closest('[data-ficha]'), n = e.target.closest('[data-go]');
  if (o) { const im = o.querySelector('img'); open(o.dataset.open, im ? o : $(`.pic[data-open=${o.dataset.open}]`)); }
  if (fi) ficha(fi.dataset.ficha);
  if (n) go(n.dataset.go);
  if (q) { qty = clamp(1, qty + +q.dataset.q, 20); price(); }
  if (a && !busy) { const id = a.dataset.add, pre = a.dataset.pre; add(id, a.dataset.t || $(`input[name=${pre}-${id}]:checked`).value, pre === 'm' ? qty : 1, pre === 'm' ? bot : a.dataset.hero ? $('#hb img') : a.dataset.mini ? a.closest('.mini').querySelector('img') : pre ? a.closest('.card').querySelector('.pic img') : $('#qres img')); } });
addEventListener('keydown', e => { const c = $('#cart').classList.contains('on');
  if (D.open) return;
  if (e.key === 'Escape') c ? cart(false) : close();
  if (cur && !c && !e.target.matches('input')) { const i = P.indexOf(by(cur)); if (e.key === 'ArrowRight') go(P[(i + 1) % 3].id); if (e.key === 'ArrowLeft') go(P[(i + 2) % 3].id); } });
if (P.some(p => p.id === location.hash.slice(1))) route();
// Enlaces desde las páginas de cada perfume: #ver-<id> abre la ficha, #agregar-<id> lo pone en el carrito
{ const [, k, id] = location.hash.match(/^#(ver|agregar)-(.+)$/) || []; const p = id && by(id);
  if (p) { history.replaceState(null, '', location.pathname + location.search); if (k === 'ver') ficha(id); else { add(id, t0(p), 1); cart(true); } } }

/* Deja las imágenes de las transiciones listas en la tarjeta gráfica, de a una y sin estorbar */
if (conGL()) addEventListener('load', async () => {
  for (const u of P.flatMap(p => [`img/portada-${p.id}.webp`, `img/mundo-${p.id}.webp`]).sort().reverse()) { await quieto(); await VIAJE.cargar(u); }
  await quieto(); await prepararSalas().catch(() => {}); await quieto(); P.forEach(p => VIAJE.calentar('sala-' + p.id, `img/mundo-${p.id}.webp`)); });
}
