# GSAP Recipes Cookbook

Paste-ready, production-tested patterns. Adjust selectors/durations/eases. Each assumes `gsap` plus any noted plugin is loaded and registered. Group: Entrances · Scroll · Text · Hover/Pointer · Loops · Layout/Flip · SVG · UI components · Utility.

---

## Entrances

### Hero load sequence
```js
const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.8 } });
tl.from("nav",            { y: -60, autoAlpha: 0 })
  .from(".hero-title",    { y: 40,  autoAlpha: 0 }, "-=0.3")
  .from(".hero-subtitle", { y: 30,  autoAlpha: 0 }, "-=0.5")
  .from(".hero-cta",      { scale: 0.9, autoAlpha: 0 }, "-=0.4");
```

### Staggered grid pop-in (radial)
```js
gsap.from(".tile", {
  scale: 0, autoAlpha: 0, duration: 0.5, ease: "back.out(1.7)",
  stagger: { amount: 0.8, grid: "auto", from: "center" },
});
```

### Image clip-path reveal
```js
gsap.from(".photo", { clipPath: "inset(0 100% 0 0)", duration: 1, ease: "power3.inOut" });
// or vertical: clipPath: "inset(100% 0 0 0)"
```

### Flip-in card (3D)
```js
gsap.from(".card", { rotationY: 90, autoAlpha: 0, transformOrigin: "left center", duration: 0.8, stagger: 0.1 });
```

---

## Scroll (ScrollTrigger)

### Reveal on enter, reverse on leave
```js
gsap.from(".reveal", {
  autoAlpha: 0, y: 50, duration: 0.8, ease: "power2.out",
  scrollTrigger: { trigger: ".reveal", start: "top 80%", toggleActions: "play none none reverse" },
});
```

### Batched list reveal (efficient for many items)
```js
ScrollTrigger.batch(".card", {
  start: "top 85%",
  onEnter: (els) => gsap.from(els, { y: 50, autoAlpha: 0, stagger: 0.12, overwrite: true }),
});
```

### Pinned, scrubbed story section
```js
const tl = gsap.timeline({
  scrollTrigger: { trigger: ".story", pin: true, scrub: 1, start: "top top", end: "+=2000" },
});
tl.from(".story h2", { autoAlpha: 0, y: 50 })
  .to(".story img", { scale: 1.2 }, "<")
  .from(".story p", { autoAlpha: 0, y: 30 });
```

### Horizontal panels (scroll down → move sideways)
```js
const panels = gsap.utils.toArray(".panel");
gsap.to(panels, {
  xPercent: -100 * (panels.length - 1), ease: "none",
  scrollTrigger: {
    trigger: ".horizontal", pin: true, scrub: 1,
    end: () => "+=" + document.querySelector(".horizontal").offsetWidth,
  },
});
```

### Parallax layers
```js
gsap.utils.toArray("[data-depth]").forEach((el) => {
  gsap.to(el, {
    yPercent: -50 * parseFloat(el.dataset.depth), ease: "none",
    scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
  });
});
```

### Scroll progress bar
```js
gsap.to(".progress-bar", { // CSS: position:fixed; top:0; left:0; height:4px; width:100%; transform:scaleX(0); transform-origin:left
  scaleX: 1, transformOrigin: "left", ease: "none",
  scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: true },
});
```

### Sticky nav background on scroll
```js
ScrollTrigger.create({
  start: "top -80", end: 99999,
  toggleClass: { targets: "nav", className: "is-scrolled" },
});
```

### Velocity-based skew (speed lines feel)
```js
let proxy = { skew: 0 };
const setSkew = gsap.quickSetter(".item", "skewY", "deg");
const clamp = gsap.utils.clamp(-12, 12);
ScrollTrigger.create({
  onUpdate: (self) => {
    const skew = clamp(self.getVelocity() / -200);
    if (Math.abs(skew) > Math.abs(proxy.skew)) {
      proxy.skew = skew;
      gsap.to(proxy, { skew: 0, duration: 0.6, ease: "power3", overwrite: true, onUpdate: () => setSkew(proxy.skew) });
    }
  },
});
```

---

## Text (SplitText)

### Lines rise into view (masked)
```js
gsap.registerPlugin(SplitText, ScrollTrigger);
SplitText.create(".reveal", {
  type: "lines", mask: "lines", autoSplit: true,
  onSplit(self) {
    return gsap.from(self.lines, {
      yPercent: 100, autoAlpha: 0, duration: 0.8, stagger: 0.12, ease: "power3.out",
      scrollTrigger: { trigger: ".reveal", start: "top 80%" },
    });
  },
});
```

### Per-character cascade
```js
SplitText.create(".headline", {
  type: "chars", autoSplit: true,
  onSplit: (self) => gsap.from(self.chars, { yPercent: 100, autoAlpha: 0, stagger: 0.02, ease: "power3.out" }),
});
```

### Typewriter (TextPlugin)
```js
gsap.registerPlugin(TextPlugin);
gsap.to("#out", { text: "Building something great…", duration: 2.5, ease: "none" });
```

### Word-by-word fade
```js
SplitText.create(".para", {
  type: "words", autoSplit: true,
  onSplit: (self) => gsap.from(self.words, { autoAlpha: 0, y: 8, stagger: 0.04, ease: "power1.out" }),
});
```

---

## Hover / pointer

### Button scale (conflict-safe)
```js
const btn = document.querySelector(".btn");
btn.addEventListener("mouseenter", () => gsap.to(btn, { scale: 1.05, duration: 0.2, overwrite: "auto" }));
btn.addEventListener("mouseleave", () => gsap.to(btn, { scale: 1, duration: 0.2, overwrite: "auto" }));
```

### Magnetic button
```js
const b = document.querySelector(".magnetic");
b.addEventListener("mousemove", (e) => {
  const r = b.getBoundingClientRect();
  gsap.to(b, { x: (e.clientX - (r.left + r.width / 2)) * 0.3, y: (e.clientY - (r.top + r.height / 2)) * 0.3, duration: 0.4 });
});
b.addEventListener("mouseleave", () => gsap.to(b, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1,0.4)" }));
```

### Smooth custom cursor (quickTo)
```js
const xTo = gsap.quickTo(".cursor", "x", { duration: 0.4, ease: "power3" });
const yTo = gsap.quickTo(".cursor", "y", { duration: 0.4, ease: "power3" });
addEventListener("pointermove", (e) => { xTo(e.clientX); yTo(e.clientY); });
```

### 3D tilt card on hover
```js
const card = document.querySelector(".tilt"); // parent needs perspective in CSS
card.addEventListener("mousemove", (e) => {
  const r = card.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  gsap.to(card, { rotationY: px * 16, rotationX: -py * 16, duration: 0.4, transformPerspective: 800 });
});
card.addEventListener("mouseleave", () => gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.6, ease: "power2.out" }));
```

---

## Loops

### Spinner
```js
gsap.to(".spinner", { rotation: 360, duration: 1, ease: "none", repeat: -1 });
```

### Breathing / pulse
```js
gsap.to(".pulse", { scale: 1.08, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
```

### Seamless infinite marquee (modifiers + wrap)
```js
gsap.to(".marquee-item", {
  xPercent: -100, ease: "none", duration: 20, repeat: -1,
  modifiers: { xPercent: gsap.utils.wrap(-100, 0) }, // truly seamless
});
// Simpler version: duplicate the strip content in markup, then xPercent:-50 on the wrapper.
```

### Floating elements (randomized)
```js
gsap.utils.toArray(".float").forEach((el) => {
  gsap.to(el, {
    y: gsap.utils.random(-20, 20), x: gsap.utils.random(-15, 15),
    rotation: gsap.utils.random(-6, 6),
    duration: gsap.utils.random(2, 4), ease: "sine.inOut", yoyo: true, repeat: -1,
  });
});
```

---

## Layout / Flip

### Expand a card (grid → detail)
```js
gsap.registerPlugin(Flip);
card.addEventListener("click", () => {
  const state = Flip.getState(".card, .card *");
  card.classList.toggle("expanded");
  Flip.from(state, { duration: 0.6, ease: "power2.inOut", absolute: true, nested: true });
});
```

### Reorder / filter a grid
```js
const state = Flip.getState(".item");
// reorder or hide items in the DOM here…
Flip.from(state, { duration: 0.5, ease: "power1.inOut", absolute: true, stagger: 0.03,
  onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0 }),
  onEnter: (els) => gsap.from(els, { autoAlpha: 0, scale: 0 }) });
```

### Shared-element transition (list → detail page)
```js
const state = Flip.getState(".thumb");
// swap views / move the element in the DOM…
Flip.from(state, { duration: 0.7, ease: "power3.inOut", scale: true });
```

---

## SVG

### Draw a line/icon
```js
gsap.registerPlugin(DrawSVG);
gsap.from("#icon path", { drawSVG: 0, duration: 1.5, stagger: 0.1, ease: "power1.inOut" });
```

### Morph between shapes on toggle
```js
gsap.registerPlugin(MorphSVG);
let open = false;
btn.addEventListener("click", () => {
  gsap.to("#shape", { morphSVG: open ? "#menu" : "#close", duration: 0.4, ease: "power2.inOut" });
  open = !open;
});
```

### Move along a path
```js
gsap.registerPlugin(MotionPathPlugin);
gsap.to(".ship", { duration: 6, ease: "none", repeat: -1,
  motionPath: { path: "#route", align: "#route", alignOrigin: [0.5, 0.5], autoRotate: true } });
```

---

## UI components

### Animated number counter
```js
const el = document.querySelector(".stat");
const obj = { v: 0 };
gsap.to(obj, {
  v: 1287, duration: 2, ease: "power1.out",
  scrollTrigger: { trigger: el, start: "top 85%" },
  onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString(); },
});
```

### Accordion open/close (auto height)
```js
function toggle(panel) {
  const content = panel.querySelector(".content");
  const isOpen = panel.classList.toggle("open");
  gsap.to(content, { height: isOpen ? "auto" : 0, duration: 0.4, ease: "power2.inOut" });
}
// GSAP animates to "auto" by measuring; pair with overflow:hidden on .content
```

### Modal in/out (timeline you can reverse)
```js
const m = gsap.timeline({ paused: true })
  .set(".modal", { display: "flex" })
  .from(".modal-overlay", { autoAlpha: 0, duration: 0.2 })
  .from(".modal-box", { y: 30, autoAlpha: 0, scale: 0.96, duration: 0.3, ease: "back.out(1.5)" }, "<");
openBtn.onclick = () => m.play();
closeBtn.onclick = () => m.reverse();
```

### Toast/notification slide-in then auto-dismiss
```js
gsap.timeline()
  .from(".toast", { x: 320, autoAlpha: 0, duration: 0.4, ease: "power3.out" })
  .to(".toast", { x: 320, autoAlpha: 0, duration: 0.4, ease: "power3.in", delay: 3 });
```

### Tab indicator slide (Flip)
```js
gsap.registerPlugin(Flip);
tabs.forEach((tab) => tab.addEventListener("click", () => {
  const state = Flip.getState(".indicator");
  tab.appendChild(indicator);            // move the indicator under the active tab
  Flip.from(state, { duration: 0.4, ease: "power2.inOut" });
}));
```

---

## Utility

### Reduced-motion guard (wrap everything)
```js
const mm = gsap.matchMedia();
mm.add("(prefers-reduced-motion: no-preference)", () => {
  gsap.from(".card", { y: 50, autoAlpha: 0, stagger: 0.1,
    scrollTrigger: { trigger: ".cards", start: "top 80%" } });
});
mm.add("(prefers-reduced-motion: reduce)", () => { gsap.set(".card", { autoAlpha: 1, y: 0 }); });
```

### Replayable, scoped, cleanup-safe block (vanilla)
```js
const ctx = gsap.context(() => {
  gsap.from(".x", { autoAlpha: 0, y: 20, stagger: 0.1 });
}, "#section");
// later: ctx.revert();
```

### Wait for fonts, then split + animate
```js
document.fonts.ready.then(() => {
  SplitText.create(".headline", { type: "lines", mask: "lines",
    onSplit: (s) => gsap.from(s.lines, { yPercent: 100, autoAlpha: 0, stagger: 0.1 }) });
});
```
