<script lang="ts">
  import { onMount } from 'svelte';
  import { SOP_SECTIONS, STUDIO_MODULES } from '../lib/hubData';
  import { hub, LANG_SHORT } from '../lib/studio.svelte';
  import StudioStatusBar from './StudioStatusBar.svelte';
  import StudioTopBar from './StudioTopBar.svelte';

  let liveQ = $state('');
  let menuOpen = $state(false);

  onMount(() => {
    hub.init();
  });

  const filteredModules = $derived.by(() => {
    const q = liveQ.trim().toLowerCase();
    if (!q) return STUDIO_MODULES;
    const toks = q.split(/\s+/).filter(Boolean);
    return STUDIO_MODULES.filter(m => {
      const hay = `${m.title} ${m.code} ${m.tag} ${m.keywords.join(' ')} ${m.summary[hub.lang]}`.toLowerCase();
      return toks.every(tk => hay.includes(tk));
    });
  });

  const copy = $derived(
    hub.lang === 'en'
      ? {
          kicker: 'ACTSONE // PRODUCTION TEAM · PRODUCTION & DESIGN',
          title: 'Production Hub',
          lead: 'Where the Production team starts every job, from production to creative work. The team handbook and agent skills, brand KV guidelines, Brand Image Studio, Team SOP and the 3D library all open from here. Theme (Daylight ↔ Midnight) and language sync automatically across every app on this origin.',
          promptPh: 'filter apps: hince, handbook, studio, sop, 3d…',
          openBtn: 'open app',
          aiKicker: 'AI AGENT ROOT ROUTER // ZERO-JS MACHINE ENDPOINTS',
          aiDesc: 'AI agents read /studio-registry.json or /llms.txt at the root origin to discover every connected workspace and its isolated data schema.',
        }
      : hub.lang === 'ko'
        ? {
            kicker: 'ACTSONE // PRODUCTION 팀 · PRODUCTION & DESIGN',
            title: 'Production Hub',
            lead: 'Production 팀이 제작부터 크리에이티브까지 모든 일을 시작하는 곳입니다. 팀 핸드북과 에이전트 스킬, 브랜드 KV 가이드라인, Brand Image Studio, 팀 SOP, 3D 라이브러리를 모두 여기서 엽니다. 테마(Daylight ↔ Midnight)와 언어가 모든 앱에 자동 동기화됩니다.',
            promptPh: '앱 검색: hince, handbook, studio, sop, 3d…',
            openBtn: '앱 열기',
            aiKicker: 'AI 에이전트 루트 라우터 // ZERO-JS 머신 엔드포인트',
            aiDesc: 'AI 에이전트는 루트의 /studio-registry.json 또는 /llms.txt를 읽어 연결된 모든 워크스페이스로 정확히 라우팅합니다.',
          }
        : {
            kicker: 'ACTSONE // PRODUCTION TEAM · PRODUCTION & DESIGN',
            title: 'Production Hub',
            lead: 'Nơi Production team bắt đầu mọi việc, từ sản xuất đến sáng tạo. Sổ tay và agent skill của team, KV & design guideline từng brand, BCPP Brand Image Studio, Team SOP và thư viện 3D đều mở từ đây. Chế độ sáng/tối và ngôn ngữ đồng bộ liền mạch trên tất cả các app.',
            promptPh: 'lọc nhanh: hince, bbia, handbook, studio, sop, 3d…',
            openBtn: 'mở app',
            aiKicker: 'GIAO THỨC AI AGENT // ĐIỂM TRUY CẬP ZERO-JS TẬP TRUNG',
            aiDesc: 'AI Agent đọc /studio-registry.json hoặc /llms.txt ngay tại root để điều hướng đúng sang từng app và cây dữ liệu riêng của từng thương hiệu.',
          }
  );
</script>

<StudioTopBar activeApp="hub" termPath="~/" onToggleMenu={() => { menuOpen = !menuOpen; }} />

<!-- Phone/tablet drawer (≤1080px), opened by ☰ like every suite app; the hub has no sidebar on desktop. -->
<!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
<div class="ds-sb-backdrop hub-drawer" class:is-open={menuOpen} onclick={() => { menuOpen = false; }}></div>
<aside class="ds-sidebar hub-drawer" class:is-open={menuOpen} aria-label="Production Hub">
  <div class="ds-sb-head">
    <span>TREE // <strong>PRODUCTION HUB</strong></span>
    <span>[{STUDIO_MODULES.length + SOP_SECTIONS.length}]</span>
  </div>
  <nav class="ds-sb-scroll">
    <div class="ds-sb-sec">00 // APPS</div>
    {#each STUDIO_MODULES as m (m.id)}
      <a class="ds-sb-item" href={m.url}><span class="ds-sb-name">{m.title}</span><span class="ds-sb-meta">{m.keyNum}</span></a>
    {/each}
    <div class="ds-sb-sec">01 // TEAM SOP</div>
    {#each SOP_SECTIONS as sec (sec.id)}
      <a class="ds-sb-item" href={`/sop/${sec.id}/`}><span class="ds-sb-name">{sec.title[hub.lang]}</span><span class="ds-sb-meta">{sec.num}</span></a>
    {/each}
  </nav>
</aside>

<main class="hub-page">
  <!-- Asymmetric Production Hub Masthead -->
  <section class="hub-hero ds-sheet">
    <div class="hub-hero-grid">
      <div class="hub-hero-left">
        <div class="ds-kicker">{copy.kicker}</div>
        <h1 class="hub-title">{copy.title}<span class="ds-cursor" aria-hidden="true"></span></h1>
        <p class="hub-lead">{copy.lead}</p>

        <div class="hub-prompt">
          <span class="hub-prompt-pre">production@hub:~$ open</span>
          <input
            bind:value={liveQ}
            class="hub-prompt-in"
            type="search"
            placeholder={copy.promptPh}
            autocomplete="off"
          />
          {#if liveQ}
            <button type="button" class="ds-btn ds-btn-sm" onclick={() => { liveQ = ''; }}>clear</button>
          {/if}
        </div>

        <div class="hub-quick-row">
          {#each STUDIO_MODULES as m (m.id)}
            <a class="hub-quick-chip" href={m.url}>
              <span class="hub-keycap">{m.keyNum}</span>
              <span>{m.code}</span>
            </a>
          {/each}
        </div>
      </div>

      <div class="hub-hero-right">
        <div class="hub-tele-head">
          <span class="hub-tele-live"><span class="ds-live-dot"></span> SUITE TELEMETRY</span>
          <span>actsone.production v1.0</span>
        </div>

        <div class="hub-matrix">
          <div class="hub-cell">
            <div class="hub-cell-k">MODULES</div>
            <div class="hub-cell-v">{String(STUDIO_MODULES.length).padStart(2, '0')} APPS</div>
          </div>
          <div class="hub-cell">
            <div class="hub-cell-k">ORIGIN</div>
            <div class="hub-cell-v">SAME-HOST</div>
          </div>
          <div class="hub-cell">
            <div class="hub-cell-k">LIGHTING SYNC</div>
            <div class="hub-cell-v">{hub.theme === 'dark' ? 'MIDNIGHT' : 'DAYLIGHT'}</div>
          </div>
          <div class="hub-cell">
            <div class="hub-cell-k">LANG SYNC</div>
            <div class="hub-cell-v">{LANG_SHORT[hub.lang]} · VI/EN/KR</div>
          </div>
          <div class="hub-cell">
            <div class="hub-cell-k">TOPBAR / RAIL</div>
            <div class="hub-cell-v">56PX / 28PX</div>
          </div>
          <div class="hub-cell">
            <div class="hub-cell-k">AI ROUTER</div>
            <div class="hub-cell-v">ZERO-JS</div>
          </div>
        </div>

        <div class="hub-curl">
          <span>$ curl /studio-registry.json</span>
          <button
            type="button"
            class="hub-curl-btn"
            onclick={() => hub.copy('curl -s https://marketingactsonevn-dot.github.io/studio-registry.json', 'Copied curl /studio-registry.json')}
          >
            COPY
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- Production team app modules -->
  <section class="hub-grid" id="apps" aria-label="Production team apps">
    {#each filteredModules as mod (mod.id)}
      <article class="hub-card" data-accent={mod.accentStyle} data-module={mod.id}>
        <div class="hub-card-rail">
          <span class="hub-card-code">{mod.code}</span>
          <span class="hub-card-status">
            <span class="hub-status-dot"></span>
            {mod.status[hub.lang]}
          </span>
        </div>

        <div class="hub-card-body">
          <div class="hub-card-top">
            <div>
              <div class="hub-card-tag">{mod.tag}</div>
              <h2 class="hub-card-title">{mod.title}</h2>
            </div>
            <span class="hub-card-key" title={`Press ${mod.keyNum} to open`}>[{mod.keyNum}]</span>
          </div>

          <p class="hub-card-desc">{mod.summary[hub.lang]}</p>

          <div class="hub-card-specs">
            {#each mod.specs as sp, i}
              {#if i > 0}<span class="hub-sep">/</span>{/if}
              <span>{sp}</span>
            {/each}
          </div>

          <div class="hub-card-actions">
            <a class="ds-btn ds-btn-primary hub-card-cta" href={mod.url}>
              $ {copy.openBtn} ↗
            </a>
            {#each mod.quickLinks as ql}
              <a class="ds-btn ds-btn-sm" href={ql.url}>{ql.label}</a>
            {/each}
          </div>
        </div>
      </article>
    {/each}
  </section>

  <!-- Unified AI Agent Discovery Endpoints -->
  <section class="ds-sheet hub-ai-sheet">
    <div class="ds-spec-rail">
      <div class="ds-spec-rail-l">
        <span>MODE: <b>FEDERATED STATIC SUITE</b></span>
        <span class="ds-hide-sm">STORAGE: <b>actsone_studio_theme · actsone_studio_lang</b></span>
      </div>
      <div class="ds-spec-rail-r">
        <span class="hub-tele-live"><span class="ds-live-dot"></span> AI READY</span>
      </div>
    </div>
    <div class="hub-ai-inner">
      <div class="ds-kicker">{copy.aiKicker}</div>
      <p class="hub-ai-desc">{copy.aiDesc}</p>
      <div class="hub-ep-grid">
        <a class="hub-ep" href="/studio-registry.json" target="_blank" rel="noopener">
          <span class="hub-ep-path">/studio-registry.json</span>
          <span class="hub-ep-desc">Live suite registry: every app reads its switcher list from here</span>
        </a>
        <a class="hub-ep" href="/llms.txt" target="_blank" rel="noopener">
          <span class="hub-ep-path">/llms.txt</span>
          <span class="hub-ep-desc">Root llmstxt.org directory routing AI agents to each sub-app</span>
        </a>
        <a class="hub-ep" href="https://marketingactsonevn-dot.github.io/KV-Guideline-Hub/brands.json" target="_blank" rel="noopener">
          <span class="hub-ep-path">/KV-Guideline-Hub/brands.json</span>
          <span class="hub-ep-desc">hince &amp; BBIA isolated brand guideline registry</span>
        </a>
        <a class="hub-ep" href="https://marketingactsonevn-dot.github.io/bcpp-brand-day/developer/">
          <span class="hub-ep-path">/bcpp-brand-day/developer/</span>
          <span class="hub-ep-desc">BCPP Brand Image Studio developer &amp; MCP server kit</span>
        </a>
      </div>
    </div>
  </section>
</main>

<StudioStatusBar modeLabel="HUB" termPath="~/" hintText="1-5 jump" />
