# Env & Logging

- Secrets via `$env/*/private` only; never `$env/*/public` or client code
- Missing config → `console.error` + 503 French message
- Errors: log English detail server-side, return generic French `message` to client — never upstream error text
- No user data in logs (names, emails, message bodies); log only error kind / upstream `error.message`

```ts
if (error) {
  console.error('Contact email rejected:', error.message);
  return json({ message: 'Impossible d’envoyer le message.' }, { status: 502 });
}
```
