// Pre-built highly styled GSAP & Lenis templates

export const templates = [
  {
    id: 'cinematic-portfolio',
    name: 'Cinematic Portfolio Layout',
    description: 'Features Lenis smooth scrolling, staggered line reveal, split-screen masked pinning, and smooth 3D photo transitions.',
    html: `<!-- Smooth Scroll Wrapper -->
<div id="scroll-wrapper">
  <!-- Hero Section -->
  <section class="hero">
    <div class="hero-bg-overlay"></div>
    <div class="container hero-content">
      <h1 class="split-text title-large">ELEVATED<br><span class="accent-glow">VISIONS</span></h1>
      <p class="hero-sub font-mono">SCROLL TO EXPLORE THE CINEMATIC ARCHIVE</p>
      <div class="scroll-indicator">
        <span class="mouse-wheel"></span>
      </div>
    </div>
  </section>

  <!-- Split Screen Mask Reveal Section -->
  <section class="split-reveal" id="reveal-section">
    <div class="split-left">
      <div class="image-stack">
        <div class="panel-image active" style="background-image: url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200')"></div>
        <div class="panel-image" style="background-image: url('https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200')"></div>
        <div class="panel-image" style="background-image: url('https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=1200')"></div>
      </div>
    </div>
    <div class="split-right">
      <div class="content-block" data-index="0">
        <span class="step-num font-mono">01 / ARCHIVE</span>
        <h2>Coastal Serenity</h2>
        <p>A study of light and horizon lines captured at the edge of the Pacific. Visual narratives focusing on temporal shifts and tides.</p>
      </div>
      <div class="content-block" data-index="1">
        <span class="step-num font-mono">02 / ARCHIVE</span>
        <h2>Alpine Echoes</h2>
        <p>Chasing shadows and low mist across towering peaks. Exploring the relationship between monumental geological scales and transient weather.</p>
      </div>
      <div class="content-block" data-index="2">
        <span class="step-num font-mono">03 / ARCHIVE</span>
        <h2>Forest Whispers</h2>
        <p>Subterranean textures and dynamic canopy lighting. Revealing the organic micro-patterns that comprise ancient wilderness networks.</p>
      </div>
    </div>
  </section>

  <!-- Interactive 3D Cards Section -->
  <section class="grid-section">
    <div class="container">
      <div class="section-header">
        <span class="tag font-mono">INTERACTIONS</span>
        <h2>Tactile Depths</h2>
      </div>
      <div class="cards-grid">
        <div class="tilt-card" data-glow>
          <div class="card-glow"></div>
          <div class="card-inner">
            <span class="card-tag font-mono">3D RENDER</span>
            <h3>Liquid Refraction</h3>
            <p>Interactive glass elements simulating fluid physics and chromatic light distortion on hover.</p>
          </div>
        </div>
        <div class="tilt-card" data-glow>
          <div class="card-glow"></div>
          <div class="card-inner">
            <span class="card-tag font-mono">GSAP TILT</span>
            <h3>Dynamic Shadows</h3>
            <p>Custom math-driven mouse tracking translating cursor delta directly into element depth.</p>
          </div>
        </div>
        <div class="tilt-card" data-glow>
          <div class="card-glow"></div>
          <div class="card-inner">
            <span class="card-tag font-mono">ANIMATION</span>
            <h3>Neon Trails</h3>
            <p>Houdini border animations utilizing custom properties and smooth transition curves.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Footer Section -->
  <footer class="footer">
    <div class="container footer-content">
      <h2 class="footer-title">CREATING VALUE IN MOTION</h2>
      <p class="font-mono">© 2026 LUMNISTIC. ALL RIGHTS RESERVED.</p>
    </div>
  </footer>
</div>`,
    css: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;700&family=Outfit:wght@300;400;600;800&family=JetBrains+Mono:wght@400;700&display=swap');

:root {
  --bg: #030303;
  --text: #f5f5f5;
  --accent: #5ef3ff;
  --accent-rgb: 94, 243, 255;
  --gray: #888888;
  --border: rgba(255, 255, 255, 0.08);
}

body {
  background-color: var(--bg);
  color: var(--text);
  font-family: 'Inter', sans-serif;
  margin: 0;
  overflow-x: hidden;
}

.font-mono {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  letter-spacing: 0.1em;
  color: var(--gray);
}

.container {
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
}

/* Hero Section */
.hero {
  position: relative;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1800');
  background-size: cover;
  background-position: center;
  border-bottom: 1px solid var(--border);
}

.hero-bg-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at center, rgba(3, 3, 3, 0.4) 0%, rgba(3, 3, 3, 0.95) 100%);
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
}

.title-large {
  font-family: 'Outfit', sans-serif;
  font-size: clamp(3rem, 8vw, 7rem);
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -0.03em;
  margin-bottom: 2rem;
}

.accent-glow {
  background: linear-gradient(135deg, #fff 30%, var(--accent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 2px 20px rgba(var(--accent-rgb), 0.3));
}

.hero-sub {
  color: var(--accent);
}

.scroll-indicator {
  margin-top: 4rem;
  display: inline-block;
}

.mouse-wheel {
  display: block;
  width: 20px;
  height: 35px;
  border: 2px solid var(--gray);
  border-radius: 10px;
  position: relative;
}

.mouse-wheel::after {
  content: '';
  width: 4px;
  height: 8px;
  background-color: var(--accent);
  border-radius: 2px;
  position: absolute;
  top: 6px;
  left: 50%;
  transform: translateX(-50%);
  animation: scrollMouse 1.8s infinite ease-in-out;
}

@keyframes scrollMouse {
  0% { transform: translate(-50%, 0); opacity: 1; }
  50% { transform: translate(-50%, 12px); opacity: 0; }
  100% { transform: translate(-50%, 0); opacity: 1; }
}

/* Split Mask Reveal */
.split-reveal {
  position: relative;
  height: 300vh; /* Controlled by ScrollTrigger pinning */
  display: flex;
  background-color: #080808;
  border-bottom: 1px solid var(--border);
}

.split-left {
  width: 50%;
  height: 100vh;
  position: sticky;
  top: 0;
  overflow: hidden;
}

.image-stack {
  width: 100%;
  height: 100%;
  position: relative;
}

.panel-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  opacity: 0;
  transform: scale(1.1);
  transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
}

.panel-image.active {
  opacity: 1;
  transform: scale(1);
}

.split-right {
  width: 50%;
  padding-left: 8%;
}

.content-block {
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-right: 15%;
  box-sizing: border-box;
}

.step-num {
  color: var(--accent);
  margin-bottom: 1rem;
}

.content-block h2 {
  font-family: 'Outfit', sans-serif;
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 600;
  margin: 0 0 1.5rem 0;
}

.content-block p {
  color: var(--gray);
  line-height: 1.6;
  font-size: 1.1rem;
}

/* Cards Grid Section */
.grid-section {
  padding: 8rem 0;
  border-bottom: 1px solid var(--border);
}

.section-header {
  margin-bottom: 4rem;
}

.section-header h2 {
  font-family: 'Outfit', sans-serif;
  font-size: 2.5rem;
  margin-top: 0.5rem;
}

.tag {
  color: var(--accent);
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.tilt-card {
  position: relative;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 3rem 2rem;
  overflow: hidden;
  transition: background 0.3s, border-color 0.3s;
}

.tilt-card:hover {
  background: rgba(255, 255, 255, 0.04);
  border-color: rgba(var(--accent-rgb), 0.3);
}

.card-inner {
  position: relative;
  z-index: 2;
}

.card-tag {
  color: var(--accent);
  font-size: 0.75rem;
}

.tilt-card h3 {
  font-family: 'Outfit', sans-serif;
  font-size: 1.5rem;
  margin: 1rem 0;
}

.tilt-card p {
  color: var(--gray);
  font-size: 0.95rem;
  line-height: 1.6;
}

/* Card Glow Hover Overlay */
.card-glow {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(800px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(var(--accent-rgb), 0.06), transparent 40%);
  z-index: 1;
  opacity: 0;
  transition: opacity 0.5s;
}

.tilt-card:hover .card-glow {
  opacity: 1;
}

/* Footer */
.footer {
  padding: 6rem 0;
  text-align: center;
}

.footer-title {
  font-family: 'Outfit', sans-serif;
  font-size: clamp(2rem, 5vw, 4rem);
  font-weight: 800;
  margin-bottom: 2rem;
  opacity: 0.2;
}
`,
    js: `// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// 1. Initialize Lenis Smooth Scroll
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Link GSAP to Lenis RAF
lenis.on('scroll', ScrollTrigger.update);

// 2. Hero Title Load Animation
gsap.from('.hero-content h1', {
  opacity: 0,
  y: 50,
  duration: 1.5,
  ease: 'power4.out',
  delay: 0.2
});

gsap.from('.hero-content p, .scroll-indicator', {
  opacity: 0,
  y: 20,
  duration: 1.2,
  ease: 'power3.out',
  delay: 0.6
});

// 3. Pinned Split Screen Mask Reveal
const revealSection = document.getElementById('reveal-section');
if (revealSection) {
  const images = gsap.utils.toArray('.panel-image');
  const textBlocks = gsap.utils.toArray('.content-block');

  // Pin section and handle slide reveal
  const scrollTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: revealSection,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        // Find active block index based on scroll progress
        const progress = self.progress;
        let activeIndex = 0;
        if (progress > 0.33 && progress <= 0.66) {
          activeIndex = 1;
        } else if (progress > 0.66) {
          activeIndex = 2;
        }
        
        images.forEach((img, idx) => {
          if (idx === activeIndex) {
            img.classList.add('active');
          } else {
            img.classList.remove('active');
          }
        });
      }
    }
  });

  // Stagger image zooms on reveal entry
  images.forEach((img, idx) => {
    gsap.fromTo(img, 
      { scale: 1.15 },
      { 
        scale: 1, 
        scrollTrigger: {
          trigger: textBlocks[idx],
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );
  });
}

// 4. Staggered Cards Reveal
gsap.from('.tilt-card', {
  opacity: 0,
  y: 60,
  stagger: 0.15,
  duration: 1,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.cards-grid',
    start: 'top 80%',
    toggleActions: 'play none none reverse'
  }
});

// 5. Interactive Cards Glow Tracker
const cards = document.querySelectorAll('.tilt-card');
cards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty('--mouse-x', \`\${x}px\`);
    card.style.setProperty('--mouse-y', \`\${y}px\`);

    // Subtle 3D tilt calculations
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (centerY - y) / 15;
    const rotateY = (x - centerX) / 15;

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      scale: 1.02,
      duration: 0.3,
      ease: 'power2.out'
    });
  });

  card.addEventListener('mouseleave', () => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.5,
      ease: 'power3.out'
    });
  });
});
`
  },
  {
    id: 'liquid-glass-showcase',
    name: 'Liquid Glass Landing Page',
    description: 'Beautiful frosted layout with background morphing shapes, custom SVG displacement map filters, and interactive glass buttons.',
    html: `<div class="glass-bg-container">
  <!-- Glowing Background Orbs -->
  <div class="blur-orb orb-1"></div>
  <div class="blur-orb orb-2"></div>
  <div class="blur-orb orb-3"></div>

  <!-- SVG Liquid Glass Distortion Filter -->
  <svg class="svg-filters" style="position: absolute; width: 0; height: 0;">
    <defs>
      <filter id="liquid-glass-refract" x="-20%" y="-20%" width="140%" height="140%">
        <!-- Base Blur -->
        <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
        <!-- Turbulence Map for Glass Gradients -->
        <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
        <feDisplacementMap in="blur" in2="noise" scale="25" xChannelSelector="R" yChannelSelector="G" result="displacement" />
        <!-- Lighting Effects for Highlights -->
        <feSpecularLighting in="displacement" specularExponent="40" specularConstant="1.2" surfaceScale="5" lighting-color="#5ef3ff" result="specular">
          <feDistantLight azimuth="225" elevation="60" />
        </feSpecularLighting>
        <!-- Blend layers -->
        <feBlend in="SourceGraphic" in2="specular" mode="screen" />
      </filter>
    </defs>
  </svg>

  <main class="glass-app">
    <!-- Navbar -->
    <nav class="navbar glass-card">
      <div class="logo font-mono">LUMINA.GLASS</div>
      <div class="nav-links">
        <a href="#" class="active">Refraction</a>
        <a href="#">WebGL</a>
        <a href="#">Houdini</a>
      </div>
      <button class="glass-btn hover-draw"><span>LAUNCH</span></button>
    </nav>

    <!-- Main Content -->
    <div class="main-content">
      <div class="hero-text glass-card">
        <span class="tag font-mono">WWDC26 UI PARADIGM</span>
        <h1>LIQUID GLASS</h1>
        <p>A native layout leveraging inline SVG filter pipelines and CSS composite blending to recreate realistic macOS glass refraction directly in the DOM, maintaining perfect accessibility and SEO indexing.</p>
        <div class="action-row">
          <button class="primary-btn">Explore Physics</button>
          <button class="glass-btn">Documentation</button>
        </div>
      </div>

      <!-- Feature Card Showcase -->
      <div class="sidebar-cards">
        <div class="showcase-card glass-card">
          <div class="icon-wrap">💎</div>
          <h3>Crystalline Refraction</h3>
          <p>Utilizing <code>feDisplacementMap</code> offset parameters to warp underlying background matrices.</p>
        </div>
        <div class="showcase-card glass-card">
          <div class="icon-wrap">⚡</div>
          <h3>Zero-latency Paint</h3>
          <p>Optimized with CSS containment blocks and <code>will-change: transform</code> promoting layer isolation.</p>
        </div>
      </div>
    </div>
  </main>
</div>`,
    css: `@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

:root {
  --bg-dark: #07070a;
  --glass-color: rgba(255, 255, 255, 0.03);
  --glass-border: rgba(255, 255, 255, 0.08);
  --accent: #5ef3ff;
  --accent-secondary: #f43f5e;
  --accent-purple: #a855f7;
  --text-primary: #ffffff;
  --text-secondary: #94a3b8;
}

body {
  margin: 0;
  background-color: var(--bg-dark);
  font-family: 'Outfit', sans-serif;
  color: var(--text-primary);
  overflow: hidden;
  height: 100vh;
}

.font-mono {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  letter-spacing: 0.05em;
}

/* Background container with blurs */
.glass-bg-container {
  position: relative;
  width: 100%;
  height: 100vh;
  background: radial-gradient(circle at 80% 20%, #1e1b4b 0%, var(--bg-dark) 100%);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.blur-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  opacity: 0.6;
  z-index: 1;
}

.orb-1 {
  width: 400px;
  height: 400px;
  background: var(--accent);
  top: 15%;
  left: 20%;
}

.orb-2 {
  width: 500px;
  height: 500px;
  background: var(--accent-purple);
  bottom: 10%;
  right: 15%;
}

.orb-3 {
  width: 350px;
  height: 350px;
  background: var(--accent-secondary);
  top: 50%;
  left: 60%;
}

/* App Layer */
.glass-app {
  position: relative;
  z-index: 10;
  width: 90%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

/* Glass Card styling */
.glass-card {
  background: var(--glass-color);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--glass-border);
  border-radius: 20px;
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
}

/* Navbar */
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.2rem 2.5rem;
}

.logo {
  font-weight: 700;
  color: #fff;
  letter-spacing: 0.1em;
}

.nav-links {
  display: flex;
  gap: 2.5rem;
}

.nav-links a {
  color: var(--text-secondary);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s;
}

.nav-links a:hover, .nav-links a.active {
  color: var(--accent);
}

/* Main Layout Grid */
.main-content {
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 2rem;
}

.hero-text {
  padding: 4.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.tag {
  color: var(--accent);
  margin-bottom: 1rem;
}

.hero-text h1 {
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  font-weight: 700;
  margin: 0 0 1.5rem 0;
  line-height: 1.1;
  background: linear-gradient(135deg, #fff 40%, var(--accent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-text p {
  color: var(--text-secondary);
  font-size: 1.15rem;
  line-height: 1.6;
  margin-bottom: 2.5rem;
}

.action-row {
  display: flex;
  gap: 1.5rem;
}

/* Sidebar grid cards */
.sidebar-cards {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.showcase-card {
  padding: 2.5rem;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s;
}

.showcase-card:hover {
  transform: translateY(-5px);
  border-color: rgba(94, 243, 255, 0.25);
}

.icon-wrap {
  font-size: 2rem;
  margin-bottom: 1.2rem;
}

.showcase-card h3 {
  margin: 0 0 0.8rem 0;
  font-size: 1.4rem;
}

.showcase-card p {
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.5;
  margin: 0;
}

.showcase-card code {
  font-family: 'JetBrains Mono', monospace;
  background: rgba(0, 0, 0, 0.3);
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  color: var(--accent);
}

/* Custom Buttons styling */
.primary-btn {
  background: linear-gradient(135deg, var(--accent) 0%, var(--accent-purple) 100%);
  color: #07070a;
  border: none;
  font-family: 'Outfit', sans-serif;
  font-weight: 600;
  padding: 1rem 2rem;
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(94, 243, 255, 0.3);
  transition: transform 0.2s, box-shadow 0.2s;
}

.primary-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 25px rgba(94, 243, 255, 0.45);
}

.glass-btn {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--glass-border);
  color: #fff;
  font-family: 'Outfit', sans-serif;
  font-weight: 500;
  padding: 1rem 2rem;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.3s, border-color 0.3s;
}

.glass-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: var(--accent);
}
`,
    js: `// Load morphing background elements via GSAP
gsap.to('.orb-1', {
  x: '150px',
  y: '-100px',
  scale: 1.2,
  duration: 15,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut'
});

gsap.to('.orb-2', {
  x: '-200px',
  y: '120px',
  scale: 0.8,
  duration: 20,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut',
  delay: 2
});

gsap.to('.orb-3', {
  x: '80px',
  y: '-150px',
  scale: 1.1,
  duration: 18,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut',
  delay: 4
});

// App entrance animations
const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.2 } });

tl.from('.navbar', {
  opacity: 0,
  y: -30,
  delay: 0.2
})
.from('.hero-text', {
  opacity: 0,
  x: -50,
  duration: 1.5
}, '-=0.8')
.from('.showcase-card', {
  opacity: 0,
  y: 40,
  stagger: 0.2,
  duration: 1.2
}, '-=1.2');

// Interactive 3D Cursor Tilt for Showcase cards
const glassCards = document.querySelectorAll('.showcase-card, .hero-text');
glassCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Subtle 3D rotation
    const rotateX = (centerY - y) / 30;
    const rotateY = (x - centerX) / 30;

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      scale: 1.015,
      duration: 0.4,
      ease: 'power2.out',
      overwrite: 'auto'
    });
  });

  card.addEventListener('mouseleave', () => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.6,
      ease: 'power3.out',
      overwrite: 'auto'
    });
  });
});
`
  },
  {
    id: 'volt-hypercar',
    name: 'VOLT Motion-Maximal (Astro)',
    description: 'A style stress test featuring smooth Lenis/GSAP scroll, Three.js WebGL background, preloader, horizontal scroll, scrollytelling, card stacking, Flip transitions, drawing SVGs, typewriter tagline, magnetic hovers, and stepped sequence animations.',
    html: `<!-- Page.astro -->
<div class="preloader" id="js-preloader">
  <div class="preloader-bg"></div>
  <div class="preloader-content">
    <h1 class="preloader-title font-mono">VOLT HYPERCARS</h1>
    <div class="shimmer-bar"></div>
  </div>
</div>

<div class="custom-cursor" id="js-cursor">
  <div class="cursor-inner"></div>
</div>

<div id="scroll-wrapper">
  
  <Scene />

  <section class="hero-section">
    <div class="container">
      <div class="hero-header">
        <span class="tag font-mono">VOLT // ELECTRIC HYPERCAR</span>
        <h1 class="hero-title">STRESS TESTING THE FUTURES</h1>
        <p class="hero-tagline" id="js-typewriter">INITIALIZING PERFORMANCE SEQUENCES...</p>
      </div>
      
      <div class="svg-container">
        <svg viewBox="0 0 1000 200" class="draw-svg">
          <path id="js-svg-path" d="M 50 100 Q 250 50, 500 100 T 950 100" fill="none" stroke="#5ef3ff" stroke-width="2" />
        </svg>
      </div>

      <div class="motion-path-orb" id="js-motion-orb"></div>
    </div>
  </section>

  <section class="parallax-section" id="js-parallax-sec">
    <div class="parallax-bg" style="background-image: url('https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1800')"></div>
    <div class="parallax-overlay"></div>
    <div class="container relative z-10">
      <div class="panel-content" id="js-parallax-text">
        <span class="tag font-mono">01 // VOLTAGE OVERLOAD</span>
        <h2>1,984 HORSEPOWER. ZERO EMISSIONS.</h2>
        <p>A multi-motor vectoring chassis generating extreme downforce via active aerodynamics.</p>
      </div>
    </div>
  </section>

  <section class="horizontal-section" id="js-horizontal-sec">
    <div class="horizontal-wrapper">
      <div class="horizontal-panels" id="js-horizontal-panels">
        <div class="panel panel-1" style="background-image: linear-gradient(to right, rgba(3,3,3,0.9) 30%, rgba(3,3,3,0.25) 100%), url('https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1200')">
          <h2>01 / CHASSIS</h2>
          <p>Carbon monocoque shell balancing structural rigidity and featherlight dynamics.</p>
        </div>
        <div class="panel panel-2" style="background-image: linear-gradient(to right, rgba(3,3,3,0.9) 30%, rgba(3,3,3,0.25) 100%), url('https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200')">
          <h2>02 / PROPULSION</h2>
          <p>Four independent axial-flux motors producing instantaneous torque distribution.</p>
        </div>
        <div class="panel panel-3" style="background-image: linear-gradient(to right, rgba(3,3,3,0.9) 30%, rgba(3,3,3,0.25) 100%), url('https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=80&w=1200')">
          <h2>03 / AERODYNAMICS</h2>
          <p>Active ventral Venturi tunnels sucking the hypercar to the tarmac on cornering.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="horizontal-transition-sec">
    <div class="transition-image-wrap">
      <div class="transition-image" style="background-image: url('https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=1800')"></div>
    </div>
    <div class="transition-overlay"></div>
    <div class="container relative z-10 text-center">
      <span class="tag font-mono">02 // KINETIC BREAKTHROUGH</span>
      <h2 class="transition-title">UNLEASH THE FUTURES</h2>
    </div>
  </section>

  <section class="scrolly-section" id="js-scrolly-sec">
    <div class="scrolly-visual">
      <div class="visual-state active" data-state="1">
        <div class="wireframe-car"></div>
      </div>
      <div class="visual-state" data-state="2">
        <div class="aerodynamic-vectors"></div>
      </div>
      <div class="visual-state" data-state="3">
        <div class="thermal-signature"></div>
      </div>
    </div>
    <div class="scrolly-content">
      <div class="scrolly-step" data-step="1">
        <span class="tag font-mono">STEP 01</span>
        <h3>VOLT Monocoque Setup</h3>
        <p>Crafted from aerospace-grade carbon fiber prepreg autoclaved under 6 bar pressure.</p>
      </div>
      <div class="scrolly-step" data-step="2">
        <h3>Vectoring Airflows</h3>
        <p>Dual active wings modulate drag coefficient dynamically between 0.22 and 0.45.</p>
      </div>
      <div class="scrolly-step" data-step="3">
        <h3>Thermal Management</h3>
        <p>Sub-zero coolant loop circulating liquid helium around solid-state battery cells.</p>
      </div>
    </div>
  </section>

  <section class="stacked-section" id="js-stacked-sec">
    <div class="container">
      <h2 class="section-title">ENGINEERING NON-NEGOTIABLES</h2>
      <div class="cards-stack">
        <Card title="Solid State Cells" desc="Delivering 500 Wh/kg energy density with 5-minute ultra-charge cycles." tag="ENERGY" accent="#5ef3ff" />
        <Card title="Axial Motor Hubs" desc="Generating 4.5 kW per kilogram of motor mass with 98% powertrain efficiency." tag="POWERTRAIN" accent="#a855f7" />
        <Card title="Neural Vectoring" desc="Evaluating wheel slip at 20,000 Hertz to modulate torque distribution before loss of traction." tag="SOFTWARE" accent="#f43f5e" />
      </div>
    </div>
  </section>

  <section class="flip-section">
    <div class="container">
      <div class="section-header">
        <span class="tag font-mono">INTERACTION LAB</span>
        <h2>FLIP ENGINE SPECS</h2>
      </div>
      
      <div class="flip-grid" id="js-flip-grid">
        <div class="flip-item active" data-id="1">
          <div class="flip-card-inner">
            <span class="tag font-mono">BATTERY</span>
            <h3>800V Architecture</h3>
            <p class="desc">Solid-state cells operating at elevated voltage thresholds.</p>
          </div>
        </div>
        <div class="flip-item" data-id="2">
          <div class="flip-card-inner">
            <span class="tag font-mono">SUSPENSION</span>
            <h3>Pushrod Dampers</h3>
            <p class="desc">Double-wishbone system with active magnetorheological valves.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="stepped-section">
    <div class="container text-center">
      <h2 class="section-title">Stepped Sequence</h2>
      <div class="stepped-frame" id="js-stepped-frame">
        <div class="stepped-sprite"></div>
      </div>
      <div class="btn-wrap">
        <button class="magnetic-btn" id="js-magnetic-btn">
          <span>SECURE RECREATION SLOT</span>
        </button>
      </div>
    </div>
  </section>

  <footer class="footer">
    <div class="container">
      <h2 class="footer-title">VOLTAGE OVERLOADED</h2>
      <p class="font-mono">© 2026 VOLT MOTORWORKS. STYLE STRESS TEST COMPLETED.</p>
    </div>
  </footer>

</div>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&family=JetBrains+Mono:wght@400;700&display=swap');

  :root {
    --bg: #030303;
    --text: #ffffff;
    --accent: #5ef3ff;
    --border: rgba(255, 255, 255, 0.08);
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'Outfit', sans-serif;
    margin: 0;
    overflow-x: hidden;
  }

  .font-mono {
    font-family: 'JetBrains Mono', monospace;
  }

  .container {
    width: 90%;
    max-width: 1200px;
    margin: 0 auto;
    position: relative;
  }

  .text-center {
    text-align: center;
  }

  .tag {
    color: var(--accent);
    font-size: 0.8rem;
    letter-spacing: 0.15em;
  }

  .preloader {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
  }

  .preloader-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: #050508;
    transform-origin: top;
  }

  .preloader-content {
    position: relative;
    z-index: 10;
    text-align: center;
  }

  .preloader-title {
    font-size: 2rem;
    font-weight: 800;
    letter-spacing: 0.2em;
    color: #fff;
    margin-bottom: 1rem;
    overflow: hidden;
  }

  .shimmer-bar {
    width: 200px;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--accent), transparent);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite linear;
  }

  @keyframes shimmer {
    0% { background-position: -150% 0; }
    100% { background-position: 150% 0; }
  }

  .custom-cursor {
    position: fixed;
    top: 0;
    left: 0;
    width: 20px;
    height: 20px;
    border: 1px solid var(--accent);
    border-radius: 50%;
    pointer-events: none;
    z-index: 99999;
    transform: translate(-50%, -50%);
    transition: width 0.3s, height 0.3s, background-color 0.3s;
  }

  .cursor-inner {
    width: 4px;
    height: 4px;
    background: var(--accent);
    border-radius: 50%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

  .hero-section {
    min-height: 100vh;
    padding: 12rem 0 6rem 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    border-bottom: 1px solid var(--border);
  }

  .hero-title {
    font-size: clamp(3rem, 10vw, 7.5rem);
    font-weight: 800;
    line-height: 0.95;
    letter-spacing: -0.04em;
    margin: 1.5rem 0;
  }

  .hero-tagline {
    font-family: 'JetBrains Mono', monospace;
    color: var(--accent);
    font-size: 1.1rem;
    letter-spacing: 0.05em;
  }

  .svg-container {
    margin-top: 4rem;
    width: 100%;
    height: 200px;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.01);
    position: relative;
    overflow: hidden;
  }

  .draw-svg {
    width: 100%;
    height: 100%;
  }

  .motion-path-orb {
    width: 24px;
    height: 24px;
    background: var(--accent);
    border-radius: 50%;
    position: absolute;
    box-shadow: 0 0 15px var(--accent);
    pointer-events: none;
    top: 0;
    left: 0;
  }

  .parallax-section {
    position: relative;
    height: 100vh;
    overflow: hidden;
    display: flex;
    align-items: center;
    border-bottom: 1px solid var(--border);
  }

  .parallax-bg {
    position: absolute;
    top: -20%;
    left: 0;
    width: 100%;
    height: 140%;
    background-size: cover;
    background-position: center;
    transform: translateY(0);
    will-change: transform;
  }

  .parallax-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(to bottom, rgba(3,3,3,0.8), rgba(3,3,3,0.3) 50%, rgba(3,3,3,0.9));
    z-index: 1;
  }

  .panel-content {
    max-width: 600px;
  }

  .panel-content h2 {
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 800;
    margin: 1rem 0;
  }

  .horizontal-section {
    height: 100vh;
    position: relative;
    border-bottom: 1px solid var(--border);
  }

  .horizontal-wrapper {
    position: sticky;
    top: 0;
    height: 100vh;
    overflow: hidden;
    display: flex;
    align-items: center;
  }

  .horizontal-panels {
    display: flex;
    width: 300vw;
    height: 100%;
  }

  .panel {
    width: 100vw;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 0 10%;
    box-sizing: border-box;
  }

  .panel h2 {
    font-size: 4rem;
    font-weight: 800;
    color: var(--accent);
    margin-bottom: 1.5rem;
  }

  .panel p {
    font-size: 1.3rem;
    color: #94a3b8;
    max-width: 600px;
  }

  .horizontal-transition-sec {
    position: relative;
    height: 100vh;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    border-bottom: 1px solid var(--border);
  }

  .transition-image-wrap {
    position: absolute;
    top: -30%;
    left: 0;
    width: 100%;
    height: 160%;
    z-index: 1;
  }

  .transition-image {
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
    opacity: 0.65;
  }

  .transition-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at center, rgba(3, 3, 3, 0.3) 0%, rgba(3, 3, 3, 0.95) 100%);
    z-index: 2;
  }

  .transition-title {
    font-size: clamp(3rem, 8vw, 6rem);
    font-weight: 800;
    letter-spacing: -0.02em;
    margin-top: 1rem;
    color: #ffffff;
  }

  .scrolly-section {
    display: flex;
    position: relative;
    border-bottom: 1px solid var(--border);
  }

  .scrolly-visual {
    width: 50%;
    height: 100vh;
    position: sticky;
    top: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-right: 1px solid var(--border);
  }

  .visual-state {
    position: absolute;
    opacity: 0;
    transition: opacity 0.5s ease;
    width: 70%;
    height: 50%;
    border-radius: 16px;
    border: 1px solid rgba(94, 243, 255, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.01);
  }

  .visual-state.active {
    opacity: 1;
  }

  .wireframe-car {
    width: 100%;
    height: 100%;
    background: repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(94, 243, 255, 0.05) 10px, rgba(94, 243, 255, 0.05) 20px);
  }

  .aerodynamic-vectors {
    width: 80%;
    height: 80%;
    background: radial-gradient(circle at center, rgba(168, 85, 247, 0.2) 0%, transparent 70%);
  }

  .thermal-signature {
    width: 80%;
    height: 80%;
    background: radial-gradient(circle at center, rgba(244, 63, 94, 0.2) 0%, transparent 70%);
  }

  .scrolly-content {
    width: 50%;
    padding-left: 5%;
  }

  .scrolly-step {
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-right: 20%;
    box-sizing: border-box;
  }

  .scrolly-step h3 {
    font-size: 2.5rem;
    font-weight: 800;
    margin: 1rem 0;
  }

  .scrolly-step p {
    color: #94a3b8;
    line-height: 1.6;
  }

  .stacked-section {
    padding: 8rem 0;
    border-bottom: 1px solid var(--border);
  }

  .section-title {
    font-size: 3rem;
    font-weight: 800;
    margin-bottom: 4rem;
    text-align: center;
  }

  .cards-stack {
    display: flex;
    flex-direction: column;
    gap: 3vh;
    max-width: 800px;
    margin: 0 auto;
  }

  .flip-section {
    padding: 8rem 0;
    border-bottom: 1px solid var(--border);
  }

  .flip-grid {
    display: flex;
    gap: 2rem;
    margin-top: 4rem;
  }

  .flip-item {
    flex: 1;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 3rem 2rem;
    cursor: pointer;
    transition: background 0.3s;
  }

  .flip-item.active {
    background: rgba(94, 243, 255, 0.05);
    border-color: var(--accent);
  }

  .flip-card-inner h3 {
    font-size: 1.8rem;
    margin: 1rem 0;
  }

  .stepped-section {
    padding: 8rem 0;
    border-bottom: 1px solid var(--border);
  }

  .stepped-frame {
    width: 200px;
    height: 200px;
    border: 1px solid var(--border);
    border-radius: 12px;
    margin: 3rem auto;
    overflow: hidden;
    background: rgba(255,255,255,0.01);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .stepped-sprite {
    width: 80px;
    height: 80px;
    background: var(--accent);
    clip-path: polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%);
  }

  .btn-wrap {
    margin-top: 2rem;
  }

  .magnetic-btn {
    background: transparent;
    border: 1px solid var(--accent);
    color: var(--accent);
    padding: 1.2rem 3rem;
    border-radius: 50px;
    font-size: 1rem;
    font-weight: 700;
    cursor: pointer;
    display: inline-block;
    transition: box-shadow 0.3s;
    box-shadow: 0 0 10px rgba(94, 243, 255, 0.1);
  }

  .magnetic-btn:hover {
    background: var(--accent);
    color: #000;
    box-shadow: 0 0 25px rgba(94, 243, 255, 0.4);
  }

  .footer {
    padding: 8rem 0;
    text-align: center;
  }

  .footer-title {
    font-size: 4rem;
    font-weight: 800;
    opacity: 0.15;
  }
</style>`,
    css: `<!-- Card.astro -->
<div class="stacked-card" style="--card-accent: {accent}">
  <div class="card-edge-glow"></div>
  <div class="card-inner-block">
    <span class="card-tag font-mono">{tag}</span>
    <h3>{title}</h3>
    <p>{desc}</p>
  </div>
</div>

<style>
  .stacked-card {
    background: rgba(15, 15, 20, 0.95);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 20px;
    padding: 4rem 3rem;
    position: sticky;
    top: 15vh;
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.8);
    transform-origin: top center;
    backdrop-filter: blur(12px);
    overflow: hidden;
  }

  .card-edge-glow {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, transparent 70%, var(--card-accent) 100%);
    opacity: 0.15;
    pointer-events: none;
  }

  .card-tag {
    color: var(--card-accent);
    font-size: 0.75rem;
    letter-spacing: 0.2em;
    display: block;
    margin-bottom: 1rem;
  }

  .stacked-card h3 {
    font-size: 2.2rem;
    font-weight: 800;
    margin: 0 0 1.5rem 0;
    letter-spacing: -0.02em;
  }

  .stacked-card p {
    color: #94a3b8;
    font-size: 1.1rem;
    line-height: 1.6;
    margin: 0;
  }

  .font-mono {
    font-family: 'JetBrains Mono', monospace;
  }
</style>`,
    js: `<!-- Scene.astro -->
<div class="webgl-container">
  <canvas id="webgl-canvas"></canvas>
  <div class="poster-fallback" id="js-poster-fallback"></div>
</div>

<style>
  .webgl-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    z-index: 0;
    pointer-events: none;
  }

  #webgl-canvas {
    width: 100%;
    height: 100%;
    display: block;
  }

  .poster-fallback {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at center, #0a0a0f 0%, #020204 100%);
    opacity: 1;
    transition: opacity 1s ease;
    z-index: -1;
  }
</style>

<script>
  gsap.registerPlugin(ScrollTrigger, TextPlugin, MotionPathPlugin, Flip);

  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  const cursor = document.getElementById('js-cursor');
  if (cursor && !('ontouchstart' in window)) {
    window.addEventListener('mousemove', (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: 'power2.out'
      });
    });

    document.querySelectorAll('.magnetic-btn, .flip-item').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width = '40px';
        cursor.style.height = '40px';
        cursor.style.backgroundColor = 'rgba(94, 243, 255, 0.1)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.backgroundColor = 'transparent';
      });
    });
  } else if (cursor) {
    cursor.style.display = 'none';
  }

  const preloader = document.getElementById('js-preloader');
  if (preloader) {
    const tl = gsap.timeline({
      onComplete: () => {
        preloader.style.display = 'none';
        ScrollTrigger.refresh();
      }
    });

    tl.to('.shimmer-bar', { opacity: 0, duration: 0.5 })
      .to('.preloader-title', { y: -50, opacity: 0, duration: 0.8, ease: 'power4.in' })
      .to('.preloader-bg', { scaleY: 0, duration: 1, ease: 'expo.inOut' })
      .from('.hero-title', { y: 100, opacity: 0, duration: 1.2, ease: 'power4.out', stagger: 0.15 }, '-=0.5');
  }

  const taglines = [
    "INITIALIZING VOLT PROPULSION SYSTEMS...",
    "EXTRACTING AERODYNAMIC COEFFICIENTS...",
    "MAXIMALIST PERFORMANCE STRESS TEST ACTIVE."
  ];
  let taglineIdx = 0;
  function runTypewriter() {
    gsap.to('#js-typewriter', {
      text: { value: taglines[taglineIdx] },
      duration: 2.5,
      ease: 'none',
      onComplete: () => {
        setTimeout(() => {
          taglineIdx = (taglineIdx + 1) % taglines.length;
          runTypewriter();
        }, 1500);
      }
    });
  }
  runTypewriter();

  const path = document.getElementById('js-svg-path');
  if (path) {
    const pathLength = path.getTotalLength();
    gsap.set(path, { strokeDasharray: pathLength, strokeDashoffset: pathLength });

    gsap.to(path, {
      strokeDashoffset: 0,
      scrollTrigger: {
        trigger: '.svg-container',
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: true
      }
    });

    gsap.to('#js-motion-orb', {
      scrollTrigger: {
        trigger: '.svg-container',
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: true
      },
      motionPath: {
        path: path,
        align: path,
        alignOrigin: [0.5, 0.5]
      }
    });
  }

  gsap.to('.parallax-bg', {
    yPercent: 20,
    ease: 'none',
    scrollTrigger: {
      trigger: '#js-parallax-sec',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });

  gsap.to('.transition-image', {
    yPercent: 30,
    ease: 'none',
    scrollTrigger: {
      trigger: '.horizontal-transition-sec',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });

  const horizSec = document.getElementById('js-horizontal-sec');
  if (horizSec) {
    gsap.to('#js-horizontal-panels', {
      x: '-200vw',
      ease: 'none',
      scrollTrigger: {
        trigger: horizSec,
        pin: true,
        scrub: true,
        start: 'top top',
        end: '+=2000'
      }
    });
  }

  const steps = document.querySelectorAll('.scrolly-step');
  const visuals = document.querySelectorAll('.visual-state');
  steps.forEach((step, idx) => {
    ScrollTrigger.create({
      trigger: step,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: () => switchState(idx + 1),
      onEnterBack: () => switchState(idx + 1)
    });
  });

  function switchState(stateNum) {
    visuals.forEach(vis => {
      if (parseInt(vis.dataset.state) === stateNum) {
        vis.classList.add('active');
      } else {
        vis.classList.remove('active');
      }
    });
  }

  const stackedCards = document.querySelectorAll('.stacked-card');
  stackedCards.forEach((card, index) => {
    if (index > 0) {
      gsap.to(card, {
        scale: 0.95 - (stackedCards.length - index) * 0.02,
        opacity: 0.7,
        scrollTrigger: {
          trigger: stackedCards[index - 1],
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }
  });

  const flipItems = document.querySelectorAll('.flip-item');
  flipItems.forEach(item => {
    item.addEventListener('click', () => {
      const state = Flip.getState('.flip-item');
      flipItems.forEach(el => el.classList.remove('active'));
      item.classList.add('active');
      Flip.from(state, {
        duration: 0.6,
        ease: 'power3.out',
        absolute: true
      });
    });
  });

  gsap.to('.stepped-sprite', {
    rotation: 360,
    borderRadius: '20%',
    ease: 'steps(8)',
    scrollTrigger: {
      trigger: '.stepped-section',
      start: 'top 80%',
      end: 'bottom 20%',
      scrub: true
    }
  });

  const magneticBtn = document.getElementById('js-magnetic-btn');
  if (magneticBtn) {
    magneticBtn.addEventListener('mousemove', (e) => {
      const rect = magneticBtn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(magneticBtn, {
        x: x * 0.4,
        y: y * 0.4,
        duration: 0.2,
        ease: 'power2.out'
      });
    });
    magneticBtn.addEventListener('mouseleave', () => {
      gsap.to(magneticBtn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)'
      });
    });
  }

  let scene, camera, renderer, mesh;
  const canvas = document.getElementById('webgl-canvas');
  const fallback = document.getElementById('js-poster-fallback');
  if (canvas) {
    try {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.z = 8;

      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);

      const geometry = new THREE.IcosahedronGeometry(2, 1);
      const material = new THREE.MeshBasicMaterial({ color: 0x5ef3ff, wireframe: true, transparent: true, opacity: 0.3 });
      mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      if (fallback) fallback.style.opacity = '0';

      function renderLoop() {
        mesh.rotation.y += 0.005;
        renderer.render(scene, camera);
        requestAnimationFrame(renderLoop);
      }
      renderLoop();

      gsap.to(camera.position, {
        z: 4,
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      gsap.to(mesh.rotation, {
        x: Math.PI * 2,
        scrollTrigger: {
          trigger: '.horizontal-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      });

    } catch (e) {
      console.warn("WebGL initialization failed, falling back:", e);
      if (fallback) fallback.style.opacity = '1';
    }
  }

  gsap.matchMedia().add("(prefers-reduced-motion: reduce)", () => {
    lenis.destroy();
    ScrollTrigger.getAll().forEach(t => t.kill(true));
    if (cursor) cursor.style.display = 'none';
  });
</script>`
  }
];
