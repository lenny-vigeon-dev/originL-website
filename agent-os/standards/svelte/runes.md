# Svelte 5 Runes

New code uses runes only. Legacy code may stay until refactored.

```svelte
<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    title: string;
    children?: Snippet;
  }

  let { title, children }: Props = $props();
  let open = $state(false);
</script>

<button onclick={() => (open = !open)}>{title}</button>
{@render children?.()}
```

- No `export let`, `<slot>`, `on:click`, `$:` in new code
- Children are optional: `children?: Snippet` + `{@render children?.()}`
