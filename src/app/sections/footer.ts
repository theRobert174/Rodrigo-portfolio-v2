import { ChangeDetectionStrategy, Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { VERSION } from '@angular/core';
import { CONTACT, PROFILE } from '../content/content';
import { hashModal } from '../core/hash-modal';
import { I18n } from '../core/i18n';
import { UiPipe } from '../core/i18n.pipes';
import { Icon, IconName } from '../ui/icon';
import { Modal } from '../ui/modal';
import { Pending } from '../ui/pending';

@Component({
  selector: 'app-footer',
  imports: [UiPipe, Icon, Modal, Pending],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="container footer__bar">
        <p class="mono muted">© {{ year }} {{ name }} · {{ 'footerBuilt' | ui: lang() }} {{ ngVersion }}</p>
        <ul class="footer__links">
          @for (l of links; track l.kind) {
            <li>
              <a class="icon-btn" [href]="l.href" [attr.aria-label]="l.label" [attr.target]="l.kind === 'email' ? null : '_blank'" rel="noopener">
                <app-icon [name]="icons[l.kind]" />
              </a>
            </li>
          }
        </ul>
        <div class="footer__end">
          <button type="button" class="link-btn" (click)="openHow()">{{ 'footerHow' | ui: lang() }}</button>
          <button type="button" class="link-btn" (click)="i18n.toggle()">{{ lang() === 'es' ? 'English' : 'Español' }}</button>
          <a class="icon-btn" href="#inicio" [attr.aria-label]="'footerTop' | ui: lang()"><app-icon name="arrowUp" /></a>
        </div>
      </div>
    </footer>

    @defer (when how()) {
      <app-modal [open]="how()" [label]="'footerHow' | ui: lang()" (closed)="closeHow()">
        <h2 class="how__title">{{ 'footerHow' | ui: lang() }}</h2>
        <p class="muted">{{ 'howIntro' | ui: lang() }}</p>
        <ul class="how">
          @for (item of howItems(); track $index) {
            <li><span class="mono how__k">{{ item[0] }}</span><span>{{ item[1] }}</span></li>
          }
        </ul>
        <div class="how__foot">
          <span class="mono muted">{{ 'howLighthouse' | ui: lang() }}: —</span>
          <app-pending [items]="['Puntuación de Lighthouse (después de publicar)', 'Enlace al repositorio']" />
        </div>
      </app-modal>
    }
  `,
  styles: `
    .footer { border-top: 1px solid var(--line); margin-top: 4rem; }
    .footer__bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding-block: 1.75rem;
      font-size: 0.8125rem;
    }
    p { margin: 0; }
    .footer__links { display: flex; gap: 0.25rem; margin: 0; padding: 0; list-style: none; }
    .footer__end { display: flex; align-items: center; gap: 1rem; }
    .link-btn {
      border: 0; background: none; padding: 0; font: inherit; font-size: 0.8125rem;
      color: var(--muted); cursor: pointer; text-decoration: underline; text-underline-offset: 0.25em;
    }
    .link-btn:hover { color: var(--text); }
    .how__title { margin: 0 0 0.5rem; font: 600 1.5rem/1.2 var(--font-display); }
    .how { display: grid; gap: 0.75rem; margin: 1.5rem 0; padding: 0; list-style: none; }
    .how li { display: grid; grid-template-columns: 9rem 1fr; gap: 1rem; padding-bottom: 0.75rem; border-bottom: 1px solid var(--line); }
    .how__k { color: var(--accent); font-size: 0.8125rem; padding-top: 0.125rem; }
    .how__foot { display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; font-size: 0.8125rem; }
    @media (max-width: 560px) { .how li { grid-template-columns: 1fr; gap: 0.25rem; } }
  `,
})
export class Footer {
  protected readonly i18n = inject(I18n);
  protected readonly lang = this.i18n.lang;
  protected readonly year = new Date().getFullYear();
  protected readonly name = PROFILE.name;
  protected readonly ngVersion = `${VERSION.major}`;
  protected readonly links = CONTACT.links;
  protected readonly icons: Record<string, IconName> = { email: 'mail', linkedin: 'linkedin', github: 'github', whatsapp: 'whatsapp' };
  protected readonly how = signal(false);
  private readonly hash = hashModal('como-esta-hecho', 'inicio');

  /** Lista del modal "Cómo está hecho", recalculada solo cuando cambia el idioma. */
  protected readonly howItems = computed<[string, string][]>(() => {
    const es = this.lang() === 'es';
    return [
      ['Angular ' + VERSION.full, es ? 'Componentes standalone, signals y sin Zone.js.' : 'Standalone components, signals and no Zone.js.'],
      ['@defer', es ? 'Los modales se cargan solo cuando se abren.' : 'Modals load only when opened.'],
      ['i18n', es ? 'ES/EN con pipes puros y sin librerías; el idioma inicial sale del navegador.' : 'ES/EN with pure pipes and no libraries; the initial language comes from the browser.'],
      ['Signal Forms', es ? 'El formulario de contacto usa la API de formularios con signals.' : 'The contact form uses the signal-based forms API.'],
      [es ? 'Contenido' : 'Content', es ? 'Un solo archivo tipado; cambiar un texto no toca componentes.' : 'One typed file; changing copy never touches components.'],
      ['UI', es ? 'Sin librería de componentes: <dialog> nativo, CSS propio, modo claro y oscuro.' : 'No component library: native <dialog>, hand-written CSS, light and dark mode.'],
      [es ? 'Accesibilidad' : 'Accessibility', es ? 'Navegable con teclado y respeta prefers-reduced-motion.' : 'Keyboard navigable and respects prefers-reduced-motion.'],
    ];
  });

  constructor() {
    afterNextRender(() => {
      if (this.hash.initial() === '') this.openHow();
    });
  }

  protected openHow(): void {
    this.how.set(true);
    this.hash.opened('');
  }

  protected closeHow(): void {
    this.how.set(false);
    this.hash.closed();
  }
}
