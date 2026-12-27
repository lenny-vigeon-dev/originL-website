<script lang="ts">
  import type { PracticeInformation } from '$lib/data/practice-information';
  import InfoPageSection from '$lib/components/practices/InfoPageSection.svelte';
  import PricePicText from '$lib/components/pricing/PricePicText.svelte';
  import InfoPageQA from '$lib/components/practices/InfoPageQA.svelte';
  import FAQAccordion from '$lib/components/faq/FAQAccordion.svelte';
  import Tile from '$lib/components/ui/Tile.svelte';
  import Title from '$lib/components/ui/Title.svelte';

  interface Props {
    practice: PracticeInformation;
  }

  let { practice }: Props = $props();
</script>

<InfoPageSection
  title={practice.title}
  imageSrc={practice.image}
  imageAlt={practice.imageAlt}
  ctaHref={null}
>
  {#each practice.introduction as paragraph, i (i)}
    <p>{paragraph}</p>
  {/each}
</InfoPageSection>

{#if practice.highlight}
  <section
    class="box-border w-full bg-[var(--color5)] px-6 py-12 min-[901px]:px-12"
    aria-label="À retenir"
  >
    <div
      class="mx-auto w-full max-w-[1000px] text-center text-[1.5rem] leading-relaxed text-[var(--color4)] [&_p]:m-0 [&_p]:text-[1.5rem] [&_p]:leading-relaxed [&_p+p]:mt-4"
    >
      <p><strong>{practice.highlight.lead}</strong></p>
      <p>{practice.highlight.text}</p>
    </div>
  </section>
{/if}

{#if practice.inSession.length > 0}
  <Tile bg_color="var(--color5)">
    <PricePicText show_card={practice.showPersonalizedCard}>
      <Title title="Cette pratique en séance :" position="center">
        <div
          class="w-full [&_p]:m-0 [&_p]:text-[1.5rem] [&_p]:leading-relaxed [&_p+p]:mt-6"
        >
          {#each practice.inSession as paragraph, i (i)}
            <p>{paragraph}</p>
          {/each}
        </div>
      </Title>
    </PricePicText>
  </Tile>
{/if}

{#if practice.questions.length > 0}
  <InfoPageQA title="Besoin d’informations complémentaires ?">
    {#each practice.questions as item (item.question)}
      <FAQAccordion question={item.question}>
        <p>{item.answer}</p>
      </FAQAccordion>
    {/each}
  </InfoPageQA>
{/if}