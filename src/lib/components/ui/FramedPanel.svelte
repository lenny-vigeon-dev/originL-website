<!--
---
component: FramedPanel
category: container
description: Full-width page band showing its content in a light panel surrounded by a thick darker frame. Use to set a key message or a page section apart from the rest.
---
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import Tile from '$lib/components/ui/Tile.svelte';

  interface Props {
    children?: Snippet;
  }

  let { children }: Props = $props();
</script>

<Tile bg_color="var(--color5)">
  <div
    class="box-border w-full min-w-0 bg-[var(--color1)] p-8 min-[1001px]:p-20"
  >
    {@render children?.()}
  </div>
</Tile>
