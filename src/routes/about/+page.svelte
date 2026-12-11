<script lang="ts">
  import AboutJourney from '$lib/components/about/AboutJourney.svelte';
  import BasicContainer from '$lib/components/ui/BasicContainer.svelte';
  import ContactMail from '$lib/components/contact/ContactMail.svelte';
  import AboutValues from '$lib/components/about/AboutValues.svelte';
</script>

<svelte:head>
  <title>À propos — Laetitia Rizzello</title>

  <meta
    name="description"
    content="Découvrez le parcours de Laetitia Rizzello, son approche personnalisée de la réflexologie et son cabinet à Bussy-Saint-Georges."
  />
</svelte:head>

<BasicContainer>
  <section
    class="w-full box-border bg-[var(--color1)] px-6 py-12 min-[801px]:px-12 min-[801px]:py-16"
  >
    <header class="mx-auto max-w-[1000px] text-center">
      <p
        class="mb-4 text-base tracking-[0.12em] text-[var(--color4)] uppercase"
      >
        Faisons connaissance
      </p>

      <h1
        class="m-0 font-[family-name:var(--font-title)] text-[clamp(2rem,4vw,3.5rem)] leading-[1.15] font-bold text-[var(--color4)]"
      >
        Laetitia Rizzello, votre réflexologue
      </h1>

      <p
        class="mx-auto mt-6 max-w-[800px] text-2xl leading-relaxed text-[var(--color4)]"
      >
        Vous offrir un temps pour souffler, être écouté(e)
        et prendre soin de vous.
      </p>

      <p class="mt-5 text-lg leading-relaxed text-[var(--color4)]">
        Réflexologue certifiée RNCP en 2024
        — École À Fleur de Peau, Paris.
      </p>
    </header>
  </section>

  <AboutJourney />

  <AboutValues />

  <section
    class="w-full box-border bg-[var(--color5)] px-6 py-12 min-[801px]:px-12 min-[801px]:py-16"
  >
    <div
      class="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-8 min-[1001px]:grid-cols-2 min-[1001px]:gap-12"
    >
      <div class="min-w-0">
        <h2
          class="m-0 font-[family-name:var(--font-title)] text-[clamp(1.75rem,3vw,2.75rem)] leading-tight font-bold text-[var(--color4)]"
        >
          Un espace pour vous accueillir
        </h2>

        <p class="mt-6 text-xl leading-relaxed text-[var(--color4)]">
          Je vous accueille à Bussy-Saint-Georges, dans un espace
          pensé pour vous installer confortablement et prendre
          un moment pour vous.
        </p>

        <p class="mt-5 text-xl leading-relaxed text-[var(--color4)]">
          La table de massage, les coussins et la couverture
          permettent d’adapter votre installation à vos besoins.
          Nous prenons le temps de vérifier votre confort
          avant de commencer.
        </p>

        <p class="mt-5 text-xl leading-relaxed text-[var(--color4)]">
          Vous n’avez pas besoin de connaître les différentes pratiques
          pour venir. Notre échange nous permettra de choisir ensemble
          le déroulement de votre séance.
        </p>

        <a
          href="/practices"
          class="mt-7 inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--color4)] px-6 py-3 text-lg text-[var(--color5)] bg-[var(--color4)] no-underline transition-colors hover:bg-[var(--color3)] hover:text-[var(--color1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color4)]"
        >
          Découvrir mes pratiques
        </a>
      </div>

      <img
        src="/salle_reflexo.jpg"
        alt="La salle de consultation avec la table de massage"
        loading="lazy"
        class="block aspect-[4/3] w-full min-w-0 rounded-[24px] object-cover"
      />
    </div>
  </section>

  <div
    class="w-full [&_form]:rounded-[16px] [&_form]:border [&_form]:border-[var(--color2)] [&_form]:bg-white"
  >
    <ContactMail
      bgColor="var(--color1)"
      title="Mes coordonnées"
      phoneNumber="+33 7 87 42 93 12"
      email="reflexo.lr@gmail.com"
      address="44 Bis Avenue du Clos saint Georges, Bussy-Saint-Georges 77600"
      openingHours="Le samedi de 9 heures à 17 heures"
    />
  </div>
</BasicContainer>