export class ScrollManager {
  constructor() {
    this.header = document.getElementById('header');
    this.sections = document.querySelectorAll('section[id]');
    this.navLinks = document.querySelectorAll('.header__nav-link');
    this.countersAnimated = false;
    this.init();
  }

  init() {
    window.addEventListener('scroll', () => this.handleScroll(), { passive: true });
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => this.smoothScroll(e));
    });
    this.initCounters();
  }

  handleScroll() {
    const scrollY = window.scrollY;
    if (this.header) {
      this.header.classList.toggle('scrolled', scrollY > 50);
    }
  }

  smoothScroll(e) {
    const href = e.currentTarget.getAttribute('href');
    if (!href.startsWith('#')) return;
    const target = document.getElementById(href.slice(1));
    if (target) {
      e.preventDefault();
      const headerH = this.header?.offsetHeight || 80;
      window.scrollTo({ top: target.offsetTop - headerH, behavior: 'smooth' });
    }
  }

  initCounters() {
    const statsEl = document.querySelector('.about__stats');
    if (!statsEl) return;
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.countersAnimated) {
          this.animateCounters();
          this.countersAnimated = true;
        }
      });
    }, { threshold: 0.3 });
    
    observer.observe(statsEl);
  }

  animateCounters() {
    document.querySelectorAll('.about__stat-number').forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 2000;
      const start = performance.now();
      
      const update = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.floor(ease * target).toString().padStart(target < 10 ? 2 : 0, target < 10 ? '0' : '');
        if (progress < 1) requestAnimationFrame(update);
        else counter.textContent = target.toString().padStart(target < 10 ? 2 : 0, target < 10 ? '0' : '');
      };
      
      requestAnimationFrame(update);
    });
  }
}