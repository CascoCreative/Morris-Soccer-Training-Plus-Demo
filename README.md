# Morris Soccer Training: Plus plan demo

A demo of the Plus website tier, made by Casco Creative. Hosted on Cloudflare Workers (static files).

## Pages
index (home), training, about, camps (sample), highlights (samples), book, 404.

## Editing
- Page content lives in `build.py`. Edit it, then run `python3 build.py` to regenerate the HTML.
- Styles: `site.css`. Animations and forms: `site.js`.
- Animation libraries are bundled in `js/` (GSAP 3.15 + ScrollTrigger, Lenis 1.3). No outside CDN.

## Plug-in spots for a real client
- Booking: replace the `<div class="cal">` block in book.html with a Cal.com or Calendly embed.
- Payments: each "Pay" button has `data-demo="pay"`. Replace it with a link to the client's Stripe Payment Link.
- Camp sign-up: the form has `data-demo-form`. Point it at a Formspree endpoint (and a Stripe Payment Link for deposits).
- Inquiry form: Formspree endpoint is in `site.js`.
- Hero video: `media/hero-1080.mp4` (desktop) and `media/hero-540.mp4` (phones), poster `media/hero-poster.webp`. Current clip is free stock footage from Pexels.

## Sample content (clearly labeled on the site)
Reviews, camps, highlight videos, payments and the Instagram handle are placeholders.
