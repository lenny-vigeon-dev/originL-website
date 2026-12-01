export interface LegalDocument {
  /** URL segment and Markdown file name in `$lib/content/legal`. */
  slug: string;
  title: string;
  description: string;
  /** ISO date (YYYY-MM-DD), to update whenever the text changes. */
  updatedAt: string;
}

export const legalDocuments: readonly LegalDocument[] = [
  {
    slug: 'cgu',
    title: 'Conditions générales d’utilisation',
    description:
      'Consultez les conditions générales d’utilisation du site de Laetitia Rizzello.',
    updatedAt: '2026-12-01'
  },
  {
    slug: 'cgv',
    title: 'Conditions générales de vente',
    description:
      'Consultez les conditions générales de vente des prestations de Laetitia Rizzello.',
    updatedAt: '2026-12-01'
  },
  {
    slug: 'mentions-legales',
    title: 'Mentions légales',
    description:
      'Consultez les mentions légales du site de Laetitia Rizzello.',
    updatedAt: '2026-12-01'
  },
  {
    slug: 'confidentialite',
    title: 'Politique de confidentialité',
    description:
      'Découvrez comment sont traitées les données personnelles transmises via le site de Laetitia Rizzello.',
    updatedAt: '2026-12-01'
  }
];
