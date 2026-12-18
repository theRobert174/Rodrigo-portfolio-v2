import { EmailMessage } from 'cloudflare:email';
import { handleContact } from './contact.js';

// Solo pasan por aquí /api/* y las rutas del sitio anterior (ver run_worker_first
// en wrangler.jsonc); el resto lo sirve Cloudflare directo desde los assets.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      return handleContact(request, env, ({ from, to, raw }) =>
        env.CONTACT_EMAIL.send(new EmailMessage(from, to, raw)),
      );
    }
    if (url.pathname.startsWith('/api/')) {
      return Response.json({ error: 'not_found' }, { status: 404 });
    }

    // El portafolio anterior vivía en /es/ y /en/: mandamos esos enlaces viejos a la portada.
    if (/^\/(es|en)(\/|$)/.test(url.pathname)) {
      return Response.redirect(new URL('/', url), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
