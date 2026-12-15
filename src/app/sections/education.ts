import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { STUDIES } from '../content/content';
import { I18n } from '../core/i18n';
import { TranslatePipe, UiPipe } from '../core/i18n.pipes';
import { Pending } from '../ui/pending';
import { Reveal } from '../ui/reveal';

@Component({
  selector: 'app-education',
  imports: [TranslatePipe, UiPipe, Pending, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="formacion" class="section container" aria-labelledby="edu-title">
      <header class="section__head" appReveal>
        <p class="eyebrow mono">04</p>
        <h2 id="edu-title">{{ 'eduTitle' | ui: lang() }}</h2>
      </header>

      <ul class="studies">
        @for (s of studies; track $index) {
          <li class="study" appReveal>
            <span class="study__years mono">{{ s.start }} — {{ s.end }}</span>
            <div>
              <h3>{{ s.title | t: lang() }}</h3>
              <p>{{ s.school | t: lang() }} <span class="muted">· {{ s.city }}</span></p>
              @if (s.detail) {
                <p class="muted">{{ s.detail | t: lang() }}</p>
              }
            </div>
            <span class="study__status mono">{{ s.status | t: lang() }}</span>
            <app-pending [items]="s.pending" />
          </li>
        }
      </ul>
    </section>
  `,
  styles: `
    .studies { margin: 0; padding: 0; list-style: none; display: grid; gap: 1rem; }
    .study {
      display: grid;
      grid-template-columns: 9rem 1fr auto;
      align-items: start;
      gap: 1.25rem;
      padding: 1.5rem;
      border: 1px solid var(--line);
      border-radius: var(--radius);
      background: var(--surface);
    }
    .study__years { font-size: 0.8125rem; color: var(--muted); padding-top: 0.25rem; font-variant-numeric: tabular-nums; }
    h3 { margin: 0; font: 500 1.25rem/1.3 var(--font-display); }
    p { margin: 0.5rem 0 0; }
    .study__status {
      font-size: 0.75rem;
      color: var(--mint);
      border: 1px solid color-mix(in oklab, var(--mint) 40%, transparent);
      border-radius: 6px;
      padding: 0.25rem 0.5rem;
    }
    @media (max-width: 640px) {
      .study { grid-template-columns: 1fr; gap: 0.5rem; }
      .study__status { justify-self: start; }
    }
  `,
})
export class Education {
  protected readonly lang = inject(I18n).lang;
  protected readonly studies = STUDIES;
}
