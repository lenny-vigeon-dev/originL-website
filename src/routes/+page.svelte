<script lang="ts">
  import { onMount } from 'svelte';
  import Title from '$lib/components/ui/Title.svelte';
  import Tile from '$lib/components/ui/Tile.svelte';
  import ContactInfo from '$lib/components/contact/ContactInfo.svelte';
  import Footer from '$lib/components/layout/Footer.svelte';
  import ReviewBloc from '$lib/components/about/ReviewBloc.svelte';
  import SmartImg from '$lib/components/ui/SmartImg.svelte';
  import PicText2 from '$lib/components/ui/PicText2.svelte';
  import StylisedA from '$lib/components/ui/StylisedA.svelte';
  import { addOnScreenTrigger } from '$lib/fadein';
  import { jsScrollControl } from '$lib/scrollControl';

  const address =
    'Bussy-Saint-Georges 77600';

  const mapsHref =
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  const mapsEmbedSrc =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d42027.80112133329!2d2.6676070417730133!3d48.82506841788993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x800f49a2c705615d%3A0x83891d781e24f1da!2sLaetitia%20RIZZELLO!5e0!3m2!1sfr!2sfr!4v1723067000812!5m2!1sfr!2sfr';

  const reviews = [
    {
      content:
        'Laetitia est une personne extraordinaire et humaine. Les séances se déroulent toujours selon mes besoins. C’est une personne très à l’écoute et ne vous jugera jamais. Elle a pour objectif de vous faire sentir mieux dans votre corps et votre esprit. C’est la meilleure dans le secteur. Je recommande +++',
      author: 'Léa Bouthors'
    },
    {
      content:
        "TOP ! je recommande. On m’a conseillé les services de Laetitia et je ne regrette pas. Très douce, a l’écoute, Laetitia a su instauré un climat de confiance.",
      author: 'Sandrine Ferreira'
    }
  ];

  let scrollContainer: HTMLDivElement;

  onMount(() => {
    const stopFadeIn = addOnScreenTrigger(
      '[data-fade-in]',
      scrollContainer
    );

    const stopScrollControl = jsScrollControl(scrollContainer);

    return () => {
      stopFadeIn();
      stopScrollControl();
    };
  });
</script>

<svelte:head>
  <title>Réflexologie à Bussy-Saint-Georges — Laetitia Rizzello</title>

  <meta
    name="description"
    content="Laetitia Rizzello vous accueille à Bussy-Saint-Georges pour des séances de réflexologie et de massage adaptées à vos attentes."
  />
</svelte:head>

<div bind:this={scrollContainer} class="parallax-container relative h-full overflow-x-hidden overflow-y-auto">
  <div class="parallax-layer pointer-events-none relative z-0">
    <SmartImg
      srcset={['bg1_512.jpg', 'bg1.jpg']}
      alt=""
      aria-hidden="true"
      class="block h-screen w-full object-cover"
    />
  </div>

  <div
    data-fade-in class="intro-text absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 text-center text-[2rem] text-white"
  >
    <h1 class="text-[3rem] text-[var(--color1)] min-[801px]:text-[5rem]">
      Laetitia Rizzello
    </h1>

    <h2 class="text-[2rem] text-[var(--color1)] min-[801px]:text-[4rem]">
      Réflexologue
    </h2>
  </div>

  <div class="page-content relative z-10 bg-[var(--color1)]">
    <section data-fade-in>
      <PicText2
        img_path="/reflexologie.jpg"
        img_alt="Pressions sur les zones réflexes du pied lors d’une séance de réflexologie"
      >
        <Title title="Qu’est-ce que la réflexologie ?" position="center">
          <div
            class="w-full [&_p]:m-0 [&_p]:text-[1.5rem] [&_p]:leading-relaxed [&_p+p]:mt-6"
          >
            <p>
              La réflexologie est une technique manuelle de bien-être
              qui consiste à exercer des pressions ciblées sur différentes
              zones réflexes du corps, que l’on peut retrouver au niveau
              des pieds, des mains, mais également au niveau des oreilles
              et du visage.
            </p>

            <p>
              Selon les principes de la réflexologie, ces zones sont
              associées aux différentes parties du corps.
            </p>

            <p>
              En stimulant ces points par des pressions, des massages
              et des mouvements adaptés, la réflexologie favorise la détente,
              aide à relâcher les tensions et contribue à un meilleur
              équilibre général.
            </p>
          </div>

          <div class="mt-8">
            <StylisedA href="/practices">Découvrez mes pratiques</StylisedA>
          </div>
        </Title>
      </PicText2>
    </section>

    <section data-fade-in>
      <PicText2
        left={false}
        img_path="/bienfaits.jpg"
        img_alt="Femme s’étirant face à une fenêtre baignée de soleil"
        background_color_img="var(--color5)"
        background_color_content="var(--color5)"
      >
        <Title title="Quels sont les bienfaits de la réflexologie ?" position="center">
          <div
            class="w-full [&_p]:m-0 [&_p]:text-[1.5rem] [&_p]:leading-relaxed [&_ul]:my-6 [&_ul]:list-disc [&_ul]:pl-8 [&_ul]:text-[var(--color4)] [&_li]:text-[1.5rem] [&_li]:leading-relaxed [&_li+li]:mt-2"
          >
            <p>
              La réflexologie accompagne notre bien-être au quotidien,
              elle peut notamment :
            </p>

            <ul>
              <li>Apaiser les tensions liées au stress</li>
              <li>Favoriser la détente et le lâcher-prise</li>
              <li>Apporter une sensation de légèreté et d’harmonie</li>
              <li>Aider à renouer avec ses sensations</li>
            </ul>

            <p>
              Chaque séance est avant tout un moment privilégié
              pour se recentrer sur soi.
            </p>
          </div>

          <div class="mt-8">
            <StylisedA href="/qa">En savoir plus</StylisedA>
          </div>
        </Title>
      </PicText2>
    </section>

    <ReviewBloc {reviews} />

    <section class="border-y-[10px] border-[var(--color5)] bg-[var(--color1)]">
      <Tile bg_color="transparent">
        <div
          class="flex h-[40em] w-full flex-col justify-between min-[801px]:h-auto min-[801px]:flex-row"
        >
          <div class="flex-1">
            <Title title="Où me trouver ?" position="center">
              <div class="flex flex-col items-center gap-[1em]">
                <p class="text-center">
                  Je vous accueille sur rendez-vous dans une salle dédiée
                  à mon domicile situé à Bussy-Saint-Georges (77).
                </p>

                <ContactInfo
                  title="Adresse :"
                  content={address}
                  href={mapsHref}
                />

                <StylisedA href="/reservation">Prendre Rdv</StylisedA>
              </div>
            </Title>
          </div>

          <div class="flex-[2] min-[801px]:flex-1">
            <iframe
              title="Emplacement du cabinet"
              width="100%"
              height="100%"
              class="border-0"
              src={mapsEmbedSrc}
              allowfullscreen
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </Tile>
    </section>

    <Footer />
  </div>
</div>

<style>
  .parallax-container {
    perspective: 1px;
    isolation: isolate;
  }

  .parallax-layer {
    transform: translateZ(-3px) scale(4);
  }

  .page-content {
    transform: translateZ(0);
  }

  /* Calque dédié : sans lui, le texte réapparaît en retard
     quand on revient en haut de la page. */
  .intro-text {
    transform: translateZ(0);
  }

  [data-fade-in] {
    opacity: 0;
    transition: opacity 1s;
  }
</style>