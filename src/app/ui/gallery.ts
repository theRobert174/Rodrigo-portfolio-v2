import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Shot } from '../content/types';
import { I18n } from '../core/i18n';
import { TranslatePipe, UiPipe } from '../core/i18n.pipes';
import { Icon } from './icon';
import { Placeholder } from './placeholder';

/**
 * Carrusel de capturas para proyectos privados. Flechas del teclado incluidas.
 * Solo se usa dentro del modal, donde la captura es lo principal en pantalla: va con prioridad.
 */
@Component({
  selector: 'app-gallery',
  imports: [TranslatePipe, UiPipe, Icon, Placeholder, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure
      class="gallery"
      tabindex="0"
      role="group"
      aria-roledescription="carousel"
      [attr.aria-label]="name()"
      (keydown.arrowleft)="go(-1)"
      (keydown.arrowright)="go(1)"
    >
      <div class="gallery__frame">
        @let shot = current();
        @if (shot.src) {
          <img [ngSrc]="shot.src" fill priority sizes="(max-width: 1040px) 100vw, 80vw" [alt]="(shot.caption | t: lang()) || name()" />
        } @else {
          <app-placeholder
            variant="shot"
            [mark]="name()"
            [label]="(lang() === 'es' ? 'captura ' : 'screenshot ') + (index() + 1) + ' · 1600 × 1000'"
          />
        }
        @if (shots().length > 1) {
          <button type="button" class="icon-btn gallery__nav gallery__nav--prev" (click)="go(-1)" [attr.aria-label]="'galleryPrev' | ui: lang()">
            <app-icon name="chevronLeft" />
          </button>
          <button type="button" class="icon-btn gallery__nav gallery__nav--next" (click)="go(1)" [attr.aria-label]="'galleryNext' | ui: lang()">
            <app-icon name="chevronRight" />
          </button>
        }
      </div>
      <figcaption class="gallery__bar">
        <span class="mono" aria-live="polite">{{ index() + 1 }} {{ 'galleryOf' | ui: lang() }} {{ shots().length }}</span>
        @if (shot.caption) {
          <span class="gallery__caption">{{ shot.caption | t: lang() }}</span>
        }
        <span class="gallery__dots" aria-hidden="true">
          @for (s of shots(); track $index) {
            <span class="gallery__dot" [class.is-active]="$index === index()"></span>
          }
        </span>
      </figcaption>
    </figure>
  `,
  styles: `
    .gallery { margin: 0; outline-offset: 4px; border-radius: var(--radius); }
    .gallery__frame {
      position: relative;
      aspect-ratio: 16 / 10;
      border-radius: var(--radius);
      overflow: hidden;
      border: 1px solid var(--line);
    }
    .gallery__frame { background: var(--surface-2); }
    .gallery__frame img { object-fit: contain; }
    .gallery__nav {
      position: absolute;
      top: 50%;
      translate: 0 -50%;
      background: color-mix(in oklab, var(--bg) 78%, transparent);
      backdrop-filter: blur(6px);
    }
    .gallery__nav--prev { left: 0.5rem; }
    .gallery__nav--next { right: 0.5rem; }
    .gallery__bar {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-top: 0.6rem;
      font-size: 0.8rem;
      color: var(--muted);
    }
    .gallery__caption { flex: 1; }
    .gallery__dots { display: flex; gap: 0.3rem; margin-left: auto; }
    .gallery__dot {
      width: 6px; height: 6px; border-radius: 50%;
      background: var(--line);
      transition: background var(--t-fast), width var(--t-fast);
    }
    .gallery__dot.is-active { background: var(--mint); width: 16px; border-radius: 3px; }
  `,
})
export class Gallery {
  protected readonly lang = inject(I18n).lang;
  readonly shots = input.required<Shot[]>();
  readonly name = input('');
  protected readonly index = signal(0);
  protected readonly current = computed(() => this.shots()[this.index()] ?? {});

  protected go(step: number): void {
    const n = this.shots().length;
    this.index.update((i) => (i + step + n) % n);
  }
}
