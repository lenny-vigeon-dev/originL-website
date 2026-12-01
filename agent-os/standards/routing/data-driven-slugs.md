# Data-Driven Slug Routes

Practice pages = one route: `/practices/[[slug]]`. Slug is the entry's `id` in `$lib/data/practice-information.ts`.

Add a practice: append an entry + extend the `PracticeId` union. Never create a dedicated route.

```ts
export const load = (({ params }) => {
  if (!params.slug) return { practice: null }; // overview
  const practice = practiceInformation.find((p) => p.id === params.slug);
  if (!practice) error(404, 'Cette pratique est introuvable.');
  return { practice };
}) satisfies PageLoad;
```

- Every dynamic route: lookup miss → `error(404, '<French msg>')`
- Use `satisfies PageLoad`, not a type annotation
