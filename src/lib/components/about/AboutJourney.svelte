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
        Depuis aussi loin que je me souvienne, j’ai toujours ressenti
        beaucoup d’empathie envers les personnes et les êtres vivants
        en général.
      </p>

      <p>
        Plus tard, je me suis intéressée aux méthodes naturelles,
        car j’ai toujours eu plaisir à prendre soin de mon entourage.
        L’équilibre et le bien-être ont progressivement pris
        une place importante dans ma vie.
      </p>

      <p>
        Cette sensibilité, mêlée à mon expérience personnelle,
        m’a amenée à découvrir différentes techniques naturelles,
        dont la réflexologie.
      </p>

      <p>
        Après plus de trente ans en tant que salariée,
        j’ai décidé de concrétiser cette passion et de m’engager
        dans une nouvelle voie professionnelle.
      </p>

      <p>
        Formée à l’École À Fleur de Peau à Paris et certifiée en 2024,
        je souhaite aujourd’hui vous accompagner dans une démarche
        de détente et de mieux-être au quotidien.
      </p>
    </div>

    {#if children}
      <div class="mt-8">
        {@render children()}
      </div>
    {/if}
  </Title>
</PicText2>
