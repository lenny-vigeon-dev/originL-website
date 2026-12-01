# Endpoint Guards

Every public POST endpoint runs these, in order, before any side effect:

1. Same-origin → else 403: `if (request.headers.get('origin') !== url.origin)`
2. Parse body in try/catch → else 400
3. Honeypot: hidden `website` field; if filled, stop without sending
4. Validate server-side → else 400
   - `typeof x !== 'string'` checks first
   - `trim()`, then length bounds + format regex
   - Never rely on client `required`/`maxlength`
