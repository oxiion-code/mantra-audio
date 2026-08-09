(function () {
  "use strict";

  var stickyCta = document.getElementById("stickyCta");
  var hero = document.querySelector(".hero");
  if (!stickyCta || !hero) return;

  // Show the sticky CTA once the visitor has scrolled past the hero section.
  var isMobile = window.matchMedia("(max-width: 899px)").matches;

  function updateMobileFlag() {
    isMobile = window.matchMedia("(max-width: 899px)").matches;
    stickyCta.style.display = isMobile ? "block" : "none";
  }
  updateMobileFlag();
  window.addEventListener("resize", updateMobileFlag, { passive: true });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!isMobile) {
            stickyCta.classList.remove("visible");
            return;
          }
          // When hero is NOT intersecting (scrolled past), show sticky CTA.
          if (!entry.isIntersecting) {
            stickyCta.classList.add("visible");
          } else {
            stickyCta.classList.remove("visible");
          }
        });
      },
      { root: null, threshold: 0, rootMargin: "-10% 0px 0px 0px" }
    );
    observer.observe(hero);
  } else {
    // Fallback for older browsers without IntersectionObserver.
    window.addEventListener(
      "scroll",
      function () {
        if (!isMobile) return;
        var heroBottom = hero.getBoundingClientRect().bottom;
        if (heroBottom < 0) {
          stickyCta.classList.add("visible");
        } else {
          stickyCta.classList.remove("visible");
        }
      },
      { passive: true }
    );
  }
})();
