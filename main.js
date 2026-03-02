/* ==============================
   AERO-G RACING — Main JS
   ============================== */

// ─── VEHICLE DATA ─────────────────────────────────────────────
const VEHICLES = [
  {
    name: 'THE INTERCEPTOR',
    desc: 'The pinnacle of speed engineering. Razor-thin profile and ion-burst boosters make the Interceptor the weapon of choice in elite qualifying rounds.',
    glow: 'radial-gradient(rgba(0,245,255,0.6), transparent)',
    stats: [
      { label: 'TOP SPEED',     val: '1,200 km/h' },
      { label: 'ACCELERATION',  val: '0–Mach 1 in 1.8s' },
      { label: 'STABILITY',     val: 'Maglev Grip: A+' },
      { label: 'CHASSIS TYPE',  val: 'Plasma-Core' },
    ]
  },
  {
    name: 'THE JUGGERNAUT',
    desc: 'Raw power over finesse. The Juggernaut shreds through gravity wells and dominates endurance circuits with overlapping magnetic shielding.',
    glow: 'radial-gradient(rgba(255,92,0,0.6), transparent)',
    stats: [
      { label: 'TOP SPEED',     val: '980 km/h' },
      { label: 'ACCELERATION',  val: '0–Mach 1 in 2.4s' },
      { label: 'STABILITY',     val: 'Titan Hold: S+' },
      { label: 'CHASSIS TYPE',  val: 'Ion-Drive' },
    ]
  },
  {
    name: 'THE GHOST',
    desc: 'Invisible under radar. The Ghost\'s warp-shell hull bends light and disrupts opponent targeting — built for guerrilla racing and stealth circuit runs.',
    glow: 'radial-gradient(rgba(123,47,255,0.7), transparent)',
    stats: [
      { label: 'TOP SPEED',     val: '1,090 km/h' },
      { label: 'ACCELERATION',  val: '0–Mach 1 in 2.1s' },
      { label: 'STABILITY',     val: 'Stealth Lev: B+' },
      { label: 'CHASSIS TYPE',  val: 'Warp-Shell' },
    ]
  }
];

// ─── HELPERS ──────────────────────────────────────────────────
function $(id) { return document.getElementById(id); }

// ─── NAV SCROLL EFFECT ────────────────────────────────────────
const nav = $('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ─── HERO SHIP PARALLAX ───────────────────────────────────────
const shipWrapper = $('shipWrapper');
let shipBounds = shipWrapper ? shipWrapper.getBoundingClientRect() : null;

document.addEventListener('mousemove', (e) => {
  if (!shipWrapper) return;
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;   // -1 to 1
  const dy = (e.clientY - cy) / cy;   // -1 to 1
  const rotY = dx * 10;
  const rotX = -dy * 6;
  const tx = dx * 14;
  const ty = dy * 8;
  shipWrapper.style.transform = `
    translateY(-50%)
    translate(${tx}px, ${ty}px)
    rotateY(${rotY}deg)
    rotateX(${rotX}deg)
  `;
});

// Reset on mouse leave
document.documentElement.addEventListener('mouseleave', () => {
  if (!shipWrapper) return;
  shipWrapper.style.transform = 'translateY(-50%) translate(0,0) rotateY(0) rotateX(0)';
});

// ─── PARTICLES ────────────────────────────────────────────────
const particleContainer = $('particles');
function createParticles() {
  if (!particleContainer) return;
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    p.style.cssText = `
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      background: ${Math.random() > 0.5 ? '#00f5ff' : '#7b2fff'};
      opacity: ${(Math.random() * 0.4 + 0.05).toFixed(2)};
      width: ${(Math.random() * 2.5 + 0.5).toFixed(1)}px;
      height: ${(Math.random() * 2.5 + 0.5).toFixed(1)}px;
      left: ${(Math.random() * 100).toFixed(1)}%;
      top: ${(Math.random() * 100).toFixed(1)}%;
      animation: floatParticle ${(Math.random() * 10 + 8).toFixed(1)}s linear infinite;
      animation-delay: -${(Math.random() * 12).toFixed(1)}s;
    `;
    particleContainer.appendChild(p);
  }
}

// Inject keyframes for particles
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes floatParticle {
    0%   { transform: translateY(0) translateX(0); opacity: 0; }
    10%  { opacity: 1; }
    90%  { opacity: 1; }
    100% { transform: translateY(-120px) translateX(${Math.random() > 0.5 ? '' : '-'}${Math.floor(Math.random()*40)+10}px); opacity: 0; }
  }
`;
document.head.appendChild(styleSheet);
createParticles();

// ─── SCROLL REVEAL ────────────────────────────────────────────
const revealEls = document.querySelectorAll('.feature-card, .vehicle-showcase, .registry-content, .footer-content, .section-title, .section-label');
revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  if (i % 3 === 1) el.classList.add('reveal-delay-1');
  if (i % 3 === 2) el.classList.add('reveal-delay-2');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ─── VEHICLE SHOWCASE ─────────────────────────────────────────
let currentVehicle = 0;

function renderVehicle(idx) {
  const v = VEHICLES[idx];

  // Swap images
  document.querySelectorAll('.vehicle-img').forEach((img, i) => {
    img.classList.toggle('active', i === idx);
  });

  // Update glow color
  const glow = $('vehicleGlow');
  if (glow) glow.style.background = v.glow;

  // Update tabs
  document.querySelectorAll('.vtab').forEach((tab, i) => {
    tab.classList.toggle('active', i === idx);
  });

  // Update details
  const details = $('vehicleDetails');
  if (details) {
    details.innerHTML = `
      <h3>${v.name}</h3>
      <p>${v.desc}</p>
    `;
  }

  // Update stats
  const statsEl = $('vehicleStats');
  if (statsEl) {
    statsEl.innerHTML = v.stats.map(s => `
      <div class="vstat">
        <div class="vstat-label">${s.label}</div>
        <div class="vstat-val">${s.val}</div>
      </div>
    `).join('');
  }
}

// Initial render
renderVehicle(0);

// Tab click
document.querySelectorAll('.vtab').forEach((tab) => {
  tab.addEventListener('click', () => {
    const idx = parseInt(tab.dataset.v, 10);
    currentVehicle = idx;
    renderVehicle(idx);
  });
});

// Scroll inside vehicle section to switch ships
let vehicleSection = $('vehicles');
let lastScrollY = 0;
let switchThrottle = false;

window.addEventListener('scroll', () => {
  if (switchThrottle) return;
  if (!vehicleSection) return;

  const rect = vehicleSection.getBoundingClientRect();
  const inView = rect.top < window.innerHeight * 0.5 && rect.bottom > window.innerHeight * 0.5;
  if (!inView) { lastScrollY = window.scrollY; return; }

  const delta = window.scrollY - lastScrollY;
  lastScrollY = window.scrollY;

  if (Math.abs(delta) < 10) return;

  switchThrottle = true;
  setTimeout(() => { switchThrottle = false; }, 500);

  if (delta > 0 && currentVehicle < VEHICLES.length - 1) {
    currentVehicle++;
    renderVehicle(currentVehicle);
  } else if (delta < 0 && currentVehicle > 0) {
    currentVehicle--;
    renderVehicle(currentVehicle);
  }
});

// Auto-rotate vehicles every 4s if not interacted with
let autoRotate = setInterval(() => {
  currentVehicle = (currentVehicle + 1) % VEHICLES.length;
  renderVehicle(currentVehicle);
}, 4000);

// Pause on tab interaction
document.querySelectorAll('.vtab').forEach(tab => {
  tab.addEventListener('click', () => {
    clearInterval(autoRotate);
  });
});

// "Select This Chassis" fills the form
const selectBtn = $('selectShipBtn');
if (selectBtn) {
  selectBtn.addEventListener('click', () => {
    const chassisMap = ['plasma', 'ion', 'warp'];
    const sel = $('chassis');
    if (sel) sel.value = chassisMap[currentVehicle];
    document.querySelector('#registry').scrollIntoView({ behavior: 'smooth' });
    $('chassis').closest('.input-wrapper').querySelector('select').focus();
  });
}

// ─── PILOT FORM ───────────────────────────────────────────────
const pilotForm = $('pilotForm');
const formSuccess = $('formSuccess');

if (pilotForm) {
  pilotForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const callsign = $('callsign').value.trim();
    const email    = $('email').value.trim();
    const division = $('division').value;
    const chassis  = $('chassis').value;

    // Basic validation highlight
    let valid = true;
    [callsign, email, division, chassis].forEach((val, i) => {
      const inputs = pilotForm.querySelectorAll('input, select');
      if (!val) {
        inputs[i].style.borderColor = '#ff3b6e';
        valid = false;
      } else {
        inputs[i].style.borderColor = '';
      }
    });

    if (!valid) return;

    // Show success
    const submitBtn = $('submitBtn');
    submitBtn.textContent = '✓ LINKED';
    submitBtn.style.background = 'linear-gradient(135deg, #00c06a, #00f5aa)';
    submitBtn.disabled = true;

    if (formSuccess) {
      formSuccess.classList.add('show');
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Reset after 5s
    setTimeout(() => {
      pilotForm.reset();
      submitBtn.innerHTML = '<span class="btn-icon">⚡</span> INITIALIZE SYSTEMS <div class="btn-glow"></div>';
      submitBtn.style.background = '';
      submitBtn.disabled = false;
      formSuccess.classList.remove('show');
    }, 5000);
  });

  // Live input glow reset
  pilotForm.querySelectorAll('input, select').forEach(el => {
    el.addEventListener('input', () => { el.style.borderColor = ''; });
  });
}

// ─── HERO CTA RIPPLE ──────────────────────────────────────────
document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: rgba(255,255,255,0.15);
      left: ${e.clientX - rect.left - size/2}px;
      top: ${e.clientY - rect.top - size/2}px;
      pointer-events: none;
      animation: rippleAnim 0.6s ease-out forwards;
    `;
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleAnim {
    from { transform: scale(0); opacity: 1; }
    to   { transform: scale(1); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

// ─── ACTIVE NAV LINK HIGHLIGHT ────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${e.target.id}` ? 'var(--cyan)' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));
