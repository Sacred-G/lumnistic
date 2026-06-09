# Page Transitions, Preloaders, Cursor & Hover

The UI motion that makes a site feel like an application rather than a document: entrance/exit
transitions between pages, loading and skeleton states, a custom cursor, and hover micro-interactions.

## Table of contents
1. Preloader → staged entrance
2. Page / route transition wipes
3. View Transitions API (native)
4. Loading & skeleton screens
5. Custom cursor
6. Hover micro-interactions

---

## 1. Preloader → staged entrance

Premium sites don't pop in. Hold an overlay while assets/fonts load, then choreograph the reveal. Lock
scroll during the preloader.

```js
lenis?.stop();                       // or smoother.paused(true) / document.body.style.overflow="hidden"
const tl = gsap.timeline({
  onComplete: () => { lenis?.start(); ScrollTrigger.refresh(); }
});

// optional count-up while loading
tl.to(".loader-num", { textContent: 100, duration: 1.2, snap: { textContent: 1 },
  ease: "power1.inOut", onUpdate() { /* number already updates via textContent */ } });

tl.to(".loader", { yPercent: -100, duration: 0.9, ease: "expo.inOut" })   // overlay wipes up
  .from(".hero .line", { yPercent: 100, stagger: 0.08, duration: 0.9, ease: "expo.out" }, "-=0.4")
  .from(".nav", { autoAlpha: 0, y: -20 }, "<");

// wait for real load before playing the exit:
Promise.all([ document.fonts.ready, new Promise(r => addEventListener("load", r)) ])
  .then(() => tl.play());           // build the tl paused: gsap.timeline({ paused:true, … })
```

## 2. Page / route transition wipes

**Single-page artifact (in-page section nav):** intercept anchor clicks, cover with an overlay, scroll,
reveal.
```js
const cover = document.querySelector(".transition");   // fixed full-screen panel, transform-origin bottom
function go(target) {
  const tl = gsap.timeline();
  tl.set(cover, { transformOrigin: "bottom" })
    .to(cover, { scaleY: 1, duration: 0.5, ease: "power3.in" })
    .add(() => lenis.scrollTo(target, { immediate: true }))
    .set(cover, { transformOrigin: "top" })
    .to(cover, { scaleY: 0, duration: 0.6, ease: "power3.out" });
}
```
```css
.transition { position: fixed; inset: 0; z-index: 999; transform: scaleY(0); background: #0a0a14; }
```

**Multi-page (real navigation):** use **Barba.js** to keep the page alive across URL changes and run
enter/leave transitions. Pattern:
```js
barba.init({
  transitions: [{
    async leave({ current }) { await gsap.to(current.container, { autoAlpha: 0, duration: 0.4 }); },
    enter({ next })          { gsap.from(next.container, { autoAlpha: 0, duration: 0.4 }); },
  }],
});
// re-init ScrollTrigger/Lenis per page; kill old triggers in leave: ScrollTrigger.getAll().forEach(t=>t.kill())
```
Always kill old ScrollTriggers and re-`refresh()` after the new page's content mounts.

## 3. View Transitions API (native, progressive enhancement)

Browser-native cross-fade/morph between DOM states or pages — zero library, degrades gracefully.
```js
function update(domMutator) {
  if (!document.startViewTransition) return domMutator();   // fallback: just do it
  document.startViewTransition(domMutator);
}
```
```css
::view-transition-old(root), ::view-transition-new(root) { animation-duration: 0.5s; }
.hero-img { view-transition-name: hero; }   /* shared element morphs between states/pages */
```
Great for SPA route changes and same-document state swaps; pair with GSAP for the non-morphing parts.

## 4. Loading & skeleton screens

Show the *shape* of content while it loads — less jarring than spinners, keeps layout stable (no shift).

```css
.skeleton {
  background: linear-gradient(90deg,
    rgba(255,255,255,.06) 25%, rgba(255,255,255,.14) 37%, rgba(255,255,255,.06) 63%);
  background-size: 400% 100%;
  animation: shimmer 1.4s ease infinite;
  border-radius: 8px;
}
@keyframes shimmer { 0% { background-position: 100% 0; } 100% { background-position: -100% 0; } }
@media (prefers-reduced-motion: reduce) { .skeleton { animation: none; } }
```
```js
// swap skeleton → content, crossfaded, once data/image is ready
img.addEventListener("load", () => {
  gsap.timeline()
    .to(img.previousElementSibling, { autoAlpha: 0, duration: 0.3 })   // the .skeleton
    .from(img, { autoAlpha: 0, duration: 0.4 }, "<");
});
```
Match each skeleton block to the real element's size so nothing jumps when content arrives.

## 5. Custom cursor

A smoothed dot/ring that grows or labels on interactive elements. Use `gsap.quickTo` for cheap,
buttery following. **Hide on touch devices** and keep the native cursor for accessibility/focus.

```css
* { cursor: none; }                 /* only when a custom cursor is active on a pointer device */
.cursor { position: fixed; top: 0; left: 0; width: 14px; height: 14px; border-radius: 50%;
  background: #fff; pointer-events: none; z-index: 9999; mix-blend-mode: difference;
  transform: translate(-50%, -50%); }
@media (hover: none) { .cursor { display: none; } * { cursor: auto; } }
```
```js
if (matchMedia("(hover: hover)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const cur = document.querySelector(".cursor");
  const x = gsap.quickTo(cur, "x", { duration: 0.35, ease: "power3" });
  const y = gsap.quickTo(cur, "y", { duration: 0.35, ease: "power3" });
  addEventListener("pointermove", e => { x(e.clientX); y(e.clientY); });

  // grow / morph over interactive targets
  document.querySelectorAll("a, button, [data-cursor]").forEach(el => {
    el.addEventListener("pointerenter", () => gsap.to(cur, { scale: 3, duration: 0.3 }));
    el.addEventListener("pointerleave", () => gsap.to(cur, { scale: 1, duration: 0.3 }));
  });
}
```
Variations: a lagging outer ring (second element, slower `quickTo`), a text label inside the cursor on
`[data-cursor-text]`, magnetic snap (§6).

## 6. Hover micro-interactions

Keep them fast (0.2–0.4s), consistent, and `overwrite:"auto"` so rapid in/out doesn't queue.

```js
// magnetic button — element eases toward the pointer, springs back on leave
document.querySelectorAll(".magnetic").forEach(btn => {
  const xTo = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3" });
  const yTo = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3" });
  btn.addEventListener("pointermove", e => {
    const r = btn.getBoundingClientRect();
    xTo((e.clientX - (r.left + r.width / 2)) * 0.4);
    yTo((e.clientY - (r.top + r.height / 2)) * 0.4);
  });
  btn.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
});

// image reveal / link underline wipe — prefer CSS transitions for simple cases:
```
```css
.link { background: linear-gradient(currentColor 0 0) no-repeat; background-size: 0% 1px;
  background-position: left bottom; transition: background-size .35s ease; }
.link:hover { background-size: 100% 1px; }
@media (prefers-reduced-motion: reduce) { .link { transition: none; } }
```
Rule of thumb: CSS for simple state hovers (color, underline, lift); GSAP for anything that needs
springiness, the pointer position, or coordination with other elements.

---

**Accessibility throughline:** every transition/cursor/skeleton must degrade — keep focus states
visible, never rely on the custom cursor alone to signal interactivity, respect reduced motion, and make
sure content is reachable if JS fails or WebGL is unavailable.
