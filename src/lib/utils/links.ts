import type { Details, Link, Page, PageChange, Platform } from '@app-types';
import { PLATFORM_INFO } from '@constants';

export type UrlProblem = 'empty' | 'wrong' | null;

/** `github.com/ben` is as good as `https://github.com/ben`. */
export const tidyUrl = (typed: string) => {
  const text = typed.trim();
  return !text || /^[a-z][a-z\d+.-]*:/i.test(text) ? text : `https://${text}`;
};

/** A link must lead over https to the platform it is named after, and to somewhere on it. */
export const checkUrl = (platform: Platform, typed: string): UrlProblem => {
  const text = tidyUrl(typed);
  if (!text) return 'empty';
  if (/[\s<>"]/.test(text) || !URL.canParse(text)) return 'wrong';
  const { protocol, hostname, pathname, username } = new URL(text);
  const isThere = PLATFORM_INFO[platform].hosts.some((host) => hostname === host || hostname.endsWith(`.${host}`));
  // A blog of one's own, ben.hashnode.dev, needs nothing after it.
  const isSomewhere = pathname.length > 1 || (platform === 'hashnode' && hostname.endsWith('.hashnode.dev'));
  return protocol === 'https:' && !username && isThere && isSomewhere ? null : 'wrong';
};

/** Always with its slash after the host, as the database wants it. */
export const tidyLinks = (links: Link[]): Link[] => links.map((link) => ({ ...link, url: new URL(tidyUrl(link.url)).href }));

export const detailsOf = ({ firstName, lastName, email, photo }: Page): Details => ({ firstName, lastName, email, photo });

export const nameOf = ({ firstName, lastName }: Details) => `${firstName.trim()} ${lastName.trim()}`.trim();

export const applyChange = (page: Page, change: PageChange): Page =>
  'links' in change ? { ...page, links: change.links } : { ...page, ...change.details };
