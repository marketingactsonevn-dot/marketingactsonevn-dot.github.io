<script lang="ts">
  import { onMount } from 'svelte';
  import { SOP_SECTIONS } from '../lib/hubData';
  import { hub } from '../lib/studio.svelte';
  import { getStudioApps, type StudioAppEntry } from '../vendor/studio-ds/shell.js';
  import StudioStatusBar from './StudioStatusBar.svelte';
  import StudioTopBar from './StudioTopBar.svelte';

  let clientReady = $state(false);
  let menuOpen = $state(false);
  let activeSec = $state(SOP_SECTIONS[0].id);
  let checkedMap = $state<Record<string, boolean>>({});

  const CHECK_KEY = 'actsone_studio_sop_checks_v1';

  onMount(() => {
    hub.init();
    clientReady = true;
    try {
      const saved = localStorage.getItem(CHECK_KEY);
      if (saved) checkedMap = JSON.parse(saved);
    } catch {}
    const syncHash = () => {
      const h = location.hash.slice(1);
      if (h && SOP_SECTIONS.some(s => s.id === h)) activeSec = h;
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  });

  const suiteApps = $derived.by((): StudioAppEntry[] => {
    void clientReady;
    return getStudioApps({ activeId: 'sop', homeUrl: '/sop/', hubUrl: '/' });
  });

  function toggleCheck(key: string) {
    const next = { ...checkedMap, [key]: !checkedMap[key] };
    checkedMap = next;
    try { localStorage.setItem(CHECK_KEY, JSON.stringify(next)); } catch {}
  }

  function resetChecks() {
    checkedMap = {};
    try { localStorage.removeItem(CHECK_KEY); } catch {}
    hub.showToast(hub.lang === 'en' ? 'Checklist reset' : hub.lang === 'ko' ? '체크리스트 초기화됨' : 'Đã đặt lại checklist');
  }

  const totalChecks = $derived(SOP_SECTIONS.reduce((acc, s) => acc + s.checklist.vi.length, 0));
  const doneChecks = $derived(Object.values(checkedMap).filter(Boolean).length);

  const copy = $derived(
    hub.lang === 'en'
      ? {
          kicker: 'TEAM SOP // STANDARD OPERATING PROCEDURES',
          title: 'Team Operating Playbook',
          lead: 'Unified task-by-task rules linking BCPP Knowledge, Brand Image Studio and KV.ARCHIVE. Baseline operational gates are pre-wired below — ready for team-specific SLAs and internal rules.',
          badge: 'SOP FRAMEWORK · READY FOR TEAM RULES',
          reset: 'Reset checklist',
          slotTitle: 'Team-specific rule slot:',
        }
      : hub.lang === 'ko'
        ? {
            kicker: 'TEAM SOP // 팀 표준 운영 절차',
            title: '팀 운영 규칙 & SOP',
            lead: 'BCPP Knowledge, Brand Image Studio, KV.ARCHIVE를 잇는 업무별 표준 체크리스트입니다. 기본 게이트가 구성되어 있으며 팀 내부 SLA와 세부 규칙을 바로 추가할 수 있습니다.',
            badge: 'SOP 프레임워크 · 팀 규칙 추가 가능',
            reset: '체크 초기화',
            slotTitle: '팀 세부 규칙 슬롯:',
          }
        : {
            kicker: 'TEAM SOP // QUY TẮC VẬN HÀNH CHUẨN CỦA TEAM',
            title: 'Quy tắc vận hành theo từng task',
            lead: 'Khung SOP kết nối trực tiếp BCPP Knowledge, Brand Image Studio và KV.ARCHIVE theo từng công đoạn. Các cổng kiểm soát cốt lõi đã được đặt sẵn — sẵn sàng để team bổ sung SLA và quy định nội bộ.',
            badge: 'KHUNG SOP CHUẨN · SẴN SÀNG ĐIỀN QUY ĐỊNH TEAM',
            reset: 'Đặt lại tick',
            slotTitle: 'Vùng bổ sung quy định riêng của team:',
          }
  );
</script>

<StudioTopBar activeApp="sop" termPath={`~/sop/${activeSec}`} onToggleMenu={() => { menuOpen = !menuOpen; }} />

<div class="ds-shell">
  <!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
  <div class="ds-sb-backdrop" class:is-open={menuOpen} onclick={() => { menuOpen = false; }}></div>

  <aside class="ds-sidebar" class:is-open={menuOpen} aria-label="SOP chapters">
    <div class="ds-sb-head">
      <span>TREE // <strong>TEAM SOP</strong></span>
      <span>[0{SOP_SECTIONS.length}]</span>
    </div>

    <div class="sop-sb-mobile-suite">
      <nav class="ds-app-switch" aria-label="Switch studio application">
        {#each suiteApps as app (app.id)}
          <a
            class="ds-app-btn"
            class:is-active={app.id === 'sop'}
            href={app.url}
            data-app-id={app.id}
            aria-current={app.id === 'sop' ? 'page' : undefined}
            onclick={() => { menuOpen = false; }}
          >
            {app.label}
          </a>
        {/each}
      </nav>
    </div>

    <nav class="ds-sb-scroll">
      <div class="ds-sb-sec">00 // SOP CHAPTERS</div>
      {#each SOP_SECTIONS as sec (sec.id)}
        <a
          class="ds-sb-item"
          class:is-active={activeSec === sec.id}
          href={`#${sec.id}`}
          onclick={() => { activeSec = sec.id; menuOpen = false; }}
        >
          <span class="ds-sb-name">{sec.num} · {sec.title[hub.lang]}</span>
          <span class="ds-sb-meta">{sec.checklist.vi.length}</span>
        </a>
      {/each}

      <div class="ds-sb-sec">01 // CONNECTED APPS</div>
      <a class="ds-sb-item" href="/">
        <span class="ds-sb-name">~/ Studio Hub</span>
        <span class="ds-sb-meta">HUB</span>
      </a>
      <a class="ds-sb-item" href="https://marketingactsonevn-dot.github.io/KV-Guideline-Hub/">
        <span class="ds-sb-name">KV.ARCHIVE</span>
        <span class="ds-sb-meta">KV</span>
      </a>
      <a class="ds-sb-item" href="https://marketingactsonevn-dot.github.io/BCPP-Knowledge/">
        <span class="ds-sb-name">BCPP Knowledge</span>
        <span class="ds-sb-meta">DOC</span>
      </a>
      <a class="ds-sb-item" href="https://marketingactsonevn-dot.github.io/bcpp-brand-day/">
        <span class="ds-sb-name">Brand Image Studio</span>
        <span class="ds-sb-meta">APP</span>
      </a>
    </nav>

    <div class="sop-sb-foot">
      <span>CHECKED: <b>{doneChecks}/{totalChecks}</b></span>
      <button type="button" class="ds-btn ds-btn-sm" onclick={resetChecks}>{copy.reset}</button>
    </div>
  </aside>

  <main class="ds-main">
    <article class="ds-sheet">
      <div class="ds-spec-rail">
        <div class="ds-spec-rail-l">
          <span>PATH: <b>~/sop/{activeSec}</b></span>
          <span class="ds-hide-sm">PROGRESS: <b>{doneChecks}/{totalChecks}</b></span>
        </div>
        <div class="ds-spec-rail-r">
          <span class="ds-badge ds-badge-accent">{copy.badge}</span>
        </div>
      </div>

      <div class="ds-sheet-inner">
        <header class="sop-cover">
          <div class="ds-kicker">{copy.kicker}</div>
          <h1 class="sop-h1">{copy.title}</h1>
          <p class="sop-lead">{copy.lead}</p>
        </header>

        <div class="sop-list">
          {#each SOP_SECTIONS as sec (sec.id)}
            <section class="sop-card" id={sec.id}>
              <div class="sop-card-head">
                <div>
                  <div class="sop-card-num">SOP {sec.num} · {sec.owner}</div>
                  <h2 class="sop-card-title">{sec.title[hub.lang]}</h2>
                </div>
                <div class="sop-card-links">
                  {#each sec.linkedApps as lk}
                    <a class="ds-btn ds-btn-sm" href={lk.url}>{lk.label} ↗</a>
                  {/each}
                </div>
              </div>

              <p class="sop-card-sum">{sec.summary[hub.lang]}</p>

              <ul class="sop-checks">
                {#each sec.checklist[hub.lang] as item, idx}
                  {@const ck = `${sec.id}:${idx}`}
                  <li>
                    <label class="sop-check-row" class:is-done={!!checkedMap[ck]}>
                      <input type="checkbox" checked={!!checkedMap[ck]} onchange={() => toggleCheck(ck)} />
                      <span>{item}</span>
                    </label>
                  </li>
                {/each}
              </ul>

              <div class="sop-slot">
                <strong>{copy.slotTitle}</strong> {sec.slotNote[hub.lang]}
              </div>
            </section>
          {/each}
        </div>
      </div>
    </article>
  </main>
</div>

<StudioStatusBar modeLabel="SOP" termPath={`~/sop/${activeSec}`} hintText="⌘K find" />
