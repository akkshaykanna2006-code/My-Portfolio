/**
 * Ambient Particle Network Background Canvas
 * Pure Vanilla JavaScript - Zero Dependencies
 * Lightweight, high-performance interactive constellation effect
 */

(function () {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d');
  let width = 0, height = 0;
  let particles = [];
  let mouse = { x: null, y: null, radius: 120 };
  let animFrameId = null;

  // Responsive Particle Density Configuration
  function getParticleCount() {
    const area = window.innerWidth * window.innerHeight;
    if (window.innerWidth < 768) {
      return Math.min(Math.max(Math.floor(area / 20000), 16), 34);
    }
    return Math.min(Math.max(Math.floor(area / 11000), 25), 95);
  }

  function resize(forceInit = false) {
    const newWidth = window.innerWidth;
    const newHeight = window.innerHeight;
    // Ignore minor height-only changes from mobile browser URL bar collapse
    if (!forceInit && width === newWidth && Math.abs(height - newHeight) < 160) {
      return;
    }
    width = canvas.width = newWidth;
    height = canvas.height = newHeight;
    initParticles();
    if (prefersReducedMotion) {
      drawStaticFrame();
    }
  }

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = (Math.random() - 0.5) * 0.7;
      this.radius = Math.random() * 1.8 + 0.8;
      this.alpha = Math.random() * 0.5 + 0.2;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 175, 55, ${this.alpha * 0.7})`;
      ctx.fill();
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Bounce against edges
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse interactive push (guard distance > 0 to avoid NaN division)
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.hypot(dx, dy);

        if (distance > 0 && distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          const directionX = (dx / distance) * force * 2.2;
          const directionY = (dy / distance) * force * 2.2;
          this.x -= directionX;
          this.y -= directionY;
        }
      }

      this.draw();
    }
  }

  function initParticles() {
    particles = [];
    const count = getParticleCount();
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function connectParticles() {
    const maxDistance = 125;

    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const distance = Math.hypot(dx, dy);

        if (distance < maxDistance) {
          const opacity = (1 - distance / maxDistance) * 0.18;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(212, 175, 55, ${opacity})`;
          ctx.lineWidth = 0.7;
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function drawStaticFrame() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].draw();
    }
    connectParticles();
  }

  function animate() {
    if (prefersReducedMotion) {
      drawStaticFrame();
      return;
    }
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
    }

    connectParticles();
    animFrameId = requestAnimationFrame(animate);
  }

  // Event Listeners (debounced resize for mobile performance)
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => resize(false), 120);
  });

  if (!prefersReducedMotion) {
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    // Touch Support
    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    }, { passive: true });

    window.addEventListener('touchend', () => {
      mouse.x = null;
      mouse.y = null;
    }, { passive: true });
  }

  // Initialize
  resize(true);
  animate();
})();
