<!--
---
component: PersonalizedBooking
category: list
description: Bordered card with the four numbered steps of a session, in a normal or compact layout. Use to explain how a session unfolds.
---
-->
<script lang="ts">
  interface Props {
    compact?: boolean;
  }

  interface BookingStep {
    number: string;
    title: string;
    description: string;
  }

  let { compact = false }: Props = $props();

  const steps: readonly BookingStep[] = [
    {
      number: '01',
      title: 'Un temps d’échange',
      description:
        'Une séance commence par un temps d’échange au cours duquel nous ferons le point sur votre état général, vos attentes et les éventuelles tensions ou difficultés du moment.'
    },
    {
      number: '02',
      title: 'Votre installation',
      description:
        'Vous êtes installé(e) en position allongée ou semi-allongée, selon vos besoins.'
    },
    {
      number: '03',
      title: 'La séance',
      description:
        'Le travail se fait principalement sur les pieds, à l’aide de pressions manuelles, de lissages et de mouvements adaptés. L’intensité et le rythme de la séance sont ajustés en fonction de vos besoins et de votre confort.'
    },
    {
      number: '04',
      title: 'Un temps de retour',
      description:
        'La séance se termine par un temps de retour, permettant d’échanger sur vos ressentis et de vous donner, si nécessaire, quelques conseils simples pour prolonger la détente au quotidien.'
    }
  ];
</script>

<section
  class="box-border w-full rounded-[24px] border border-[var(--color2)] bg-[var(--color5)]"
  class:p-6={compact}
  class:min-[801px]:p-8={compact}
  class:p-8={!compact}
  class:min-[801px]:p-10={!compact}
>
  <header
    class="mx-auto max-w-[850px]"
    class:text-left={compact}
    class:text-center={!compact}
  >
    <h2
      class="m-0 font-[family-name:var(--font-title)] leading-tight font-bold text-[var(--color4)]"
      class:text-[1.75rem]={compact}
      class:text-[clamp(1.75rem,3vw,2.5rem)]={!compact}
    >
      Les étapes d’une séance
    </h2>
  </header>

  <ol
    class="m-0 grid list-none grid-cols-1 p-0"
    class:mt-6={compact}
    class:gap-5={compact}
    class:mt-10={!compact}
    class:gap-8={!compact}
    class:min-[901px]:grid-cols-2={!compact}
  >
    {#each steps as step (step.number)}
      <li class="flex min-w-0 items-start gap-4">
        <span
          aria-hidden="true"
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color3)] text-base text-[var(--color4)]"
        >
          {step.number}
        </span>

        <div class="min-w-0">
          <h3
            class="m-0 text-lg leading-snug font-semibold text-[var(--color4)]"
          >
            {step.title}
          </h3>

          <p class="mt-2 text-lg leading-relaxed text-[var(--color4)]">
            {step.description}
          </p>
        </div>
      </li>
    {/each}
  </ol>
</section>