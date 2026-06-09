# Advanced Timelines & Dev Tooling

## Table of contents
1. Master timelines & modular composition
2. Controlling timelines from UI (play/pause/scrub)
3. Smoothly ramping timeScale
4. Labels as a structure for sections
5. Building a reusable slider/stepper from a timeline
6. GSDevTools
7. Editor/workflow tips
8. Testing & sanity checks

---

## 1. Master timelines & modular composition

The professional structure for any non-trivial sequence: write functions that each return a small timeline, then assemble them into a master. Each piece is independently testable, reorderable, and reusable.

```js
function introTL() {
  const tl = gsap.timeline();
  tl.from(".logo", { autoAlpha: 0, y: -20 })
    .from(".nav a", { autoAlpha: 0, y: -10, stagger: 0.05 }, "<");
  return tl;
}
function heroTL() {
  const tl = gsap.timeline();
  tl.from(".hero-title", { autoAlpha: 0, y: 40 })
    .from(".hero-cta",   { autoAlpha: 0, scale: 0.9, ease: "back.out(1.7)" }, "-=0.3");
  return tl;
}
function featuresTL() {
  const tl = gsap.timeline();
  tl.from(".feature", { autoAlpha: 0, y: 30, stagger: 0.12 });
  return tl;
}

const master = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.8 } });
master
  .add(introTL())
  .add(heroTL(), "-=0.4")     // overlap the previous section by 0.4s
  .addLabel("features")
  .add(featuresTL(), "features");
```

Because `master` is one timeline, you can `master.pause()`, `master.timeScale(1.5)`, attach `scrollTrigger`, or reverse the whole thing — without touching the sub-timelines.

---

## 2. Controlling timelines from UI

```js
const tl = gsap.timeline({ paused: true });
tl.to(".box", { x: 400, duration: 2 }).to(".box", { rotate: 360, duration: 1 });

playBtn.onclick    = () => tl.play();
pauseBtn.onclick   = () => tl.pause();
reverseBtn.onclick = () => tl.reverse();
restartBtn.onclick = () => tl.restart();

// Scrubber input[type=range] 0..1000:
scrubber.addEventListener("input", (e) => tl.progress(e.target.value / 1000));
tl.eventCallback("onUpdate", () => { scrubber.value = tl.progress() * 1000; });
```

`tl.progress()` (0→1) is the bridge between a timeline and any slider UI. `tl.totalProgress()` includes repeats.

---

## 3. Smoothly ramping timeScale

Instead of snapping speed, tween the timeScale itself for buttery acceleration/deceleration (great for hover-to-fast-forward or scrubbing feel):

```js
function setSpeed(tl, factor) {
  gsap.to(tl, { timeScale: factor, duration: 0.4, ease: "power2.out", overwrite: true });
}
el.addEventListener("mouseenter", () => setSpeed(loopTL, 2));
el.addEventListener("mouseleave", () => setSpeed(loopTL, 1));
```

---

## 4. Labels as section structure

```js
const tl = gsap.timeline();
tl.addLabel("a").to(".a", { x: 100 })
  .addLabel("b").to(".b", { x: 100 })
  .addLabel("c").to(".c", { x: 100 });

tl.play("b");        // jump to a section
tl.tweenTo("c");     // animate the playhead TO a label/time (returns a tween)
tl.tweenFromTo("a", "c"); // animate the playhead across a range
```

`tweenTo`/`tweenFromTo` are perfect for "go to step N" navigation where you want the playhead to animate to the target rather than jump.

---

## 5. Reusable slider/stepper from a timeline

Build a deck/stepper where each step is a labeled segment, and navigation animates the playhead:

```js
const steps = ["s0", "s1", "s2", "s3"];
let current = 0;
const tl = gsap.timeline({ paused: true });
steps.forEach((label, i) => {
  tl.addLabel(label);
  tl.from(`.slide-${i}`, { autoAlpha: 0, y: 30, duration: 0.6 });
});

function go(i) {
  current = gsap.utils.clamp(0, steps.length - 1, i);
  tl.tweenTo(steps[current], { duration: 0.6, ease: "power2.inOut" });
}
nextBtn.onclick = () => go(current + 1);
prevBtn.onclick = () => go(current - 1);
```

---

## 6. GSDevTools

GSDevTools (now free) overlays a visual scrubber/play controls on any animation during development — invaluable for tuning timing without manual reloads.

```js
gsap.registerPlugin(GSDevTools);
const tl = gsap.timeline();
tl.from(".a", { x: 100 }).from(".b", { y: 100 });
GSDevTools.create({ animation: tl }); // adds a timeline scrubber UI to the page
```
Options: `{ animation, globalSync, minimal, visibility:"auto", persist:true }`. Remove it (or guard behind a dev flag) before shipping. CDN file: `GSDevTools.min.js`.

---

## 7. Editor / workflow tips

- Keep a single module that imports gsap + plugins and calls `registerPlugin` once; import gsap from there everywhere else.
- Name your timelines and give ScrollTriggers `id`s — it makes `markers` and `getAll()` debugging legible.
- Co-locate animation code with the component it animates; use `gsap.context`/`useGSAP` for scope.
- Extract repeated motion into `gsap.registerEffect` (see core-api.md) so your "motion language" is consistent and editable in one place.
- For design hand-off, CustomEase paths and MotionPath data can be generated visually (CustomEase tool, MotionPathHelper) and pasted in.

---

## 8. Testing & sanity checks

- Slow the world: `gsap.globalTimeline.timeScale(0.2)` while tuning, then reset to 1.
- Verify cleanup: navigate away and back in an SPA; `ScrollTrigger.getAll().length` should not grow unboundedly.
- Check reduced motion: toggle the OS "reduce motion" setting (or emulate in DevTools rendering panel) and confirm content is fully visible and legible with the `reduce` branch.
- Check refresh: open any late-loading content (accordions, tabs, images) and confirm ScrollTrigger positions are correct; add `ScrollTrigger.refresh()` where needed.
- Throttle CPU in DevTools to confirm 60fps holds on mid-tier hardware; if not, move layout animations to transforms and reduce simultaneous tweens.
