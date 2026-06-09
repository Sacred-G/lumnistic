# Scroll Effects — ScrollTrigger Patterns

ScrollTrigger ties any animation (or just callbacks) to scroll position. This file is the pattern
library for the scroll-driven effects in a cinematic site. Register it: `gsap.registerPlugin(ScrollTrigger)`.

## Table of contents
1. Scrub vs toggle — decide first
2. Pinning
3. Scroll reveals (fire-on-enter) + batching lists
4. Parallax (the slower-than-scroll layer)
5. Phased / sequenced animations across one scroll span
6. Horizontal scroll sections (+ nested triggers via containerAnimation)
7. Scrollytelling (pinned graphic, stepped narrative)
8. Stacked / sticky cards
9. Scroll progress indicators & snap
10. Responsive triggers (matchMedia)

---

## 1. Scrub vs toggle — decide first

- **Scrub (scroll-linked):** the animation playhead is tied to the scrollbar. `scrub:true` (instant) or
  `scrub:1` (1s smoothing/catch-up). Pair with `pin` for "stay and play." Use `ease:"none"` — scroll
  provides pacing.
- **Toggle (fire-on-enter):** plays at its own speed when a boundary is crossed. Use `toggleActions`
  (`"play none none reverse"`) and real eases. No `scrub`.

Mixing these up is the #1 ScrollTrigger confusion. Reveals = toggle. Cinematic pinned moments = scrub.

```js
// start/end syntax: "<triggerPoint> <viewportPoint>"
start: "top 80%"   // trigger's top hits 80% down the viewport
end:   "+=1500"    // 1500px of scroll after start (relative — pairs with pin)
end:   "bottom top" // trigger's bottom leaves the top
```

## 2. Pinning

`pin:true` fixes the trigger while active; the page scrolls "underneath." The backbone of cinematic
sections.

```js
const tl = gsap.timeline({
  scrollTrigger: { trigger: ".scene", start: "top top", end: "+=2000",
                   pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true }
});
tl.from(".scene h2", { autoAlpha: 0, y: 60 })
  .to(".scene .bg", { scale: 1.2 }, "<")
  .from(".scene p", { autoAlpha: 0 });
```
Gotchas: pin a **fixed-height** wrapper, not a flex child; `pinSpacing:false` only when layering; set
`refreshPriority` (higher = earlier) when multiple pins interact; don't animate the pinned element's
own width/height/margins during the pin — animate its children.

## 3. Scroll reveals + batching

```js
// single reveal, reverses when scrolled back up
gsap.from(".reveal", { autoAlpha: 0, y: 40, duration: 0.8,
  scrollTrigger: { trigger: ".reveal", start: "top 80%", toggleActions: "play none none reverse" } });

// many items (grids/lists) — batch instead of one trigger each
ScrollTrigger.batch(".card", {
  start: "top 85%",
  onEnter:     els => gsap.from(els, { y: 50, autoAlpha: 0, stagger: 0.12, overwrite: true }),
  onEnterBack: els => gsap.to(els,   { y: 0,  autoAlpha: 1, stagger: 0.12, overwrite: true }),
});
```

## 4. Parallax (slower-than-scroll background)

```js
// generic: any element with data-depth moves at a fraction of scroll
gsap.utils.toArray("[data-depth]").forEach(el => {
  gsap.to(el, { yPercent: -100 * parseFloat(el.dataset.depth), ease: "none",
    scrollTrigger: { trigger: el.closest("section") || el, start: "top bottom",
                     end: "bottom top", scrub: true } });
});
```
```html
<div class="bg"  data-depth="0.3"></div>  <!-- moves slow → feels far -->
<div class="mid" data-depth="0.6"></div>
<div class="fg"  data-depth="1.0"></div>  <!-- moves with scroll → near -->
```
(If using ScrollSmoother, prefer `data-speed` — no JS needed. See `smooth-scroll.md`.)

## 5. Phased / sequenced animations

Attach a **timeline** to one ScrollTrigger so several beats play across a single scroll span, each at a
different scroll point. Use the position parameter to place beats:

```js
const tl = gsap.timeline({ scrollTrigger: { trigger: ".act", scrub: 1, pin: true, end: "+=3000" } });
tl.to(".layer-a", { xPercent: -40 })            // phase 1
  .to(".title",  { autoAlpha: 1 }, 0.3)         // overlaps, starts at 30% of the span
  .to(".layer-b", { yPercent: -60 }, "<")        // with previous
  .to(".cta",     { scale: 1 }, ">-0.2");        // near the end
```
Each tween's relative position becomes a scroll phase. This is how you choreograph a complex pinned scene.

## 6. Horizontal scroll sections

Translate a row of panels on the X axis while pinned. Vertical scroll drives horizontal motion.

```js
const panels = gsap.utils.toArray(".panel");
const sweep = gsap.to(panels, {
  xPercent: -100 * (panels.length - 1), ease: "none",
  scrollTrigger: {
    trigger: ".h-wrap", pin: true, scrub: 1,
    snap: 1 / (panels.length - 1),
    end: () => "+=" + (document.querySelector(".h-wrap").offsetWidth),
    invalidateOnRefresh: true,
  },
});
// trigger things relative to horizontal motion via containerAnimation:
gsap.from(".panel-2 .title", { autoAlpha: 0, y: 40,
  scrollTrigger: { trigger: ".panel-2 .title", containerAnimation: sweep, start: "left center" } });
```
```css
.h-wrap { overflow: hidden; }
.h-track { display: flex; width: max-content; }
.panel { width: 100vw; height: 100vh; flex: 0 0 100vw; }
```
With `containerAnimation`, use horizontal keywords (`left`/`center`/`right`) in start/end.

## 7. Scrollytelling

A pinned visual on one side, narrative steps on the other; each step swaps/advances the visual. The
canonical data-journalism pattern.

```js
const steps = gsap.utils.toArray(".step");
steps.forEach((step, i) => {
  ScrollTrigger.create({
    trigger: step, start: "top center", end: "bottom center",
    onEnter:     () => showState(i),
    onEnterBack: () => showState(i),
    // toggleClass on the step for active styling:
    onToggle: self => step.classList.toggle("is-active", self.isActive),
  });
});
function showState(i) {
  // update the pinned graphic: swap image, move a marker, tween a chart, set a Three.js uniform…
  gsap.to(".viz-layer", { autoAlpha: 0 });
  gsap.to(`.viz-layer[data-state="${i}"]`, { autoAlpha: 1 });
}
// pin the visual column for the whole story
ScrollTrigger.create({ trigger: ".story", start: "top top", end: "bottom bottom",
  pin: ".viz", pinSpacing: false });
```
For a scrubbed (not stepped) version, drive a single timeline with the section's progress instead.

## 8. Stacked / sticky cards

Cards layer and animate as you scroll — for step-by-step content, features, or case studies. Two ways:

**A) CSS sticky + ScrollTrigger polish (robust, less jank):**
```css
.cards { /* tall enough to scroll through */ }
.card  { position: sticky; top: 12vh; height: 76vh; border-radius: 24px; }
```
```js
const cards = gsap.utils.toArray(".card");
cards.forEach((card, i) => {
  const next = cards[i + 1];
  if (!next) return;
  // shrink/dim the current card as the next one rises over it
  gsap.to(card, { scale: 0.92, filter: "brightness(0.6)", ease: "none",
    scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true } });
});
```

**B) Fully pinned, GSAP-controlled stack (more cinematic):**
```js
const cards = gsap.utils.toArray(".card");
const tl = gsap.timeline({ scrollTrigger: { trigger: ".cards", pin: true, scrub: 1,
  end: "+=" + cards.length * 100 + "%" } });
cards.forEach((card, i) => {
  if (i === 0) return;
  tl.from(card, { yPercent: 120, rotation: gsap.utils.random(-4, 4) })   // rise from below
    .to(cards[i - 1], { scale: 0.9, autoAlpha: 0.5 }, "<");              // settle the one beneath
});
```
Keep cards `will-change:transform` only while active; reset after.

## 9. Scroll progress indicators & snap

```js
// top progress bar tied to whole-page scroll
ScrollTrigger.create({ start: 0, end: "max",
  onUpdate: self => gsap.set(".progress-bar", { scaleX: self.progress, transformOrigin: "left" }) });

// section snap (slide-deck feel) — go gentle; aggressive snap fights smooth scroll
snap: { snapTo: 1 / (n - 1), duration: { min: 0.2, max: 0.6 }, ease: "power1.inOut", directional: true }
```

## 10. Responsive triggers (matchMedia)

Build different triggers per breakpoint; GSAP tears down the previous set automatically. Also the right
place to branch reduced-motion.

```js
const mm = gsap.matchMedia();
mm.add({ isDesktop: "(min-width:900px)", isReduced: "(prefers-reduced-motion: reduce)" }, (ctx) => {
  const { isDesktop, isReduced } = ctx.conditions;
  if (isReduced) { gsap.set(".reveal", { autoAlpha: 1 }); return; }
  // desktop gets pins/horizontal; mobile gets simple reveals
  if (isDesktop) { /* horizontal scroll, big pins */ }
  else { /* stacked vertical reveals */ }
});
```

**Debugging:** turn on `markers:true` (with an `id`) to see resolved start/end; if a trigger fires
wrong it's almost always a layout-shift/refresh issue (`ScrollTrigger.refresh()` /
`invalidateOnRefresh:true`); if a scrubbed tween "jumps," confirm `ease:"none"` and that nothing else
animates the same property. Remove markers before shipping.
