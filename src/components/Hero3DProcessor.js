export function initHero3DProcessor() {
  const stage = document.querySelector('.processor-stage');
  const chip = document.querySelector('.processor-chip');
  if (!stage || !chip) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.innerWidth < 960) {
    return;
  }

  const parent = stage.closest('.hero-right') || stage;

  parent.addEventListener('mousemove', (e) => {
    const rect = parent.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    const rotateX = -y * 16;
    const rotateY = x * 18;
    chip.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  });

  parent.addEventListener('mouseleave', () => {
    chip.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
}
