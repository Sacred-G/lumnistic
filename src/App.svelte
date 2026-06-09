<script>
  import { onMount } from 'svelte';
  import { Sparkles, MessageSquare, Compass, Play, Code } from '@lucide/svelte';
  
  import ChatPanel from './components/ChatPanel.svelte';
  import EditorPanel from './components/EditorPanel.svelte';
  import PreviewPanel from './components/PreviewPanel.svelte';
  import SkillsExplorer from './components/SkillsExplorer.svelte';
  
  import { templates } from './lib/templates.js';

  // Application State
  let htmlCode = '';
  let cssCode = '';
  let jsCode = '';
  
  let activeTab = 'html'; // 'html' | 'css' | 'js'
  let currentSidebarTab = 'chat'; // 'chat' | 'skills'
  let compileTrigger = 0;

  onMount(() => {
    // Load default VOLT Astro motion-maximal template on mount
    applyTemplate('volt-hypercar');
  });

  // Apply a full layout template
  /**
   * @param {string} templateId
   */
  function applyTemplate(templateId) {
    const template = templates.find(t => t.id === templateId);
    if (template) {
      htmlCode = template.html;
      cssCode = template.css;
      jsCode = template.js;
      compileTrigger += 1;
    }
  }

  // Inject a code snippet into current editor code
  /**
   * @param {{ html?: string; css?: string; js?: string; replace?: boolean; }} snippet
   */
  function injectSnippet(snippet) {
    if (snippet.replace) {
      htmlCode = snippet.html || '';
      cssCode = snippet.css || '';
      jsCode = snippet.js || '';
    } else {
      if (snippet.html) {
        // Find body closing tag, or append
        if (htmlCode.includes('</body>')) {
          htmlCode = htmlCode.replace('</body>', `  ${snippet.html}\n</body>`);
        } else if (htmlCode.includes('</div>')) {
          // If there is a root scroll-wrapper
          const index = htmlCode.lastIndexOf('</div>');
          htmlCode = htmlCode.substring(0, index) + `  ${snippet.html}\n` + htmlCode.substring(index);
        } else {
          htmlCode += `\n${snippet.html}`;
        }
      }

      if (snippet.css) {
        cssCode += `\n\n/* Injected Styles */\n${snippet.css}`;
      }

      if (snippet.js) {
        jsCode += `\n\n// Injected Animation Logic\n${snippet.js}`;
      }
    }
    compileTrigger += 1;
  }

  function handleCompile() {
    compileTrigger += 1;
  }

  /**
   * @param {string} tab
   * @param {string} val
   */
  function handleCodeChange(tab, val) {
    if (tab === 'html') htmlCode = val;
    if (tab === 'css') cssCode = val;
    if (tab === 'js') jsCode = val;
  }
</script>

<div class="app-layout">
  <!-- Top Navigation Header -->
  <header class="app-header">
    <div class="logo-area">
      <div class="logo-glow-dot"></div>
      <h1 class="logo-text">LUMNISTIC <span class="badge-v font-mono">V1.0</span></h1>
    </div>

    <!-- Mode Selector Tab (Chat vs Skills Explorer) -->
    <div class="sidebar-mode-selector">
      <button 
        class="mode-btn {currentSidebarTab === 'chat' ? 'active' : ''}" 
        onclick={() => currentSidebarTab = 'chat'}
      >
        <MessageSquare size={14} />
        <span>Lumina Assistant</span>
      </button>
      <button 
        class="mode-btn {currentSidebarTab === 'skills' ? 'active' : ''}" 
        onclick={() => currentSidebarTab = 'skills'}
      >
        <Compass size={14} />
        <span>GSAP Skills Library</span>
      </button>
    </div>

    <div class="header-actions">
      <div class="status-indicator">
        <span class="pulse-dot"></span>
        <span class="font-mono text-xs">CONNECTED</span>
      </div>
    </div>
  </header>

  <!-- Workspace Grid Layout -->
  <main class="app-workspace">
    <!-- Left Column: Sidebar (Chat or Skills Explorer) -->
    <div class="workspace-sidebar">
      {#if currentSidebarTab === 'chat'}
        <ChatPanel 
          html={htmlCode} 
          css={cssCode} 
          js={jsCode}
          onApplyTemplate={applyTemplate}
          onCodeInject={injectSnippet}
        />
      {:else}
        <SkillsExplorer 
          onInjectSnippet={injectSnippet}
        />
      {/if}
    </div>

    <!-- Center Column: Text Editor Canvas -->
    <div class="workspace-editor">
      <EditorPanel 
        html={htmlCode}
        css={cssCode}
        js={jsCode}
        bind:activeTab={activeTab}
        onCodeChange={handleCodeChange}
        onCompile={handleCompile}
      />
    </div>

    <!-- Right Column: Live IFrame Sandboxed Preview -->
    <div class="workspace-preview">
      <PreviewPanel 
        html={htmlCode}
        css={cssCode}
        js={jsCode}
        compileTrigger={compileTrigger}
      />
    </div>
  </main>
</div>

<style>
  .app-layout {
    display: flex;
    flex-direction: column;
    height: 100vh;
    width: 100vw;
    background-color: #050508;
    overflow: hidden;
  }

  /* Header Bar */
  .app-header {
    height: 56px;
    background: #08080c;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 1.5rem;
    flex-shrink: 0;
  }

  .logo-area {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .logo-glow-dot {
    width: 8px;
    height: 8px;
    background: #5ef3ff;
    border-radius: 50%;
    box-shadow: 0 0 12px #5ef3ff;
  }

  .logo-text {
    font-family: 'Outfit', sans-serif;
    font-size: 1.1rem;
    font-weight: 800;
    letter-spacing: 0.05em;
    color: #ffffff;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .badge-v {
    font-size: 0.6rem;
    background: rgba(255, 255, 255, 0.05);
    padding: 0.15rem 0.35rem;
    border-radius: 4px;
    color: #94a3b8;
    border: 1px solid rgba(255, 255, 255, 0.04);
  }

  /* Mode selector buttons in Header */
  .sidebar-mode-selector {
    display: flex;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 8px;
    padding: 0.2rem;
  }

  .mode-btn {
    background: transparent;
    border: none;
    color: #64748b;
    padding: 0.4rem 0.85rem;
    border-radius: 6px;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.4rem;
    transition: all 0.2s;
  }

  .mode-btn:hover {
    color: #f1f5f9;
  }

  .mode-btn.active {
    background: rgba(255, 255, 255, 0.04);
    color: #5ef3ff;
  }

  .status-indicator {
    display: flex;
    align-items: center;
    gap: 0.45rem;
  }

  .pulse-dot {
    width: 6px;
    height: 6px;
    background: #10b981;
    border-radius: 50%;
    box-shadow: 0 0 8px #10b981;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0% { transform: scale(0.9); opacity: 1; }
    50% { transform: scale(1.15); opacity: 0.4; }
    100% { transform: scale(0.9); opacity: 1; }
  }

  .text-xs {
    font-size: 0.65rem;
    color: #64748b;
    letter-spacing: 0.05em;
  }

  /* Main Workspace Workspace splits */
  .app-workspace {
    flex: 1;
    display: grid;
    grid-template-columns: 320px 1.1fr 1fr;
    overflow: hidden;
  }

  .workspace-sidebar {
    border-right: 1px solid rgba(255, 255, 255, 0.06);
    overflow: hidden;
    height: 100%;
  }

  .workspace-editor {
    overflow: hidden;
    height: 100%;
  }

  .workspace-preview {
    overflow: hidden;
    height: 100%;
  }

  .font-mono {
    font-family: 'JetBrains Mono', monospace;
  }

  /* Responsive styling for workspace if display is too small */
  @media (max-width: 1024px) {
    .app-workspace {
      grid-template-columns: 1fr;
      grid-template-rows: auto 1fr 1fr;
      overflow-y: auto;
    }
    .workspace-sidebar {
      height: 400px;
    }
    .workspace-editor {
      height: 400px;
    }
    .workspace-preview {
      height: 500px;
    }
  }
</style>
