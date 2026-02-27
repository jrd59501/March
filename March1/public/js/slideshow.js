(function () {
  // Sets up slideshow controls and autoplay for home page image highlights.
  function initSlideshow() {
    const root = document.getElementById('marchSlideshow');
    if (!root) {
      return;
    }

    const slides = Array.from(root.querySelectorAll('[data-slide]'));
    const prevBtn = root.querySelector('[data-slide-action="prev"]');
    const nextBtn = root.querySelector('[data-slide-action="next"]');

    if (!slides.length || !prevBtn || !nextBtn) {
      return;
    }

    let activeIndex = slides.findIndex(function (slide) {
      return slide.classList.contains('is-active');
    });

    if (activeIndex < 0) {
      activeIndex = 0;
      slides[0].classList.add('is-active');
    }

    // Shows one slide and hides the others.
    function show(index) {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        slide.classList.toggle('is-active', i === activeIndex);
      });
    }

    prevBtn.addEventListener('click', function () {
      show(activeIndex - 1);
    });

    nextBtn.addEventListener('click', function () {
      show(activeIndex + 1);
    });

    // Auto-advance every 5.5 seconds.
    window.setInterval(function () {
      show(activeIndex + 1);
    }, 5500);
  }

  window.addEventListener('DOMContentLoaded', initSlideshow);
})();
