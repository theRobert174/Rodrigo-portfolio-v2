import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Imagen de relleno mientras llegan las imágenes reales (foto, miniaturas,
 * capturas, certificados). Muestra el tamaño recomendado.
 */
@Component({
  selector: 'app-placeholder',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'img',
    '[attr.aria-label]': 'label()',
    '[style.aspect-ratio]': 'ratio()',
    '[class]': '"ph ph--" + variant()',
  },
  template: `
    <span class="ph__grid" aria-hidden="true"></span>
    <span class="ph__mark" aria-hidden="true">{{ mark() }}</span>
    <span class="ph__label" aria-hidden="true">{{ label() }}</span>
  `,
  styles: `
    :host {
      position: relative;
      display: grid;
      place-items: center;
      width: 100%;
      overflow: hidden;
      border-radius: inherit;
      background:
        radial-gradient(120% 90% at 85% 0%, color-mix(in oklab, var(--accent) 16%, transparent), transparent 60%),
        radial-gradient(90% 80% at 0% 100%, color-mix(in oklab, var(--mint) 14%, transparent), transparent 60%),
        var(--surface-2);
      color: var(--muted);
    }
    .ph__grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(var(--line) 1px, transparent 1px),
        linear-gradient(90deg, var(--line) 1px, transparent 1px);
      background-size: 28px 28px;
      mask-image: radial-gradient(circle at 50% 50%, #000 30%, transparent 75%);
      opacity: 0.7;
    }
    .ph__mark {
      position: relative;
      font: 600 clamp(1.4rem, 5cqi, 2.6rem) / 1 var(--font-display);
      color: var(--text);
      opacity: 0.85;
      letter-spacing: -0.02em;
    }
    .ph__label {
      position: absolute;
      left: 0.75rem;
      bottom: 0.6rem;
      font: 0.68rem/1 var(--font-mono);
      opacity: 0.85;
    }
    :host(.ph--photo) {
      border-radius: 50%;
    }
    :host(.ph--photo) .ph__label {
      display: none;
    }
    :host { container-type: inline-size; }
  `,
})
export class Placeholder {
  /** Texto accesible y pie (por ejemplo "miniatura · 1200 × 750"). */
  readonly label = input.required<string>();
  /** Texto grande al centro: iniciales o nombre del proyecto. */
  readonly mark = input('');
  readonly ratio = input('16 / 10');
  readonly variant = input<'photo' | 'thumb' | 'shot' | 'cert'>('thumb');
}
