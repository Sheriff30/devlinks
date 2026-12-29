'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { Page, PageChange } from '@app-types';

import { applyChange } from '@utils';

import { usePageStore } from '../queries/links';

export function useSavePageMutation() {
  const queryClient = useQueryClient();
  const { store, queryKey } = usePageStore();

  return useMutation({
    scope: { id: 'page' },
    mutationFn: store.save,
    onSuccess: (_data, change: PageChange) => {
      queryClient.setQueryData<Page>(queryKey, (page) => page && applyChange(page, change));
      return queryClient.invalidateQueries({ queryKey: ['shared'] });
    },
  });
}
