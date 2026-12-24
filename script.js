// نوار پیشرفت اسکرول
const progressFill = document.getElementById('progressFill');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  progressFill.style.width = `${pct}%`;
}, { passive: true });

// نمایش تدریجی بخش‌ها
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// فیلتر تب‌های آلبوم
const notes = {
  cute: 'هزار بار دیدمشون و هنوزم همون حس اول رو می‌دن.',
  sh: 'عکس‌هایی که خودت از طبیعت گرفتی و همیشه ذوقم رو زنده می‌کنن.',
  sam: 'بخشِ کاملاً غیررسمیِ گالری.'
};

const filterBtns = document.querySelectorAll('.filter-btn');
const filterNote = document.getElementById('filterNote');
const groups = {
  cute: document.getElementById('group-cute'),
  sh: document.getElementById('group-sh'),
  sam: document.getElementById('group-sam')
};

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const g = btn.dataset.group;
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    Object.entries(groups).forEach(([k, el]) => el.classList.toggle('active', k === g));
    filterNote.textContent = notes[g];
  });
});

// لایت‌باکس
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('[data-lightbox]').forEach((el) => {
  el.addEventListener('click', () => {
    lightboxImg.src = el.dataset.lightbox;
    lightboxCaption.textContent = el.dataset.caption || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

// ساخت ۱۷ شمع روی کیک
const candlesGroup = document.getElementById('candlesGroup');
const totalCandles = 17;
const startX = 92;
const endX = 268;
const step = (endX - startX) / (totalCandles - 1);

for (let i = 0; i < totalCandles; i++) {
  const x = startX + i * step;
  const candleHeight = i % 2 === 0 ? 34 : 28;
  const yTop = 114 - candleHeight;

  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');

  const stick = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  stick.setAttribute('x', (x - 3.2).toFixed(1));
  stick.setAttribute('y', yTop.toFixed(1));
  stick.setAttribute('width', '6.4');
  stick.setAttribute('height', candleHeight);
  stick.setAttribute('rx', '3');
  stick.setAttribute('fill', i % 2 === 0 ? '#f7e6d5' : '#e3c8f0');

  const flame = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  flame.setAttribute('class', 'flame');
  flame.setAttribute('d', `M${x} ${yTop - 16} C${x + 6} ${yTop - 8}, ${x + 5} ${yTop}, ${x} ${yTop} C${x - 5} ${yTop}, ${x - 6} ${yTop - 8}, ${x} ${yTop - 16} Z`);
  flame.setAttribute('fill', '#f6c35b');
  flame.style.animationDelay = `${(i * 0.06).toFixed(2)}s`;

  const smoke = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  smoke.setAttribute('class', 'smoke-puff');
  smoke.setAttribute('cx', x.toFixed(1));
  smoke.setAttribute('cy', (yTop - 12).toFixed(1));
  smoke.setAttribute('r', '4');
  smoke.setAttribute('fill', '#d6d0dc');

  g.append(stick, flame, smoke);
  candlesGroup.appendChild(g);
}

// فوت کردن شمع‌ها + ذرات نرم
const cakeStage = document.getElementById('cakeStage');
const blowBtn = document.getElementById('blowBtn');
const wishResult = document.getElementById('wishResult');
const sparkCanvas = document.getElementById('sparkCanvas');
const ctx = sparkCanvas.getContext('2d');

let particles = [];
let animId = null;

function launchConfetti() {
  const rect = cakeStage.getBoundingClientRect();
  sparkCanvas.width = rect.width;
  sparkCanvas.height = rect.height;

  const palette = ['#e7a9c4', '#c7a6df', '#f3c46b', '#f4efe8'];
  particles = Array.from({ length: 48 }, () => ({
    x: rect.width * 0.5 + (Math.random() - 0.5) * 90,
    y: rect.height * 0.35,
    vx: (Math.random() - 0.5) * 5.2,
    vy: -Math.random() * 5.5 - 1.5,
    size: Math.random() * 5 + 2.5,
    color: palette[Math.floor(Math.random() * palette.length)],
    alpha: 1
  }));

  cancelAnimationFrame(animId);
  function tick() {
    ctx.clearRect(0, 0, sparkCanvas.width, sparkCanvas.height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.alpha -= 0.015;
      if (p.alpha <= 0) return;
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    particles = particles.filter((p) => p.alpha > 0);
    if (particles.length > 0) animId = requestAnimationFrame(tick);
  }
  tick();
}

let isBlown = false;
blowBtn.addEventListener('click', () => {
  if (!isBlown) {
    cakeStage.classList.add('blown');
    wishResult.textContent = 'امیدوارم آرزوت خیلی زود برآورده بشه.';
    blowBtn.textContent = 'روشن کردن دوباره شمع‌ها';
    isBlown = true;
    launchConfetti();
  } else {
    cakeStage.classList.remove('blown');
    wishResult.textContent = '';
    blowBtn.textContent = 'فوت کن';
    isBlown = false;
  }
});