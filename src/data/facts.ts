/**
 * "Did you know?" facts. This is the ONLY place facts live.
 *
 * - `text` must stay word-for-word as approved. Do not paraphrase.
 * - `sources` may be empty (the card then shows no source link).
 * - Attach a fact to a page by its `id`:
 *     · Markdown entries: add `fact: <id>` to the frontmatter.
 *     · Hand-written pages: pass `fact="<id>"` to <BaseLayout>.
 */
export interface FactSource {
  label: string;
  url: string;
}

export interface Fact {
  id: string;
  topic: string;
  text: string;
  sources: FactSource[];
}

export const facts = [
  {
    id: 'rove-health',
    topic: 'Rove Health',
    text: 'PMOS (formerly PCOS) affects 1 in 8 women, and up to 70% of those affected are undiagnosed.',
    sources: [
      {
        label: 'Endocrine Society',
        url: 'https://www.endocrine.org/news-and-advocacy/news-room/2026/pcos-name-change',
      },
      {
        label: 'AAFP',
        url: 'https://www.aafp.org/afp/afp-community-blog/pcos-gets-a-new-name-polyendocrine-metabolic-ovarian-syndrome-pmos',
      },
    ],
  },
  {
    id: 'ai-thlete-health',
    topic: 'AI-THLETE-Health',
    text: '1 in 4 adolescents aged 11-17 reported no day with an hour of physical activity in the previous week.',
    sources: [{ label: 'UN News', url: 'https://news.un.org/en/story/2026/11/1168736' }],
  },
  {
    id: 'plant-disease',
    topic: 'Plant disease paper',
    text: 'Up to 40% of global crop production is lost to pests and diseases each year.',
    sources: [{ label: 'FAO', url: 'https://www.fao.org/plant-production-protection/about/' }],
  },
  {
    id: 'beyond-code',
    topic: 'Beyond code',
    text: 'I held a Government of India national scholarship for violin from 2018 to 2024.',
    sources: [],
  },
] as const satisfies readonly Fact[];

export type FactId = (typeof facts)[number]['id'];
export const factIds = facts.map((f) => f.id) as [FactId, ...FactId[]];

export function getFact(id: FactId | undefined): Fact | undefined {
  return id ? facts.find((f) => f.id === id) : undefined;
}
