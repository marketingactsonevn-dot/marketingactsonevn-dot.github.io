<script lang="ts">
  import { onMount } from 'svelte';
  import { SOP_SECTIONS, STUDIO_MODULES } from '../lib/hubData';
  import { hub, LANG_SHORT, type StudioLang } from '../lib/studio.svelte';
  import { getStudioApps, onStudioApps, type StudioAppEntry } from '../vendor/studio-ds/shell.js';

  interface Props {
    activeApp: 'hub' | 'sop';
    termPath: string;
    onToggleMenu?: () => void;
  }

  let { activeApp, termPath, onToggleMenu }: Props = $props();

  let clientReady = $state(false);
  let appsRev = $state(0); // bumps when the Hub registry (live app list) arrives
  let langOpen = $state(false);
  let cmdOpen = $state(false);
  let cmdQuery = $state('');
  let cmdSel = $state(0);
  let cmdInputEl = $state<HTMLInputElement | null>(null);
  let langWrapEl = $state<HTMLDivElement | null>(null);

  onMount(() => {
    clientReady = true;
    return onStudioApps(() => appsRev++);
  });

  const suiteApps = $derived.by((): StudioAppEntry[] => {
    void clientReady;
    void appsRev;
    return getStudioApps({
      activeId: activeApp,
      homeUrl: activeApp === 'sop' ? '/sop/' : '/',
      hubUrl: '/',
    });
  });

  const langItems: { code: StudioLang; short: string; label: string }[] = [
    { code: 'vi', short: 'VI', label: 'Tiếng Việt' },
    { code: 'en', short: 'EN', label: 'English' },
    { code: 'ko', short: 'KR', label: '한국어' },
  ];

  const placeholder = $derived(
    hub.lang === 'en'
      ? 'find app, guideline, skill, SOP…'
      : hub.lang === 'ko'
        ? '앱, 가이드, 스킬, SOP 검색…'
        : 'find app, guideline, skill, SOP…'
  );

  interface CmdItem {
    group: string;
    title: string;
    sub: string;
    badge: string;
    url: string;
    hay: string;
  }

  const allCmdItems = $derived.by((): CmdItem[] => {
    const out: CmdItem[] = [];
    for (const m of STUDIO_MODULES) {
      out.push({
        group: 'APPS',
        title: `${m.code} — ${m.title}`,
        sub: m.summary[hub.lang],
        badge: `[${m.keyNum}]`,
        url: m.url,
        hay: `${m.title} ${m.code} ${m.tag} ${m.keywords.join(' ')} ${m.summary[hub.lang]}`.toLowerCase(),
      });
    }
    for (const s of SOP_SECTIONS) {
      out.push({
        group: 'TEAM SOP',
        title: `${s.num} · ${s.title[hub.lang]}`,
        sub: s.summary[hub.lang],
        badge: s.owner,
        url: `/sop/${s.id}/`,
        hay: `${s.num} ${s.title.vi} ${s.title.en} ${s.owner} ${s.summary[hub.lang]}`.toLowerCase(),
      });
    }
    return out;
  });

  const filteredItems = $derived.by(() => {
    const q = cmdQuery.trim().toLowerCase();
    if (!q) return allCmdItems;
    const toks = q.split(/\s+/).filter(Boolean);
    return allCmdItems.filter(it => toks.every(tk => it.hay.includes(tk)));
  });

  $effect(() => {
    void cmdQuery;
    cmdSel = 0;
  });

  function openCmd() {
    cmdOpen = true;
    cmdSel = 0;
    langOpen = false;
    setTimeout(() => cmdInputEl?.focus(), 10);
  }

  function closeCmd() {
    cmdOpen = false;
  }

  function onCmdKeydown(e: KeyboardEvent) {
    if (!filteredItems.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      cmdSel = (cmdSel + 1) % filteredItems.length;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      cmdSel = (cmdSel - 1 + filteredItems.length) % filteredItems.length;
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filteredItems[cmdSel] || filteredItems[0];
      if (target) {
        closeCmd();
        location.href = target.url;
      }
    }
  }

  function onGlobalKeydown(e: KeyboardEvent) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdOpen) closeCmd(); else openCmd();
      return;
    }
    const tag = (e.target as HTMLElement | null)?.tagName;
    const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    if (e.key === 'Escape') {
      if (cmdOpen) closeCmd();
      if (langOpen) langOpen = false;
      return;
    }
    if (typing || cmdOpen) return;
    if (e.key === '/') {
      e.preventDefault();
      openCmd();
    } else if (e.key.toLowerCase() === 't' && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      hub.toggleTheme();
    } else if (!e.metaKey && !e.ctrlKey && !e.altKey && activeApp === 'hub') {
      const hit = STUDIO_MODULES.find(m => m.keyNum === e.key);
      if (hit) {
        e.preventDefault();
        location.href = hit.url;
      }
    }
  }

  function onDocClick(e: MouseEvent) {
    if (langOpen && langWrapEl && !langWrapEl.contains(e.target as Node)) {
      langOpen = false;
    }
  }
</script>

<svelte:window onkeydown={onGlobalKeydown} />
<svelte:document onclick={onDocClick} />

<header class="ds-topbar hub-topbar">
  <div class="ds-tb-left">
    {#if onToggleMenu}
      <button type="button" class="ds-icon-btn ds-menu-btn" aria-label="Menu" onclick={onToggleMenu}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>
    {/if}

    <nav class="ds-app-switch" data-studio-switcher={activeApp} aria-label="Switch studio application">
      {#each suiteApps as app (app.id)}
        <a
          class="ds-app-btn"
          class:is-active={app.id === activeApp}
          href={app.url}
          data-app-id={app.id}
          aria-current={app.id === activeApp ? 'page' : undefined}
          aria-label={app.name}
          title={app.name}
        >
          {app.label}
        </a>
      {/each}
    </nav>

    <a class="hub-mark ds-hide-xs" href="/" aria-label="Actsone Production Hub Home" title="Actsone Production Hub">
      <span class="hub-mark-dot" aria-hidden="true"></span>
      <span>PRODUCTION.HUB</span>
    </a>

    <div class="ds-path" title={termPath}>
      <span class="ds-path-prompt">$</span>
      <span class="ds-path-cur">{termPath}</span>
    </div>
  </div>

  <div class="ds-cmd-wrap">
    <button type="button" class="ds-cmd-trigger" onclick={openCmd} aria-label="Command palette (⌘K)">
      <span class="ds-cmd-prompt">&gt;_</span>
      <span class="ds-cmd-placeholder">{placeholder}</span>
      <span class="ds-kbd">⌘K</span>
    </button>
  </div>

  <div class="ds-tb-right">
    <a class="hub-tb-link ds-hide-sm" class:is-active={activeApp === 'hub'} href="/">/hub</a>
    <a class="hub-tb-link ds-hide-sm" class:is-active={activeApp === 'sop'} href="/sop/">/sop</a>
    <span class="hub-tb-sep ds-hide-sm" aria-hidden="true"></span>

    <button
      type="button"
      class="ds-icon-btn"
      id="theme-toggle"
      aria-label="Toggle Daylight / Midnight (T)"
      title={hub.theme === 'dark' ? 'Switch to Daylight Paper (T)' : 'Switch to Midnight Darkroom (T)'}
      onclick={() => hub.toggleTheme()}
    >
      {hub.theme === 'dark' ? '☀' : '☾'}
    </button>

    <div class="hub-lang-wrap" bind:this={langWrapEl}>
      <button
        type="button"
        class="hub-lang-btn"
        id="lang-trigger"
        aria-haspopup="listbox"
        aria-expanded={langOpen}
        aria-label="Language"
        onclick={() => { langOpen = !langOpen; }}
      >
        <svg class="ds-hide-xs" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M2.5 12h19M12 2.5c2.7 2.8 4 6.1 4 9.5s-1.3 6.7-4 9.5c-2.7-2.8-4-6.1-4-9.5s1.3-6.7 4-9.5Z" />
        </svg>
        <span>{LANG_SHORT[hub.lang]}</span>
        <svg class="hub-lang-caret" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {#if langOpen}
        <div class="hub-lang-menu" role="listbox" aria-label="Language">
          {#each langItems as item (item.code)}
            <button
              type="button"
              role="option"
              aria-selected={hub.lang === item.code}
              class="hub-lang-opt"
              class:is-active={hub.lang === item.code}
              data-lang-opt={item.code}
              onclick={() => { langOpen = false; hub.setLang(item.code, true); }}
            >
              <span class="hub-lang-code">[{item.short}]</span>
              <span>{item.label}</span>
              {#if hub.lang === item.code}
                <span class="hub-lang-check">✓</span>
              {/if}
            </button>
          {/each}
        </div>
      {/if}
    </div>
  </div>
</header>

{#if cmdOpen}
  <!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
  <div class="ds-modal-backdrop" role="dialog" aria-modal="true" onclick={(e) => { if (e.target === e.currentTarget) closeCmd(); }}>
    <div class="ds-modal">
      <div class="hub-cmd-head">
        <span class="ds-cmd-prompt">&gt;_</span>
        <input
          bind:this={cmdInputEl}
          bind:value={cmdQuery}
          onkeydown={onCmdKeydown}
          class="hub-cmd-input"
          type="search"
          {placeholder}
          autocomplete="off"
        />
        <button type="button" class="ds-btn ds-btn-sm" onclick={closeCmd}>ESC</button>
      </div>
      <div class="hub-cmd-body">
        {#if !filteredItems.length}
          <div class="hub-cmd-empty">No matching app or SOP rule.</div>
        {:else}
          {#each filteredItems as item, idx (item.url + item.title)}
            <a class="hub-cmd-row" class:is-sel={cmdSel === idx} href={item.url} onclick={closeCmd}>
              <div class="hub-cmd-main">
                <strong>{item.title}</strong>
                <span>{item.sub}</span>
              </div>
              <span class="ds-badge">{item.badge}</span>
            </a>
          {/each}
        {/if}
      </div>
      <div class="hub-cmd-foot">
        <span>↑↓ navigate · ↵ open · ESC close</span>
        <span>actsone.production v1.0</span>
      </div>
    </div>
  </div>
{/if}
