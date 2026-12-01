# Breakpoints

Mobile-first. Two canonical breakpoints:

| Variant         | Use                                                                 |
|-----------------|---------------------------------------------------------------------|
| `min-[801px]:`  | Tablet/desktop (pairs with `@media (max-width: 800px)` in styles.css) |
| `min-[1001px]:` | Wide / multi-column layouts                                         |

```svelte
<h2 class="text-[2em] min-[801px]:text-[3em]">
```

- Don't use Tailwind `sm:`/`md:`/`lg:`
- Other px values only when a component's content genuinely breaks elsewhere
