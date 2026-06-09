# Text, SVG & Motion Plugins

The expressive layer: animated headlines, drawn-on SVG, elements following curves, smart layout
transitions, and stepped/stop-motion timing. All plugins below are free since GSAP v3.13 — register
each one you load.

## Table of contents
1. SplitText — letter/word/line reveals
2. Typewriter effect (TextPlugin and manual)
3. DrawSVG — line-draw / erase
4. MotionPath — follow a curve
5. Flip — animate layout/state changes
6. Stop-motion / stepped animation

---

## 1. SplitText — letter / word / line reveals

Breaks text into chars/words/lines you can animate individually. The backbone of premium headline
motion. **Wait for fonts** before splitting or lines wrap wrong.

```js
gsap.registerPlugin(SplitText, ScrollTrigger);

document.fonts.ready.then(() => {
  const split = new SplitText(".headline", { type: "lines,words,chars", linesClass: "line" });

  // staggered char rise on load
  gsap.from(split.chars, { yPercent: 120, autoAlpha: 0, stagger: 0.02,
    duration: 0.8, ease: "power3.out" });

  // or reveal lines on scroll, masked (clip each line for a clean wipe)
  gsap.set(".line", { overflow: "hidden" });
  gsap.from(split.lines, { yPercent: 100, duration: 0.9, ease: "expo.out", stagger: 0.12,
    scrollTrigger: { trigger: ".headline", start: "top 80%" } });
});
```
- `type` options: `"chars"`, `"words"`, `"lines"`, or combos. Animate the deepest level you need.
- For a line mask, wrap with `linesClass` and set the line `overflow:hidden`, animate `yPercent` of the
  inner words/chars.
- **Revert when done** if the text must stay selectable/accessible: keep the split for the animation,
  then `split.revert()` after, or use the modern `SplitText.create(el, { onComplete })`. Don't leave
  thousands of char `<div>`s on huge bodies of text — split headings, not paragraphs.
- Reduced motion: skip the split, just `autoAlpha:1`.

## 2. Typewriter effect

**With TextPlugin** (types/clears the text content of an element):
```js
gsap.registerPlugin(TextPlugin);
gsap.to(".type", { text: "We build worlds.", duration: 2, ease: "none" });
// cycle through phrases:
const tl = gsap.timeline({ repeat: -1 });
["Design.", "Motion.", "Story."].forEach(word =>
  tl.to(".type", { text: word, duration: 1, ease: "none" })
    .to(".type", { text: "", duration: 0.5, ease: "none" }, "+=1"));
```
Add a blinking caret with CSS:
```css
.type::after { content: "▌"; animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
```
**Manual (no plugin)** when you want per-char control or to start on scroll:
```js
const full = el.dataset.text, n = full.length;
gsap.to({ i: 0 }, { i: n, duration: n * 0.04, ease: "none",
  onUpdate() { el.textContent = full.slice(0, Math.round(this.targets()[0].i)); },
  scrollTrigger: { trigger: el, start: "top 80%", once: true } });
```

## 3. DrawSVG — line-draw / erase

Animates SVG stroke length so paths look hand-drawn. Works on `path, line, polyline, circle, rect,
ellipse` (anything with a stroke).

```js
gsap.registerPlugin(DrawSVGPlugin, ScrollTrigger);
gsap.set("#logo path", { drawSVG: "0%" });
gsap.to("#logo path", { drawSVG: "100%", duration: 1.6, ease: "power2.inOut", stagger: 0.15,
  scrollTrigger: { trigger: "#logo", start: "top 75%" } });

// erase: animate to "100% 100%" (zero-length at the end); partial: "20% 80%"
```
Requirements: the SVG element needs a visible `stroke` and `stroke-width`; `fill` animates separately.
For a "draw then fill" logo, draw the stroke, then tween `fill-opacity` 0→1.

## 4. MotionPath — follow a curve

Moves an element along an SVG path or an array of points, optionally auto-rotating to face direction.

```js
gsap.registerPlugin(MotionPathPlugin, ScrollTrigger);
gsap.to(".plane", {
  motionPath: { path: "#route", align: "#route", alignOrigin: [0.5, 0.5], autoRotate: true },
  ease: "none",
  scrollTrigger: { trigger: ".map", start: "top top", end: "bottom bottom", scrub: 1 },
});
// points instead of an SVG path:
gsap.to(".dot", { motionPath: { path: [{x:0,y:0},{x:120,y:-80},{x:240,y:0}], curviness: 1.5 }, duration: 3 });
```
`autoRotate:true` keeps vehicles/arrows pointing along travel. Use `MotionPathPlugin.convertToPath()`
to turn `<line>/<circle>/<rect>` into a `<path>` first if needed. Pairs naturally with scrub for
"scroll moves the object along the journey."

## 5. Flip — animate layout / state changes

Animates between two layouts you don't have to hand-calculate: record state, change the DOM/CSS, then
`Flip.from()` tweens the difference. Perfect for grid→detail expansion, filtering/reordering galleries,
shared-element transitions.

```js
gsap.registerPlugin(Flip);
const state = Flip.getState(".item, .item *");   // capture positions/sizes
container.classList.toggle("expanded");          // change layout however you like (grid cols, move node)
Flip.from(state, { duration: 0.7, ease: "power3.inOut", absolute: true,
  stagger: 0.04, scale: true });
```
- `absolute:true` avoids layout reflow mid-tween for items that change container.
- Use for: expanding a card to a panel, animating a filtered grid re-sort, moving an element between two
  parents (shared element across views), responsive layout swaps.
- For full page/route transitions, combine Flip (shared hero) with an overlay wipe — see
  `transitions-ui.md`.

## 6. Stop-motion / stepped animation

Jerky, frame-by-frame timing instead of smooth interpolation — for a hand-animated, claymation, or
sprite feel.

```js
// stepped ease on any tween: snaps through N discrete frames
gsap.to(".hand", { rotation: 360, duration: 2, ease: "steps(12)", repeat: -1 });

// sprite sheet (a strip of frames): step background-position across frames
const frames = 24, fw = 200;       // 24 frames, each 200px wide
gsap.to(".sprite", { backgroundPosition: `-${fw * (frames - 1)}px 0`,
  duration: 1, ease: `steps(${frames - 1})`, repeat: -1 });

// scrub a sprite/stop-motion sequence to scroll (image-sequence "video" without video):
const obj = { f: 0 };
gsap.to(obj, { f: frames - 1, ease: `steps(${frames - 1})`,
  scrollTrigger: { trigger: ".seq", start: "top top", end: "+=2000", pin: true, scrub: true },
  onUpdate: () => sprite.style.backgroundPosition = `-${fw * Math.round(obj.f)}px 0` });
```
For a canvas image-sequence (many photo frames decoded and drawn on scroll), preload the images, then
draw `images[frameIndex]` in an `onUpdate` driven by a scrubbed tween — same idea, higher fidelity.
Keep frame counts and image sizes modest for perf.

---

**Across all of these:** register the plugin, gate large motion behind reduced-motion, and revert
SplitText on long copy so text stays accessible and selectable.
