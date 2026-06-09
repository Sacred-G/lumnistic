# GSAP Plugins Reference (Text, SVG, Layout, Drag, Physics)

All plugins below are free (3.13+). Register each once. CDN file: `.../gsap/3.13.0/<Plugin>.min.js`; ESM: `import { Plugin } from "gsap/Plugin"`.

## Table of contents
1. SplitText (text into chars/words/lines)
2. ScrollToPlugin (animate scroll position)
3. TextPlugin (typewriter / text swap)
4. DrawSVG (stroke drawing)
5. MorphSVG (shape morphing)
6. MotionPathPlugin (move along a path)
7. MotionPathHelper
8. Flip (layout/FLIP transitions)
9. Draggable
10. InertiaPlugin (momentum/throw)
11. Physics2DPlugin & PhysicsPropsPlugin
12. PixiPlugin (WebGL via PIXI.js)
13. EaselPlugin
14. CSSRulePlugin (legacy)

---

## 1. SplitText

Splits text into wrapping elements for per-character/word/line animation. Rewritten in 2025 — use `SplitText.create()`, build the animation in `onSplit`, and always revert when removing.

```js
gsap.registerPlugin(SplitText);

const split = SplitText.create(".headline", {
  type: "lines,words,chars",   // request the granularities you'll animate
  mask: "lines",               // wraps each line in overflow:hidden — clean reveal masks
  autoSplit: true,             // re-split automatically on resize/font load (prevents broken lines)
  linesClass: "line",          // optional CSS classes on the generated elements
  wordsClass: "word",
  charsClass: "char",
  smartWrap: true,             // avoid breaking accessibility for screen readers
  onSplit(self) {
    // Runs on first split AND every re-split. Return an animation so GSAP can clean up the old one.
    return gsap.from(self.chars, {
      yPercent: 100, autoAlpha: 0, stagger: 0.02, duration: 0.8, ease: "power3.out",
    });
  },
});

// self.lines / self.words / self.chars are arrays of elements
split.revert(); // restore the original text DOM (do this before unmount / when done)
```

Key rules:
- **Load fonts first** or rely on `autoSplit` — splitting before the web font loads produces wrong line breaks.
- For line animation, set `mask:"lines"` and animate `yPercent` for a classic "lines rise into view" reveal.
- Keep an `aria-label` with the full string on the source element (or use `smartWrap`) so screen readers read the sentence, not isolated letters.
- Build the tween **inside `onSplit`** so it survives re-splits; returning it lets GSAP revert the previous one.

---

## 2. ScrollToPlugin

Animate the scroll position of the window or a scrollable element.

```js
gsap.registerPlugin(ScrollToPlugin);
gsap.to(window, { scrollTo: 500, duration: 1 });                 // to y=500px
gsap.to(window, { scrollTo: "#section", duration: 1, ease: "power2.inOut" }); // to an element
gsap.to(window, { scrollTo: { y: "#section", offsetY: 80 } });  // account for fixed header
gsap.to(".scroller", { scrollTo: { x: 300 } });                 // a scrollable div, horizontal
gsap.to(window, { scrollTo: { y: el, autoKill: true } });       // autoKill stops if user scrolls
```

---

## 3. TextPlugin

Replace/type out text content over time.

```js
gsap.registerPlugin(TextPlugin);
gsap.to("#out", { text: "Hello, world!", duration: 2, ease: "none" }); // types it in
gsap.to("#out", { text: { value: "New text", delimiter: "" }, duration: 1 });
// delimiter:" " reveals word-by-word; newClass/oldClass style incoming/outgoing chars
gsap.to("#out", { text: { value: "Done", newClass: "fresh" }, duration: 1 });
```
For a blinking caret, animate a pseudo-element or a span with `repeat:-1, yoyo:true` on opacity.

---

## 4. DrawSVG

Animates the visible portion of an SVG stroke (dasharray trick, handled for you).

```js
gsap.registerPlugin(DrawSVG);
gsap.from("#logo path", { drawSVG: 0, duration: 2, ease: "power1.inOut", stagger: 0.15 });
gsap.fromTo("#line", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1 });
gsap.to("#seg", { drawSVG: "20% 80%" });  // show only the 20%–80% segment
```
Targets need a visible `stroke` and work on `path, line, polyline, polygon, rect, circle, ellipse`. Common for signatures, maps, icon line-draws, and underlines.

---

## 5. MorphSVG

Tweens one SVG shape into another even with mismatched point counts.

```js
gsap.registerPlugin(MorphSVG);
gsap.to("#start", { morphSVG: "#end", duration: 1, ease: "power2.inOut" });

// Convert primitives to <path> before morphing:
MorphSVG.convertToPath("circle, rect, ellipse, line, polygon, polyline");

// Fine control when a morph twists:
gsap.to("#start", { morphSVG: { shape: "#end", shapeIndex: "auto", type: "rotational", origin: "50% 50%" } });

// Morph to raw path data instead of an element:
gsap.to("#start", { morphSVG: "M10,10 C..." });
```
If a morph looks tangled, try `shapeIndex:"auto"` (or integer indices) and `type:"rotational"`. `MorphSVG.pathDataToBezier()` and `rawPathToString()` help advanced cases.

---

## 6. MotionPathPlugin

Animate an element along an SVG path or a set of points.

```js
gsap.registerPlugin(MotionPathPlugin);
gsap.to(".rocket", {
  duration: 5, ease: "none",
  motionPath: {
    path: "#track",            // selector to <path>, raw path string, or [{x,y},...] points
    align: "#track",           // align coordinate spaces (usually same as path)
    alignOrigin: [0.5, 0.5],   // which point of the element rides the path (center)
    autoRotate: true,          // face the direction of travel; or a number for fixed offset deg
    start: 0, end: 1,          // portion of the path to traverse
    curviness: 1.5,            // when using points, how curvy the auto-generated path is
  },
});

// Convert between coordinate spaces:
const local = MotionPathPlugin.convertCoordinates(fromEl, toEl, { x: 10, y: 20 });
const point = MotionPathPlugin.getRelativePosition(fromEl, toEl, [0.5,0.5], [0.5,0.5]);
```

---

## 7. MotionPathHelper

Dev-time on-canvas editor to draw/adjust a motion path visually.

```js
gsap.registerPlugin(MotionPathPlugin, MotionPathHelper);
const tween = gsap.to(".rocket", { duration: 5, motionPath: { path: "#track" } });
MotionPathHelper.create(tween); // drag handles in the browser, then copy the path out
```
Use only during development; remove from production builds.

---

## 8. Flip — layout/FLIP transitions

The correct tool whenever an element's **position or size changes due to a layout change** (reordering, expanding, moving in the DOM, grid↔list, route/shared-element transitions). You never compute from/to coordinates yourself.

```js
gsap.registerPlugin(Flip);

const state = Flip.getState(".item, .item img"); // 1) snapshot current geometry (+ any props you list)
container.classList.toggle("expanded");          // 2) make ANY layout change (reorder, resize, reparent)
Flip.from(state, {                               // 3) animate the difference
  duration: 0.6, ease: "power2.inOut",
  absolute: true,        // position items absolutely during the tween to avoid reflow jitter
  scale: true,           // animate via scale instead of width/height (smoother)
  stagger: 0.05,
  onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1 }), // new elements
  onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0 }),                                 // removed elements
});
```

Other Flip APIs:
```js
Flip.getState(targets, { props: "backgroundColor,borderRadius", simple: false });
Flip.fit(elA, elB, { scale: true, duration: 0.5 });   // tween A to match B's size/position
Flip.isFlipping(target);
Flip.batch(id);                                        // coordinate multiple Flip animations
```
`Flip.getState` captures geometry (and any extra `props` you name). Between snapshot and `Flip.from`, do whatever you want to the DOM — Flip computes the First-Last-Invert-Play deltas and animates them. `nested:true` handles nested flipping containers.

---

## 9. Draggable

Make elements draggable, spinnable, or sortable.

```js
gsap.registerPlugin(Draggable);
const [d] = Draggable.create(".box", {
  type: "x,y",                 // "x" | "y" | "x,y" | "rotation" | "scrollLeft" | "scrollTop"
  bounds: ".container",        // selector | element | {minX,maxX,minY,maxY} | {top,left,width,height}
  edgeResistance: 0.65,        // 0..1 resistance past bounds
  inertia: true,               // momentum on release (needs InertiaPlugin)
  dragResistance: 0.1,
  lockAxis: true,              // lock to the first axis the user moves
  cursor: "grab", activeCursor: "grabbing",
  snap: {                      // snap during/after drag
    x: (v) => Math.round(v / 50) * 50,
    y: (v) => Math.round(v / 50) * 50,
  },
  liveSnap: true,
  onPress(){}, onDragStart(){}, onDrag(){ /* this.x, this.y, this.rotation, this.deltaX */ },
  onDragEnd(){}, onRelease(){}, onThrowComplete(){}, onClick(){},
});

d.disable(); d.enable(); d.kill();
Draggable.get(".box");        // retrieve instance
d.applyBounds(".newBounds");
```
For sortable lists, combine Draggable with Flip (drag to reorder, Flip to animate the settle). For knobs/dials use `type:"rotation"`.

---

## 10. InertiaPlugin (momentum / throw)

Adds physics-based momentum so flicked/thrown elements glide to a natural stop. Enables `inertia:true` in Draggable, and can be used directly:

```js
gsap.registerPlugin(InertiaPlugin);
gsap.to(".puck", { inertia: { x: { velocity: 800, end: (n) => Math.round(n/100)*100 }, y: { velocity: -400 } } });
// `velocity` in px/sec; `end` snaps the resting position; `min`/`max` clamp.
InertiaPlugin.track(".puck", "x,y"); // track velocity so you can later throw from current motion
```
Direct inertia tweens are how you build flick-to-snap carousels and physics-y drag releases.

---

## 11. Physics2DPlugin & PhysicsPropsPlugin

Velocity/acceleration/gravity-driven motion — confetti, particles, debris.

```js
gsap.registerPlugin(Physics2DPlugin);
gsap.to(".particle", {
  duration: 2,
  physics2D: { velocity: gsap.utils.random(300,600), angle: gsap.utils.random(250,290), gravity: 800, friction: 0.1 },
});
// PhysicsPropsPlugin animates any single property with velocity/acceleration/friction:
gsap.registerPlugin(PhysicsPropsPlugin);
gsap.to(obj, { physicsProps: { rotation: { velocity: 200, acceleration: -50 } }, duration: 3 });
```

---

## 12. PixiPlugin (WebGL via PIXI.js)

Animate PIXI display objects with GSAP syntax (handles Pixi's color formats, anchor, etc.).

```js
import * as PIXI from "pixi.js";
gsap.registerPlugin(PixiPlugin);
PixiPlugin.registerPIXI(PIXI);
gsap.to(sprite, { pixi: { x: 200, rotation: 360, scale: 1.5, tint: 0xff0000, alpha: 0.5 }, duration: 1 });
```

---

## 13. EaselPlugin

Same idea for EaselJS/CreateJS canvas objects: `gsap.to(shape, { easel: { tint: 0x00ff00, scaleX: 2 }, duration: 1 })` (after `gsap.registerPlugin(EaselPlugin)`).

---

## 14. CSSRulePlugin (legacy)

Animate properties of a CSS rule / pseudo-element (`::before`, `::after`) when you can't target the element directly. Modern alternative: animate a CSS custom property (`"--x": 1`) and reference it in the pseudo-element's CSS — usually simpler and more performant.
```js
gsap.registerPlugin(CSSRulePlugin);
const rule = CSSRulePlugin.getRule(".box::before");
gsap.to(rule, { cssRule: { color: "red" }, duration: 1 });
```
