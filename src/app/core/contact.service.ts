import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';

export type ContactReason = 'job' | 'project' | 'other';

export interface ContactMessage {
  name: string;
  email: string;
  reason: ContactReason;
  message: string;
}

/** Por qué falló el envío: demasiados intentos seguidos o cualquier otro problema. */
export type ContactError = 'rateLimited' | 'failed';

/**
 * Envía el formulario al Worker de Cloudflare (`cloudflare/worker.js`), que lo
 * reenvía por Email Routing. No hay claves en el cliente: el Worker solo acepta
 * peticiones del mismo origen y limita a 3 envíos por minuto por IP.
 */
@Service()
export class ContactService {
  private readonly http = inject(HttpClient);

  async send(message: ContactMessage): Promise<ContactError | null> {
    try {
      await firstValueFrom(
        this.http.post<{ success: true }>('/api/contact', message).pipe(timeout(20_000)),
      );
      return null;
    } catch (error) {
      return error instanceof HttpErrorResponse && error.status === 429 ? 'rateLimited' : 'failed';
    }
  }
}
