/* KRUG 40 – shared engine: generative art, Mini App, bot chat. Config: window.K = {n, name, ...} */
(() => {
'use strict';
const K = window.K = window.K || {};
const $ = (s, r = document) => r.querySelector(s);
const h = (s) => s; // template marker
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- seeded random ---------- */
function rng(seed){let a=seed>>>0||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let uid = 0;

/* ---------- icons ---------- */
const P = {
 home:'M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z',
 cal:'M5 7h14v13H5zM5 11h14M9 4v5M15 4v5',
 circle:'M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0',
 user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4',
 qr:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z',
 back:'M15 5l-7 7 7 7',
 chev:'M9 6l6 6-6 6',
 scan:'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16',
 star:'M12 4l2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z',
 send:'M5 12l14-7-5 15-2.5-6.5z',
 x:'M6 6l12 12M18 6 6 18',
 gift:'M4 10h16v4H4zM6 14h12v6H6zM12 10v10M12 10c-2-4-6-4-6-1.5S10 10 12 10zm0 0c2-4 6-4 6-1.5S14 10 12 10z',
 pin:'M12 21s-6-5.6-6-11a6 6 0 1 1 12 0c0 5.4-6 11-6 11zM12 10m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
 menu:'M4 7h16M4 12h16M4 17h10',
 bolt:'M13 3 5 14h6l-1 7 8-11h-6z',
 chart:'M5 20V10M12 20V4M19 20v-7',
 link:'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
 ext:'M14 5h5v5M19 5l-8 8M17 14v5H5V7h5',
 copy:'M9 9h10v10H9zM5 15V5h10',
 play:'M8 5v14l11-7z',
 clip:'M8 12.5l6.5-6.5a3 3 0 0 1 4.2 4.2L11 18a5 5 0 0 1-7-7l7-7'
};
const ico = (n, c='ico') => `<svg class="${c}" viewBox="0 0 24 24"><path d="${P[n]}"/></svg>`;
const MARK = `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3"><circle cx="24" cy="24" r="20"/><circle cx="24" cy="24" r="8.5" fill="currentColor" stroke="none"/></svg>`;

/* ---------- generative art ---------- */
function art(kind, seed, opt = {}) {
  const r = rng(seed * 9301 + (K.n||1) * 49297);
  const W = 400, H = 400, id = 'g' + (++uid);
  const C = K.art || ['#ff8a5c','#c9a7ff','#5cd6ff'];
  const pick = () => C[Math.floor(r() * C.length)];
  const bg = opt.bg || K.artbg || 'transparent';
  const an = opt.still ? '' : ' class="spin"';
  let s = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>`;
  s += `<filter id="${id}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${opt.blur||40}"/></filter>`;
  s += `<filter id="${id}n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 0"/></filter>`;
  s += `<radialGradient id="${id}r"><stop offset="0" stop-color="${C[0]}"/><stop offset="1" stop-color="${C[0]}" stop-opacity="0"/></radialGradient>`;
  s += `<linearGradient id="${id}l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset=".5" stop-color="${C[1%C.length]}"/><stop offset="1" stop-color="${C[2%C.length]}"/></linearGradient>`;
  s += `</defs><rect width="${W}" height="${H}" fill="${bg}"/>`;
  const cx = 200 + (r() - .5) * 120, cy = 200 + (r() - .5) * 120;
  switch (kind) {
    case 'rings': { // concentric ripples (stone in water)
      s += `<g${an} style="transform-origin:${cx}px ${cy}px">`;
      for (let i = 1; i < 16; i++) s += `<circle cx="${cx}" cy="${cy}" r="${i * 19 + r() * 6}" fill="none" stroke="${pick()}" stroke-width="${(.6 + r() * 2.2).toFixed(2)}" stroke-dasharray="${r() > .6 ? (2 + r() * 20).toFixed(0) + ' ' + (4 + r() * 14).toFixed(0) : 'none'}" opacity="${(.35 + r() * .65).toFixed(2)}"/>`;
      s += `</g><circle cx="${cx}" cy="${cy}" r="${10 + r() * 14}" fill="${C[0]}"/>`;
      break; }
    case 'orbs': { // blurred colour fields
      s += `<g filter="url(#${id}b)" class="drift">`;
      for (let i = 0; i < 5; i++) s += `<circle cx="${r() * W}" cy="${r() * H}" r="${80 + r() * 120}" fill="${C[i % C.length]}" opacity="${(.6 + r() * .4).toFixed(2)}"/>`;
      s += `</g><rect width="${W}" height="${H}" filter="url(#${id}n)" opacity=".14"/>`;
      break; }
    case 'waves': { // sine contour lines
      const n = 22, amp = 18 + r() * 30, f = .01 + r() * .02, ph = r() * 6;
      for (let i = 0; i < n; i++) {
        let d = 'M-10 ' + (i * (H / n));
        for (let x = 0; x <= W + 20; x += 10) { const y = i * (H / n) + Math.sin(x * f + ph + i * .35) * amp * Math.sin(i / n * Math.PI); d += ` L${x} ${y.toFixed(1)}`; }
        s += `<path d="${d}" fill="none" stroke="${C[i % C.length]}" stroke-width="1.4" opacity="${(.4 + .6 * Math.sin(i / n * Math.PI)).toFixed(2)}"/>`;
      }
      break; }
    case 'grid': { // dot grid with radial glow
      s += `<circle cx="${cx}" cy="${cy}" r="190" fill="url(#${id}r)" opacity=".75"/>`;
      for (let x = 10; x < W; x += 20) for (let y = 10; y < H; y += 20) { const d = Math.hypot(x - cx, y - cy); const rr = Math.max(.8, 5.5 - d / 40); s += `<circle cx="${x}" cy="${y}" r="${rr.toFixed(2)}" fill="${d < 90 ? C[1 % C.length] : C[2 % C.length]}" opacity="${Math.max(.15, 1 - d / 260).toFixed(2)}"/>`; }
      break; }
    case 'arcs': { // nested quarter arcs, bauhaus
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        const x = i * 100, y = j * 100, c = pick(), rot = Math.floor(r() * 4) * 90;
        s += `<g transform="rotate(${rot} ${x + 50} ${y + 50})">`;
        if (r() > .3) s += `<path d="M${x} ${y + 100} A100 100 0 0 1 ${x + 100} ${y}L${x+100} ${y+100}Z" fill="${c}"/>`;
        else s += `<circle cx="${x + 50}" cy="${y + 50}" r="${30 + r() * 18}" fill="${c}"/>`;
        s += `</g>`;
      }
      break; }
    case 'beams': { // light beams from a point
      s += `<g filter="url(#${id}b)" opacity=".9"><circle cx="${cx}" cy="${H * .15}" r="70" fill="${C[0]}"/></g><g class="breathe" style="transform-origin:${cx}px 0">`;
      for (let i = 0; i < 9; i++) { const a = -60 + i * 15 + (r() - .5) * 6; const x2 = cx + Math.tan(a * Math.PI / 180) * H; s += `<path d="M${cx} -20 L${x2 - 18} ${H + 20} L${x2 + 18} ${H + 20}Z" fill="${C[i % C.length]}" opacity="${(.12 + r() * .25).toFixed(2)}"/>`; }
      s += `</g>`;
      break; }
    case 'stripes': { // vertical gradient bars, equaliser
      const n = 16;
      for (let i = 0; i < n; i++) { const hh = 60 + r() * 300; s += `<rect x="${i * (W / n) + 2}" y="${H - hh}" width="${W / n - 4}" height="${hh}" rx="${(W / n - 4) / 2}" fill="url(#${id}l)" opacity="${(.5 + r() * .5).toFixed(2)}"/>`; }
      break; }
    case 'halftone': { // halftone sphere
      for (let x = 6; x < W; x += 13) for (let y = 6; y < H; y += 13) { const d = Math.hypot(x - cx, y - cy) / 170; if (d > 1.05) continue; const rr = 6 * (1 - d) * (.5 + .5 * ((x - cx) * -.6 + (y - cy) * -.8) / 170 + .5); s += `<circle cx="${x}" cy="${y}" r="${Math.max(.6, rr).toFixed(2)}" fill="${d < .55 ? C[0] : C[1 % C.length]}"/>`; }
      break; }
    case 'topo': { // irregular contour rings
      s += `<g${an} style="transform-origin:${cx}px ${cy}px">`;
      for (let i = 1; i < 14; i++) { let d = ''; const k = 7 + Math.floor(r() * 3), ph = r() * 6, R = i * 20; for (let t = 0; t <= 64; t++) { const a = t / 64 * Math.PI * 2; const rr = R + Math.sin(a * k + ph) * (3 + i * .9); d += (t ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1); } s += `<path d="${d}Z" fill="none" stroke="${C[i % C.length]}" stroke-width="1.2" opacity="${(.45 + r() * .55).toFixed(2)}"/>`; }
      s += `</g>`;
      break; }
    case 'chrome': { // liquid chrome torus
      s += `<defs><linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${C[0]}"/><stop offset=".5" stop-color="#111"/><stop offset=".62" stop-color="${C[1 % C.length]}"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>`;
      s += `<g class="breathe" style="transform-origin:${cx}px ${cy}px"><circle cx="${cx}" cy="${cy}" r="120" fill="none" stroke="url(#${id}c)" stroke-width="58"/><circle cx="${cx}" cy="${cy}" r="120" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/></g>`;
      break; }
    case 'lines': { // radiating thin lines (sunburst)
      s += `<g${an} style="transform-origin:${cx}px ${cy}px">`;
      for (let i = 0; i < 90; i++) { const a = i / 90 * Math.PI * 2, r1 = 40 + r() * 40, r2 = 150 + r() * 160; s += `<line x1="${cx + Math.cos(a) * r1}" y1="${cy + Math.sin(a) * r1}" x2="${cx + Math.cos(a) * r2}" y2="${cy + Math.sin(a) * r2}" stroke="${pick()}" stroke-width="${(.6 + r() * 1.4).toFixed(2)}" opacity="${(.4 + r() * .6).toFixed(2)}"/>`; }
      s += `</g>`;
      break; }
    case 'blob': { // single soft organic shape + grain
      let d = ''; const k = 5, ph = r() * 6;
      for (let t = 0; t <= 80; t++) { const a = t / 80 * Math.PI * 2; const rr = 120 + Math.sin(a * 3 + ph) * 24 + Math.cos(a * k) * 12; d += (t ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1); }
      s += `<g class="breathe" style="transform-origin:${cx}px ${cy}px"><path d="${d}Z" fill="url(#${id}l)"/></g><rect width="${W}" height="${H}" filter="url(#${id}n)" opacity=".22"/>`;
      break; }
    case 'type': { // typographic: giant letters
      const w = K.word || 'KRUG';
      s += `<text x="${W / 2}" y="${H * .72}" text-anchor="middle" font-family="${K.artfont || 'Roboto'}" font-weight="${K.artw || 900}" font-size="${opt.fs || 210}" letter-spacing="-12" fill="${C[0]}">${esc(w.slice(0, 2))}</text>`;
      s += `<text x="${W / 2}" y="${H * 1.2}" text-anchor="middle" font-family="${K.artfont || 'Roboto'}" font-weight="${K.artw || 900}" font-size="${opt.fs || 210}" letter-spacing="-12" fill="none" stroke="${C[1 % C.length]}" stroke-width="2">${esc(w.slice(2))}</text>`;
      s += `<circle cx="${W * .78}" cy="${H * .22}" r="38" fill="${C[2 % C.length]}"/>`;
      break; }
    default: s += `<circle cx="200" cy="200" r="120" fill="${C[0]}"/>`;
  }
  return s + '</svg>';
}
const artBox = (kind, seed, cls = '', st = '', opt) => `<div class="art ${cls}" style="${st}">${art(kind, seed, opt)}</div>`;
const A = (i) => (K.arts || ['rings'])[i % (K.arts || ['rings']).length];

/* ---------- QR-like pattern (demo, deterministic) ---------- */
function qr(seed, fg = '#111') {
  const r = rng(seed), n = 25; let s = `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#fff"/>`;
  const fin = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="${fg}"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="${fg}"/>`;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if ((x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16)) continue; if (r() > .52) s += `<rect x="${x}" y="${y}" width="1" height="1" fill="${fg}"/>`; }
  return s + fin(0, 0) + fin(18, 0) + fin(0, 18) + '</svg>';
}

/* ---------- data (демо) ---------- */
const D = {
  me: { name: 'Алекс', nick: 'alex_k', code: 'K7·4Q2', pts: 46, visits: 2, level: 'Орбита', next: 'Ядро', lv: 2 },
  events: [
    { id: 1, t: 'Первая волна', d: 'Пт, 18 декабря', time: '22:00', place: 'Кочевники', price: 'Вход по списку', left: 14, cap: 120,
      lineup: ['Мира Ноль', 'Сава', 'Дюна'], about: 'Электронный лайв и ночной винил. От мягкого хауса к ломаному ритму.' },
    { id: 2, t: 'После полуночи', d: 'Сб, 19 декабря', time: '23:30', place: 'Цех 7', price: '700 ₽ на входе', left: 31, cap: 300,
      lineup: ['Тёма Ветер', 'Ирис'], about: 'Танцевальная ночь с приглашёнными артистами.' },
    { id: 3, t: 'Тихий двор', d: 'Пт, 25 декабря', time: '21:00', place: 'Двор на Яузе', price: 'Бесплатно', left: 48, cap: 80,
      lineup: ['Лён', 'Сава'], about: 'Эмбиент, глинтвейн и летний кинотеатр, который не закрылся на зиму.' }
  ],
  stages: [
    { t: '22:00', n: 'Вход', s: 'Скан на входе', p: 11 },
    { t: '22:30', n: 'Лайв · Мира Ноль', s: 'Отметка у сцены', p: 5 },
    { t: '00:00', n: 'Винил · Сава', s: 'Встреча с артистом', p: 8 },
    { t: '01:30', n: 'Финал', s: 'Отметка до закрытия', p: 4 }
  ],
  artists: [
    { n: 'Мира Ноль', h: 'mira.nol', slug: 'mira-nol', g: 'Электронный лайв', pts: 412, about: 'Строит лайв вокруг мягкого баса, полевых записей и мелодий, которые проступают из шума.', places: ['Тихая набережная перед рассветом', 'Магазин пластинок с секцией эмбиента'] },
    { n: 'Сава', h: 'sava.vinyl', slug: 'sava', g: 'Винил · хаус', pts: 388, about: 'Соединяет тёплый хаус, ломаный ритм и редкие записи, найденные на виниле.', places: ['Бар с винилом и мягким светом', 'Двор с летним кинотеатром'] },
    { n: 'Тёма Ветер', h: 'tema.veter', slug: 'tema-veter', g: 'Ночной техно-сет', pts: 301, about: 'Упругое техно, сухая перкуссия и протяжные синтезаторы.', places: ['Клуб в бывшем цехе', 'Смотровая площадка над городом'] },
    { n: 'Ирис', h: 'iris.breaks', slug: 'iris', g: 'Электро · брейкс', pts: 265, about: 'Баланс между электро и брейксом: контрасты, паузы и резкие смены ритма.', places: ['Пешеходный мост ночью', 'Выставка световых инсталляций'] }
  ],
  circle: [
    { n: 'Лера', s: 'Обменялись кодами · 18 дек' }, { n: 'Дима', s: 'Обменялись кодами · 4 дек' },
    { n: 'Соня', s: 'Обменялись кодами · 27 ноя' }, { n: 'Гоша', s: 'Обменялись кодами · 27 ноя' }
  ],
  hist: [
    { n: 'Вход · Первая волна', d: '18 дек, 22:14', p: 11 }, { n: 'Встреча с Савой', d: '18 дек, 00:21', p: 8 },
    { n: 'Обмен кодами с Лерой', d: '18 дек, 23:02', p: 4 }, { n: 'Вход · Тихий двор', d: '4 дек, 21:40', p: 11 },
    { n: 'Отметка у сцены', d: '4 дек, 22:35', p: 5 }, { n: 'Бонус за второй визит', d: '4 дек, 23:59', p: 7 }
  ],
  clubs: [{ n: 'Кочевники', v: 1240 }, { n: 'Цех 7', v: 980 }, { n: 'Двор на Яузе', v: 610 }, { n: 'Бар «Лён»', v: 420 }]
};

const arUrl = (a) => `t.me/KRUG_LOYALTY_bot?startapp=ar-${a.slug}`;
const arLinks = (a) => [['send', 'Telegram', '@' + a.h], ['play', 'Яндекс Музыка', 'music.yandex.ru/' + a.slug], ['play', 'SoundCloud', 'soundcloud.com/' + a.slug]];
/* ============================ MINI APP ============================ */
function App(root) {
  const st = { scr: 'load', tab: 'home', ev: null, ar: null, done: { 0: true, 1: false, 2: false, 3: false }, pts: D.me.pts };
  const screen = root;
  const sbar = `<div class="sb"><span>22:41</span><i class="isl"></i><span class="ic"><svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1"/></svg><b></b></span></div>`;
  const tg = (title) => `<div class="tgbar"><span class="x">Закрыть</span><span class="t"><b>${title || 'KRUG'}</b><small>мини-приложение</small></span><span class="m">${ico('menu', 'ico')}</span></div>`;
  const tabs = () => `<nav class="tabs">${[['home', 'Главная', 'home'], ['cal', 'Афиша', 'cal'], ['circle', 'Круг', 'circle'], ['user', 'Профиль', 'user']].map(([k, l, i]) => `<button data-tab="${k}" aria-current="${st.tab === k}">${ico(i)}<span>${l}</span></button>`).join('')}</nav>`;
  const bgart = K.layout === 'glass' ? `<div class="bgart art">${art(A(0), 3, { blur: 60 })}</div>` : '';
  const toast = (t, p) => { const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = `${ico('bolt')}${esc(t)}${p ? `<b>+${p}</b>` : ''}`; screen.appendChild(d); setTimeout(() => d.remove(), 2700); };

  const L = K.copy || {};
  const pages = {
    load: () => `<div class="load"><div class="lb"><div class="w"><i></i><i></i><i></i><i></i></div><span class="mk">${MARK}</span><span>${K.word || 'KRUG'}</span></div></div>`,
    intro: () => `<div class="intro">${artBox(A(0), 1)}<div class="logo">${MARK}<span>${K.word || 'KRUG'}</span></div><div class="body">
      <div class="ey">${L.ey || 'Клуб вокруг мест, которые ты любишь'}</div>
      <h1 class="h1 mts">${L.h || 'Встань<br>в <em>круг</em>'}</h1>
      <div class="steps"><div><span>01</span>Покажи личный QR на входе</div><div><span>02</span>Отмечай этапы вечера и встречи с артистами</div><div><span>03</span>Копи баллы, открывай бонусы</div></div>
      <div class="acts"><button class="btn" data-go="home">Встать в круг</button><button class="btn tx" data-go="home">Уже в кругу</button></div></div></div>`,
    home: () => `<div class="hello"><span class="av">${art(A(1), 7, { still: 1 })}</span><div class="b"><b>Привет, ${D.me.name}</b><small>@${D.me.nick} · статус «${D.me.level}»</small></div><button class="av" data-sheet="qr" style="background:var(--card)">${ico('qr')}</button></div>
      <div class="homeg gap">
      <div class="pass tap" data-sheet="qr">${artBox(A(2), 11)}<div class="hx top2"><span class="ey" style="color:inherit">Личный код</span><span class="chip ac">${D.me.level}</span></div>
        <div><div class="code">${D.me.code}</div><div class="lvl">${[1, 2, 3, 4].map(i => `<i class="${i <= D.me.lv ? 'on' : ''}"></i>`).join('')}</div><div class="xs" style="margin-top:8px;color:inherit;opacity:.7">Ещё 1 визит до «${D.me.next}»</div></div>
        <span class="qb">${ico('qr')}Показать QR</span></div>
      <div class="row2"><button class="stat tap" data-go="hist"><small>Баллы ${ico('chev', 'chev')}</small><b>${st.pts}</b></button><button class="stat tap" data-go="visits"><small>Визиты ${ico('chev', 'chev')}</small><b>${D.me.visits}</b></button></div>
      <div class="wide"><div class="hx mt"><span class="ey">Ближайшее</span><button class="xs" data-tab="cal">Вся афиша</button></div>
      <button class="ev tap mts" data-ev="0">${artBox(A(3), 21)}<div class="b"><span class="xs">${D.events[0].d} · ${D.events[0].time}</span><b>${D.events[0].t}</b><span class="sm mut">${D.events[0].place} · осталось ${D.events[0].left} мест</span></div></button></div>
      <div class="wide card mt"><div class="hx"><div><div class="ey">Твой круг</div><div class="sm mts">${D.circle.length} человека · обменяйтесь кодами на вечере</div></div><div class="circ">${D.circle.slice(0, 3).map((c, i) => `<span class="av">${art(A(i + 1), 30 + i, { still: 1 })}</span>`).join('')}</div></div></div>
      </div>`,
    cal: () => `<div class="ey">Афиша</div><h2 class="h2 mts">${L.cal || 'Куда<br>пойдём'}</h2>
      <div class="gap mt">${D.events.map((e, i) => `<button class="card tap" data-ev="${i}" style="padding:0;text-align:left">${artBox(A(i + 3), 40 + i, '', 'height:150px')}<div style="padding:16px 18px"><div class="hx"><span class="xs">${e.d} · ${e.time}</span><span class="chip">${e.left} мест</span></div><div class="h3 mts">${e.t}</div><div class="sm mut" style="margin-top:4px">${e.place} · ${e.lineup.join(', ')}</div></div></button>`).join('')}</div>
      <div class="hx mt2"><span class="ey">Рейтинг артистов · демо</span></div>
      <div class="lst mts">${D.artists.map((a, i) => `<button class="li" data-ar="${i}"><span class="rank">${i + 1}</span><span class="av">${art(A(i), 60 + i, { still: 1 })}</span><span class="b"><b>${a.n}</b><small>${a.g}</small></span><span class="pt">${a.pts}</span></button>`).join('')}</div>`,
    circle: () => `<div class="ey">На одной волне</div><h2 class="h2 mts">${L.circ || 'Твой<br>круг'}</h2>
      <p class="sm mut mts">Обменяйтесь личными кодами на вечере, чтобы добавить друг друга. Контакты остаются скрытыми.</p>
      <div class="row2 mt"><button class="btn" data-sheet="qr">${ico('qr')}Мой код</button><button class="btn gh" data-sheet="scan">${ico('scan')}Сканировать</button></div>
      <div class="lst mt">${D.circle.map((c, i) => `<div class="li"><span class="av">${art(A(i + 2), 80 + i, { still: 1 })}</span><span class="b"><b>${c.n}</b><small>${c.s}</small></span>${ico('chev', 'chev')}</div>`).join('')}</div>
      <div class="hx mt2"><span class="ey">Рейтинг клубов · демо</span></div>
      <div class="lst mts">${D.clubs.map((c, i) => `<div class="li"><span class="rank">${i + 1}</span><span class="b"><b>${c.n}</b><div class="bar"><i style="width:${c.v / 13}%"></i></div></span><span class="pt">${c.v}</span></div>`).join('')}</div>`,
    user: () => `<div style="display:grid;justify-items:center;text-align:center;padding-top:10px"><span class="av" style="width:96px;height:96px">${art(A(1), 7, { still: 1 })}</span><div class="h3 mt">${D.me.name}</div><div class="xs">@${D.me.nick}</div><div class="hx mts" style="gap:6px"><span class="chip ac">${D.me.level}</span><span class="chip ln">${D.me.visits} визита</span></div></div>
      <div class="row2 mt"><button class="stat tap" data-go="hist"><small>Баллы ${ico('chev', 'chev')}</small><b>${st.pts}</b></button><button class="stat tap" data-go="visits"><small>Визиты ${ico('chev', 'chev')}</small><b>${D.me.visits}</b></button></div>
      <div class="lst mt">
        <button class="li" data-go="tickets"><span class="b"><b>Мои билеты</b><small>1 активный</small></span>${ico('chev', 'chev')}</button>
        <button class="li" data-go="hist"><span class="b"><b>История баллов</b><small>За что и когда начислено</small></span>${ico('chev', 'chev')}</button>
        <button class="li" data-ar="1"><span class="b"><b>Кабинет артиста</b><small>Квота гостей · демо</small></span>${ico('chev', 'chev')}</button>
        <button class="li" data-sheet="staff"><span class="b"><b>Сотрудник входа</b><small>Отметить этап вечера</small></span>${ico('chev', 'chev')}</button>
      </div>
      <div class="card mt"><button class="tog" aria-pressed="true" data-tog><span>Анонсы раз в неделю</span><i></i></button><button class="tog" aria-pressed="false" data-tog><span>Показывать ник в круге</span><i></i></button></div>
      <p class="xs mt" style="text-align:center">Демо · данные условные и хранятся только на этом устройстве</p>`,
    ev: () => { const e = D.events[st.ev]; const tot = D.stages.reduce((a, s) => a + s.p, 0); return `${artBox(A(st.ev + 3), 40 + st.ev, 'hero')}
      <div style="margin-top:-40px;position:relative;z-index:2"><span class="xs">${e.d} · ${e.time} · ${e.place}</span><h2 class="h2 mts">${e.t}</h2><p class="sm mut mts">${e.about}</p>
      <div class="lineup mt">${e.lineup.map((n, i) => `<button class="chip ln" data-ar="${D.artists.findIndex(a => a.n === n) < 0 ? 0 : D.artists.findIndex(a => a.n === n)}">${n}</button>`).join('')}</div>
      <div class="hx mt2"><span class="ey">Маршрут вечера</span><span class="xs">до ${tot} баллов</span></div>
      <div class="mts">${D.stages.map((s, i) => `<div class="stage ${st.done[i] ? 'done' : ''}"><span class="t">${s.t}</span><span class="b"><b>${s.n}</b><small>${s.s}</small></span><span class="pt">${st.done[i] ? '✓' : '+' + s.p}</span></div>`).join('')}</div>
      <div class="gap mt"><button class="btn" data-sheet="qr">${ico('qr')}Мой билет</button><button class="btn gh" data-stage>Имитировать скан этапа</button></div>
      <p class="xs mt">Свободно ${e.left} из ${e.cap} · ${e.price}</p></div>`; },
    ar: () => { const a = D.artists[st.ar]; return `${artBox(A(st.ar), 60 + st.ar, 'hero', 'height:300px')}
      <div style="margin-top:-46px;position:relative;z-index:2"><span class="ey">${a.g}</span><h2 class="h2 mts">${a.n}</h2><p class="sm mut mts">${a.about}</p>
      <div class="row2 mt"><div class="stat"><small>Рейтинг · демо</small><b>${a.pts}</b></div><div class="stat"><small>Гостей встретил</small><b>${Math.round(a.pts / 3.4)}</b></div></div>
      <div class="hx mt2"><span class="ey">Любимые места</span></div><ul class="places mts">${a.places.map(p => `<li>${p}</li>`).join('')}</ul>
      <div class="hx mt2"><span class="ey">Квота гостей</span><span class="xs">3 из 5</span></div>
      <div class="quota mts">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= 3 ? 'on' : ''}">${i <= 3 ? ['Лера', 'Дима', 'Соня'][i - 1] : '+'}</i>`).join('')}</div>
      <div class="hx mt2"><span class="ey">Ссылка на артиста</span><span class="xs">демо</span></div>
      <div class="arl mts"><button class="arl-main" data-sheet="arlink">${ico('link')}<span class="b"><b>${arUrl(a).replace('t.me/', '')}</b><small>Профиль ${a.n} в KRUG · QR и поделиться</small></span>${ico('chev', 'chev')}</button>
      ${arLinks(a).map(([i, t, u]) => `<a class="arl-row" href="#" data-ext="${t}">${ico(i)}<span class="b"><b>${t}</b><small>${u}</small></span>${ico('ext', 'chev')}</a>`).join('')}</div>
      <button class="btn mt" data-meet>Подтвердить встречу · +8</button></div>`; },
    hist: () => `<div class="ey">Баланс</div><div class="h1 mts">${st.pts} <span class="mut" style="font-size:.4em;letter-spacing:0">баллов</span></div>
      <div class="lst mt">${D.hist.map(x => `<div class="li"><span class="b"><b>${x.n}</b><small>${x.d}</small></span><span class="pt">+${x.p}</span></div>`).join('')}</div>
      <div class="card mt"><div class="ey">Бонусы</div><div class="lst mts"><div class="li"><span class="b"><b>Комплимент на двоих у бара</b><small>За обмен кодами на вечере</small></span><span class="chip ac">50</span></div><div class="li"><span class="b"><b>Проход без очереди</b><small>Статус «Ядро»</small></span><span class="chip">120</span></div></div></div>`,
    visits: () => `<div class="ey">История визитов</div><div class="h1 mts">${D.me.visits}</div>
      <div class="lst mt"><div class="li"><span class="av">${art(A(3), 21, { still: 1 })}</span><span class="b"><b>Первая волна</b><small>Кочевники · 18 дек · вход 22:14</small></span><span class="pt">+23</span></div><div class="li"><span class="av">${art(A(5), 42, { still: 1 })}</span><span class="b"><b>Тихий двор</b><small>Двор на Яузе · 4 дек · вход 21:40</small></span><span class="pt">+23</span></div></div>
      <div class="card mt"><div class="sm">Ещё 1 визит – и откроется статус «Ядро» и приглашение для друга.</div><div class="lvl">${[1, 2, 3].map(i => `<i class="${i <= 2 ? 'on' : ''}"></i>`).join('')}</div></div>`,
    tickets: () => `<div class="ey">Мои билеты</div><h2 class="h2 mts">Активный</h2>
      <div class="pass mt">${artBox(A(3), 21)}<div class="hx top2"><span class="ey" style="color:inherit;opacity:.7">${D.events[0].d}</span><span class="chip ac">${D.events[0].time}</span></div><div><div class="code" style="font-size:26px">${D.events[0].t}</div><div class="xs" style="color:inherit;opacity:.7">${D.events[0].place} · вход по списку</div></div><span class="qb" data-sheet="qr">${ico('qr')}Показать билет</span></div>`
  };
  const sub = { ev: 1, ar: 1, hist: 1, visits: 1, tickets: 1 };
  const sheets = {
    qr: () => `<div class="grab"></div><div style="text-align:center"><div class="ey">Личный код · обновится через 0:48</div><div class="h3 mts">${D.me.code}</div><div class="qrbox">${qr(42)}</div><p class="xs mt">Покажи на входе или другому гостю, чтобы обменяться кодами</p><button class="btn gh mt" data-close>Готово</button></div>`,
    scan: () => `<div class="grab"></div><div class="ey">Обмен кодами</div><div class="h3 mts">Наведи на код гостя</div><div class="scan">${art(A(0), 99, { blur: 50 })}<i class="fr"></i><i class="ln2"></i></div><button class="btn mt" data-scan>Имитировать скан · демо</button>`,
    arlink: () => { const a = D.artists[st.ar || 0]; return `<div class="grab"></div><div style="text-align:center"><div class="ey">Ссылка на артиста · демо</div><div class="h3 mts">${a.n}</div><div class="qrbox">${qr(70 + (st.ar || 0))}</div>
      <div class="urlbox mt">${ico('link')}<span>${arUrl(a)}</span></div>
      <p class="xs mt">Гость открывает ссылку – профиль ${a.n} сразу внутри KRUG. Артист ставит её в шапку соцсетей и на афишу.</p>
      <div class="row2 mt"><button class="btn" data-copy="${arUrl(a)}">${ico('copy')}Скопировать</button><button class="btn gh" data-share>${ico('send')}Поделиться</button></div></div>`; },
    staff: () => `<div class="grab"></div><div class="ey">Сотрудник входа · демо</div><div class="h3 mts">Отметка на площадке</div><div class="lst mt">${D.stages.map((s, i) => `<button class="li" data-stage="${i}"><span class="b"><b>${s.n}</b><small>${s.t} · ${s.s}</small></span><span class="pt">${st.done[i] ? '✓' : '+' + s.p}</span></button>`).join('')}</div>`
  };
  function render() {
    let body;
    if (st.scr === 'load' || st.scr === 'intro') body = sbar + (st.scr === 'intro' ? tg() : '') + pages[st.scr]();
    else {
      const key = st.scr === 'tab' ? st.tab : st.scr;
      body = `${bgart}${sbar}${tg()}<div class="scr ${sub[key] ? 'notabs' : ''}">${pages[key]()}</div>${sub[key] ? `<button class="back" data-back>${ico('back')}</button>` : tabs()}`;
    }
    screen.innerHTML = `<div class="app">${body}</div>`;
    const sc = $('.scr', screen); if (sc) sc.firstElementChild && sc.classList.add('pop');
  }
  function openSheet(k) { const d = document.createElement('div'); d.innerHTML = `<div class="dim" data-close></div><div class="sheet">${sheets[k]()}</div>`; d.className = 'sh'; screen.appendChild(d); }
  function closeSheet() { screen.querySelectorAll('.sh').forEach(x => x.remove()); }
  let hist = [];
  screen.addEventListener('click', (e) => {
    const t = e.target.closest('button,a[data-ext],[data-close],[data-sheet],[data-ev]'); if (!t) return;
    const d = t.dataset;
    if ('close' in d) return closeSheet();
    if (d.sheet) { closeSheet(); return openSheet(d.sheet); }
    if (d.tab) { closeSheet(); st.scr = 'tab'; st.tab = d.tab; hist = []; return render(); }
    if (d.go) { if (d.go === 'home') { st.scr = 'tab'; st.tab = 'home'; return render(); } hist.push([st.scr, st.ev, st.ar]); st.scr = d.go; return render(); }
    if (d.ev !== undefined) { hist.push([st.scr, st.ev, st.ar]); st.scr = 'ev'; st.ev = +d.ev; return render(); }
    if (d.ar !== undefined) { closeSheet(); hist.push([st.scr, st.ev, st.ar]); st.scr = 'ar'; st.ar = +d.ar; return render(); }
    if ('back' in d) { const p = hist.pop() || ['tab']; [st.scr, st.ev, st.ar] = p; return render(); }
    if ('tog' in d) { t.setAttribute('aria-pressed', t.getAttribute('aria-pressed') !== 'true'); return; }
    if ('stage' in d) { const i = d.stage !== '' ? +d.stage : [0, 1, 2, 3].find(k => !st.done[k]); if (i === undefined || st.done[i]) { closeSheet(); return toast('Все этапы уже засчитаны'); } st.done[i] = true; st.pts += D.stages[i].p; closeSheet(); if (st.scr === 'ev') render(); return toast(D.stages[i].n + ' засчитан', D.stages[i].p); }
    if ('scan' in d) { closeSheet(); return toast('Лера теперь в твоём круге', 4); }
    if (d.copy) { try { navigator.clipboard.writeText('https://' + d.copy); } catch (_) {} closeSheet(); return toast('Ссылка скопирована'); }
    if ('share' in d) { closeSheet(); return toast('Откроется выбор чата в Telegram · демо'); }
    if (d.ext) { e.preventDefault(); return toast(d.ext + ' откроется в новом окне · демо'); }
    if ('meet' in d) { st.pts += 8; t.disabled = true; t.textContent = 'Встреча записана'; return toast('Бонус от артиста: «Спасибо, что поймал волну!»', 8); }
  });
  render();
  let skip = false;
  setTimeout(() => { if (!skip) { st.scr = 'intro'; render(); } }, 1900);
  return { go: (s, x) => { skip = true; Object.assign(st, x || {}); st.scr = s; render(); } };
}

/* ============================ BOT ============================ */
function Bot(root) {
  const B = K.bot || {};
  const now = ['21:58', '22:00', '22:01', '22:14', '22:15', '23:02', '23:03', '01:40'];
  root.innerHTML = `<div class="bot"><div class="sb"><span>22:41</span><i class="isl"></i><span class="ic"><svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1"/></svg><b></b></span></div>
   <div class="hd"><span class="av">${MARK}</span><span class="b"><b>${K.word || 'KRUG'}</b><small>бот · онлайн</small></span>${ico('menu')}</div>
   <div class="pat"></div><div class="msgs"></div>
   <div class="ft"><span class="mb">${ico('circle')}Открыть</span><span class="in">Сообщение</span><span class="snd">${ico('send')}</span></div></div>`;
  const box = $('.msgs', root);
  const add = (html) => { const d = document.createElement('div'); d.innerHTML = html; const el = d.firstElementChild; el.classList.add('pop'); box.appendChild(el); box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' }); return el; };
  let ti = 0; const tm = () => now[Math.min(ti++, now.length - 1)];
  const say = (txt) => add(`<div class="msg in">${txt}<time>${tm()}</time></div>`);
  const me = (txt) => add(`<div class="msg me">${esc(txt)}<time>${tm()}</time></div>`);
  const kb = (btns, two) => add(`<div class="kb ${two ? 'two' : ''}">${btns.map(([l, k, p]) => `<button data-k="${k}" class="${p ? 'pri' : ''}">${l}</button>`).join('')}</div>`);
  const typing = (ms = 700) => new Promise(r => { const t = add(`<div class="typing"><i></i><i></i><i></i></div>`); setTimeout(() => { t.remove(); r(); }, ms); });
  const e = D.events[0];
  const flow = {
    start: async () => {
      add(`<div class="date">18 декабря</div>`);
      await typing(500);
      add(`<div class="msg in cd"><div class="cv">${artBox(A(0), 5)}<span class="ov">${B.ov || 'Пятница<br>в <em>круге</em>'}</span></div><div class="in2"><b>${e.t} · ${e.place}</b>${B.lead || 'Одна карточка на весь вечер. Подтверди участие, покажи QR на входе и копи баллы прямо здесь.'}<time>${tm()}</time></div></div>`);
      kb([['Встать в круг', 'join', 1], ['Уже в кругу', 'in']], true);
    },
    join: async () => { me('Встать в круг'); await typing(); say(`Готово, ${D.me.name}. Ты в списке на «${e.t}».\nВход с ${e.time}, ${e.place}. За вход – 11 баллов.`); kb([['Показать пропуск', 'pass', 1], ['Маршрут вечера', 'route'], ['Лайнап', 'line']]); },
    in: async () => { me('Уже в кругу'); await typing(); say(`С возвращением, ${D.me.name}. У тебя ${D.me.pts} баллов и ${D.me.visits} визита. Статус «${D.me.level}».`); kb([['Показать пропуск', 'pass', 1], ['Маршрут вечера', 'route'], ['Лайнап', 'line']]); },
    pass: async () => { me('Показать пропуск'); await typing(500); add(`<div class="msg in cd"><div class="qrs">${qr(42)}</div><div class="in2"><b>${D.me.code}</b>Покажи сотруднику на входе. Код обновится через 0:48.<time>${tm()}</time></div></div>`); kb([['Я внутри · демо', 'inside', 1]]); },
    route: async () => { me('Маршрут вечера'); await typing(); say(D.stages.map(s => `${s.t}  ${s.n}  +${s.p}`).join('\n') + `\n\nОтмечай этапы – сотрудник сканирует твой QR.`); kb([['Показать пропуск', 'pass', 1], ['Лайнап', 'line']], true); },
    line: async () => { me('Лайнап'); await typing(); add(`<div class="msg in cd"><div class="cv">${artBox(A(1), 9)}<span class="ov">${e.lineup.join('<br>')}</span></div><div class="in2">22:30 лайв Миры Ноль, в полночь винил Савы. Напомнить за 15 минут?<time>${tm()}</time></div></div>`); kb([['Напомнить о Саве', 'remind', 1], ['Показать пропуск', 'pass']], true); },
    remind: async () => { me('Напомнить о Саве'); await typing(); say('Напомню в 23:45. Встреча с артистом даст +8 баллов.'); kb([['Показать пропуск', 'pass', 1]]); },
    inside: async () => { me('Я внутри'); await typing(); say(`Вход засчитан · +11\nБаланс ${D.me.pts + 11}.\n\nПознакомился с кем-то? Обменяйтесь личными кодами – оба получите +4 и комплимент на двоих у бара.`); kb([['Обменяться кодами', 'swap', 1], ['Встреча с артистом', 'meet']], true); },
    swap: async () => { me('Обменяться кодами'); await typing(900); say('Лера подтвердила. Вы в круге друг у друга · +4\nПокажите бармену этот код вместе:'); add(`<div class="msg in"><b style="font-size:22px;letter-spacing:.12em">BAR·2X·718</b>\nКомплимент на двоих до 01:30<time>${tm()}</time></div>`); kb([['Встреча с артистом', 'meet', 1], ['Итоги вечера', 'end']], true); },
    meet: async () => { me('Встреча с артистом'); await typing(); say('Отсканируй QR Савы у пульта.\n\nСава: «Спасибо, что поймал со мной одну волну!» · +8'); kb([['Ссылка на Саву', 'arl', 1], ['Итоги вечера', 'end']], true); },
    arl: async () => { me('Ссылка на Саву'); await typing(600); const a = D.artists[1]; add(`<div class="msg in cd"><div class="cv">${artBox(A(1), 61)}<span class="ov">${a.n}</span></div><div class="in2"><b>${a.g}</b>Профиль артиста в KRUG – сохрани или перешли друзьям:\n<a class="tl" href="#">${arUrl(a)}</a>\nTelegram: <a class="tl" href="#">@${a.h}</a><time>${tm()}</time></div></div>`); kb([['Слушать Саву', 'listen'], ['Переслать другу', 'fwd'], ['Итоги вечера', 'end', 1]]); },
    listen: async () => { me('Слушать Саву'); await typing(500); say('Яндекс Музыка: music.yandex.ru/sava\nSoundCloud: soundcloud.com/sava\n\nСсылки демо.'); kb([['Итоги вечера', 'end', 1]]); },
    fwd: async () => { me('Переслать другу'); await typing(500); say('Выбери чат – друг получит карточку Савы и +2 балла тебе, когда откроет. Демо.'); kb([['Итоги вечера', 'end', 1]]); },
    end: async () => { me('Итоги вечера'); await typing(900); add(`<div class="msg in cd"><div class="cv">${artBox(A(2), 13)}<span class="ov">${B.end || 'Ты <em>в кругу</em>'}</span></div><div class="in2"><b>+23 за вечер</b>Вход, встреча с артистом и обмен кодами. Ещё один визит – и откроется «Ядро».<time>${tm()}</time></div></div>`); kb([['Начать заново', 'reset']]); },
    reset: () => { box.innerHTML = ''; ti = 0; flow.start(); }
  };
  root.addEventListener('click', (ev) => { const b = ev.target.closest('.kb button'); if (!b) return; b.parentElement.querySelectorAll('button').forEach(x => x.disabled = true); flow[b.dataset.k] && flow[b.dataset.k](); });
  flow.start();
}

/* ============================ PAGE ============================ */
function page() {
  document.title = `KRUG ${String(K.n).padStart(2, '0')} · ${K.name}`;
  const b = document.body;
  b.dataset.l = K.layout || 'base';
  const tot = K.total || 40, prev = ((K.n - 2 + tot) % tot) + 1, next = (K.n % tot) + 1, pad = (x) => String(x).padStart(2, '0');
  b.innerHTML = `<header class="top"><a class="brand" href="../">${MARK}<span>KRUG</span></a><span class="crumb">${K.set || ''}</span><span class="sp"></span>
   <nav class="nav"><a href="${pad(prev)}.html" aria-label="Назад">←</a><a href="../">Все ${tot}</a><a href="${pad(next)}.html" aria-label="Дальше">→</a></nav></header>
   <main class="wrap"><section class="info"><div class="num">${pad(K.n)} / ${tot}</div><h1>${K.name}</h1><p>${K.idea || ''}</p>
   <dl><div><dt>Палитра</dt><dd class="sw">${(K.sw || []).map(c => `<i style="background:${c}"></i>`).join('')}</dd></div><div><dt>Шрифт</dt><dd>${K.fontname || 'Roboto'}</dd></div><div><dt>Основа</dt><dd>${K.ref || ''}</dd></div></dl>
   <p class="hint">Оба экрана живые: жми кнопки, открывай события, артистов, QR и историю баллов. Данные демо.</p></section>
   <div class="seg"><button aria-pressed="true" data-s="app">Mini App</button><button aria-pressed="false" data-s="bot">Бот</button></div>
   <div class="dev dapp"><span>Mini App</span><div class="phone"><div class="screen" id="app"></div></div></div>
   <div class="dev dbot"><span>Бот в Telegram</span><div class="phone"><div class="screen" id="bot"></div></div></div></main>`;
  b.dataset.show = 'app';
  b.querySelector('.seg').addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; b.dataset.show = t.dataset.s; b.querySelectorAll('.seg button').forEach(x => x.setAttribute('aria-pressed', x === t)); });
  const app = App($('#app')); Bot($('#bot'));
  const q = new URLSearchParams(location.search);
  if (q.get('s')) { const [s, x] = q.get('s').split(':'); setTimeout(() => app.go(s === 'tab' ? 'tab' : s, s === 'tab' ? { tab: x } : s === 'ev' ? { ev: +x } : s === 'ar' ? { ar: +x } : {}), 50); }
  addEventListener('keydown', e => { if (e.key === 'ArrowLeft') location.href = pad(prev) + '.html'; if (e.key === 'ArrowRight') location.href = pad(next) + '.html'; });
}
window.KRUG = { art, qr, page, MARK };
if (K.n) document.readyState === 'loading' ? addEventListener('DOMContentLoaded', page) : page();
})();
