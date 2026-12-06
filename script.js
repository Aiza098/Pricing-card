/* =========================================================
   PRICING TOGGLE & PLAN SELECTION
   ========================================================= */
const pillToggle = document.getElementById('pillToggle');
const freeBtn = document.getElementById('freeBtn');
const premiumBtn = document.getElementById('premiumBtn');
const monthlyBtn = document.getElementById('monthlyBtn');
const annualBtn = document.getElementById('annualBtn');

const proPrice = document.getElementById('proPrice');
const proPeriod = document.getElementById('proPeriod');
const enterprisePrice = document.getElementById('enterprisePrice');
const enterprisePeriod = document.getElementById('enterprisePeriod');
const toast = document.getElementById('toast');
const allCardButtons = document.querySelectorAll('.card-btn');

let activeMode = 'free';
let billingCycle = 'monthly';

function updateUI() {
  pillToggle.setAttribute('data-mode', activeMode);

  if (activeMode === 'free') {
    freeBtn.classList.add('active');
    proPrice.textContent = '$24';
    proPeriod.textContent = '/month';
    enterprisePrice.textContent = '$49';
    enterprisePeriod.textContent = '/month';
  } else {
    freeBtn.classList.remove('active');

    if (billingCycle === 'monthly') {
      monthlyBtn.classList.add('active');
      annualBtn.classList.remove('active');
      proPrice.textContent = '$24';
      proPeriod.textContent = '/month';
      enterprisePrice.textContent = '$49';
      enterprisePeriod.textContent = '/month';
    } else {
      annualBtn.classList.add('active');
      monthlyBtn.classList.remove('active');
      proPrice.textContent = '$19';
      proPeriod.textContent = '/month';
      enterprisePrice.textContent = '$39';
      enterprisePeriod.textContent = '/month';
    }
  }
}

freeBtn.addEventListener('click', () => {
  activeMode = 'free';
  updateUI();
});

premiumBtn.addEventListener('click', () => {
  activeMode = 'premium';
  billingCycle = 'monthly';
  updateUI();
});

monthlyBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  billingCycle = 'monthly';
  updateUI();
});

annualBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  billingCycle = 'annual';
  updateUI();
});

function selectPlan(btnElement, planName, price) {
  allCardButtons.forEach((btn) => btn.classList.remove('selected'));
  if (btnElement) {
    btnElement.classList.add('selected');
  }

  toast.textContent = `Selected ${planName} (${price})`;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

updateUI();

/* =========================================================
   WHITE PAGE — CURSOR-SPOTLIGHT GRID (ONLY APPEARS NEAR MOUSE)
   ========================================================= */
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');

let width = 0;
let height = 0;
let dpr = Math.min(window.devicePixelRatio || 1, 2);

const pointer = {
  x: -9999,
  y: -9999,
  smoothX: -9999,
  smoothY: -9999,
  active: false
};

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;
  dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawSpotlightGrid() {
  if (!pointer.active) {
    pointer.smoothX += (-9999 - pointer.smoothX) * 0.12;
    pointer.smoothY += (-9999 - pointer.smoothY) * 0.12;
  } else {
    pointer.smoothX += (pointer.x - pointer.smoothX) * 0.16;
    pointer.smoothY += (pointer.y - pointer.smoothY) * 0.16;
  }

  ctx.clearRect(0, 0, width, height);

  const radius = 190;
  const step = 36;

  if (pointer.smoothX > -500) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(pointer.smoothX, pointer.smoothY, radius, 0, Math.PI * 2);
    ctx.clip();

    const grad = ctx.createRadialGradient(
      pointer.smoothX,
      pointer.smoothY,
      10,
      pointer.smoothX,
      pointer.smoothY,
      radius
    );
    grad.addColorStop(0, 'rgba(20, 20, 20, 0.13)');
    grad.addColorStop(1, 'rgba(20, 20, 20, 0)');

    ctx.strokeStyle = grad;
    ctx.lineWidth = 1;

    for (let x = 0; x <= width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    for (let y = 0; y <= height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    ctx.restore();
  }

  requestAnimationFrame(drawSpotlightGrid);
}

window.addEventListener('pointermove', (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
  pointer.active = true;
});

window.addEventListener('pointerleave', () => {
  pointer.active = false;
});

window.addEventListener('resize', resizeCanvas);

resizeCanvas();
drawSpotlightGrid();
