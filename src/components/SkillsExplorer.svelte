<script>
  import {
    Search,
    Sparkles,
    Filter,
    Code,
    ExternalLink,
    X,
    Check,
  } from "@lucide/svelte";
  import { skills } from "../lib/skillsData.js";

  export let onInjectSnippet = (
    /** @type {{ html: string; css: string; js: string; }} */ snippet,
  ) => {}; // callback to inject snippet

  let searchQuery = "";
  let selectedFile = "all";
  let selectedDifficulty = "all";
  /**
   * @type {{ title: any; sourceFile: any; difficulty: any; image: any; imageAlt: any; description: any; technologies: any; features: any; authorUrl: any; author: any; id: any; } | null}
   */
  let activeSkillDetail = null;
  /**
   * @type {any}
   */
  let copiedId = null;

  // Unique file sources for filter
  const fileSources = ["all", ...new Set(skills.map((s) => s.sourceFile))];
  const difficulties = ["all", "Beginner", "Intermediate", "Advanced"];

  $: filteredSkills = skills.filter((skill) => {
    const query = searchQuery.toLowerCase();
    const matchesQuery =
      skill.title.toLowerCase().includes(query) ||
      skill.description.toLowerCase().includes(query) ||
      skill.features.some((f) => f.toLowerCase().includes(query)) ||
      skill.technologies.some((t) => t.toLowerCase().includes(query));

    const matchesFile =
      selectedFile === "all" || skill.sourceFile === selectedFile;
    const matchesDiff =
      selectedDifficulty === "all" || skill.difficulty === selectedDifficulty;

    return matchesQuery && matchesFile && matchesDiff;
  });

  // Generate working boilerplate code based on skill details
  /**
   * @param {{ title: any; sourceFile: any; difficulty: any; image: any; imageAlt: any; description: any; technologies: any; features: any; authorUrl: any; author: any; id: any; }} skill
   */
  function getSnippet(skill) {
    const id = skill.id;
    const title = skill.title;

    // Default template generation based on keywords
    if (id.includes("dock")) {
      return {
        html: `<div class="dock-container">
  <div class="dock">
    <div class="dock-item"><span>🚀</span></div>
    <div class="dock-item"><span>📁</span></div>
    <div class="dock-item"><span>💬</span></div>
    <div class="dock-item"><span>⚙️</span></div>
  </div>
</div>`,
        css: `.dock-container {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  height: 200px;
  padding-bottom: 20px;
}
.dock {
  display: flex;
  gap: 12px;
  padding: 10px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  backdrop-filter: blur(10px);
}
.dock-item {
  width: 50px;
  height: 50px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  cursor: pointer;
  transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.dock-item:hover {
  transform: scale(1.3) translateY(-10px);
  background: #5ef3ff;
}`,
        js: `// Dock items pop-in load
gsap.from('.dock-item', {
  scale: 0,
  y: 30,
  stagger: 0.1,
  duration: 0.8,
  ease: 'back.out(1.7)'
});`,
      };
    }

    if (id.includes("marquee") || id.includes("timeline")) {
      return {
        html: `<div class="marquee-section">
  <div class="marquee-track font-mono">
    <div class="marquee-content">${title.toUpperCase()} • ${title.toUpperCase()} • ${title.toUpperCase()} • </div>
  </div>
</div>`,
        css: `.marquee-section {
  overflow: hidden;
  background: #09090d;
  padding: 2rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.marquee-track {
  display: flex;
  width: 200%;
}
.marquee-content {
  font-size: 2.5rem;
  font-weight: 800;
  color: transparent;
  -webkit-text-stroke: 1px rgba(94, 243, 255, 0.4);
  white-space: nowrap;
}`,
        js: `// Infinite marquee scroll linked to ScrollTrigger scroll speed
const marquee = document.querySelector('.marquee-content');
if (marquee) {
  let playhead = 0;
  
  // Base loop
  gsap.to(marquee, {
    xPercent: -50,
    ease: 'none',
    duration: 10,
    repeat: -1
  });
  
  // Accelerate on scroll
  ScrollTrigger.create({
    trigger: '.marquee-section',
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (self) => {
      // self.getVelocity() gets pixel-per-second velocity
      const speed = Math.min(Math.abs(self.getVelocity() / 150), 8);
      gsap.to(gsap.globalTimeline, { timeScale: 1 + speed, duration: 0.5 });
    }
  });
}`,
      };
    }

    if (id.includes("parallax") || id.includes("scroll")) {
      return {
        html: `<div class="parallax-wrap">
  <div class="parallax-bg" style="background-image: url('https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200')"></div>
  <div class="parallax-overlay">
    <h2>${title}</h2>
  </div>
</div>`,
        css: `.parallax-wrap {
  position: relative;
  height: 60vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.parallax-bg {
  position: absolute;
  top: -20%;
  left: 0;
  width: 100%;
  height: 140%;
  background-size: cover;
  background-position: center;
  will-change: transform;
}
.parallax-overlay {
  position: relative;
  z-index: 2;
  text-align: center;
  color: #fff;
  text-shadow: 0 4px 20px rgba(0,0,0,0.6);
}
.parallax-overlay h2 {
  font-size: 3rem;
  font-weight: 700;
}`,
        js: `// Parallax background scroll trigger
gsap.to('.parallax-bg', {
  yPercent: 15,
  ease: 'none',
  scrollTrigger: {
    trigger: '.parallax-wrap',
    start: 'top bottom',
    end: 'bottom top',
    scrub: true
  }
});`,
      };
    }

    // Default Fallback snippet (Glass Card)
    return {
      html: `<div class="skill-card-container">
  <div class="glow-skill-card">
    <h3>${title}</h3>
    <p>${skill.description}</p>
    <div class="glow-chip">${skill.difficulty}</div>
  </div>
</div>`,
      css: `.skill-card-container {
  display: flex;
  justify-content: center;
  padding: 3rem;
}
.glow-skill-card {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 2.5rem;
  max-width: 400px;
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(8px);
}
.glow-chip {
  display: inline-block;
  margin-top: 1rem;
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
  background: rgba(94, 243, 255, 0.1);
  color: #5ef3ff;
  border-radius: 6px;
}`,
      js: `// Glow card reveal entry
gsap.from('.glow-skill-card', {
  opacity: 0,
  scale: 0.9,
  y: 30,
  duration: 1.2,
  ease: 'power3.out'
});`,
    };
  }

  /**
   * @param {{ title: any; sourceFile: any; difficulty: any; image: any; imageAlt: any; description: any; technologies: any; features: any; authorUrl: any; author: any; id: any; }} skill
   */
  function handleInject(skill) {
    const snippet = getSnippet(skill);
    onInjectSnippet(snippet);
    copiedId = skill.id;
    setTimeout(() => (copiedId = null), 2500);
  }
</script>

<div class="explorer-container">
  <!-- Top Bar -->
  <div class="explorer-header">
    <div class="header-title">
      <Sparkles size={16} class="text-glow" />
      <span>GSAP Skills Library ({skills.length})</span>
    </div>
  </div>

  <!-- Search & Filter Controls -->
  <div class="search-section">
    <div class="search-box">
      <Search size={16} class="search-icon" />
      <input
        type="text"
        bind:value={searchQuery}
        placeholder="Search animations, parallax, scroll triggers..."
      />
    </div>

    <div class="filter-row">
      <div class="filter-group">
        <Filter size={12} class="filter-icon" />
        <select bind:value={selectedFile}>
          <option value="all">All Sources</option>
          {#each fileSources.slice(1) as src}
            <option value={src}>{src.replace(".md", "").toUpperCase()}</option>
          {/each}
        </select>
      </div>

      <div class="filter-group">
        <select bind:value={selectedDifficulty}>
          <option value="all">All Difficulties</option>
          {#each difficulties.slice(1) as diff}
            <option value={diff}>{diff}</option>
          {/each}
        </select>
      </div>
    </div>
  </div>

  <!-- Skills Cards Grid -->
  <div class="skills-grid">
    {#each filteredSkills as skill (skill.id)}
      <div
        class="skill-card glass-card"
        role="button"
        tabindex="0"
        onclick={() => (activeSkillDetail = skill)}
        onkeydown={(e) => (e.key === "Enter" || e.key === " ") && (activeSkillDetail = skill)}
      >
        {#if skill.image}
          <div class="card-img" style="background-image: url('{skill.image}')">
            <span class="diff-badge badge-{skill.difficulty.toLowerCase()}"
              >{skill.difficulty}</span
            >
          </div>
        {:else}
          <div class="card-img-placeholder font-mono">
            <span>{skill.title.substring(0, 2).toUpperCase()}</span>
            <span class="diff-badge badge-{skill.difficulty.toLowerCase()}"
              >{skill.difficulty}</span
            >
          </div>
        {/if}
        <div class="card-body">
          <h3>{skill.title}</h3>
          <p>{skill.description.substring(0, 100)}...</p>

          <div class="card-footer font-mono">
            <span>{skill.sourceFile.replace(".md", "")}</span>
            <span>By {skill.author}</span>
          </div>
        </div>
      </div>
    {/each}
  </div>

  <!-- Detail Modal Overlay -->
  {#if activeSkillDetail}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="modal-overlay" onclick={() => (activeSkillDetail = null)}>
      <!-- svelte-ignore a11y_click_events_have_key_events -->
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div class="modal-box glass-card" onclick={(e) => e.stopPropagation()}>
        <button class="modal-close" onclick={() => (activeSkillDetail = null)}>
          <X size={18} />
        </button>

        <div class="modal-content-scroll">
          <h2>{activeSkillDetail.title}</h2>

          <div class="modal-metadata font-mono">
            <span>Source: <code>{activeSkillDetail.sourceFile}</code></span>
            <span
              >Difficulty: <span
                class="diff-badge badge-{activeSkillDetail.difficulty.toLowerCase()}"
                >{activeSkillDetail.difficulty}</span
              ></span
            >
          </div>

          {#if activeSkillDetail.image}
            <img
              class="modal-image"
              src={activeSkillDetail.image}
              alt={activeSkillDetail.imageAlt}
            />
          {/if}

          <div class="section-desc">
            <h4>Description</h4>
            <p>{activeSkillDetail.description}</p>
          </div>

          {#if activeSkillDetail.technologies && activeSkillDetail.technologies.length > 0}
            <div class="chip-section">
              <h4>Technologies</h4>
              <div class="chips-container">
                {#each activeSkillDetail.technologies as tech}
                  <span class="chip-tech">{tech}</span>
                {/each}
              </div>
            </div>
          {/if}

          {#if activeSkillDetail.features && activeSkillDetail.features.length > 0}
            <div class="chip-section">
              <h4>Features</h4>
              <div class="chips-container">
                {#each activeSkillDetail.features as feat}
                  <span class="chip-feat">{feat}</span>
                {/each}
              </div>
            </div>
          {/if}

          <div class="author-credits font-mono">
            <span
              >Code by: <a
                href={activeSkillDetail.authorUrl}
                target="_blank"
                rel="noopener noreferrer"
                >{activeSkillDetail.author} <ExternalLink size={10} /></a
              ></span
            >
          </div>

          <!-- Snippet Injection Option -->
          <div class="snippet-action">
            <button
              class="btn-inject"
              onclick={() => activeSkillDetail && handleInject(activeSkillDetail)}
            >
              {#if copiedId === activeSkillDetail.id}
                <Check size={14} />
                <span>Snippet Injected!</span>
              {:else}
                <Code size={14} />
                <span>Inject Snippet to Canvas</span>
              {/if}
            </button>
          </div>
        </div>
      </div>
    </div>
  {/if}
</div>

<style>
  .explorer-container {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #09090b;
    position: relative;
    overflow: hidden;
  }

  .explorer-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 1.25rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    background: rgba(255, 255, 255, 0.01);
    flex-shrink: 0;
  }

  .header-title {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 600;
    color: #f5f5f7;
    font-size: 0.95rem;
  }

  .text-glow {
    color: #5ef3ff;
    filter: drop-shadow(0 0 4px rgba(94, 243, 255, 0.4));
  }

  .search-section {
    padding: 1rem 1.25rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    background: #0d0d12;
    flex-shrink: 0;
  }

  .search-box {
    position: relative;
    width: 100%;
  }

  .search-icon {
    position: absolute;
    left: 0.75rem;
    top: 50%;
    transform: translateY(-50%);
    color: #475569;
  }

  .search-box input {
    width: 100%;
    box-sizing: border-box;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    padding: 0.6rem 1rem 0.6rem 2.25rem;
    color: #f5f5f7;
    font-size: 0.85rem;
    outline: none;
    transition: all 0.2s;
  }

  .search-box input:focus {
    border-color: #5ef3ff;
    box-shadow: 0 0 10px rgba(94, 243, 255, 0.1);
  }

  .filter-row {
    display: flex;
    gap: 0.75rem;
  }

  .filter-group {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    flex: 1;
  }

  .filter-icon {
    color: #475569;
  }

  .filter-group select {
    width: 100%;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 6px;
    padding: 0.4rem 0.6rem;
    color: #94a3b8;
    outline: none;
    font-size: 0.75rem;
    cursor: pointer;
  }

  .filter-group select:focus {
    border-color: #5ef3ff;
  }

  .skills-grid {
    flex: 1;
    overflow-y: auto;
    padding: 1.25rem;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 1.25rem;
    align-content: start;
  }

  .skill-card {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 12px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    display: flex;
    flex-direction: column;
  }

  .skill-card:hover {
    transform: translateY(-4px);
    border-color: rgba(94, 243, 255, 0.2);
    background: rgba(255, 255, 255, 0.04);
    box-shadow: 0 10px 20px -10px rgba(0, 0, 0, 0.5);
  }

  .card-img {
    height: 120px;
    background-size: cover;
    background-position: center;
    position: relative;
  }

  .card-img-placeholder {
    height: 120px;
    background: radial-gradient(circle at center, #1e1b4b 0%, #060608 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    font-weight: 800;
    color: rgba(94, 243, 255, 0.3);
    position: relative;
  }

  .diff-badge {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    font-size: 0.65rem;
    padding: 0.15rem 0.4rem;
    border-radius: 4px;
    font-weight: 600;
  }

  .badge-beginner {
    background: rgba(16, 185, 129, 0.15);
    color: #10b981;
    border: 1px solid rgba(16, 185, 129, 0.3);
  }

  .badge-intermediate {
    background: rgba(245, 158, 11, 0.15);
    color: #f59e0b;
    border: 1px solid rgba(245, 158, 11, 0.3);
  }

  .badge-advanced {
    background: rgba(239, 68, 68, 0.15);
    color: #ef4444;
    border: 1px solid rgba(239, 68, 68, 0.3);
  }

  .card-body {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .card-body h3 {
    margin: 0 0 0.5rem 0;
    font-size: 0.9rem;
    font-weight: 600;
    color: #f1f5f9;
    line-height: 1.3;
  }

  .card-body p {
    margin: 0;
    font-size: 0.75rem;
    color: #64748b;
    line-height: 1.4;
    flex: 1;
  }

  .card-footer {
    display: flex;
    justify-content: space-between;
    font-size: 0.65rem;
    color: #475569;
    margin-top: 1rem;
    border-top: 1px solid rgba(255, 255, 255, 0.04);
    padding-top: 0.5rem;
  }

  /* Modal Details Overlay */
  .modal-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(4px);
    z-index: 200;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
  }

  .modal-box {
    background: #0c0c10;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    width: 100%;
    max-width: 500px;
    max-height: 90%;
    display: flex;
    flex-direction: column;
    position: relative;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8);
  }

  .modal-close {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: transparent;
    border: none;
    color: #64748b;
    cursor: pointer;
    padding: 0.25rem;
    border-radius: 6px;
    transition: all 0.2s;
    z-index: 10;
  }

  .modal-close:hover {
    color: #f1f5f9;
    background: rgba(255, 255, 255, 0.05);
  }

  .modal-content-scroll {
    overflow-y: auto;
    padding: 2rem;
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .modal-content-scroll h2 {
    margin: 0;
    font-size: 1.4rem;
    color: #fff;
    padding-right: 2rem;
  }

  .modal-metadata {
    display: flex;
    align-items: center;
    gap: 1rem;
    font-size: 0.7rem;
    color: #64748b;
  }

  .modal-metadata code {
    background: rgba(255, 255, 255, 0.03);
    padding: 0.1rem 0.3rem;
    border-radius: 4px;
    color: #e2e8f0;
  }

  .modal-image {
    width: 100%;
    height: 180px;
    object-fit: cover;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .section-desc h4,
  .chip-section h4 {
    margin: 0 0 0.5rem 0;
    font-size: 0.8rem;
    color: #94a3b8;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .section-desc p {
    margin: 0;
    font-size: 0.85rem;
    line-height: 1.5;
    color: #cbd5e1;
  }

  .chips-container {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .chip-tech,
  .chip-feat {
    font-size: 0.7rem;
    padding: 0.2rem 0.5rem;
    border-radius: 6px;
    font-weight: 500;
  }

  .chip-tech {
    background: rgba(236, 72, 153, 0.1);
    color: #f472b6;
    border: 1px solid rgba(236, 72, 153, 0.2);
  }

  .chip-feat {
    background: rgba(14, 165, 233, 0.1);
    color: #38bdf8;
    border: 1px solid rgba(14, 165, 233, 0.2);
  }

  .author-credits {
    font-size: 0.7rem;
    color: #64748b;
    border-top: 1px solid rgba(255, 255, 255, 0.04);
    padding-top: 1rem;
    margin-top: 0.5rem;
  }

  .author-credits a {
    color: #5ef3ff;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
  }

  .author-credits a:hover {
    text-decoration: underline;
  }

  .snippet-action {
    margin-top: 0.5rem;
  }

  .btn-inject {
    width: 100%;
    background: #0ea5e9;
    color: #fff;
    border: none;
    border-radius: 8px;
    padding: 0.75rem 1rem;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    box-shadow: 0 4px 15px rgba(14, 165, 233, 0.2);
    transition: all 0.2s;
  }

  .btn-inject:hover {
    background: #0284c7;
    box-shadow: 0 6px 20px rgba(14, 165, 233, 0.35);
  }

  .font-mono {
    font-family: "JetBrains Mono", monospace;
  }
</style>
