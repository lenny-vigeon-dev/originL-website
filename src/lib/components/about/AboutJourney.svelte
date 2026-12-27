<!--
---
component: AboutJourney
category: section
description: Laetitia's portrait beside the story of her career, with an optional slot below the text for a link. Use to introduce her on the home or about page.
---
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import PicText2 from '$lib/components/ui/PicText2.svelte';
  import Title from '$lib/components/ui/Title.svelte';

  interface Props {
    title?: string;
    /** Contenu affiché sous le texte, par exemple un lien « Lire plus ». */
    children?: Snippet;
  }

  let { title = 'Mon parcours', children }: Props = $props();
</script>

<PicText2
  left={true}
  img_path="/laetitia.jpg"
  img_alt="Laetitia Rizzello, réflexologue à Bussy-Saint-Georges"
  background_color_img="var(--color5)"
  background_color_content="var(--color5)"
>
  <Title {title} position="center">
    <div
      class="w-full [&_p]:m-0 [&_p]:text-[1.5rem] [&_p]:leading-relaxed [&_p+p]:mt-6"
    >
      <p>
        Écouter, comprendre et aider les autres à se sentir mieux
        ont toujours été des valeurs importantes pour moi. Curieuse
        de la psychologie humaine et attentive aux liens entre le corps
        et l’esprit, je me suis progressivement tournée vers les approches
        naturelles du bien-être.
      </p>

      <p>
        J’ai décidé de concrétiser cette vocation en me formant
        à la réflexologie auprès de l’École À Fleur de Peau,
        dans le cadre d’une formation RNCP.
      </p>

      <p>
        Je poursuis aujourd’hui mes recherches et mes apprentissages
        autour de différentes méthodes traditionnelles chinoises.
      </p>

      <p>
        Mon souhait est de proposer un accompagnement personnalisé
        fondé sur l’écoute, la bienveillance et une approche globale
        de la personne.
      </p>
    </div>

    {#if children}
      <div class="mt-8">
        {@render children()}
      </div>
    {/if}
  </Title>
</PicText2>
