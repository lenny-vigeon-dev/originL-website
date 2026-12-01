import { error } from '@sveltejs/kit';
import { marked } from 'marked';
import { legalDocuments } from '$lib/data/legal-documents';
import type { EntryGenerator, PageServerLoad } from './$types';

const sources = import.meta.glob<string>('/src/lib/content/legal/*.md', {
  query: '?raw',
  import: 'default',
  eager: true
});

export const prerender = true;

export const entries: EntryGenerator = () =>
  legalDocuments.map(({ slug }) => ({ slug }));

export const load = (async ({ params }) => {
  const document = legalDocuments.find((item) => item.slug === params.slug);
  const source = sources[`/src/lib/content/legal/${params.slug}.md`];

  if (!document || source === undefined) {
    error(404, 'Ce document est introuvable.');
  }

  return {
    document,
    html: await marked.parse(source)
  };
}) satisfies PageServerLoad;
