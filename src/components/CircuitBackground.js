export function initCircuitBackground() {
  if (document.querySelector('.bg-effects')) return;

  const bg = document.createElement('div');
  bg.className = 'bg-effects';
  bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = `
    <svg class="circuit-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
      <path class="circuit-line" d="M0 150 H260 L320 210 H620 L680 150 H1120 L1180 210 H1440" />
      <path class="circuit-pulse-line" d="M0 150 H260 L320 210 H620 L680 150 H1120 L1180 210 H1440" />

      <path class="circuit-line" d="M1440 720 H1100 L1030 650 H680 L610 720 H240 L180 660 H0" />
      <path class="circuit-pulse-line slow" d="M1440 720 H1100 L1030 650 H680 L610 720 H240 L180 660 H0" />

      <path class="circuit-line" d="M210 0 V180 L270 240 V540 L210 600 V900" />
      <path class="circuit-line" d="M1220 0 V240 L1160 300 V620 L1220 680 V900" />

      <circle class="circuit-node" cx="320" cy="210" r="4" />
      <circle class="circuit-node" cx="680" cy="150" r="4" />
      <circle class="circuit-node" cx="1180" cy="210" r="4" />
      <circle class="circuit-node" cx="1030" cy="650" r="4" />
      <circle class="circuit-node" cx="610" cy="720" r="4" />
      <circle class="circuit-node" cx="270" cy="240" r="3.5" />
      <circle class="circuit-node" cx="1160" cy="300" r="3.5" />
    </svg>

    <div class="bg-shape bg-sphere sphere-1"></div>
    <div class="bg-shape bg-sphere sphere-2"></div>
    <div class="bg-shape bg-sphere sphere-3"></div>
    <div class="bg-shape bg-cube cube-1"></div>
    <div class="bg-shape bg-cube cube-2"></div>

    <canvas class="particles-canvas"></canvas>
  `;

  document.body.insertBefore(bg, document.body.firstChild);

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = bg.querySelector('.particles-canvas');
  if (!canvas || prefersReduced) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const onResize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };
  window.addEventListener('resize', onResize, { passive: true });

  const count = window.innerWidth < 768 ? 28 : 65;
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2 + 0.8,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    a: Math.random() * 0.45 + 0.25,
  }));

  let rafId = null;

  function render() {
    if (document.hidden) {
      rafId = requestAnimationFrame(render);
      return;
    }

    ctx.clearRect(0, 0, width, height);
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const dotColor = isDark ? '244, 197, 66' : '200, 146, 16';

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.fillStyle = `rgba(${dotColor}, ${p.a})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = requestAnimationFrame(render);
  }

  rafId = requestAnimationFrame(render);
}
