import { createContext, useContext } from 'react';

import type { Page, PageChange } from '@app-types';

export type Draft = {
  /** The page with whatever hasn't been saved yet. */
  page: Page;
  isChanged: boolean;
  edit: (change: PageChange) => void;
  /** Saves one part, and says how it went. */
  save: (change: PageChange) => void;
  isSaving: boolean;
};

export const DraftContext = createContext<Draft | null>(null);

/** The page being made. It is kept while the person goes between the editor's pages and the preview. */
export const useDraft = (): Draft => {
  const draft = useContext(DraftContext);
  if (!draft) throw new Error('useDraft must be used inside DraftProvider');
  return draft;
};
