const $ = s => document.querySelector(s);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const EN = {
  nav_tapes: 'Translations', nav_about: 'About',
  tag: 'Fan translations into Russian',
  tapes: 'Our translations', pick: 'Pick a tape',
  about: 'About us',
  about_text: 'Red-Purple Lagoon is a Russian-speaking fan group. We translate all kinds of projects into Russian.',
  vk: 'VK',
  foot: 'A fan project. Doki Doki Literature Club and the mods belong to their authors.',
  ep: 'Ep.', pick_ep: 'Episode', later: 'Download links will appear later', dl: 'Download', google: 'Google Drive', yandex: 'Yandex Disk', orig: 'Original',
  prev: '◄◄ Prev', next: 'Next ►►', eject: '▲ Close',
  nosig: 'No signal', soon: 'Soon', by: 'Mod author: '
};
const RU = {ep: 'Эп.', pick_ep: 'Эпизод', dl: 'Скачать', google: 'Google Диск', yandex: 'Яндекс Диск', soon: 'Скоро', by: 'Автор мода: '};
document.querySelectorAll('[data-t]').forEach(e => RU[e.dataset.t] = e.textContent);
const keep = (k, v) => { try { if (v === undefined) return localStorage[k]; localStorage[k] = v; } catch {} };

let lang = keep('rpl-lang') || (/^(ru|uk|be|kk)/i.test(navigator.language) ? 'ru' : 'en');
let fx = keep('rpl-fx') !== 'off';
let cur = -1, ep = 0;
const t = k => (lang === 'ru' ? RU : EN)[k];

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}
const sub = m => m.sub ? (typeof m.sub === 'string' ? m.sub : m.sub[lang]) : '';
function files(m) {
  if (!m.files) return [];
  return [el('h4', '', t('dl')), ...m.files.map(f => {
    const name = typeof f.os === 'string' ? f.os : f.os[lang];
    const r = el('div', 'file');
    r.append(el('span', '', name));
    for (const k of ['google', 'yandex']) {
      const a = el('a', 'btn', t(k));
      a.href = f[k]; a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', name + ', ' + t(k));
      r.append(a);
    }
    return r;
  })];
}
function tape(m, i) {
  const b = el(m ? 'button' : 'div', m ? 'tape' : 'tape soon');
  const l = el('span', 'label');
  l.append(el('b', '', m ? m.title : t('soon')));
  if (m && sub(m)) l.append(el('small', '', sub(m)));
  const w = el('span', 'window');
  w.append(el('i', 'reel'), el('i', 'reel'));
  b.append(l, w);
  if (m) {
    b.style.setProperty('--c', m.color);
    b.append(el('span', 'year', m.year));
    if (m.episodes) b.classList.add('trio');
    b.onclick = () => { location.hash = m.id; };
  }
  return b;
}
function shelf() {
  $('#shelf').replaceChildren(...MODS.map(tape), ...Array.from({length: (3 - MODS.length % 3) % 3}, () => tape()));
}
function noise(c, x, strong) {
  const d = x.createImageData(c.width, c.height);
  for (let i = 0; i < d.data.length; i += 4) {
    const v = Math.random() * (strong ? 220 : 255);
    d.data[i] = v; d.data[i + 1] = strong ? v * .82 : v; d.data[i + 2] = v; d.data[i + 3] = 255;
  }
  x.putImageData(d, 0, 0);
}
const snow = $('#snow'), sx = snow.getContext('2d');
function burst() {
  if (still || !fx) return;
  snow.classList.add('on');
  const end = performance.now() + 420;
  (function f() {
    noise(snow, sx, true);
    if (performance.now() < end) setTimeout(f, 50); else snow.classList.remove('on');
  })();
}
const tv = $('#tv');
const dc = $('#dead'), dx = dc.getContext('2d');
function episodes(m) {
  if (!m.episodes) return [];
  return m.episodes.map((e, i) => {
    const b = el('button', e.files ? 'ep' : 'ep empty');
    b.append(el('b', '', `${t('ep')} ${i + 1}`), el('i', 'reel'), el('i', 'reel'));
    b.setAttribute('aria-label', `${t('pick_ep')} ${i + 1}`);
    b.setAttribute('aria-pressed', i === ep);
    b.onclick = () => { location.hash = i ? `${m.id}-${i + 1}` : m.id; };
    return b;
  });
}
function show(i, n) {
  const m = MODS[i], s = m[lang], changed = i !== cur, flip = changed || n !== ep;
  cur = i; ep = n;
  const src = m.episodes ? m.episodes[n] : m;
  const back = $('#tv-eps').contains(document.activeElement);
  $('#tv-eps').replaceChildren(...episodes(m));
  $('#tv-eps').style.display = m.episodes ? '' : 'none';
  $('#tv-eps').style.setProperty('--c', m.color);
  $('#tv-title').textContent = m.title;
  $('#tv-full').textContent = s.full || sub(m);
  $('#tv-status').textContent = s.status;
  $('#tv-text').replaceChildren(...s.text.map(x => el('p', '', x)));
  $('#tv-by').textContent = t('by') + m.author;
  $('#tv-year').textContent = m.year;
  const im = $('#tv-img');
  const dead = !src.files;
  im.style.display = dead ? 'none' : '';
  if (!dead) { im.className = m.fit; im.src = m.img; }
  $('#nosig').classList.toggle('on', dead);
  if (dead) noise(dc, dx, true);
  $('#tv-mode').textContent = dead ? 'STOP ■' : 'PLAY ►';
  $('#tv-year').style.display = dead && m.episodes ? 'none' : '';
  $('#tv-files').replaceChildren(...files(src));
  $('#tv-later').style.display = src.later ? '' : 'none';
  for (const [id, url] of [['#tv-orig', m.original]]) {
    $(id).hidden = !url; $(id).style.display = url ? '' : 'none';
    if (url) $(id).href = url; else $(id).removeAttribute('href');
  }
  if (flip) burst();
  if (!tv.open) { tv.showModal(); document.documentElement.style.overflow = 'hidden'; }
  if (changed) { tv.scrollTop = 0; $('#tv-title').focus({preventScroll: true}); }
  else if (back) $('#tv-eps').children[ep]?.focus({preventScroll: true});
}
const go = d => { location.hash = MODS[(cur + d + MODS.length) % MODS.length].id; };
$('#prev').onclick = () => go(-1);
$('#next').onclick = () => go(1);
$('#eject').onclick = () => tv.close();
tv.onclick = e => { if (e.target === tv) tv.close(); };
tv.onkeydown = e => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); };
tv.onclose = () => {
  document.documentElement.style.overflow = '';
  const i = cur; cur = -1; ep = 0;
  history.replaceState(null, '', location.pathname + location.search);
  document.querySelectorAll('button.tape')[i]?.focus({preventScroll: true});
};
function route() {
  const h = location.hash.slice(1);
  const i = MODS.findIndex(m => m.id === h || (m.episodes || []).some((_, k) => `${m.id}-${k + 1}` === h));
  if (i >= 0) show(i, h === MODS[i].id ? 0 : +h.slice(MODS[i].id.length + 1) - 1); else if (tv.open) tv.close();
}
addEventListener('hashchange', route);

function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  $('#lang').textContent = l === 'ru' ? 'EN' : 'RU';
  shelf();
  if (tv.open) show(cur, ep);
}
$('#lang').onclick = () => { setLang(lang === 'ru' ? 'en' : 'ru'); keep('rpl-lang', lang); };
function setFx(v) {
  fx = v;
  document.documentElement.classList.toggle('plain', !v);
  $('#fx').setAttribute('aria-pressed', v);
}
$('#fx').onclick = () => { setFx(!fx); keep('rpl-fx', fx ? 'on' : 'off'); };

$('#water').append(...Array.from({length: 16}, (_, i) => {
  const e = el('i'), k = i / 15;
  e.style.cssText = `top:${4 + k * 88}%;width:${62 - k * 34 + Math.random() * 12}vw;opacity:${.85 - k * .65};--c:${i % 2 ? '#b312ff' : '#ff1f5d'};animation-delay:-${(Math.random() * 4).toFixed(2)}s`;
  return e;
}));
const nc = $('#noise'), nx = nc.getContext('2d'), t0 = Date.now();
if (!still) setInterval(() => { if (!fx || document.hidden) return; noise(nc, nx); if (tv.open && $('#nosig').classList.contains('on')) noise(dc, dx, true); }, 90);
setInterval(() => {
  const s = Math.floor((Date.now() - t0) / 1000), p = n => String(n).padStart(2, '0');
  $('#count').textContent = `${Math.floor(s / 3600)}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`;
}, 1000);
setFx(fx);
setLang(lang === 'en' ? 'en' : 'ru');
route();
