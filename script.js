/* =========================================================
   Homenagem à Mãe — Animações, Explosão Lumos e Áudio Automático
   ========================================================= */
(function () {
  const openBtn = document.getElementById('open-tribute-btn');
  const openingScreen = document.getElementById('opening-screen');
  const letterStage = document.getElementById('letter-stage');
  const finaleBtn = document.getElementById('finale-spell-btn');
  const lumosFlash = document.getElementById('lumos-flash');
  const bgMusic = document.getElementById('bg-music');
  const audioToggle = document.getElementById('audio-toggle');
  const audioLabel = document.getElementById('audio-label');

  const sparklesCanvas = document.getElementById('sparkles-canvas');
  const sparklesCtx = sparklesCanvas.getContext('2d');
  const explosionCanvas = document.getElementById('explosion-canvas');
  const explosionCtx = explosionCanvas.getContext('2d');

  let particles = [];
  let trail = [];
  let isPlaying = false;

  function resizeCanvases() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    sparklesCanvas.width = explosionCanvas.width = w;
    sparklesCanvas.height = explosionCanvas.height = h;
  }
  resizeCanvases();
  window.addEventListener('resize', resizeCanvases);

  // Rastro mágico de varinha (mouse e toque)
  function addTrailPoint(x, y) {
    for (let i = 0; i < 2; i++) {
      trail.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 1.1,
        vy: (Math.random() - 0.5) * 1.1 - 0.4,
        life: 1,
        size: 1.8 + Math.random() * 2.8
      });
    }
  }

  window.addEventListener('pointermove', (e) => addTrailPoint(e.clientX, e.clientY), { passive: true });
  window.addEventListener('pointerdown', (e) => addTrailPoint(e.clientX, e.clientY), { passive: true });

  function renderTrail() {
    sparklesCtx.clearRect(0, 0, sparklesCanvas.width, sparklesCanvas.height);
    for (let i = trail.length - 1; i >= 0; i--) {
      const p = trail[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.032;
      if (p.life <= 0) {
        trail.splice(i, 1);
        continue;
      }
      sparklesCtx.save();
      sparklesCtx.globalAlpha = Math.max(0, p.life);
      sparklesCtx.fillStyle = '#fff0bd';
      sparklesCtx.shadowColor = '#e7c675';
      sparklesCtx.shadowBlur = 10;
      sparklesCtx.beginPath();
      sparklesCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      sparklesCtx.fill();
      sparklesCtx.restore();
    }
    requestAnimationFrame(renderTrail);
  }
  renderTrail();

  // Explosão cinematográfica Lumos Maxima
  function triggerExplosion(originX, originY, count = 150) {
    const cx = originX ?? window.innerWidth / 2;
    const cy = originY ?? window.innerHeight / 2;
    const palette = ['#fff8dc', '#e7c675', '#ffd26f', '#9be7ff', '#f7b2bd'];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 2.5 + Math.random() * 9.5;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.011 + Math.random() * 0.015,
        size: 2 + Math.random() * 4.5,
        color: palette[i % palette.length]
      });
    }

    lumosFlash.classList.add('active');
    setTimeout(() => lumosFlash.classList.remove('active'), 480);
  }

  function renderExplosion() {
    explosionCtx.clearRect(0, 0, explosionCanvas.width, explosionCanvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.965;
      p.vy = p.vy * 0.965 + 0.08;
      p.life -= p.decay;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      explosionCtx.save();
      explosionCtx.globalAlpha = Math.max(0, p.life);
      explosionCtx.fillStyle = p.color;
      explosionCtx.shadowColor = p.color;
      explosionCtx.shadowBlur = 14;
      explosionCtx.beginPath();
      explosionCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      explosionCtx.fill();
      explosionCtx.restore();
    }
    requestAnimationFrame(renderExplosion);
  }
  renderExplosion();

  // Reprodução automática da música embutida após clique
  async function startMusic() {
    if (!bgMusic) return;
    try {
      bgMusic.volume = 0.65;
      await bgMusic.play();
      isPlaying = true;
      audioLabel.textContent = 'Música ligada';
    } catch (_) {
      isPlaying = false;
      audioLabel.textContent = 'Tocar música';
    }
  }

  audioToggle.addEventListener('click', async () => {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      await startMusic();
    } else {
      bgMusic.pause();
      isPlaying = false;
      audioLabel.textContent = 'Música pausada';
    }
  });

  openBtn.addEventListener('click', (e) => {
    const rect = openBtn.getBoundingClientRect();
    triggerExplosion(rect.left + rect.width / 2, rect.top + rect.height / 2, 180);
    startMusic();

    setTimeout(() => {
      openingScreen.classList.add('leaving');
      letterStage.classList.add('visible');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 360);
  });

  finaleBtn.addEventListener('click', (e) => {
    const rect = finaleBtn.getBoundingClientRect();
    triggerExplosion(rect.left + rect.width / 2, rect.top + rect.height / 2, 140);
  });
})();
