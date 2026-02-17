// ================================
// SCROLL SUAVE + FECHAR MENU
// ================================

const navLinks = document.querySelector('.nav-links');

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));

    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }

    // Fecha menu mobile após clique
    navLinks.classList.remove('active');
  });
});


// ================================
// MENU HAMBURGER
// ================================

const toggle = document.querySelector('.menu-toggle');

toggle.addEventListener('click', () => {
  const isExpanded = navLinks.classList.toggle('active');
  toggle.setAttribute('aria-expanded', isExpanded);
});


// ================================
// CONTADORES (% ou dias)
// ================================

document.addEventListener("DOMContentLoaded", () => {

  const counters = document.querySelectorAll(".contador");

  const animateCounter = (el) => {

    if(el.classList.contains("done")) return;

    el.classList.add("done");

    const target = Number(el.dataset.target);
    const type = el.dataset.type || "percent"; // default %

    const duration = 1500;
    const startTime = performance.now();

    function update(time){

      const progress = Math.min((time - startTime) / duration, 1);
      const value = Math.floor(progress * target);

      if(type === "dias"){
        el.textContent = value + " dias";
      } else {
        el.textContent = value + "%";
      }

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
