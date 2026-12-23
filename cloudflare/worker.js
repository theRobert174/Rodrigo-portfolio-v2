import { EmailMessage } from 'cloudflare:email';
import { handleContact } from './contact.js';
import { oldPathTarget } from './old-paths.js';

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

    const moved = oldPathTarget(url.pathname);
    if (moved) return Response.redirect(new URL(moved, url), 301);

    return env.ASSETS.fetch(request);
  },
};
