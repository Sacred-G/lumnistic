# Performance, Accessibility & Debugging

How to keep GSAP animations at 60fps, usable for everyone, and easy to diagnose.

## Table of contents
1. The performance model (what's cheap vs expensive)
2. Animate transforms & opacity, not layout
3. will-change and GPU layers (force3D)
4. Reducing the number of animations
5. High-frequency updates (quickTo / quickSetter / ticker)
6. Images, fonts, and layout-shift timing
7. Mobile considerations
8. Accessibility: prefers-reduced-motion
9. Accessibility: focus, motion sickness, screen readers
10. Debugging toolkit
11. Common errors and fixes

---

## 1. The performance model

Browsers render in stages: style → layout (reflow) → paint → composite. The cheapest things to animate are **composite-only** properties: `transform` (GSAP's `x/y/scale/rotation`) and `opacity`. Animating layout properties (`width`, `height`, `top`, `left`, `margin`, `padding`) forces reflow every frame and is the #1 cause of janky GSAP animations.

Cheap (composite): `x, y, z, scale, rotation, skew, opacity/autoAlpha`.
Moderate (paint): `backgroundColor, color, boxShadow, borderRadius, filter, clipPath`.
Expensive (layout): `width, height, top, left, margin, padding, fontSize` — avoid animating these in hot paths; use transforms instead.

---

## 2. Animate transforms & opacity, not layout

- Move with `x`/`y`, not `left`/`top`.
- Resize with `scale`, not `width`/`height` (and use Flip's `scale:true` for layout transitions).
- Center with `xPercent:-50, yPercent:-50` instead of negative margins.
- For "grow a card" effects, animate `scale` + compensate child scale, or use Flip.

---

## 3. will-change and GPU layers (force3D)

GSAP sets `force3D:"auto"` by default, which promotes an element to its own GPU compositor layer *during* the tween and removes it after (avoiding permanent memory cost). You usually don't need to touch `will-change`.

- Don't slap `will-change: transform` on hundreds of elements permanently — it can *increase* memory pressure and hurt performance.
- If you see flicker/blur on transforms, try `force3D:true` on that tween, or add `backface-visibility:hidden` in CSS.
- For text sharpness during scale, animate to whole-number scales or end on `scale:1`.

---

## 4. Reducing the number of animations

- Prefer **one tween with multiple targets + stagger** over a loop creating N tweens.
- Prefer **one timeline** over many standalone tweens for sequences.
- Use `ScrollTrigger.batch()` for long lists instead of one trigger per item.
- Kill/`revert()` animations you no longer need (route changes) so the engine isn't ticking dead tweens.
- `gsap.config({ autoSleep: 60 })` lets the engine sleep when idle.

---

## 5. High-frequency updates

For `mousemove`, `pointermove`, scroll, or audio handlers firing many times per second, do NOT create a tween per event.

```js
const xTo = gsap.quickTo(".cursor", "x", { duration: 0.4, ease: "power3" });
const yTo = gsap.quickTo(".cursor", "y", { duration: 0.4, ease: "power3" });
addEventListener("pointermove", (e) => { xTo(e.clientX); yTo(e.clientY); }); // smooth follow

const setX = gsap.quickSetter(".bg", "x", "px"); // no easing, fastest
addEventListener("scroll", () => setX(window.scrollY * -0.2));
```
For custom render loops (canvas/WebGL), hook `gsap.ticker.add(fn)` rather than your own rAF so everything stays synced and benefits from lag smoothing.

---

## 6. Images, fonts, and layout-shift timing

ScrollTrigger caches positions; late layout shifts break them.
- Wait for fonts before SplitText line splits: `document.fonts.ready.then(() => /* split */)` or use SplitText `autoSplit:true`.
- Set explicit width/height (or aspect-ratio) on images so they don't reflow on load.
- After any async content/layout change, call `ScrollTrigger.refresh()`.
- Use `invalidateOnRefresh:true` on triggers with size-dependent tween values.

---

## 7. Mobile considerations

- Mobile address-bar show/hide fires resize and can re-trigger refreshes; mitigate with `ScrollTrigger.config({ ignoreMobileResize: true })` and/or `ScrollTrigger.normalizeScroll(true)`.
- Keep `smoothTouch` small (e.g. `0.1`) or off in ScrollSmoother — heavy smoothing feels laggy on touch.
- Reduce simultaneous animations on low-end devices; consider a `matchMedia` branch that simplifies motion on small screens.
- Test scroll-jacking carefully — it can trap users; always allow normal scrolling to reach all content.

---

## 8. Accessibility: prefers-reduced-motion (required)

Always provide a reduced-motion path. The cleanest approach is `gsap.matchMedia`:

```js
const mm = gsap.matchMedia();
mm.add("(prefers-reduced-motion: no-preference)", () => {
  // full motion
  gsap.from(".card", { autoAlpha: 0, y: 50, stagger: 0.1,
    scrollTrigger: { trigger: ".cards", start: "top 80%" } });
});
mm.add("(prefers-reduced-motion: reduce)", () => {
  // ensure everything is visible at rest, no motion
  gsap.set(".card", { autoAlpha: 1, y: 0 });
});
```
Never leave reduced-motion users with content stuck at `autoAlpha:0` because the entrance animation was skipped — the `reduce` branch must put content in its final visible state.

---

## 9. Accessibility: focus, motion sickness, screen readers

- Avoid large parallax, continuous looping motion, and big scale/zoom for users who opt out of motion — these can trigger vestibular discomfort.
- Don't move focusable elements out from under the keyboard focus mid-interaction.
- SplitText: keep an `aria-label` with the full text on the source element (or use `smartWrap`) so screen readers read the whole string, not separated characters.
- Don't convey essential information *only* through animation; provide a static equivalent.
- Pinned/scroll-jacked sections must still let keyboard and screen-reader users reach all content.

---

## 10. Debugging toolkit

```js
// 1) Slow everything down to inspect timing:
gsap.globalTimeline.timeScale(0.2);

// 2) ScrollTrigger markers + ids:
scrollTrigger: { trigger: ".x", start: "top 80%", markers: true, id: "hero" }

// 3) Inspect a tween/timeline:
console.log(t.progress(), t.duration(), t.isActive(), t.targets());

// 4) See all ScrollTriggers:
ScrollTrigger.getAll().forEach(s => console.log(s.vars.id, s.start, s.end));

// 5) Read a live value:
gsap.getProperty(".box", "x", "px");

// 6) Catch "matched nothing":
gsap.config({ nullTargetWarn: true }); // (default true) warns when a selector is empty
```

The single most useful trick: `gsap.globalTimeline.timeScale(0.2)` to watch a fast sequence in slow motion, then reset to 1.

---

## 11. Common errors and fixes

- **Plugin property ignored / "not defined"** → you forgot `gsap.registerPlugin(Plugin)`, or the plugin script didn't load before registration.
- **Animation flickers to the final state then plays** → multiple `from()`/`fromTo()` on the same element; set `immediateRender:false` on the later ones (or use `fromTo`).
- **`.from()` leaves element invisible after a re-run** → on repeated runs the "current" state already equals the from-state; use `fromTo` with explicit ends.
- **ScrollTrigger fires at the wrong scroll position** → stale cache from layout shift; call `ScrollTrigger.refresh()` after content settles; use `invalidateOnRefresh:true`.
- **Scrubbed animation jumps/stutters** → didn't use `ease:"none"`, or two tweens animate the same property; also add `scrub:1` for smoothing.
- **Pinned section jumps / content overlaps** → check `pinSpacing`, fixed pin height, and `refreshPriority` ordering when multiple pins interact.
- **Hover tween stacking (element drifts)** → add `overwrite:"auto"` to the hover in/out tweens.
- **Position:fixed broken inside ScrollSmoother** → the smooth wrapper uses transforms; move fixed elements outside `#smooth-wrapper`.
- **Animation leaks across SPA routes / memory grows** → not cleaning up; use `useGSAP()` or `gsap.context().revert()` on unmount.
- **Selector hits other components' elements** → not scoped; pass `{scope}` to `useGSAP` / `gsap.context(fn, el)` and use plain selectors inside.
- **SplitText lines break wrong** → split before fonts loaded; await `document.fonts.ready` or set `autoSplit:true`.
- **Transforms look blurry** → end on whole `scale:1`; try `force3D:true` and CSS `backface-visibility:hidden`.
