(function () {
  "use strict";

  /* Sticky nav shadow */
  var nav = document.querySelector(".nav");
  var onScroll = function () {
    nav.classList.toggle("is-stuck", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  var burger = document.getElementById("navBurger");
  var links = document.getElementById("navLinks");
  burger.addEventListener("click", function () {
    var open = links.classList.toggle("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      links.classList.remove("is-open");
      burger.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  /* Scroll reveal */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* Active-link highlight */
  var sections = ["tentang", "perawatan", "kenapa", "testimoni", "lokasi"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  var navAnchors = Array.prototype.slice.call(
    document.querySelectorAll('.nav__links a[href^="#"]')
  );
  var setActive = function (id) {
    navAnchors.forEach(function (a) {
      a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
    });
  };
  if ("IntersectionObserver" in window) {
    var sectionIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach(function (s) { sectionIO.observe(s); });
  }

  /* Footer year */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* Testimonial marquee: duplicate each column's cards so translateY(-50%)
     lands exactly on the copy, making the loop seamless. The animation only
     turns on once the clone exists. */
  var tracks = document.querySelectorAll(".tcol__track");
  tracks.forEach(function (track) {
    var cards = Array.prototype.slice.call(track.children);
    cards.forEach(function (card) {
      var clone = card.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });
    track.classList.add("is-looping");
  });

  /* Cinematic hero video: honor reduced-motion, allow manual pause, and
     stop playback while the hero is off-screen so it costs nothing to
     scroll past. */
  var cineVideo = document.getElementById("cineVideo");
  var cineToggle = document.getElementById("cineToggle");
  if (cineVideo && cineToggle) {
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    var userPaused = calm.matches;

    var syncButton = function () {
      var playing = !cineVideo.paused;
      cineToggle.setAttribute("aria-pressed", String(playing));
      cineToggle.setAttribute("aria-label", playing ? "Jeda video latar" : "Putar video latar");
    };

    if (calm.matches) {
      cineVideo.removeAttribute("autoplay");
      cineVideo.pause();
    }
    syncButton();

    cineToggle.addEventListener("click", function () {
      if (cineVideo.paused) {
        userPaused = false;
        cineVideo.play().catch(function () {});
      } else {
        userPaused = true;
        cineVideo.pause();
      }
      syncButton();
    });
    cineVideo.addEventListener("play", syncButton);
    cineVideo.addEventListener("pause", syncButton);

    if ("IntersectionObserver" in window) {
      var cineIO = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !userPaused) {
              cineVideo.play().catch(function () {});
            } else if (!entry.isIntersecting) {
              cineVideo.pause();
            }
          });
        },
        { threshold: 0.15 }
      );
      cineIO.observe(cineVideo);
    }
  }

  /* Map fallback. The iframe's own `load` event cannot be used as a success
     signal: it fires for the browser's error page too, so a blocked or
     unreachable OSM would still look "loaded". The iframe is cross-origin, so
     its contents can't be inspected either. Instead probe a tile the embed
     itself requests — it answers the only question that matters (is the tile
     host reachable?) and normally resolves straight from cache once the map
     has painted. The iframe is loading="lazy", so wait until it nears the
     viewport before probing. Either way the address card and "Open in Google
     Maps" button stay usable. */
  var gmap = document.getElementById("gmap");
  var fallback = document.getElementById("mapFallback");
  if (gmap && fallback) {
    var TILE = "https://tile.openstreetmap.org/16/51793/32600.png"; /* marker's tile @ z16 */
    var settled = false;
    var showFallback = function () {
      if (settled) return;
      settled = true;
      gmap.style.visibility = "hidden";
      fallback.hidden = false;
    };
    var keepMap = function () {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
    };

    var timer;
    var probe = function () {
      var img = new Image();
      img.onload = keepMap;
      img.onerror = showFallback;
      img.src = TILE;
      timer = window.setTimeout(showFallback, 8000); /* stalled network */
    };

    if ("IntersectionObserver" in window) {
      var mapIO = new IntersectionObserver(
        function (entries) {
          if (entries[0].isIntersecting) {
            mapIO.disconnect();
            probe();
          }
        },
        { rootMargin: "300px" }
      );
      mapIO.observe(gmap);
    } else {
      probe();
    }
  }
})();
