# Keyed {#each}

Always key `{#each}` blocks. Key priority:

1. `id` → `(offer.id)`
2. Unique field → `(item.question)`, `(practice.url)`
3. The string itself → `(feature)`
4. Index → `(i)` — only for static lists that never reorder

```svelte
{#each pricingOffers as offer (offer.id)}
{#each Object.entries(nav) as [label, href] (label)}
{#each practice.introduction as paragraph, i (i)}
```
