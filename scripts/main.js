const card = document.querySelector('main');
const tilt = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

function resetCard() {
  card.style.transform = '';
}

window.addEventListener('pointermove', event => {
  if (!tilt.matches || event.pointerType === 'touch') return;
  const x = event.clientX / innerWidth - 0.5;
  const y = event.clientY / innerHeight - 0.5;
  card.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 10}deg)`;
});

document.documentElement.addEventListener('pointerleave', resetCard);
window.addEventListener('blur', resetCard);
tilt.addEventListener('change', resetCard);
