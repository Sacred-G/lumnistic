# WebGL & Three.js

For real-time 3D, shader effects, and image distortion that elevates a hero or scrollytelling scene to
"award" level. Heavy artillery — use it for the **one signature moment**, with a clean fallback, not as
decoration on every section.

## Table of contents
1. Loading Three.js (HTML importmap vs React artifact)
2. Minimal scene + render loop + resize
3. Driving 3D from scroll (ScrollTrigger sync)
4. Shaders: displacement, gradient, scroll/velocity uniforms
5. Image planes: hover warp & scroll distortion (the "creative-dev" look)
6. Real-time rendering, performance, and pixelRatio
7. Fallback, reduced motion, and cleanup

---

## 1. Loading Three.js

**Standalone HTML (preferred for artifacts)** — ES-module importmap, latest stable:
```html
<script type="importmap">
{ "imports": {
    "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js",
    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"
}}
</script>
<script type="module">
  import * as THREE from "three";
  import { OrbitControls } from "three/addons/controls/OrbitControls.js"; // addons available here
  // … scene code …
</script>
```

**Inside a Claude.ai React artifact** the bundled `three` is **r128**, which has caveats: no
`THREE.CapsuleGeometry` (r142+), and `OrbitControls` isn't reliably available. Use `CylinderGeometry`/
`SphereGeometry`/custom geometry, and implement controls manually or skip them. `import * as THREE from "three"`.

## 2. Minimal scene + render loop + resize

```js
import * as THREE from "three";

const canvas = document.querySelector("#gl");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); // cap! retina ×3 murders perf

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 100);
camera.position.z = 5;

const mesh = new THREE.Mesh(
  new THREE.IcosahedronGeometry(1.4, 24),
  new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.1 })
);
scene.add(mesh);
scene.add(new THREE.DirectionalLight(0xffffff, 2).position.set(2, 3, 4));
scene.add(new THREE.AmbientLight(0xffffff, 0.4));

const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {           // setAnimationLoop > manual rAF (handles XR, pause)
  const t = clock.getElapsedTime();
  mesh.rotation.y = t * 0.3;
  renderer.render(scene, camera);
});

function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
addEventListener("resize", resize); resize();
ScrollTrigger.refresh(); // canvas sized → recompute any scroll positions that depend on it
```
```css
#gl { position: fixed; inset: 0; width: 100%; height: 100%; }  /* fixed full-bleed hero canvas */
```

## 3. Driving 3D from scroll (ScrollTrigger sync)

Don't add a second RAF for scroll — read scroll progress in the render loop, or tween 3D props with
ScrollTrigger and let the loop just render.

```js
// A) tween 3D properties on scroll (simplest, animatable, scrubbable)
gsap.to(camera.position, { z: 2.2, ease: "none",
  scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
gsap.to(mesh.rotation, { y: Math.PI * 2, ease: "none",
  scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

// B) feed a normalized scroll progress into a shader uniform (see §4)
ScrollTrigger.create({ trigger: ".hero", start: "top top", end: "bottom top",
  onUpdate: self => { material.uniforms.uProgress.value = self.progress; } });
```
For scrollytelling, map each step's `onEnter` to a `gsap.to(uniform/camera, …)` so the model
reconfigures per narrative beat.

## 4. Shaders: displacement, gradient, scroll/velocity uniforms

A `ShaderMaterial` is where the distinctive look lives. Pass time, scroll, pointer, and velocity as
uniforms and animate them with GSAP.

```js
const material = new THREE.ShaderMaterial({
  uniforms: {
    uTime:     { value: 0 },
    uProgress: { value: 0 },     // scroll 0..1
    uPointer:  { value: new THREE.Vector2(0.5, 0.5) },
    uVelocity: { value: 0 },     // scroll velocity → distortion amount
  },
  vertexShader: /* glsl */`
    uniform float uTime; uniform float uProgress; uniform float uVelocity;
    varying vec2 vUv;
    void main () {
      vUv = uv;
      vec3 p = position;
      float wave = sin(p.x * 4.0 + uTime) * 0.12 * (0.4 + uVelocity);
      p.z += wave * (0.5 + uProgress);                 // displace along normal-ish
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,
  fragmentShader: /* glsl */`
    uniform float uProgress; varying vec2 vUv;
    void main () {
      vec3 a = vec3(0.05, 0.0, 0.2), b = vec3(0.9, 0.3, 0.5);
      gl_FragColor = vec4(mix(a, b, vUv.y + uProgress * 0.3), 1.0);
    }`,
});
// in the loop: material.uniforms.uTime.value = clock.getElapsedTime();
// from Lenis: lenis.on("scroll", ({ velocity }) => material.uniforms.uVelocity.value = Math.min(2, Math.abs(velocity)*0.1));
```

## 5. Image planes: hover warp & scroll distortion

The recognizable "creative agency" effect: images on `PlaneGeometry`, RGB-shift / ripple on hover,
curl on fast scroll. Map DOM image rects to 3D planes so layout stays accessible.

```js
// pointer → uniform, smoothed with quickTo so the warp eases
const setP = gsap.quickTo(material.uniforms.uPointer.value, "x", { duration: 0.5, ease: "power3" });
addEventListener("pointermove", e => setP(e.clientX / innerWidth));

// hover intensity on a plane mapped to a DOM element
el.addEventListener("pointerenter", () => gsap.to(material.uniforms.uHover, { value: 1, duration: 0.6 }));
el.addEventListener("pointerleave", () => gsap.to(material.uniforms.uHover, { value: 0, duration: 0.6 }));
```
Texture loading: `new THREE.TextureLoader().load(url, () => ScrollTrigger.refresh())`; set
`texture.colorSpace = THREE.SRGBColorSpace`. To sync a plane to a DOM image, read
`el.getBoundingClientRect()` each frame (or on scroll) and position/scale the mesh accordingly.

## 6. Real-time rendering & performance

- **Cap pixel ratio:** `Math.min(devicePixelRatio, 2)`. The single biggest perf win.
- **`renderer.setAnimationLoop`**, not a hand-rolled `requestAnimationFrame`, so it cooperates with tab
  visibility/XR. Pause when off-screen: `renderer.setAnimationLoop(null)` when the hero scrolls away
  (toggle via a ScrollTrigger), resume on re-enter.
- **Geometry/material reuse**, merge static meshes, keep draw calls low. Prefer `MeshBasicMaterial` /
  custom shaders over many lights.
- **Throttle pointer work**; do heavy math in the shader, not JS.
- Don't run Three.js *and* a CSS-heavy parallax over the same region — pick one for that area.

## 7. Fallback, reduced motion, cleanup

```js
// capability + preference gate
const ok = (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } })();
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!ok || reduce) {
  document.querySelector("#gl")?.remove();          // show a static poster image / CSS gradient instead
  document.querySelector(".hero").classList.add("hero--static");
} else {
  initThree();
}

// cleanup (SPA / React unmount / route change):
function dispose() {
  renderer.setAnimationLoop(null);
  scene.traverse(o => { o.geometry?.dispose(); const m = o.material;
    Array.isArray(m) ? m.forEach(x => x.dispose()) : m?.dispose(); });
  renderer.dispose();
}
```
Always provide a non-WebGL poster: a hero that only works in WebGL is broken on low-end devices and for
reduced-motion users.
