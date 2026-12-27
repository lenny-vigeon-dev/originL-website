<!--
---
component: PricingIntro
category: section
description: Heading about how a session unfolds, with free content below it and a photo of the consultation room beside it. Use to introduce the session steps.
---
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import Photo from '$lib/components/ui/Photo.svelte';

  interface Props {
    imageSrc?: string;
    imageAlt?: string;
    children?: Snippet;
  }

  let {
    imageSrc = '/salle_reflexo.jpg',
    imageAlt = 'La salle de consultation de Laetitia Rizzello',
    children
  }: Props = $props();
</script>

<div
  class="grid grid-cols-1 items-start gap-8 min-[1001px]:grid-cols-2 min-[1001px]:gap-12"
>
  <div class="min-w-0">
    <header class="text-center min-[1001px]:text-left">
      <p
        class="m-0 mb-4 text-base tracking-[0.12em] text-[var(--color4)] uppercase"
      >
        Déroulement d’une séance
      </p>

      <h2
        class="m-0 font-[family-name:var(--font-title)] text-[clamp(2rem,4vw,3.25rem)] leading-[1.2] font-bold text-[var(--color4)]"
      >
        Un accompagnement à votre rythme
      </h2>
    </header>

    {#if children}
      <div class="mt-8">
        {@render children()}
      </div>
    {/if}
  </div>

  <Photo src={imageSrc} alt={imageAlt} />
</div>