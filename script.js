// Shi's Game Night — shared scripts (slideshow)
// Vanilla JS, no dependencies. Runs only on pages that contain a .slideshow.

(function () {
  var slideshow = document.querySelector(".slideshow");
  if (!slideshow) return;

  var slides = slideshow.querySelectorAll(".slide");
  if (slides.length === 0) return;

  var dotsWrap = document.querySelector(".slide-dots");
  var current = 0;
  var timer = null;
  var DELAY = 5000;

  // Build one dot per slide.
  var dots = [];
  if (dotsWrap) {
    slides.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", "Go to slide " + (i + 1));
      dot.addEventListener("click", function () {
        show(i);
        restart();
      });
      dotsWrap.appendChild(dot);
      dots.push(dot);
    });
  }

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.classList.toggle("current", i === current);
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle("current", i === current);
    });
  }

  function next() { show(current + 1); }
  function prev() { show(current - 1); }

  function restart() {
    if (timer) clearInterval(timer);
    if (slides.length > 1) timer = setInterval(next, DELAY);
  }

  var nextBtn = slideshow.querySelector(".slide-btn.next");
  var prevBtn = slideshow.querySelector(".slide-btn.prev");
  if (nextBtn) nextBtn.addEventListener("click", function () { next(); restart(); });
  if (prevBtn) prevBtn.addEventListener("click", function () { prev(); restart(); });

  show(0);
  restart();
})();
