import { DOCUMENT, inject } from '@angular/core';

/**
 * Los modales tienen su propio fragmento de URL (por ejemplo #proyecto-lsr-store)
 * para poder compartir un enlace directo. Al cerrar, la URL vuelve a la sección.
 */
export function hashModal(prefix: string, section: string) {
  const doc = inject(DOCUMENT);
  const loc = doc.defaultView!.location;
  const hist = doc.defaultView!.history;

  return {
    /** Devuelve el slug si la URL actual apunta a un modal de este tipo. */
    initial(): string | null {
      const hash = decodeURIComponent(loc.hash.slice(1));
      return hash.startsWith(prefix) ? hash.slice(prefix.length) : null;
    },
    opened(slug: string): void {
      hist.replaceState(null, '', `#${prefix}${slug}`);
    },
    closed(): void {
      hist.replaceState(null, '', `#${section}`);
    },
  };
}
