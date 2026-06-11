/* SGMTS landing — GSAP choreography.
   Everything is gated: no GSAP, or reduced motion, and the page is fully
   readable static. */
(function () {
  if (!window.gsap) return;

  gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin);
  document.documentElement.classList.add("is-ready");

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    new URLSearchParams(location.search).has("static");

  /* ---------- nav state ---------- */
  ScrollTrigger.create({
    start: "top -80",
    onUpdate: function (self) {
      document.getElementById("nav").classList.toggle("scrolled", self.scroll() > 80);
    }
  });

  if (reduce) return; // static page below this line

  // Fonts change line breaks; split text only once they're in.
  if (document.fonts && document.fonts.status !== "loaded") {
    document.fonts.ready.then(init);
  } else {
    init();
  }

  function init() {

  var EASE = "expo.out";

  /* ---------- hero load choreography ---------- */
  var heroTl = gsap.timeline({ defaults: { ease: EASE } });

  var split = new SplitText(".hero-title .line", { type: "lines", linesClass: "line-inner" });
  split.lines.forEach(function (line) {
    var mask = document.createElement("span");
    mask.className = "line-mask";
    line.parentNode.insertBefore(mask, line);
    mask.appendChild(line);
  });

  heroTl
    .from(".line-inner", { yPercent: 112, duration: 1.25, stagger: 0.09 }, 0.15)
    .from(".hero-eyebrow", { y: 18, autoAlpha: 0, duration: 0.9 }, 0.1)
    .from(".hero-sub, .hero-actions", { y: 26, autoAlpha: 0, duration: 1, stagger: 0.1 }, 0.6)
    .from(".hero-panel", { y: 60, autoAlpha: 0, duration: 1.3 }, 0.45)
    .from(".hero-zh", { autoAlpha: 0, y: -14, duration: 0.9 }, 1.0)
    .from(".hero-foot > *", { y: 16, autoAlpha: 0, duration: 0.8, stagger: 0.07 }, 0.9);

  // circuit traces draw in
  gsap.utils.toArray(".hero-circuit .trace").forEach(function (path, i) {
    var len = path.getTotalLength();
    gsap.fromTo(path,
      { strokeDasharray: len, strokeDashoffset: len },
      { strokeDashoffset: 0, duration: 2.2, delay: 0.3 + i * 0.18, ease: "power3.inOut" });
  });
  gsap.from(".hero-circuit .node", { scale: 0, transformOrigin: "center", duration: 0.6, stagger: 0.12, delay: 1.6, ease: "back.out(2)" });

  // orange dot endlessly rides the main trace
  gsap.to("#heroDot", {
    motionPath: { path: "#trace-main", align: "#trace-main", alignOrigin: [0.5, 0.5] },
    duration: 9, repeat: -1, ease: "none", delay: 1.2
  });

  // subtle parallax on hero panel image
  gsap.to(".hero-panel img", {
    yPercent: 8, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });

  /* ---------- generic section reveals ---------- */
  gsap.utils.toArray([".statement .eyebrow", ".features .eyebrow", ".news .eyebrow"]).forEach(function (el) {
    gsap.from(el, {
      y: 20, autoAlpha: 0, duration: 0.9, ease: EASE,
      scrollTrigger: { trigger: el, start: "top 88%" }
    });
  });

  gsap.utils.toArray(".display:not(.hero-title)").forEach(function (el) {
    gsap.from(el, {
      y: 44, autoAlpha: 0, duration: 1.1, ease: EASE,
      scrollTrigger: { trigger: el, start: "top 86%" }
    });
  });

  // statement builds word by word as you scroll through it
  var stSplit = new SplitText("#statementText", { type: "words" });
  gsap.from(stSplit.words, {
    autoAlpha: 0.12, y: 6, stagger: 0.02, duration: 0.4, ease: "power2.out",
    scrollTrigger: { trigger: "#statementText", start: "top 80%", end: "top 35%", scrub: 0.6 }
  });

  /* ---------- ledger counters ---------- */
  gsap.utils.toArray(".ledger-row").forEach(function (row, i) {
    gsap.from(row, {
      y: 36, autoAlpha: 0, duration: 0.9, delay: i * 0.05, ease: EASE,
      scrollTrigger: { trigger: row, start: "top 90%" }
    });
    var num = row.querySelector(".count");
    if (!num) return;
    var target = parseFloat(num.dataset.count);
    var decimals = parseInt(num.dataset.decimals || "0", 10);
    var proxy = { v: 0 };
    num.textContent = (0).toLocaleString("en-US", { minimumFractionDigits: decimals });
    gsap.to(proxy, {
      v: target, duration: 1.8, ease: "power4.out",
      scrollTrigger: { trigger: row, start: "top 85%" },
      onUpdate: function () {
        num.textContent = proxy.v.toLocaleString("en-US", {
          minimumFractionDigits: decimals, maximumFractionDigits: decimals
        });
      }
    });
  });

  /* ---------- route schematic: scrubbed draw ---------- */
  var routePath = document.getElementById("routePath");
  if (routePath) {
    var rLen = routePath.getTotalLength();
    gsap.set(routePath, { strokeDasharray: rLen, strokeDashoffset: rLen });
    gsap.set("#routeDot", { autoAlpha: 0 });

    var routeTl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: ".route-map",
        start: "top 72%",
        end: "bottom 55%",
        scrub: 0.8
      }
    });

    routeTl
      .from(".r-lr, .r-linename-lr", { autoAlpha: 0, duration: 0.06 }, 0)
      .from(".r-tml, .r-linename-tml", { autoAlpha: 0, duration: 0.08 }, 0.18)
      .to("#routeDot", { autoAlpha: 1, duration: 0.02 }, 0)
      .to(routePath, { strokeDashoffset: 0, duration: 1 }, 0)
      .to("#routeDot", {
        motionPath: { path: "#routePath", align: "#routePath", alignOrigin: [0.5, 0.5] },
        duration: 1
      }, 0);

    // stations pop as the line passes (bottom → top order in DOM)
    gsap.utils.toArray(".r-stop").forEach(function (stop, i) {
      routeTl.from(stop, { scale: 0, transformOrigin: "center", duration: 0.05, ease: "back.out(3)" }, i * 0.14);
    });

    // walkway interchanges appear as the line reaches them
    routeTl
      .from(".r-link-lr, .r-xstop-lr", { autoAlpha: 0, scale: 0.5, transformOrigin: "center", duration: 0.06, ease: "back.out(2)" }, 0.04)
      .from(".r-link-tml, .r-xstop-tml", { autoAlpha: 0, scale: 0.5, transformOrigin: "center", duration: 0.06, ease: "back.out(2)" }, 0.28)
      .from(".r-depot", { autoAlpha: 0, scale: 0.6, transformOrigin: "center", duration: 0.08 }, 0.68);

    // labels fade in at their position along the line
    gsap.utils.toArray(".r-label").forEach(function (label) {
      var pos = parseFloat(label.dataset.pos || 0) * 0.9;
      routeTl.from(label, { autoAlpha: 0, x: 14, duration: 0.08, ease: "power2.out" }, pos);
    });
  }

  // route copy reveal
  gsap.from(".route-sticky > *", {
    y: 30, autoAlpha: 0, duration: 1, stagger: 0.08, ease: EASE,
    scrollTrigger: { trigger: ".route", start: "top 75%" }
  });

  /* ---------- feature chapters ---------- */
  gsap.utils.toArray(".chapter").forEach(function (ch) {
    var media = ch.querySelector(".chapter-media");
    var body = ch.querySelectorAll(".chapter-body > *");

    gsap.from(media, {
      y: 60, autoAlpha: 0, duration: 1.2, ease: EASE,
      scrollTrigger: { trigger: ch, start: "top 78%" }
    });
    gsap.from(body, {
      y: 34, autoAlpha: 0, duration: 1, stagger: 0.07, ease: EASE,
      scrollTrigger: { trigger: ch, start: "top 72%" }
    });

    // parallax inside each frame
    ch.querySelectorAll(".frame > img").forEach(function (img, i) {
      var drift = i % 2 ? 4 : 6;
      gsap.fromTo(img, { yPercent: -drift, scale: 1.12 }, {
        yPercent: drift, scale: 1.12, ease: "none",
        scrollTrigger: { trigger: ch, start: "top bottom", end: "bottom top", scrub: true }
      });
    });
  });

  /* ---------- news rows ---------- */
  gsap.from(".news-list li", {
    y: 26, autoAlpha: 0, duration: 0.8, stagger: 0.06, ease: EASE,
    scrollTrigger: { trigger: ".news-list", start: "top 85%" }
  });
  gsap.from(".news-aside > *", {
    y: 26, autoAlpha: 0, duration: 0.8, stagger: 0.06, ease: EASE,
    scrollTrigger: { trigger: ".news-aside", start: "top 85%" }
  });

  /* ---------- footer ---------- */
  gsap.from(".footer-grid > *", {
    y: 30, autoAlpha: 0, duration: 1, stagger: 0.1, ease: EASE,
    scrollTrigger: { trigger: ".footer", start: "top 88%" }
  });

  ScrollTrigger.refresh();
  } // end init
})();
