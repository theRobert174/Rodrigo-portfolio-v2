import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { I18n } from '../core/i18n';
import { UiPipe } from '../core/i18n.pipes';

/**
 * Etiqueta visible "Por completar". Marca en el propio sitio lo que falta,
 * para que no se publique sin revisar. Al pasar el cursor muestra qué falta.
 */
@Component({
  selector: 'app-pending',
  imports: [UiPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@if (items().length) {
    <span class="pending" [attr.title]="detail()">{{ 'pending' | ui: lang() }}</span>
  }`,
  styles: `
    .pending {
      display: inline-flex;
      align-items: center;
      gap: 0.375rem;
      font: 500 0.75rem/1 var(--font-mono);
      color: var(--warn);
      border: 1px dashed currentColor;
      border-radius: 6px;
      padding: 0.25rem 0.5rem;
      white-space: nowrap;
      cursor: help;
    }
    .pending::before {
      content: '';
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: currentColor;
    }
  `,
})
export class Pending {
  protected readonly lang = inject(I18n).lang;
  readonly items = input<string[], string[] | undefined>([], {
    transform: (v: string[] | undefined) => v ?? [],
  });
  protected readonly detail = computed(() => `Falta: ${this.items().join(', ')}`);
}
