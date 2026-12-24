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

<Tile bg_color="var(--color5)">
  <PricePicText
    left={true}
    img_path="/salle_reflexo.jpg"
    img_alt="Salle de consultation"
  >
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

<InfoPageQA title="Besoin d'informations complémentaires ?">
  {#each practice.questions as item (item.question)}
    <FAQAccordion question={item.question}>
      <p>{item.answer}</p>
    </FAQAccordion>
  {/each}
</InfoPageQA>