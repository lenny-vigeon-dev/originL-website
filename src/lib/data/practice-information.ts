export type PracticeId =
  | 'plantaire'
  | 'palmaire'
  | 'auriculaire'
  | 'massage';

export interface PracticeQuestion {
  question: string;
  answer: string;
}

export interface PracticeInformation {
  id: PracticeId;
  label: string;
  title: string;
  image: string;
  imageAlt: string;
  introduction: readonly string[];
  /** Informations générales sur la pratique telle qu’elle est intégrée à une séance personnalisée. */
  inSession: readonly string[];
  pricingTitle: string;
  description: string;
  price: number;
  duration: number;
  note?: string;
  questions: readonly PracticeQuestion[];
}

const firstVisitNote =
  'Un bilan personnalisé sera établi lors de la première séance.';

export const practiceInformation: readonly [
  PracticeInformation,
  ...PracticeInformation[]
] = [
  {
    id: 'plantaire',
    label: 'Réflexologie plantaire',
    title: 'Réflexologie plantaire',
    image: '/reflexo_plantaire.jpg',
    imageAlt: 'Stimulation des zones réflexes du pied',
    introduction: [
      'La réflexologie plantaire est une technique manuelle qui consiste à stimuler des zones réflexes situées sur les pieds, en lien avec les différentes parties du corps.',
      'Cette pratique favorise une profonde détente et peut contribuer à apaiser les tensions, à réduire le stress et à atténuer les effets liés à l’anxiété.',
      'Elle s’intègre naturellement dans une démarche de bien-être et peut accompagner les personnes qui ressentent une fatigue, une charge mentale importante ou des tensions physiques et émotionnelles.',
      'Chaque séance est adaptée à vos besoins et à vos ressentis, dans un cadre bienveillant et respectueux. La réflexologie ne se substitue pas à un suivi médical ni à un traitement prescrit.'
    ],
    inSession: [
      'La réflexologie plantaire se pratique pieds nus, allongé(e) sur la table de massage, avec un coussin sous la tête et les genoux et une couverture à disposition.',
      'Elle est réalisée à mains nues, par des pressions sur les points et zones réflexes de l’ensemble du pied. Les zones travaillées sont choisies en fonction de nos échanges et des sensibilités repérées.',
      'Selon vos besoins, elle peut occuper toute la séance ou être associée à d’autres pratiques. Les pressions sont toujours adaptées à votre ressenti.'
    ],
    pricingTitle: 'Séance de réflexologie plantaire',
    description:
      'Un accompagnement personnalisé par la stimulation des points et zones réflexes du pied.',
    price: 60,
    duration: 60,
    note: firstVisitNote,
    questions: [
      {
        question: 'Quelle est la durée d’une séance ?',
        answer:
          'La séance de réflexologie plantaire est proposée sur une durée de 60 minutes. Pour votre première visite, prévoyez un temps supplémentaire pour le bilan personnalisé.'
      },
      {
        question: 'À quelle fréquence prendre rendez-vous ?',
        answer:
          'La fréquence dépend de vos attentes et de votre ressenti. Nous pourrons en discuter ensemble afin de déterminer un rythme adapté à votre situation.'
      },
      {
        question: 'Comment m’habiller pour la séance ?',
        answer:
          'Privilégiez une tenue confortable et un pantalon facile à relever pour dégager les pieds et les chevilles.'
      }
    ]
  },
  {
    id: 'palmaire',
    label: 'Réflexologie palmaire',
    title: 'Réflexologie palmaire',
    image: '/reflexo_palmaire.jpg',
    imageAlt: 'Stimulation des zones réflexes de la main',
    introduction: [
      'Comme pour le pied, les différentes parties du corps se retrouvent également en correspondance sur l’ensemble de la main. La réflexologie palmaire consiste en la stimulation de points et zones réflexes situés sur la main.',
      'La réflexologie palmaire s’intègre parfaitement dans l’accompagnement de personnes âgées ou d’enfants.'
    ],
    inSession: [
      'La réflexologie palmaire se pratique les mains accessibles et les bras soutenus. Il suffit de retirer bagues, bracelets ou montre si nécessaire.',
      'Elle est réalisée à mains nues, par des pressions sur les points et zones réflexes des mains, adaptées à votre sensibilité.',
      'Facile d’accès, elle s’associe aisément à d’autres pratiques au cours d’une même séance, ou peut remplacer la réflexologie plantaire lorsque les pieds ne peuvent pas être travaillés.'
    ],
    pricingTitle: 'Séance de réflexologie palmaire',
    description:
      'Un accompagnement personnalisé par la stimulation des points et zones réflexes des mains.',
    price: 60,
    duration: 60,
    note: firstVisitNote,
    questions: [
      {
        question: 'Quelles zones sont travaillées ?',
        answer:
          'La séance se concentre sur les mains. Je stimule les points et zones réflexes situés sur leur ensemble, en adaptant les pressions à votre sensibilité.'
      },
      {
        question: 'Dois-je prévoir une tenue particulière ?',
        answer:
          'Privilégiez une tenue permettant de dégager facilement vos mains et vos poignets. Vous pourrez retirer vos bagues, bracelets ou votre montre si cela facilite votre confort.'
      },
      {
        question: 'Les pressions sont-elles douloureuses ?',
        answer:
          'Certaines zones peuvent être plus sensibles que d’autres. Signalez-moi toute gêne afin que je puisse ajuster mon geste. Vous pouvez demander une pause à tout moment.'
      }
    ]
  },
  {
    id: 'auriculaire',
    label: 'Réflexologie auriculaire',
    title: 'Réflexologie auriculaire',
    image: '/reflexo_auriculaire.jpg',
    imageAlt: 'Stimulation des zones réflexes de l’oreille',
    introduction: [
      'La réflexologie auriculaire consiste en la stimulation de points et zones réflexes situés sur l’oreille, réalisée à l’aide d’un stylet.',
      'Elle se pratique à l’aide d’un stylet à bout rond et sans aiguille : il ne s’agit pas d’acupuncture.',
      'Cette pratique s’inscrit dans une démarche de détente et de bien-être. Des gestes d’autostimulation peuvent être expliqués lors de la séance.'
    ],
    inSession: [
      'La réflexologie auriculaire se pratique les oreilles dégagées. Pensez à retirer vos boucles d’oreilles et, si besoin, à attacher vos cheveux.',
      'Elle est réalisée à l’aide d’un stylet à bout rond, sans aiguille, sur les points et zones réflexes de l’oreille. La pression est adaptée à votre sensibilité.',
      'Courte et précise, elle vient souvent compléter d’autres pratiques au cours d’une séance. Lorsque c’est adapté, des gestes simples d’autostimulation peuvent vous être expliqués pour les reproduire chez vous.'
    ],
    pricingTitle: 'Séance de réflexologie auriculaire',
    description:
      'Une séance consacrée à la stimulation des points et zones réflexes de l’oreille.',
    price: 60,
    duration: 60,
    note: firstVisitNote,
    questions: [
      {
        question: 'Utilisez-vous des aiguilles ?',
        answer:
          'Non. La séance se pratique avec un stylet à bout rond, sans aiguille et sans percer la peau. Il ne s’agit pas d’acupuncture.'
      },
      {
        question: 'La stimulation est-elle douloureuse ?',
        answer:
          'Certains points peuvent être sensibles. La pression est ajustée à votre ressenti : n’hésitez pas à me signaler toute gêne pendant la séance.'
      },
      {
        question: 'Puis-je pratiquer des autostimulations ?',
        answer:
          'Si cela est adapté à votre situation, je pourrai vous montrer des gestes simples pendant la séance. Reproduisez uniquement les gestes expliqués, sans pression excessive.'
      }
    ]
  },
  {
    id: 'massage',
    label: 'Massage pieds ou mains',
    title: 'Massage plantaire ou palmaire',
    image: '/massage_plantaire_ou_palmaire.jpg',
    imageAlt: 'Massage de détente des pieds ou des mains',
    introduction: [
      'Cette prestation a pour vocation d’offrir un véritable moment de détente aux pieds ou aux mains, sollicités tout au long de la journée.',
      'Ces massages s’adressent notamment aux personnes qui ne souhaitent pas recevoir un massage corporel.',
      'Les gestes sont adaptés à votre confort pour vous proposer une parenthèse de relaxation, centrée sur les zones massées.'
    ],
    inSession: [
      'Le massage se pratique sur les pieds ou sur les mains, selon votre préférence. Seules les zones massées sont découvertes, vous restez habillé(e).',
      'Il repose sur des gestes enveloppants de détente, sans recherche de points réflexes. La pression est ajustée à votre confort.',
      'Il peut être proposé seul, comme une parenthèse de relaxation, ou venir compléter une séance de réflexologie.'
    ],
    pricingTitle: 'Massage plantaire ou palmaire « Bien-être »',
    description:
      'Une pause détente consacrée aux pieds ou aux mains, selon votre préférence.',
    price: 50,
    duration: 45,
    questions: [
      {
        question: 'Quelle différence avec la réflexologie ?',
        answer:
          'Ce massage est centré sur des gestes de détente des pieds ou des mains. La réflexologie repose plus spécifiquement sur la stimulation de points et de zones réflexes.'
      },
      {
        question: 'Puis-je choisir la zone massée ?',
        answer:
          'Oui. Vous pouvez choisir un massage des pieds ou des mains et préciser votre préférence au moment de la réservation.'
      },
      {
        question: 'Dois-je me déshabiller ?',
        answer:
          'Non. Seules les zones massées doivent être accessibles. Prévoyez un pantalon facile à relever pour les pieds ou des manches permettant de dégager les poignets pour les mains.'
      }
    ]
  }
];
