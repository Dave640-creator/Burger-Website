/* ================================
   SMASH & BURN — script.js
   ================================ */

// ── Burger image (embedded base64) ──
const BURGER_IMG = "data:image/webp;base64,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";

// ── Menu Data ──
const menuItems = [
  {
    name: "Bacon Smash",
    cat: "Signature",
    desc: "Double smashed patty · Crispy bacon · Aged cheddar · House sauce",
    price: "₱299",
    badge: "Best Seller",
    img: BURGER_IMG
  },
  {
    name: "The Original",
    cat: "Classic",
    desc: "Single patty · American cheese · Pickles · Yellow mustard · Brioche bun",
    price: "₱199",
    badge: null,
    img: BURGER_IMG
  },
  {
    name: "Double Inferno",
    cat: "Spicy",
    desc: "Double patty · Ghost pepper sauce · Pepper jack · Jalapeños · Sriracha slaw",
    price: "₱349",
    badge: "🔥 Hot",
    img: BURGER_IMG
  },
  {
    name: "Mushroom Melt",
    cat: "Classic",
    desc: "Smashed patty · Sautéed mushrooms · Swiss cheese · Caramelized onions",
    price: "₱249",
    badge: null,
    img: BURGER_IMG
  },
  {
    name: "BBQ Ranch Stack",
    cat: "Signature",
    desc: "Triple patty · Smoky BBQ glaze · Ranch drizzle · Crispy onion rings",
    price: "₱399",
    badge: "New",
    img: BURGER_IMG
  },
  {
    name: "The Classic Smash",
    cat: "Classic",
    desc: "Single smash patty · Cheddar · Lettuce · Tomato · Burger sauce",
    price: "₱179",
    badge: null,
    img: BURGER_IMG
  }
];

// ── Render Menu Cards ──
const menuGrid = document.getElementById('menuGrid');

menuItems.forEach((item, i) => {
  const card = document.createElement('div');
  card.className = 'menu-card';
  card.innerHTML = `
    <div class="card-img-wrap">
      <img src="${item.img}" alt="${item.name}" loading="lazy"/>
      ${item.badge ? `<div class="card-badge">${item.badge}</div>` : ''}
    </div>
    <div class="card-body">
      <div class="card-name">${item.name}</div>
      <div class="card-desc">${item.desc}</div>
      <div class="card-footer">
        <span class="card-price">${item.price}</span>
        <button class="card-btn">View</button>
      </div>
    </div>
  `;
  card.addEventListener('click', () => openModal(item));
  menuGrid.appendChild(card);
});

// ── Intersection Observer for card reveals ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = (Array.from(el.parentElement.children).indexOf(el) % 4) * 80;
      setTimeout(() => el.classList.add('visible'), delay);
      revealObserver.unobserve(el);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.menu-card').forEach(c => revealObserver.observe(c));

// Reveal for branch cards
const branchObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const idx = Array.from(entry.target.parentElement.children).indexOf(entry.target);
      setTimeout(() => entry.target.classList.add('in-view'), idx * 120);
      branchObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.branch-card').forEach(c => branchObserver.observe(c));

// ── Modal ──
const overlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');

function openModal(item) {
  document.getElementById('modalImg').src = item.img;
  document.getElementById('modalCat').textContent = item.cat;
  document.getElementById('modalName').textContent = item.name;
  document.getElementById('modalDesc').textContent = item.desc;
  document.getElementById('modalPrice').textContent = item.price;
  overlay.classList.add('open');
}
function closeModal() {
  overlay.classList.remove('open');
}
window.closeModal = closeModal;
overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
modalClose.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// ── Navbar scroll ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── Mobile menu ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ── Hero 3D tilt (burger) ──
const burgerWrap = document.getElementById('burgerWrap');
const heroSection = document.getElementById('hero');
let tx = 0, ty = 0, cx = 0, cy = 0;

heroSection.addEventListener('mousemove', (e) => {
  const r = heroSection.getBoundingClientRect();
  const mx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
  const my = (e.clientY - r.top  - r.height / 2) / (r.height / 2);
  tx = my * -12;
  ty = mx * 14;
});
heroSection.addEventListener('mouseleave', () => { tx = 0; ty = 0; });

function tiltLoop() {
  cx += (tx - cx) * 0.08;
  cy += (ty - cy) * 0.08;
  burgerWrap.style.transform = `perspective(900px) rotateX(${cx}deg) rotateY(${cy}deg)`;
  requestAnimationFrame(tiltLoop);
}
tiltLoop();

// ── Ticker duplicate ──
const ticker = document.getElementById('ticker');
ticker.innerHTML += ticker.innerHTML;

// ── Particle canvas ──
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let W, H, pts = [];

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas, { passive: true });

class Ember {
  constructor() { this.reset(true); }
  reset(init) {
    this.x = Math.random() * W;
    this.y = init ? Math.random() * H : H + 10;
    this.r = Math.random() * 1.8 + 0.3;
    this.vy = -(Math.random() * 0.6 + 0.2);
    this.vx = (Math.random() - 0.5) * 0.3;
    this.life = 1;
    this.decay = Math.random() * 0.002 + 0.0008;
    const roll = Math.random();
    this.c = roll < 0.45 ? '245,197,24' : roll < 0.75 ? '217,59,10' : '224,123,0';
  }
  step() {
    this.x += this.vx; this.y += this.vy;
    this.life -= this.decay;
    if (this.life <= 0 || this.y < -5) this.reset(false);
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.c},${this.life * 0.55})`;
    ctx.fill();
  }
}

for (let i = 0; i < 130; i++) pts.push(new Ember());

function drawBg() {
  ctx.clearRect(0, 0, W, H);
  pts.forEach(p => { p.step(); p.draw(); });
  requestAnimationFrame(drawBg);
}
drawBg();

// ── Hero image ──
document.getElementById('heroImg').src = BURGER_IMG;

// ── Entrance: stagger hero elements ──
document.addEventListener('DOMContentLoaded', () => {
  const els = document.querySelectorAll('.hero-left > *');
  els.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 300 + i * 120);
  });
});
