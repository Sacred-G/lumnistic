<script>
  import { onMount } from "svelte";
  import {
    Send,
    Sparkles,
    Terminal,
    Settings,
    HelpCircle,
    RefreshCw,
    Globe,
  } from "@lucide/svelte";
  import cinematicWebSkill from "../assets/skills/cinematic-web/SKILL.md?raw";
  import gsapSkill from "../assets/skills/gsap/SKILL.md?raw";

  export let html = "";
  export let css = "";
  export let js = "";
  export let onApplyTemplate = (/** @type {string} */ id) => {}; // callback to apply full template
  export let onCodeInject = (
    /** @type {{ html: string; css: string; js: string; replace?: boolean; }} */ snippet,
  ) => {}; // callback to inject partial code snippet

  let messageInput = "";
  let messages = [
    {
      id: 1,
      sender: "ai",
      text: "Hello! I am Lumina, your GSAP & Lenis layout assistant. I can help you build and refine highly styled, interactive web designs.",
      timestamp: new Date(),
    },
    {
      id: 2,
      sender: "ai",
      text: "Try asking me to: \n- *'Load the Cinematic Portfolio'* template\n- *'Add a Liquid Glass landing page'*\n- *'Initialize Lenis smooth scroll'*\n- *'Add custom 3D card tilt physics'* to the current code",
      timestamp: new Date(),
    },
  ];

  let apiKey = "";
  let apiProvider = "openai"; // 'openai' | 'anthropic'
  let showSettings = false;
  let showCloneModal = false;
  let cloneUrl = "";
  let isCloning = false;
  let cloneStatusText = "";
  let cloneError = "";
  let isGenerating = false;
  let lastResponseId = "";
  /**
   * @type {HTMLDivElement}
   */
  let chatEndEl;

  /**
   * @param {string} id
   */
  function applyTemplate(id) {
    lastResponseId = "";
    onApplyTemplate(id);
  }

  onMount(() => {
    // Load saved settings
    apiKey = localStorage.getItem("lumnistic_api_key") || process.env.OPENAI_API_KEY || "";
    apiProvider = localStorage.getItem("lumnistic_provider") || "openai";
  });

  function saveSettings() {
    localStorage.setItem("lumnistic_api_key", apiKey);
    localStorage.setItem("lumnistic_provider", apiProvider);
    showSettings = false;
    lastResponseId = "";
    addSystemMessage("Settings saved successfully.");
  }

  /**
   * @param {string} text
   */
  function addSystemMessage(text) {
    messages = [
      ...messages,
      {
        id: Date.now(),
        sender: "system",
        text,
        timestamp: new Date(),
      },
    ];
    scrollToBottom();
  }

  function scrollToBottom() {
    setTimeout(() => {
      if (chatEndEl) {
        chatEndEl.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  }

  async function handleSend() {
    if (!messageInput.trim() || isGenerating) return;

    const userText = messageInput.trim();
    messages = [
      ...messages,
      {
        id: Date.now(),
        sender: "user",
        text: userText,
        timestamp: new Date(),
      },
    ];
    messageInput = "";
    scrollToBottom();

    isGenerating = true;

    // Simulate thinking delay or call API
    try {
      if (apiKey) {
        await callRealLLM(userText);
      } else {
        await handleLocalGeneration(userText);
      }
    } catch (err) {
      console.error(err);
      messages = [
        ...messages,
        {
          id: Date.now(),
          sender: "ai",
          // @ts-ignore
          text: `Error generating response: ${err.message}. Please verify your API Key and network connection, or clear the key to use local templates.`,
          timestamp: new Date(),
        },
      ];
    } finally {
      isGenerating = false;
      scrollToBottom();
    }
  }

  // Fallback Rule-based Local Code Generator
  /**
   * @param {string} prompt
   */
  async function handleLocalGeneration(prompt) {
    await new Promise((resolve) => setTimeout(resolve, 1500)); // simulate thinking

    const normalized = prompt.toLowerCase();

    // 1. Full Template triggers
    if (
      normalized.includes("cinematic") ||
      normalized.includes("portfolio") ||
      normalized.includes("archive")
    ) {
      applyTemplate("cinematic-portfolio");
      messages = [
        ...messages,
        {
          id: Date.now(),
          sender: "ai",
          text: "I've loaded the **Cinematic Portfolio** template! It includes smooth scrolling via Lenis, a pinned split-screen reveal section, and 3D card tilt physics. Explore it in the preview panel or edit the HTML, CSS, and JS directly.",
          timestamp: new Date(),
        },
      ];
      return;
    }

    if (
      normalized.includes("liquid") ||
      normalized.includes("glass") ||
      normalized.includes("refraction")
    ) {
      applyTemplate("liquid-glass-showcase");
      messages = [
        ...messages,
        {
          id: Date.now(),
          sender: "ai",
          text: "I've initialized the **Liquid Glass Landing Page** template. This layout incorporates custom SVG displacement maps (`feDisplacementMap`) and specular lighting to model frosted glass refraction in pure CSS, and animate fluid background orbs using GSAP. Check out the refraction effect on hover!",
          timestamp: new Date(),
        },
      ];
      return;
    }

    // 2. Partial injection triggers
    if (normalized.includes("smooth scroll") || normalized.includes("lenis")) {
      const lenisSnippet = {
        html: ``, // no HTML needed, usually runs on window
        css: `/* Smooth Scroll baseline */
html.lenis, html.lenis body {
  height: auto;
}
.lenis-smooth {
  scroll-behavior: auto !important;
}
.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}`,
        js: `// Initialize Lenis smooth scroll
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);`,
      };

      onCodeInject(lenisSnippet);
      messages = [
        ...messages,
        {
          id: Date.now(),
          sender: "ai",
          text: "I've injected **Lenis Smooth Scroll**! I added the baseline styles to the CSS editor and the Lenis initializer loop in the JS editor. Lenis is loaded via CDN in the background.",
          timestamp: new Date(),
        },
      ];
      return;
    }

    if (normalized.includes("tilt") || normalized.includes("3d card")) {
      const tiltSnippet = {
        html: `<div class="tilt-card-wrapper">
  <div class="tilt-card" id="js-tilt-card">
    <div class="card-glow"></div>
    <div class="card-inner">
      <h3>3D Tilt Card</h3>
      <p>Move your cursor over this card to feel the 3D perspective tilt and dynamic glow.</p>
    </div>
  </div>
</div>`,
        css: `.tilt-card-wrapper {
  display: flex;
  justify-content: center;
  padding: 4rem;
}
.tilt-card {
  position: relative;
  width: 320px;
  height: 200px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 2rem;
  overflow: hidden;
  perspective: 1000px;
}
.card-inner {
  position: relative;
  z-index: 2;
  pointer-events: none;
}
.card-glow {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(800px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(94, 243, 255, 0.08), transparent 40%);
  z-index: 1;
}`,
        js: `// 3D Tilt Card Physics
const card = document.getElementById('js-tilt-card');
if (card) {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty('--mouse-x', \`\${x}px\`);
    card.style.setProperty('--mouse-y', \`\${y}px\`);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (centerY - y) / 10;
    const rotateY = (x - centerX) / 10;

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      scale: 1.03,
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
}`,
      };

      onCodeInject(tiltSnippet);
      messages = [
        ...messages,
        {
          id: Date.now(),
          sender: "ai",
          text: "I've injected a **3D Tilt Card**! The HTML contains the structure, the CSS has the hover glow properties, and the JS utilizes GSAP for smooth 3D rotations based on pointer-tracking math.",
          timestamp: new Date(),
        },
      ];
      return;
    }

    if (normalized.includes("button") || normalized.includes("glow")) {
      const buttonSnippet = {
        html: `<div class="button-wrapper">
  <button class="neon-glow-btn">
    <span>GLOWING ACTION</span>
  </button>
</div>`,
        css: `.button-wrapper {
  display: flex;
  justify-content: center;
  padding: 2rem;
}
.neon-glow-btn {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  color: #fff;
  padding: 1rem 2rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s;
}
.neon-glow-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(94, 243, 255, 0.2), transparent);
  transition: 0.5s;
}
.neon-glow-btn:hover {
  border-color: #5ef3ff;
  box-shadow: 0 0 15px rgba(94, 243, 255, 0.4);
  background: rgba(94, 243, 255, 0.05);
}
.neon-glow-btn:hover::before {
  left: 100%;
}`,
        js: `// Button load animation
gsap.from('.neon-glow-btn', {
  scale: 0.8,
  opacity: 0,
  duration: 1,
  ease: 'elastic.out(1, 0.3)'
});`,
      };

      onCodeInject(buttonSnippet);
      messages = [
        ...messages,
        {
          id: Date.now(),
          sender: "ai",
          text: "I've injected a **Glowing Neon Button**! Check the HTML, CSS, and JS editor fields to view how it animates.",
          timestamp: new Date(),
        },
      ];
      return;
    }

    // Default conversational reply
    messages = [
      ...messages,
      {
        id: Date.now(),
        sender: "ai",
        text: "I understood your prompt, but to generate completely custom structures, you can either select a pre-built template from the preset buttons, or enter an **OpenAI API Key** in the settings modal to unlock dynamic code generation. \n\nLet me load the **Cinematic Portfolio** layout for you to start tweaking!",
        timestamp: new Date(),
      },
    ];
    applyTemplate("cinematic-portfolio");
  }

  async function startCloning() {
    if (!cloneUrl.trim() || isCloning) return;
    
    let url = cloneUrl.trim();
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      url = "https://" + url;
    }
    
    isCloning = true;
    cloneError = "";
    cloneStatusText = "Visiting website and fetching document...";

    try {
      const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
      const response = await fetch(proxyUrl);
      if (!response.ok) {
        throw new Error("Failed to fetch page content via CORS proxy.");
      }
      
      const resJson = await response.json();
      const htmlText = resJson.contents;
      
      if (!htmlText) {
        throw new Error("Website returned empty contents. Check if URL is accessible.");
      }
      
      cloneStatusText = "Parsing structure and headings...";
      
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlText, "text/html");
      
      const title = doc.querySelector("title")?.textContent?.trim() || "";
      const metaDesc = doc.querySelector('meta[name="description"]')?.getAttribute("content")?.trim() || "";
      
      const h1s = Array.from(doc.querySelectorAll("h1")).map(el => el.textContent?.trim()).filter(Boolean).slice(0, 5);
      const h2s = Array.from(doc.querySelectorAll("h2")).map(el => el.textContent?.trim()).filter(Boolean).slice(0, 8);
      const h3s = Array.from(doc.querySelectorAll("h3")).map(el => el.textContent?.trim()).filter(Boolean).slice(0, 10);
      
      const navLinks = Array.from(doc.querySelectorAll("nav a, header a")).map(el => el.textContent?.trim()).filter(Boolean).slice(0, 8);
      
      const paragraphs = Array.from(doc.querySelectorAll("p")).map(el => el.textContent?.trim()).filter(Boolean).slice(0, 8);

      cloneStatusText = "Capturing visual snapshot...";
      
      const screenshotUrl = `https://image.thum.io/get/width/1280/crop/800/${url}`;
      
      cloneStatusText = "Prompting Lumina to build page...";
      
      const prompt = `Replicate the branding, design elements, and structure of this website: ${url}
Target Site Details:
- Title: ${title}
- Description: ${metaDesc}
- Screenshot: ${screenshotUrl}
- Main Headings (H1): ${h1s.join(" | ")}
- Section Headings (H2): ${h2s.join(" | ")}
- Sub-headings (H3): ${h3s.join(" | ")}
- Navigation Links: ${navLinks.join(", ")}
- Key Paragraphs/Topic Details: ${paragraphs.join(" \n ")}

Please construct a high-end, responsive single-page recreation of this website. Use the structure and text extracted above as the baseline content, and apply premium, custom GSAP transitions, ScrollTrigger animations, and Lenis smooth scrolling (following the Cinematic Web design principles). Ensure it has beautiful glassmorphism, responsive navigation matching their links, and modern dark styling with vibrant color accents.`;

      showCloneModal = false;
      
      messages = [
        ...messages,
        {
          id: Date.now(),
          sender: "user",
          text: `Please clone/replicate this website: **${url}** (Analyzed title: *${title}*). Screenshot: ![Target Site Screenshot](${screenshotUrl})`,
          timestamp: new Date(),
        },
      ];
      
      cloneUrl = "";
      isGenerating = true;
      scrollToBottom();
      
      try {
        if (apiKey) {
          await callRealLLM(prompt);
        } else {
          await handleLocalGeneration("cinematic");
        }
      } catch (err) {
        console.error(err);
        messages = [
          ...messages,
          {
            id: Date.now(),
            sender: "ai",
            // @ts-ignore
            text: `Error generating response: ${err.message}. Please verify your API Key and network connection.`,
            timestamp: new Date(),
          },
        ];
      } finally {
        isGenerating = false;
        scrollToBottom();
      }
      
    } catch (err) {
      console.error(err);
      // @ts-ignore
      cloneError = err.message || "An error occurred while analyzing the website.";
    } finally {
      isCloning = false;
    }
  }

  // Real LLM Generation Mode
  /**
   * @param {string} prompt
   */
  async function callRealLLM(prompt) {
    const systemPrompt = `You are Lumina, a senior creative front-end developer building award-style, motion-maximal Astro websites.
Your explicit goal is a STYLE STRESS TEST: pack in as much cinematic motion and interaction as possible while keeping the site fully functional. Restraint is the enemy — every section must earn an effect.

You build using modular components. You must output exactly three components in three blocks:
1. Block 1: Page.astro (marked with \`\`\`html)
2. Block 3: Card.astro (marked with \`\`\`css)
3. Block 2: Scene.astro (marked with \`\`\`javascript)

Your output must be a markdown explanation followed by EXACTLY three code blocks using the format:
\`\`\`html
[Page.astro Code]
\`\`\`
\`\`\`css
[Card.astro Code]
\`\`\`
\`\`\`javascript
[Scene.astro Code]
\`\`\`

--- ASTRO COMPONENT STRUCTURES ---
- Page.astro (HTML Block):
  Contains the main page layout, body contents, and the main page style/script blocks (e.g. style and script tags). It should use Card component tags as reusable card components, and a Scene component tag to place the Three.js canvas.
- Card.astro (CSS Block):
  Contains the reusable card component. Include its template HTML and a style block containing its scoped styles. It can accept props like {title}, {desc}, {tag}, {accent}.
- Scene.astro (JS Block):
  Contains the WebGL/Three.js setup and the main animation scripts. Include a container like a div containing a webgl-canvas canvas element, and a script block with the Three.js renderer loop, GSAP plugins registering, and Lenis smooth scroll initialization.

--- STACK REQUIREMENTS ---
- Smooth scroll: Lenis. Wire it to GSAP ticker:
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => { lenis.raf(time * 1000); });
  gsap.ticker.lagSmoothing(0);
- GSAP with ScrollTrigger, TextPlugin, MotionPathPlugin, Flip, and common helpers. Register every plugin before use.
- Three.js / WebGL for real-time rendered background/hero elements reacting to scroll.

--- REQUIRED EFFECTS (include and label working examples of each): ---
1. Preloader entrance wipe and SplitText headline reveal.
2. Lenis scrolling across the page.
3. Pinned sections (ScrollTrigger pin + scrub).
4. Parallax scroll layers.
5. Scroll reveals (fade/slide in).
6. Phased animations choreographing multiple scroll beats.
7. Full horizontal-scroll section (panels translate on X while pinned).
8. Scrollytelling section changing visuals as narrative steps scroll by.
9. Stacked sticky cards that layer, scale, and dim on scroll.
10. WebGL Three.js scene reacting to scroll camera updates.
11. SplitText animated headlines.
12. Typewriter tagline rotating phrases.
13. DrawSVG simulated path drawing on scroll.
14. MotionPath element following a curved path synced to scroll.
15. Flip layout card-to-detail transitions.
16. Page/route transition wipes.
17. Shimmer skeleton loading screen crossfading to content.
18. Custom morphing cursor.
19. Hover micro-interactions (magnetic buttons, link underline wipes, image reveals).
20. Stepped animation (steps() easing or image sequences).

--- NON-NEGOTIABLE FUNCTIONAL FLOOR ---
- Wrap motion in gsap.matchMedia() for prefers-reduced-motion (disable scroll/scrub and show final states).
- Animate ONLY transform and opacity.
- Cap Three.js pixelRatio at Math.min(window.devicePixelRatio, 2), and provide a non-WebGL fallback.
- Hide custom cursor on touch devices.
- Call ScrollTrigger.refresh() after preloader/canvas settle.

You MUST follow these additional skills and rules:
---
${gsapSkill}
---
---
${cinematicWebSkill}
---

Current Code Context:
Page.astro:
${html}
Card.astro:
${css}
Scene.astro:
${js}
`;

    let responseText = "";

    if (apiProvider === "openai") {
      const requestBody = {
        model: "gpt-5.5",
        input: [
          {
            role: "user",
            content: [
              {
                type: "input_text",
                text: prompt,
              },
            ],
          },
        ],
        instructions: systemPrompt,
        reasoning: {
          effort: "medium",
        },
        previous_response_id: lastResponseId || undefined,
      };

      const res = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(requestBody),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(
          errData.error?.message || "Failed call to OpenAI Responses API",
        );
      }

      const data = await res.json();

      if (data.id) {
        lastResponseId = data.id;
      }

      if (data.output && Array.isArray(data.output)) {
        const assistantMsg = data.output.find(
          (/** @type {any} */ item) =>
            item.type === "message" && item.role === "assistant",
        );
        if (
          assistantMsg &&
          assistantMsg.content &&
          Array.isArray(assistantMsg.content)
        ) {
          responseText = assistantMsg.content
            .filter((/** @type {any} */ c) => c.type === "output_text")
            .map((/** @type {any} */ c) => c.text)
            .join("");
        }
      }

      if (!responseText) {
        throw new Error("No response text returned from OpenAI Responses API");
      }
    } else if (apiProvider === "anthropic") {
      // Anthropic API Call
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "dangerously-allow-html-user-agents": "true",
        },
        body: JSON.stringify({
          model: "claude-3-5-sonnet-20241022",
          system: systemPrompt,
          messages: [{ role: "user", content: prompt }],
          max_tokens: 4000,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error?.message || "Failed call to Claude");
      }

      const data = await res.json();
      responseText = data.content[0].text;
    }

    // Parse the response for HTML, CSS, and JS blocks
    const htmlMatch = responseText.match(/```html\s*([\s\S]*?)```/i);
    const cssMatch = responseText.match(/```css\s*([\s\S]*?)```/i);
    const jsMatch = responseText.match(/```(?:javascript|js)\s*([\s\S]*?)```/i);

    const generatedHtml = htmlMatch ? htmlMatch[1].trim() : html;
    const generatedCss = cssMatch ? cssMatch[1].trim() : css;
    const generatedJs = jsMatch ? jsMatch[1].trim() : js;

    // Remove code blocks from output text to make it readable
    let cleanedText = responseText
      .replace(/```html[\s\S]*?```/gi, "")
      .replace(/```css[\s\S]*?```/gi, "")
      .replace(/```(?:javascript|js)[\s\S]*?```/gi, "")
      .trim();

    onCodeInject({
      html: generatedHtml,
      css: generatedCss,
      js: generatedJs,
      replace: true, // replace entire code since it was generated by LLM
    });

    messages = [
      ...messages,
      {
        id: Date.now(),
        sender: "ai",
        text:
          cleanedText ||
          "I've successfully updated your code based on your prompt. Check the preview panel!",
        timestamp: new Date(),
      },
    ];
  }
</script>

<div class="chat-container">
  <!-- Header -->
  <div class="chat-header">
    <div class="header-title">
      <div class="spark-icon"><Sparkles size={16} /></div>
      <span>Lumina Assistant</span>
    </div>
    <div style="display: flex; gap: 0.5rem;">
      <button class="settings-btn" onclick={() => (showCloneModal = !showCloneModal)} title="Clone Website">
        <Globe size={16} />
      </button>
      <button class="settings-btn" onclick={() => (showSettings = !showSettings)} title="Settings">
        <Settings size={16} />
      </button>
    </div>
  </div>

  <!-- Settings Modal (Glass overlay) -->
  {#if showSettings}
    <div class="settings-overlay">
      <div class="settings-box glass-card">
        <h3>LLM Generator Settings</h3>
        <p class="settings-desc">
          Provide an API Key to enable real-time, smart AI code modifications.
          Otherwise, Lumina uses static code layouts.
        </p>

        <div class="input-group">
          <label for="provider">Provider</label>
          <select id="provider" bind:value={apiProvider}>
            <option value="openai">OpenAI (GPT-5.5)</option>
            <option value="anthropic">Anthropic (Claude 3.5)</option>
          </select>
        </div>

        <div class="input-group">
          <label for="key">API Key</label>
          <input
            type="password"
            id="key"
            bind:value={apiKey}
            placeholder="sk-..."
          />
        </div>

        <div class="settings-actions">
          <button class="btn-cancel" onclick={() => (showSettings = false)}
            >Cancel</button
          >
          <button class="btn-save" onclick={saveSettings}>Save Config</button>
        </div>
      </div>
    </div>
  {/if}

  <!-- Clone Website Modal (Glass overlay) -->
  {#if showCloneModal}
    <div class="settings-overlay">
      <div class="settings-box glass-card">
        <h3>Clone & Replicate Website</h3>
        <p class="settings-desc">
          Lumnistic will visit the URL via a CORS proxy, analyze its headings and structure, capture a real-time screenshot, and prompt Lumina to recreate a matching animated layout with GSAP & Lenis!
        </p>

        <div class="input-group">
          <label for="clone-url">Website URL</label>
          <input
            id="clone-url"
            type="text"
            bind:value={cloneUrl}
            onkeydown={(e) => e.key === "Enter" && startCloning()}
            placeholder="https://example.com"
            disabled={isCloning}
          />
        </div>

        {#if isCloning}
          <div class="clone-status">
            <div class="spinner"></div>
            <span>{cloneStatusText}</span>
          </div>
        {/if}

        {#if cloneError}
          <div class="error-msg">
            {cloneError}
          </div>
        {/if}

        <div class="settings-actions">
          <button class="btn-cancel" onclick={() => (showCloneModal = false)} disabled={isCloning}
            >Cancel</button
          >
          <button class="btn-save" onclick={startCloning} disabled={isCloning || !cloneUrl.trim()}
            >Analyze & Replicate</button
          >
        </div>
      </div>
    </div>
  {/if}

  <!-- Messages -->
  <div class="chat-messages">
    {#each messages as msg}
      {#if msg.sender === "system"}
        <div class="msg-system">
          <span>{msg.text}</span>
        </div>
      {:else}
        <div class="msg-row {msg.sender === 'user' ? 'row-user' : 'row-ai'}">
          <div
            class="msg-bubble {msg.sender === 'user'
              ? 'bubble-user'
              : 'bubble-ai'}"
          >
            <!-- Render simple markdown bold/italic/images -->
            {@html msg.text
              .replace(/!\[(.*?)\]\((.*?)\)/g, '<img src="$2" alt="$1" class="chat-image" />')
              .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
              .replace(/\*(.*?)\*/g, "<em>$1</em>")
              .replace(/`(.*?)`/g, "<code>$1</code>")
              .replace(/\n/g, "<br>")}
          </div>
        </div>
      {/if}
    {/each}

    {#if isGenerating}
      <div class="msg-row row-ai">
        <div class="msg-bubble bubble-ai thinking">
          <div class="dot"></div>
          <div class="dot"></div>
          <div class="dot"></div>
        </div>
      </div>
    {/if}

    <div bind:this={chatEndEl}></div>
  </div>

  <!-- Suggestion Chips -->
  <div class="suggestion-chips">
    <button
      onclick={() => {
        messageInput = "Load the Cinematic Portfolio template";
        handleSend();
      }}>Cinematic Portfolio</button
    >
    <button
      onclick={() => {
        messageInput = "Add a Liquid Glass landing page";
        handleSend();
      }}>Liquid Glass</button
    >
    <button
      onclick={() => {
        messageInput = "Add Lenis smooth scrolling";
        handleSend();
      }}>Add Smooth Scroll</button
    >
    <button
      onclick={() => {
        messageInput = "Add a 3D tilt card";
        handleSend();
      }}>3D Tilt Card</button
    >
  </div>

  <!-- Input Area -->
  <div class="chat-input-area">
    <input
      type="text"
      bind:value={messageInput}
      onkeydown={(e) => e.key === "Enter" && handleSend()}
      placeholder={apiKey
        ? "Ask Lumina to generate code..."
        : "Ask Lumina or click presets..."}
      disabled={isGenerating}
    />
    <button
      class="send-btn"
      onclick={handleSend}
      disabled={!messageInput.trim() || isGenerating}
    >
      <Send size={16} />
    </button>
  </div>
</div>

<style>
  .chat-container {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #09090d;
    border-right: 1px solid rgba(255, 255, 255, 0.06);
    position: relative;
  }

  .chat-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 1.25rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    background: rgba(255, 255, 255, 0.01);
  }

  .header-title {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 600;
    color: #f5f5f7;
    font-size: 0.95rem;
  }

  .spark-icon {
    color: #5ef3ff;
    display: flex;
    align-items: center;
    filter: drop-shadow(0 0 4px rgba(94, 243, 255, 0.4));
  }

  .settings-btn {
    background: transparent;
    border: none;
    color: #94a3b8;
    cursor: pointer;
    display: flex;
    align-items: center;
    padding: 0.35rem;
    border-radius: 6px;
    transition:
      background 0.2s,
      color 0.2s;
  }

  .settings-btn:hover {
    background: rgba(255, 255, 255, 0.04);
    color: #f5f5f7;
  }

  .chat-messages {
    flex: 1;
    overflow-y: auto;
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .msg-row {
    display: flex;
    width: 100%;
  }

  .row-user {
    justify-content: flex-end;
  }

  .row-ai {
    justify-content: flex-start;
  }

  .msg-bubble {
    max-width: 85%;
    padding: 0.85rem 1rem;
    border-radius: 12px;
    font-size: 0.9rem;
    line-height: 1.5;
    word-break: break-word;
  }

  .bubble-user {
    background: #0ea5e9;
    color: #ffffff;
    border-bottom-right-radius: 2px;
  }

  .bubble-ai {
    background: rgba(255, 255, 255, 0.03);
    color: #e2e8f0;
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-bottom-left-radius: 2px;
  }

  :global(.bubble-ai strong) {
    color: #5ef3ff;
  }

  :global(.bubble-ai code) {
    font-family: monospace;
    background: rgba(0, 0, 0, 0.4);
    padding: 0.1rem 0.3rem;
    border-radius: 4px;
    color: #ec4899;
  }

  .msg-system {
    align-self: center;
    font-size: 0.75rem;
    color: #64748b;
    background: rgba(255, 255, 255, 0.02);
    padding: 0.25rem 0.75rem;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.04);
  }

  .thinking {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.6rem 0.8rem;
  }

  .dot {
    width: 6px;
    height: 6px;
    background: #5ef3ff;
    border-radius: 50%;
    animation: bounce 1.4s infinite ease-in-out both;
  }

  .dot:nth-child(1) {
    animation-delay: -0.32s;
  }
  .dot:nth-child(2) {
    animation-delay: -0.16s;
  }

  @keyframes bounce {
    0%,
    80%,
    100% {
      transform: scale(0);
    }
    40% {
      transform: scale(1);
    }
  }

  .suggestion-chips {
    display: flex;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    overflow-x: auto;
    white-space: nowrap;
    border-top: 1px solid rgba(255, 255, 255, 0.04);
    scrollbar-width: none;
  }

  .suggestion-chips::-webkit-scrollbar {
    display: none;
  }

  .suggestion-chips button {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.06);
    color: #94a3b8;
    padding: 0.35rem 0.75rem;
    border-radius: 14px;
    font-size: 0.75rem;
    cursor: pointer;
    transition: all 0.2s;
  }

  .suggestion-chips button:hover {
    background: rgba(94, 243, 255, 0.05);
    border-color: rgba(94, 243, 255, 0.3);
    color: #5ef3ff;
  }

  .chat-input-area {
    display: flex;
    align-items: center;
    padding: 1rem;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
    background: rgba(255, 255, 255, 0.01);
    gap: 0.75rem;
  }

  .chat-input-area input {
    flex: 1;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    padding: 0.75rem 1rem;
    color: #f5f5f7;
    font-size: 0.85rem;
    outline: none;
    transition:
      border-color 0.2s,
      box-shadow 0.2s;
  }

  .chat-input-area input:focus {
    border-color: rgba(94, 243, 255, 0.4);
    box-shadow: 0 0 10px rgba(94, 243, 255, 0.1);
  }

  .send-btn {
    background: #0ea5e9;
    border: none;
    color: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.75rem;
    border-radius: 8px;
    transition:
      background 0.2s,
      opacity 0.2s;
  }

  .send-btn:hover:not(:disabled) {
    background: #0284c7;
  }

  .send-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Settings Panel Overlay */
  .settings-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
    backdrop-filter: blur(4px);
  }

  .settings-box {
    background: #0e0e15;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    padding: 1.5rem;
    width: 100%;
    max-width: 320px;
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
  }

  .settings-box h3 {
    margin: 0;
    font-size: 1.1rem;
    color: #f5f5f7;
  }

  .settings-desc {
    margin: 0;
    font-size: 0.8rem;
    color: #64748b;
    line-height: 1.4;
  }

  .input-group {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .input-group label {
    font-size: 0.75rem;
    color: #94a3b8;
    font-weight: 500;
  }

  .input-group select,
  .input-group input {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 6px;
    padding: 0.5rem 0.75rem;
    color: #f5f5f7;
    outline: none;
    font-size: 0.85rem;
  }

  .input-group select:focus,
  .input-group input:focus {
    border-color: #5ef3ff;
  }

  .settings-actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.75rem;
    margin-top: 0.5rem;
  }

  .btn-cancel {
    background: transparent;
    border: none;
    color: #94a3b8;
    padding: 0.5rem 1rem;
    cursor: pointer;
    font-size: 0.85rem;
  }

  .btn-save {
    background: #5ef3ff;
    color: #000;
    border: none;
    border-radius: 6px;
    padding: 0.5rem 1rem;
    cursor: pointer;
    font-size: 0.85rem;
    font-weight: 600;
    box-shadow: 0 2px 10px rgba(94, 243, 255, 0.25);
  }

  .btn-save:hover {
    background: #3ceeff;
  }

  .clone-status {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem;
    background: rgba(94, 243, 255, 0.05);
    border: 1px solid rgba(94, 243, 255, 0.1);
    border-radius: 8px;
    margin-top: 1rem;
    font-size: 0.85rem;
    color: #5ef3ff;
  }

  .spinner {
    width: 16px;
    height: 16px;
    border: 2px solid rgba(94, 243, 255, 0.2);
    border-top-color: #5ef3ff;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .error-msg {
    margin-top: 1rem;
    padding: 0.75rem;
    background: rgba(239, 68, 68, 0.1);
    border: 1px solid rgba(239, 68, 68, 0.2);
    border-radius: 8px;
    color: #f87171;
    font-size: 0.85rem;
  }

  :global(.chat-image) {
    max-width: 100%;
    max-height: 250px;
    border-radius: 8px;
    margin-top: 0.5rem;
    border: 1px solid rgba(255, 255, 255, 0.15);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    object-fit: cover;
    display: block;
  }
</style>
