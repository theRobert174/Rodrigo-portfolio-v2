import { ChangeDetectionStrategy, Component } from '@angular/core';
import { About } from './sections/about';
import { Certificates } from './sections/certificates';
import { Contact } from './sections/contact';
import { Education } from './sections/education';
import { Experience } from './sections/experience';
import { Footer } from './sections/footer';
import { Header } from './sections/header';
import { Hero } from './sections/hero';
import { Projects } from './sections/projects';

/** Sitio de una sola página. El orden de las secciones sigue el mapa acordado. */
@Component({
  selector: 'app-root',
  imports: [Header, Hero, About, Experience, Projects, Education, Certificates, Contact, Footer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-header />
    <main id="contenido" tabindex="-1">
      <app-hero />
      <app-about />
      <app-experience />
      <app-projects />
      <app-education />
      <app-certificates />
      <app-contact />
    </main>
    <app-footer />
  `,
})
export class App {}
