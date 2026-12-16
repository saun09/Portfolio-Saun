/** Display text and colour for a paper's status. */
export type PaperStatus = 'published' | 'in-press' | 'under-review';

export const statusShort: Record<PaperStatus, string> = {
  published: 'Published',
  'in-press': 'In press',
  'under-review': 'Under review',
};

export const statusLong: Record<PaperStatus, string> = {
  published: 'Published',
  'in-press': 'Accepted, in press',
  'under-review': 'Under review',
};

export const statusColour: Record<PaperStatus, string> = {
  published: 'text-lime',
  'in-press': 'text-orange',
  'under-review': 'text-ink',
};

/** "Venue, Publisher", or just the venue when the publisher is not known yet. */
export const venueLine = (venue: string, publisher?: string) => [venue, publisher].filter(Boolean).join(', ');

/** True when a content field is still a TODO placeholder. */
export const isTodo = (v: string | string[] | undefined) =>
  !v || (Array.isArray(v) ? v.length === 0 || v.every((x) => x.trim().startsWith('TODO')) : v.trim().startsWith('TODO'));
