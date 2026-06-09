# GSAP Migration, FAQ & Decision Guides

## Table of contents
1. Licensing & versions (the 2025 free era)
2. v2 → v3 migration
3. "Which tool?" decision guides
4. FAQ
5. Anti-patterns to avoid

---

## 1. Licensing & versions (the 2025 free era)

- GSAP became **100% free for everyone, including all formerly paid "Club" plugins, with v3.13 (April 2025)**, after Webflow acquired GreenSock (Oct 2024). The standard license now covers commercial use at no cost.
- Free now includes: **SplitText, MorphSVG, DrawSVG, MotionPathHelper, ScrollSmoother, InertiaPlugin, Physics2D/PhysicsProps, CustomBounce, CustomWiggle, GSDevTools** and the rest.
- There is no more login-gated "Club" CDN. Load everything from the public CDN (cdnjs/jsDelivr) or npm (`npm install gsap`).
- Latest line is **3.15.x**; pin to **3.13.0 or newer** so all plugins are available freely.
- Webflow also ships visual "Interactions with GSAP" inside its canvas, but for code projects use the library directly.

Always pin a concrete version in production (`.../gsap/3.13.0/...`) rather than a floating "latest" to avoid surprise breakage.

---

## 2. v2 → v3 migration

GSAP 3 unified the API. If you encounter old (v2/TweenMax) code, modernize it:

| v2 (old) | v3 (current) |
|----------|--------------|
| `TweenMax.to(el, 1, {x:100})` | `gsap.to(el, {x:100, duration:1})` |
| `TweenLite.to(...)` | `gsap.to(...)` |
| `new TimelineMax()` / `TimelineLite` | `gsap.timeline()` |
| duration as 2nd positional arg | `duration` inside the vars object |
| `Power2.easeOut` | `"power2.out"` (string) |
| `Elastic.easeOut.config(1,0.3)` | `"elastic.out(1,0.3)"` |
| `Linear.easeNone` | `"none"` |
| `tl.add(TweenMax.to(...))` | just `tl.to(...)` |
| `repeat:-1, yoyo:true` | same (unchanged) |
| `onCompleteParams:["{self}"]` | pass the tween via closure or `callbackScope` |
| `CSSPlugin` autoload | automatic in v3 core |
| `Draggable.create` | same, but register plugin first |
| `ScrollMagic` | replace entirely with ScrollTrigger |

Key behavioral notes:
- **Duration moved into vars** — the most common migration edit.
- **Eases are strings** now (`"power2.inOut"`), though capitalized objects still work if imported.
- Plugins must be **registered** with `gsap.registerPlugin(...)` (in v2 many autoloaded).
- v3 added `gsap.context()`, `useGSAP`, `matchMedia`, `quickTo`, `effects`, `keyframes`, function-based values — prefer these over old patterns.

---

## 3. "Which tool?" decision guides

**Animate to new values vs. entrance vs. both ends**
- Element should move from where it is now → `gsap.to`.
- Element should appear from a hidden state → `gsap.from` (handles entrance, sets start immediately).
- Re-runs, shared elements, unreliable current state → `gsap.fromTo`.

**Scrub vs toggleActions (ScrollTrigger)**
- Animation should follow the scrollbar (progress tied to scroll) → `scrub`.
- Animation should play once at normal speed when it enters → `toggleActions`.

**Sequencing**
- 2+ things in a defined order/overlap → `gsap.timeline()`.
- Independent one-offs → standalone tweens.

**Many similar elements**
- Same tween, offset timing → one tween + `stagger`.
- Reveal as they scroll in → `ScrollTrigger.batch`.

**Layout/position change**
- Reorder/expand/move/resize due to DOM or class change → **Flip** (never hand-compute from/to).

**Text**
- Per-char/word/line → **SplitText**. Typewriter/replace → **TextPlugin**.

**SVG**
- Draw strokes → **DrawSVG**. Shape→shape → **MorphSVG**. Travel a path → **MotionPath**.

**High-frequency input (mousemove/scroll)**
- → `gsap.quickTo` (eased) or `gsap.quickSetter` (instant), not a new tween per event.

**Smooth scrolling / markup parallax**
- → **ScrollSmoother** (`data-speed`/`data-lag`).

**Custom swipe/wheel navigation**
- → **Observer**.

**Infinite seamless loop**
- → `repeat:-1` + `modifiers: { x: gsap.utils.wrap(...) }`.

---

## 4. FAQ

**Do I need to pay or sign up?** No — free for everyone, including commercial use, since v3.13 (2025).

**Which CDN?** Public cdnjs/jsDelivr. There is no login CDN anymore. Example: `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js`.

**Why is my plugin doing nothing?** You didn't `gsap.registerPlugin(...)`, or the plugin file loaded after you tried to use it.

**Why does my `.from()` flash the final state first?** Multiple `from`/`fromTo` on the same element; set `immediateRender:false` on later ones, or use `fromTo`.

**GSAP vs CSS animations/transitions?** Use CSS for simple, declarative, one-shot states (hovers, simple fades). Use GSAP when you need sequencing/timelines, scroll control, physics, morphing, precise control (pause/reverse/seek/timeScale), staggering, or cross-browser transform consistency.

**GSAP vs Framer Motion (React)?** Framer Motion is React-declarative and great for component-state-driven motion. GSAP is imperative, framework-agnostic, and stronger for complex timelines, scroll choreography (ScrollTrigger), SVG morph/draw, and fine playback control. They can coexist.

**Does GSAP work with React/Vue/Svelte/Angular/Astro?** Yes — see frameworks.md. Always scope + clean up (`useGSAP` / `gsap.context`).

**How do I make it responsive?** `gsap.matchMedia()` with per-breakpoint branches; it auto-cleans when queries stop matching.

**How do I respect reduced motion?** Add a `(prefers-reduced-motion: reduce)` branch in `matchMedia` that sets content to its visible resting state without motion.

**Will animating `width`/`top` be slow?** Often yes (layout reflow). Prefer transforms (`x/y/scale`); use Flip for layout transitions.

**How do I debug timing?** `gsap.globalTimeline.timeScale(0.2)` to slow everything; ScrollTrigger `markers:true` with `id`.

**Bundle size / tree-shaking?** Import only the plugins you use (`import { ScrollTrigger } from "gsap/ScrollTrigger"`). Core is small; plugins add only when imported.

**Can it animate canvas/WebGL/Three.js?** Yes — animate plain JS objects (or use PixiPlugin) and apply values in an `onUpdate` or via `gsap.ticker`. GSAP doesn't render pixels; it interpolates values.

---

## 5. Anti-patterns to avoid

- Writing raw CSS `transform` strings instead of `x/y/scale/rotation` shortcuts.
- Creating a new tween inside a `mousemove`/`scroll` handler instead of `quickTo`/`quickSetter`.
- Forgetting `registerPlugin`.
- Bare tweens in component effects with no cleanup (memory leaks across routes).
- Unscoped selectors in reusable components (collisions across instances).
- Animating layout properties in hot paths instead of transforms / Flip.
- Leaving `markers:true` in production.
- Skipping the reduced-motion branch (content stuck invisible for opt-out users).
- Hand-computing from/to coordinates for layout moves instead of using Flip.
- Splitting text before fonts load (broken line breaks) — await `document.fonts.ready` or use `autoSplit`.
- Pinning a flexible-height child instead of a stable wrapper.
- Pinning to floating "latest" in production instead of a concrete version.
