
document.addEventListener("DOMContentLoaded", function () {
  if (typeof ScrollReveal !== "function") return; // CDN didn't load — page still works, just without the animation.

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var sr = ScrollReveal({
    distance: reduceMotion ? "0px" : "24px",
    duration: reduceMotion ? 1 : 600,
    easing: "ease-out",
    reset: false,
    mobile: true,
  });

  sr.reveal("section > h2", { interval: 60 });
  sr.reveal("#projects > article, #projects > details", {
    origin: "bottom",
    interval: 120,
  });
  sr.reveal("figure", { origin: "bottom" });
  sr.reveal("#experience table", { origin: "bottom" });
});
