<script>
  import { onMount } from "svelte";
  import {
    Monitor,
    Smartphone,
    Tablet,
    Terminal,
    Trash2,
    ExternalLink,
  } from "@lucide/svelte";

  export let html = "";
  export let css = "";
  export let js = "";
  export let compileTrigger = 0; // increments to trigger reload

  /**
   * @type {HTMLIFrameElement}
   */
  let iframeEl;
  let viewMode = "desktop"; // 'desktop' | 'tablet' | 'mobile'
  let showLogs = false;
  /**
   * @type {any[]}
   */
  let consoleLogs = [];

  $: if (compileTrigger !== undefined && iframeEl) {
    updateIframe();
  }

  onMount(() => {
    updateIframe();

    // Listen for console logs posted from inside the iframe
    const handleMessage = (
      /** @type {{ data: { source?: any; type?: any; method?: any; arguments?: any; }; }} */ event,
    ) => {
      if (event.data && event.data.source === "lumnistic-iframe") {
        const { type, method, arguments: args } = event.data;
        if (type === "console") {
          // @ts-ignore
          consoleLogs = [
            ...consoleLogs,
            {
              id: Date.now() + Math.random(),
              level: method, // 'log' | 'error' | 'warn'
              text: args.join(" "),
              timestamp: new Date(),
            },
          ];
          // Automatically expand logs panel on errors
          if (method === "error") {
            showLogs = true;
          }
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  });

  function clearLogs() {
    consoleLogs = [];
  }

  function updateIframe() {
    if (!iframeEl) return;

    const styleStart = "<" + "style>";
    const styleEnd = "</" + "style>";
    const scriptStart = "<" + "script>";
    const scriptEnd = "</" + "script>";
    const openScript = "<" + "script";
    const closeScript = "</" + "script>";

    // Astro Compiler Logic:
    // html = Page.astro
    // css = Card.astro
    // js = Scene.astro

    // Helper to split frontmatter and get content/style/script
    function parseAstro(/** @type {string} */ astroContent) {
      let content = astroContent || "";
      // Strip frontmatter (supporting leading whitespace and any characters in between ---)
      content = content.replace(/^\s*---[\s\S]*?---/, "");
      
      // Extract style blocks (matching attributes as well, globally)
      let style = "";
      const styleRegex = new RegExp("<style[^>]*>([\\s\\S]*?)<\\/style>", "gi");
      let styleMatch;
      while ((styleMatch = styleRegex.exec(content)) !== null) {
        style += "\n" + styleMatch[1];
      }
      content = content.replace(styleRegex, "");
      
      // Extract script blocks (matching attributes as well, globally)
      let script = "";
      const scriptRegex = new RegExp("<script[^>]*>([\\s\\S]*?)<\\/script>", "gi");
      let scriptMatch;
      while ((scriptMatch = scriptRegex.exec(content)) !== null) {
        script += "\n" + scriptMatch[1];
      }
      content = content.replace(scriptRegex, "");
      
      return { html: content.trim(), style: style.trim(), script: script.trim() };
    }

    const page = parseAstro(html);     // Page.astro
    const card = parseAstro(css);      // Card.astro
    const scene = parseAstro(js);      // Scene.astro

    // Resolve reusable component tags in page.html
    let compiledHtml = page.html;

    // Helper to extract attributes from a string like: title="VOLT" desc="Electric Hypercar"
    function parseAttributes(/** @type {string} */ attrStr) {
      /** @type {Record<string, string>} */
      const attrs = {};
      const regex = /(\w+)\s*=\s*(?:"([^"]*)"|'([^']*)'|{([^}]+)})/g;
      let match;
      while ((match = regex.exec(attrStr)) !== null) {
        const name = match[1];
        const value = match[2] || match[3] || match[4];
        attrs[name] = value;
      }
      return attrs;
    }

    // Replace <Card ... /> or <Card ...></Card> with compiled Card component
    compiledHtml = compiledHtml.replace(/<Card\s+([^>]*?)(?:\/>|>(?:[\s\S]*?)<\/Card>)/gi, (match, attrStr) => {
      const attrs = parseAttributes(attrStr);
      let cardHtml = card.html;
      // Interpolate braces {propName} and {Astro.props.propName} with values
      Object.keys(attrs).forEach(key => {
        const value = attrs[key];
        cardHtml = cardHtml.replace(new RegExp(`{${key}}`, "g"), value);
        cardHtml = cardHtml.replace(new RegExp(`{Astro\\.props\\.${key}}`, "g"), value);
      });
      // Replace any remaining unpopulated braces with empty string
      cardHtml = cardHtml.replace(/{[a-zA-Z0-9_.]+}/g, "");
      return cardHtml;
    });

    // Replace <Scene ... /> with compiled Scene component
    compiledHtml = compiledHtml.replace(/<Scene\s*[^>]*?(?:\/>|>(?:[\s\S]*?)<\/Scene>)/gi, scene.html);

    // Concatenate styles
    const allStyles = `
      ${page.style}
      ${card.style}
      ${scene.style}
    `;

    // Concatenate scripts
    const allScripts = `
      ${scene.script}
      ${card.script}
      ${page.script}
    `;

    // Build the compiled code
    const srcDocContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Astro Preview</title>
  
  <!-- Lenis CSS Reset -->
  ${styleStart}
    html.lenis, html.lenis body {
      height: auto;
    }
    .lenis-smooth {
      scroll-behavior: auto !important;
    }
    .lenis-smooth [data-lenis-prevent] {
      overscroll-behavior: contain;
    }
  ${styleEnd}

  <!-- Inject compiled Astro CSS -->
  ${styleStart}
    ${allStyles}
  ${styleEnd}

  <!-- Console interceptor script -->
  ${scriptStart}
    (function() {
      const originalConsole = {
        log: console.log,
        error: console.error,
        warn: console.warn
      };

      function sendLog(method, args) {
        window.parent.postMessage({
          source: 'lumnistic-iframe',
          type: 'console',
          method: method,
          arguments: Array.from(args).map(arg => {
            if (typeof arg === 'object') {
              try { return JSON.stringify(arg); } catch(e) { return String(arg); }
            }
            return String(arg);
          })
        }, '*');
      }

      console.log = function() {
        sendLog('log', arguments);
        originalConsole.log.apply(console, arguments);
      };
      console.error = function() {
        sendLog('error', arguments);
        originalConsole.error.apply(console, arguments);
      };
      console.warn = function() {
        sendLog('warn', arguments);
        originalConsole.warn.apply(console, arguments);
      };

      // Catch global unhandled errors
      window.addEventListener('error', function(e) {
        sendLog('error', [e.message + ' at line ' + e.lineno + ':' + e.colno]);
      });
    })();
  ${scriptEnd}

  <!-- THREE.JS CDN -->
  ${openScript} src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js">${closeScript}
  <!-- CDNs for GSAP + Lenis -->
  ${openScript} src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js">${closeScript}
  ${openScript} src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js">${closeScript}
  ${openScript} src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/MotionPathPlugin.min.js">${closeScript}
  ${openScript} src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/TextPlugin.min.js">${closeScript}
  ${openScript} src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/Flip.min.js">${closeScript}
  <!-- Lenis CDN -->
  ${openScript} src="https://unpkg.com/lenis@1.1.13/dist/lenis.min.js">${closeScript}
</head>
<body>
  ${compiledHtml}

  <!-- Inject Compiled Scripts -->
  ${scriptStart}
    (function() {
      function runScripts() {
        try {
          ${allScripts}
        } catch (err) {
          console.error('JS Execution Error: ' + err.message);
        }
      }
      if (document.readyState === 'complete' || document.readyState === 'interactive') {
        runScripts();
      } else {
        window.addEventListener('DOMContentLoaded', runScripts);
      }
    })();
  ${scriptEnd}
</body>
</html>
    `;

    iframeEl.srcdoc = srcDocContent;
  }

  function openExternalPreview() {
    const newWindow = window.open();
    if (newWindow) {
      newWindow.document.write(iframeEl.srcdoc);
      newWindow.document.close();
    }
  }
</script>

<div class="preview-container">
  <!-- Top Bar -->
  <div class="preview-header">
    <div class="header-title">Live Preview</div>

    <!-- Responsive View selectors -->
    <div class="view-selectors">
      <button
        class="selector-btn {viewMode === 'desktop' ? 'active' : ''}"
        onclick={() => (viewMode = "desktop")}
        title="Desktop Mode"
      >
        <Monitor size={14} />
      </button>
      <button
        class="selector-btn {viewMode === 'tablet' ? 'active' : ''}"
        onclick={() => (viewMode = "tablet")}
        title="Tablet Mode"
      >
        <Tablet size={14} />
      </button>
      <button
        class="selector-btn {viewMode === 'mobile' ? 'active' : ''}"
        onclick={() => (viewMode = "mobile")}
        title="Mobile Mode"
      >
        <Smartphone size={14} />
      </button>
    </div>

    <!-- Actions -->
    <div class="preview-actions">
      <button
        class="action-btn"
        onclick={openExternalPreview}
        title="Open in New Tab"
      >
        <ExternalLink size={14} />
      </button>
      <button
        class="action-btn {showLogs ? 'active' : ''}"
        onclick={() => (showLogs = !showLogs)}
        title="Toggle Console Logs"
      >
        <Terminal size={14} />
      </button>
    </div>
  </div>

  <!-- Preview Area -->
  <div class="preview-workspace">
    <div class="iframe-wrapper {viewMode}">
      <iframe
        bind:this={iframeEl}
        title="GSAP Live Preview Sandbox"
        sandbox="allow-scripts allow-same-origin allow-modals"
      ></iframe>
    </div>

    <!-- Console Drawer -->
    {#if showLogs}
      <div class="console-drawer">
        <div class="console-header">
          <div class="console-title font-mono">
            <Terminal size={12} />
            <span>SANDBOX CONSOLE ({(consoleLogs || []).length})</span>
          </div>
          <button class="clear-btn" onclick={clearLogs} title="Clear Logs">
            <Trash2 size={12} />
          </button>
        </div>
        <div class="console-body font-mono">
          {#if !consoleLogs || consoleLogs.length === 0}
            <div class="console-empty">
              Console is clean. No warnings or errors reported.
            </div>
          {:else}
            {#each consoleLogs || [] as log (log.id)}
              <div class="console-line level-{log.level}">
                <span class="log-time"
                  >[{log.timestamp ? log.timestamp.toLocaleTimeString() : ''}]</span
                >
                <span class="log-badge">{log.level ? log.level.toUpperCase() : ''}</span>
                <span class="log-text">{log.text || ''}</span>
              </div>
            {/each}
          {/if}
        </div>
      </div>
    {/if}
  </div>
</div>

<style>
  .preview-container {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #09090b;
    position: relative;
  }

  .preview-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #08080c;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    padding: 0 1rem;
    height: 48px;
    flex-shrink: 0;
  }

  .header-title {
    font-size: 0.85rem;
    font-weight: 600;
    color: #e2e8f0;
  }

  .view-selectors {
    display: flex;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    padding: 0.2rem;
  }

  .selector-btn {
    background: transparent;
    border: none;
    color: #64748b;
    padding: 0.35rem 0.55rem;
    border-radius: 6px;
    cursor: pointer;
    display: flex;
    align-items: center;
    transition: all 0.2s;
  }

  .selector-btn:hover {
    color: #f5f5f7;
  }

  .selector-btn.active {
    background: rgba(255, 255, 255, 0.05);
    color: #5ef3ff;
  }

  .preview-actions {
    display: flex;
    gap: 0.5rem;
  }

  .action-btn {
    background: transparent;
    border: 1px solid rgba(255, 255, 255, 0.08);
    color: #94a3b8;
    padding: 0.4rem;
    border-radius: 6px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
  }

  .action-btn:hover,
  .action-btn.active {
    background: rgba(255, 255, 255, 0.04);
    color: #f5f5f7;
  }

  .action-btn.active {
    border-color: rgba(94, 243, 255, 0.3);
    color: #5ef3ff;
  }

  .preview-workspace {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    padding: 1.5rem;
    position: relative;
    background: radial-gradient(circle at center, #111116 0%, #060608 100%);
  }

  .iframe-wrapper {
    height: 100%;
    width: 100%;
    background: #030303;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 12px;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }

  iframe {
    width: 100%;
    height: 100%;
    border: none;
    background: #030303;
  }

  /* Responsive Width Adjustments */
  .iframe-wrapper.desktop {
    width: 100%;
    height: 100%;
  }

  .iframe-wrapper.tablet {
    width: 768px;
    height: 90%;
    max-width: 100%;
  }

  .iframe-wrapper.mobile {
    width: 375px;
    height: 85%;
    max-width: 100%;
  }

  /* Console Drawer */
  .console-drawer {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 200px;
    background: #08080c;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    flex-direction: column;
    z-index: 100;
  }

  .console-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.5rem 1rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.04);
    background: rgba(255, 255, 255, 0.01);
  }

  .console-title {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.7rem;
    color: #64748b;
    font-weight: 600;
    letter-spacing: 0.05em;
  }

  .clear-btn {
    background: transparent;
    border: none;
    color: #64748b;
    cursor: pointer;
    display: flex;
    align-items: center;
    padding: 0.2rem;
    border-radius: 4px;
    transition: all 0.2s;
  }

  .clear-btn:hover {
    color: #ef4444;
    background: rgba(255, 255, 255, 0.02);
  }

  .console-body {
    flex: 1;
    overflow-y: auto;
    padding: 0.75rem 1rem;
    font-size: 0.75rem;
    line-height: 1.5;
  }

  .console-empty {
    color: #475569;
    text-align: center;
    margin-top: 2rem;
  }

  .console-line {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 0.4rem;
    font-family: "JetBrains Mono", monospace;
    white-space: pre-wrap;
    word-break: break-all;
  }

  .log-time {
    color: #475569;
  }

  .log-badge {
    padding: 0.05rem 0.25rem;
    border-radius: 3px;
    font-size: 0.65rem;
    font-weight: 700;
  }

  .level-log .log-badge {
    background: rgba(14, 165, 233, 0.1);
    color: #38bdf8;
  }

  .level-log .log-text {
    color: #e2e8f0;
  }

  .level-warn .log-badge {
    background: rgba(234, 179, 8, 0.1);
    color: #facc15;
  }

  .level-warn .log-text {
    color: #fef08a;
  }

  .level-error .log-badge {
    background: rgba(239, 68, 68, 0.1);
    color: #f87171;
  }

  .level-error .log-text {
    color: #fca5a5;
  }

  .font-mono {
    font-family: "JetBrains Mono", monospace;
  }
</style>
