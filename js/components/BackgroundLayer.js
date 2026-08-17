/**
 * NAVGAL Background Layer Component
 * High-performance animated deep space environment with multi-depth stars,
 * slow atmospheric drift, visibility detection, and prefers-reduced-motion support.
 */

export class BackgroundLayer {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.stars = [];
    this.animationFrameId = null;
    this.lastTime = 0;
    this.isVisible = true;
    this.prefersReducedMotion = false;
    this.width = 0;
    this.height = 0;
  }

  render() {
    return `
      <div class="background-layer-system" id="background-layer" aria-hidden="true">
        <!-- Layer 1: Deep Space Radial Depth -->
        <div class="bg-layer-depth"></div>

        <!-- Layer 2: Animated Multi-Depth Starfield Canvas -->
        <div class="bg-canvas-container">
          <canvas id="space-canvas"></canvas>
        </div>

        <!-- Layer 3: Subtle Aerospace Telemetry Grid Mask -->
        <div class="bg-layer-telemetry"></div>

        <!-- Layer 4: Atmospheric Light Drift Glow -->
        <div class="bg-ambient-glow"></div>
      </div>
    `;
  }

  init() {
    this.canvas = document.getElementById('space-canvas');
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d', { alpha: true });
    if (!this.ctx) return;

    // Check for prefers-reduced-motion
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.prefersReducedMotion = motionQuery.matches;
    motionQuery.addEventListener('change', (e) => {
      this.prefersReducedMotion = e.matches;
      if (this.prefersReducedMotion) {
        this.stopAnimation();
        this.drawStatic();
      } else {
        this.startAnimation();
      }
    });

    // Handle Resize with debounce
    this.handleResize = () => {
      this.resizeCanvas();
      this.initStars();
      if (this.prefersReducedMotion) {
        this.drawStatic();
      }
    };

    window.addEventListener('resize', this.handleResize, { passive: true });
    this.resizeCanvas();
    this.initStars();

    // Pause animation when tab is inactive to preserve CPU/GPU
    document.addEventListener('visibilitychange', () => {
      this.isVisible = !document.hidden;
      if (this.isVisible && !this.prefersReducedMotion) {
        this.lastTime = performance.now();
        this.startAnimation();
      } else {
        this.stopAnimation();
      }
    });

    // Start rendering loop if motion is allowed
    if (!this.prefersReducedMotion) {
      this.startAnimation();
    } else {
      this.drawStatic();
    }
  }

  resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2); // Cap at 2 for performance
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.scale(dpr, dpr);
  }

  initStars() {
    this.stars = [];
    // Device-aware sparse density: ~70 stars on mobile, ~120 on desktop
    const baseCount = this.width < 768 ? 65 : 125;

    for (let i = 0; i < baseCount; i++) {
      // 3 Depth Planes:
      // Depth 1 (Far): small, dim, very slow
      // Depth 2 (Mid): medium, soft glow, slow
      // Depth 3 (Near): sharp, subtle twinkle, slight movement
      const depth = Math.random() < 0.6 ? 1 : Math.random() < 0.85 ? 2 : 3;
      
      let radius, baseAlpha, speed;
      if (depth === 1) {
        radius = Math.random() * 0.5 + 0.3;
        baseAlpha = Math.random() * 0.35 + 0.15;
        speed = Math.random() * 0.008 + 0.004;
      } else if (depth === 2) {
        radius = Math.random() * 0.7 + 0.5;
        baseAlpha = Math.random() * 0.45 + 0.3;
        speed = Math.random() * 0.014 + 0.008;
      } else {
        radius = Math.random() * 0.9 + 0.7;
        baseAlpha = Math.random() * 0.4 + 0.45;
        speed = Math.random() * 0.02 + 0.012;
      }

      this.stars.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius,
        baseAlpha,
        alpha: baseAlpha,
        speed,
        depth,
        twinkleSpeed: Math.random() * 0.0015 + 0.0005,
        twinklePhase: Math.random() * Math.PI * 2,
      });
    }
  }

  startAnimation() {
    if (this.animationFrameId) return;
    this.lastTime = performance.now();
    const animate = (currentTime) => {
      const deltaTime = Math.min(currentTime - this.lastTime, 64); // Guard against tab sleep jumps
      this.lastTime = currentTime;

      this.update(deltaTime, currentTime);
      this.draw();

      if (this.isVisible && !this.prefersReducedMotion) {
        this.animationFrameId = requestAnimationFrame(animate);
      } else {
        this.animationFrameId = null;
      }
    };

    this.animationFrameId = requestAnimationFrame(animate);
  }

  stopAnimation() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  update(deltaTime, currentTime) {
    const height = this.height;
    const width = this.width;

    for (let i = 0; i < this.stars.length; i++) {
      const star = this.stars[i];

      // Very slow upward orbital drift
      star.y -= star.speed * (deltaTime / 16.67);
      if (star.y < -10) {
        star.y = height + 10;
        star.x = Math.random() * width;
      }

      // Subtle, non-distracting sinusoidal twinkle
      const twinkle = Math.sin(currentTime * star.twinkleSpeed + star.twinklePhase);
      star.alpha = Math.max(0.1, star.baseAlpha + twinkle * 0.15);
    }
  }

  draw() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = 0; i < this.stars.length; i++) {
      const star = this.stars[i];
      this.ctx.beginPath();
      this.ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      
      // Near stars have a very soft starlight color tint (#e2e8f0 / #38bdf8 tint)
      if (star.depth === 3) {
        this.ctx.fillStyle = `rgba(226, 232, 240, ${star.alpha})`;
      } else if (star.depth === 2) {
        this.ctx.fillStyle = `rgba(203, 213, 225, ${star.alpha})`;
      } else {
        this.ctx.fillStyle = `rgba(148, 163, 184, ${star.alpha})`;
      }
      
      this.ctx.fill();
    }
  }

  drawStatic() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    for (let i = 0; i < this.stars.length; i++) {
      const star = this.stars[i];
      this.ctx.beginPath();
      this.ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(203, 213, 225, ${star.baseAlpha})`;
      this.ctx.fill();
    }
  }
}
