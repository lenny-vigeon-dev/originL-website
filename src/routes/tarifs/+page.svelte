<script lang="ts">
  import Photo from '$lib/components/ui/Photo.svelte';
  import BasicContainer from '$lib/components/ui/BasicContainer.svelte';
  import PricingOfferCard from '$lib/components/pricing/PricingOfferCard.svelte';
  import SendMail from '$lib/components/contact/SendMail.svelte';
  import { pricingOffers } from '$lib/data/pricing-offers';
</script>

<svelte:head>
  <title>Accompagnements et tarifs — Laetitia Rizzello</title>

  <meta
    name="description"
    content="Découvrez les tarifs des séances de réflexologie et des massages plantaires ou palmaires proposés par Laetitia Rizzello."
  />
</svelte:head>

<BasicContainer>
  <section
    class="box-border w-full bg-[var(--color1)] px-6 py-12 min-[801px]:px-12 min-[801px]:py-16"
  >
    <div class="mx-auto w-full max-w-[1400px]">
      <section aria-labelledby="pricing-offers-title">
        <header class="mx-auto mb-10 max-w-[850px] text-center">
          <p
            class="m-0 mb-4 text-base tracking-[0.12em] text-[var(--color4)] uppercase"
          >
            Mes séances
          </p>

          <h1
            id="pricing-offers-title"
            class="m-0 font-[family-name:var(--font-title)] text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.15] font-bold text-[var(--color4)]"
          >
            Tarifs
          </h1>

          <p class="mt-6 text-xl leading-relaxed text-[var(--color4)]">
            Choisissez la séance qui vous convient.
            <a href="/practices" class="text-[length:inherit] underline underline-offset-4">Découvrez le déroulement d’une séance</a>
            dans la page «&nbsp;Mes&nbsp;pratiques&nbsp;».
          </p>
        </header>

        <div
          class="grid grid-cols-1 items-stretch gap-6 min-[1001px]:grid-cols-3"
        >
          {#each pricingOffers as offer (offer.id)}
            <PricingOfferCard {offer} />
          {/each}
        </div>
      </section>

      <section
        id="contact-tarifs"
        aria-labelledby="pricing-contact-title"
        class="mt-14 scroll-mt-6 border-t border-[var(--color2)] pt-12 min-[801px]:mt-16 min-[801px]:pt-16"
      >
        <div
          class="grid grid-cols-1 items-start gap-8 min-[1001px]:grid-cols-[0.85fr_1.15fr] min-[1001px]:gap-12"
        >
          <div class="min-w-0">
            <Photo
              src="/laetitia.jpg"
              alt="Laetitia Rizzello, réflexologue à Bussy-Saint-Georges"
              ratio="4/3"
              position="center 30%"
              loading="lazy"
              class="mb-8 hidden min-[1001px]:block"
            />

            <header class="text-center min-[1001px]:text-left">
              <h2
                id="pricing-contact-title"
                class="m-0 font-[family-name:var(--font-title)] text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-semibold text-[var(--color4)]"
              >
                À propos de votre rendez-vous
              </h2>

              <p class="mt-5 text-xl leading-relaxed text-[var(--color4)]">
                N’hésitez pas à me contacter par email ou par téléphone
                si vous n’avez pas pu trouver les réponses à vos questions
                sur la page
                <a href="/qa" class="text-[length:inherit] underline underline-offset-4">«&nbsp;FAQ&nbsp;»</a>.
                Sur cette page vous pouvez retrouver les questions
                les plus fréquentes.
              </p>
            </header>
          </div>

          <div
            class="min-w-0 [&>section]:bg-transparent [&>section]:p-0 [&_form]:rounded-[16px] [&_form]:border [&_form]:border-[var(--color2)] [&_form]:bg-white"
          >
            <SendMail />
          </div>
        </div>
      </section>
    </div>
  </section>
</BasicContainer>