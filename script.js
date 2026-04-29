/* ═══════════════════════════════════════════════════════════
   VÉRTEBRA – Scripts
   ═══════════════════════════════════════════════════════════ */

const WA_URL = "https://api.whatsapp.com/send?phone=5591983845715&text=Oi+Dr.+Cleane,+gostaria+de+agendar+uma+consulta.&utm_source=MarqueUmaConsulta&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGn7JCWRErA3f8bcU67HsrvizC_ePI49ffqIduiPlKaQs_DqDIfydyyNQ-2Sos_aem_XJ-PUZki2RX4AbwalkPtYg";

// ── Navbar scroll effect (account for top-bar)
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Hamburger menu
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── Active nav link on scroll
const sections = document.querySelectorAll('section[id], div[id]');
const navItems = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ── Hero carousel
(function () {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  let current = 0;
  let timer;

  function goTo(idx) {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
  }

  function start() {
    timer = setInterval(() => goTo(current + 1), 5000);
  }
  function reset() {
    clearInterval(timer);
    start();
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goTo(parseInt(dot.dataset.idx, 10));
      reset();
    });
  });

  // Touch swipe support on hero
  let touchStart = 0;
  const heroEl = document.getElementById('hero');
  heroEl?.addEventListener('touchstart', e => { touchStart = e.touches[0].clientX; }, { passive: true });
  heroEl?.addEventListener('touchend', e => {
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { goTo(current + (diff > 0 ? 1 : -1)); reset(); }
  });

  start();
})();

// ── Counter animation
const counters = document.querySelectorAll('.stat-num[data-target]');

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el       = entry.target;
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const step     = Math.ceil(target / (duration / 16));
    let current    = 0;

    const tick = () => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString('pt-BR');
      if (current < target) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
    countObserver.unobserve(el);
  });
}, { threshold: 0.5 });

counters.forEach(c => countObserver.observe(c));

// ── Fade-up animation on scroll
const fadeEls = document.querySelectorAll(
  '.card, .depo-card, .step, .feature, .info-item, .sobre-content, .sobre-img-wrap, .stat-item, .galeria-item, .video-slide'
);

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => entry.target.classList.add('visible'), parseInt(delay));
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => {
  el.classList.add('fade-up');
  fadeObserver.observe(el);
});

// ── Gallery lightbox
(function () {
  const items   = document.querySelectorAll('.galeria-item');
  const lb      = document.getElementById('lightbox');
  const lbImg   = document.getElementById('lightboxImg');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev  = document.getElementById('lightboxPrev');
  const lbNext  = document.getElementById('lightboxNext');
  if (!lb) return;

  const srcs = Array.from(items).map(el => el.dataset.src);
  let current = 0;

  function open(idx) {
    current = idx;
    lbImg.src = srcs[current];
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }
  function prev() { current = (current - 1 + srcs.length) % srcs.length; lbImg.src = srcs[current]; }
  function next() { current = (current + 1) % srcs.length; lbImg.src = srcs[current]; }

  items.forEach((el, i) => el.addEventListener('click', () => open(i)));
  lbClose.addEventListener('click', close);
  lbPrev.addEventListener('click', prev);
  lbNext.addEventListener('click', next);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape')     close();
    if (e.key === 'ArrowLeft')  prev();
    if (e.key === 'ArrowRight') next();
  });

  // touch swipe
  let tx = 0;
  lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const diff = tx - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) { diff > 0 ? next() : prev(); }
  });
})();

// ── Video Carousel (vertical, 3 per desktop view)
(function () {
  const track    = document.getElementById('videoTrack');
  const prevBtn  = document.getElementById('videoPrev');
  const nextBtn  = document.getElementById('videoNext');
  const dotsWrap = document.getElementById('videoDots');
  if (!track) return;

  const slides = track.querySelectorAll('.video-slide');
  const total  = slides.length;
  let current  = 0;

  function spv() {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 900) return 2;
    return 3;
  }
  function maxIdx() { return Math.max(0, total - spv()); }

  function slideWidth() {
    const gap = 20;
    const vp  = track.parentElement.offsetWidth;
    return (vp - gap * (spv() - 1)) / spv();
  }

  function buildDots() {
    dotsWrap.innerHTML = '';
    const pages = maxIdx() + 1;
    for (let i = 0; i < pages; i++) {
      const d = document.createElement('button');
      d.className = 'carousel-dot' + (i === current ? ' active' : '');
      d.setAttribute('aria-label', `Página ${i + 1}`);
      d.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(d);
    }
  }

  function updateDots() {
    dotsWrap.querySelectorAll('.carousel-dot').forEach((d, i) =>
      d.classList.toggle('active', i === current));
  }

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, maxIdx()));
    track.style.transform = `translateX(-${current * (slideWidth() + 20)}px)`;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current >= maxIdx();
    updateDots();
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { buildDots(); goTo(Math.min(current, maxIdx())); }, 150);
  });

  // touch swipe
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) goTo(current + (diff > 0 ? 1 : -1));
  });

  buildDots();
  goTo(0);
})();

// ── Contact form → redirect to WhatsApp
document.getElementById('contactForm')?.addEventListener('submit', function (e) {
  e.preventDefault();

  const nome          = document.getElementById('nome').value.trim();
  const telefone      = document.getElementById('telefone').value.trim();
  const especialidade = document.getElementById('especialidade').value;
  const mensagem      = document.getElementById('mensagem').value.trim();

  let text = `Oi Dr. Cleane! Me chamo *${nome}* e gostaria de agendar uma consulta.\n`;
  if (especialidade) text += `Especialidade: *${especialidade}*.\n`;
  if (mensagem)      text += `Mensagem: ${mensagem}\n`;
  if (telefone)      text += `Meu telefone: ${telefone}`;

  window.open(`https://api.whatsapp.com/send?phone=5591983845715&text=${encodeURIComponent(text)}`, '_blank');
});
