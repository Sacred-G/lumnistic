<script>
  // @ts-nocheck

  import { Play, Clipboard, Trash2, Check, RefreshCw } from "@lucide/svelte";

  export let html = "";
  export let css = "";
  export let js = "";
  export let activeTab = "html"; // 'html' | 'css' | 'js'
  export let onCodeChange = (
    /** @type {string} */ tab,
    /** @type {string} */ val,
  ) => {};
  export let onCompile = () => {};

  let copied = false;
  let autoCompile = true;
  /**
   * @type {number | undefined}
   */
  let autoCompileTimeout;

  // Track lines in each block for line numbers
  $: htmlLines = html.split("\n").length;
  $: cssLines = css.split("\n").length;
  $: jsLines = js.split("\n").length;

  /**
   * @param {string} tab
   * @param {string} value
   */
  function handleInput(tab, value) {
    onCodeChange(tab, value);
    if (autoCompile) {
      clearTimeout(autoCompileTimeout);
      autoCompileTimeout = setTimeout(() => {
        onCompile();
      }, 800);
    }
  }

  function handleCopy() {
    let textToCopy = "";
    if (activeTab === "html") textToCopy = html;
    if (activeTab === "css") textToCopy = css;
    if (activeTab === "js") textToCopy = js;

    navigator.clipboard.writeText(textToCopy);
    copied = true;
    setTimeout(() => (copied = false), 2000);
  }

  function handleClear() {
    if (
      confirm(
        `Are you sure you want to clear the ${activeTab.toUpperCase()} editor?`,
      )
    ) {
      handleInput(activeTab, "");
    }
  }

  // Handle scroll sync between textarea and line numbers
  function handleScroll(e) {
    const textarea = e.target;
    const lineNumbers = textarea.previousElementSibling;
    if (lineNumbers) {
      lineNumbers.scrollTop = textarea.scrollTop;
    }
  }
</script>

<div class="editor-container">
  <!-- Tabs Header -->
  <div class="editor-header">
    <div class="tabs">
      <button
        class="tab-btn {activeTab === 'html' ? 'active' : ''}"
        onclick={() => (activeTab = "html")}
      >
        Page.astro
      </button>
      <button
        class="tab-btn {activeTab === 'css' ? 'active' : ''}"
        onclick={() => (activeTab = "css")}
      >
        Card.astro
      </button>
      <button
        class="tab-btn {activeTab === 'js' ? 'active' : ''}"
        onclick={() => (activeTab = "js")}
      >
        Scene.astro
      </button>
    </div>

    <div class="controls">
      <label class="auto-compile-toggle font-mono">
        <input type="checkbox" bind:checked={autoCompile} />
        <span>Auto-run</span>
      </label>

      <button
        class="action-btn copy-btn"
        onclick={handleCopy}
        title="Copy Code"
      >
        {#if copied}
          <span class="text-success"><Check size={14} /></span>
        {:else}
          <Clipboard size={14} />
        {/if}
      </button>

      <button
        class="action-btn delete-btn"
        onclick={handleClear}
        title="Clear Editor"
      >
        <Trash2 size={14} />
      </button>

      <button class="compile-btn" onclick={onCompile}>
        <Play size={14} />
        <span>Run</span>
      </button>
    </div>
  </div>

  <!-- Workspace Editor Text Area -->
  <div class="editor-workspace">
    {#if activeTab === "html"}
      <div class="editor-wrapper">
        <div class="line-numbers font-mono">
          {#each Array(htmlLines) as _, i}
            <div>{i + 1}</div>
          {/each}
        </div>
        <textarea
          value={html}
          oninput={(e) => handleInput("html", e.target.value)}
          onscroll={handleScroll}
          class="font-mono text-area"
          placeholder="<!-- Page.astro layout and components -->"
          spellcheck="false"
        ></textarea>
      </div>
    {:else if activeTab === "css"}
      <div class="editor-wrapper">
        <div class="line-numbers font-mono">
          {#each Array(cssLines) as _, i}
            <div>{i + 1}</div>
          {/each}
        </div>
        <textarea
          value={css}
          oninput={(e) => handleInput("css", e.target.value)}
          onscroll={handleScroll}
          class="font-mono text-area"
          placeholder="<!-- Card.astro component template & styles -->"
          spellcheck="false"
        ></textarea>
      </div>
    {:else if activeTab === "js"}
      <div class="editor-wrapper">
        <div class="line-numbers font-mono">
          {#each Array(jsLines) as _, i}
            <div>{i + 1}</div>
          {/each}
        </div>
        <textarea
          value={js}
          oninput={(e) => handleInput("js", e.target.value)}
          onscroll={handleScroll}
          class="font-mono text-area"
          placeholder="<!-- Scene.astro WebGL canvas setup & scripts -->"
          spellcheck="false"
        ></textarea>
      </div>
    {/if}
  </div>
</div>

<style>
  .editor-container {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #0d0d12;
    border-right: 1px solid rgba(255, 255, 255, 0.06);
  }

  .editor-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #08080c;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    padding: 0 1rem;
    height: 48px;
    flex-shrink: 0;
  }

  .tabs {
    display: flex;
    gap: 0.25rem;
    height: 100%;
    align-items: flex-end;
  }

  .tab-btn {
    background: transparent;
    border: none;
    border-bottom: 2px solid transparent;
    color: #64748b;
    padding: 0.5rem 1rem;
    font-size: 0.85rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    height: calc(100% - 2px);
    display: flex;
    align-items: center;
  }

  .tab-btn:hover {
    color: #e2e8f0;
  }

  .tab-btn.active {
    color: #5ef3ff;
    border-bottom-color: #5ef3ff;
    background: rgba(255, 255, 255, 0.02);
  }

  .controls {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .auto-compile-toggle {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.75rem;
    color: #64748b;
    cursor: pointer;
  }

  .auto-compile-toggle input {
    cursor: pointer;
    accent-color: #5ef3ff;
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

  .action-btn:hover {
    background: rgba(255, 255, 255, 0.04);
    color: #f5f5f7;
    border-color: rgba(255, 255, 255, 0.2);
  }

  .delete-btn:hover {
    color: #ef4444;
    border-color: rgba(239, 68, 68, 0.3);
  }

  .text-success {
    color: #10b981;
  }

  .compile-btn {
    background: #0ea5e9;
    color: white;
    border: none;
    border-radius: 6px;
    padding: 0.4rem 0.85rem;
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(14, 165, 233, 0.2);
    transition: all 0.2s;
  }

  .compile-btn:hover {
    background: #0284c7;
    box-shadow: 0 4px 12px rgba(14, 165, 233, 0.3);
  }

  .editor-workspace {
    flex: 1;
    overflow: hidden;
    position: relative;
  }

  .editor-wrapper {
    display: flex;
    height: 100%;
    width: 100%;
    position: relative;
  }

  .line-numbers {
    width: 48px;
    background: #08080b;
    border-right: 1px solid rgba(255, 255, 255, 0.04);
    padding: 1rem 0;
    color: #334155;
    text-align: right;
    padding-right: 0.75rem;
    font-size: 0.8rem;
    line-height: 1.6;
    overflow-y: hidden;
    user-select: none;
    box-sizing: border-box;
  }

  .line-numbers div {
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }

  .text-area {
    flex: 1;
    background: transparent;
    border: none;
    color: #cbd5e1;
    padding: 1rem;
    font-size: 0.85rem;
    line-height: 1.6;
    outline: none;
    resize: none;
    overflow-y: auto;
    font-family: "JetBrains Mono", monospace;
    white-space: pre;
    box-sizing: border-box;
  }

  .font-mono {
    font-family: "JetBrains Mono", monospace;
  }
</style>
