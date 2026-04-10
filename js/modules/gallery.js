export class GalleryManager {
  constructor() {
    // Portfolio
    this.portfolioSlides = document.querySelectorAll('.portfolio__slide');
    this.portfolioPrev = document.getElementById('portfolioPrev');
    this.portfolioNext = document.getElementById('portfolioNext');
    this.currentPortfolio = 0;
    this.portfolioTimer = null;
    
    // Testimonials
    this.testimonialCards = document.querySelectorAll('.testimonials__card');
    this.testimonialPrev = document.getElementById('testimonialsPrev');
    this.testimonialNext = document.getElementById('testimonialsNext');
    this.currentTestimonial = 0;
    
    this.init();
  }

  init() {
    // Portfolio events
    this.portfolioNext?.addEventListener('click', () => {
      this.nextPortfolio();
      this.resetPortfolioTimer();
    });
    
    this.portfolioPrev?.addEventListener('click', () => {
      this.prevPortfolio();
      this.resetPortfolioTimer();
    });
    
    // Testimonials events
    this.testimonialNext?.addEventListener('click', () => this.nextTestimonial());
    this.testimonialPrev?.addEventListener('click', () => this.prevTestimonial());
    
    // Auto-play portfolio
    this.startPortfolioTimer();
    
    // Pause on hover
    const portfolioWrapper = document.querySelector('.portfolio__carousel-wrapper');
    portfolioWrapper?.addEventListener('mouseenter', () => this.stopPortfolioTimer());
    portfolioWrapper?.addEventListener('mouseleave', () => this.startPortfolioTimer());
  }

  // PORTFOLIO
  nextPortfolio() {
    if (this.portfolioSlides.length === 0) return;
    this.portfolioSlides[this.currentPortfolio]?.classList.remove('active');
    this.currentPortfolio = (this.currentPortfolio + 1) % this.portfolioSlides.length;
    this.portfolioSlides[this.currentPortfolio]?.classList.add('active');
  }

  prevPortfolio() {
    if (this.portfolioSlides.length === 0) return;
    this.portfolioSlides[this.currentPortfolio]?.classList.remove('active');
    this.currentPortfolio = (this.currentPortfolio - 1 + this.portfolioSlides.length) % this.portfolioSlides.length;
    this.portfolioSlides[this.currentPortfolio]?.classList.add('active');
  }

  startPortfolioTimer() {
    this.stopPortfolioTimer();
    this.portfolioTimer = setInterval(() => this.nextPortfolio(), 5000);
  }

  stopPortfolioTimer() {
    if (this.portfolioTimer) {
      clearInterval(this.portfolioTimer);
      this.portfolioTimer = null;
    }
  }

  resetPortfolioTimer() {
    this.stopPortfolioTimer();
    this.startPortfolioTimer();
  }

  // TESTIMONIALS
  nextTestimonial() {
    if (this.testimonialCards.length === 0) return;
    this.testimonialCards[this.currentTestimonial]?.classList.remove('active');
    this.currentTestimonial = (this.currentTestimonial + 1) % this.testimonialCards.length;
    this.testimonialCards[this.currentTestimonial]?.classList.add('active');
  }

  prevTestimonial() {
    if (this.testimonialCards.length === 0) return;
    this.testimonialCards[this.currentTestimonial]?.classList.remove('active');
    this.currentTestimonial = (this.currentTestimonial - 1 + this.testimonialCards.length) % this.testimonialCards.length;
    this.testimonialCards[this.currentTestimonial]?.classList.add('active');
  }
}

export default GalleryManager;