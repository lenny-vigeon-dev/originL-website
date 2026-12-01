# Tailwind + Theme Tokens

Style with inline Tailwind utilities. Reference theme vars (defined in `src/lib/styles.css`) via arbitrary values.

```svelte
<div class="bg-[var(--color5)] text-[var(--color4)] border-[var(--color2)] font-[family-name:var(--font-title)]">
```

Tokens: `--color1` bg cream · `--color2` borders/hover · `--color3` accent · `--color4` text/dark · `--color5` light card
Fonts: `--font-title` (Playfair) · `--font-body` (Avenir)

- Prefer tokens; other colors only when justified
- Dynamic values (bg images, prop colors) → `style:` directive
- `<style>` only when Tailwind can't: keyframes, complex selectors, pseudo-elements, third-party markup
