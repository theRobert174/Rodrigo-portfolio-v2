import { ChangeDetectionStrategy, Component, afterNextRender, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { CERTIFICATES } from '../content/content';
import { Certificate } from '../content/types';
import { hashModal } from '../core/hash-modal';
import { I18n } from '../core/i18n';
import { TranslatePipe, UiPipe } from '../core/i18n.pipes';
import { Icon } from '../ui/icon';
import { Modal } from '../ui/modal';
import { Pending } from '../ui/pending';
import { Placeholder } from '../ui/placeholder';
import { Reveal } from '../ui/reveal';

@Component({
  selector: 'app-certificates',
  imports: [TranslatePipe, UiPipe, Icon, Modal, Pending, Placeholder, Reveal, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="certificados" class="section container" aria-labelledby="cert-title">
      <header class="section__head" appReveal>
        <p class="eyebrow mono">05</p>
        <h2 id="cert-title">{{ 'certTitle' | ui: lang() }}</h2>
      </header>

      <ul class="certs">
        @for (c of certs; track c.slug) {
          <li class="cert" [class.cert--progress]="c.status === 'progress'" appReveal>
            <div class="cert__top">
              <span class="cert__issuer mono"><app-icon name="award" [size]="14" /> {{ c.issuer }}</span>
              @if (c.status === 'done') {
                <span class="cert__state mono">{{ 'certDone' | ui: lang() }}@if (c.year) { · {{ c.year }}}</span>
              } @else {
                <span class="cert__state cert__state--progress mono">{{ 'certProgress' | ui: lang() }}</span>
              }
            </div>

            <h3>{{ c.title }}</h3>
            @if (c.instructor) {
              <p class="muted small">{{ c.instructor }}@if (c.hours) { · {{ c.hours }} {{ 'certHours' | ui: lang() }}}</p>
            }
            @if (c.learned) {
              <p class="cert__learned">{{ c.learned | t: lang() }}</p>
            }

            @if (c.status === 'progress') {
              <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" [attr.aria-valuenow]="c.progress ?? null" [attr.aria-label]="'certProgress' | ui: lang()">
                <span [style.width.%]="c.progress ?? 35" [class.is-unknown]="c.progress === undefined"></span>
              </div>
            }

            <div class="cert__actions">
              @if (c.status === 'done') {
                <button type="button" class="btn btn--ghost btn--sm" (click)="open(c)">{{ 'certView' | ui: lang() }}</button>
              }
              <app-pending [items]="c.pending" />
            </div>
          </li>
        }
      </ul>
    </section>

    @defer (when selected()) {
      <app-modal [open]="!!selected()" [label]="selected()?.title ?? ''" [wide]="true" (closed)="close()">
        @if (selected(); as c) {
          <div class="viewer">
            <div class="viewer__img">
              @if (c.image) {
                <img [ngSrc]="c.image" fill priority sizes="(max-width: 760px) 100vw, 60vw" [alt]="c.title" />
              } @else {
                <app-placeholder variant="cert" ratio="1.414 / 1" [mark]="c.issuer" [label]="'certificado · ' + c.slug" />
              }
            </div>
            <div class="viewer__info">
              <p class="mono muted small">{{ c.issuer }} · {{ c.year }}</p>
              <h2>{{ c.title }}</h2>
              <p class="muted">{{ 'certInstructor' | ui: lang() }}: {{ c.instructor }}</p>
              @if (c.learned) {
                <p>{{ c.learned | t: lang() }}</p>
              }
              <div class="cert__actions">
                @if (c.verifyUrl) {
                  <a class="btn btn--primary" [href]="c.verifyUrl" target="_blank" rel="noopener">
                    {{ 'certVerify' | ui: lang() }} <app-icon name="external" [size]="15" />
                  </a>
                }
                <app-pending [items]="c.pending" />
              </div>
            </div>
          </div>
        }
      </app-modal>
    }
  `,
  styleUrl: './certificates.scss',
})
export class Certificates {
  protected readonly lang = inject(I18n).lang;
  protected readonly certs = CERTIFICATES;
  protected readonly selected = signal<Certificate | null>(null);
  private readonly hash = hashModal('certificado-', 'certificados');

  constructor() {
    afterNextRender(() => {
      const slug = this.hash.initial();
      const cert = CERTIFICATES.find((c) => c.slug === slug && c.status === 'done');
      if (cert) this.open(cert);
    });
  }

  protected open(c: Certificate): void {
    this.selected.set(c);
    this.hash.opened(c.slug);
  }

  protected close(): void {
    this.selected.set(null);
    this.hash.closed();
  }
}
