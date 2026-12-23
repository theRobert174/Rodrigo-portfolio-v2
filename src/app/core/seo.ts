import { DOCUMENT, Service, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { CONTACT, PROFILE, STACK } from '../content/content';
import { Lang } from '../content/types';
import { I18n, LANG_PATH } from './i18n';
import { UI } from './ui-strings';

const SITE = 'https://rodrigomartinez.dev';

/** Título, descripción, vista previa al compartir, URL canónica y datos estructurados por idioma. */
@Service()
export class Seo {
  private readonly doc = inject(DOCUMENT);

  constructor() {
    const i18n = inject(I18n);
    const title = inject(Title);
    const meta = inject(Meta);

    effect(() => {
      const lang = i18n.lang();
      const url = SITE + LANG_PATH[lang];
      const text = `${PROFILE.name} · ${PROFILE.headline[lang]}`;
      const description = UI.metaDescription[lang];
      const image = `${SITE}/og/${lang}.png`;

      this.doc.documentElement.lang = lang;
      title.setTitle(text);
      meta.updateTag({ name: 'description', content: description });
      meta.updateTag({ property: 'og:url', content: url });
      meta.updateTag({ property: 'og:title', content: text });
      meta.updateTag({ property: 'og:description', content: description });
      meta.updateTag({ property: 'og:locale', content: lang === 'es' ? 'es_MX' : 'en_US' });
      meta.updateTag({ property: 'og:image', content: image });
      meta.updateTag({ property: 'og:image:alt', content: text });
      meta.updateTag({ name: 'twitter:title', content: text });
      meta.updateTag({ name: 'twitter:description', content: description });
      meta.updateTag({ name: 'twitter:image', content: image });

      this.head('link', 'canonical', { rel: 'canonical', href: url });
      this.head('script', 'person', { type: 'application/ld+json' }).textContent = JSON.stringify(
        person(lang, url),
      );
    });
  }

  /** Crea o reutiliza (también tras la hidratación) un elemento de <head>. */
  private head(tag: string, id: string, attrs: Record<string, string>): HTMLElement {
    let el = this.doc.getElementById(`seo-${id}`);
    if (!el) {
      el = this.doc.createElement(tag);
      el.id = `seo-${id}`;
      this.doc.head.appendChild(el);
    }
    for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
    return el;
  }
}

/** Datos estructurados (schema.org) que le dicen a Google de quién es la página. */
function person(lang: Lang, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    inLanguage: lang,
    mainEntity: {
      '@type': 'Person',
      name: PROFILE.name,
      alternateName: 'Rodrigo Antonio Martinez Macias',
      jobTitle: PROFILE.headline[lang],
      description: PROFILE.bio[lang],
      url: `${SITE}/`,
      image: `${SITE}/${PROFILE.photo}`,
      knowsAbout: STACK.map((s) => s.name),
      sameAs: CONTACT.links
        .filter((l) => l.kind === 'github' || l.kind === 'linkedin')
        .map((l) => l.href),
    },
  };
}
