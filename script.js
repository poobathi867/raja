/* ============================================
   PORTFOLIO — INTERACTIVE SCRIPTS
   Particles, Animations, Typed Effect, 
   Custom Cursor, Scroll Reveals
   ============================================ */

// ── Loading Screen ──
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelector('.loader').classList.add('hidden');
    document.body.style.overflow = 'auto';
    initAnimations();
  }, 1200);
});

document.body.style.overflow = 'hidden';

// ── Particle System (Canvas) ──
class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: null, y: null, radius: 200 };
    this.resize();
    this.init();
    this.bindEvents();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  init() {
    const count = Math.min(Math.floor((this.canvas.width * this.canvas.height) / 10000), 80);
    this.particles = [];
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: Math.random() * 4 + 2,
        speedX: (Math.random() - 0.5) * 1.5,
        speedY: (Math.random() - 0.5) * 1.5,
        color: this.getRandomColor(),
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.02,
        type: Math.floor(Math.random() * 3)
      });
    }
  }

  getRandomColor() {
    const colors = [
      'rgba(108, 92, 231, 0.4)',   // Purple
      'rgba(253, 121, 168, 0.4)',   // Pink
      'rgba(0, 206, 201, 0.4)',     // Cyan
      'rgba(116, 185, 255, 0.4)'    // Blue
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.init();
    });

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    window.addEventListener('mouseout', () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      // Mouse interaction (repel)
      if (this.mouse.x !== null) {
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < this.mouse.radius) {
          const force = (this.mouse.radius - dist) / this.mouse.radius;
          p.x -= dx * force * 0.05;
          p.y -= dy * force * 0.05;
        }
      }

      // Move
      p.x += p.speedX;
      p.y += p.speedY;
      p.angle += p.spin;

      // Wrap
      if (p.x > this.canvas.width + 50) p.x = -50;
      if (p.x < -50) p.x = this.canvas.width + 50;
      if (p.y > this.canvas.height + 50) p.y = -50;
      if (p.y < -50) p.y = this.canvas.height + 50;

      // Draw geometric shape
      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate(p.angle);
      
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = p.color;
      this.ctx.fillStyle = p.color;
      this.ctx.strokeStyle = p.color;
      this.ctx.lineWidth = 1.5;

      if (p.type === 0) {
        // Hollow Circle
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.size * 1.5, 0, Math.PI * 2);
        this.ctx.stroke();
      } else if (p.type === 1) {
        // Triangle
        this.ctx.beginPath();
        this.ctx.moveTo(0, -p.size * 2);
        this.ctx.lineTo(p.size * 1.7, p.size * 1.2);
        this.ctx.lineTo(-p.size * 1.7, p.size * 1.2);
        this.ctx.closePath();
        this.ctx.stroke();
      } else {
        // Solid Circle / Dot
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        this.ctx.fill();
      }

      this.ctx.restore();
    }

    requestAnimationFrame(() => this.animate());
  }
}

// ── Typed Text Effect ──
class TypedText {
  constructor(element, words, speed = 100) {
    this.element = element;
    this.words = words;
    this.speed = speed;
    this.wordIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;
    this.type();
  }

  type() {
    const current = this.words[this.wordIndex];

    if (this.isDeleting) {
      this.charIndex--;
    } else {
      this.charIndex++;
    }

    this.element.textContent = current.substring(0, this.charIndex);

    let typeSpeed = this.isDeleting ? 50 : this.speed;

    if (!this.isDeleting && this.charIndex === current.length) {
      typeSpeed = 2000;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.wordIndex = (this.wordIndex + 1) % this.words.length;
      typeSpeed = 400;
    }

    setTimeout(() => this.type(), typeSpeed);
  }
}

// ── Counter Animation ──
class CounterAnimation {
  constructor(element, target, duration = 2000) {
    this.element = element;
    this.target = target;
    this.duration = duration;
    this.startTime = null;
    this.started = false;
  }

  start() {
    if (this.started) return;
    this.started = true;
    this.startTime = performance.now();
    this.animate();
  }

  animate() {
    const now = performance.now();
    const elapsed = now - this.startTime;
    const progress = Math.min(elapsed / this.duration, 1);

    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * this.target);

    this.element.textContent = current + (this.element.dataset.suffix || '');

    if (progress < 1) {
      requestAnimationFrame(() => this.animate());
    } else {
      this.element.textContent = this.target + (this.element.dataset.suffix || '');
    }
  }
}

// ── Custom Cursor ──
class CustomCursor {
  constructor() {
    this.dot = document.querySelector('.cursor-dot');
    this.ring = document.querySelector('.cursor-ring');
    if (!this.dot || !this.ring) return;

    this.pos = { x: 0, y: 0 };
    this.ringPos = { x: 0, y: 0 };

    this.bindEvents();
    this.render();
  }

  bindEvents() {
    document.addEventListener('mousemove', (e) => {
      this.pos.x = e.clientX;
      this.pos.y = e.clientY;
    });

    // Hover effects
    const hoverables = document.querySelectorAll('a, button, .skill-tag, .project-mini-card, .highlight-card, .contact-method, .social-link');
    hoverables.forEach(el => {
      el.addEventListener('mouseenter', () => {
        this.dot.style.width = '12px';
        this.dot.style.height = '12px';
        this.ring.style.width = '50px';
        this.ring.style.height = '50px';
        this.ring.style.borderColor = 'rgba(253, 121, 168, 0.5)';
      });
      el.addEventListener('mouseleave', () => {
        this.dot.style.width = '8px';
        this.dot.style.height = '8px';
        this.ring.style.width = '36px';
        this.ring.style.height = '36px';
        this.ring.style.borderColor = 'rgba(108, 92, 231, 0.4)';
      });
    });
  }

  render() {
    this.ringPos.x += (this.pos.x - this.ringPos.x) * 0.15;
    this.ringPos.y += (this.pos.y - this.ringPos.y) * 0.15;

    this.dot.style.left = `${this.pos.x}px`;
    this.dot.style.top = `${this.pos.y}px`;
    this.ring.style.left = `${this.ringPos.x}px`;
    this.ring.style.top = `${this.ringPos.y}px`;

    requestAnimationFrame(() => this.render());
  }
}

// ── Scroll Reveal Observer ──
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger delay
        const delay = entry.target.dataset.delay || (index * 100);
        setTimeout(() => {
          entry.target.classList.add('active');
        }, delay);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
    observer.observe(el);
  });
}

// ── Counter Observer ──
function initCounters() {
  const counters = [];
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    counters.push(new CounterAnimation(el, target));
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.count);
        const counter = counters.find(c => c.target === target && !c.started);
        if (counter) counter.start();
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => {
    observer.observe(el);
  });
}

// ── Navbar ──
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile toggle
  if (toggle) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      links.classList.toggle('open');
    });

    navItems.forEach(item => {
      item.addEventListener('click', () => {
        toggle.classList.remove('active');
        links.classList.remove('open');
      });
    });
  }

  // Active link highlight
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    });
  });
}

// ── Scroll to Top ──
function initScrollTop() {
  const btn = document.querySelector('.scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ── Smooth Scroll (fallback) ──
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ── Tilt Effect for Cards ──
function initTiltEffect() {
  const cards = document.querySelectorAll('.project-featured, .skill-category');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
  });
}

// ── Magnetic Button Effect ──
function initMagneticButtons() {
  document.querySelectorAll('.btn, .nav-cta, .social-link').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// ── Contact Form ──
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    const originalText = btn.textContent;
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'linear-gradient(135deg, #00b894, #00cec9)';

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
}

// ── Parallax Scroll ──
function initParallax() {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const glows = document.querySelectorAll('.bg-glow');
    glows.forEach((glow, i) => {
      const speed = (i + 1) * 0.02;
      glow.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });
}

// ── Initialize Everything ──
function initAnimations() {
  // Particles
  const canvas = document.getElementById('particles-canvas');
  if (canvas) new ParticleSystem(canvas);

  // Typed text
  const typedEl = document.querySelector('.typed-text');
  if (typedEl) {
    new TypedText(typedEl, [
      'Full-Stack Developer',
      'AI/ML Enthusiast',
      'Problem Solver'
    ], 80);
  }

  // Scroll reveals
  initScrollReveal();
  initCounters();
  initNavbar();
  initScrollTop();
  initSmoothScroll();
  initTiltEffect();
  initMagneticButtons();
  initContactForm();
  initParallax();

  // Custom cursor (desktop only)
  if (window.innerWidth > 768) {
    new CustomCursor();
  }
}
