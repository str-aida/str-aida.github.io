// Avatar: si existe assets/avatar.webm o assets/avatar.mp4 se muestra el video;
// si no, queda la ilustración del escritorio.
(function () {
  const stage = document.querySelector('.hero-stage');
  const video = document.getElementById('avatar');
  if (!video) return;
  const hero = document.querySelector('.hero');
  const btn = document.getElementById('sound');
  const show = () => {
    stage.classList.add('has-video');
    hero.classList.add('has-video');
    video.play().catch(() => {});
  };
  // El autoplay arranca sin sonido (los navegadores lo exigen). El botón lo activa.
  // Saludo con sonido: suena UNA vez desde el principio; al terminar vuelve al loop silencioso.
  const backToSilentLoop = () => {
    video.muted = true;
    video.loop = true;
    video.play().catch(() => {});
    btn.textContent = '🔊 Escuchá mi saludo';
    btn.setAttribute('aria-pressed', 'false');
  };
  const toggleSound = () => {
    btn.classList.add('used');
    if (!video.muted) { backToSilentLoop(); return; }
    video.loop = false;
    video.muted = false;
    video.volume = 1;
    video.currentTime = 0;
    video.play().catch(() => {});
    btn.textContent = '🔇 Silenciar';
    btn.setAttribute('aria-pressed', 'true');
  };
  video.addEventListener('ended', backToSilentLoop);
  btn.addEventListener('click', toggleSound);
  // Tocar el video también activa o silencia el sonido.
  video.addEventListener('click', toggleSound);
  if (video.readyState >= 2) show();
  else video.addEventListener('loadeddata', show);
  const sources = video.querySelectorAll('source');
  const last = sources[sources.length - 1];
  if (last) last.addEventListener('error', () => { stage.classList.remove('has-video'); hero.classList.remove('has-video'); });
})();

// Foto: si assets/foto.jpg no existe, se ve la inicial.
(function () {
  const img = document.getElementById('foto');
  if (!img) return;
  img.addEventListener('error', () => { img.style.display = 'none'; });
})();

// Barra de navegación sólida al hacer scroll.
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('solid', window.scrollY > window.innerHeight * 0.6);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Aparición de secciones al hacer scroll.
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

document.getElementById('year').textContent = new Date().getFullYear();

// Pestañas de "Gestia en acción".
document.querySelectorAll('.tabs [role="tab"]').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tabs [role="tab"]').forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  });
});
