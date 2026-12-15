import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { JOBS } from '../content/content';
import { I18n } from '../core/i18n';
import { TranslatePipe, UiPipe, MonthPipe, DurationPipe } from '../core/i18n.pipes';
import { Pending } from '../ui/pending';
import { Reveal } from '../ui/reveal';

@Component({
  selector: 'app-experience',
  imports: [TranslatePipe, UiPipe, MonthPipe, DurationPipe, Pending, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="experiencia" class="section container" aria-labelledby="exp-title">
      <header class="section__head" appReveal>
        <p class="eyebrow mono">02</p>
        <h2 id="exp-title">{{ 'expTitle' | ui: lang() }}</h2>
      </header>

      <ol class="timeline">
        @for (job of jobs; track $index) {
          <li class="job" appReveal>
            <div class="job__when mono">
              <span>{{ job.start | month: lang() }} — {{ job.end ? (job.end | month: lang()) : ('expPresent' | ui: lang()) }}</span>
              <span class="muted">{{ job.start | duration: job.end : lang() }}</span>
            </div>
            <span class="job__node" aria-hidden="true"></span>
            <article class="job__body">
              <header>
                <h3>{{ job.role | t: lang() }}</h3>
                <p class="job__company">
                  @if (job.companyUrl) {
                    <a [href]="job.companyUrl" target="_blank" rel="noopener">{{ job.company }}</a>
                  } @else {
                    {{ job.company }}
                  }
                  <span class="muted"> · {{ job.type | t: lang() }} · {{ job.place | t: lang() }}</span>
                </p>
              </header>
              <p class="job__summary">{{ job.summary | t: lang() }}</p>
              @if (job.achievements.length) {
                <ul class="job__wins">
                  @for (a of job.achievements; track $index) {
                    <li>{{ a | t: lang() }}</li>
                  }
                </ul>
              }
              <div class="job__foot">
                @if (job.tech.length) {
                  <ul class="chips" aria-label="Tech">
                    @for (t of job.tech; track t) {
                      <li class="chip chip--sm">{{ t }}</li>
                    }
                  </ul>
                }
                <app-pending [items]="job.pending" />
              </div>
            </article>
          </li>
        }
      </ol>
    </section>
  `,
  styles: `
    .timeline {
      position: relative;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .job {
      display: grid;
      grid-template-columns: 11rem 1.5rem 1fr;
      gap: 0 1.25rem;
      position: relative;
    }
    .job + .job { margin-top: 0.5rem; }
    .job::before {
      content: '';
      position: absolute;
      left: calc(11rem + 1.25rem + 0.75rem - 0.5px);
      top: 1.6rem;
      bottom: -0.5rem;
      width: 1px;
      background: var(--line);
    }
    .job:last-child::before { bottom: 1rem; }
    .job__when {
      display: grid;
      align-content: start;
      gap: 0.25rem;
      padding-top: 1.5rem;
      font-size: 0.8125rem;
      font-variant-numeric: tabular-nums;
      text-align: right;
    }
    .job__node {
      justify-self: center;
      margin-top: 1.55rem;
      width: 0.75rem;
      height: 0.75rem;
      border-radius: 50%;
      border: 2px solid var(--accent);
      background: var(--bg);
      z-index: 1;
    }
    .job:first-child .job__node { background: var(--accent); }
    .job__body {
      padding: 1.25rem 1.5rem;
      border: 1px solid var(--line);
      border-radius: var(--radius);
      background: var(--surface);
      margin-bottom: 1rem;
    }
    h3 { margin: 0; font: 500 1.25rem/1.25 var(--font-display); }
    .job__company { margin: 0.25rem 0 0; font-size: 0.9375rem; }
    .job__summary { margin: 0.75rem 0 0; color: var(--muted); }
    .job__wins { margin: 0.75rem 0 0; padding-left: 1.25rem; display: grid; gap: 0.5rem; }
    .job__wins li::marker { color: var(--accent); }
    .job__foot {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      margin-top: 1.1rem;
    }
    @media (max-width: 720px) {
      .job { grid-template-columns: 1.25rem 1fr; gap: 0 0.9rem; }
      .job::before { left: calc(0.625rem - 0.5px); top: 1.6rem; }
      .job__when { grid-column: 2; grid-row: 1; text-align: left; padding: 0 0 0.6rem; display: flex; flex-wrap: wrap; gap: 0.5rem; }
      .job__node { grid-column: 1; grid-row: 1; margin-top: 0.1rem; }
      .job__body { grid-column: 2; }
    }
  `,
})
export class Experience {
  protected readonly lang = inject(I18n).lang;
  protected readonly jobs = JOBS;
}
