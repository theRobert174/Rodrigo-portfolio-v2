import { DOCUMENT, inject } from '@angular/core';

/**
 * Los modales tienen su propio fragmento de URL (por ejemplo #proyecto-lsr-store)
 * para poder compartir un enlace directo. Al cerrar, la URL vuelve a la sección.
 */
export function hashModal(prefix: string, section: string) {
  const doc = inject(DOCUMENT);
  const win = doc.defaultView;

  /* La ruta va explícita: con <base href="/">, un '#x' suelto llevaría de /en/ a la portada en español. */
  const replace = (hash: string) => win?.history.replaceState(null, '', win.location.pathname + hash);

  return {
    /** La URL apunta a la sección o a uno de sus modales. */
    inSection(): boolean {
      return this.initial() !== null || win?.location?.hash === `#${section}`;
    },
    /** Devuelve el slug si la URL actual apunta a un modal de este tipo. */
    initial(): string | null {
      const hash = decodeURIComponent((win?.location?.hash ?? '').slice(1));
      return hash.startsWith(prefix) ? hash.slice(prefix.length) : null;
    },
    opened(slug: string): void {
      replace(`#${prefix}${slug}`);
    },
    closed(): void {
      replace(`#${section}`);
    },
  };
}
