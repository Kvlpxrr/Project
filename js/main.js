
import { ScrollManager } from './modules/scroll.js';
import { FormManager } from './modules/form.js';
import { GalleryManager } from './modules/gallery.js';

document.addEventListener('DOMContentLoaded', () => {
  new ScrollManager();
  new FormManager();
  new GalleryManager();
  initMobileMenu();
  initFadeAnimations();
});

function initMobileMenu() {
  const burger = document.getElementById('burgerBtn');
  const nav = document.querySelector('.header__nav');
  if (!burger || !nav) return;
  
  const overlay = document.createElement('div');
  overlay.className = 'header__overlay';
  overlay.style.cssText = 'display:none;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:999;';
  document.body.appendChild(overlay);
  
  burger.addEventListener('click', () => {
    nav.classList.toggle('open');
    burger.classList.toggle('active');
    overlay.style.display = overlay.style.display === 'none' ? 'block' : 'none';
    document.body.classList.toggle('modal-open');
  });
  
  overlay.addEventListener('click', () => {
    nav.classList.remove('open');
    burger.classList.remove('active');
    overlay.style.display = 'none';
    document.body.classList.remove('modal-open');
  });
}

function initFadeAnimations() {
  const elements = document.querySelectorAll('.services__card, .about__stat, .certificates__item');
  elements.forEach(el => el.classList.add('fade-in'));
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  elements.forEach(el => observer.observe(el));
}