# Complete Runnable Examples

Full, self-contained HTML files you can drop into a `.html` and open in a browser. Each uses the public CDN (free). Replace version `3.13.0` with the latest 3.15.x as desired. These are teaching scaffolds — strip what you don't need.

## Table of contents
1. Hero entrance + nav
2. Scroll-reveal sections (toggleActions)
3. Pinned scrubbed storytelling section
4. Horizontal scroll gallery
5. SVG line-draw on scroll
6. Staggered card grid with ScrollTrigger.batch
7. Infinite seamless marquee

---

## 1. Hero entrance + nav

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Hero entrance</title>
<style>
  * { margin: 0; box-sizing: border-box; }
  body { font-family: system-ui, sans-serif; background: #0e1116; color: #f4f6fb; }
  nav { display: flex; gap: 1.5rem; padding: 1.25rem 2rem; }
  nav a { color: #aab; text-decoration: none; }
  .hero { min-height: 80vh; display: grid; place-content: center; text-align: center; gap: 1rem; padding: 2rem; }
  .hero-title { font-size: clamp(2rem, 6vw, 4rem); }
  .hero-subtitle { color: #9aa3b2; max-width: 40ch; margin: 0 auto; }
  .hero-cta { justify-self: center; padding: .8rem 1.6rem; border: 0; border-radius: 999px;
              background: #5b8cff; color: #fff; font-weight: 600; cursor: pointer; }
</style>
</head>
<body>
  <nav><a>Home</a><a>Work</a><a>About</a><a>Contact</a></nav>
  <header class="hero">
    <h1 class="hero-title">Motion, done right</h1>
    <p class="hero-subtitle">A tiny hero entrance choreographed with a GSAP timeline.</p>
    <button class="hero-cta">Get started</button>
  </header>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"></script>
  <script>
    const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.8 } });
    tl.from("nav a",        { y: -20, autoAlpha: 0, stagger: 0.06 })
      .from(".hero-title",  { y: 40,  autoAlpha: 0 }, "-=0.2")
      .from(".hero-subtitle", { y: 30, autoAlpha: 0 }, "-=0.5")
      .from(".hero-cta",    { scale: 0.9, autoAlpha: 0, ease: "back.out(1.7)" }, "-=0.4");
  </script>
</body>
</html>
```

---

## 2. Scroll-reveal sections (toggleActions)

```html
<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Scroll reveal</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; background: #0e1116; color: #f4f6fb; }
  section { min-height: 90vh; display: grid; place-content: center; padding: 2rem; }
  .reveal { font-size: clamp(1.5rem, 5vw, 3rem); max-width: 30ch; text-align: center; }
</style></head>
<body>
  <section><h2 class="reveal">Scroll down…</h2></section>
  <section><h2 class="reveal">Each heading rises in as it enters,</h2></section>
  <section><h2 class="reveal">and reverses if you scroll back up.</h2></section>
  <section><h2 class="reveal">toggleActions does the work.</h2></section>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js"></script>
  <script>
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray(".reveal").forEach((el) => {
      gsap.from(el, {
        autoAlpha: 0, y: 60, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none reverse" },
      });
    });
  </script>
</body></html>
```

---

## 3. Pinned scrubbed storytelling section

```html
<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Pinned story</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; background: #0e1116; color: #f4f6fb; }
  .spacer { height: 60vh; display: grid; place-content: center; color: #667; }
  .story { height: 100vh; display: grid; place-content: center; gap: 1rem; text-align: center; overflow: hidden; }
  .story h2 { font-size: clamp(2rem, 6vw, 4rem); }
  .box { width: 120px; height: 120px; border-radius: 24px; background: #5b8cff; justify-self: center; }
</style></head>
<body>
  <div class="spacer">scroll ↓</div>
  <section class="story">
    <h2>Pinned & scrubbed</h2>
    <div class="box"></div>
    <p class="caption">progress is tied to the scrollbar</p>
  </section>
  <div class="spacer">…keep scrolling</div>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js"></script>
  <script>
    gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: ".story", pin: true, scrub: 1, start: "top top", end: "+=1800" },
    });
    tl.from(".story h2", { autoAlpha: 0, y: 60 })
      .to(".box", { rotate: 360, scale: 1.6, borderRadius: "50%", backgroundColor: "#ff6b6b" }, "<")
      .from(".caption", { autoAlpha: 0 });
  </script>
</body></html>
```

---

## 4. Horizontal scroll gallery

```html
<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Horizontal scroll</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; background: #0e1116; color: #f4f6fb; }
  .intro, .outro { height: 60vh; display: grid; place-content: center; color: #667; }
  .horizontal { overflow: hidden; }
  .track { display: flex; width: max-content; }
  .panel { width: 100vw; height: 100vh; display: grid; place-content: center; font-size: 3rem; }
  .panel:nth-child(1){background:#1b2436}.panel:nth-child(2){background:#24314a}
  .panel:nth-child(3){background:#2e3d5c}.panel:nth-child(4){background:#384a6f}
</style></head>
<body>
  <div class="intro">scroll ↓ to move sideways</div>
  <div class="horizontal">
    <div class="track">
      <section class="panel">01</section><section class="panel">02</section>
      <section class="panel">03</section><section class="panel">04</section>
    </div>
  </div>
  <div class="outro">back to vertical</div>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js"></script>
  <script>
    gsap.registerPlugin(ScrollTrigger);
    const track = document.querySelector(".track");
    const panels = gsap.utils.toArray(".panel");
    gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth), ease: "none",
      scrollTrigger: {
        trigger: ".horizontal", pin: true, scrub: 1, invalidateOnRefresh: true,
        end: () => "+=" + (track.scrollWidth - window.innerWidth),
      },
    });
  </script>
</body></html>
```

---

## 5. SVG line-draw on scroll

```html
<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<title>SVG draw</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; background: #0e1116; }
  .spacer { height: 60vh; }
  .wrap { min-height: 100vh; display: grid; place-content: center; }
  svg { width: min(80vw, 600px); height: auto; }
  path { fill: none; stroke: #5b8cff; stroke-width: 4; stroke-linecap: round; }
</style></head>
<body>
  <div class="spacer"></div>
  <div class="wrap">
    <svg viewBox="0 0 400 200">
      <path d="M20,150 C80,20 160,20 200,100 S320,180 380,50" />
    </svg>
  </div>
  <div class="spacer"></div>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/DrawSVGPlugin.min.js"></script>
  <script>
    gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);
    gsap.from("path", {
      drawSVG: 0, ease: "none",
      scrollTrigger: { trigger: "svg", start: "top 70%", end: "bottom 30%", scrub: true },
    });
  </script>
</body></html>
```
(Note: the DrawSVG CDN file is `DrawSVGPlugin.min.js` and the registered name is `DrawSVGPlugin`.)

---

## 6. Staggered card grid with ScrollTrigger.batch

```html
<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Batch reveal</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; background: #0e1116; color: #f4f6fb; }
  .spacer { height: 50vh; display: grid; place-content: center; color: #667; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 1rem; padding: 2rem; }
  .card { aspect-ratio: 4/3; border-radius: 16px; background: linear-gradient(135deg, #24314a, #384a6f); }
</style></head>
<body>
  <div class="spacer">scroll ↓</div>
  <div class="grid"></div>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js"></script>
  <script>
    const grid = document.querySelector(".grid");
    for (let i = 0; i < 24; i++) grid.appendChild(Object.assign(document.createElement("div"), { className: "card" }));
    gsap.registerPlugin(ScrollTrigger);
    gsap.set(".card", { autoAlpha: 0, y: 40 });
    ScrollTrigger.batch(".card", {
      start: "top 90%",
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, stagger: 0.08, overwrite: true, ease: "power2.out" }),
    });
  </script>
</body></html>
```

---

## 7. Infinite seamless marquee

```html
<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Marquee</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; background: #0e1116; color: #f4f6fb; display: grid; min-height: 100vh; place-content: center; }
  .marquee { overflow: hidden; width: 100vw; }
  .track { display: flex; gap: 3rem; width: max-content; }
  .item { font-size: 3rem; font-weight: 800; white-space: nowrap; color: #5b8cff; }
</style></head>
<body>
  <div class="marquee"><div class="track" id="track"></div></div>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"></script>
  <script>
    const words = ["DESIGN", "MOTION", "GSAP", "SCROLL", "SMOOTH"];
    const track = document.getElementById("track");
    // duplicate the set so the loop is seamless
    [...words, ...words, ...words].forEach((w) => {
      const span = document.createElement("span"); span.className = "item"; span.textContent = w; track.appendChild(span);
    });
    gsap.to(track, {
      xPercent: -33.333, ease: "none", duration: 12, repeat: -1,
      modifiers: { xPercent: gsap.utils.wrap(-33.333, 0) },
    });
  </script>
</body></html>
```
