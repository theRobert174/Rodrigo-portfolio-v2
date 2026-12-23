import { DOCUMENT, PlatformLocation } from '@angular/common';
import { Service, inject, signal } from '@angular/core';
import { L, Lang } from '../content/types';
import { UI, UiKey } from './ui-strings';

const STORAGE_KEY = 'lang';

/** Cada idioma tiene su propia dirección, para que los buscadores puedan mostrar ambas. */
export const LANG_PATH: Record<Lang, string> = { es: '/', en: '/en/' };

/**
 * Estado del idioma. El idioma sale de la dirección: español en `/`, inglés en `/en/`.
 * Las plantillas no llaman a este servicio para traducir: usan los pipes puros de
 * `i18n.pipes.ts` con `lang()` como argumento, así cada texto se recalcula solo
 * cuando cambia el idioma o el valor.
 */
@Service()
export class I18n {
  private readonly doc = inject(DOCUMENT);

  readonly lang = signal<Lang>(
    /^\/en(\/|$)/.test(inject(PlatformLocation).pathname) ? 'en' : 'es',
  );

  /** Para código TypeScript (no plantillas): texto fijo de la interfaz en el idioma actual. */
  ui(key: UiKey): string {
    return UI[key][this.lang()];
  }

  /** Idioma al que lleva el botón de cambio. */
  other(): Lang {
    return this.lang() === 'es' ? 'en' : 'es';
  }

  /**
   * Cambia el idioma sin recargar. El botón es un enlace real a la otra dirección, así
   * los buscadores lo siguen y abrirlo en otra pestaña funciona.
   */
  toggle(event: MouseEvent): void {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const next = this.other();
    this.lang.set(next);
    const { history, location } = this.doc.defaultView!;
    history.replaceState(null, '', LANG_PATH[next] + location.hash);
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
