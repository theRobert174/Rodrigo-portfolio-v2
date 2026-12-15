import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CERTIFICATES, PROFILE, PROJECTS, STACK } from '../content/content';
import { StackLevel } from '../content/types';
import { I18n } from '../core/i18n';
import { TranslatePipe, UiPipe } from '../core/i18n.pipes';
import { UiKey } from '../core/ui-strings';
import { Icon } from '../ui/icon';
import { Reveal } from '../ui/reveal';

const LEVEL_KEY: Record<StackLevel, UiKey> = {
  advanced: 'levelAdvanced',
  intermediate: 'levelIntermediate',
  basic: 'levelBasic',
};
const LEVEL_DOTS: Record<StackLevel, number> = { advanced: 3, intermediate: 2, basic: 1 };

@Component({
  selector: 'app-about',
  imports: [TranslatePipe, UiPipe, Icon, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="sobre-mi" class="section container" aria-labelledby="about-title">
      <header class="section__head" appReveal>
        <p class="eyebrow mono">01</p>
        <h2 id="about-title">{{ 'aboutTitle' | ui: lang() }}</h2>
      </header>

      <div class="about">
        <div class="about__bio" appReveal>
          <p class="lead">{{ profile.bio | t: lang() }}</p>
          <dl class="facts-list">
            <div>
              <dt>{{ 'aboutLocation' | ui: lang() }}</dt>
              <dd><app-icon name="pin" [size]="16" /> {{ profile.location | t: lang() }}</dd>
            </div>
            <div>
              <dt>{{ 'aboutModality' | ui: lang() }}</dt>
              <dd>{{ profile.modality | t: lang() }}</dd>
            </div>
            <div>
              <dt>{{ 'aboutLanguages' | ui: lang() }}</dt>
              <dd>
                @for (l of profile.languages; track $index) {
                  <span>{{ l.name | t: lang() }} <span class="muted">· {{ l.level | t: lang() }}</span></span>
                }
              </dd>
            </div>
          </dl>
        </div>

        <ul class="stats" appReveal>
          @for (s of stats(); track s.label) {
            <li>
              <strong>{{ s.value }}</strong>
              <span>{{ s.label }}</span>
            </li>
          }
        </ul>
      </div>

      <h3 class="sub" appReveal>{{ 'stackTitle' | ui: lang() }}</h3>
      <ul class="stack" appReveal>
        @for (s of stack; track s.name) {
          <li class="stack__item" [class.is-featured]="s.featured">
            <span class="stack__name">{{ s.name }}</span>
            <span class="stack__cat mono">{{ s.category | t: lang() }}</span>
            <span class="stack__level" [attr.aria-label]="levelKey[s.level] | ui: lang()">
              <span class="dots" aria-hidden="true">
                @for (d of [1, 2, 3]; track d) {
                  <i [class.on]="d <= levelDots[s.level]"></i>
                }
              </span>
              <span class="mono">{{ levelKey[s.level] | ui: lang() }}@if (s.years) { · {{ s.years }} {{ 'yearsShort' | ui: lang() }}}</span>
            </span>
          </li>
        }
      </ul>
    </section>
  `,
  styleUrl: './about.scss',
})
export class About {
  private readonly i18n = inject(I18n);
  protected readonly lang = this.i18n.lang;
  protected readonly profile = PROFILE;
  protected readonly stack = STACK;
  protected readonly levelKey = LEVEL_KEY;
  protected readonly levelDots = LEVEL_DOTS;

  protected readonly stats = computed(() => [
    { value: `${PROFILE.yearsOfExperience}`, label: this.i18n.ui('aboutYears') },
    { value: `${PROJECTS.length}`, label: this.i18n.ui('aboutProjects') },
    { value: `${CERTIFICATES.filter((c) => c.status === 'done').length}`, label: this.i18n.ui('aboutCerts') },
  ]);
}
