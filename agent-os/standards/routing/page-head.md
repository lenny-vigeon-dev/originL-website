# Page Head

Every `+page.svelte` (home included) sets title + description:

```svelte
<svelte:head>
  <title>Questions fréquentes — Laetitia Rizzello</title>
  <meta name="description" content="…" />
</svelte:head>
```

- Title format: `{Page} — Laetitia Rizzello` (em dash)
- Dynamic pages derive both from data with a fallback: `{data.practice?.title ?? 'Mes pratiques'}`
- Description in French, one sentence
