<script lang="ts">
  import { hub, LANG_SHORT } from '../lib/studio.svelte';

  interface Props {
    modeLabel: string;
    termPath: string;
    hintText?: string;
  }

  let { modeLabel, termPath, hintText = '1-4 jump' }: Props = $props();
</script>

<footer class="ds-statusbar" role="region" aria-label="Studio status bar">
  <div class="ds-sb-l">
    <span class="ds-sb-mode">{modeLabel}</span>
    <span class="ds-sb-path">{termPath}</span>
    <span class="ds-sb-dim ds-hide-md">actsone.production v1.0</span>
  </div>

  <div class="ds-sb-m ds-hide-lg">
    <span><kbd class="sb-kbd">⌘K</kbd> find</span>
    <span><kbd class="sb-kbd">{hintText}</kbd></span>
    <span><kbd class="sb-kbd">T</kbd> {hub.theme === 'dark' ? 'daylight' : 'midnight'}</span>
  </div>

  <div class="ds-sb-r">
    <button type="button" class="ds-sb-btn" onclick={() => hub.toggleTheme()} title="Toggle Daylight / Midnight (T)">
      T · {hub.theme === 'dark' ? 'Midnight' : 'Daylight'}
    </button>
    <button type="button" class="ds-sb-btn ds-hide-sm" onclick={() => hub.cycleLang()} title="Switch language (VI / EN / KR)">
      {LANG_SHORT[hub.lang]}
    </button>
  </div>
</footer>

{#if hub.toast}
  <div class="ds-toast" role="status" aria-live="polite">{hub.toast}</div>
{/if}
