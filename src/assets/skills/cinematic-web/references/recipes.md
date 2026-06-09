# Recipes — Full Copy-Paste Templates

Production-shaped snippets that combine the techniques. Drop in, adapt the content, keep the wiring.
All assume GSAP 3.13 + ScrollTrigger registered and (where noted) Lenis wired per `smooth-scroll.md`.
Each gates motion behind reduced-motion at the `gsap.matchMedia()` level.

## Table of contents
1. Cinematic page shell (Lenis + cursor + preloader + reveals)
2. Scrollytelling section (pinned visual, stepped narrative)
3. Stacked cards section
4. Horizontal scroll gallery
5. WebGL hero with scroll + fallback
6. Masked headline reveal (SplitText)

---

## 1. Cinematic page shell

The bones every cinematic page shares. Build the rest inside `<main>`.

```js
gsap.registerPlugin(ScrollTrigger);
const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {
  // --- smooth scroll ---
  const lenis = new Lenis({ duration: 1.2 });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = t => lenis.raf(t * 1000);
  gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);

  // --- custom cursor (pointer devices only) ---
  if (matchMedia("(hover:hover)").matches) {
    const cur = document.querySelector(".cursor");
    const cx = gsap.quickTo(cur, "x", { duration: .35, ease: "power3" });
    const cy = gsap.quickTo(cur, "y", { duration: .35, ease: "power3" });
    addEventListener("pointermove", e => { cx(e.clientX); cy(e.clientY); });
    document.querySelectorAll("a,button,[data-cursor]").forEach(el => {
      el.addEventListener("pointerenter", () => gsap.to(cur, { scale: 3, duration: .3 }));
      el.addEventListener("pointerleave", () => gsap.to(cur, { scale: 1, duration: .3 }));
    });
  }

  // --- preloader → entrance ---
  const intro = gsap.timeline({ paused: true, onComplete: () => { lenis.start(); ScrollTrigger.refresh(); } });
  intro.to(".loader", { yPercent: -100, duration: .9, ease: "expo.inOut" })
       .from(".hero [data-reveal]", { yPercent: 100, autoAlpha: 0, stagger: .08, duration: .9, ease: "expo.out" }, "-=.4");
  lenis.stop();
  Promise.all([document.fonts.ready, new Promise(r => addEventListener("load", r))]).then(() => intro.play());

  // --- scroll reveals everywhere else ---
  gsap.utils.toArray("[data-reveal]:not(.hero [data-reveal])").forEach(el =>
    gsap.from(el, { y: 50, autoAlpha: 0, duration: .9, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%" } }));

  return () => { gsap.ticker.remove(tick); lenis.destroy(); };
});

mm.add("(prefers-reduced-motion: reduce)", () => {
  document.querySelector(".loader")?.remove();
  document.querySelector(".cursor")?.remove();
  gsap.set("[data-reveal]", { autoAlpha: 1, y: 0 });
});
```
```html
<div class="cursor"></div>
<div class="loader"><span>Loading</span></div>
<main> … </main>
```

## 2. Scrollytelling section

```html
<section class="story">
  <div class="viz">                         <!-- pinned -->
    <div class="viz-layer is-on" data-state="0"><!-- graphic A --></div>
    <div class="viz-layer"        data-state="1"><!-- graphic B --></div>
    <div class="viz-layer"        data-state="2"><!-- graphic C --></div>
  </div>
  <div class="steps">
    <div class="step"><p>First beat of the story…</p></div>
    <div class="step"><p>The situation shifts…</p></div>
    <div class="step"><p>And resolves here…</p></div>
  </div>
</section>
```
```css
.story { display: grid; grid-template-columns: 1fr 1fr; gap: 4vw; }
.viz { position: sticky; top: 0; height: 100vh; }
.viz-layer { position: absolute; inset: 0; opacity: 0; }
.viz-layer.is-on { opacity: 1; }
.step { min-height: 90vh; display: flex; align-items: center; }
@media (max-width: 800px) { .story { grid-template-columns: 1fr; } }
```
```js
const layers = gsap.utils.toArray(".viz-layer");
gsap.utils.toArray(".step").forEach((step, i) => {
  ScrollTrigger.create({
    trigger: step, start: "top center", end: "bottom center",
    onEnter: () => set(i), onEnterBack: () => set(i),
  });
});
function set(i) {
  layers.forEach((l, n) => gsap.to(l, { autoAlpha: n === i ? 1 : 0, duration: .5 }));
}
```

## 3. Stacked cards

```html
<section class="cards">
  <article class="card">1</article>
  <article class="card">2</article>
  <article class="card">3</article>
  <article class="card">4</article>
</section>
```
```css
.card { position: sticky; top: 10vh; height: 78vh; border-radius: 24px; display: grid; place-items: center;
  font-size: 6rem; will-change: transform; }
.card:nth-child(1){background:#2b2d42}.card:nth-child(2){background:#3a3f5a}
.card:nth-child(3){background:#4c5375}.card:nth-child(4){background:#5d6690}
```
```js
const cards = gsap.utils.toArray(".card");
cards.forEach((card, i) => {
  const next = cards[i + 1]; if (!next) return;
  gsap.to(card, { scale: .9, filter: "brightness(.55)", ease: "none",
    scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true } });
});
```

## 4. Horizontal scroll gallery

```html
<section class="h-wrap"><div class="h-track">
  <div class="panel">01</div><div class="panel">02</div>
  <div class="panel">03</div><div class="panel">04</div>
</div></section>
```
```css
.h-wrap{overflow:hidden}.h-track{display:flex;width:max-content}
.panel{flex:0 0 100vw;height:100vh;display:grid;place-items:center;font-size:8rem}
```
```js
const panels = gsap.utils.toArray(".panel");
const sweep = gsap.to(panels, { xPercent: -100 * (panels.length - 1), ease: "none",
  scrollTrigger: { trigger: ".h-wrap", pin: true, scrub: 1, snap: 1 / (panels.length - 1),
    end: () => "+=" + document.querySelector(".h-track").offsetWidth, invalidateOnRefresh: true } });
// reveal inside a panel relative to horizontal motion:
gsap.from(".panel:nth-child(2) h2", { autoAlpha: 0, y: 60,
  scrollTrigger: { trigger: ".panel:nth-child(2) h2", containerAnimation: sweep, start: "left center" } });
```

## 5. WebGL hero with scroll + fallback

```html
<section class="hero">
  <canvas id="gl"></canvas>
  <img class="hero__poster" src="poster.jpg" alt="" hidden>
  <h1 data-reveal>Worlds in motion</h1>
</section>
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const webgl  = (() => { try { return !!document.createElement("canvas").getContext("webgl"); } catch { return false; } })();

if (reduce || !webgl) {
  document.querySelector("#gl").remove();
  document.querySelector(".hero__poster").hidden = false;
} else {
  import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js").then(THREE => {
    const canvas = document.querySelector("#gl");
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, .1, 100); cam.position.z = 5;
    const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 32),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .25 }));
    scene.add(mesh, new THREE.DirectionalLight(0xffffff, 2).position.set(2, 3, 4), new THREE.AmbientLight(0xffffff, .5));
    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => { mesh.rotation.y = clock.getElapsedTime() * .3; renderer.render(scene, cam); });
    addEventListener("resize", () => { renderer.setSize(innerWidth, innerHeight, false);
      cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); });
    renderer.setSize(innerWidth, innerHeight, false);
    gsap.to(cam.position, { z: 2.4, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    ScrollTrigger.refresh();
  });
}
```
```css
.hero{position:relative;height:100vh}#gl,.hero__poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
```

## 6. Masked headline reveal (SplitText)

```js
gsap.registerPlugin(SplitText, ScrollTrigger);
document.fonts.ready.then(() => {
  const s = new SplitText(".big", { type: "lines", linesClass: "line" });
  gsap.set(".line", { overflow: "hidden" });
  const inner = new SplitText(".big", { type: "lines" }); // inner lines to translate
  gsap.from(inner.lines, { yPercent: 110, duration: 1, ease: "expo.out", stagger: .12,
    scrollTrigger: { trigger: ".big", start: "top 80%" } });
});
```
```css
.big .line{overflow:hidden}
```

---

Combine deliberately: a page rarely needs all six. Pick the signature (often #5 or #2), support it with
#1's shell and #6's headlines, and stop there.
