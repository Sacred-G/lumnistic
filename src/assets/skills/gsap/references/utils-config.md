# GSAP Utilities, Config & Global Tools

Helpers and global controls that don't create animations themselves but make animation code cleaner and more powerful.

## Table of contents
1. gsap.utils — the toolkit
2. gsap.config — engine-wide settings
3. gsap.defaults
4. gsap.matchMedia (responsive + reduced motion)
5. gsap.ticker (the heartbeat)
6. gsap.exportRoot / globalTimeline
7. gsap.registerPlugin / registerEffect
8. gsap.getProperty
9. gsap.parseEase
10. snapping & modifiers

---

## 1. gsap.utils — the toolkit

```js
gsap.utils.clamp(min, max, value)        // constrain: clamp(0,100,150) -> 100
gsap.utils.clamp(0, 100)                 // returns a reusable clamping FUNCTION
gsap.utils.mapRange(inMin,inMax,outMin,outMax,value) // mapRange(0,1,0,100,0.5) -> 50
gsap.utils.normalize(min, max, value)    // map to 0..1
gsap.utils.interpolate(a, b, t)          // numbers, colors, strings, arrays, objects
gsap.utils.interpolate(["#f00","#0f0","#00f"])(0.5) // multi-stop -> returns a function
gsap.utils.snap(increment, value)        // snap(5, 13) -> 15
gsap.utils.snap({ values:[0,50,100] }, 60) // snap to nearest in a set -> 50
gsap.utils.snap({ increment:10, radius:8 }, 13) // only snap if within radius
gsap.utils.wrap(0, 5, 6)                 // wrap around range -> 1
gsap.utils.wrap(["a","b","c"], 4)        // index wrap -> "b"
gsap.utils.wrapYoyo(0, 5, 7)             // bounce within range
gsap.utils.random(0, 100)                // random number in range
gsap.utils.random(0, 100, 5)             // snapped to increments of 5
gsap.utils.random(["a","b","c"])         // random array element
gsap.utils.random(0, 100, true)          // returns a reusable random FUNCTION
gsap.utils.distribute({ base:0, amount:1, from:"center" }) // advanced stagger-like distribution
gsap.utils.pipe(fn1, fn2, fn3)           // compose: value flows through each
gsap.utils.unitize(fn, "px")             // wrap a numeric fn to append a unit
gsap.utils.toArray(".items")             // selector/NodeList -> real Array (use to loop/map)
gsap.utils.selector(refOrEl)             // scoped selector function: const q=gsap.utils.selector(root); q(".x")
gsap.utils.shuffle(array)                // in-place shuffle
gsap.utils.getUnit("50px")               // "px"
gsap.utils.splitColor("#f00")            // [255,0,0]
gsap.utils.checkPrefix("transform")      // vendor-prefixed property name if needed
```

These compose beautifully. Example — map scroll velocity to a skew, clamped:
```js
const toSkew = gsap.utils.pipe(
  gsap.utils.clamp(-40, 40),
  gsap.utils.mapRange(-40, 40, -8, 8),
);
ScrollTrigger.create({ onUpdate: (s) => gsap.to(".item", { skewY: toSkew(s.getVelocity() / -50), duration: 0.3 }) });
```

---

## 2. gsap.config — engine-wide settings

```js
gsap.config({
  autoSleep: 60,           // frames of inactivity before the engine sleeps
  force3D: "auto",         // "auto" | true | false — global GPU layering default
  nullTargetWarn: false,   // silence warnings when a selector matches nothing
  trialWarn: false,
  units: { left: "%", top: "%", rotation: "rad" }, // default units per property
});
```

`nullTargetWarn:false` is useful when conditionally-present elements may be absent. `units` lets you change default interpretation (e.g., make bare `rotation` numbers radians).

---

## 3. gsap.defaults

```js
gsap.defaults({ ease: "power2.out", duration: 0.8 }); // default vars for ALL tweens globally
```
Prefer **timeline-level** `defaults` for locality; reserve global defaults for project-wide motion language. Per-tween vars always override defaults.

---

## 4. gsap.matchMedia — responsive + reduced motion

The modern, self-cleaning way to run animations conditionally on media queries.

```js
const mm = gsap.matchMedia();

mm.add("(min-width: 800px)", () => {
  const tl = gsap.timeline();
  tl.to(".hero", { x: 200, duration: 1 });
  return () => { /* optional manual cleanup; created tweens auto-revert */ };
});

// Multiple conditions at once:
mm.add(
  { isDesktop: "(min-width: 800px)", isMobile: "(max-width: 799px)", reduced: "(prefers-reduced-motion: reduce)" },
  (ctx) => {
    const { isDesktop, reduced } = ctx.conditions;
    if (reduced) { gsap.set(".card", { autoAlpha: 1, y: 0 }); return; }
    gsap.from(".card", { autoAlpha: 0, y: isDesktop ? 60 : 20, stagger: 0.1 });
  }
);

mm.revert(); // tear down everything (e.g., on full teardown)
```

When a query stops matching, GSAP reverts the animations created for it and runs that branch's cleanup. **Always include a `prefers-reduced-motion: reduce` branch** that sets content to its visible resting state without motion.

---

## 5. gsap.ticker — the heartbeat

GSAP's single requestAnimationFrame loop. Hook into it instead of running your own rAF for anything that should stay in sync with animations.

```js
function onFrame(time, deltaTime, frame) { /* runs every tick */ }
gsap.ticker.add(onFrame);
gsap.ticker.remove(onFrame);
gsap.ticker.fps(30);          // cap frame rate (e.g., for heavy canvas work)
gsap.ticker.lagSmoothing(500, 33); // tame jank after long frames; (0) disables
const t = gsap.ticker.time;   // elapsed seconds
```
Using `gsap.ticker` for your render loop (canvas, WebGL) keeps it perfectly synced with GSAP tweens and benefits from lag smoothing.

---

## 6. globalTimeline & exportRoot

```js
gsap.globalTimeline.timeScale(0.5);   // slow EVERYTHING down (great for debugging)
gsap.globalTimeline.pause();          // pause all animations
const snapshot = gsap.exportRoot();   // wrap current root tweens into a timeline you can control
```
`gsap.globalTimeline.timeScale(0.2)` is a fantastic debugging trick to watch fast animations in slow motion.

---

## 7. registerPlugin / registerEffect

```js
gsap.registerPlugin(ScrollTrigger, Flip, SplitText); // once, before use
gsap.registerEffect({ name, effect, defaults, extendTimeline }); // see core-api.md §17
gsap.effects.myEffect(targets, config);
```

---

## 8. gsap.getProperty — read computed/animated values

```js
gsap.getProperty(".box", "x");          // current x (number)
gsap.getProperty(".box", "x", "px");    // with unit
gsap.getProperty(el, "width", "px");
gsap.getProperty(el, "backgroundColor");
```
Reads GSAP-tracked transforms and CSS reliably (better than parsing `getComputedStyle` yourself).

---

## 9. gsap.parseEase

```js
const ease = gsap.parseEase("power2.inOut");
ease(0.5); // -> eased value at progress 0.5
```
Useful to apply GSAP easing to non-tween math (e.g., custom interpolation, canvas).

---

## 10. Snapping & modifiers (ModifiersPlugin)

The `modifiers` special property lets you post-process a value every tick — essential for seamless wrapping (infinite loops), snapping mid-tween, and clamping.

```js
gsap.registerPlugin(); // modifiers are built into core
gsap.to(".item", {
  x: 500, duration: 5, ease: "none", repeat: -1,
  modifiers: {
    x: gsap.utils.unitize(gsap.utils.wrap(0, 500), "px"), // seamless infinite horizontal loop
  },
});

// Snap rotation to 15° steps live:
gsap.to(".dial", { rotation: 720, duration: 2, modifiers: { rotation: (v) => gsap.utils.snap(15, parseFloat(v)) + "deg" } });
```
`modifiers` + `wrap` is the canonical way to build truly seamless infinite marquees/loops without resetting.
