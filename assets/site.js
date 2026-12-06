(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a") && window.matchMedia("(max-width: 1100px)").matches) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var banner = document.querySelector(".ibanner");
  if (!banner) return;

  var slides = Array.prototype.slice.call(banner.querySelectorAll(".slide"));
  var dots = Array.prototype.slice.call(banner.querySelectorAll(".banner-dot"));
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var idx = 0;
  var timer = null;

  function show(next) {
    idx = (next + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.classList.toggle("on", i === idx);
      slide.setAttribute("aria-hidden", String(i !== idx));
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle("on", i === idx);
      dot.setAttribute("aria-selected", String(i === idx));
      dot.tabIndex = i === idx ? 0 : -1;
    });
  }

  function stop() {
    if (timer) window.clearInterval(timer);
    timer = null;
  }

  function start() {
    stop();
    if (!reduceMotion.matches && !document.hidden) {
      timer = window.setInterval(function () { show(idx + 1); }, 5200);
    }
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener("click", function () { show(i); start(); });
    dot.addEventListener("keydown", function (event) {
      var next = null;
      if (event.key === "ArrowRight") next = (i + 1) % dots.length;
      if (event.key === "ArrowLeft") next = (i - 1 + dots.length) % dots.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = dots.length - 1;
      if (next !== null) {
        event.preventDefault();
        dots[next].focus();
        show(next);
        start();
      }
    });
  });

  banner.addEventListener("mouseenter", stop);
  banner.addEventListener("mouseleave", start);
  banner.addEventListener("focusin", stop);
  banner.addEventListener("focusout", start);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else start();
  });
  if (reduceMotion.addEventListener) reduceMotion.addEventListener("change", start);

  show(0);
  start();
})();
