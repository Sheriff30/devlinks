import type { PLATFORMS } from '@constants';

export type Platform = (typeof PLATFORMS)[number];

export type Link = { id: string; platform: Platform; url: string };

export type Details = {
  firstName: string;
  lastName: string;
  email: string;
  /** A small JPEG, as a data URL. */
  photo: string | null;
};

export type Page = Details & {
  /** The end of the public link; the demo has none. */
  slug: string | null;
  links: Link[];
  isMine: boolean;
};

/** Each of the editor's two pages saves its own part. */
export type PageChange = { links: Link[] } | { details: Details };

/** Where a page lives: the account's database, or a visitor's own browser. */
export type PageStore = { get: () => Promise<Page>; save: (change: PageChange) => Promise<void> };
