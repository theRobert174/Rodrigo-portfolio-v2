import { ChangeDetectionStrategy, Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { NgOptimizedImage, SlicePipe } from '@angular/common';
import { PROJECTS } from '../content/content';
import { Project } from '../content/types';
import { hashModal } from '../core/hash-modal';
import { I18n } from '../core/i18n';
import { TranslatePipe, UiPipe } from '../core/i18n.pipes';
import { Gallery } from '../ui/gallery';
import { Icon } from '../ui/icon';
import { Modal } from '../ui/modal';
import { Pending } from '../ui/pending';
import { Placeholder } from '../ui/placeholder';
import { Reveal } from '../ui/reveal';

type Filter = 'all' | 'live' | 'private';

@Component({
  selector: 'app-projects',
  imports: [TranslatePipe, UiPipe, Gallery, Icon, Modal, Pending, Placeholder, Reveal, NgOptimizedImage, SlicePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly lang = inject(I18n).lang;
  private readonly hash = hashModal('proyecto-', 'proyectos');

  protected readonly filters: { id: Filter; key: 'projAll' | 'projLive' | 'projPrivate' }[] = [
    { id: 'all', key: 'projAll' },
    { id: 'live', key: 'projLive' },
    { id: 'private', key: 'projPrivate' },
  ];
  protected readonly filter = signal<Filter>('all');
  protected readonly visible = computed(() => {
    const f = this.filter();
    return f === 'all' ? PROJECTS : PROJECTS.filter((p) => p.kind === f);
  });
  protected readonly counts: Record<Filter, number> = {
    all: PROJECTS.length,
    live: PROJECTS.filter((p) => p.kind === 'live').length,
    private: PROJECTS.filter((p) => p.kind === 'private').length,
  };

  protected readonly selected = signal<Project | null>(null);

  /**
   * Si la página se abre directo en Proyectos (#proyectos o #proyecto-…), sus imágenes
   * son lo primero que se ve (LCP) y se cargan con prioridad. Si no, se cargan en diferido.
   */
  protected readonly eager = this.hash.initial() !== null || location.hash === '#proyectos';

  constructor() {
    afterNextRender(() => {
      const slug = this.hash.initial();
      const project = PROJECTS.find((p) => p.slug === slug);
      if (project) this.open(project);
    });
  }

  protected open(project: Project): void {
    this.selected.set(project);
    this.hash.opened(project.slug);
  }

  protected close(): void {
    this.selected.set(null);
    this.hash.closed();
  }

  /** Dominio de cada proyecto en vivo, para el botón del modal ("lsr-store.rodrigomartinez.dev"). */
  protected readonly hosts: Record<string, string> = Object.fromEntries(
    PROJECTS.map((p) => [p.slug, p.kind === 'live' ? p.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : '']),
  );
}
