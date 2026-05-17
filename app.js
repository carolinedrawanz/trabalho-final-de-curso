// ─── Flip cards ───────────────────────────────────────────────
document.querySelectorAll('.flip-card').forEach(card => {
  card.addEventListener('click', () => card.classList.toggle('flipped'));
});

// ─── Intersection Observer for scroll animations ───────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.dataset.delay || 0;
      setTimeout(() => el.classList.add('visible'), Number(delay));
      observer.unobserve(el);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.stat-card, .tl-item').forEach(el => observer.observe(el));

// ─── Number counter animation ──────────────────────────────────
function animateNumber(el, target, duration = 1800) {
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };
  requestAnimationFrame(update);
}

const numObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target.querySelector('.stat-number');
      if (el) {
        const target = parseInt(el.dataset.target);
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => animateNumber(el, target), delay);
      }
      numObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.stat-card').forEach(el => numObserver.observe(el));

// ─── Smooth nav highlight (optional) ──────────────────────────
// Nothing else needed — the HTML is self-contained.
