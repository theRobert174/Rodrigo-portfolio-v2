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
      gap: 0.35em;
      font: 500 0.7rem/1 var(--font-mono);
      letter-spacing: 0.02em;
      color: var(--warn);
      border: 1px dashed currentColor;
      border-radius: 999px;
      padding: 0.3em 0.65em;
      white-space: nowrap;
      cursor: help;
    }
    .pending::before {
      content: '';
      width: 0.45em;
      height: 0.45em;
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
