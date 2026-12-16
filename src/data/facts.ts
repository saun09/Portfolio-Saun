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

/**
 * "Did you know?" stickers shown around a project's cover image.
 * Keyed by project slug (the file name in src/content/projects).
 * `value` is the big number; `text` finishes the sentence. Every sticker
 * needs a source; it is shown as a link and listed on /sources.
 */
export type StickerTone = 'lime' | 'violet' | 'cyan' | 'pink';
export interface StickerFact {
  value: string;
  text: string;
  tone: StickerTone;
  source: FactSource;
}
export interface StickerSet {
  topic: string; // used for the aria-label and the Sources page heading
  facts: StickerFact[];
}

export const stickerFacts: Record<string, StickerSet> = {
  'rove-health': {
    topic: 'Women’s health in India',
    facts: [
      {
        value: '1 in 5',
        text: 'Indian women aged 18 to 40 met the Rotterdam criteria for PCOS in a nationwide ICMR study (19.6%).',
        tone: 'lime',
        source: { label: 'JAMA Network Open, 2024', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11581580/' },
      },
      {
        value: '77.6%',
        text: 'of women aged 15 to 24 used hygienic period products in 2019–21, up from 57.6% in 2015–16.',
        tone: 'violet',
        source: {
          label: 'CEDA, Ashoka University',
          url: 'https://ceda.ifre.org.in/decoding-menstrual-hygiene-in-india-the-strides-that-we-have-made-and-the-battles-yet-to-be-won/',
        },
      },
      {
        value: '57%',
        text: 'of women aged 15 to 49 in India were anaemic in 2019–21, up from 53.1% in 2015–16.',
        tone: 'cyan',
        source: { label: 'Ministry of Health, PIB', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1847435' },
      },
      {
        value: '43 million',
        text: 'women in India are estimated to live with endometriosis, a quarter of the global burden.',
        tone: 'pink',
        source: {
          label: 'The George Institute',
          url: 'https://www.georgeinstitute.org/news-and-media/news/breaking-the-silence-understanding-the-impact-of-endometriosis-on-women-and-their-partners-lives',
        },
      },
    ],
  },
};
