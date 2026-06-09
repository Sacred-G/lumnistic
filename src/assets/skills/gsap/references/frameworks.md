# GSAP in Frameworks

The golden rule everywhere: **scope your selectors** and **clean up on unmount/re-render**. GSAP gives you `gsap.context()` (universal) and `useGSAP()` (React wrapper around it). Use them — don't leave bare tweens in effects.

## Table of contents
1. Why scope + cleanup matter
2. React / Next.js with useGSAP
3. React without the hook
4. gsap.context() universal primitive
5. Next.js App Router specifics (SSR)
6. Vue 3
7. Nuxt
8. Svelte / SvelteKit
9. Angular
10. Astro
11. Cross-framework checklist

---

## 1. Why scope + cleanup matter

In SPAs/components, two bugs recur:
- **Leaked animations:** a tween/ScrollTrigger created on mount keeps running (or its ScrollTrigger keeps measuring) after the component unmounts, causing memory leaks, errors, and ghost behavior on route changes and hot reload.
- **Selector collisions:** `gsap.from(".title", ...)` inside a reusable component matches `.title` in *every* instance on the page, not just this one.

`gsap.context(fn, scopeEl)` solves both: every animation created inside `fn` is recorded (so one `ctx.revert()` kills them all and restores inline styles), and plain selectors inside `fn` resolve only within `scopeEl`.

---

## 2. React / Next.js with useGSAP (recommended)

`npm install gsap @gsap/react`

```jsx
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger); // module scope, runs once

function Panel({ items }) {
  const root = useRef(null);

  useGSAP(() => {
    // Auto-reverts on unmount. Selectors scoped to `root`.
    const tl = gsap.timeline();
    tl.from(".title", { y: 40, autoAlpha: 0, duration: 0.8 })
      .from(".item", { y: 20, autoAlpha: 0, stagger: 0.08 }, "-=0.4");

    gsap.to(".bg", {
      yPercent: 20, ease: "none",
      scrollTrigger: { trigger: root.current, scrub: true, start: "top top", end: "bottom top" },
    });
  }, { scope: root, dependencies: [items] }); // re-runs (and reverts previous) when items change

  return (
    <section ref={root}>
      <h2 className="title">Title</h2>
      <div className="bg" />
      {items.map((it) => <div className="item" key={it.id}>{it.label}</div>)}
    </section>
  );
}
```

Notes:
- **Always** pass `{ scope: ref }` and put that ref on the wrapper; then use plain selectors inside.
- `useGSAP` runs in `useLayoutEffect` (no flash) and reverts everything it created on cleanup.
- `dependencies` works like `useEffect`'s deps. Omit for run-once-on-mount.
- For handlers created *after* mount (clicks, hovers), wrap them with the returned `contextSafe` so they're also tracked/cleaned:
```jsx
const { contextSafe } = useGSAP({ scope: root });
const spin = contextSafe(() => gsap.to(".box", { rotation: "+=90", duration: 0.4 }));
return <button onClick={spin}>Spin</button>;
```
- React Strict Mode double-invokes effects in dev; `useGSAP` is built to handle the mount/unmount/mount cycle cleanly.

---

## 3. React without the hook (safe shape)

If you can't add `@gsap/react`:
```jsx
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

function Comp() {
  const root = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".title", { autoAlpha: 0, y: 30 });
    }, root); // scope
    return () => ctx.revert(); // MANDATORY cleanup
  }, []);
  return <div ref={root}><h1 className="title">Hi</h1></div>;
}
```

---

## 4. gsap.context() universal primitive

```js
const ctx = gsap.context((self) => {
  gsap.from(".card", { autoAlpha: 0, y: 30, stagger: 0.1 });
  ScrollTrigger.create({ trigger: ".pin", pin: true, start: "top top", end: "+=600" });

  self.add("replay", () => gsap.from(".card", { autoAlpha: 0 })); // named, callable later
}, containerEl);

ctx.add(() => gsap.to(".x", { x: 100 })); // add more later, still tracked
ctx.replay && ctx.replay();
ctx.revert(); // kill everything created in this context, restore inline styles
```

`useGSAP` is a thin React wrapper over this. In vanilla JS, Vue, Svelte, etc., use `gsap.context` directly and call `revert()` in the framework's teardown hook.

---

## 5. Next.js App Router (SSR) specifics

- GSAP touches the DOM, so any component using it must be a **Client Component**: put `"use client"` at the top.
- Register plugins inside a client module/component, not at the top of a server component.
- ScrollTrigger/ScrollSmoother can't run during SSR — they need a real DOM. `useGSAP`/`useLayoutEffect` only run client-side, which is what you want.
- For app-wide smooth scroll, create ScrollSmoother in a client layout component and ensure the wrapper/content divs exist in that layout.
- Route transitions: kill ScrollTriggers on unmount (context revert handles it) so the next route measures fresh; call `ScrollTrigger.refresh()` after the new route's content/images settle.

---

## 6. Vue 3

```vue
<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const root = ref(null);
let ctx;
onMounted(() => {
  ctx = gsap.context(() => {
    gsap.from(".item", { autoAlpha: 0, y: 24, stagger: 0.08 });
  }, root.value);
});
onUnmounted(() => ctx && ctx.revert());
</script>

<template>
  <div ref="root"><div class="item" v-for="n in 5" :key="n">{{ n }}</div></div>
</template>
```
Animate elements only after they exist — use `onMounted` (or `nextTick` after a data change). For list transitions, Vue's `<TransitionGroup>` can drive enter/leave while GSAP handles the motion via JS hooks.

---

## 7. Nuxt

Same as Vue, but guard for SSR: run GSAP in `onMounted` (client-only) or in a `.client.vue` component / `<ClientOnly>` wrapper. Register plugins in a client plugin file (`plugins/gsap.client.ts`). ScrollTrigger needs the browser.

---

## 8. Svelte / SvelteKit

```svelte
<script>
  import { onMount } from "svelte";
  import { gsap } from "gsap";
  let root;
  onMount(() => {
    const ctx = gsap.context(() => {
      gsap.from(".row", { autoAlpha: 0, x: -20, stagger: 0.1 });
    }, root);
    return () => ctx.revert(); // onMount's return runs on destroy
  });
</script>

<div bind:this={root}>
  {#each Array(4) as _, i}<div class="row">{i}</div>{/each}
</div>
```
SvelteKit: `onMount` is client-only, so it's SSR-safe. For page transitions, revert contexts in component teardown and refresh ScrollTrigger after navigation.

---

## 9. Angular

```ts
import { Component, ElementRef, AfterViewInit, OnDestroy, inject } from "@angular/core";
import { gsap } from "gsap";

@Component({ selector: "app-hero", template: `<h1 class="title">Hi</h1>` })
export class HeroComponent implements AfterViewInit, OnDestroy {
  private host = inject(ElementRef);
  private ctx!: gsap.Context;
  ngAfterViewInit() {
    this.ctx = gsap.context(() => {
      gsap.from(".title", { autoAlpha: 0, y: 30 });
    }, this.host.nativeElement);
  }
  ngOnDestroy() { this.ctx?.revert(); }
}
```
Run inside `ngAfterViewInit` (DOM ready). Consider `NgZone.runOutsideAngular` for high-frequency tween updates to avoid change-detection churn.

---

## 10. Astro

Animations are client-side. Two options:
- A plain `<script>` in the `.astro` file (runs in the browser): import gsap, register plugins, animate.
- A framework island (`<Hero client:load />` or `client:visible`). `client:visible` is great for ScrollTrigger sections — the island initializes when it scrolls into view.

```astro
---
// component frontmatter (server) — no DOM here
---
<section class="hero"><h1 class="title">Hi</h1></section>
<script>
  import { gsap } from "gsap";
  gsap.from(".title", { autoAlpha: 0, y: 30, duration: 0.8 });
</script>
```

---

## 11. Cross-framework checklist

1. **Register plugins once** at module scope (or a client plugin file), never in a repeatedly-running render body.
2. **Scope selectors** with `useGSAP({scope})` or `gsap.context(fn, el)` — never global `.class` in a reusable component.
3. **Revert on teardown** — `useGSAP` auto-handles it; otherwise return/call `ctx.revert()` in the unmount/destroy hook.
4. **Guard SSR** — only run DOM/ScrollTrigger code client-side (`"use client"`, `onMounted`, `onMount`, `ngAfterViewInit`, `client:*`).
5. **Use refs**, not IDs, for the scope container so multiple instances don't collide.
6. **Refresh ScrollTrigger** after async layout shifts (images, fonts, data, route content): `ScrollTrigger.refresh()`.
7. **Respect reduced motion** with `gsap.matchMedia()` (see utils-config.md).
8. For high-frequency updates (mousemove), use `gsap.quickTo`/`quickSetter` and, in Angular, run outside the zone.
