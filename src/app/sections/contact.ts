import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FieldTree, FormField, FormRoot, email, form, minLength, required } from '@angular/forms/signals';
import { CONTACT } from '../content/content';
import { I18n } from '../core/i18n';
import { TranslatePipe, UiPipe } from '../core/i18n.pipes';
import { UiKey } from '../core/ui-strings';
import { Icon, IconName } from '../ui/icon';
import { Pending } from '../ui/pending';
import { Reveal } from '../ui/reveal';

type Reason = 'job' | 'project' | 'other';

interface ContactMessage {
  name: string;
  email: string;
  reason: Reason;
  message: string;
}

const REASON_KEYS: Record<Reason, UiKey> = {
  job: 'formReasonJob',
  project: 'formReasonProject',
  other: 'formReasonOther',
};

/** Clave del mensaje de error que toca mostrar, o null si el campo está bien o no se ha tocado. */
function errorKey(field: FieldTree<string>): UiKey | null {
  const state = field();
  if (!state.touched() || state.valid()) return null;
  switch (state.errors()[0]?.kind) {
    case 'required':
      return 'formRequired';
    case 'email':
      return 'formBadEmail';
    case 'minLength':
      return 'formShort';
    default:
      return 'formRequired';
  }
}

@Component({
  selector: 'app-contact',
  imports: [TranslatePipe, UiPipe, Icon, Pending, Reveal, FormRoot, FormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly i18n = inject(I18n);
  protected readonly lang = this.i18n.lang;
  protected readonly contact = CONTACT;
  protected readonly copied = signal(false);
  protected readonly sent = signal(false);

  protected readonly icons: Record<string, IconName> = {
    email: 'mail',
    linkedin: 'linkedin',
    github: 'github',
    whatsapp: 'whatsapp',
  };

  protected readonly reasons = (Object.keys(REASON_KEYS) as Reason[]).map((id) => ({ id, key: REASON_KEYS[id] }));

  /** Modelo del formulario (Signal Forms). */
  private readonly model = signal<ContactMessage>({ name: '', email: '', reason: 'job', message: '' });

  protected readonly contactForm = form(
    this.model,
    (f) => {
      required(f.name);
      required(f.email);
      email(f.email);
      required(f.message);
      minLength(f.message, 20);
    },
    {
      name: 'contacto',
      submission: {
        action: async (f) => {
          this.openMail(f().value());
          return undefined;
        },
      },
    },
  );

  /** Mensajes de error por campo; se recalculan solo cuando cambia el estado del formulario. */
  protected readonly errors = computed(() => ({
    name: errorKey(this.contactForm.name),
    email: errorKey(this.contactForm.email),
    message: errorKey(this.contactForm.message),
  }));

  /**
   * Por ahora abre el programa de correo con el mensaje listo.
   * Pendiente: conectar un servicio de formularios cuando se defina el correo destino y el hosting.
   */
  private openMail({ name, email, reason, message }: ContactMessage): void {
    const subject = `[Portafolio] ${this.i18n.ui(REASON_KEYS[reason])} — ${name}`;
    const body = `${message}\n\n— ${name} <${email}>`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    this.sent.set(true);
  }

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1800);
    } catch {
      /* sin permiso de portapapeles */
    }
  }
}
