
const addEventOnElements = (elements, type, callback) => { if (!elements) return; for (let i = 0; i < elements.length; i++) elements[i].addEventListener(type, callback); };

const preloader = document.querySelector('[data-preloader]');
window.addEventListener('load', () => { if (preloader) preloader.classList.add('loaded'); document.body.classList.add('loaded'); });

const navTogglers = document.querySelectorAll('[data-nav-toggler]');
const navbar = document.querySelector('[data-navbar]');
const overlay = document.querySelector('[data-overlay]');
const navToggleBtn = document.querySelector('.nav-toggle-btn') || (navTogglers[0] || null);

const toggleNavbar = () => {
  if (!navbar) return;
  const isOpen = navbar.classList.toggle('active');
  if (navToggleBtn) { navToggleBtn.classList.toggle('active', isOpen); navToggleBtn.setAttribute('aria-expanded', String(isOpen)); }
  if (overlay) overlay.classList.toggle('active', isOpen);
  document.body.classList.toggle('nav-active', isOpen);
};

addEventOnElements(navTogglers, 'click', e => { e.preventDefault(); toggleNavbar(); });

if (overlay) overlay.addEventListener('click', () => {
  if (!navbar) return;
  navbar.classList.remove('active');
  if (navToggleBtn) { navToggleBtn.classList.remove('active'); navToggleBtn.setAttribute('aria-expanded', 'false'); }
  overlay.classList.remove('active');
  document.body.classList.remove('nav-active');
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 900 && navbar && navbar.classList.contains('active')) {
    navbar.classList.remove('active');
    if (navToggleBtn) { navToggleBtn.classList.remove('active'); navToggleBtn.setAttribute('aria-expanded', 'false'); }
    if (overlay) overlay.classList.remove('active');
    document.body.classList.remove('nav-active');
  }
});




const sliders = document.querySelectorAll("[data-slider]");

const initSlider = function(currentSlider){

  const sliderContainer = currentSlider.querySelector("[data-slider-container]");
  const sliderPrevBtn = currentSlider.querySelector("[data-slider-prev]");
  const sliderNextBtn = currentSlider.querySelector("[data-slider-next]");

  let totalSliderVisibleItems = Number(getComputedStyle(currentSlider).getPropertyValue("--slider-items"));
  let totalSlidableItems = sliderContainer.childElementCount - totalSliderVisibleItems;

  let currentSlidePos = 0;

  const moveSliderItem = function () {
    sliderContainer.style.transform = `translateX(-${sliderContainer.children[currentSlidePos].offsetLeft}px)`;
  }

  const slideNext = function () {
    const slideEnd = currentSlidePos >= totalSlidableItems;

    if (slideEnd) {
      currentSlidePos = 0;
    } else{
      currentSlidePos++;
    }

    moveSliderItem();
  }

  sliderNextBtn.addEventListener("click", slideNext);


  const slidePrev = function () {
    if (currentSlidePos <= 0 ){
      currentSlidePos = totalSlidableItems;
    } else {
      currentSlidePos--;
    }

    moveSliderItem();
  }

  sliderPrevBtn.addEventListener("click", slidePrev);
  const dontHaveExtraItem = totalSlidableItems <= 0;
  if (dontHaveExtraItem){
    sliderNextBtn.style.display = 'none';
    sliderPrevBtn.style.display = 'none';
  }

  currentSlider.addEventListener("wheel", function (event) {
    if (event.shiftKey && event.deltaY > 0) slideNext();
    if (event.shiftKey && event.deltaY < 0) slidePrev();
  });



  window.addEventListener("resize", function(){
    totalSliderVisibleItems = Number(getComputedStyle(currentSlider).getPropertyValue("--slider-items"));
    let totalSlidableItems = sliderContainer.childElementCount - totalSliderVisibleItems;

    moveSliderItem();
  });



}

for (let i = 0, len = sliders.length; i < len; i++ ) { initSlider(sliders[i]); }





document.addEventListener("DOMContentLoaded", () => {
  const portfolioCards = document.querySelectorAll(".portfolio-card");

  portfolioCards.forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.classList.add("active");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("active");
    });
  });
});










document.addEventListener('DOMContentLoaded', () => {

  const toggleBtn = document.querySelector('.nav-toggle-btn');
  const navLinks = document.querySelectorAll('.navbar-link');
  let alreadyTyping = false;


  function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  const pause = ms => new Promise(r => setTimeout(r, ms));


  async function typeText(el, text) {
    el.textContent = '';
    el.style.visibility = 'visible';

    for (let i = 0; i < text.length; i++) {


      if (Math.random() < 0.1) {
        await pause(rand(80, 150));
      }


      if (Math.random() < 0.02 && el.textContent.length > 2) {
        el.textContent = el.textContent.slice(0, -1);
        await pause(rand(60, 120));
      }

      el.textContent += text[i];
      await pause(rand(35, 90)); 
    }
  }

  async function startTyping() {
    if (alreadyTyping) return;
    alreadyTyping = true;


    navLinks.forEach(link => {
      link.dataset.text = link.textContent.trim();
      link.textContent = '';
      link.style.visibility = 'hidden';
    });


    console.log('Ждём, пока человек соберётся...');
    await pause(700);

    console.log('Печатает меню...');
    for (const link of navLinks) {
      await typeText(link, link.dataset.text);
      await pause(rand(250, 500)); 
    }

    console.log('Готово.');
    alreadyTyping = false;
  }

  toggleBtn.addEventListener('click', startTyping);

});



document.addEventListener("DOMContentLoaded", function () {

  const progressBars = document.querySelectorAll(".progress");


  const fillProgress = (bar) => {
    const target = bar.dataset.progress;
    bar.style.width = target + "%";
  };


  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        fillProgress(entry.target);


        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });


  progressBars.forEach((bar, i) => {

    setTimeout(() => {
      observer.observe(bar);
    }, i * 200);
  });

});







document.addEventListener("DOMContentLoaded", () => {
  const revealEls = document.querySelectorAll("[data-reveal]");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  revealEls.forEach(el => observer.observe(el));
});






// плавное появление элементов только в футере
document.addEventListener("DOMContentLoaded", function() {

  const footerItems = document.querySelectorAll("[data-footer-reveal]");
  if (!footerItems.length) return;

  function fadeInFooter(entries, observer) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("footer-visible");
        observer.unobserve(entry.target);
      }
    });
  }

  const observer = new IntersectionObserver(fadeInFooter, {
    threshold: 0.3
  });

  footerItems.forEach((item, i) => {
    item.style.setProperty("--i", i);
    observer.observe(item);
  });

});



document.addEventListener("DOMContentLoaded", function() {
  const header = document.querySelector("header");
  if (!header) return;

  setTimeout(() => {
    header.classList.add("header-visible");
  }, 500);
});



