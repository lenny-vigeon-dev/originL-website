export interface PricingOffer {
  id: string;
  title: string;
  price: number;
  priceUnit: string;
  /** Session length, shown below the price. */
  format?: string;
  features: readonly string[];
  notes: readonly string[];
  ctaLabel: string;
  ctaHref: string;
}

export const pricingOffers: readonly PricingOffer[] = [
  {
    id: 'first-session',
    title: 'Séance de réflexologie avec bilan (1ère séance)',
    price: 75,
    priceUnit: '/ séance',
    features: [
      'Bilan complet à l’aide d’un questionnaire',
      'Des gestes adaptés à vos besoins'
    ],
    notes: [
      'Lors de votre première visite, un bilan personnalisé permet de préparer la pratique qui vous correspond.',
      'Prévoyez environ 1h30 pour prendre le temps suffisant pour vous installer et échanger sur vos ressentis à la fin de votre 1ère séance.'
    ],
    ctaLabel: 'Prendre rendez-vous',
    ctaHref: '/reservation'
  },
  {
    id: 'follow-up',
    title: 'Séance (suivi)',
    price: 60,
    priceUnit: '/ séance',
    format: 'Une séance de 60 minutes',
    features: [
      'Actualisation de votre bilan',
      'Des gestes adaptés à vos besoins'
    ],
    notes: [
      'Lors de cette séance nous échangerons sur l’évolution de vos ressentis par rapport à la séance précédente. Les techniques seront adaptées aux besoins de votre corps et à ce que vous ressentez.'
    ],
    ctaLabel: 'Prendre rendez-vous',
    ctaHref: '/reservation'
  },
  {
    id: 'relaxation',
    title: 'Séance détente (massage plantaire ou palmaire)',
    price: 50,
    priceUnit: '/ séance',
    format: 'Durée : 45 minutes',
    features: [],
    notes: [
      'Un massage des pieds ou des mains pour se détendre tout en douceur.'
    ],
    ctaLabel: 'Prendre rendez-vous',
    ctaHref: '/reservation'
  }
];
