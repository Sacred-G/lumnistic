![Interactive 3D carousel slider featuring layered parallax depth, glassmorphic cards, mouse-guided tilt physics, and keyboard navigation.](https://freefrontend.com/img/2026/2026-01-01-3d-parallax-glassmorphic-carousel-slider_hu10583829106930188959.webp)

### 3D Parallax Glassmorphic Carousel Slider

demo & code

An advanced 3D carousel slider engineered with glassmorphic cards, multi-depth parallax shifts, and tilt physics. Using native Pointer Events and inertia-drag calculations, the carousel projects slides along a 3D hemisphere with variable depth sorting and optional keyboard navigation. Features an automated progress timer with accessible, tab-compliant pagination.

Technologies:

HTMLCSSJavaScript

Difficulty:Advanced

Browser Support (as of Jun 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 76+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 79+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 103+![Safari](https://api.iconify.design/logos:safari.svg)Safari 13.1+

Features:

3D CarouselParallax ShiftsGlassmorphismPointer Dragging

Code by:![MOZZARELLA](https://github.com/TheMOZZARELLA.png?size=40)[MOZZARELLA](https://codepen.io/TheMOZZARELLA)

License:MIT

x close

![Accessible accordion using native details/summary markup, paired with a synchronized parallax image deck and fluid layout-size transitions.](https://freefrontend.com/img/2026/2026-01-01-smooth-accordion-with-parallax-images_hu3575022719560553803.webp)

### Smooth Accordion with Parallax Images

demo & code

An advanced semantic accordion using native `<details>` elements synchronized with a parallax image gallery. Height transitions are made fluid through modern `interpolate-size: allow-keywords` and complex `linear()` bounce easings. JavaScript connects active toggles to external navigation buttons, aligning the active image block to match disclosure states. (Requires: gsap.js, tweakpane.js)

Technologies:

HTMLCSSJavaScript/Babel

Difficulty:Advanced

Browser Support (as of Jun 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 129+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 129+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 121+![Safari](https://api.iconify.design/logos:safari.svg)Safari 17.2+

Features:

Parallax SyncSize InterpolationLinear Easing

Code by:![Jhey](https://github.com/jh3y.png?size=40)[Jhey](https://codepen.io/jh3y)

License:MIT

x close

![3D layered pop-out cards with mouse-tracking perspective, featuring a cutout foreground, background scene, and dynamic shadows.](https://freefrontend.com/img/2026/2026-05-28-3d-depth-parallax-pop-out-cards_hu14853224782596083718.webp)

### 3D Depth Parallax Pop-Out Cards

demo & code

**3D Depth Parallax Pop-Out Cards** uses a mathematical approach combining value remapping and linear interpolation (`lerp`) to calculate fluid, lagged cursor coordinates inside a 60 FPS animation loop. This script alters custom CSS properties `--rotateX` and `--rotateY`, projecting individual layer transforms across multiple translated depths—namely a blurred `.shadow`, background scene, golden borders, and a foreground `.cutout`. While visually convincing, utilizing `setInterval` at a hardcoded `1000/60` rate can cause **micro-stuttering** on high-refresh-rate displays, making `requestAnimationFrame` a far more performant choice.

Technologies:

PugSCSSJavaScript

Difficulty:Advanced

Browser Support (as of May 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 88+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 88+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 89+![Safari](https://api.iconify.design/logos:safari.svg)Safari 15+

Features:

3D PerspectiveCutout Pop-out EffectLinear Interpolation (Lerp)

Code by:![Mubanga](https://github.com/mubangadv.png?size=40)[Mubanga](https://codepen.io/mubangadv)

License:MIT

x close

![Pixel art parallax slider carousel using sprite sheets and Flickity scroll progression.](https://freefrontend.com/img/2026/2026-05-28-parallax-pixel-sprite-carousel-slider_hu9880398498175787358.webp)

### Parallax Pixel Sprite Carousel Slider

demo & code

**Parallax Pixel Sprite Carousel Slider** connects Flickity carousel’s scroll progress event directly to the `left` style offsets of absolute background and foreground sprite sheets. By assigning unique speed multipliers to each layer (`0.75` for background, `2` for foreground), it establishes a pseudo-3D pixel art parallax depth without heavy WebGL overhead. However, changing the layout property `left` on every scroll tick forces constant **layout recalculations and paint cycles**, which can be optimized by transitioning to CSS transform `translate3d` instead. (Requires: flickity.js)

Technologies:

HTMLCSSJavaScript

Difficulty:Intermediate

Browser Support (as of May 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 49+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 12+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 31+![Safari](https://api.iconify.design/logos:safari.svg)Safari 9.1+

Features:

Parallax ScrollCSS SpritesInteractive Carousel

Code by:![David DeSandro](https://github.com/desandro.png?size=40)[David DeSandro](https://codepen.io/desandro)

License:MIT

x close

![Creepy haunted house scene demonstrating a 2.5D parallax effect with fog and dynamic lighting tracking the cursor](https://freefrontend.com/img/2026/2026-05-07-halloween-2-5d-parallax-shader_hu8831064619430919960.webp)

### Halloween 2.5D Parallax Shader

demo & code

This is a **Halloween 2.5D Parallax Shader**. It utilizes Three.js and custom GLSL shaders to transform a flat 2D image into an interactive, volumetric scene with dynamic lighting, fog, and depth distortion. Its function is to provide a deeply immersive, narrative-driven hero section, elevating static artwork into an interactive spatial environment without requiring full 3D models. (Requires: three.js)

Technologies:

HTMLSCSSJavaScript

Difficulty:Advanced

Browser Support (as of May 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 60+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 79+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 55+![Safari](https://api.iconify.design/logos:safari.svg)Safari 11+

Features:

Custom ShadersDepth MappingParallax EffectMouse Tracking

Code by:![Karim Maaloul](https://github.com/Yakudoo.png?size=40)[Karim Maaloul](https://codepen.io/Yakudoo)

License:MIT

x close

![Vertical scroll layout featuring high-resolution images with a smooth parallax mask offset effect](https://freefrontend.com/img/2026/2026-04-13-smooth-parallax-image-scroll-gallery_hu17610942442818556950.webp)

### Smooth Parallax Image Scroll Gallery

demo & code

This is a **Smooth Parallax Image Scroll Gallery**. It translates vertical scroll progression into independent Y-axis movement for masked images. Its function is to create a sense of depth and momentum, elevating standard vertical feeds into immersive visual narratives. (Requires: gsap-js, scroll-trigger-js, lenis-js)

Technologies:

HTMLSCSSJavaScript

Difficulty:Intermediate

Browser Support (as of Apr 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 108+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 108+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 101+![Safari](https://api.iconify.design/logos:safari.svg)Safari 15.4+

Features:

Smooth ScrollScroll TrackingParallax Offset

Code by:![Denis Gusev](https://github.com/gusevdigital.png?size=40)[Denis Gusev](https://codepen.io/gusevdigital)

License:MIT

x close

![A horizontal scrolling gallery of landscape and nature photographs with a dark background, showcasing an internal parallax sliding effect.](https://freefrontend.com/img/2026/2026-03-28-draggable-image-track-parallax_hu8934533265558915040.webp)

### Draggable Image Track Parallax

demo & code

This is a **Draggable Image Track Parallax** component. It replaces standard scrollbars with a custom, click-and-drag horizontal interface. Its function is to provide a highly kinetic, app-like browsing experience for image galleries, featuring an internal parallax effect where the images pan slightly inside their frames as the entire track moves.

Technologies:

HTMLCSSJavaScript

Difficulty:Intermediate

Browser Support (as of Mar 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 60+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 79+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 55+![Safari](https://api.iconify.design/logos:safari.svg)Safari 11+

Features:

Drag and DropInternal ParallaxWeb Animations APITouch Support

Code by:![Harshit Kumar Singh](https://github.com/haptichash.png?size=40)[Harshit Kumar Singh](https://codepen.io/haptichash)

License:MIT

x close

![Dark navigation menu with large text and floating images that follow the cursor, featuring a vertical parallax panning effect using JS.](https://freefrontend.com/img/2026/2026-03-25-interactive-vertical-parallax-cursor-navigation_hu18155599294433404736.webp)

### Interactive Vertical Parallax Cursor Navigation

demo & code

This is an **Interactive Vertical Parallax Cursor Navigation**. It combines large-scale typography with a dynamic image-reveal system. Its function is to provide an immersive, tactile menu experience for high-end creative portfolios, where the user’s cursor physically “steers” the list and uncovers visual content linked to each item.

Technologies:

HTMLCSSJavaScript

Difficulty:Intermediate

Browser Support (as of Mar 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 80+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 80+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 75+![Safari](https://api.iconify.design/logos:safari.svg)Safari 13.1+

Features:

Cursor Image TrackingVertical PanningWAAPI AnimationFluid Typography

Code by:![Hyperplexed](https://github.com/Hyperplexed.png?size=40)[Hyperplexed](https://codepen.io/Hyperplexed)

License:MIT

x close

![Interactive floating image gallery with smooth mouse-tracking parallax and hover-reveal tiles using Web Animations API.](https://freefrontend.com/img/2026/2026-03-25-mouse-reactive-floating-image-gallery_hu16485308069715558107.webp)

### Mouse-Reactive Floating Image Gallery

demo & code

This is a Mouse-Reactive Floating Image Gallery. It places an oversized grid of visual assets behind the viewport, hidden by the overflow. Its function is to provide an immersive, explorative navigation experience where the user’s cursor physically steers the scene across a scattered landscape of content.

Technologies:

HTMLCSSJavaScript

Difficulty:Intermediate

Browser Support (as of Mar 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 36+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 12+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 48+![Safari](https://api.iconify.design/logos:safari.svg)Safari 9+

Features:

Mouse TrackingSmooth PanningHover RevealDynamic Layout

Code by:![Hyperplexed](https://github.com/Hyperplexed.png?size=40)[Hyperplexed](https://codepen.io/Hyperplexed)

License:MIT

x close

![Minimalist dark-mode navigation menu with large serif typography and a background pattern that shifts based on the hovered menu item.](https://freefrontend.com/img/2026/2026-03-09-cinematic-parallax-reactive-navigation-menu_hu13578022578062968519.webp)

### Cinematic Parallax Reactive Navigation Menu

demo & code

This is a Cinematic Parallax Reactive Navigation Menu. It synchronizes large-scale typographical navigation with multi-layered background shifts. Its function is to transform a standard menu into a high-end atmospheric gateway for editorial or premium portfolio websites, using user interaction to drive the visual narrative.

Technologies:

HTMLCSSJavaScript

Difficulty:Intermediate

Browser Support (as of Mar 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 80+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 80+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 75+![Safari](https://api.iconify.design/logos:safari.svg)Safari 13.1+

Features:

Background ShiftingParallax InteractionState-Driven Styling

Code by:![Hyperplexed](https://github.com/Hyperplexed.png?size=40)[Hyperplexed](https://codepen.io/Hyperplexed)

License:MIT

x close

![A photograph shattering into hundreds of square fragments that fly toward the camera, revealing another image beneath](https://freefrontend.com/img/2026/2026-03-05-shattering-image-gallery-transition_hu10844445623221807643.webp)

### Shattering Image Gallery Transition

demo & code

This is a Shattering Image Gallery Transition. It utilizes the WebGL API via Three.js to deconstruct 2D images into a matrix of 3D particles. Its function is to replace standard fade or slide slideshows with a highly cinematic, physics-based explosion effect, transitioning between photographs by blowing the current image apart to reveal the next one underneath. (Requires: ThreeJS, GSAP)

Technologies:

HTMLCSSJavaScript

Difficulty:Advanced

Browser Support (as of Mar 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 60+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 79+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 55+![Safari](https://api.iconify.design/logos:safari.svg)Safari 11+

Features:

WebGL ShadersInstanced RenderingScroll NavigationMouse Parallax

Code by:![Kevin Levron](https://github.com/soju22.png?size=40)[Kevin Levron](https://codepen.io/soju22)

License:MIT

x close

![Web page with a grid of images showcasing a smooth 3D tilt and translation effect as the user scrolls down, with a scroll-to-top button visible](https://freefrontend.com/img/2026/2026-02-26-smooth-3d-scroll-driven-reveal_hu930272759556101817.webp)

### Smooth 3D Scroll-Driven Reveal

demo & code

This is a Smooth 3D Scroll-Driven Reveal. It replaces the native scroll behavior with a custom, momentum-based scrolling engine that orchestrates complex 3D transforms. Its function is to create a gallery experience where images feel weightless, tilting and translating in 3D space based on their velocity and position relative to the viewport. (Requires: imagesloaded.js)

Technologies:

JavaScriptHTMLCSS

Difficulty:Advanced

Browser Support (as of Feb 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 60+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 79+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 55+![Safari](https://api.iconify.design/logos:safari.svg)Safari 11.1+

Features:

3D TransformsSmooth ScrollIntersection ObserverParallax

Code by:![Sebi](https://github.com/DivineBlow.png?size=40)[Sebi](https://codepen.io/DivineBlow)

License:MIT

x close

![Pinned split-screen layout with GSAP scroll-driven image mask reveal and smooth Lenis scrolling effects.](https://freefrontend.com/img/2026/2026-02-22-pinned-split-screen-mask-reveal_hu5991398367507359829.webp)

### Pinned Split-Screen Mask Reveal

demo & code

**Pinned Split-Screen Mask Reveal** is a high-performance scroll-driven layout. It synchronizes fixed image stacks with flowing text content. This element creates a cinematic transition where images are “unmasked” as the user progresses through sections. It is designed to bridge the gap between static information and immersive visual storytelling. (Requires: gsap-js, scroll-trigger-js, lenis-js)

Technologies:

HTMLCSSJavaScript

Difficulty:Intermediate

Browser Support (as of Feb 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 88+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 88+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 85+![Safari](https://api.iconify.design/logos:safari.svg)Safari 14.1+

Features:

PinningMaskingSmooth ScrollResponsive Interleaving

Code by:![grid morphic](https://github.com/gridmorphic.png?size=40)[grid morphic](https://codepen.io/gridmorphic)

License:MIT

x close

![Retro arcade interface showing flying playing cards against a parallax background, with a cursor slicing through them and a score counter.](https://freefrontend.com/img/2026/2026-02-15-canvas-card-slicer-game_hu16715059301947985607.webp)

### Canvas Card Slicer Game

demo & code

Modern web games often rely on bloated frameworks. This project demonstrates the raw capability of the native Canvas API combined with lightweight physics. It is a satisfying, tactile experience where the user’s cursor becomes a blade. By implementing a custom particle system and separating the collision logic (SAT.js) from the rendering, we achieve a high-performance arcade feel that runs smoothly even on modest hardware. (Requires: sat-js, mg-engine-js)

Technologies:

HTMLSCSSBabel

Difficulty:Advanced

Browser Support (as of Feb 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 60+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 79+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 60+![Safari](https://api.iconify.design/logos:safari.svg)Safari 11+

Features:

Physics EngineCollision DetectionParallax BackgroundSprite Animation

Code by:![Meow](https://github.com/elsemeow.png?size=40)[Meow](https://codepen.io/elsemeow)

License:MIT

x close

![A sleek travel slider showing a 3D tilted card of Scotland's Highlands, with blurred background and floating typography](https://freefrontend.com/img/2026/2026-02-11-3d-parallax-card-slider_hu17924661891608205013.webp)

### 3D Parallax Card Slider

demo & code

This **3D Parallax Card Slider** brings a tangible, high-fidelity feel to web galleries. It goes beyond simple sliding by implementing a physics-based tilt effect that reacts to mouse movement, giving each card weight and depth. The background adapts seamlessly to the active slide, creating an immersive atmosphere perfect for luxury travel sites or premium portfolios. (Requires: imagesLoaded)

Technologies:

HTMLCSSJavaScript

Difficulty:Advanced

Browser Support (as of Feb 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 60+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 79+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 55+![Safari](https://api.iconify.design/logos:safari.svg)Safari 11+

Features:

3D Tilt EffectPhysics InterpolationState ManagementImage Preloader

Code by:![Sikriti Dakua](https://github.com/dev_loop.png?size=40)[Sikriti Dakua](https://codepen.io/dev_loop)

License:MIT

x close

![A lush green jungle scene with layers of vector leaves parting to the sides, revealing a golden title 'Jungle Roar' in the center as you scroll.](https://freefrontend.com/img/2026/2026-02-11-parallax-jungle-leaves-reveal_hu2177727238722414380.webp)

### Parallax Jungle Leaves Reveal

demo & code

This **Parallax Jungle Leaves Reveal** creates a cinematic opening for a landing page. As the user scrolls, dense layers of tropical SVG leaves part ways - some moving left, some right - while smaller leaves float randomly in the background. The effect culminates in the reveal of a typography-based logo, creating a sense of depth and discovery perfect for storytelling or adventure-themed websites. (Requires: GSAP, ScrollTrigger (GSAP))

Technologies:

HTMLSCSSJavaScript

Difficulty:Intermediate

Browser Support (as of Feb 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 60+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 79+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 60+![Safari](https://api.iconify.design/logos:safari.svg)Safari 11+

Features:

Scroll-Linked AnimationSVG ManipulationParallax EffectGSAP ScrollTrigger

Code by:![Louis Hoebregts](https://github.com/Mamboleoo.png?size=40)[Louis Hoebregts](https://codepen.io/Mamboleoo)

License:MIT

x close

![Split-screen interface where the left column images slide and crossfade in sync with the scrolling right column, featuring progress indicators.](https://freefrontend.com/img/2026/2026-02-04-scroll-driven-image-swapper_hu14927118968329309356.webp)

### Scroll-Driven Image Swapper

demo & code

This **Scroll-Driven Image Swapper** demonstrates the bleeding edge of web animation. It uses the native CSS **Scroll-driven Animations API** to create a complex parallax-like effect where two columns of different heights scroll in sync. As you scroll, the images in the shorter column slide and crossfade to match the context of the taller column. Crucially, the code implements a **Progressive Enhancement** strategy: it checks for native browser support and falls back to GSAP ScrollTrigger for browsers that haven’t implemented the spec yet. (Requires: GSAP, ScrollTrigger)

Technologies:

HTMLCSSBabel

Difficulty:Advanced

Browser Support (as of Feb 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 115+![Firefox](https://api.iconify.design/logos:firefox.svg)Edge 115+. Firefox/Safari (via GSAP Polyfill)

Features:

Scroll-Linked AnimationImage CrossfadePolyfill StrategyResponsive Grid

Code by:![Jhey Tompkins](https://github.com/jh3y.png?size=40)[Jhey Tompkins](https://codepen.io/jh3y)

License:MIT

x close

![A circular arrangement of landscape photographs floating in 3D space on a black background, with a vignette fading the edges.](https://freefrontend.com/img/2026/2026-01-27-draggable-3d-parallax-image-ring_hu6420450447935241448.webp)

### Draggable 3D Parallax Image Ring

demo & code

This **Draggable 3D Parallax Image Ring** creates a high-end, immersive gallery experience often associated with WebGL, but built entirely with DOM elements and GSAP. It arranges images in a 3D circle that users can spin with a swipe or mouse drag. The standout feature is the calculated **parallax effect**: as the ring rotates, the background position of each image shifts in the opposite direction, creating a convincing illusion of depth and window-like transparency. (Requires: GSAP, GSAP Draggable)

Technologies:

HTMLCSSJavaScript

Difficulty:Advanced

Browser Support (as of Jan 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 90+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 90+![Safari](https://api.iconify.design/logos:safari.svg)Safari 14+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 88+

Features:

3D CSS TransformsGSAP DraggableParallax BackgroundsInfinite Looping

Code by:![Tom Miller](https://github.com/creativeocean.png?size=40)[Tom Miller](https://codepen.io/creativeocean)

License:MIT

x close

![A 3D cube floating in a dark space, with different scenic photographs mapped to each of its six faces, rotated slightly to show depth.](https://freefrontend.com/img/2026/2026-01-27-interactive-3d-photo-cube_hu14731576667776290295.webp)

### Interactive 3D Photo Cube

demo & code

This **Interactive 3D Photo Cube** creates a spatial navigation experience where a user explores six images mapped onto a cube by moving their cursor. Unlike standard sliders, it utilizes CSS 3D transforms orchestrated by GSAP to create a seamless, physics-like rotation. The snippet also features a “window-pane” parallax effect where the background images shift slightly inside their frames, adding an extra layer of depth. (Requires: GSAP)

Technologies:

HTMLCSSJavaScript

Difficulty:Intermediate

Browser Support (as of Jan 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 90+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 90+![Safari](https://api.iconify.design/logos:safari.svg)Safari 14+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 88+

Features:

Mouse Tracking3D TransformsParallax EffectProcedural Generation

Code by:![Tom Miller](https://github.com/creativeocean.png?size=40)[Tom Miller](https://codepen.io/creativeocean)

License:MIT

x close

![Web page showing pizza ingredients like mushrooms and peppers flying onto a dough base as the user scrolls, creating a visual assembly effect](https://freefrontend.com/img/2026/2026-01-20-scrollmagic-pizza-assembly-animation_hu1889241019188428030.webp)

### ScrollMagic Pizza Assembly Animation

demo & code

This **ScrollMagic Pizza Assembly Animation** transforms a standard product landing page into an interactive storytelling experience. As the user scrolls down, individual pizza ingredients - peppers, mushrooms, olives - fly in from different directions to assemble a complete pizza. The sequence is tightly choreographed using GSAP timelines pinned to the scroll position, giving the user direct control over the “cooking” process. (Requires: ScrollMagic, GSAP)

Technologies:

HTMLCSSJavaScript

Difficulty:Intermediate

Browser Support (as of Jan 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 50+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 15+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 45+![Safari](https://api.iconify.design/logos:safari.svg)Safari 10+

Features:

Scroll-Triggered AnimationTimeline SequencingParallax IngredientsImage Composition

Code by:![Sandip Dust](https://github.com/SandipDust.png?size=40)[Sandip Dust](https://codepen.io/SandipDust)

License:MIT

x close

![Split-screen website layout with pastel sections, large typography, and artistic photography demonstrating parallax scrolling and text reveal effects](https://freefrontend.com/img/2026/2026-01-15-smooth-parallax-scroll-layout_hu10971441229398114381.webp)

### Smooth Parallax Scroll Layout

demo & code

This **GSAP ScrollSmoother Parallax Gallery** represents a high-end implementation of scroll-based storytelling suitable for portfolios or luxury brand landing pages. It leverages the full power of the GreenSock ecosystem - specifically the premium **ScrollSmoother** and **SplitText** plugins - to create a “buttery” smooth scroll experience where content reveals itself with elegant, staggered animations and depth-inducing parallax. (Requires: GSAP, ScrollTrigger, ScrollToPlugin, SplitText, ScrollSmoother)

Technologies:

JavaScriptSCSSHTML

Difficulty:Advanced

Browser Support (as of Jan 2026):

![Chrome](https://api.iconify.design/logos:chrome.svg)Chrome 80+![Edge](https://api.iconify.design/logos:microsoft-edge.svg)Edge 80+![Firefox](https://api.iconify.design/logos:firefox.svg)Firefox 75+![Safari](https://api.iconify.design/logos:safari.svg)Safari 13+

Features:

Smooth ScrollingParallax ImagesText RevealsKeyboard NavigationSplit Screen

Code by:![Pete Barr](https://github.com/petebarr.png?size=40)[Pete Barr](https://codepen.io/petebarr)

License:MIT

x close

![An immersive scrolling experience where the user appears to fly through a cloud of photos.](https://freefrontend.com/img/2026/2026-01-02-perspective-zoom-effect-on-scroll_hu14347045122774028812.webp)

### Perspective Zoom Effect on Scroll

demo & code

An immersive scrolling experience where the user flies through a cloud of photos that smoothly approach and fade away, revealing an elegantly emerging text.

x close

![Immersive scrolling webpage with a 3D particle field that moves with the user scroll.](https://freefrontend.com/img/2025/2025-12-28-gsap-scrollsmoother-and-three-js_hu11896796994213273544.webp)

### GSAP ScrollSmoother and Three.js

demo & code

An immersive scrolling experience blending smooth typography with a floating 3D particle field powered by Three.js. GSAP orchestrates the camera movement and dynamic text highlighting, creating a synchronized parallax journey.

x close

![Dynamic infographic where an image shrinks and a number counter animates on scroll.](https://freefrontend.com/img/2025/2025-12-28-scroll-ui-animation_hu8593197680891907378.webp)

### Scroll UI Animation

demo & code

As you scroll down, a large image of a field shrinks and gets cropped by white blocks to focus attention, while a heading on the left counts up the percentage of water saved, changing color for emphasis. This creates the feel of a dynamic infographic.

x close

![A webpage with smooth scrolling and layered parallax effects on text and images.](https://freefrontend.com/img/2025/2025-12-28-smooth-scrolling-with-gsap-scrollsmoother_hu3674628243248946462.webp)

### Smooth Scrolling with GSAP ScrollSmoother

demo & code

A premium smooth-scrolling interface orchestrated by GSAP’s ScrollSmoother plugin. The layout leverages CSS Grid for overlapping compositions, while declarative `data-speed` attributes drive distinct parallax velocities for text and imagery, creating a layered, depth-rich browsing experience.

x close

![Holographic Name Card with Hover Effects](https://freefrontend.com/img/2025/2025-12-10-holographic-name-card-with-hover-effects_hu4846045785378816418.webp)

### Holographic Name Card with Hover Effects

demo & code

An interactive 3D holographic card where JavaScript maps pointer coordinates to scoped CSS Custom Properties like `--pointer-x`. The physical lighting simulation relies on complex gradient layering, `mask-image`, and `mix-blend-mode`, all dynamically driven by these calculated values to create realistic depth and glare.

x close

![Amateur Radio Badge 3D](https://freefrontend.com/img/2025/2025-12-09-amateur-radio-badge-3d_hu12244482300760889838.webp)

### Amateur Radio Badge 3D

demo & code

A highly sophisticated holographic badge simulation utilizing CSS 3D transforms and layered `mix-blend-mode` effects. JavaScript tracks mouse movement to dynamically update CSS variables, driving complex parallax shifts, lighting gradients, and SVG-masked glares for a realistic, tactile depth experience.

x close

![Air Balloon Cruise](https://freefrontend.com/img/2025/2025-12-07-air-balloon-cruise_hu7110707961462828919.webp)

### Air Balloon Cruise

demo & code

A soothing dreamscape scene with smooth, infinite animation resembling a live postcard or a splash screen for a meditation app.

x close

![3D Patronus Magic Card](https://freefrontend.com/img/2025/2025-11-23-3d-patronus-magic-card_hu13379155833234231842.webp)

### 3D Patronus Magic Card

demo & code

An enchanting 3D parallax card featuring a multi-layered depth effect driven by mouse interaction.

x close

![Parallax Carousel with GSAP Observer](https://freefrontend.com/img/2025/2025-11-21-parallax-carousel-with-gsap-observer_hu12517839959961397682.webp)

### Parallax Carousel with GSAP Observer

demo & code

Images drift horizontally at varying speeds and sizes, establishing a tangible sense of depth. Upon user interaction, the scroll accelerates or reverses direction with a satisfyingly elastic, spring-like response.

x close

- ««
- «
- 1
- [2](https://freefrontend.com/javascript-parallax/page/2/)
- [»](https://freefrontend.com/javascript-parallax/page/2/)
- [»»](https://freefrontend.com/javascript-parallax/page/2/)