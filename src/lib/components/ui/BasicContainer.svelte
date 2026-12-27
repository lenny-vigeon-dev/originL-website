<!--
---
component: BasicContainer
category: container
description: Scrollable page wrapper that centers the content and adds the footer, which can be hidden. Use as the outer element of a page.
---
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import Footer from '$lib/components/layout/Footer.svelte';

  interface Props {
    /** Hide only where the legal links stay reachable another way. */
    showFooter?: boolean;
    children?: Snippet;
  }

  let { showFooter = true, children }: Props = $props();
</script>

<div
  class="content h-full min-h-0 w-full min-w-0 overflow-x-hidden overflow-y-auto"
>
  <div class="flex w-full min-w-0 flex-col items-center">
    {@render children?.()}
    {#if showFooter}
      <Footer />
    {/if}
  </div>
</div>