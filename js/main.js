const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ---------- Menú pantalla completa ---------- */
const menu = document.getElementById('menu');
const menuBtn = document.getElementById('menuBtn');
const menuLabel = menuBtn.querySelector('.mb-label');
const setMenu = open => {
  menu.classList.toggle('open', open);
  menu.setAttribute('aria-hidden', !open);
  menuBtn.setAttribute('aria-expanded', open);
  menuLabel.textContent = open ? 'Cerrar' : 'Menú';
  document.body.style.overflow = open ? 'hidden' : '';
  document.body.classList.toggle('menu-open', open);
};
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* ---------- Reloj de Milagro (Ecuador) ---------- */
const clock = document.getElementById('clock');
const fmt = new Intl.DateTimeFormat('es-EC', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Guayaquil' });
const tickClock = () => { clock.textContent = fmt.format(new Date()); };
tickClock();
setInterval(tickClock, 15000);

/* ---------- Hero: zoom dentro del nombre al hacer scroll ---------- */
const hero = document.querySelector('.hero');
const heroName = document.getElementById('heroName');
const heroPhoto = document.querySelector('.hero-photo');
const heroFog = document.querySelector('.hero-fog');
const heroBlack = document.getElementById('heroBlack');
const manifesto = document.getElementById('manifesto');
const target = heroName.querySelector('.zoom-target');

// el zoom apunta al trazo de la "l" para que la pantalla se vuelva negra
const setOrigin = () => {
  heroName.style.transform = '';
  const n = heroName.getBoundingClientRect();
  const t = target.getBoundingClientRect();
  const x = t.left + t.width * 0.5 - n.left;
  const y = t.top + t.height * 0.55 - n.top;
  heroName.style.transformOrigin = `${x}px ${y}px`;
};

const topBar = document.getElementById('top');
const darkZones = document.querySelectorAll('.church, .footer');
let ticking = false;
let lastP = -1;
let idleT = 0;
const isMobile = () => window.innerWidth <= 960 || (window.innerWidth <= 1100 && window.innerHeight > window.innerWidth);
const renderHero = () => {
  ticking = false;
  const r = hero.getBoundingClientRect();
  const p = clamp(-r.top / (r.height - window.innerHeight));
  const heroVisible = r.bottom > 0;
  if (heroVisible && p !== lastP) {
    lastP = p;
    const mobile = isMobile();
    if (!reduceMotion) {
      const z = clamp(p / 0.45);
      if (p === 0) {
        // arriba del todo: sin transformaciones, para que el navegador vuelva a dibujar todo nítido
        heroName.style.transform = '';
        heroName.style.opacity = '';
      } else if (mobile) {
        // celular: el nombre sube y se desvanece (sin zoom gigante, que en celular va lento)
        heroName.style.transform = `translate3d(0,${(-z * 70).toFixed(1)}px,0) scale(${(1 + z * 0.08).toFixed(3)})`;
        heroName.style.opacity = (1 - clamp((z - 0.35) / 0.5)).toFixed(3);
      } else {
        // computadora: zoom dentro de la "l", máx. 4x (más grande crea capas que la tarjeta gráfica no alcanza a dibujar)
        heroName.style.transform = `scale(${(1 + z * z * 3).toFixed(3)})`;
        heroName.style.opacity = '';
      }
      heroPhoto.style.transform = `translate3d(${mobile ? -50 : -38}%,0,0) scale(${(1 + z * (mobile ? 0.06 : 0.1)).toFixed(3)})`;
      heroPhoto.style.opacity = (1 - clamp((z - 0.25) / 0.45)).toFixed(3);
      if (heroFog) heroFog.style.opacity = (1 - clamp(z / 0.3)).toFixed(3);
      // capas aceleradas solo mientras se mueve; al detenerse se quitan y todo se redibuja nítido
      hero.classList.add('moving');
      clearTimeout(idleT);
      idleT = setTimeout(() => hero.classList.remove('moving'), 220);
    }
    heroBlack.style.opacity = clamp((p - 0.2) / 0.22).toFixed(3);
    const m = clamp((p - 0.46) / 0.2);
    manifesto.style.opacity = m.toFixed(3);
    manifesto.style.transform = reduceMotion ? 'none' : `translate3d(0,${((1 - m) * 40).toFixed(1)}px,0)`;
  }
  // barra superior en claro cuando pasa sobre zonas negras
  const overDark = (r.bottom > 40 && p > 0.4) || [...darkZones].some(z => { const b = z.getBoundingClientRect(); return b.top < 40 && b.bottom > 40; });
  if (topBar.classList.contains('on-dark') !== overDark) topBar.classList.toggle('on-dark', overDark);
};
const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(renderHero); } };
window.addEventListener('scroll', onScroll, { passive: true });
// en celular la barra del navegador cambia el alto al hacer scroll: solo recalculamos si cambia el ancho
let lastW = window.innerWidth;
window.addEventListener('resize', () => {
  if (window.innerWidth === lastW) return;
  lastW = window.innerWidth;
  setOrigin(); lastP = -1; renderHero();
});
document.fonts.ready.then(() => { setOrigin(); lastP = -1; renderHero(); });
setOrigin();
renderHero();

/* ---------- Aparición al hacer scroll ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal, .work').forEach(el => io.observe(el));

/* ---------- Contadores tipo odómetro ---------- */
document.querySelectorAll('[data-odo]').forEach(el => {
  const digits = String(el.dataset.odo).split('');
  el.textContent = '';
  el.setAttribute('aria-label', el.dataset.odo + (el.dataset.suffix || ''));
  digits.forEach((d, i) => {
    const col = document.createElement('span');
    col.className = 'odo-col';
    col.setAttribute('aria-hidden', 'true');
    const strip = document.createElement('span');
    strip.className = 'odo-strip';
    // dos vueltas de 0–9 para que ruede más
    for (let k = 0; k < 20; k++) strip.insertAdjacentHTML('beforeend', `<span>${k % 10}</span>`);
    strip.dataset.to = 10 + Number(d);
    strip.style.transitionDelay = `${i * 0.12}s`;
    col.appendChild(strip);
    el.appendChild(col);
  });
  if (el.dataset.suffix) {
    const s = document.createElement('span');
    s.textContent = el.dataset.suffix;
    s.setAttribute('aria-hidden', 'true');
    el.appendChild(s);
  }
});
const odoIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll('.odo-strip').forEach(s => { s.style.transform = `translateY(-${s.dataset.to}em)`; });
    odoIO.unobserve(e.target);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-odo]').forEach(el => odoIO.observe(el));

/* ---------- Enlaces "Ver tarifas" abren la pestaña de precios correcta ---------- */
document.querySelectorAll('[data-goto-tab]').forEach(a => a.addEventListener('click', () => {
  const btn = document.querySelector(`#priceTabs button[data-tab="${a.dataset.gotoTab}"]`);
  if (btn) btn.click();
}));

/* ---------- Año del footer ---------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Galería de bodas: visor a pantalla completa ---------- */
(() => {
  const lb = document.getElementById('lightbox');
  if (!lb || !document.querySelector('.g-item')) return;
  let items = [];  // fotos de la galería que se abrió
  const img = document.getElementById('lbImg');
  const count = document.getElementById('lbCount');
  let i = 0, lastFocus = null, touchX = null;

  const show = n => {
    i = (n + items.length) % items.length;
    const src = items[i].querySelector('img');
    img.classList.add('loading');
    img.onload = () => img.classList.remove('loading');
    img.src = src.src; img.alt = src.alt;
    count.textContent = `${String(i + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    // precarga la siguiente
    new Image().src = items[(i + 1) % items.length].querySelector('img').src;
  };
  const open = n => {
    lastFocus = document.activeElement;
    show(n);
    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add('open'));
    document.body.style.overflow = 'hidden';
    lb.querySelector('.lb-close').focus();
  };
  const close = () => {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { lb.hidden = true; }, 300);
    if (lastFocus) lastFocus.focus();
  };

  document.querySelectorAll('.g-grid').forEach(grid => {
    const group = [...grid.querySelectorAll('.g-item')];
    group.forEach((b, n) => b.addEventListener('click', () => { items = group; open(n); }));
  });
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', () => show(i - 1));
  lb.querySelector('.lb-next').addEventListener('click', () => show(i + 1));
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-fig')) close(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(i + 1);
    if (e.key === 'ArrowLeft') show(i - 1);
  });
  lb.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(dx < 0 ? i + 1 : i - 1);
    touchX = null;
  });
})();

/* ---------- Botón flotante de WhatsApp: aparece al bajar ---------- */
(() => {
  const wa = document.getElementById('waFloat');
  if (!wa) return;
  let t = false;
  const upd = () => { t = false; wa.classList.toggle('show', window.scrollY > window.innerHeight * 0.6); };
  window.addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(upd); } }, { passive: true });
  upd();
})();
