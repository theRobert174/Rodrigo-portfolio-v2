import assert from 'node:assert/strict';
import { test } from 'node:test';
import { handleContact } from './contact.js';

const message = {
  name: 'María López',
  email: 'maria@example.com',
  reason: 'job',
  message: '¡Hola! Me interesa tu trabajo.',
};
const env = { CONTACT_RATE_LIMITER: { limit: async () => ({ success: true }) } };
function request(body = message, headers = {}) {
  return new Request('https://rodrigomartinez.dev/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: 'https://rodrigomartinez.dev',
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}
const neverSend = () => assert.fail('Invalid requests must not send email');

test('sends UTF-8 text to the fixed recipient with a safe Reply-To', async () => {
  let sent;
  const response = await handleContact(request(), env, async (email) => {
    sent = email;
  });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });
  assert.equal(sent.from, 'contact@rodrigomartinez.dev');
  assert.equal(sent.to, 'rodrigomtzmacias@gmail.com');
  assert.match(sent.raw, /Reply-To: maria@example.com\r\n/);
  assert.match(sent.raw, /Subject: \[Portafolio\] Oferta de empleo\r\n/);
  const body = Buffer.from(sent.raw.split('\r\n\r\n')[1], 'base64').toString('utf8');
  assert.match(body, /María López/);
  assert.match(body, /¡Hola!/);
});

test('rejects invalid fields, whitespace and header injection', async () => {
  for (const body of [
    null,
    {},
    { ...message, name: ' ' },
    { ...message, message: ' ' },
    { ...message, email: 'x@example.com\r\nBcc: other@example.com' },
    { ...message, message: 'x'.repeat(5001) },
    { ...message, name: 42 },
    { ...message, reason: 'spam' },
  ]) {
    assert.equal((await handleContact(request(body), env, neverSend)).status, 400);
  }
});

test('rejects malformed JSON and excessive actual or declared body size', async () => {
  assert.equal((await handleContact(request('{'), env, neverSend)).status, 400);
  assert.equal((await handleContact(request('x'.repeat(33_000)), env, neverSend)).status, 413);
  assert.equal(
    (await handleContact(request(message, { 'Content-Length': '33000' }), env, neverSend)).status,
    413,
  );
});

test('rejects cross-origin requests, unsupported types and methods', async () => {
  assert.equal(
    (await handleContact(request(message, { Origin: 'https://other.example' }), env, neverSend))
      .status,
    403,
  );
  assert.equal(
    (await handleContact(request(message, { 'Content-Type': 'text/plain' }), env, neverSend))
      .status,
    415,
  );
  const response = await handleContact(
    new Request('https://rodrigomartinez.dev/api/contact'),
    env,
    neverSend,
  );
  assert.equal(response.status, 405);
  assert.equal(response.headers.get('Allow'), 'POST');
});

test('rate limits using the Cloudflare client IP', async () => {
  const limited = {
    CONTACT_RATE_LIMITER: {
      limit: async ({ key }) => {
        assert.equal(key, '192.0.2.1');
        return { success: false };
      },
    },
  };
  const response = await handleContact(
    request(message, { 'CF-Connecting-IP': '192.0.2.1' }),
    limited,
    neverSend,
  );
  assert.equal(response.status, 429);
  assert.equal(response.headers.get('Retry-After'), '60');
});

test('does not report success when delivery fails', async () => {
  const response = await handleContact(request(), env, async () => {
    throw new Error('provider unavailable');
  });
  assert.equal(response.status, 502);
  assert.deepEqual(await response.json(), { error: 'delivery_failed' });
});
