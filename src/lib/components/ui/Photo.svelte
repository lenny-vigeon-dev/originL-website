<!--
---
component: Photo
category: media
description: Standalone photo with rounded corners and a thin border, in its natural shape by default, with crop, fit, position, width and zoom options. Use for any photo that is not a link.
---
-->
<script lang="ts" module>
  export interface PhotoOptions {
    /** Frame shape, e.g. "4/3". Defaults to the photo's own shape, uncropped. */
    ratio?: string;
    /** With `ratio`: "cover" crops, "contain" shows it all, "fill" deforms. */
    fit?: 'cover' | 'contain' | 'fill';
    /** Point kept in view when cropping or zooming, e.g. "center 30%". */
    position?: string;
    /** Displayed width, e.g. "575px" or "60%". Never exceeds the container. */
    width?: string;
    /** Scale of the photo inside its frame, e.g. 1.2. */
    zoom?: number;
    loading?: 'eager' | 'lazy';
    /** Layout only (margin, order, visibility). */
    class?: string;
  }
</script>

<script lang="ts">
  interface Props extends PhotoOptions {
    src: string;
    alt: string;
  }

  let {
    src,
    alt,
    ratio,
    fit = 'cover',
    position = 'center',
    width = '100%',
    zoom = 1,
    loading = 'eager',
    class: className = ''
  }: Props = $props();
</script>

<!-- Shared look of every standalone photo. Clickable cards style their own. -->
<figure
  class={[
    'm-0 box-border min-w-0 max-w-full overflow-hidden rounded-[20px] border border-[var(--color2)] bg-[var(--color5)]',
    className
  ]}
  style:width
>
  <img
    {src}
    {alt}
    {loading}
    class="block h-auto w-full"
    style:aspect-ratio={ratio}
    style:object-fit={fit}
    style:object-position={position}
    style:transform={zoom === 1 ? undefined : `scale(${zoom})`}
    style:transform-origin={position}
  />
</figure>
