/* ============================================================
   ROHAN SINGH PORTFOLIO — script.js
   All interactive JS: loader, cursor, particles, typewriter,
   scroll reveal, count-up, drag scroll, marquee, form, nav
============================================================ */

/* ─── PAGE LOADER ─────────────────────────────────────────── */
const loader = document.getElementById('loader');
const pct    = document.getElementById('loader-pct');
let count = 0;

const loaderInterval = setInterval(() => {
  count = Math.min(count + Math.floor(Math.random() * 12) + 4, 100);
  pct.textContent = count + '%';
  if (count >= 100) {
    clearInterval(loaderInterval);
    setTimeout(() => loader.classList.add('done'), 400);
  }
}, 80);

/* ─── CUSTOM CURSOR ───────────────────────────────────────── */
const dot  = document.getElementById('cur-dot');
const ring = document.getElementById('cur-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + 'px';
  dot.style.top  = my + 'px';
});

(function animRing() {
  rx += (mx - rx) * 0.13;
  ry += (my - ry) * 0.13;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animRing);
})();

// Hover / click states
const interactiveEls = document.querySelectorAll(
  'a, button, .stat-box, .skill-card, .edu-card, .contact-link, .form-btn, .form-field'
);
interactiveEls.forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hovered'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hovered'));
});
document.addEventListener('mousedown', () => document.body.classList.add('clicking'));
document.addEventListener('mouseup',   () => document.body.classList.remove('clicking'));

/* ─── NAV SCROLL BEHAVIOUR ────────────────────────────────── */
const mainNav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  mainNav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ─── MOBILE MENU ─────────────────────────────────────────── */
const mobileMenu = document.getElementById('mobileMenu');
const hamburger  = document.getElementById('hamburger');

function toggleMenu() {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
}

function closeMobile() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

// Expose to HTML onclick attributes
window.toggleMenu  = toggleMenu;
window.closeMobile = closeMobile;

/* ─── PARTICLE NETWORK CANVAS ─────────────────────────────── */
const canvas = document.getElementById('particles');
const ctx    = canvas.getContext('2d');
let W, H, particles = [];

function resizeCanvas() {
  W = canvas.width  = canvas.offsetWidth;
  H = canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() {
    this.reset();
  }
  reset() {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.r  = Math.random() * 1.5 + 0.3;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;
    this.o  = Math.random() * 0.4 + 0.05;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0) this.x = W;
    if (this.x > W) this.x = 0;
    if (this.y < 0) this.y = H;
    if (this.y > H) this.y = 0;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(200,245,90,${this.o})`;
    ctx.fill();
  }
}

for (let i = 0; i < 80; i++) particles.push(new Particle());

// Mouse position for line connections
let pmx = 0, pmy = 0;
canvas.addEventListener('mousemove', e => {
  const rect = canvas.getBoundingClientRect();
  pmx = e.clientX - rect.left;
  pmy = e.clientY - rect.top;
});

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    // Particle–particle connections
    for (let j = i + 1; j < particles.length; j++) {
      const dx   = particles[i].x - particles[j].x;
      const dy   = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(200,245,90,${0.1 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.4;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
    // Particle–mouse connections
    const dx   = particles[i].x - pmx;
    const dy   = particles[i].y - pmy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 160) {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(200,245,90,${0.3 * (1 - dist / 160)})`;
      ctx.lineWidth = 0.6;
      ctx.moveTo(particles[i].x, particles[i].y);
      ctx.lineTo(pmx, pmy);
      ctx.stroke();
    }
  }
}

function animParticles() {
  ctx.clearRect(0, 0, W, H);
  drawConnections();
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animParticles);
}
animParticles();

/* ─── HERO TYPEWRITER ─────────────────────────────────────── */
const roles = [
  'Machine Learning Engineer',
  'Data Scientist',
  'Python Developer',
  'CSE @ NIT Uttarakhand',
  'Deep Learning Enthusiast'
];
let ri = 0, ci = 0, deleting = false;
const heroRoleEl = document.getElementById('heroRole');

function typeRole() {
  const word = roles[ri];
  if (!deleting) {
    heroRoleEl.textContent = word.slice(0, ++ci);
    if (ci === word.length) {
      deleting = true;
      setTimeout(typeRole, 2000);
      return;
    }
  } else {
    heroRoleEl.textContent = word.slice(0, --ci);
    if (ci === 0) {
      deleting = false;
      ri = (ri + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 45 : 90);
}
setTimeout(typeRole, 2800);

/* ─── SCROLL REVEAL ───────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal, .reveal-left');
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('in');
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObs.observe(el));

/* ─── COUNT-UP NUMBERS ────────────────────────────────────── */
const numEls = document.querySelectorAll('[data-count]');
const numObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el     = e.target;
    const target = parseFloat(el.dataset.count);
    const dec    = parseInt(el.dataset.decimals) || 0;
    const dur    = 1600;
    const start  = performance.now();

    function step(now) {
      const t    = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - t, 3);      // ease-out-cubic
      el.textContent = (target * ease).toFixed(dec);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(dec);
    }
    requestAnimationFrame(step);
    numObs.unobserve(el);
  });
}, { threshold: 0.5 });
numEls.forEach(el => numObs.observe(el));

/* ─── MINI BAR CHART ANIMATION ────────────────────────────── */
const miniChart = document.getElementById('miniChart');
if (miniChart) {
  const chartObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('.bar').forEach((bar, i) => {
        setTimeout(() => bar.classList.add('animated'), i * 60);
      });
      chartObs.unobserve(e.target);
    });
  }, { threshold: 0.3 });
  chartObs.observe(miniChart);
}

/* ─── DRAG-SCROLL SKILLS TRACK ────────────────────────────── */
const skillsTrack = document.getElementById('skillsTrack');
let isDragging = false, dragStartX = 0, dragScrollLeft = 0;

skillsTrack.addEventListener('mousedown', e => {
  isDragging    = true;
  dragStartX    = e.pageX - skillsTrack.offsetLeft;
  dragScrollLeft = skillsTrack.parentElement.scrollLeft;
  skillsTrack.classList.add('grabbing');
});
window.addEventListener('mouseup', () => {
  isDragging = false;
  skillsTrack.classList.remove('grabbing');
});
window.addEventListener('mousemove', e => {
  if (!isDragging) return;
  e.preventDefault();
  const x    = e.pageX - skillsTrack.offsetLeft;
  const walk = (x - dragStartX) * 1.5;
  skillsTrack.parentElement.scrollLeft = dragScrollLeft - walk;
});

// Touch support
skillsTrack.addEventListener('touchstart', e => {
  dragStartX    = e.touches[0].pageX;
  dragScrollLeft = skillsTrack.parentElement.scrollLeft;
}, { passive: true });
skillsTrack.addEventListener('touchmove', e => {
  const x = e.touches[0].pageX;
  skillsTrack.parentElement.scrollLeft = dragScrollLeft - (x - dragStartX);
}, { passive: true });

/* ─── MARQUEE HOVER PAUSE ─────────────────────────────────── */
const marqueeTrack = document.getElementById('marqueeTrack');
const marqueeWrap  = marqueeTrack.parentElement;
marqueeWrap.addEventListener('mouseenter', () => marqueeTrack.style.animationPlayState = 'paused');
marqueeWrap.addEventListener('mouseleave', () => marqueeTrack.style.animationPlayState = 'running');

/* ─── HERO PARALLAX ───────────────────────────────────────── */
const heroNameEl = document.querySelector('.hero-name');
window.addEventListener('scroll', () => {
  if (heroNameEl) {
    heroNameEl.style.transform = `translateY(${window.scrollY * 0.25}px)`;
  }
});

/* ─── ACTIVE NAV HIGHLIGHT ────────────────────────────────── */
const navSections = document.querySelectorAll('section[id]');
const navLinks    = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  navSections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = (a.getAttribute('href') === '#' + current)
      ? 'var(--accent)'
      : '';
  });
});

/* ─── CONTACT FORM SUBMIT ─────────────────────────────────── */
function handleForm(e) {
  e.preventDefault();
  const btn     = e.target.querySelector('.form-btn');
  const success = document.getElementById('formSuccess');

  btn.textContent = 'Sending…';
  btn.disabled    = true;

  setTimeout(() => {
    btn.textContent = 'Sent ✓';
    success.style.display = 'block';
    e.target.reset();
    setTimeout(() => {
      btn.textContent  = 'Send Message →';
      btn.disabled     = false;
      success.style.display = 'none';
    }, 4000);
  }, 1200);
}

// Expose to HTML onsubmit attribute
window.handleForm = handleForm;
