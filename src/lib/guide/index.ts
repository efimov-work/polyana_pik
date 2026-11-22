import { area } from './area';
import { formats } from './formats';
import { purchase } from './purchase';
import { rental } from './rental';
import { stay } from './stay';
import { topics } from './types';

export const GUIDE_PATH = '/guide';

const articleGroups = [
  { id: 'formats', articles: formats },
  { id: 'purchase', articles: purchase },
  { id: 'stay', articles: stay },
  { id: 'area', articles: area },
  { id: 'rental', articles: rental }
] as const;

export const groups = articleGroups.map(({ id, articles }) => ({
  id,
  title: topics[id],
  articles: articles.map((article) => ({ ...article, topic: topics[id] }))
}));

export const articles = groups.flatMap((group) => group.articles);
export const articlesBySlug = new Map<string, (typeof articles)[number]>(articles.map((article) => [article.slug, article]));

export function articlePath(slug: string) {
  return `${GUIDE_PATH}/${slug}`;
}
