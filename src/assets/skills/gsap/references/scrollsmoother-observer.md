# ScrollSmoother & Observer Reference

Both are free (3.13+). ScrollSmoother adds inertial smooth scrolling and markup-driven parallax on top of ScrollTrigger. Observer normalizes wheel/touch/pointer input for custom navigation.

## ScrollSmoother

### Setup (requires a specific wrapper structure)
```html
<body>
  <div id="smooth-wrapper">
    <div id="smooth-content">
      <!-- ALL scrolling page content goes here -->
    </div>
  </div>
  <!-- fixed/overlay elements (nav, cursor) live OUTSIDE the wrapper -->
</body>
```
```js
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
const smoother = ScrollSmoother.create({
  wrapper: "#smooth-wrapper",
  content: "#smooth-content",
  smooth: 1.2,            // seconds to "catch up" to native scroll position
  smoothTouch: 0.1,       // smoothing on touch devices (default false/0; keep small)
  effects: true,          // enable data-speed / data-lag attributes
  normalizeScroll: true,  // unify scroll + reduce mobile address-bar jump
  ignoreMobileResize: true,
  effectsPrefix: "data-", // attribute prefix for effects
  onUpdate: (self) => {},
  onStop: (self) => {},
});
```

### Markup-driven effects (no per-element JS)
```html
<img data-speed="0.8">      <!-- moves SLOWER than scroll (recedes) -->
<img data-speed="1.2">      <!-- moves FASTER than scroll (approaches) -->
<div data-speed="auto">     <!-- auto parallax based on element size -->
<div data-lag="0.5">        <!-- trails the scroll by 0.5s (rubber-band) -->
<h2 data-speed="clamp(0.5)"><!-- clamp() keeps the effect within the element's natural range -->
```

### API
```js
smoother.scrollTo(target, smooth?, position?); // e.g. smoother.scrollTo("#section", true, "top top")
smoother.scrollTop();          // get/set scroll position
smoother.paused(true);         // pause/resume smoothing
smoother.offset(target, position);
smoother.effects(".parallax", { speed: 0.8, lag: 0.2 }); // add effects via JS instead of attributes
smoother.progress;             // 0..1 overall scroll progress
smoother.kill();
ScrollSmoother.get();          // retrieve the existing instance
```

### Rules & gotchas
- Don't also set CSS `scroll-behavior: smooth` or use another smooth-scroll library — they fight.
- Position `fixed`/sticky elements **outside** `#smooth-wrapper` (the wrapper uses transforms, which break `position:fixed` inside it).
- ScrollSmoother requires ScrollTrigger; register both.
- Anchor links: use `smoother.scrollTo()` instead of native hash jumps for smooth navigation.
- Respect reduced motion: `if (matchMedia("(prefers-reduced-motion: reduce)").matches) smoother.paused(true)` or skip creation.

---

## Observer

A normalized, cross-device event system for wheel, touch, and pointer — the foundation for swipe decks, wheel-driven section snapping, and drag-to-advance without writing per-device event code.

```js
gsap.registerPlugin(Observer);

const obs = Observer.create({
  target: window,                 // element or window
  type: "wheel,touch,pointer",    // any combo of wheel|touch|pointer|scroll|key
  wheelSpeed: 1,
  tolerance: 10,                  // min movement before a callback fires (debounces tiny input)
  preventDefault: true,           // stop native scroll while handling
  lockAxis: true,                 // commit to first detected axis
  dragMinimum: 3,
  onUp:    (self) => goTo(i - 1), // moved up / swiped up
  onDown:  (self) => goTo(i + 1),
  onLeft:  (self) => {},
  onRight: (self) => {},
  onChange:(self) => {},          // any movement; read self.deltaX/deltaY/velocityX...
  onChangeX:(self) => {},
  onChangeY:(self) => {},
  onPress:  (self) => {},
  onRelease:(self) => {},
  onClick:  (self) => {},
  onWheel:  (self) => {},
  onStop:   (self) => {},         // input settled
  onStopDelay: 0.2,
});

obs.disable(); obs.enable(); obs.kill();
```

### The self object
`self.deltaX/deltaY`, `self.velocityX/velocityY`, `self.x/y` (pointer), `self.startX/startY`, `self.isDragging`, `self.event`, `self.target`.

### Typical use: snap between full-screen sections on wheel/swipe
```js
let i = 0, animating = false;
const sections = gsap.utils.toArray(".panel");
function goTo(next) {
  if (animating || next < 0 || next >= sections.length) return;
  animating = true; i = next;
  gsap.to(window, {
    scrollTo: { y: sections[i], autoKill: false }, duration: 0.8, ease: "power2.inOut",
    onComplete: () => { animating = false; },
  });
}
Observer.create({ type: "wheel,touch", wheelSpeed: -1, tolerance: 10, preventDefault: true,
  onUp: () => goTo(i - 1), onDown: () => goTo(i + 1) });
```
(`scrollTo` here needs the ScrollToPlugin: `gsap.registerPlugin(ScrollToPlugin)`.)

Observer is preferable to hand-rolled wheel/touch listeners because it normalizes inertial trackpad deltas, touch velocity, and pointer drags into one consistent, debounced API.
