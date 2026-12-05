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
    lenis = new Lenis({ lerp: 0.14, smoothWheel: true });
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
  var revealCurtain = function () {};
  if (motion && html.classList.contains("trans-in")) revealCurtain = function () {
    g.fromTo(curtain, { scaleY: 1, transformOrigin: "top" }, { scaleY: 0, duration: 0.8, ease: "power4.inOut", delay: 0.15,
      onComplete: function () { html.classList.remove("trans-in"); g.set(curtain, { clearProps: "all" }); } });
  };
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
      g.fromTo(curtain, { scaleY: 0, transformOrigin: "bottom" }, { scaleY: 1, duration: 0.5, ease: "power4.inOut",
        onComplete: function () { location.href = a.href; } });
      g.fromTo($(".foot-word", curtain), { opacity: 0, yPercent: 30 }, { opacity: 1, yPercent: 0, duration: 0.5, delay: 0.2, ease: "power3.out" });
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
      g.fromTo(img, { yPercent: 0 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: img.closest(".phero"), start: "top top", end: "bottom top", scrub: true } });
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
  // start the background video once the page has loaded (keeps the opening smooth)
  function lateVideo() { setTimeout(function () { loadVideo(vid); }, html.classList.contains("first-visit") ? 1400 : 200); }
  if (document.readyState === "complete") lateVideo(); else window.addEventListener("load", lateVideo);
  if (motion && html.classList.contains("first-visit")) {
    if (lenis) lenis.stop();
    var n = { v: 0 }, out = $("#ld-n");
    var tl = g.timeline();
    tl.to(n, { v: 100, duration: 1.4, ease: "power2.inOut", onUpdate: function () { out.textContent = Math.round(n.v); } })
      .to(".ld-bar i", { scaleX: 1, duration: 1.4, ease: "power2.inOut" }, 0)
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
        var track = $(".hs-track,.path-track", sec), bar = $(".hs-bar i", sec), pinEl = $(".hs-pin,.path-pin", sec);
        sec.classList.add("pin");
        var dist = function () { return Math.max(0, track.scrollWidth - innerWidth); };
        // pin once the cards are centred on screen, so they're fully visible while they slide
        var tw = g.to(track, { x: function () { return -dist(); }, ease: "none",
          scrollTrigger: { trigger: pinEl, start: "center center", end: function () { return "+=" + dist(); }, pin: true, scrub: 1, invalidateOnRefresh: true } });
        if (bar) g.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { trigger: pinEl, start: "center center", end: function () { return "+=" + dist(); }, scrub: true } });
        return function () { sec.classList.remove("pin"); g.set(track, { clearProps: "x" }); tw.kill(); };
      });
    });
  }

  /* ---------- marquee: speeds up with scroll ---------- */
  var rows = $$("[data-marq]");
  if (motion && rows.length) {
    var vel = 0;
    if (lenis) lenis.on("scroll", function (l) { vel = l.velocity || 0; });
    var pos = rows.map(function () { return 0; }), marqOn = false;
    new IntersectionObserver(function (es) { marqOn = es[0].isIntersecting; }).observe(rows[0].parentNode);
    g.ticker.add(function () {
      if (!marqOn) return;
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

  /* ---------- reviews carousel (3 at a time on desktop) ---------- */
  $$("[data-carousel]").forEach(function (box) {
    var track = $(".rtrack", box), cards = $$(".rcard", box), bar = $(".rprog i", box), cnt = $(".rcount b", box);
    var i = 0, timer = null, paused = false;
    function per() { return Math.max(1, Math.round(track.clientWidth / cards[0].offsetWidth)); }
    function step() { return cards[1].offsetLeft - cards[0].offsetLeft; }
    function paint() {
      var p = per(), n = cards.length;
      bar.style.width = (p / n * 100) + "%";
      bar.style.transform = "translateX(" + (i * 100 / p) + "%)";
      cnt.textContent = String(i + 1).padStart(2, "0");
    }
    function go(k) {
      var max = cards.length - per();
      i = k > max ? 0 : (k < 0 ? max : k);
      track.scrollTo({ left: i * step(), behavior: reduce ? "auto" : "smooth" });
      paint();
    }
    $$(".rbtn", box).forEach(function (b) { b.addEventListener("click", function () { go(i + (+b.getAttribute("data-dir"))); restart(); }); });
    var st;
    track.addEventListener("scroll", function () {
      clearTimeout(st); st = setTimeout(function () { i = Math.round(track.scrollLeft / step()); paint(); }, 120);
    }, { passive: true });
    function restart() { clearInterval(timer); if (!reduce) timer = setInterval(function () { if (!paused) go(i + 1); }, 4500); }
    box.addEventListener("pointerenter", function () { paused = true; });
    box.addEventListener("pointerleave", function () { paused = false; });
    box.addEventListener("focusin", function () { paused = true; });
    box.addEventListener("focusout", function () { paused = false; });
    window.addEventListener("resize", paint);
    paint(); restart();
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

  /* ---------- magnetic buttons ---------- */
  if (motion && fine) {
    $$("[data-mag]").forEach(function (el) {
      var s = +el.getAttribute("data-mag") || 20;
      var mx = g.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1,0.4)" }), my = g.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1,0.4)" });
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        mx(((e.clientX - r.left) / r.width - 0.5) * s * 2); my(((e.clientY - r.top) / r.height - 0.5) * s * 2);
      });
      el.addEventListener("pointerleave", function () { mx(0); my(0); });
    });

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


  /* ---------- training: services orbiting a 3D soccer ball ----------
     The ball is drawn by a small WebGL shader (no 3D library needed).
     Scrolling rotates the ring of services; the front one is shown in detail. */
  function makeBall(canvas) {
    var gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return null;
    var vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
    var fs = [
      "precision highp float;uniform vec2 uRes;uniform mat3 uM;uniform vec3 uP[12];uniform vec3 uH[20];",
      "void main(){float m=min(uRes.x,uRes.y);vec2 uv=(gl_FragCoord.xy*2.-uRes)/m;float R=.97;vec2 p=uv/R;float d=length(p);float px=2./(m*R);",
      "float a=clamp((1.-d)/px+.5,0.,1.);if(a<=0.){gl_FragColor=vec4(0.);return;}",
      "vec2 pc=d>.9995?p*(.9995/d):p;vec3 n=vec3(pc,sqrt(max(0.,1.-dot(pc,pc))));vec3 q=uM*n;",
      "float s1=-9.,s2=-9.,pent=0.;",
      "for(int i=0;i<12;i++){float s=dot(q,uP[i])*1.0428;if(s>s1){s2=s1;s1=s;pent=1.;}else if(s>s2){s2=s;}}",
      "for(int i=0;i<20;i++){float s=dot(q,uH[i])*1.0705;if(s>s1){s2=s1;s1=s;pent=0.;}else if(s>s2){s2=s;}}",
      "float g=s1-s2;float seam=1.-smoothstep(.003,.003+px*.9,g);float puff=smoothstep(0.,.075,g);",
      "vec3 base=mix(vec3(.93,.92,.9),vec3(.34,.045,.075),pent);",
      "vec3 L=normalize(vec3(-.5,.62,.72));float diff=max(dot(n,L),0.);vec3 H=normalize(L+vec3(0.,0.,1.));",
      "float spec=pow(max(dot(n,H),0.),70.)*.6*puff;float rim=pow(1.-n.z,2.6);",
      "vec3 col=base*(.1+.95*diff)*(.62+.38*puff);col=mix(col,vec3(.015),seam*.9);col+=spec;",
      "col+=vec3(.95,.2,.3)*rim*.6*clamp(.4-n.x*.6-n.y*.2,0.,1.);",
      "gl_FragColor=vec4(col*a,a);}"
    ].join("\n");
    function sh(t, src) { var o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); return o; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var f = (1 + Math.sqrt(5)) / 2, P = [], Hx = [];
    function nz(v) { var l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; }
    [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) {
      P.push(nz([0, a, b * f]), nz([a, b * f, 0]), nz([b * f, 0, a]));
      [-1, 1].forEach(function (c) { Hx.push(nz([a, b, c])); });
      Hx.push(nz([0, a / f, b * f]), nz([a / f, b * f, 0]), nz([b * f, 0, a / f]));
    }); });
    gl.uniform3fv(gl.getUniformLocation(pr, "uP"), new Float32Array([].concat.apply([], P)));
    gl.uniform3fv(gl.getUniformLocation(pr, "uH"), new Float32Array([].concat.apply([], Hx)));
    var uRes = gl.getUniformLocation(pr, "uRes"), uM = gl.getUniformLocation(pr, "uM");
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(canvas.clientWidth * dpr);
      if (canvas.width !== w) { canvas.width = canvas.height = w; gl.viewport(0, 0, w, w); }
      gl.uniform2f(uRes, w, w);
    }
    function render(ry, rx) {
      var cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
      // M = Ry * Rx, column-major
      gl.uniformMatrix3fv(uM, false, new Float32Array([cy, 0, -sy, sy * sx, cx, cy * sx, sy * cx, -sx, cy * cx]));
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    resize();
    return { render: render, resize: resize };
  }

  $$("[data-orbit]").forEach(function (sec) {
    if (!motion) return;
    var scene = $(".orb-scene", sec), ballEl = $(".orb-ball", sec), chips = $$(".ochip", sec);
    var panels = $$(".opanel", sec), cnt = $(".orb-ctl .rcount b", sec), hint = $(".orb-hint", sec), N = chips.length;
    sec.classList.add("live");
    var ball = makeBall($("canvas", sec));
    var cx = 0, cy = 0, R = 100, target = 0, cur = 0, active = 0, visible = false, t0 = performance.now();
    var mod = function (a) { return ((a % N) + N) % N; };
    function layout() {
      cx = scene.clientWidth / 2; cy = scene.clientHeight / 2; R = ballEl.offsetWidth / 2;
      if (ball) ball.resize();
    }
    function setActive(a) {
      if (a === active) return;
      var out = panels[active], inn = panels[a];
      g.killTweensOf([out, inn]);
      g.to(out, { opacity: 0, duration: 0.2, onComplete: function () { out.classList.remove("on"); } });
      inn.classList.add("on");
      g.fromTo(inn, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" });
      cnt.textContent = "0" + (a + 1);
      active = a;
    }
    function go(i) { // rotate the shortest way to service i
      var base = Math.round(target), d = i - mod(base);
      if (d > N / 2) d -= N; if (d < -N / 2) d += N;
      target = base + d; touched();
    }
    function step(d) { target = Math.round(target) + d; touched(); }
    function touched() { hint.classList.add("gone"); setActive(mod(Math.round(target))); }

    // drag / swipe to spin
    var drag = null, moved = false;
    scene.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      drag = { x: e.clientX, t: target, lx: e.clientX, lt: performance.now(), v: 0 }; moved = false;
      scene.classList.add("drag");
    });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (Math.abs(dx) > 5) moved = true;
      if (!moved) return;
      var now = performance.now(), nt = drag.t - dx / (R * 1.6);
      drag.v = (nt - target) / Math.max(1, now - drag.lt); drag.lt = now;
      target = nt; touched();
    });
    function release() {
      if (!drag) return;
      scene.classList.remove("drag");
      if (moved) { target = Math.round(target + Math.max(-2, Math.min(2, drag.v * 220))); touched(); }
      drag = null;
    }
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", function () { if (drag) { moved = false; drag = null; scene.classList.remove("drag"); target = Math.round(target); touched(); } });
    chips.forEach(function (c, i) { c.addEventListener("click", function (e) { if (moved) { e.preventDefault(); return; } go(i); }); });
    $$("[data-orb]", sec).forEach(function (b) { b.addEventListener("click", function () { step(+b.getAttribute("data-orb")); }); });
    scene.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    });

    function frame() {
      if (!visible) return;
      cur += (target - cur) * (drag ? 0.3 : 0.1);
      var ang = cur * Math.PI * 2 / N, mob = innerWidth < 900;
      var rx = R * (mob ? 1.12 : 1.55), ry = R * (mob ? 0.62 : 0.5);
      chips.forEach(function (c, i) {
        var th = i * Math.PI * 2 / N - ang, z = Math.cos(th), k = (z + 1) / 2;
        var x = cx + Math.sin(th) * rx, y = cy + z * ry;
        c.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) translate(-50%,-50%) scale(" + (0.68 + 0.32 * k).toFixed(3) + ")";
        c.style.opacity = (0.3 + 0.7 * k * k).toFixed(3);
        c.style.zIndex = z > 0 ? 10 + Math.round(z * 5) : 2;
        c.classList.toggle("on", i === active);
      });
      if (ball) {
        var t = (performance.now() - t0) / 1000;
        ball.render(-ang * 1.35 + t * 0.15, 0.38 + Math.sin(t * 0.5) * 0.06 + (target - cur) * 0.2);
      }
    }
    layout(); visible = true; frame(); visible = false;
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(scene);
    window.addEventListener("resize", layout);
    g.ticker.add(frame);
  });

  window.addEventListener("load", function () { if (ST) ST.refresh(); });
  requestAnimationFrame(function () { requestAnimationFrame(revealCurtain); });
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
