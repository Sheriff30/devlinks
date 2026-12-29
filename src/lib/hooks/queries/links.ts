'use client';

import { useQuery } from '@tanstack/react-query';

import { useAuth } from '@hooks/shared';

import { demoPage } from '@api/handlers/demo';
import { accountPage, getSharedPage } from '@api/handlers/links';

/** The account's page once signed in, the demo's before that; each under its own key, so they never mix. */
export const usePageStore = () => {
  const { currentUser } = useAuth();
  return { store: currentUser ? accountPage : demoPage, queryKey: ['page', currentUser?.userId ?? 'demo'] };
};

export const usePageQuery = () => {
  const { store, queryKey } = usePageStore();
  return useQuery({ queryKey, queryFn: store.get });
};

/** Someone's page, by its public link. */
export const useSharedPageQuery = (slug: string) => {
  const { currentUser } = useAuth();
  return useQuery({ queryKey: ['shared', slug, currentUser?.userId ?? 'visitor'], queryFn: () => getSharedPage(slug) });
};
