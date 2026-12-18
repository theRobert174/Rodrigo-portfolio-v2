const SENDER = 'contact@rodrigomartinez.dev';
const RECIPIENT = 'rodrigomtzmacias@gmail.com';
const MAX_BODY_BYTES = 32_768;
const REASONS = { job: 'Oferta de empleo', project: 'Proyecto freelance', other: 'Otro' };

function json(body, status = 200, headers = {}) {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', ...headers },
  });
}

// Limit actual bytes read as well as declared Content-Length.
async function readBody(request) {
  if (Number(request.headers.get('Content-Length')) > MAX_BODY_BYTES) {
    throw new RangeError('Body too large');
  }
  const reader = request.body?.getReader();
  if (!reader) return '';

  const decoder = new TextDecoder();
  let bytes = 0;
  let text = '';
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new RangeError('Body too large');
      }
      text += decoder.decode(value, { stream: true });
    }
    return text + decoder.decode();
  } finally {
    reader.releaseLock();
  }
}

function parseMessage(value) {
  if (!value || typeof value !== 'object') return null;
  const { name, email, reason, message } = value;
  if (![name, email, message].every((field) => typeof field === 'string')) return null;
  if (!Object.hasOwn(REASONS, reason)) return null;
  const result = { name: name.trim(), email: email.trim(), reason, message: message.trim() };
  if (
    !result.name ||
    result.name.length > 100 ||
    /[\r\n\x00-\x1f\x7f]/.test(result.name) ||
    result.email.length > 254 ||
    !/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)+$/.test(
      result.email,
    ) ||
    !result.message ||
    result.message.length > 5000 ||
    result.message.includes('\0')
  )
    return null;
  return result;
}

export function createEmail(message) {
  const reason = REASONS[message.reason];
  const text = `Nombre: ${message.name}\nCorreo: ${message.email}\nMotivo: ${reason}\n\n${message.message}`;
  // UTF-8 + base64 preserves accents and prevents input from becoming MIME headers.
  const encoded = btoa(String.fromCharCode(...new TextEncoder().encode(text)));
  const raw = [
    `From: Portfolio <${SENDER}>`,
    `To: ${RECIPIENT}`,
    `Reply-To: ${message.email}`,
    // Subject comes from a fixed list, never from visitor input.
    `Subject: [Portafolio] ${reason}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@rodrigomartinez.dev>`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    encoded.match(/.{1,76}/g).join('\r\n'),
    '',
  ].join('\r\n');
  return { from: SENDER, to: RECIPIENT, raw };
}

export async function handleContact(request, env, sendEmail) {
  if (request.method !== 'POST') {
    return json({ error: 'method_not_allowed' }, 405, { Allow: 'POST' });
  }
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) {
    return json({ error: 'origin_not_allowed' }, 403);
  }
  if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') {
    return json({ error: 'unsupported_media_type' }, 415);
  }

  try {
    const { success } = await env.CONTACT_RATE_LIMITER.limit({
      key: request.headers.get('CF-Connecting-IP') ?? 'local',
    });
    if (!success) {
      return json({ error: 'too_many_requests' }, 429, { 'Retry-After': '60' });
    }

    let value;
    try {
      value = JSON.parse(await readBody(request));
    } catch (error) {
      return json({ error: 'invalid_body' }, error instanceof RangeError ? 413 : 400);
    }
    const message = parseMessage(value);
    if (!message) return json({ error: 'invalid_fields' }, 400);

    await sendEmail(createEmail(message));
    return json({ success: true });
  } catch {
    // Do not log the visitor's contact information or message.
    console.error('Contact delivery failed');
    return json({ error: 'delivery_failed' }, 502);
  }
}
