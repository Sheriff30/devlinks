import type { Page, PageStore } from '@app-types';
import { DEMO_STORAGE_KEY, SAMPLE_PAGE } from '@constants';
import { applyChange, getPersistentData, persistData } from '@utils';

const read = () => getPersistentData<Page, Page>(DEMO_STORAGE_KEY, SAMPLE_PAGE);

/** A visitor's page: the sample one and whatever they do with it, kept in their own browser. */
export const demoPage: PageStore = {
  get: async () => read(),
  save: async (change) => persistData(DEMO_STORAGE_KEY, applyChange(read(), change)),
};

/** Puts the sample back as it was. */
export const resetDemo = () => localStorage.removeItem(DEMO_STORAGE_KEY);
