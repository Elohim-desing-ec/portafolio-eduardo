// Nav: fondo al hacer scroll
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Menú móvil
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  burger.classList.remove('open');
  navLinks.classList.remove('open');
}));

// Animación al aparecer
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Contadores
const countIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / 1600, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countIO.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach(c => countIO.observe(c));

// Tarjetas de proyectos: se encogen un poco al quedar debajo de la siguiente
const cards = [...document.querySelectorAll('.stack .card')];
const shrink = () => {
  cards.forEach((card, i) => {
    const next = cards[i + 1];
    if (!next) return;
    const overlap = card.getBoundingClientRect().bottom - next.getBoundingClientRect().top;
    const p = Math.max(0, Math.min(overlap / card.offsetHeight, 1));
    card.style.transform = `scale(${1 - p * 0.06})`;
    card.style.filter = `brightness(${1 - p * 0.45})`;
  });
};
window.addEventListener('scroll', shrink, { passive: true });
shrink();

// Año del footer
document.getElementById('year').textContent = new Date().getFullYear();

// Timecode del visor de cámara
const tc = document.getElementById('timecode');
if (tc) {
  const t0 = performance.now();
  const pad = n => String(n).padStart(2, '0');
  setInterval(() => {
    const s = (performance.now() - t0) / 1000;
    tc.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(Math.floor(s) % 60)}:${pad(Math.floor((s % 1) * 24))}`;
  }, 1000 / 24);
}
