# Smooth Scroll Engines + ScrollTrigger Integration

Smooth/inertia scrolling is the foundation of the "cinematic" feel. Pick **one** engine. The hard part
is wiring it to ScrollTrigger so pins, scrubs, and reveals stay perfectly in sync. Get this right first.

## Table of contents
1. Lenis (default) — setup, options, ScrollTrigger wiring
2. Lenis parallax & lag effects
3. ScrollSmoother (GSAP-native) — setup, `data-speed` / `data-lag`
4. Locomotive Scroll — v5 (Lenis-based) and v4 (scrollerProxy)
5. Anchor links, scroll-to, start/stop
6. Mobile, accessibility, and the reduced-motion branch
7. Debugging the integration

---

## 1. Lenis (default)

CDN exposes a global `Lenis`. The canonical wiring drives Lenis from GSAP's ticker and feeds its scroll
events into ScrollTrigger — this keeps a single RAF loop and a single source of truth for position.

```js
gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
  duration: 1.2,            // higher = slower, dreamier glide (0.8–1.6 typical)
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 1.5,
  // lerp: 0.1,             // alt to duration: linear-interp factor (lower = smoother/slower)
});

// 1) feed Lenis scroll into ScrollTrigger
lenis.on("scroll", ScrollTrigger.update);

// 2) drive Lenis from GSAP's single RAF (don't run your own requestAnimationFrame loop too)
gsap.ticker.add((time) => lenis.raf(time * 1000)); // ticker time is in seconds; Lenis wants ms
gsap.ticker.lagSmoothing(0);
```

That's the whole integration. Now every ScrollTrigger (`scrub`, `pin`, reveals) works against the
smoothed position automatically. Optional CSS (`lenis.css`) sets `html.lenis{height:auto}` and disables
native smooth-scroll; include it or replicate:

```css
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
.lenis.lenis-stopped { overflow: hidden; }
```

**Key options:** `duration` vs `lerp` (use one), `orientation:"vertical"|"horizontal"`,
`gestureOrientation`, `smoothWheel`, `syncTouch` (smooth on touch — use sparingly, can feel laggy),
`wheelMultiplier`, `infinite`.

## 2. Lenis parallax & lag effects

Lenis doesn't ship `data-speed` like ScrollSmoother — do parallax with ScrollTrigger (see
`scroll-effects.md` §parallax) or read `lenis` velocity for skew/lag:

```js
// velocity-based skew ("speed lines" feel) — apply to a wrapper, throttled via quickTo
const setSkew = gsap.quickTo(".skewable", "skewY", { duration: 0.4, ease: "power3" });
lenis.on("scroll", ({ velocity }) => setSkew(gsap.utils.clamp(-8, 8, velocity * 0.4)));
```

For per-element lag (elements gently trailing the scroll), prefer ScrollSmoother's `data-lag` (§3) — if
you need it on Lenis, animate `y` on a scrubbed ScrollTrigger with a higher `scrub` smoothing value.

## 3. ScrollSmoother (GSAP-native alternative)

Free since v3.13. Best when you want attribute-driven parallax/lag with zero glue code. **Requires a
two-element wrapper** and you must NOT also load Lenis.

```html
<div id="smooth-wrapper">
  <div id="smooth-content">
    <!-- ALL page content goes here -->
  </div>
</div>
```
```js
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const smoother = ScrollSmoother.create({
  wrapper: "#smooth-wrapper",
  content: "#smooth-content",
  smooth: 1.2,            // seconds to "catch up" — the smoothness amount
  effects: true,          // enable data-speed / data-lag attributes
  normalizeScroll: true,  // fixes mobile address-bar jump & unifies touch/desktop
  smoothTouch: 0.1,       // small or false on touch (native usually feels better)
});
```

Attribute-driven motion (the big convenience):
```html
<img data-speed="0.8"  src="…">   <!-- slower than scroll → recedes (parallax bg) -->
<img data-speed="1.2"  src="…">   <!-- faster than scroll → comes forward -->
<img data-speed="auto" src="…">   <!-- auto-parallax based on element position -->
<div data-lag="0.4">…</div>        <!-- trails the scroll by 0.4s (the "lag" effect) -->
```
Programmatic control: `smoother.scrollTo(target, smooth, position)`, `smoother.paused(true)`,
`smoother.effects(".parallax", { speed: "auto" })`.

ScrollSmoother uses `transform` on `#smooth-content`, so `position:fixed` children behave oddly — pin
with ScrollTrigger instead, and put truly fixed UI (cursor, nav, preloader) **outside** `#smooth-wrapper`.

## 4. Locomotive Scroll

**v5** is built on Lenis — treat it like Lenis (same ticker/`ScrollTrigger.update` wiring). New builds:
just use Lenis directly.

**v4** uses a custom scroll container, so ScrollTrigger needs a `scrollerProxy`:
```js
const scrollEl = document.querySelector("[data-scroll-container]");
const loco = new LocomotiveScroll({ el: scrollEl, smooth: true });

loco.on("scroll", ScrollTrigger.update);
ScrollTrigger.scrollerProxy(scrollEl, {
  scrollTop(value) {
    return arguments.length ? loco.scrollTo(value, 0, 0) : loco.scroll.instance.scroll.y;
  },
  getBoundingClientRect() {
    return { top: 0, left: 0, width: innerWidth, height: innerHeight };
  },
  pinType: scrollEl.style.transform ? "transform" : "fixed",
});
// every ScrollTrigger on this scroller must set: scroller: scrollEl
ScrollTrigger.addEventListener("refresh", () => loco.update());
ScrollTrigger.refresh();
```

## 5. Anchor links, scroll-to, start/stop

```js
// Lenis
lenis.scrollTo("#section-3", { offset: -80, duration: 1.4 });
lenis.scrollTo(0, { immediate: true });
document.querySelectorAll('a[href^="#"]').forEach(a =>
  a.addEventListener("click", e => { e.preventDefault(); lenis.scrollTo(a.getAttribute("href")); }));
lenis.stop();  lenis.start();   // lock during a modal / page transition / preloader

// ScrollSmoother
smoother.scrollTo("#section-3", true, "top 80px");
smoother.paused(true); // lock
```
Lock scroll during preloaders and page transitions, then `start()`/`paused(false)` when done.

## 6. Mobile, accessibility, and the reduced-motion branch

- **Reduced motion:** disable smooth scroll entirely and skip scrubbed/large motion. Wrap the whole
  setup in `gsap.matchMedia()`:

```js
const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {
  const lenis = new Lenis({ duration: 1.2 });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (t) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  // … build scrubbed timelines / parallax here …
  return () => { gsap.ticker.remove(tick); lenis.destroy(); }; // auto-reverted on query change
});

mm.add("(prefers-reduced-motion: reduce)", () => {
  // native scroll, content visible, only gentle fire-on-enter fades (no scrub, no parallax, no pin-scrub)
  gsap.utils.toArray(".reveal").forEach(el =>
    gsap.from(el, { autoAlpha: 0, duration: 0.4,
      scrollTrigger: { trigger: el, start: "top 85%" } }));
});
```

- **Mobile:** smooth scroll on touch is divisive — many premium sites leave touch native
  (`smoothTouch:false` / Lenis without `syncTouch`). Always set `ScrollTrigger.config({ ignoreMobileResize:true })`
  or `ScrollTrigger.normalizeScroll(true)` to tame address-bar resize re-triggers.
- Keep keyboard scrolling working; never trap focus inside a smooth wrapper.

## 7. Debugging the integration

- **Triggers fire at the wrong scroll position** → smooth-scroll wiring or stale layout. Confirm the
  `ScrollTrigger.update` hookup, then `ScrollTrigger.refresh()` after fonts/images/preloader.
- **Two RAF loops / stutter** → you're running your own `requestAnimationFrame(lenis.raf)` *and* the
  `gsap.ticker` one. Use only the ticker version.
- **Pins jump or content overlaps** → with ScrollSmoother, fixed/pinned interplay; pin via ScrollTrigger
  and keep fixed UI outside the smooth wrapper. With Locomotive v4, check `pinType` and `scroller`.
- **Janky on first load** → call `ScrollTrigger.refresh()` inside `window.addEventListener("load", …)`
  and again after the preloader's exit animation completes.
