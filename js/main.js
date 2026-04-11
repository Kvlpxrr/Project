import { ScrollManager } from './modules/scroll.js';
import { FormManager } from './modules/form.js';
import { GalleryManager } from './modules/gallery.js';
// Раскомментируй строку ниже, если у тебя есть файл api.js
// import { ApiManager } from './modules/api.js';

document.addEventListener('DOMContentLoaded', () => {
  new ScrollManager();
  new FormManager();
  new GalleryManager();
  // new ApiManager().init(); // Раскомментируй, если используешь API
  
  initMobileMenu();
  initFadeAnimations();
});

function initMobileMenu() {
  const burger = document.getElementById('burgerBtn');
  const nav = document.querySelector('.header__nav');
  const logo = document.querySelector('.header__logo'); 
  
  if (!burger || !nav) return;
  
  let overlay = document.querySelector('.header__overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'header__overlay';
    document.body.appendChild(overlay);
  }
  
  burger.addEventListener('click', () => {
    const isOpen = nav.classList.contains('open');
    
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });
  
  // Закрытие по клику на оверлей
  overlay.addEventListener('click', closeMenu);
  
  // Закрытие по клику на ссылки внутри меню
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  function openMenu() {
    nav.classList.add('open');
    burger.classList.add('active');
    overlay.style.display = 'block';
    document.body.classList.add('modal-open'); // Блокируем скролл страницы
  if (logo) {
      logo.classList.add('hidden');
    }
  }


  function closeMenu() {
    nav.classList.remove('open');
    burger.classList.remove('active');
    overlay.style.display = 'none';
    document.body.classList.remove('modal-open');
    if (logo) {
      logo.classList.remove('hidden');
    }
  }



function initFadeAnimations() {
  const elements = document.querySelectorAll('.services__card, .about__stat, .certificates__item');
  
  // Добавляем класс для начального состояния (скрыто)
  elements.forEach(el => el.classList.add('fade-in'));
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Небольшая задержка для красивого появления "лесенкой"
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 100);
        
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  elements.forEach(el => observer.observe(el));
}
}