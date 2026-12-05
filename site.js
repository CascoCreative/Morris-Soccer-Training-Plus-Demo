/* Morris Soccer Training: Plus plan demo.
   Animations use GSAP + ScrollTrigger (scroll effects) and Lenis (smooth scrolling).
   Everything is skipped for visitors who turn on "reduce motion". */
(function () {
  var html = document.documentElement;
  var reduce = html.classList.contains("reduce");
  var g = window.gsap, ST = window.ScrollTrigger;
  var fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();

  function done() { html.classList.remove("pre"); }
  var motion = !reduce && g && ST;
  if (!motion) {
    html.classList.remove("first-visit", "trans-in");
    done();
  } else {
    g.registerPlugin(ST);
  }

  /* ---------- smooth scroll ---------- */
  var lenis = null;
  if (motion && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ST.update);
    g.ticker.add(function (t) { lenis.raf(t * 1000); });
    g.ticker.lagSmoothing(0);
  }
  function scrollTo(target) { if (lenis) lenis.scrollTo(target, { offset: -80 }); else target.scrollIntoView(); }
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var t = a.getAttribute("href").length > 1 && $(a.getAttribute("href"));
      if (t) { e.preventDefault(); scrollTo(t); }
    });
  });

  /* ---------- header + menu ---------- */
  var hd = $(".hd"), lastY = 0;
  function onScroll() {
    var sy = window.scrollY;
    hd.classList.toggle("solid", sy > 40);
    if (!html.classList.contains("menu-open")) hd.classList.toggle("hidden", sy > 400 && sy > lastY);
    lastY = sy;
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var mb = $(".menu-btn");
  function setMenu(open) {
    html.classList.toggle("menu-open", open);
    mb.setAttribute("aria-expanded", open); mb.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (lenis) open ? lenis.stop() : lenis.start();
    $$(".menu>a").forEach(function (a, i) { a.style.transitionDelay = open ? (0.15 + i * 0.05) + "s" : "0s"; });
  }
  mb.addEventListener("click", function () { setMenu(!html.classList.contains("menu-open")); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { setMenu(false); closeLb(); } });

  /* ---------- page transitions ---------- */
  var curtain = $(".curtain");
  try { sessionStorage.removeItem("mst-trans"); } catch (e) {}
  if (motion && html.classList.contains("trans-in")) {
    g.fromTo(curtain, { scaleY: 1, transformOrigin: "top" }, { scaleY: 0, duration: 0.8, ease: "power4.inOut", delay: 0.05,
      onComplete: function () { html.classList.remove("trans-in"); g.set(curtain, { clearProps: "all" }); } });
  }
  if (motion) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.hasAttribute("download")) return;
      var href = a.getAttribute("href") || "";
      if (!/^[\w-]+\.html(#.*)?$/.test(href) && href !== "/") return;
      if (a.pathname === location.pathname && a.hash) return;
      e.preventDefault();
      try { sessionStorage.setItem("mst-trans", "1"); } catch (err) {}
      setMenu(false);
      g.fromTo(curtain, { scaleY: 0, transformOrigin: "bottom" }, { scaleY: 1, duration: 0.6, ease: "power4.inOut",
        onComplete: function () { location.href = a.href; } });
      g.fromTo($("span", curtain), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, delay: 0.25 });
    });
    window.addEventListener("pageshow", function (e) { if (e.persisted) { g.set(curtain, { scaleY: 0 }); html.classList.remove("trans-in"); } });
  }

  /* ---------- text splitting ---------- */
  function splitWords(el, cls) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (t) {
      var parts = t.textContent.split(/(\s+)/), frag = document.createDocumentFragment();
      parts.forEach(function (p) {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(" ")); return; }
        if (cls === "sw") { var s = document.createElement("span"); s.className = "sw"; s.textContent = p; frag.appendChild(s); return; }
        var w = document.createElement("span"); w.className = "w";
        var i = document.createElement("span"); i.className = "wi"; i.textContent = p;
        w.appendChild(i); frag.appendChild(w);
      });
      t.parentNode.replaceChild(frag, t);
    });
    return $$(cls === "sw" ? ".sw" : ".wi", el);
  }

  var heroIn = function () {};
  if (motion) {
    $$("[data-split]").forEach(function (el) {
      var words = splitWords(el, "w"), mode = el.getAttribute("data-split");
      g.set(words, { yPercent: 115 });
      var anim = { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.06 };
      if (mode === "hero") heroIn = function (d) {
        g.to(words, Object.assign({}, anim, { delay: d || 0, duration: 1.3, stagger: 0.08 }));
        g.to(".hero [data-rv]", { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.12, delay: (d || 0) + 0.4 });
      };
      else if (mode === "load") g.to(words, Object.assign({}, anim, { delay: html.classList.contains("trans-in") ? 0.45 : 0.15 }));
      else g.to(words, Object.assign({}, anim, { scrollTrigger: { trigger: el, start: "top 88%" } }));
    });

    /* fade-up reveals */
    var rv = $$("[data-rv]").filter(function (e) { return !e.closest(".hero,.phero"); });
    var top = $$(".hero [data-rv],.phero [data-rv]");
    g.set(rv.concat(top), { opacity: 0, y: 40 });
    if (!$(".hero")) g.to(top, { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.1, delay: html.classList.contains("trans-in") ? 0.55 : 0.25 });
    ST.batch(rv, { start: "top 90%", once: true, onEnter: function (els) {
      g.to(els, { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.08, overwrite: true });
    } });

    /* statement: words light up as you scroll */
    $$("[data-scrub]").forEach(function (el) {
      var w = splitWords(el, "sw");
      g.to(w, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } });
    });

    /* clip reveal for framed images */
    $$("[data-reveal]").forEach(function (el) {
      g.fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.4, ease: "power4.inOut", scrollTrigger: { trigger: el, start: "top 85%" } });
    });

    /* parallax images */
    $$(".phero-img img").forEach(function (img) {
      g.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: img.closest(".phero"), start: "top top", end: "bottom top", scrub: true } });
    });
    $$("[data-par]").forEach(function (img) {
      if (img.closest(".phero")) return;
      var a = +img.getAttribute("data-par") || 10;
      g.fromTo(img, { yPercent: -a / 2, scale: 1.12 }, { yPercent: a / 2, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true } });
    });
    done();
  }

  /* ---------- loader + hero ---------- */
  var vid = $("#hero-vid");
  function loadVideo(v) {
    var save = navigator.connection && navigator.connection.saveData;
    if (!v || save || reduce) return;
    v.src = v.getAttribute(innerWidth < 760 ? "data-src-sm" : "data-src-lg");
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  loadVideo(vid);
  if (motion && html.classList.contains("first-visit")) {
    if (lenis) lenis.stop();
    var n = { v: 0 }, out = $("#ld-n");
    var tl = g.timeline();
    tl.to(n, { v: 100, duration: 1.8, ease: "power2.inOut", onUpdate: function () { out.textContent = Math.round(n.v); } })
      .to(".ld-bar i", { scaleX: 1, duration: 1.8, ease: "power2.inOut" }, 0)
      .to(".ld-inner", { opacity: 0, duration: 0.3 })
      .to(".ld-bar", { scaleX: 0, transformOrigin: "right", duration: 0.4, ease: "power2.in" }, "<")
      .to(".ld-top", { yPercent: -100, duration: 1.1, ease: "power4.inOut" })
      .to(".ld-bot", { yPercent: 100, duration: 1.1, ease: "power4.inOut" }, "<")
      .fromTo(".hero-media", { scale: 1.25 }, { scale: 1, duration: 1.8, ease: "power3.out" }, "<")
      .add(function () { heroIn(0); if (lenis) lenis.start(); }, "<0.35")
      .add(function () { html.classList.remove("first-visit"); try { sessionStorage.setItem("mst-seen", "1"); } catch (e) {} });
  } else if (motion) {
    heroIn(html.classList.contains("trans-in") ? 0.45 : 0.1);
  }
  if (motion && $("[data-hero-media]")) {
    g.to("[data-hero-media]", { yPercent: 18, scale: 1.08, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    g.to("[data-hero-text]", { yPercent: -25, opacity: 0, ease: "none", scrollTrigger: { trigger: ".hero", start: "40% top", end: "bottom top", scrub: true } });
  }

  /* ---------- counters ---------- */
  $$("[data-count]").forEach(function (el) {
    var to = +el.getAttribute("data-count");
    if (!motion) return;
    var o = { v: 0 };
    el.textContent = "0";
    ST.create({ trigger: el, start: "top 92%", once: true, onEnter: function () {
      g.to(o, { v: to, duration: 2, ease: "power3.out", onUpdate: function () { el.textContent = Math.round(o.v).toLocaleString(); } });
    } });
  });
  if (motion) $$("[data-fill]").forEach(function (el) {
    g.from(el, { scaleX: 0, duration: 1.6, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%" } });
  });

  /* ---------- career wall: on phones the centred photo is in colour ---------- */
  var wallMM = matchMedia("(hover:hover) and (min-width:900px)");
  if (ST && !reduce) {
    $$("[data-wall]").forEach(function (p) {
      ST.create({ trigger: p, start: "top 62%", end: "bottom 38%", toggleClass: { targets: p, className: "on" } });
    });
  } else {
    $$("[data-wall]").forEach(function (p) { p.classList.add("on"); });
  }

  /* ---------- horizontal pinned tracks (desktop) ---------- */
  if (motion) {
    var mm = g.matchMedia();
    mm.add("(min-width:900px)", function () {
      $$("[data-hs],[data-path]").forEach(function (sec) {
        var track = $(".hs-track,.path-track", sec), bar = $(".hs-bar i", sec);
        sec.classList.add("pin");
        var dist = function () { return Math.max(0, track.scrollWidth - innerWidth); };
        var tw = g.to(track, { x: function () { return -dist(); }, ease: "none",
          scrollTrigger: { trigger: sec, start: "top top", end: function () { return "+=" + dist(); }, pin: true, scrub: 1, invalidateOnRefresh: true } });
        if (bar) g.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { trigger: sec, start: "top top", end: function () { return "+=" + dist(); }, scrub: true } });
        return function () { sec.classList.remove("pin"); g.set(track, { clearProps: "x" }); tw.kill(); };
      });
    });
  }

  /* ---------- marquee: speeds up with scroll ---------- */
  var rows = $$("[data-marq]");
  if (motion && rows.length) {
    var vel = 0;
    if (lenis) lenis.on("scroll", function (l) { vel = l.velocity || 0; });
    var pos = rows.map(function () { return 0; });
    g.ticker.add(function () {
      rows.forEach(function (r, i) {
        var dir = +r.getAttribute("data-marq"), w = r.scrollWidth / 3;
        pos[i] -= (0.6 + Math.min(Math.abs(vel), 40) * 0.35) * dir;
        if (pos[i] <= -w) pos[i] += w; if (pos[i] > 0) pos[i] -= w;
        r.style.transform = "translate3d(" + pos[i] + "px,0,0)";
      });
      vel *= 0.92;
    });
  }

  /* ---------- photo strip ---------- */
  if (motion) $$("[data-strip]").forEach(function (s) {
    g.fromTo(s, { x: 0 }, { x: function () { return -(s.scrollWidth - innerWidth); }, ease: "none", scrollTrigger: { trigger: s, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
  });

  /* ---------- reviews ---------- */
  $$("[data-reviews]").forEach(function (box) {
    var slides = $$(".rev-slide", box), bars = $$(".rev-bars button", box), cur = 0, tw = null;
    function show(i) {
      slides[cur].classList.remove("on"); cur = i; slides[cur].classList.add("on");
      bars.forEach(function (b, k) { var bi = $("i", b); if (g) g.set(bi, { scaleX: k < cur ? 1 : 0 }); });
      if (motion) {
        g.fromTo($(".rev-q", slides[cur]), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" });
        if (tw) tw.kill();
        tw = g.fromTo($("i", bars[cur]), { scaleX: 0 }, { scaleX: 1, duration: 7, ease: "none", onComplete: function () { show((cur + 1) % slides.length); } });
      }
    }
    bars.forEach(function (b, i) { b.addEventListener("click", function () { show(i); }); });
    if (motion) ST.create({ trigger: box, start: "top 80%", once: true, onEnter: function () { show(0); } });
  });

  /* ---------- in-view videos ---------- */
  $$("video[data-autoplay]").forEach(function (v) {
    if (reduce) return;
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { if (!v.src) v.src = v.getAttribute("data-src-sm"); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.25 }).observe(v);
  });

  /* ---------- custom cursor + magnetic buttons ---------- */
  if (motion && fine) {
    html.classList.add("has-cursor");
    var cur = $(".cursor"), ring = $(".c-ring"), dot = $(".c-dot"), lbl = $(".c-ring b");
    var rx = g.quickTo(ring, "x", { duration: 0.45, ease: "power3" }), ry = g.quickTo(ring, "y", { duration: 0.45, ease: "power3" });
    var dx = g.quickTo(dot, "x", { duration: 0.08 }), dy = g.quickTo(dot, "y", { duration: 0.08 });
    window.addEventListener("pointermove", function (e) { rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY); });
    document.addEventListener("pointerover", function (e) {
      var t = e.target.closest("[data-cursor],a,button,summary,input,textarea,select");
      cur.classList.remove("big", "hover", "hide");
      if (!t) return;
      var c = t.getAttribute("data-cursor");
      if (c === "hide") { var inner = e.target.closest("a,button"); if (inner && inner !== t) cur.classList.add("hover"); else cur.classList.add("hide"); }
      else if (c && c !== "hover") { lbl.textContent = c; cur.classList.add("big"); }
      else cur.classList.add("hover");
    });
    document.addEventListener("pointerleave", function () { cur.classList.add("hide"); });

    $$("[data-mag]").forEach(function (el) {
      var s = +el.getAttribute("data-mag") || 20;
      var mx = g.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1,0.4)" }), my = g.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1,0.4)" });
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        mx(((e.clientX - r.left) / r.width - 0.5) * s * 2); my(((e.clientY - r.top) / r.height - 0.5) * s * 2);
      });
      el.addEventListener("pointerleave", function () { mx(0); my(0); });
    });

    /* service list: photo follows the cursor */
    var fl = $(".float-img"), fimg = fl && $("img", fl);
    $$("[data-float] li").forEach(function (li) {
      li.addEventListener("pointerenter", function () { fimg.src = li.getAttribute("data-img"); fl.classList.add("on"); });
      li.addEventListener("pointerleave", function () { fl.classList.remove("on"); });
    });
    if (fl) {
      var fx = g.quickTo(fl, "x", { duration: 0.6, ease: "power3" }), fy = g.quickTo(fl, "y", { duration: 0.6, ease: "power3" });
      window.addEventListener("pointermove", function (e) { fx(e.clientX + 30); fy(e.clientY - 180); });
    }
  }

  /* ---------- demo-only actions (payments, camp sign-up) ---------- */
  var toast = $(".toast"), tt;
  function showToast(title, text) {
    $("strong", toast).textContent = title; $("span", toast).textContent = text;
    toast.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove("on"); }, 5200);
  }
  $$('[data-demo="pay"]').forEach(function (b) {
    b.addEventListener("click", function () {
      showToast("Payments are off on this demo", "On a live site, this opens a secure Stripe checkout for " + b.getAttribute("data-what") + ".");
    });
  });
  $$("[data-demo-form]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      showToast("Sign-up is off on this demo", "On a live site, the coach gets this registration by email and the family can pay a deposit through Stripe.");
    });
  });

  /* ---------- countdown ---------- */
  $$("[data-countdown]").forEach(function (c) {
    var end = new Date(c.getAttribute("data-countdown")).getTime();
    function tick() {
      var s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      var v = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
      Object.keys(v).forEach(function (k) { $('[data-u="' + k + '"]', c).textContent = String(v[k]).padStart(2, "0"); });
    }
    tick(); setInterval(tick, 1000);
  });

  /* ---------- highlight lightbox ---------- */
  var lb = $(".lb"), lbv = lb && $("video", lb), lastFocus;
  function closeLb() { if (!lb || !lb.classList.contains("on")) return; lb.classList.remove("on"); lbv.pause(); if (lenis) lenis.start(); if (lastFocus) lastFocus.focus(); }
  if (lb) {
    $$("[data-lb]").forEach(function (b) {
      b.addEventListener("click", function () {
        lastFocus = b; $(".lb-t", lb).textContent = b.getAttribute("data-lb");
        lb.classList.add("on"); if (lenis) lenis.stop();
        $(".lb-x", lb).focus();
        var p = lbv.play(); if (p && p.catch) p.catch(function () {});
        if (motion) g.fromTo(".lb-box", { y: 40, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "power3.out" });
      });
    });
    $(".lb-x", lb).addEventListener("click", closeLb);
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  }

  /* ---------- FAQ open/close animation ---------- */
  $$(".faq details").forEach(function (d) {
    var sum = $("summary", d), ans = $(".ans", d);
    sum.addEventListener("click", function (e) {
      if (reduce || !ans.animate) return;
      e.preventDefault();
      if (d.open) {
        var a = ans.animate([{ height: ans.offsetHeight + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" });
        a.onfinish = function () { d.open = false; if (ST) ST.refresh(); };
      } else {
        d.open = true;
        ans.animate([{ height: "0px", opacity: 0 }, { height: ans.offsetHeight + "px", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)" }).onfinish = function () { if (ST) ST.refresh(); };
      }
    });
  });

  window.addEventListener("load", function () { if (ST) ST.refresh(); });
})();

/* ---------- inquiry form (Formspree) ---------- */
(function () {
  var form = document.getElementById("inquiry-form");
  if (!form) return;
  // Formspree endpoint. For a new client site, replace this with their own form URL.
  var ENDPOINT = "https://formspree.io/f/mdegqgdo";
  var sent = document.getElementById("sent");
  var btn = document.getElementById("submit-btn");
  var formError = document.getElementById("form-error");
  var FRIENDLY = "We couldn't send your message. Please try again.";
  var fields = ["name", "email", "phone", "playerAge", "message"];
  var label = btn.firstChild.textContent;
  function el(n) { return form.elements[n]; }
  function setError(n, msg) {
    var p = document.getElementById("err-" + n), input = el(n);
    if (p) p.textContent = msg || "";
    if (input) {
      if (msg) { input.setAttribute("aria-invalid", "true"); input.setAttribute("aria-describedby", "err-" + n); }
      else { input.removeAttribute("aria-invalid"); input.removeAttribute("aria-describedby"); }
    }
  }
  function validate(v) {
    var e = {};
    if (!v.name) e.name = "Please enter your name";
    if (!v.email) e.email = "Please enter your email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Please enter a valid email";
    if (v.phone && !/^[0-9+().\-\s]{7,30}$/.test(v.phone)) e.phone = "Please enter a valid phone number";
    if (!v.playerAge) e.playerAge = "Please enter the player's age";
    else if (!/^\d{1,2}$/.test(v.playerAge) || Number(v.playerAge) < 3) e.playerAge = "Please enter the player's age as a number";
    if (!v.message) e.message = "Please add a short message";
    return e;
  }
  form.addEventListener("input", function (ev) { if (fields.indexOf(ev.target.name) !== -1) setError(ev.target.name, ""); });
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    formError.textContent = "";
    var v = {};
    fields.forEach(function (n) { v[n] = el(n).value.trim(); });
    var errs = validate(v);
    fields.forEach(function (n) { setError(n, errs[n]); });
    if (Object.keys(errs).length) { el(fields.filter(function (n) { return errs[n]; })[0]).focus(); return; }
    if (el("_gotcha").value !== "") { showSent(); return; }
    v._subject = "New inquiry (Plus demo site)";
    btn.disabled = true; btn.firstChild.textContent = "Sending… ";
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(v)
    }).then(function (res) {
      if (res.ok) { showSent(); form.reset(); } else { formError.textContent = FRIENDLY; }
    }).catch(function () { formError.textContent = FRIENDLY; })
      .then(function () { btn.disabled = false; btn.firstChild.textContent = label; });
  });
  function showSent() { form.style.display = "none"; sent.style.display = "flex"; }
  document.getElementById("again-btn").addEventListener("click", function () { sent.style.display = "none"; form.style.display = "grid"; });
})();
