# API Response Shape

```ts
return json({ success: true });
return json({ message: 'Formulaire invalide.' }, { status: 400 });
```

- Errors: `{ message }` only (no `success: false`) + non-2xx status
- Client checks `response.ok`, never the body, to detect failure
- `message` is French, safe to display to the visitor
