// ===================== Mobile Nav =====================
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ===================== Char-O-Meter =====================
const charSlider = document.getElementById('charSlider');
const crustBase = document.getElementById('crustBase');
const charReadout = document.getElementById('charReadout');

// Colour stops: soft (light gold) -> classic (warm amber) -> blistered (deep char)
function lerpColor(hex1, hex2, t) {
  const c1 = parseInt(hex1.slice(1), 16);
  const c2 = parseInt(hex2.slice(1), 16);
  const r1 = (c1 >> 16) & 255, g1 = (c1 >> 8) & 255, b1 = c1 & 255;
  const r2 = (c2 >> 16) & 255, g2 = (c2 >> 8) & 255, b2 = c2 & 255;
  const r = Math.round(r1 + (r2 - r1) * t);
  const g = Math.round(g1 + (g2 - g1) * t);
  const b = Math.round(b1 + (b2 - b1) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

function updateCharVisual(value) {
  const t = value / 100;
  let color, label, textColor;

  if (t < 0.4) {
    const localT = t / 0.4;
    color = lerpColor('#F3DDA8', '#E8C98D', localT);
    label = 'Soft';
    textColor = '#3A2A14';
  } else if (t < 0.7) {
    const localT = (t - 0.4) / 0.3;
    color = lerpColor('#E8C98D', '#C98B3F', localT);
    label = 'Classic';
    textColor = '#2B1B0C';
  } else {
    const localT = (t - 0.7) / 0.3;
    color = lerpColor('#C98B3F', '#3A2418', localT);
    label = 'Blistered';
    textColor = t > 0.85 ? '#F3E3C5' : '#2B1B0C';
  }

  if (crustBase) crustBase.setAttribute('fill', color);
  if (charReadout) {
    charReadout.textContent = label;
    charReadout.style.color = textColor;
  }
}

if (charSlider) {
  updateCharVisual(parseInt(charSlider.value, 10));
  charSlider.addEventListener('input', (e) => {
    updateCharVisual(parseInt(e.target.value, 10));
  });
}

// ===================== Order Form (static demo handler) =====================
const orderForm = document.getElementById('orderForm');
const formNote = document.getElementById('formNote');
if (orderForm) {
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formNote.textContent = 'Order request received — we\'ll call you shortly to confirm and give you a fire-to-door time.';
    orderForm.reset();
  });
}

// ===================== Footer Year =====================
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
