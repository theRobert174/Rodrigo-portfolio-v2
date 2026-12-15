import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { I18n } from '../core/i18n';
import { UiPipe } from '../core/i18n.pipes';
import { Icon } from './icon';

/**
 * Modal sobre <dialog> nativo: atrapa el foco, cierra con Escape y devuelve
 * el foco al botón que lo abrió, sin librerías.
 */
@Component({
  selector: 'app-modal',
  imports: [UiPipe, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog
      #dialog
      class="modal"
      [class.modal--wide]="wide()"
      [attr.aria-label]="label()"
      (close)="closed.emit()"
      (click)="onClick($event)"
    >
      <div class="modal__inner">
        <button type="button" class="icon-btn modal__close" (click)="dialog.close()" [attr.aria-label]="'close' | ui: lang()">
          <app-icon name="close" />
        </button>
        <ng-content />
      </div>
    </dialog>
  `,
  styles: `
    .modal {
      width: min(760px, calc(100vw - 2rem));
      max-height: calc(100dvh - 2rem);
      padding: 0;
      border: 1px solid var(--line);
      border-radius: var(--radius-lg);
      background: var(--surface);
      color: var(--text);
      box-shadow: 0 30px 80px -20px rgb(0 0 0 / 0.55);
      overscroll-behavior: contain;
    }
    .modal--wide {
      width: min(1040px, calc(100vw - 2rem));
    }
    .modal::backdrop {
      background: rgb(5 7 12 / 0.72);
      backdrop-filter: blur(4px);
    }
    .modal[open] {
      animation: modal-in 200ms var(--ease);
    }
    .modal__inner {
      position: relative;
      padding: clamp(1.25rem, 3vw, 2rem);
    }
    .modal__close {
      position: sticky;
      top: 0;
      float: right;
      margin: -0.5rem -0.5rem 0 0.5rem;
      z-index: 2;
      background: var(--surface);
    }
    @keyframes modal-in {
      from { opacity: 0; transform: translateY(8px) scale(0.985); }
    }
    @media (prefers-reduced-motion: reduce) {
      .modal[open] { animation: none; }
    }
  `,
})
export class Modal {
  protected readonly lang = inject(I18n).lang;
  readonly open = input(false);
  readonly label = input('');
  readonly wide = input(false);
  readonly closed = output<void>();
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const el = this.dialog().nativeElement;
      if (this.open() && !el.open) el.showModal();
      else if (!this.open() && el.open) el.close();
    });
  }

  /** Clic fuera del contenido (en el fondo) cierra el modal. */
  protected onClick(event: MouseEvent): void {
    const el = this.dialog().nativeElement;
    if (event.target === el) el.close();
  }
}
