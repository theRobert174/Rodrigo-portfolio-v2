import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { PROFILE, STACK } from '../content/content';
import { I18n, translate } from '../core/i18n';
import { TranslatePipe, UiPipe } from '../core/i18n.pipes';
import { Icon } from '../ui/icon';
import { Pending } from '../ui/pending';
import { Placeholder } from '../ui/placeholder';

@Component({
  selector: 'app-hero',
  imports: [TranslatePipe, UiPipe, Icon, Pending, Placeholder, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="inicio" class="hero container" aria-labelledby="hero-name">
      <div class="hero__text">
        <p class="status mono">
          <span class="status__dot" aria-hidden="true"></span>
          {{ profile.availability | t: lang() }} · {{ profile.modality | t: lang() }}
        </p>
        <h1 id="hero-name" class="hero__name">{{ profile.name }}</h1>
        <p class="hero__headline" [attr.aria-label]="profile.headline | t: lang()">
          <span aria-hidden="true">{{ typed() }}</span><span class="caret" [class.is-done]="done()" aria-hidden="true"></span>
        </p>
        <p class="hero__tagline">{{ profile.tagline | t: lang() }}</p>

        <div class="hero__actions">
          <a class="btn btn--primary" href="#proyectos">
            {{ 'heroSeeProjects' | ui: lang() }} <app-icon name="arrowRight" [size]="16" />
          </a>
          <a class="btn btn--ghost" href="#contacto">{{ 'heroContact' | ui: lang() }}</a>
          @if (profile.cv) {
            <a class="btn btn--ghost" [href]="profile.cv" download>
              <app-icon name="download" [size]="16" /> {{ 'heroCv' | ui: lang() }}
            </a>
          } @else {
            <span class="btn btn--ghost is-disabled" aria-disabled="true" [attr.title]="profile.cvPlannedName">
              <app-icon name="download" [size]="16" /> {{ 'heroCv' | ui: lang() }}
              <small class="mono soon">{{ 'soon' | ui: lang() }}</small>
            </span>
          }
        </div>

        <ul class="hero__stack" aria-label="Stack">
          @for (s of featured; track s.name) {
            <li class="chip">{{ s.name }}</li>
          }
        </ul>
      </div>

      <div class="hero__visual">
        <div class="hero__photo">
          @if (profile.photo) {
            <img [ngSrc]="profile.photo" width="420" height="420" priority [alt]="profile.name" />
          } @else {
            <app-placeholder variant="photo" ratio="1 / 1" mark="RM" [label]="profile.name" />
          }
        </div>
        <div class="hero__card mono" aria-hidden="true">
          <span><span class="k">const</span> dev = &#123;</span>
          <span>&nbsp;&nbsp;stack: <span class="s">'Angular'</span>,</span>
          <span>&nbsp;&nbsp;exp: <span class="n">{{ profile.yearsOfExperience }}</span>,</span>
          <span>&nbsp;&nbsp;open: <span class="b">true</span></span>
          <span>&#125;;</span>
        </div>
        <div class="hero__pending"><app-pending [items]="profile.pending" /></div>
      </div>
    </section>
  `,
  styleUrl: './hero.scss',
})
export class Hero {
  private readonly i18n = inject(I18n);
  protected readonly lang = this.i18n.lang;
  protected readonly profile = PROFILE;
  protected readonly featured = STACK.filter((s) => s.featured);

  /** El titular se teclea una sola vez; si cambia el idioma, aparece completo. */
  private readonly count = signal(0);
  protected readonly done = signal(false);
  protected readonly typed = computed(() => {
    const full = translate(this.profile.headline, this.lang());
    return this.done() ? full : full.slice(0, this.count());
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.done.set(true);
        return;
      }
      const startLang = this.i18n.lang();
      const id = setInterval(() => {
        const full = translate(this.profile.headline, this.lang());
        if (this.i18n.lang() !== startLang || this.count() >= full.length) {
          this.done.set(true);
          clearInterval(id);
          return;
        }
        this.count.update((c) => c + 1);
      }, 45);
      destroyRef.onDestroy(() => clearInterval(id));
    });
  }
}
