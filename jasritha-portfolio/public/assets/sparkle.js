(() => {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const colors = ['#FFD700', '#FFF176', '#FFFFFF'];
  let stars = [];

  window.addEventListener('pointermove', e => {
    for (let i = 0; i < 2; i++) {
      stars.push({
        x: e.clientX + (Math.random() - 0.5) * 12,
        y: e.clientY + (Math.random() - 0.5) * 12,
        size: Math.random() * 4 + 3,
        life: 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  });

  function drawStar({ x, y, size, life, color }) {
    const r = size * life;
    ctx.globalAlpha = life;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
  }

  (function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars = stars.filter(s => s.life > 0.02);
    for (const s of stars) {
      drawStar(s);
      s.y += 0.5;
      s.life -= 0.02;
    }
    requestAnimationFrame(animate);
  })();
})();
