<!--
---
component: SessionCommitments
category: section
description: List of the practitioner's commitments and medical disclaimer beside a photo. Text is fixed in the file. Use to explain what a session offers and its limits.
---
-->
<script lang="ts">
  import Photo from '$lib/components/ui/Photo.svelte';

  interface Props {
    imageSrc?: string;
    imageAlt?: string;
  }

  let {
    imageSrc = '/accompagnement.jpg',
    imageAlt = 'Pressions manuelles sur les zones réflexes de la main'
  }: Props = $props();

  const commitments = [
    'Vous accueillir dans un cadre calme, respectueux et bienveillant',
    'Écouter vos besoins et vos attentes',
    'Adapter la séance à votre situation et à vos ressentis',
    'Utiliser essentiellement des techniques manuelles de réflexologie plantaire',
    'Favoriser un moment de détente et de reconnexion à soi',
    'Respecter la confidentialité et les limites de mon intervention'
  ] as const;
</script>

<div
  class="grid grid-cols-1 items-center gap-8 min-[1001px]:grid-cols-2 min-[1001px]:gap-12"
>
  <div class="min-w-0">
    <p class="m-0 text-xl leading-relaxed text-[var(--color4)]">
      En tant que professionnelle, mon rôle est de vous faire bénéficier
      d’une séance agréable et personnalisée, et de vous accompagner au mieux.
    </p>

    <p class="mt-4 text-xl leading-relaxed text-[var(--color4)]">
      Voici en quelques lignes ce que je cible durant le déroulé
      de votre séance :
    </p>

    <ul class="mt-5 mb-0 grid list-none gap-3 p-0">
      {#each commitments as commitment (commitment)}
        <li class="flex items-start gap-3 text-xl leading-relaxed text-[var(--color4)]">
          <span
            aria-hidden="true"
            class="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-[var(--color3)]"
          ></span>
          {commitment}
        </li>
      {/each}
    </ul>

    <aside
      class="mt-10 border-l-2 border-[var(--color3)] pl-5"
      aria-label="À savoir"
    >
      <p class="m-0 text-lg leading-relaxed text-[var(--color4)]">
        Les effets ressentis peuvent varier d’une personne à l’autre.
      </p>

      <p class="mt-3 text-lg leading-relaxed text-[var(--color4)]">
        La réflexologie est avant tout une pratique complémentaire
        de bien-être : elle ne permet pas d’établir un diagnostic médical.
        Le réflexologue ne pose pas de diagnostic, ne prescrit pas
        de médicament et ne remplace pas un médecin ou un autre
        professionnel de santé.
      </p>

      <p class="mt-3 text-lg leading-relaxed text-[var(--color4)]">
        En cas de problème de santé, de douleur persistante ou de traitement
        en cours, il est important de demander conseil à votre médecin.
      </p>
    </aside>
  </div>

  <Photo
    src={imageSrc}
    alt={imageAlt}
    ratio="1/1"
    loading="lazy"
    class="min-[1001px]:order-first"
  />
</div>
