"""Builds every page of the Plus demo from shared parts. Run: python3 build.py
Edit page content below; header, footer, loader and demo bar are shared."""
import json

BASE = "https://morris-soccer-training-plus-demo.morrissportssites.workers.dev/"
LIVE = "https://morris-soccer-training.morrissportssites.workers.dev/"
STANDARD = "https://morris-soccer-training-standard-demo.morrissportssites.workers.dev/"
PHONE, PHONE_TEL, EMAIL = "(207) 239-4880", "+12072394880", "morris3ryan@gmail.com"
MAP = open("map.svg").read()

ARR = '<svg class="arr" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>'
I_INFO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>'
I_MAIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>'
I_PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg>'
I_PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>'
I_LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'
I_DL = '<svg class="arr" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 3v12M6 11l6 6 6-6M5 21h14"/></svg>'
I_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4l14 8-14 8z"/></svg>'

NAV = [("index.html", "Home"), ("training.html", "Training"), ("about.html", "About"),
       ("camps.html", "Camps"), ("highlights.html", "Highlights"), ("book.html", "Book")]

LD_BUSINESS = {
    "@context": "https://schema.org", "@type": "LocalBusiness",
    "name": "Morris Soccer Training",
    "description": "Private individual and small-group soccer training for ages 8-16 in Portland, Maine and nearby areas.",
    "url": BASE, "image": BASE + "action.jpg",
    "telephone": "+1-207-239-4880", "email": EMAIL,
    "founder": {"@type": "Person", "name": "Ryan Morris"},
    "areaServed": {"@type": "City", "name": "Portland", "containedInPlace": {"@type": "State", "name": "Maine"}},
    "priceRange": "$20-$50",
}

SAMPLE_NOTE = lambda txt: f'<p class="sample-note" data-rv>{I_INFO}<span>{txt}</span></p>'


def head(page, title, desc, extra_ld=None, preload=""):
    ld = [LD_BUSINESS] + ([extra_ld] if extra_ld else [])
    lds = "".join(f'<script type="application/ld+json">{json.dumps(x)}</script>\n' for x in ld)
    url = BASE + ("" if page == "index.html" else page)
    return f"""<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<!-- Demo site: kept out of search results so it doesn't compete with the live site. -->
<meta name="robots" content="noindex, nofollow">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{BASE}action.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="theme-color" content="#140e0f">
<link rel="preload" href="fonts/barlow-condensed-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
{preload}<link rel="stylesheet" href="site.css">
<script>
(function(d){{var h=d.documentElement;h.classList.remove("no-js");h.classList.add("js");
var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;if(rm)h.classList.add("reduce");
if(!rm){{h.classList.add("pre");setTimeout(function(){{h.classList.remove("pre")}},3500);}}
try{{if(sessionStorage.getItem("mst-trans")&&!rm)h.classList.add("trans-in");}}catch(e){{}}
try{{if(!rm&&{str(page == "index.html").lower()}&&!sessionStorage.getItem("mst-seen"))h.classList.add("first-visit");}}catch(e){{}}}})(document);
</script>
{lds}</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="loader" aria-hidden="true">
  <div class="ld-half ld-top"></div><div class="ld-half ld-bot"></div>
  <div class="ld-bar"><i></i></div>
  <div class="ld-inner">
    <p class="ld-name"><span>Morris Soccer Training</span><span>Portland, Maine</span></p>
    <p class="ld-count"><span id="ld-n">0</span><small>%</small></p>
  </div>
</div>
<div class="curtain" aria-hidden="true"><span class="foot-word">Morris</span></div>
{header(page)}
<main id="main">
"""


def header(page):
    nav = "\n".join(
        f'      <a href="{h}"{" aria-current=\"page\"" if h == page else ""}><span data-t="{t}">{t}</span></a>' for h, t in NAV)
    menu = "\n".join(
        f'    <a href="{h}"{" aria-current=\"page\"" if h == page else ""}><small>0{i+1}</small>{t}</a>' for i, (h, t) in enumerate(NAV))
    return f"""<header class="hd">
  <div class="demo-bar">Plus plan demo by <a href="https://cascocreative.com" target="_blank" rel="noopener">Casco Creative</a>. Reviews, camps, highlight videos and payments are samples. Compare: <a href="{LIVE}">Starter</a> &middot; <a href="{STANDARD}">Standard</a></div>
  <div class="wrap bar">
    <a href="index.html" class="brand" data-cursor="hover"><img decoding="async" src="favicon.svg" alt="" width="30" height="30">Morris <span>Soccer</span></a>
    <nav class="nav" aria-label="Main">
{nav}
    </nav>
    <div class="hd-right">
      <a href="book.html" class="btn btn-sm" data-mag><span>Book<span class="xs-hide"> a Session</span></span></a>
      <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><i></i></button>
    </div>
  </div>
</header>
<nav class="menu" id="menu" aria-label="Pages">
{menu}
  <div class="menu-foot"><a href="tel:{PHONE_TEL}">{PHONE}</a><a href="mailto:{EMAIL}">{EMAIL}</a></div>
</nav>"""


FOOT = f"""</main>
<footer class="foot">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <a href="index.html" class="brand"><img decoding="async" src="favicon.svg" alt="" width="30" height="30">Morris <span>Soccer</span> Training</a>
        <p class="muted" style="margin-top:1rem;max-width:22rem">Private soccer training for ages 8-16. Portland, Maine and vicinity.</p>
      </div>
      <div>
        <h4>Pages</h4>
        <ul>{"".join(f'<li><a href="{h}">{t}</a></li>' for h, t in NAV)}</ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul>
          <li><a href="tel:{PHONE_TEL}">{PHONE}</a></li>
          <li><a href="mailto:{EMAIL}">{EMAIL}</a></li>
          <li><a href="price-sheet.pdf" download>Price sheet (PDF)</a></li>
        </ul>
      </div>
      <div>
        <h4>Follow</h4>
        <ul>
          <li><span>Instagram</span><span class="sample-pill">(sample)</span></li>
          <li><span>@morrissoccertraining</span><span class="sample-pill">(sample handle)</span></li>
        </ul>
      </div>
    </div>
    <div class="foot-word" aria-hidden="true">Morris</div>
    <div class="foot-base">
      <span>&copy; <span id="year">2026</span> Morris Soccer Training</span>
      <span>Site by <a href="https://cascocreative.com" target="_blank" rel="noopener">Casco Creative</a></span>
    </div>
  </div>
</footer>
<div class="toast" role="status" aria-live="polite"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg><div><strong></strong><span></span></div></div>
<script src="js/gsap.min.js" defer></script>
<script src="js/ScrollTrigger.min.js" defer></script>
<script src="js/lenis.min.js" defer></script>
<script src="site.js" defer></script>
</body>
</html>
"""


def cta(title='Let&rsquo;s <span class="outline">train</span>', text="Tell me about your player and what you want to work on. I'll get back to you to set up a time."):
    return f"""
<section class="cta">
  <div class="wrap">
    <h2 class="display" data-split>{title}</h2>
    <p data-rv>{text}</p>
    <a href="book.html" class="mag" data-mag="40" data-cursor="hide"><span>Book now</span></a>
  </div>
</section>"""


def phero(idx, eyebrow, h1, lead, img=None, alt="", pos="50% 40%"):
    ph = (f'<div class="phero-img"><img decoding="async" src="{img}" alt="{alt}" style="object-position:{pos}" fetchpriority="high" data-par></div>') if img else ""
    return f"""
<section class="phero{'' if img else ' plain'}">{ph}
  <span class="big-idx" aria-hidden="true">{idx}</span>
  <div class="wrap">
    <p class="eyebrow" data-rv>{eyebrow}</p>
    <h1 class="display h-xl" data-split="load">{h1}</h1>
    <p class="lead" data-rv>{lead}</p>
  </div>
</section>"""


# ---------------- shared content ----------------
LEVELS = [  # (slug, level, club/years, text, img, alt)
    ("ecnl", "ECNL", "Phoenix Rising &middot; 5 years",
     "Five seasons in the ECNL, one of the top youth leagues in the country. Named All-Conference First Team.",
     "img/wall-ecnl.webp", "Ryan Morris in a red Phoenix Rising ECNL jersey, holding off an opponent", "50% 0%"),
    ("mlsnext", "MLS Next", "Phoenix Rising &middot; 2 years",
     "Two seasons in MLS Next, the youth league run by Major League Soccer, playing for Phoenix Rising.",
     "img/wall-mlsnext.webp", "Ryan Morris in a black Phoenix Rising MLS Next kit, holding a ball", "50% 10%"),
    ("hs", "High School", "Eagles &middot; 2 years",
     "Two years with the Eagles at Sandra Day O'Connor High School. Team captain.",
     "img/wall-hs.webp", "Ryan Morris wearing the captain's armband in a blue Eagles No. 22 jersey at a night game", "50% 30%"),
    ("ncaa", "NCAA", "Union College &middot; now",
     "Defender, No. 4, for Union College men's soccer. 29 games, 24 starts and 2,000+ minutes so far.",
     "img/wall-ncaa.webp", "Ryan Morris at Union College preseason training", "50% 0%"),
]

SERVICES = [  # name, price, unit, text, image
    ("Individual Training", "$40", "per session", "One-on-one sessions built around your game. We focus on what you need most, whether that's first touch, 1v1 moves, finishing or defending.", "img/training-tall.webp"),
    ("Small Group Training", "$20", "per person", "Up to 6 players per group. A good fit for teammates or friends who want to train together and split the cost.", "img/training.webp"),
    ("Highlight Video Making", "$50", "per video", "For players building a recruiting profile. I edit your game film into a highlight video you can send to college coaches.", "media/hero-poster.webp"),
    ("Film Review", "Add-on", "price varies", "Usually added to a session. We go through your game film together and turn what we see into things to work on.", "img/union-26.webp"),
    ("College Recruiting Advising", "Add-on", "price varies", "Usually added to a session. Guidance on the recruiting process from someone who just went through it.", "img/media-day.webp"),
]

REVIEWS = [
    ("My son went from nervous on the ball to asking for it every game. Ryan explains the why behind every drill.", "Sample parent", "Parent of a 12-year-old"),
    ("The 1v1 defending work was exactly what I needed before high school tryouts. You can tell he's played at a high level.", "Sample player", "High school player, 15"),
    ("Small groups are a great value. My daughter trains with teammates and gets real touches the whole time.", "Sample parent", "Parent of a 10-year-old"),
    ("Ryan made my highlight video and I sent it to every coach on my list. It looked professional.", "Sample player", "High school player, 17"),
    ("Sessions are organized and high energy. My kids never stand around waiting in lines.", "Sample parent", "Parent of a 9- and 11-year-old"),
    ("He came to our town field, which made scheduling so much easier for our family.", "Sample parent", "Parent of a 13-year-old"),
    ("The recruiting advice was honest and practical. We finally understood how the process works.", "Sample parent", "Parent of a 16-year-old"),
    ("My first touch is so much cleaner after a month of sessions. I feel more confident in games.", "Sample player", "Club player, 14"),
]
STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 18.1 5.6 21.6 7 14.5 1.7 9.5l7.2-.9z"/></svg>'


def stats(items, cls=""):
    return f'<dl class="stats {cls}">' + "".join(
        f'<div data-rv><dt>{k}</dt><dd><span data-count="{n}">{n:,}</span>{"<em>+</em>" if plus else ""}</dd></div>'
        for k, n, plus in items) + "</dl>"


def marquee(words):
    row = "".join(f"<span>{w}</span>" for w in words)
    return f"""<div class="marq" aria-hidden="true">
  <div class="marq-row" data-marq="1">{row*3}</div>
  <div class="marq-row o" data-marq="-1">{row*3}</div>
</div>"""


def pay_btn(label, what):
    return (f'<button type="button" class="btn btn-block" data-demo="pay" data-what="{what}" data-mag="12">{label} {ARR}</button>'
            f'<p class="stripe-note">{I_LOCK}Secure checkout by Stripe (off on this demo)</p>')


# ---------------- HOME ----------------
wall = "".join(f"""
    <a class="panel" href="about.html#path" data-cursor="View" data-wall>
      <img decoding="async" src="{img}" alt="{alt}" loading="lazy" style="object-position:{pos}">
      <span class="p-num">0{i+1}</span>
      <span class="p-in"><span class="p-lvl display">{lvl}</span><span class="p-meta" style="display:block">{meta}</span><span class="p-txt" style="display:block">{txt}</span></span>
    </a>""" for i, (slug, lvl, meta, txt, img, alt, pos) in enumerate(LEVELS))

hcards = "".join(f"""
      <a class="hcard" href="training.html" data-cursor="View">
        <span class="hc-n" aria-hidden="true">0{i+1}</span>
        <div><h3>{n}</h3><p>{t}</p><p class="hc-price">{p}<small>{u}</small></p></div>
      </a>""" for i, (n, p, u, t, _) in enumerate(SERVICES))

rev_cards = "".join(f"""
        <figure class="rcard">
          <div class="stars" role="img" aria-label="5 out of 5 stars (sample)">{STAR*5}</div>
          <blockquote><p>&ldquo;{q}&rdquo;</p></blockquote>
          <figcaption><span><b>{who}</b><small>{role}</small></span><span class="tag">Sample</span></figcaption>
        </figure>""" for q, who, role in REVIEWS)

home = head("index.html",
            "Morris Soccer Training | Private Soccer Training in Portland, Maine",
            "Private individual and small-group soccer training for ages 8-16 in Portland, Maine. Coached by Union College defender Ryan Morris.",
            preload='<link rel="preload" href="media/hero-poster.webp" as="image">\n') + f"""
<section class="hero" data-cursor="hide">
  <div class="hero-media" data-hero-media>
    <!-- Background video: stock clip (Pexels). On a client site, swap in their own footage. -->
    <video id="hero-vid" muted loop playsinline preload="metadata" poster="media/hero-poster.webp"
      data-src-lg="media/hero-1080.mp4" data-src-sm="media/hero-540.mp4" aria-hidden="true"></video>
  </div>
  <p class="hero-side">Ages 8&ndash;16 &middot; All skill levels &middot; Portland, ME</p>
  <div class="wrap hero-in" data-hero-text>
    <p class="eyebrow" data-rv>Private soccer training &middot; Portland, Maine</p>
    <h1 class="display h-xl" data-split="hero">
      <span class="ln">Train with a</span>
      <span class="ln"><span class="accent">college</span> player</span>
    </h1>
    <div class="hero-row">
      <p class="lead" data-rv>One-on-one and small-group sessions with Ryan Morris, a defender at Union College with 7+ years of ECNL and MLS Next. I come to a field near you.</p>
      <div class="hero-actions" data-rv>
        <a href="book.html" class="btn" data-mag>Book a Session {ARR}</a>
        <a href="training.html" class="btn btn-ghost" data-mag>See Training</a>
      </div>
    </div>
    <div class="hero-row"><span class="scroll-cue">Scroll<i></i></span></div>
  </div>
</section>

<section class="sec" aria-labelledby="intro-h">
  <div class="wrap">
    <p class="eyebrow" data-rv><span class="n">01</span> The coach</p>
    <h2 id="intro-h" class="sr">About the coach</h2>
    <p class="statement" data-scrub style="margin-top:2rem">I'm Ryan Morris, a defender at Union College. After 7+ years of ECNL and MLS Next, I train players ages 8 to 16 around Portland, one-on-one or in small groups, at a field near you.</p>
    {stats([("College games played", 29, False), ("College starts", 24, False), ("College minutes", 2000, True), ("Years in ECNL &amp; MLS Next", 7, True)])}
  </div>
</section>

<section class="sec sec-alt" aria-labelledby="path-h" style="padding-bottom:clamp(3rem,6vw,5rem)">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="eyebrow" data-rv><span class="n">02</span> The path</p><h2 id="path-h" class="display h-lg" data-split>Four <span class="accent">levels</span></h2></div>
      <p class="lead" data-rv>Every level your player is chasing, I've played.<span class="desk-only"> Hover a photo to see each step.</span></p>
    </div>
  </div>
  <div class="wrap" style="max-width:none">
    <div class="wall">{wall}
    </div>
  </div>
</section>

<section class="sec hs" aria-labelledby="tr-h" data-hs>
  <div class="wrap">
    <div class="sec-head">
      <div><p class="eyebrow" data-rv><span class="n">03</span> Training</p><h2 id="tr-h" class="display h-lg" data-split>Pick your <span class="accent">session</span></h2></div>
      <p class="lead" data-rv>Every session is 60 to 90 minutes. Bring cleats and water. I bring the rest.</p>
    </div>
  </div>
  <div class="hs-pin">
  <p class="swipe" aria-hidden="true">Swipe {ARR}</p>
  <div class="hs-track">{hcards}
      <a class="hcard img-card" href="training.html" data-cursor="View">
        <img decoding="async" src="img/training.webp" alt="" loading="lazy">
        <div class="hc-cap"><h3>All services <span class="accent">&amp; prices</span></h3><p>Pay online, compare sessions, download the price sheet.</p></div>
      </a>
  </div>
  <div class="hs-bar" aria-hidden="true"><i></i></div>
  </div>
</section>

{marquee(["Individual", "Small groups", "Film review", "Recruiting", "Highlight videos"])}

<section class="sec" aria-labelledby="vid-h">
  <div class="wrap split">
    <div>
      <p class="eyebrow" data-rv><span class="n">04</span> Highlight videos</p>
      <h2 id="vid-h" class="display h-lg" data-split>Get <span class="accent">seen</span></h2>
      <p class="lead" data-rv style="margin-top:1.5rem">Recruiting starts with film. I cut your game footage into a highlight video you can send to college coaches, for $50.</p>
      <a href="highlights.html" class="text-link" data-rv style="margin-top:2rem">See highlight videos {ARR}</a>
    </div>
    <div class="vslot" data-rv>
      <span class="vs-play" aria-hidden="true">{I_PLAY}</span>
      <p class="vs-t">Highlight video would be embedded here</p>
      <p class="vs-s">YouTube, Vimeo or an uploaded file</p>
    </div>
  </div>
</section>

<section class="sec sec-alt" aria-labelledby="rev-h">
  <div class="wrap">
    <p class="eyebrow" data-rv><span class="n">05</span> Reviews</p>
    <h2 id="rev-h" class="display h-md" data-split style="margin:1rem 0 2rem">What families <span class="accent">say</span></h2>
    {SAMPLE_NOTE("<strong>Sample reviews.</strong> This is a demo of the Plus plan. These reviews are placeholders written for the demo, not real clients. On a client's site, this shows their real reviews.")}
    <div class="rcar" data-carousel aria-roledescription="carousel" aria-label="Sample reviews">
      <div class="rtrack" tabindex="0">{rev_cards}
      </div>
      <div class="rctl">
        <div class="rprog" aria-hidden="true"><i></i></div>
        <span class="rcount" aria-hidden="true"><b>01</b> / {len(REVIEWS):02d}</span>
        <button type="button" class="rbtn" data-dir="-1" aria-label="Previous reviews"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M19 12H5M11 5l-7 7 7 7"/></svg></button>
        <button type="button" class="rbtn" data-dir="1" aria-label="Next reviews">{ARR}</button>
      </div>
    </div>
  </div>
</section>

<section class="sec" aria-labelledby="near-h">
  <div class="wrap split">
    <figure class="map" data-rv>{MAP}<figcaption>Portland and nearby towns</figcaption></figure>
    <div>
      <p class="eyebrow" data-rv><span class="n">06</span> Where we train</p>
      <h2 id="near-h" class="display h-lg" data-split>I come to <span class="accent">you</span></h2>
      <p class="lead" data-rv style="margin-top:1.5rem">Based in Portland, Maine. I'm flexible on location and happy to meet at a field near you.</p>
      <p class="area" data-rv>{I_PIN}<span>Portland, ME and vicinity</span></p>
    </div>
  </div>
</section>

<section class="sec sec-alt" aria-labelledby="camp-h" style="padding-top:0;background:var(--bg)">
  <div class="wrap">
    <div class="camp-card" data-rv>
      <div>
        <span class="tag">Sample camp</span>
        <h3 id="camp-h">Summer Skills <span class="accent">Camp</span></h3>
        <p class="muted" style="margin-top:1rem;max-width:30rem">A demo of how camps and clinics look on the Plus plan: dates, a live countdown, spots left and online sign-up.</p>
      </div>
      <div>
        <div class="spots"><p class="spots-top"><span>Spots filled</span><b>14 / 20</b></p><div class="spots-bar"><i style="--p:.7"></i></div></div>
        <a href="camps.html" class="btn" data-mag style="margin-top:1.5rem">See camps {ARR}</a>
      </div>
    </div>
  </div>
</section>
{cta()}
""" + FOOT

# ---------------- TRAINING ----------------
ORBIT = [  # name, short name, price, unit, text, details, pay label, pay what
    ("Individual Training", "Individual", "$40", "per session", "One-on-one sessions built around your game. We focus on what you need most, whether that's first touch, 1v1 moves, finishing or defending.",
     ["One-on-one, 60-90 minutes", "Built around your player's goals", "Ages 8-16, any skill level"], "Pay for a session", "Individual Training, $40"),
    ("Small Group Training", "Small Group", "$20", "per person", "Up to 6 players per group. A good fit for teammates or friends who want to train together and split the cost.",
     ["Up to 6 players", "60-90 minutes", "Train with teammates or friends"], "Pay per player", "Small Group Training, $20 per person"),
    ("Highlight Video Making", "Highlight Video", "$50", "per video", "For players building a recruiting profile. I edit your game film into a highlight video you can send to college coaches.",
     ["Edited from your game film", "Ready to send to college coaches"], "Order a video", "Highlight Video, $50"),
    ("Film Review", "Film Review", "Add-on", "price varies", "Usually added to a session. We go through your game film together and turn what we see into things to work on.",
     ["Added to a session", "Game film, broken down together", "Ask about price when you book"], None, None),
    ("College Recruiting Advising", "Recruiting", "Add-on", "price varies", "Usually added to a session. Guidance on the recruiting process from someone who just went through it.",
     ["Added to a session", "Help with the recruiting process", "Ask about price when you book"], None, None),
]
N_ORB = len(ORBIT)
orb_chips = "".join(f"""
      <button type="button" class="ochip" data-i="{i}" aria-label="Show {n}"><span class="oc-n">0{i+1}</span><span class="oc-name">{s}</span><span class="oc-p">{p}</span></button>""" for i, (n, s, p, u, t, d, pl, pw) in enumerate(ORBIT))
orb_panels = "".join(f"""
        <article class="opanel{' on' if i == 0 else ''}" data-i="{i}">
          <p class="op-n"><b>0{i+1}</b> / 0{N_ORB}</p>
          <h3>{n}</h3>
          <p class="op-price">{p}<small>{u}</small></p>
          <p class="op-t">{t}</p>
          <ul>{"".join(f"<li>{x}</li>" for x in d)}</ul>
          <div class="op-act">{(f'<button type="button" class="btn" data-demo="pay" data-what="{pw}">{pl} {ARR}</button>') if pl else (f'<a href="book.html" class="btn btn-ghost">Ask when you book {ARR}</a>')}</div>
        </article>""" for i, (n, s, p, u, t, d, pl, pw) in enumerate(ORBIT))
_unused_nav = "".join(f'<li data-i="{i}"{" class=\"on\"" if i == 0 else ""}><span>0{i+1}</span>{s}</li>' for i, (n, s, *_r) in enumerate(ORBIT))

PLANS = [
    ("Individual", "$40", "per session", ["One-on-one with Ryan", "60-90 minutes", "Built around your player's goals", "Add film review or recruiting advising"], "Pay for a session", "Individual Training, $40", False),
    ("Small Group", "$20", "per person", ["Up to 6 players", "60-90 minutes", "Train with teammates or friends", "Split the cost, more touches"], "Pay per player", "Small Group Training, $20 per person", True),
    ("Highlight Video", "$50", "per video", ["Edited from your game film", "Ready to send to college coaches", "Built for recruiting profiles"], "Order a video", "Highlight Video, $50", False),
]
plans_html = "".join(f"""
      <div class="plan{' hot' if hot else ''}" data-rv>
        {'<span class="tag" style="align-self:flex-start">Best value</span>' if hot else ''}
        <h3>{n}</h3>
        <p class="amt">{p}<small>{u}</small></p>
        <ul>{"".join(f"<li>{x}</li>" for x in feats)}</ul>
        {pay_btn(lbl, what)}
      </div>""" for n, p, u, feats, lbl, what, hot in PLANS)

training = head("training.html",
                "Training and Prices | Morris Soccer Training, Portland, Maine",
                "Individual soccer training $40, small groups $20 per person, highlight videos $50, plus film review and recruiting advising. Portland, Maine.") + phero(
    "01", "Training", 'Sessions <span class="accent">&amp;</span> prices',
    "Individual and small-group training for ages 8-16 and every skill level, plus film and recruiting help for older players.",
    "img/training.webp", "Ryan Morris working on 1v1 moves at a training session", "55% 35%") + f"""
<section class="orbit" aria-labelledby="orb-h" data-orbit>
  <div class="orb-stage">
    <div class="orb-hud">
      <p class="eyebrow"><span class="n">Training</span> Services</p>
      <h2 id="orb-h" class="display h-md" style="margin-top:1rem">Spin the <span class="accent">ball</span></h2>
      <div class="orb-panels">{orb_panels}
      </div>
      <div class="orb-ctl">
        <button type="button" class="rbtn" data-orb="-1" aria-label="Previous service"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M19 12H5M11 5l-7 7 7 7"/></svg></button>
        <button type="button" class="rbtn" data-orb="1" aria-label="Next service">{ARR}</button>
        <span class="rcount" aria-live="polite"><b>01</b> / 0{N_ORB}</span>
      </div>
    </div>
    <div class="orb-scene" tabindex="0" aria-label="Services ring. Drag the ball or use the arrow keys to spin it.">
      <div class="orb-glow" aria-hidden="true"></div>
      <div class="orb-ring" aria-hidden="true"></div>
      <div class="orb-ball" aria-hidden="true"><canvas></canvas><span class="orb-shadow"></span></div>{orb_chips}
      <p class="orb-hint" aria-hidden="true"><span class="hand"></span>Drag to spin</p>
    </div>
  </div>
</section>
<section class="sec" aria-labelledby="det-h">
  <div class="wrap">
    <p class="eyebrow" data-rv>Session details</p>
    <h2 id="det-h" class="display h-lg" data-split style="margin-top:1rem">The <span class="accent">details</span></h2>
    {stats([("Max group size", 6, False), ("Minutes per session", 90, False), ("Youngest age", 8, False), ("Oldest age", 16, False)])}
    <p class="muted" data-rv style="margin-top:1.5rem">Sessions run 60 to 90 minutes. Bring cleats and water. I bring all the other equipment. Please cancel at least 24 hours ahead. Sessions can also be cancelled because of bad weather.</p>
  </div>
</section>
{marquee(["Pay online", "Book online", "Train"])}
<section class="sec sec-alt" aria-labelledby="pay-h">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="eyebrow" data-rv>Pay online</p><h2 id="pay-h" class="display h-lg" data-split>Pay in <span class="accent">two taps</span></h2></div>
      <p class="lead" data-rv>On the Plus plan, families can pay by card or Apple Pay through Stripe. Cash, Venmo and Zelle still work too.</p>
    </div>
    {SAMPLE_NOTE("<strong>Payments are off on this demo.</strong> On a live site, each button opens a secure Stripe checkout page. No card details are ever entered on the site itself.")}
    <div class="plans">{plans_html}
    </div>
  </div>
</section>
<section class="sec" aria-labelledby="cmp-h">
  <div class="wrap">
    <h2 id="cmp-h" class="display h-md" data-split style="margin-bottom:2rem">Compare <span class="accent">sessions</span></h2>
    <div class="cmp-wrap" data-rv>
      <table class="cmp">
        <thead><tr><td></td><th scope="col">Individual</th><th scope="col">Small Group</th></tr></thead>
        <tbody>
          <tr><th scope="row">Price</th><td>$40 per session</td><td>$20 per person</td></tr>
          <tr><th scope="row">Players</th><td>1</td><td>Up to 6</td></tr>
          <tr><th scope="row">Length</th><td>60-90 minutes</td><td>60-90 minutes</td></tr>
          <tr><th scope="row">Ages</th><td>8-16, any skill level</td><td>8-16, any skill level</td></tr>
          <tr><th scope="row">Best for</th><td>Focused work on one player's goals</td><td>Teammates or friends training together</td></tr>
          <tr><th scope="row">Add-ons</th><td>Film review, recruiting advising</td><td>Ask when you book</td></tr>
        </tbody>
      </table>
    </div>
    <div class="pdf-card" data-rv style="margin-top:3rem">
      <div><h3>Price sheet</h3><p>Every service and price on one page. Save it or send it to another parent.</p></div>
      <a href="price-sheet.pdf" class="btn" download data-mag>Download PDF {I_DL}</a>
    </div>
  </div>
</section>
{cta()}
""" + FOOT

# ---------------- ABOUT ----------------
chaps = "".join(f"""
      <article class="chap">
        <figure><img decoding="async" src="{img}" alt="{alt}" loading="lazy" style="object-position:{pos}"></figure>
        <div>
          <span class="big" aria-hidden="true">0{i+1}</span>
          <p class="when">{meta}</p>
          <h3>{lvl}</h3>
          <p>{txt}</p>
        </div>
      </article>""" for i, (slug, lvl, meta, txt, img, alt, pos) in enumerate(LEVELS))
strip_imgs = ["img/hero.webp", "img/wall-ecnl.webp", "img/rising-wide.webp", "img/wall-mlsnext.webp", "img/union-26.webp", "img/wall-hs.webp", "img/training.webp", "img/wall-ncaa.webp"]
about = head("about.html",
             "About Ryan Morris | Morris Soccer Training, Portland, Maine",
             "Ryan Morris is a defender at Union College with five years of ECNL and two years of MLS Next. He trains players ages 8-16 in Portland, Maine.") + phero(
    "02", "About the coach", 'Ryan <span class="accent">Morris</span>',
    "Defender, No. 4, Union College men's soccer. I train young players in the Portland, Maine area.",
    "img/rising-wide.webp", "Ryan Morris on the ball for Phoenix Rising", "55% 0%") + f"""
<section class="sec" aria-labelledby="col-h">
  <div class="wrap split">
    <div class="frame" data-reveal><img decoding="async" src="img/media-day.webp" alt="Ryan Morris holding a ball in his Union College No. 4 jersey" width="800" height="1000" loading="lazy" data-par="8"></div>
    <div>
      <p class="eyebrow" data-rv>College soccer</p>
      <h2 id="col-h" class="display h-lg" data-split>Union <span class="accent">College</span></h2>
      <p class="lead" data-rv style="margin-top:1.5rem">Defender, No. 4. Sophomore on the Union College men's soccer team.</p>
      {stats([("Games played", 29, False), ("Games started", 24, False), ("Minutes", 2000, True), ("Goal", 1, False)], "s2")}
      <a class="roster" href="https://unionathletics.com/sports/mens-soccer/roster/ryan-morris/39022" target="_blank" rel="noopener noreferrer" data-rv>View my college roster profile {ARR}</a>
    </div>
  </div>
</section>
<section class="sec sec-alt path" id="path" aria-labelledby="hist-h" data-path>
  <div class="wrap">
    <div class="sec-head">
      <div><p class="eyebrow" data-rv>Playing history</p><h2 id="hist-h" class="display h-lg" data-split>The <span class="accent">path</span></h2></div>
      <p class="lead" data-rv>7+ years of ECNL and MLS Next with Phoenix Rising, high school with the Eagles, and now college soccer at Union.</p>
    </div>
  </div>
  <div class="path-pin">
  <div class="path-track">{chaps}
  </div>
  </div>
</section>
<section class="sec" aria-label="Photos" style="overflow:hidden">
  <div class="strip" data-strip>{"".join(f'<img decoding="async" src="{s}" alt="" loading="lazy">' for s in strip_imgs)}</div>
</section>
{cta("Train with <span class='outline'>Ryan</span>", "Individual and small-group sessions in the Portland area for ages 8-16.")}
""" + FOOT

# ---------------- CAMPS (sample) ----------------
DAYS = [("First touch", "Receiving under pressure, turning, and playing out of tight spaces."),
        ("1v1 attacking", "Moves to beat a defender, change of pace, and finishing."),
        ("Defending", "Body shape, timing the tackle, and winning the ball back."),
        ("Game day", "Small-sided games that put the week's skills together.")]
camps = head("camps.html",
             "Camps and Clinics (Sample) | Morris Soccer Training, Portland, Maine",
             "Sample camp page for the Plus plan demo: dates, countdown, spots left and online registration.") + phero(
    "03", "Camps &amp; clinics", 'Summer <span class="accent">camp</span>',
    "A sample camp, built to show how camps and clinics work on the Plus plan. Not a real event.",
    "img/training.webp", "A training session on a sunny field", "30% 40%") + f"""
<section class="sec" aria-labelledby="c1-h" style="padding-top:clamp(3rem,6vw,5rem)">
  <div class="wrap">
    {SAMPLE_NOTE("<strong>Sample camp.</strong> Ryan isn't running camps right now. The dates, price and spots below are placeholders to show the feature. On a client's site, this page lists their real camps and takes sign-ups.")}
    <div class="camp-card" data-rv>
      <div>
        <span class="tag">Sample &middot; 4 days</span>
        <h2 id="c1-h" class="display" style="font-size:clamp(2.6rem,6vw,4.5rem);margin-top:1rem">Summer Skills <span class="accent">Camp</span></h2>
        <dl class="facts">
          <div><dt>Dates</dt><dd>July 12-15, 2027</dd></div>
          <div><dt>Time</dt><dd>9 AM - 12 PM</dd></div>
          <div><dt>Ages</dt><dd>8-14</dd></div>
          <div><dt>Price</dt><dd>$150 <small class="muted">(sample)</small></dd></div>
        </dl>
        <div class="count" data-countdown="2027-07-12T09:00:00-04:00" aria-label="Countdown to the sample camp">
          <div><b data-u="d">00</b><span>Days</span></div><div><b data-u="h">00</b><span>Hrs</span></div><div><b data-u="m">00</b><span>Min</span></div><div><b data-u="s">00</b><span>Sec</span></div>
        </div>
      </div>
      <div>
        <div class="spots"><p class="spots-top"><span>Spots filled</span><b><span data-count="14">14</span> / 20</b></p><div class="spots-bar"><i data-fill style="--p:.7"></i></div></div>
        <p class="muted" style="margin:1rem 0 1.5rem">Only 6 spots left. (Sample numbers.)</p>
        <a href="#register" class="btn btn-block" data-mag>Register {ARR}</a>
      </div>
    </div>
  </div>
</section>
<section class="sec sec-alt" aria-labelledby="days-h">
  <div class="wrap">
    <h2 id="days-h" class="display h-md" data-split style="margin-bottom:2.5rem">The <span class="accent">week</span></h2>
    <div class="days">{"".join(f'<div class="day" data-rv><b>0{i+1}</b><h3>{t}</h3><p>{d}</p></div>' for i, (t, d) in enumerate(DAYS))}</div>
  </div>
</section>
<section class="sec" id="register" aria-labelledby="reg-h">
  <div class="wrap split" style="align-items:start">
    <div>
      <p class="eyebrow" data-rv>Sign up</p>
      <h2 id="reg-h" class="display h-lg" data-split>Save a <span class="accent">spot</span></h2>
      <p class="lead" data-rv style="margin-top:1.5rem">On a live site, families sign up here and can pay a deposit through Stripe. Ryan gets each registration by email.</p>
      <div class="camp-card" data-rv style="margin-top:2.5rem;grid-template-columns:1fr">
        <div><span class="tag">Sample &middot; 1 day</span><h3>Defender <span class="accent">Clinic</span></h3>
        <dl class="facts"><div><dt>Date</dt><dd>Aug 7, 2027</dd></div><div><dt>Ages</dt><dd>12-16</dd></div></dl></div>
      </div>
    </div>
    <form class="f" data-demo-form data-rv novalidate>
      <div class="field"><label for="r-camp">Camp</label><select id="r-camp" name="camp"><option>Summer Skills Camp (sample)</option><option>Defender Clinic (sample)</option></select></div>
      <div class="two">
        <div class="field"><label for="r-player">Player name</label><input id="r-player" name="player" autocomplete="off"></div>
        <div class="field"><label for="r-age">Player age</label><input id="r-age" name="age" inputmode="numeric" maxlength="2"></div>
      </div>
      <div class="two">
        <div class="field"><label for="r-parent">Parent name</label><input id="r-parent" name="parent" autocomplete="name"></div>
        <div class="field"><label for="r-email">Parent email</label><input id="r-email" name="email" type="email" autocomplete="email"></div>
      </div>
      <div class="field"><label for="r-notes">Anything I should know? <span class="opt">(optional)</span></label><textarea id="r-notes" name="notes" rows="3"></textarea></div>
      <button type="submit" class="btn btn-block" data-mag="12">Register &amp; pay deposit {ARR}</button>
      <p class="stripe-note">{I_LOCK}Registration and payments are off on this demo</p>
    </form>
  </div>
</section>
""" + FOOT

# ---------------- HIGHLIGHTS (placeholders) ----------------
def vslot(title, sub, big=False):
    return f"""<div class="vslot{' big' if big else ''}" data-rv>
        <span class="vs-play" aria-hidden="true">{I_PLAY}</span>
        <p class="vs-t">{title}</p>
        <p class="vs-s">{sub}</p>
      </div>"""
highlights = head("highlights.html",
                  "Highlight Videos | Morris Soccer Training, Portland, Maine",
                  "Recruiting highlight videos for youth and high school soccer players, $50. Portland, Maine.") + phero(
    "04", "Highlight videos", 'Get <span class="accent">seen</span>',
    "College coaches watch film first. I edit your game footage into a highlight video built for recruiting, for $50.",
    "media/hero-poster.webp", "", "60% 60%") + f"""
<section class="sec" aria-labelledby="hl-h" style="padding-top:clamp(3rem,6vw,5rem)">
  <div class="wrap">
    <h2 id="hl-h" class="sr">Highlight videos</h2>
    {SAMPLE_NOTE("<strong>Video spots.</strong> On a client's site, each of these plays a real highlight video from YouTube, Vimeo or an uploaded file.")}
    {vslot("Your video would be embedded here", "Featured highlight video", True)}
    <div class="vgrid">
      {vslot("Your video would be embedded here", "Highlight video 2")}
      {vslot("Your video would be embedded here", "Highlight video 3")}
      {vslot("Your video would be embedded here", "Highlight video 4")}
    </div>
  </div>
</section>
<section class="sec sec-alt" aria-labelledby="how-h">
  <div class="wrap split">
    <div>
      <p class="eyebrow" data-rv>How it works</p>
      <h2 id="how-h" class="display h-lg" data-split>Film in, <span class="accent">reel</span> out</h2>
    </div>
    <div class="plan hot" data-rv>
      <h3>Highlight Video</h3>
      <p class="amt">$50<small>per video</small></p>
      <ul><li>Send me your game film</li><li>I pick the best moments and edit the video</li><li>You get a video ready to send to college coaches</li></ul>
      {pay_btn("Order a video", "Highlight Video, $50")}
    </div>
  </div>
</section>
""" + FOOT

# ---------------- BOOK ----------------
FAQ = [
    ("What ages and skill levels do you train?", "Players ages 8 to 16, at any skill level of youth soccer, from new players to competitive club players."),
    ("How long is a session?", "60 to 90 minutes."),
    ("What should my player bring?", "Just cleats and water. I bring all the other equipment."),
    ("Where do sessions happen?", "Around Portland, Maine. I'm flexible on location and happy to meet at a field near you."),
    ("How big are the small groups?", "Up to 6 players. Small group training is $20 per person."),
    ("How much does training cost?", "Individual training is $40. Small group training is $20 per person. Highlight videos are $50. Film review and college recruiting advising are add-ons, and the price varies, so ask when you book."),
    ("How do I pay?", "Cash, Venmo or Zelle. On the Plus plan, a site can also take card payments online through Stripe. That's turned off on this demo."),
    ("What's your cancellation policy?", "Please cancel at least 24 hours ahead. Sessions can also be cancelled because of bad weather."),
    ("Can you help with college recruiting?", "Yes. Recruiting advising and film review can be added to a session, and I make highlight videos for $50. I went through the recruiting process myself."),
]
faq_html = "".join(f"""
      <details data-rv><summary>{q}<span class="pm" aria-hidden="true"></span></summary><div class="ans"><p>{a}</p></div></details>""" for q, a in FAQ)
FAQ_LD = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
    {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]}
cal_days = "".join(
    f'<i class="{"pad" if d < 2 else ("sel" if d == 18 else ("on" if d in (5, 9, 11, 16, 23, 25, 30) else ""))}">{"" if d < 2 else d - 1}</i>'
    for d in range(33))
book = head("book.html",
            "Book a Session | Morris Soccer Training, Portland, Maine",
            "Book private or small-group soccer training in Portland, Maine. Send an inquiry, call (207) 239-4880, or read the FAQ.",
            extra_ld=FAQ_LD) + phero(
    "05", "Book", 'Book a <span class="accent">session</span>',
    "Pick a time online, or send an inquiry and I'll get back to you.") + f"""
<section class="sec" aria-labelledby="bk-h" style="padding-top:clamp(2rem,5vw,4rem)">
  <div class="wrap book-grid">
    <div>
      <h2 id="bk-h" class="display h-md" data-split style="margin:0 0 1.5rem">Pick a time</h2>
      <!-- BOOKING CALENDAR: demo preview.
           On a client site, replace this whole <div class="cal"> block with their
           Cal.com or Calendly embed code (or a "Pick a time" button linking to it). -->
      <div class="cal" data-rv>
        <p class="cal-demo"><span class="pulse" aria-hidden="true"></span><span><strong>Booking system preview.</strong> On a live site, your Cal.com or Calendly calendar is embedded right here, so clients pick a time and book in a few taps. Booking is turned off on this demo.</span></p>
        <div class="cal-body" aria-hidden="true">
          <div class="cal-head"><b>Pick a day</b><span class="cal-nav"><i>&lsaquo;</i><i>&rsaquo;</i></span></div>
          <div class="cal-week">{"".join(f"<span>{d}</span>" for d in "SMTWTFS")}</div>
          <div class="cal-grid">{cal_days}</div>
          <div class="cal-times"><b>Available times</b><div>{"".join(f'<span class="slot{" sel" if i == 1 else ""}">{s}</span>' for i, s in enumerate(["3:30 PM", "4:30 PM", "5:30 PM", "6:30 PM"]))}</div></div>
          <span class="cal-btn">Confirm booking</span>
        </div>
      </div>
      <ul class="rows">
        <li class="row" data-rv><span class="ic">{I_MAIL}</span><span><span class="lbl">Email</span><span class="val"><a href="mailto:{EMAIL}">{EMAIL}</a></span></span></li>
        <li class="row" data-rv><span class="ic">{I_PHONE}</span><span><span class="lbl">Phone</span><span class="val"><a href="tel:{PHONE_TEL}">{PHONE}</a></span></span></li>
        <li class="row" data-rv><span class="ic">{I_PIN}</span><span><span class="lbl">Service area</span><span class="val">Portland, ME and vicinity</span></span></li>
      </ul>
    </div>
    <div>
      <h2 class="display h-md" data-split style="margin:0 0 1.5rem">Send an inquiry</h2>
      <form id="inquiry-form" class="f" data-rv novalidate>
        <div class="field"><label for="f-name">Name</label><input type="text" id="f-name" name="name" autocomplete="name" maxlength="100"><p class="err" id="err-name"></p></div>
        <div class="field"><label for="f-email">Email</label><input type="email" id="f-email" name="email" inputmode="email" autocomplete="email" maxlength="255"><p class="err" id="err-email"></p></div>
        <div class="two">
          <div class="field"><label for="f-phone">Phone <span class="opt">(optional)</span></label><input type="tel" id="f-phone" name="phone" inputmode="tel" autocomplete="tel" maxlength="30"><p class="err" id="err-phone"></p></div>
          <div class="field"><label for="f-age">Player age</label><input type="text" id="f-age" name="playerAge" inputmode="numeric" maxlength="2"><p class="err" id="err-playerAge"></p></div>
        </div>
        <div class="field"><label for="f-message">Message</label><textarea id="f-message" name="message" rows="5" maxlength="1000" placeholder="Individual or group? What does your player want to work on?"></textarea><p class="err" id="err-message"></p></div>
        <div class="hp" aria-hidden="true"><label for="f-gotcha">Leave this empty</label><input type="text" id="f-gotcha" name="_gotcha" tabindex="-1" autocomplete="off"></div>
        <p class="err" id="form-error" role="alert"></p>
        <button type="submit" class="btn btn-block" id="submit-btn" data-mag="12">Send Inquiry {ARR}</button>
      </form>
      <div class="sent" id="sent" role="status">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
        <h3>Message sent</h3><p>Thanks for reaching out. I'll get back to you soon.</p>
        <button type="button" class="btn btn-sm btn-ghost" id="again-btn">Send another message</button>
      </div>
    </div>
  </div>
</section>
<section class="sec sec-alt" aria-labelledby="faq-h">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="eyebrow" data-rv>FAQ</p><h2 id="faq-h" class="display h-lg" data-split>Good <span class="accent">questions</span></h2></div>
      <p class="lead" data-rv>Don't see yours? Call <a href="tel:{PHONE_TEL}">{PHONE}</a> or send an inquiry above.</p>
    </div>
    <div class="faq">{faq_html}
    </div>
    <div class="pdf-card" data-rv style="margin-top:3rem">
      <div><h3>Price sheet</h3><p>Every service and price on one page.</p></div>
      <a href="price-sheet.pdf" class="btn" download data-mag>Download PDF {I_DL}</a>
    </div>
  </div>
</section>
""" + FOOT

nf = head("404.html", "Page not found | Morris Soccer Training", "This page doesn't exist.").replace('href="', 'href="/').replace('src="', 'src="/').replace('href="/http', 'href="http').replace('href="/#', 'href="#').replace('href="/mailto', 'href="mailto').replace('href="/tel', 'href="tel').replace('src="/data:', 'src="data:') + """
<section class="nf"><div>
  <p class="eyebrow" style="justify-content:center">404</p>
  <h1 class="display h-xl" style="margin-top:1rem">Out of <span class="accent">bounds</span></h1>
  <p class="lead" style="margin:1.5rem auto 2rem">That page doesn't exist. Head back to the field.</p>
  <a href="/" class="btn">Back home</a>
</div></section>
""" + FOOT.replace('href="', 'href="/').replace('src="', 'src="/').replace('href="/http', 'href="http').replace('href="/mailto', 'href="mailto').replace('href="/tel', 'href="tel').replace('src="/data:', 'src="data:')

for name, html in [("index.html", home), ("training.html", training), ("about.html", about), ("camps.html", camps),
                   ("highlights.html", highlights), ("book.html", book), ("404.html", nf)]:
    open(name, "w").write(html)
print("built")
