# GSAP Core API Reference

Complete reference for tweens, timelines, configuration, callbacks, keyframes, and the lesser-known core methods. Everything here is plugin-free core GSAP.

## Table of contents
1. The three methods that create tweens
2. Targets
3. The vars object (every common property)
4. Special properties (control & callbacks)
5. Transform shortcuts in depth
6. Units, relative values, and function-based values
7. Stagger in depth
8. Keyframes
9. Timelines in depth
10. The position parameter, fully
11. Labels
12. Control methods (tween & timeline)
13. Getters / setters
14. gsap.set, gsap.delayedCall
15. gsap.quickTo and gsap.quickSetter (high-frequency)
16. gsap.defaults and per-call defaults
17. Reusable effects: gsap.registerEffect
18. Killing, reverting, and cleanup
19. Nesting timelines and modular animation functions

---

## 1. The three methods that create tweens

A **tween** is a single animation that interpolates one or more properties of one or more targets over a duration.

```js
gsap.to(targets, vars)              // animate FROM current state TO the values in vars
gsap.from(targets, vars)            // animate FROM the values in vars TO current state
gsap.fromTo(targets, fromVars, toVars) // explicit start AND end
```

- `.to()` is the default choice. The element keeps whatever it currently is and moves to the new values.
- `.from()` is ideal for entrances: you describe the "hidden" state (e.g. `autoAlpha:0, y:40`) and GSAP animates back to the element's natural CSS. It sets the start values immediately on creation (`immediateRender:true` by default) so there is no flash of the final state.
- `.fromTo()` is for when the current state is unreliable (re-runs, shared elements, after other tweens) — you pin both ends. `duration` and other options live in the *second* (toVars) object.

Each returns a `Tween` instance you can store and control.

```js
const t = gsap.to(".box", { x: 300, duration: 1 });
t.pause(); t.play(); t.reverse();
```

---

## 2. Targets

Targets can be:
- a CSS selector string: `".box"`, `"#hero .title"`
- a single element: `document.querySelector(".box")`, a React ref's `.current`
- a NodeList or HTMLCollection: `document.querySelectorAll(".item")`
- an array of any of the above: `[el1, el2]`, `gsap.utils.toArray(".item")`
- a generic JS object (animate its numeric props — useful for counters, WebGL, canvas): `gsap.to(obj, { value: 100 })`

When the target resolves to multiple elements, one tween controls them all and `stagger` applies between them.

Inside a `gsap.context(fn, scopeEl)` or `useGSAP({scope})`, plain selector strings are scoped to that element — they will not match elements elsewhere on the page.

---

## 3. The vars object — every common property

```js
gsap.to(".box", {
  // --- Transforms (shortcuts; never write raw CSS transform) ---
  x: 100,            // translateX, px (number) or "10rem"/"50%" (string)
  y: 50,             // translateY
  z: 0,              // translateZ (enables 3D)
  xPercent: -50,     // translateX as % of the element's OWN width
  yPercent: -50,     // translateY as % of own height (xPercent/yPercent + left/top:50% = perfect center)
  rotation: 360,     // deg (alias: rotate). Use "+=360" to add.
  rotationX: 45,     // 3D rotation about X axis
  rotationY: 45,     // 3D rotation about Y axis
  rotationZ: 45,     // same as rotation
  skewX: 15, skewY: 10,
  scale: 1.5,        // uniform; or scaleX / scaleY individually
  scaleX: 2, scaleY: 0.5,
  transformOrigin: "left center", // "50% 50%", "top right", "0px 0px"
  transformPerspective: 800,      // perspective on the element itself
  perspective: 800,               // perspective on children (3D parent)
  force3D: "auto",                // "auto"(default)|true|false — GPU layer hint

  // --- Common CSS (camelCase) ---
  autoAlpha: 0,            // opacity + visibility:hidden at 0 (PREFER over opacity)
  opacity: 0.5,
  backgroundColor: "#ff0000",
  color: "rgb(0,0,0)",
  borderRadius: "50%",
  borderColor: "#333",
  width: "200px", height: "auto",
  top: 20, left: "10%",   // works but transforms (x/y) are cheaper & smoother
  boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
  backgroundPosition: "50% 100%",
  filter: "blur(4px)",    // animate via strings
  clipPath: "inset(0 0 0 0)",

  // --- SVG attributes / CSS ---
  attr: { cx: 100, r: 40, points: "0,0 100,50 0,100" }, // animate SVG attributes
  fill: "#0af", stroke: "#333", strokeWidth: 4,

  // --- CSS variables ---
  "--my-var": 100,        // animates a custom property (read it in CSS as var(--my-var))

  // --- Timing & playback ---
  duration: 1,            // seconds (default 0.5)
  delay: 0.5,             // seconds before it starts
  ease: "power2.inOut",
  repeat: -1,             // -1 = infinite; N = play N extra times
  repeatDelay: 0.3,       // pause between repeats
  repeatRefresh: true,    // re-evaluate function/random values on each repeat
  yoyo: true,             // reverse direction each repeat
  yoyoEase: "power2.in",  // different ease on the yoyo leg (true = mirror)
  stagger: 0.1,           // delay between multiple targets (object form below)

  // --- Behavior ---
  paused: true,           // don't autoplay
  immediateRender: false, // for .from()/.fromTo(): don't apply start values until it runs
  overwrite: "auto",      // "auto" | true | false — conflict handling
  lazy: true,             // defer first render by a tick for perf (default true except duration:0)
  startAt: { x: -100, autoAlpha: 0 }, // one-off starting values without a full fromTo
  data: { anything: 1 }, // arbitrary metadata you can read off the tween
  id: "intro",            // retrieve later with gsap.getById("intro")

  // --- Callbacks (see section 4) ---
  onComplete: () => {},
});
```

---

## 4. Special properties — control & callbacks

```js
gsap.to(".box", {
  x: 200, duration: 1,

  onStart:    () => {},  // when it begins (after delay)
  onUpdate:   () => {},  // every tick while active
  onComplete: () => {},  // when it finishes
  onRepeat:   () => {},  // each time it repeats
  onReverseComplete: () => {}, // when a reversed tween reaches its start
  onInterrupt: () => {}, // if killed/overwritten before completing

  // Pass arguments to callbacks:
  onCompleteParams: ["done", 42],
  onComplete: (msg, n) => console.log(msg, n),

  callbackScope: myObject, // `this` inside callbacks
});
```

Inside any callback, `this` is the tween (unless `callbackScope` is set), so `this.progress()`, `this.targets()`, etc. are available. In `onUpdate`, read `this.progress()` (0→1) and `this.ratio` (eased progress).

---

## 5. Transform shortcuts in depth

GSAP collapses all transform-related properties into a single CSS `matrix()/matrix3d()`. This is why you must use the shortcuts instead of `transform: "..."` strings — GSAP can independently animate `x`, `rotation`, and `scale` on the same element at the same time and recompose the matrix every frame. Writing raw `transform` strings would cause each tween to clobber the others.

- `x`,`y`,`z` translate in px (or unit strings/percent).
- `xPercent`,`yPercent` translate relative to the element's own size — resolution-independent centering: `gsap.set(el,{ left:"50%", top:"50%", xPercent:-50, yPercent:-50 })`.
- `scale` is shorthand for `scaleX`+`scaleY`. `transformOrigin` sets the pivot for scale/rotation.
- 3D requires a perspective: put `perspective` on the parent (for children) or `transformPerspective` on the element itself.
- `force3D:"auto"` (default) promotes elements to their own GPU layer during the tween and removes it after; set `true` to keep it, `false` to disable.

`smoothOrigin` (SVG) and `svgOrigin` let you set transform origins in the SVG's own coordinate space.

---

## 6. Units, relative values, and function-based values

```js
gsap.to(".box", { x: 100 });        // px
gsap.to(".box", { x: "30vw" });     // any CSS unit as a string
gsap.to(".box", { rotation: "+=90" }); // RELATIVE: add 90 to current
gsap.to(".box", { x: "-=50" });        // subtract 50 from current

// Function-based values: called per target. Args = (index, target, targetsArray)
gsap.to(".box", {
  x: (i, el) => i * 100,                 // each box further right
  rotation: () => gsap.utils.random(-20, 20),
  duration: (i) => 0.5 + i * 0.1,
});
```

Function-based values are the idiomatic way to give each element in a multi-target tween its own value. Combine with `repeatRefresh:true` to re-roll randoms on each repeat.

---

## 7. Stagger in depth

```js
// Simple: fixed time between each target
gsap.from(".item", { y: 40, autoAlpha: 0, stagger: 0.1 });

// Object form
gsap.from(".tile", {
  scale: 0, autoAlpha: 0, duration: 0.5,
  stagger: {
    each: 0.08,        // time between each (mutually exclusive with `amount`)
    amount: 1,         // OR total time spread across ALL targets
    from: "center",    // "start"|"end"|"center"|"edges"|"random"| index number
    grid: "auto",      // [rows, cols] or "auto" — enables 2D distance-based stagger
    axis: "x",         // limit grid stagger distance to one axis
    ease: "power2.in",  // ease applied to the stagger distribution itself
    repeat: 1, yoyo: true, // staggered sub-tweens can repeat individually
  },
});
```

`each` vs `amount`: `each:0.1` with 10 items = 0.9s of total stagger; `amount:0.9` with 10 items = same, but with 50 items it auto-compresses to keep total at 0.9s. Use `amount` when you want a consistent total regardless of count.

`grid` + `from:"center"` produces ripple/radial reveals across a card grid.

---

## 8. Keyframes

Animate a target through multiple states in one tween, without a timeline.

```js
// Array form — each keyframe is a mini-tween; durations are explicit
gsap.to(".box", {
  keyframes: [
    { x: 100, duration: 0.5 },
    { y: 100, duration: 0.5, ease: "power2.in" },
    { x: 0, duration: 0.5 },
    { y: 0, duration: 0.5 },
  ],
  ease: "none", // ease BETWEEN keyframes
});

// Object form — percentages along the total duration (CSS-like)
gsap.to(".box", {
  keyframes: {
    "0%":   { x: 0,   y: 0 },
    "50%":  { x: 100, y: 0, ease: "sine.out" },
    "100%": { x: 100, y: 100 },
    easeEach: "power1.inOut",
  },
  duration: 2,
});
```

---

## 9. Timelines in depth

```js
const tl = gsap.timeline({
  defaults: { duration: 0.6, ease: "power2.out" }, // applied to every child tween
  paused: true,
  repeat: -1, yoyo: true, repeatDelay: 1,
  delay: 0.2,
  smoothChildTiming: true,  // keep children in sync if you change timing live
  autoRemoveChildren: false,
  onComplete: () => {},
  onUpdate: () => {},
});

tl.to(".a", { x: 100 })
  .to(".b", { y: 100 })
  .from(".c", { autoAlpha: 0 }, "<")  // position parameter (section 10)
  .add(otherTimeline)                 // nest another timeline/tween
  .addLabel("mid")                    // named point
  .call(() => console.log("callback"), null, "mid") // run a function at a position
  .set(".d", { backgroundColor: "red" }, "mid+=0.2");
```

Methods that add to a timeline: `.to() .from() .fromTo() .set() .add() .addLabel() .call() .addPause()`. They all accept a trailing **position parameter**.

A timeline is itself a tween-like object: it has `play/pause/reverse/seek/progress/timeScale/duration` and can be nested inside another timeline with `.add()`. This is the core of modular animation — build small timelines in functions and compose them.

---

## 10. The position parameter, fully

The optional last argument to `.to()/.from()/.add()/.call()` etc. controls *when* that child starts on the timeline.

| Value | Meaning |
|-------|---------|
| *(omitted)* | The end of the timeline (append, sequential) |
| `0`, `1.5`, `2` | Absolute time in seconds from the timeline's start |
| `"+=0.5"` | 0.5s **after** the current end (adds a gap) |
| `"-=0.5"` | 0.5s **before** the current end (overlap) |
| `"<"` | At the **start** time of the previously added child |
| `">"` | At the **end** time of the previously added child |
| `"<0.2"` / `"<+=0.2"` | 0.2s after the previous child's start |
| `"<-=0.2"` | 0.2s before the previous child's start |
| `">0.3"` | 0.3s after the previous child's end |
| `"myLabel"` | At a named label |
| `"myLabel+=0.5"` | 0.5s after a label |
| `"50%"` (within `from`/`to` keyframes) | percentage-based |

`"<"` and `">"` reference the *previous* child specifically, which is what you usually want for "start these together" or "right after that one." Absolute numbers and labels reference the timeline.

---

## 11. Labels

```js
tl.addLabel("intro", 0)
  .to(".a", { x: 100 })
  .addLabel("reveal")          // at current end
  .to(".b", { y: 100 }, "reveal");

tl.seek("reveal");             // jump playhead to a label
tl.play("reveal");             // play from a label
const time = tl.labels.reveal; // read label time
```

---

## 12. Control methods (tween & timeline)

```js
const t = gsap.to(".box", { x: 200, duration: 2, paused: true });

// Playback
t.play();        // play forward (optionally from a time/label: t.play(1) or tl.play("label"))
t.pause();       // pause (optional time arg jumps there first)
t.resume();      // resume in current direction
t.reverse();     // play backward
t.restart(includeDelay?, suppressEvents?);
t.reversed();    // getter; t.reversed(true) sets

// Seeking / progress
t.seek(0.5);     // jump to a time (or label on timelines), fires callbacks in between
t.seek(0.5, false); // suppress callbacks
t.progress();    // 0..1 getter; t.progress(0.5) jumps to 50%
t.totalProgress(); // includes repeats
t.time(1);       // current time within one iteration
t.totalTime();   // includes repeats

// Speed
t.timeScale(2);  // 2x speed; 0.5 = half; negative effectively reverses
t.duration();    // current duration; t.duration(3) rescales

// Info
t.isActive();    // currently animating (not paused/finished)
t.targets();     // array of targets
t.vars;          // the original vars object

// Smoothly ramp speed (e.g., scrubbing): tween the timeScale itself
gsap.to(tl, { timeScale: 2, duration: 0.4 });
```

---

## 13. Getters / setters

Most info methods are dual getter/setter: call with no arg to read, with an arg to set.
`progress()`, `time()`, `duration()`, `timeScale()`, `totalTime()`, `totalProgress()`, `reversed()`, `paused()`, `yoyo()`, `repeat()`, `repeatDelay()`.

```js
if (tl.paused()) tl.play();
tl.timeScale(tl.timeScale() * 1.5); // 50% faster
```

---

## 14. gsap.set and gsap.delayedCall

```js
gsap.set(".box", { x: 100, autoAlpha: 0 }); // = a zero-duration tween, applies instantly
gsap.delayedCall(2, fn, ["arg"], scope);    // run fn after 2s (returns a tween you can kill)
```

`gsap.set` with function-based values is the cleanest way to initialize many elements' starting state before animating.

---

## 15. gsap.quickTo and gsap.quickSetter (high-frequency updates)

For mousemove / pointer / scroll handlers firing many times per second, creating a new tween each event is wasteful. Use these:

```js
// quickTo: a reusable single-property tween-setter with easing/inertia feel
const xTo = gsap.quickTo(".cursor", "x", { duration: 0.4, ease: "power3" });
const yTo = gsap.quickTo(".cursor", "y", { duration: 0.4, ease: "power3" });
window.addEventListener("mousemove", (e) => { xTo(e.clientX); yTo(e.clientY); });

// quickSetter: no easing, fastest possible direct setter
const setX = gsap.quickSetter(".box", "x", "px");
const setRGB = gsap.quickSetter(".box", "backgroundColor"); // no unit
```

`quickTo` is the right tool for smooth-following cursors, parallax pointers, and audio-reactive visuals.

---

## 16. gsap.defaults and per-call defaults

```js
gsap.defaults({ ease: "power2.out", duration: 0.8 }); // global default for ALL tweens
// Per-timeline defaults:
const tl = gsap.timeline({ defaults: { duration: 0.5, ease: "sine.inOut" } });
```

Global defaults reduce repetition but are easy to forget; prefer timeline `defaults` for locality.

---

## 17. Reusable effects: gsap.registerEffect

Package a parametrized animation once, call it everywhere.

```js
gsap.registerEffect({
  name: "fadeSlideUp",
  defaults: { duration: 0.8, distance: 40 },
  extendTimeline: true, // also usable as tl.fadeSlideUp(...)
  effect: (targets, config) =>
    gsap.from(targets, { y: config.distance, autoAlpha: 0, duration: config.duration, ease: "power3.out" }),
});

gsap.effects.fadeSlideUp(".card", { distance: 60 });
// or inside a timeline (extendTimeline:true):
tl.fadeSlideUp(".hero", {}, 0);
```

Great for design systems — define your motion vocabulary as named effects and reuse them across a codebase.

---

## 18. Killing, reverting, and cleanup

```js
t.kill();                       // stop & destroy a specific tween/timeline
t.kill(target);                 // kill only certain targets of a multi-target tween
t.kill(target, "x,opacity");    // kill only certain properties
gsap.killTweensOf(".box");      // kill all tweens of a target
gsap.killTweensOf(".box", "x"); // only the x tweens
t.revert();                     // kill AND restore the original inline styles/DOM
gsap.getTweensOf(".box");       // array of active tweens for a target
gsap.getById("intro");          // retrieve a tween/timeline by its id
gsap.exportRoot();              // wrap all current root tweens into a timeline (rarely needed)
```

`kill()` stops; `revert()` stops and undoes. In frameworks you almost always want context-level revert (see frameworks.md), not manual per-tween kills.

---

## 19. Nesting timelines and modular animation functions

The professional pattern is to return small timelines from functions and compose them:

```js
function intro() {
  const tl = gsap.timeline();
  tl.from(".logo", { autoAlpha: 0, y: -20 })
    .from(".nav a", { autoAlpha: 0, y: -10, stagger: 0.05 }, "<");
  return tl;
}
function hero() {
  const tl = gsap.timeline();
  tl.from(".hero-title", { autoAlpha: 0, y: 40 })
    .from(".hero-cta",   { autoAlpha: 0, scale: 0.9 }, "-=0.3");
  return tl;
}

const master = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.8 } });
master.add(intro()).add(hero(), "-=0.4");
```

Each sub-timeline is independently testable and reusable; the master controls overall timing and can be scrubbed, reversed, or attached to ScrollTrigger as a unit.
