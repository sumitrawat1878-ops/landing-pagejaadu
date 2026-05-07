const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let W, H, particles = [];

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const GOLD = 'rgba(245,197,24,';
const BLUE = 'rgba(30,144,255,';

function newParticle() {
  const isGold = Math.random() > 0.45;
  return {
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 1.5 + 0.3,
    vx: (Math.random() - 0.5) * 0.28,
    vy: -Math.random() * 0.45 - 0.1,
    alpha: Math.random() * 0.5 + 0.1,
    color: isGold ? GOLD : BLUE,
    life: 0,
    maxLife: Math.random() * 280 + 180
  };
}

for (let i = 0; i < 100; i++) particles.push(newParticle());

function animate() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach((p, i) => {
    p.x += p.vx; p.y += p.vy; p.life++;
    if (p.life > p.maxLife || p.y < -10 || p.x < -10 || p.x > W + 10) {
      particles[i] = newParticle();
      particles[i].y = H + 5;
      return;
    }
    const a = p.alpha * Math.min(p.life / 40, 1) * Math.min((p.maxLife - p.life) / 60, 1);
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color + a + ')';
    ctx.fill();
  });

  const golds = particles.filter(p => p.color === GOLD).slice(0, 25);
  for (let a = 0; a < golds.length; a++) {
    for (let b = a + 1; b < golds.length; b++) {
      const dx = golds[a].x - golds[b].x;
      const dy = golds[a].y - golds[b].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 90) {
        ctx.beginPath();
        ctx.moveTo(golds[a].x, golds[a].y);
        ctx.lineTo(golds[b].x, golds[b].y);
        ctx.strokeStyle = GOLD + (0.04 * (1 - dist / 90)) + ')';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animate);
}
animate();

document.addEventListener('mousemove', e => {
  if (Math.random() < 0.12) {
    const s = newParticle();
    s.x = e.clientX + (Math.random() - 0.5) * 16;
    s.y = e.clientY + (Math.random() - 0.5) * 16;
    s.vy = -Math.random() * 1.2 - 0.5;
    s.maxLife = 70;
    particles.push(s);
    if (particles.length > 180) particles.shift();
  }
});

const nameEl = document.querySelector('.nc-name');
if (nameEl) {
  const orig = nameEl.textContent;
  const glitch = '魔法呪術幻影!@#%';
  setInterval(() => {
    nameEl.textContent = orig.split('').map(c =>
      Math.random() < 0.05 ? glitch[Math.floor(Math.random() * glitch.length)] : c
    ).join('');
    setTimeout(() => { nameEl.textContent = orig; }, 80);
  }, 4000);
}