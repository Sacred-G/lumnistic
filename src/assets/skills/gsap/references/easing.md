# GSAP Easing Reference

Easing is the single biggest lever on how an animation *feels*. GSAP ships a large built-in set plus generators for custom curves. Visualize any ease at https://gsap.com/docs/v3/Eases.

## Table of contents
1. How to specify an ease
2. The in / out / inOut concept
3. Built-in ease families
4. Choosing an ease (practical guide)
5. Configurable eases (back, elastic, steps)
6. CustomEase
7. CustomBounce
8. CustomWiggle
9. RoughEase
10. SlowMo
11. ExpoScaleEase
12. Per-property and per-keyframe eases, yoyoEase

---

## 1. How to specify an ease

```js
gsap.to(".box", { x: 200, ease: "power2.out" });   // string (preferred)
gsap.to(".box", { x: 200, ease: "back.out(1.7)" }); // string with config
import { Power2 } from "gsap";                       // object form also works
```

String form is recommended — it's tree-shake friendly in modern builds and reads clearly. Default ease (if you specify none) is `"power1.out"`.

---

## 2. The in / out / inOut concept

Every standard family has three variants:
- **`.in`** — slow start, fast end. Use for **exits** (element leaving accelerates away).
- **`.out`** — fast start, slow settle. Use for **entrances** (element arrives and eases to rest). This is the most natural-feeling default for UI.
- **`.inOut`** — slow at both ends, fast in the middle. Use for **moves between two on-screen states** (A→B repositioning).

Rule of thumb: things coming *in* use `.out`, things going *out* use `.in`, things *moving* use `.inOut`.

---

## 3. Built-in ease families

Append `.in`, `.out`, or `.inOut` to each (except `none`):

| Family | Character | Typical use |
|--------|-----------|-------------|
| `none` (linear) | constant speed | continuous loops, marquees, scrubbed scroll |
| `power1` | gentle | subtle UI, small moves |
| `power2` | smooth, balanced | default workhorse for most UI |
| `power3` | more pronounced | hero reveals, emphasis |
| `power4` | aggressive | snappy, attention-grabbing |
| `sine` | very soft | breathing/idle loops, gentle parallax |
| `expo` | dramatic accel/decel | long-distance, premium feel |
| `circ` | strong ends | mechanical, weighty |
| `back` | overshoots past target then settles | playful pops, badges, modals |
| `elastic` | springs and oscillates | bouncy, toy-like, attention |
| `bounce` | bounces like a ball | dropping objects, fun |
| `steps(n)` | discrete jumps | sprite sheets, typewriter ticks, retro |

`power0` is an alias of `none`/linear. `quad/cubic/quart/quint` map to `power1..power4` conceptually (GSAP uses the `power` naming).

---

## 4. Choosing an ease (practical guide)

- General UI motion: `power2.out` (in), `power2.in` (out), `power2.inOut` (move).
- Want it to feel more expensive/refined: `power3.out` or `expo.out`.
- Buttons/badges/modals that should feel lively: `back.out(1.7)`.
- Springy emphasis (notification dot, like button): `elastic.out(1, 0.3)`.
- Anything looping forever or tied to scroll position: `none`.
- Idle/breathing loops: `sine.inOut` with `yoyo:true, repeat:-1`.
- Avoid `bounce`/`elastic` for routine UI — they read as gimmicky if overused.

Keep durations honest: 0.2–0.4s for micro-interactions, 0.5–0.9s for entrances, 1s+ only for hero/large-distance motion.

---

## 5. Configurable eases (back, elastic, steps)

```js
"back.out(1.7)"          // arg = overshoot amount; higher = more overshoot
"back.inOut(2)"
"elastic.out(1, 0.3)"    // args = (amplitude, period); smaller period = more oscillations
"elastic.in(1, 0.5)"
"steps(5)"               // 5 discrete steps across the tween
```

`back` overshoot ~1.2–2 feels good; above ~3 looks rubbery. `elastic` amplitude usually 1; period 0.2–0.5 controls springiness (smaller = bouncier).

---

## 6. CustomEase

Draw any curve and use it. Register the plugin first.

```js
gsap.registerPlugin(CustomEase);
CustomEase.create("myEase", "M0,0 C0.126,0.382 0.282,0.674 0.44,1 0.632,1 0.818,1 1,1");
gsap.to(".box", { x: 300, ease: "myEase" });
```

The string is an SVG cubic-bezier path normalized to a 0–1 box. Generate curves visually with the CustomEase tool (https://gsap.com/docs/v3/Eases/CustomEase) or paste a path exported from design tools. You can also pass a simple cubic-bezier: `CustomEase.create("e", "0.25,0.1,0.25,1")`.

---

## 7. CustomBounce

Generates matched bounce + optional squash/stretch eases.

```js
gsap.registerPlugin(CustomEase, CustomBounce); // CustomBounce depends on CustomEase
CustomBounce.create("myBounce", { strength: 0.6, squash: 3, squashID: "myBounce-squash" });
gsap.from(".ball", { y: -200, duration: 2, ease: "myBounce" });
gsap.to(".ball", { scaleX: 1.2, scaleY: 0.8, duration: 2, ease: "myBounce-squash" }); // squash on impact
```

`strength` 0–1 (bounciness), `squash` controls deformation length, `squashID` names the companion ease for scale.

---

## 8. CustomWiggle

Generates wiggle/vibration eases — great for shakes, jitters, attention wiggles.

```js
gsap.registerPlugin(CustomEase, CustomWiggle);
CustomWiggle.create("myWiggle", { wiggles: 6, type: "easeOut" }); // types: easeOut|easeInOut|anticipate|uniform|random
gsap.to(".icon", { rotation: 15, duration: 1, ease: "myWiggle" });
```

`wiggles` = number of back-and-forth oscillations; `type` shapes the amplitude envelope.

---

## 9. RoughEase

Adds controlled randomness/grit to motion (glitchy, hand-drawn, mechanical).

```js
gsap.registerPlugin(EasePack); // RoughEase, SlowMo, ExpoScaleEase live in EasePack
gsap.to(".box", {
  y: 200, duration: 2,
  ease: "rough({ template: none.out, strength: 1, points: 20, taper: none, randomize: true, clamp: false })",
});
```

`points` = how many random points (more = finer jitter); `strength` = deviation; `taper` = "in"|"out"|"both" to ease the roughness; `clamp:true` keeps values within range.

---

## 10. SlowMo

A special ease that lingers in the middle — useful for "hold then continue" effects and readable scrubbing.

```js
gsap.to(".box", { x: 600, duration: 4, ease: "slow(0.5, 0.8, false)" });
// args: (linearRatio, power, yoyoMode)
```

`linearRatio` = portion of the tween that plays at near-constant slow speed in the middle; `power` = how sharply it eases in/out around that.

---

## 11. ExpoScaleEase

Corrects the *perceived* speed when animating `scale` across large ranges (e.g. zoom from 0.1 to 10), which otherwise looks like it accelerates oddly.

```js
gsap.registerPlugin(EasePack);
gsap.fromTo(".map", { scale: 1 }, { scale: 8, duration: 2, ease: "expoScale(1, 8, power2.inOut)" });
// args: (startScale, endScale, baseEase)
```

Use whenever you animate scale over an order of magnitude or more.

---

## 12. Per-property & per-keyframe eases, yoyoEase

```js
// Different ease on the yoyo (return) leg:
gsap.to(".box", { x: 200, duration: 1, repeat: -1, yoyo: true, ease: "power2.in", yoyoEase: "power2.out" });
gsap.to(".box", { x: 200, repeat: -1, yoyo: true, yoyoEase: true }); // true = mirror the main ease

// Per-keyframe eases (object keyframes):
gsap.to(".box", {
  keyframes: { "0%": { x:0 }, "50%": { x:100, ease:"sine.out" }, "100%": { x:0, ease:"sine.in" } },
  duration: 2,
});

// Ease applied to the stagger distribution (not the tween):
gsap.from(".item", { autoAlpha: 0, stagger: { each: 0.1, ease: "power2.in" } });
```
