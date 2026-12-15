import { DOCUMENT, Service, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { L, Lang } from '../content/types';
import { PROFILE } from '../content/content';
import { UI, UiKey } from './ui-strings';

const STORAGE_KEY = 'lang';

/** Español si el navegador está en español; inglés en cualquier otro caso. */
function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    /* almacenamiento bloqueado */
  }
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  return langs.some((l) => l?.toLowerCase().startsWith('es')) ? 'es' : 'en';
}

/**
 * Estado del idioma. Las plantillas no llaman a este servicio para traducir:
 * usan los pipes puros de `i18n.pipes.ts` con `lang()` como argumento, así cada
 * texto se recalcula solo cuando cambia el idioma o el valor.
 */
@Service()
export class I18n {
  private readonly doc = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  readonly lang = signal<Lang>(initialLang());

  constructor() {
    effect(() => {
      const lang = this.lang();
      const title = `${PROFILE.name} · ${PROFILE.headline[lang]}`;
      this.doc.documentElement.lang = lang;
      this.title.setTitle(title);
      this.meta.updateTag({ name: 'description', content: UI.metaDescription[lang] });
      this.meta.updateTag({ property: 'og:title', content: title });
      this.meta.updateTag({ property: 'og:description', content: UI.metaDescription[lang] });
      this.meta.updateTag({ property: 'og:locale', content: lang === 'es' ? 'es_MX' : 'en_US' });
    });
  }

  /** Para código TypeScript (no plantillas): texto fijo de la interfaz en el idioma actual. */
  ui(key: UiKey): string {
    return UI[key][this.lang()];
  }

  toggle(): void {
    const next: Lang = this.lang() === 'es' ? 'en' : 'es';
    this.lang.set(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* almacenamiento bloqueado */
    }
  }
}

/* ── Funciones puras que usan los pipes ─────────────────────────── */

export function translate(value: L | string | undefined, lang: Lang): string {
  if (value === undefined) return '';
  return typeof value === 'string' ? value : value[lang];
}

const locale = (lang: Lang) => (lang === 'es' ? 'es-MX' : 'en-US');

/** "mar 2025" / "Mar 2025" */
export function formatMonth(ym: string, lang: Lang): string {
  const [y, m] = ym.split('-').map(Number);
  return new Intl.DateTimeFormat(locale(lang), { month: 'short', year: 'numeric' })
    .format(new Date(y, m - 1, 1))
    .replace('.', '');
}

/** "1 año 7 meses" / "1 yr 7 mos" */
export function formatDuration(start: string, end: string | null, lang: Lang): string {
  const [sy, sm] = start.split('-').map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1];
  const total = Math.max(1, (ey - sy) * 12 + (em - sm) + 1);
  const years = Math.floor(total / 12);
  const months = total % 12;
  const es = lang === 'es';
  const parts: string[] = [];
  if (years) parts.push(es ? `${years} ${years === 1 ? 'año' : 'años'}` : `${years} ${years === 1 ? 'yr' : 'yrs'}`);
  if (months) parts.push(es ? `${months} ${months === 1 ? 'mes' : 'meses'}` : `${months} ${months === 1 ? 'mo' : 'mos'}`);
  return parts.join(' ');
}
