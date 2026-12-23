import { DOCUMENT, Service, inject, signal } from '@angular/core';

export type Theme = 'dark' | 'light';
const STORAGE_KEY = 'theme';

@Service()
export class ThemeService {
  private readonly doc = inject(DOCUMENT);

  /** Oscuro por defecto; el script de index.html aplica el tema guardado antes de pintar. */
  readonly theme = signal<Theme>(
    this.doc.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
  );

  toggle(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    const apply = () => {
      this.doc.documentElement.dataset['theme'] = next;
      this.theme.set(next);
    };
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* almacenamiento bloqueado */
    }

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced && 'startViewTransition' in this.doc) {
      this.doc.startViewTransition(apply);
    } else {
      apply();
    }
  }
}
