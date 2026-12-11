<script lang="ts">
  import type { PageData } from './$types';
  import BasicContainer from '$lib/components/ui/BasicContainer.svelte';

  interface Props {
    data: PageData;
  }

  let { data }: Props = $props();

  const dateFormat = new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'long',
    timeZone: 'UTC'
  });
</script>

<svelte:head>
  <title>{data.document.title} — Laetitia Rizzello</title>
  <meta name="description" content={data.document.description} />
</svelte:head>

{#key data.document.slug}
  <BasicContainer>
    <article
      class="box-border w-full max-w-[900px] px-6 py-12 text-[var(--color4)] min-[801px]:px-12 min-[801px]:py-16"
    >
      <h1
        class="text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.15] font-bold"
      >
        {data.document.title}
      </h1>

      <p class="mt-4 text-base">
        Dernière mise à jour :
        <time datetime={data.document.updatedAt}>
          {dateFormat.format(new Date(data.document.updatedAt))}
        </time>
      </p>

      <div
        class="mt-10 text-lg leading-relaxed [&_a]:text-[length:inherit] [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-[var(--color3)] [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:text-[1.75rem] [&_h2]:leading-tight [&_h3]:mt-6 [&_h3]:mb-2 [&_li]:mt-2 [&_ol]:my-4 [&_ol]:pl-6 [&_p]:mt-4 [&_p]:text-[length:inherit] [&_ul]:my-4 [&_ul]:pl-6"
      >
        <!-- Safe: the Markdown only comes from the repository. -->
        {@html data.html}
      </div>
    </article>
  </BasicContainer>
{/key}
