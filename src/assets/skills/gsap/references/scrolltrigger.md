# ScrollTrigger Reference

ScrollTrigger connects any animation (or just callbacks) to scroll position. It is the most-used GSAP plugin. Register it: `gsap.registerPlugin(ScrollTrigger)`.

## Table of contents
1. Two mental models: scrub vs toggleActions
2. Attaching to a tween vs standalone
3. Every config property
4. start / end syntax in full
5. Pinning (and its gotchas)
6. Snap
7. containerAnimation (horizontal/nested scrollers)
8. The self object & callbacks
9. ScrollTrigger.batch
10. matchMedia & responsive triggers
11. refresh, refreshPriority, and layout shifts
12. Custom scrollers, ScrollProxy, smooth-scroll libs
13. ScrollTrigger static methods & utilities
14. Common patterns
15. Debugging

---

## 1. Two mental models: scrub vs toggleActions

You must choose one of two relationships between scroll and the animation:

**Scrubbed (scroll-linked):** the animation's playhead is tied to the scrollbar. Scrolling up/down moves the animation forward/back. Set `scrub: true` (instant) or `scrub: 1` (1s of smoothing/catch-up). Pair with `pin` for "stay and play" sections. Use linear ease (`ease:"none"`) on scrubbed tweens — the scroll provides the pacing.

**Toggled (fire on enter):** the animation plays at its own normal speed when a boundary is crossed; scroll only triggers it. Set `toggleActions` (no `scrub`). Use real eases here.

Mixing them up is the most common ScrollTrigger confusion. Decide first.

---

## 2. Attaching to a tween vs standalone

```js
// A) Attach to a single tween (most common)
gsap.to(".box", { x: 400, ease: "none", scrollTrigger: { trigger: ".box", scrub: true } });

// B) Attach to a timeline (sequence multiple things across one scroll span)
const tl = gsap.timeline({ scrollTrigger: { trigger: ".section", scrub: 1, pin: true, end: "+=2000" } });
tl.to(".a", { xPercent: -100 }).to(".b", { yPercent: -50 }, "<");

// C) Standalone — no animation, just callbacks/class toggling
ScrollTrigger.create({
  trigger: ".section", start: "top center", end: "bottom center",
  toggleClass: "active",
  onEnter: () => {}, onLeave: () => {},
});
```

---

## 3. Every config property

```js
scrollTrigger: {
  trigger: ".box",          // element whose position drives start/end (selector or element)
  scroller: window,         // the scroll container (default window/body)
  start: "top 80%",         // see section 4
  end: "bottom 20%",        // see section 4
  scrub: true,              // true | number(seconds of smoothing)
  pin: true,                // true | selector | element — pin while active
  pinSpacing: true,         // true | false | "margin" — preserve layout space
  pinType: "fixed",         // "fixed" | "transform" (auto-chosen; set for custom scrollers)
  pinReparent: false,       // move pinned el to body during pin (use only if styles break)
  anticipatePin: 1,         // pre-pin slightly to avoid jump at high scroll speed
  snap: 1 / 4,              // see section 6
  toggleActions: "play none none reverse", // onEnter onLeave onEnterBack onLeaveBack
  toggleClass: "is-active", // string (added to trigger) or { targets, className }
  markers: true,            // DEBUG ONLY — visual start/end markers
  id: "hero",               // label shown on markers; for getById
  invalidateOnRefresh: true,// recompute tween start/end values on refresh (responsive)
  fastScrollEnd: true,      // jump to end if user scrolls past very fast
  preventOverlaps: true,    // pause conflicting STs (or a string group id)
  once: true,               // run once then kill itself
  horizontal: false,        // true for horizontal scrollers
  refreshPriority: 0,       // ordering of refresh among triggers (pin-heavy pages)
  containerAnimation: tween,// see section 7
  endTrigger: ".other",     // use a different element for the end position
  // callbacks (section 8):
  onEnter(self){}, onLeave(self){}, onEnterBack(self){}, onLeaveBack(self){},
  onUpdate(self){}, onToggle(self){}, onRefresh(self){}, onScrubComplete(self){},
}
```

---

## 4. start / end syntax in full

Format: `"<triggerPosition> <scrollerPosition>"`.

- **triggerPosition** = a point on the trigger element: `top`, `center`, `bottom`, a percentage `25%`, or pixels `100px`.
- **scrollerPosition** = a point on the viewport/scroller: `top`, `center`, `bottom`, `80%`, `100px`.

```js
start: "top bottom"   // when trigger's top hits viewport bottom (i.e., it just appears)
start: "top center"   // trigger's top reaches vertical center
start: "top 80%"      // trigger's top reaches 80% down the viewport
start: "center center"// centers align
end:   "bottom top"   // when trigger's bottom leaves the top
end:   "+=500"        // 500px of scroll AFTER the start (relative; great with pin)
end:   "+=100%"       // 100% of the viewport height past start
```

Function forms allow dynamic values: `start: () => "top " + headerHeight`, `end: () => "+=" + section.offsetHeight`. Use `invalidateOnRefresh:true` so these recompute on resize.

---

## 5. Pinning (and its gotchas)

`pin: true` fixes the trigger in place while the ScrollTrigger is active; the page keeps scrolling "underneath." Essential for scrubbed storytelling sections.

```js
ScrollTrigger.create({ trigger: ".panel", start: "top top", end: "+=1500", pin: true });
```

Gotchas:
- **Pin a stable-height wrapper**, not a flex/grid child whose size depends on siblings.
- `pinSpacing: true` (default) inserts padding equal to the pin duration so following content doesn't jump up. Set `false` only when you want content to overlap (e.g. layered sections).
- **Multiple pins on one page**: set `refreshPriority` so earlier pins refresh first (higher number = earlier). Pinned sections that resize each other are the usual cause of jumpy layouts.
- **`anticipatePin: 1`** reduces the brief jump when fast-scrolling into a pin.
- **`pinType`**: ScrollTrigger auto-picks `fixed` (window scroller) or `transform` (custom scroller). With smooth-scroll libraries you may need `transform`.
- After images/fonts load or any layout change, call `ScrollTrigger.refresh()`.
- **Don't animate the pinned element's layout (width/height/margins)** during the pin — animate its children or use transforms.

---

## 6. Snap

Snap the scroll position to meaningful points when the user stops scrolling.

```js
snap: 1 / 4,                 // snap progress to nearest quarter
snap: [0, 0.25, 0.5, 1],     // snap to specific progress values
snap: {
  snapTo: "labels",          // snap to a timeline's labels (when attached to a labeled tl)
  // snapTo: 1/10, or an array, or a function (value)=>nearest
  duration: { min: 0.2, max: 0.6 },
  delay: 0.1,
  ease: "power1.inOut",
  directional: true,         // only snap in the scroll direction
  inertia: true,
  onComplete: () => {},
}
```

`snapTo: "labelsDirectional"` is handy for slide decks built as labeled timelines.

---

## 7. containerAnimation (animation-driven / horizontal scrollers)

When elements move because of *another* tween (e.g. a horizontal section that translates via scrub) rather than native scroll, normal triggers can't detect them. Pass the driving tween as `containerAnimation`:

```js
const horizontal = gsap.to(".panels", {
  xPercent: -100 * (panels.length - 1), ease: "none",
  scrollTrigger: { trigger: ".wrap", pin: true, scrub: 1, end: "+=3000" },
});

// Now trigger things relative to that horizontal motion:
gsap.from(".panel-2 .title", {
  autoAlpha: 0, y: 40,
  scrollTrigger: { trigger: ".panel-2 .title", containerAnimation: horizontal, start: "left center" },
});
```

With `containerAnimation`, use horizontal position keywords (`left`/`center`/`right`) in start/end.

---

## 8. The self object & callbacks

Every callback receives the ScrollTrigger instance (`self`):

```js
onUpdate: (self) => {
  self.progress;     // 0..1 across start→end
  self.direction;    // 1 (down/forward) or -1 (up/back)
  self.velocity;     // px/sec scroll velocity
  self.isActive;     // between start and end?
  self.getVelocity();
}
```

Callbacks: `onEnter`, `onLeave`, `onEnterBack`, `onLeaveBack`, `onToggle` (any active-state change), `onUpdate` (every tick while active), `onRefresh` (on (re)calculation), `onScrubComplete` (scrub settled). Use `onToggle: self => el.classList.toggle("active", self.isActive)` for class syncing.

---

## 9. ScrollTrigger.batch

Efficiently animate many similar elements as groups enter, instead of one trigger each (much better for long lists/grids).

```js
ScrollTrigger.batch(".card", {
  start: "top 85%",
  onEnter:     (els) => gsap.from(els, { y: 50, autoAlpha: 0, stagger: 0.12, overwrite: true }),
  onEnterBack: (els) => gsap.to(els,   { y: 0,  autoAlpha: 1, stagger: 0.12, overwrite: true }),
  onLeave:     (els) => gsap.set(els,  { autoAlpha: 0 }),  // optional reset
  // batchMax: 3, interval: 0.1,  // tune grouping
});
```

---

## 10. matchMedia & responsive triggers

Build different triggers per breakpoint and let GSAP tear them down when the query stops matching:

```js
const mm = gsap.matchMedia();

mm.add("(min-width: 800px)", () => {
  const tl = gsap.timeline({ scrollTrigger: { trigger: ".sec", scrub: 1, pin: true, end: "+=1500" } });
  tl.to(".a", { xPercent: -100 });
  // anything returned/created here is reverted automatically on exit
});

mm.add("(max-width: 799px)", () => {
  gsap.from(".card", { autoAlpha: 0, y: 30, stagger: 0.1,
    scrollTrigger: { trigger: ".cards", start: "top 80%" } });
});

// Pass a context object to read conditions:
mm.add({ isDesktop: "(min-width:800px)", isReduced: "(prefers-reduced-motion: reduce)" }, (ctx) => {
  const { isDesktop, isReduced } = ctx.conditions;
  if (isReduced) { gsap.set(".card", { autoAlpha: 1 }); return; }
  gsap.from(".card", { autoAlpha: 0, y: isDesktop ? 60 : 20, stagger: 0.1,
    scrollTrigger: { trigger: ".cards", start: "top 80%" } });
});
```

`matchMedia` is the correct way to do responsive ScrollTrigger — it rebuilds triggers per breakpoint and cleans up the previous set automatically.

---

## 11. refresh, refreshPriority, and layout shifts

ScrollTrigger caches start/end pixel positions for performance. When layout changes (images load, fonts swap, content expands, tabs open), those caches go stale.

```js
ScrollTrigger.refresh();          // recompute all positions
ScrollTrigger.refresh(true);      // safe/deep refresh
ScrollTrigger.addEventListener("refreshInit", () => {/* reset transforms before measuring */});
```

- Set `invalidateOnRefresh: true` on triggers whose tween values are size-dependent so the tween re-reads them.
- `refreshPriority` orders refreshes when multiple pins interact (higher refreshes earlier).
- ScrollTrigger auto-refreshes on resize and load; you mainly call it manually after JS-driven layout changes (accordion open, route content swap, late data).

---

## 12. Custom scrollers & smooth-scroll libraries

If your scroll happens inside a div, set `scroller: ".container"`. For inertia/smooth-scroll libraries (ScrollSmoother — see scrollsmoother-observer.md — or Lenis), follow the library's ScrollTrigger integration; usually you call `ScrollTrigger.update` on its scroll callback and use `ScrollTrigger.scrollerProxy` for non-native scrollers. Prefer GSAP's own ScrollSmoother for the smoothest integration.

---

## 13. ScrollTrigger static methods & utilities

```js
ScrollTrigger.create({...});            // make a standalone trigger
ScrollTrigger.getAll();                 // array of all triggers
ScrollTrigger.getById("hero");
ScrollTrigger.refresh();
ScrollTrigger.update();                 // force an update tick
ScrollTrigger.clearScrollMemory();      // forget restored scroll positions
ScrollTrigger.config({ ignoreMobileResize: true, autoRefreshEvents: "visibilitychange,DOMContentLoaded,load" });
ScrollTrigger.normalizeScroll(true);    // unify mobile/desktop scrolling (helps address-bar jump)
ScrollTrigger.saveStyles(".animated");  // remember inline styles for clean matchMedia reverts
ScrollTrigger.matchMedia({...});        // (legacy) prefer gsap.matchMedia()
ScrollTrigger.isInViewport(el);
ScrollTrigger.positionInViewport(el, "center");
ScrollTrigger.maxScroll(window);
// Kill all (SPA route change):
ScrollTrigger.getAll().forEach(t => t.kill());
```

`ScrollTrigger.saveStyles()` + `gsap.matchMedia()` together give clean breakpoint switching without leftover inline styles.

---

## 14. Common patterns

**Reveal on enter, reverse on leave:**
```js
gsap.from(".reveal", { autoAlpha: 0, y: 40, duration: 0.8,
  scrollTrigger: { trigger: ".reveal", start: "top 80%", toggleActions: "play none none reverse" } });
```

**Pinned scrubbed section:**
```js
const tl = gsap.timeline({ scrollTrigger: { trigger: ".story", pin: true, scrub: 1, start: "top top", end: "+=2000" } });
tl.from(".story h2", { autoAlpha: 0, y: 50 })
  .to(".story img", { scale: 1.2 }, "<")
  .from(".story p", { autoAlpha: 0 });
```

**Progress bar:** see recipes.md.

**Parallax layers (scrub):**
```js
gsap.utils.toArray("[data-depth]").forEach(el => {
  gsap.to(el, { yPercent: -50 * el.dataset.depth, ease: "none",
    scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
});
```

**Sticky nav state change:**
```js
ScrollTrigger.create({ start: "top -80", end: 99999, toggleClass: { targets: "nav", className: "scrolled" } });
```

---

## 15. Debugging

- Turn on `markers: true` to see exactly where start/end resolve. Give each trigger an `id` so markers are labeled.
- If a trigger fires at the wrong place, it's almost always a **layout-shift / refresh** issue — add `ScrollTrigger.refresh()` after the content settles, or `invalidateOnRefresh:true`.
- If a scrubbed animation "jumps," check you used `ease:"none"` and that nothing else animates the same property.
- If a pin causes content to jump, inspect `pinSpacing` and `refreshPriority`, and confirm the pinned element has a fixed height.
- On mobile, address-bar resize can re-trigger refreshes; `ScrollTrigger.config({ ignoreMobileResize: true })` or `normalizeScroll(true)` helps.
- Remove all `markers` before shipping.
