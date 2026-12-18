import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import {
  FieldTree,
  FormField,
  FormRoot,
  email,
  form,
  minLength,
  required,
} from '@angular/forms/signals';
import { CONTACT } from '../content/content';
import {
  ContactError,
  ContactMessage,
  ContactReason,
  ContactService,
} from '../core/contact.service';
import { I18n } from '../core/i18n';
import { TranslatePipe, UiPipe } from '../core/i18n.pipes';
import { UiKey } from '../core/ui-strings';
import { Icon, IconName } from '../ui/icon';
import { Pending } from '../ui/pending';
import { Reveal } from '../ui/reveal';

const REASON_KEYS: Record<ContactReason, UiKey> = {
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
  private readonly contactService = inject(ContactService);
  protected readonly lang = this.i18n.lang;
  protected readonly contact = CONTACT;
  protected readonly copied = signal(false);

  /** Mensaje de estado bajo el botón; se recalcula solo cuando cambia `status`. */
  protected readonly statusKey = computed<UiKey | null>(() => {
    switch (this.status()) {
      case 'sent':
        return 'formSent';
      case 'rateLimited':
        return 'formRateLimited';
      case 'failed':
        return 'formFailed';
      default:
        return null;
    }
  });

  protected readonly icons: Record<string, IconName> = {
    email: 'mail',
    linkedin: 'linkedin',
    github: 'github',
    whatsapp: 'whatsapp',
  };

  protected readonly reasons = (Object.keys(REASON_KEYS) as ContactReason[]).map((id) => ({
    id,
    key: REASON_KEYS[id],
  }));

  /** Modelo del formulario (Signal Forms). */
  private readonly model = signal<ContactMessage>({
    name: '',
    email: '',
    reason: 'job',
    message: '',
  });

  /**
   * Resultado del último envío: null mientras no se ha enviado nada.
   * Vuelve a null en cuanto cambia cualquier campo, así no queda un "enviado" viejo.
   */
  protected readonly status = linkedSignal<ContactMessage, 'sent' | ContactError | null>({
    source: this.model,
    computation: () => null,
  });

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
          const error = await this.contactService.send(f().value());
          if (!error) f().reset({ name: '', email: '', reason: 'job', message: '' });
          this.status.set(error ?? 'sent');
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
