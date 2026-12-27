<!--
---
component: Footer
category: navigation
description: Page footer listing the links to the legal documents. Already included in BasicContainer; add it directly only on pages that do not use it.
---
-->
<script lang="ts">
  import { legalDocuments } from '$lib/data/legal-documents';
</script>

<footer class="w-full bg-[var(--color5)]">
  <div
    class="flex flex-col items-center gap-2 p-4 min-[801px]:flex-row min-[801px]:flex-wrap min-[801px]:justify-around min-[801px]:gap-x-8"
  >
    {#each legalDocuments as { slug, title } (slug)}
      <a href="/legal/{slug}" class="text-center">{title}</a>
    {/each}
  </div>
</footer>
