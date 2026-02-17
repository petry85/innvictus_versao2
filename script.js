document.addEventListener("DOMContentLoaded", () => {

  /* ======================
     MENU HAMBURGER
  ====================== */

  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    toggle.setAttribute('aria-expanded', isOpen);
  });

  // Fecha menu ao clicar em link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      toggle.setAttribute('aria-expanded', false);
    });
  });

  // Fecha menu ao clicar fora
  document.addEventListener('click', e => {
    if (!e.target.closest('.navbar')) {
      navLinks.classList.remove('active');
      toggle.setAttribute('aria-expanded', false);
    }
  });

  /* ======================
     SCROLL SUAVE
  ====================== */

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ======================
     CONTADORES
  ====================== */

  const counters = document.querySelectorAll(".contador");

  const animateCounter = el => {

    if(el.classList.contains("done")) return;

    el.classList.add("done");

    const target = Number(el.dataset.target);
    const isDias = el.textContent.toLowerCase().includes("dias");

    const duration = 1500;
    const startTime = performance.now();

    function update(time){

      const progress = Math.min((time - startTime) / duration, 1);
      const value = Math.floor(progress * target);

      el.textContent = isDias ? `${value} dias` : `${value}%`;

      if(progress < 1){
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach(c => observer.observe(c));

});
