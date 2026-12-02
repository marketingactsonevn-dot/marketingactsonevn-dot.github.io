import {
  getStudioLang,
  getStudioTheme,
  setStudioLang,
  setStudioTheme,
  subscribeStudioSync,
  type StudioLang,
  type StudioTheme,
} from '../vendor/studio-ds/shell.js';

export type { StudioLang, StudioTheme };
export const LANG_SHORT: Record<StudioLang, string> = { vi: 'VI', en: 'EN', ko: 'KR' };
const VALID_LANGS: StudioLang[] = ['vi', 'en', 'ko'];

class HubStore {
  theme = $state<StudioTheme>('light');
  lang = $state<StudioLang>('vi');
  toast = $state('');
  private toastTimer: ReturnType<typeof setTimeout> | null = null;
  private bound = false;

  init() {
    if (typeof window === 'undefined') return;
    this.theme = getStudioTheme();
    document.documentElement.dataset.theme = this.theme;

    const u = (new URLSearchParams(location.search).get('lang') || '').toLowerCase() as StudioLang;
    const resolved = VALID_LANGS.includes(u) ? u : getStudioLang();
    this.lang = resolved;
    document.documentElement.lang = resolved;

    if (!this.bound) {
      this.bound = true;
      subscribeStudioSync({
        onTheme: (next) => { this.theme = next; },
        onLang: (next) => {
          if (VALID_LANGS.includes(next)) {
            this.lang = next;
            document.documentElement.lang = next;
          }
        },
      });
    }
  }

  toggleTheme() {
    this.setTheme(this.theme === 'dark' ? 'light' : 'dark');
  }

  setTheme(next: StudioTheme) {
    this.theme = next;
    setStudioTheme(next);
  }

  setLang(next: StudioLang, notify = true) {
    const clean = VALID_LANGS.includes(next) ? next : 'vi';
    this.lang = clean;
    setStudioLang(clean);
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(location.search);
      if (clean === 'vi') p.delete('lang'); else p.set('lang', clean);
      const qs = p.toString();
      history.replaceState(null, '', `${location.pathname}${qs ? '?' + qs : ''}${location.hash}`);
    }
    if (notify) {
      const msg = clean === 'en' ? 'Language: English' : clean === 'ko' ? '언어: 한국어' : 'Ngôn ngữ: Tiếng Việt';
      this.showToast(msg);
    }
  }

  cycleLang() {
    const idx = VALID_LANGS.indexOf(this.lang);
    this.setLang(VALID_LANGS[(idx + 1) % VALID_LANGS.length], true);
  }

  showToast(msg: string) {
    this.toast = msg;
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => { this.toast = ''; }, 2100);
  }

  copy(txt: string, label?: string) {
    const msg = label || `Copied: ${txt.slice(0, 44)}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(txt).then(() => this.showToast(msg)).catch(() => this.showToast(msg));
    } else {
      this.showToast(msg);
    }
  }
}

export const hub = new HubStore();
