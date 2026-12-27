<!--
---
component: PicText2
category: container
description: Two-column row with a photo on one side and free content on the other, stacked on mobile. Use to illustrate a block of text; the photo side can be swapped.
---
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import Photo, { type PhotoOptions } from '$lib/components/ui/Photo.svelte';

  interface Props {
    left?: boolean;
    img_path: string;
    img_alt: string;
    /** Crop, size or zoom overrides for the photo. */
    photo?: PhotoOptions;
    background_color_img?: string;
    background_color_content?: string;
    children?: Snippet;
  }

  let {
    left = true,
    img_path,
    img_alt,
    photo = {},
    background_color_img = 'transparent',
    background_color_content = 'transparent',
    children
  }: Props = $props();
</script>

<div
  class={[
    'flex w-full flex-col bg-[var(--color1)]',
    left ? 'min-[1001px]:flex-row' : 'min-[1001px]:flex-row-reverse'
  ]}
>
  <div
    class="flex min-w-0 flex-1 items-center justify-center p-8 min-[1001px]:p-20"
    style:background-color={background_color_img}
  >
    <Photo src={img_path} alt={img_alt} {...photo} />
  </div>
  <div
    class="flex-[2] p-8 min-[1001px]:p-20"
    style:background-color={background_color_content}
  >
    {@render children?.()}
  </div>
</div>