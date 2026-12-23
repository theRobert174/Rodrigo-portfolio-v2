import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { I18n, LANG_PATH } from '../core/i18n';
import { UiPipe } from '../core/i18n.pipes';
import { ThemeService } from '../core/theme';
import { UiKey } from '../core/ui-strings';
import { Icon } from '../ui/icon';

export const NAV: { id: string; key: UiKey }[] = [
  { id: 'sobre-mi', key: 'navAbout' },
  { id: 'experiencia', key: 'navExperience' },
  { id: 'proyectos', key: 'navProjects' },
  { id: 'formacion', key: 'navEducation' },
  { id: 'certificados', key: 'navCertificates' },
];

@Component({
  selector: 'app-header',
  imports: [UiPipe, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-scrolled]': 'scrolled()',
    '[class.is-menu-open]': 'menuOpen()',
    '(document:keydown.escape)': 'menuOpen.set(false)',
  },
  template: `
    <a class="skip" [href]="home() + '#contenido'">{{ 'skip' | ui: lang() }}</a>
    <div class="bar container">
      <a class="brand" [href]="home() + '#inicio'" aria-label="Rodrigo Martinez — inicio">
        <span class="brand__mark" aria-hidden="true">RM</span>
        <span class="brand__name">rodrigo<span class="brand__dot">.</span>dev</span>
      </a>

      <nav class="nav" [class.is-open]="menuOpen()" [attr.aria-label]="'menu' | ui: lang()" id="menu">
        <ul>
          @for (item of nav; track item.id) {
            <li>
              <a
                [href]="home() + '#' + item.id"
                [class.is-active]="active() === item.id"
                [attr.aria-current]="active() === item.id ? 'location' : null"
                (click)="menuOpen.set(false)"
                >{{ item.key | ui: lang() }}</a
              >
            </li>
          }
        </ul>
        <a class="btn btn--primary nav__cta" [href]="home() + '#contacto'" (click)="menuOpen.set(false)">{{ 'navContact' | ui: lang() }}</a>
      </nav>

      <div class="tools">
        <a class="lang mono" [href]="langPath[i18n.other()]" [attr.hreflang]="i18n.other()" (click)="i18n.toggle($event)" [attr.aria-label]="'switchLang' | ui: lang()">
          <span [class.is-on]="lang() === 'es'">ES</span><span aria-hidden="true">/</span><span [class.is-on]="lang() === 'en'">EN</span>
        </a>
        <button
          type="button"
          class="icon-btn"
          (click)="theme.toggle()"
          [attr.aria-label]="(theme.theme() === 'dark' ? 'themeToLight' : 'themeToDark') | ui: lang()"
        >
          <app-icon [name]="theme.theme() === 'dark' ? 'sun' : 'moon'" />
        </button>
        <button
          type="button"
          class="icon-btn menu-btn"
          aria-controls="menu"
          [attr.aria-expanded]="menuOpen()"
          [attr.aria-label]="(menuOpen() ? 'closeMenu' : 'menu') | ui: lang()"
          (click)="menuOpen.update((v) => !v)"
        >
          <app-icon [name]="menuOpen() ? 'close' : 'menu'" />
        </button>
      </div>
    </div>
  `,
  styleUrl: './header.scss',
})
export class Header {
  protected readonly i18n = inject(I18n);
  protected readonly lang = this.i18n.lang;
  protected readonly theme = inject(ThemeService);
  protected readonly nav = NAV;
  protected readonly langPath = LANG_PATH;
  /** Dirección de la página en el idioma actual, para los enlaces a secciones. */
  protected readonly home = computed(() => LANG_PATH[this.lang()]);
  protected readonly active = signal<string>('');
  protected readonly scrolled = signal(false);
  protected readonly menuOpen = signal(false);

  constructor() {
    const doc = inject(DOCUMENT);
    const destroyRef = inject(DestroyRef);

    // Con el menú móvil abierto, la página de atrás no se desplaza.
    effect(() => doc.documentElement.classList.toggle('is-menu-open', this.menuOpen()));

    afterNextRender(() => {
      const win = doc.defaultView!;
      const onScroll = () => this.scrolled.set(win.scrollY > 8);
      onScroll();
      win.addEventListener('scroll', onScroll, { passive: true });

      // Resalta en el menú la sección visible.
      const ids = [...NAV.map((n) => n.id), 'contacto'];
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) this.active.set(e.target.id);
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      ids.forEach((id) => {
        const el = doc.getElementById(id);
        if (el) io.observe(el);
      });

      destroyRef.onDestroy(() => {
        win.removeEventListener('scroll', onScroll);
        io.disconnect();
      });
    });
  }
}
