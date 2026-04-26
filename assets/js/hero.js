// Stage 10 — 3D chrome star hero. GSAP rotation + scroll trigger. Reduced-motion safe.
(function () {
  const star = document.querySelector('.hero-star-3d');
  if (!star) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    star.style.transform = 'rotateY(-8deg) rotateX(4deg)';
    return;
  }

  // Slow continuous Y-axis rotation + subtle scroll-coupled tilt.
  let rotY = -8;
  let rotX = 4;
  let scrollY = window.scrollY;

  const apply = () => {
    star.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg)`;
  };

  // Continuous slow rotation via rAF (no GSAP dependency required for fallback).
  const startContinuous = () => {
    let last = performance.now();
    const tick = (now) => {
      const dt = now - last;
      last = now;
      rotY += dt * 0.012; // ~7.2deg/sec
      if (rotY > 360) rotY -= 360;
      apply();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // Scroll-coupled X tilt for depth on parallax.
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    rotX = 4 + Math.min(20, y / 30);
    scrollY = y;
  }, { passive: true });

  // GSAP enhancement: snappy scale-in on first paint if available.
  const enhance = () => {
    if (window.gsap) {
      window.gsap.fromTo(star,
        { scale: 0.85, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.4, ease: 'power3.out' });
    }
    startContinuous();
  };

  if (document.readyState === 'complete') {
    enhance();
  } else {
    window.addEventListener('load', enhance, { once: true });
  }
})();
