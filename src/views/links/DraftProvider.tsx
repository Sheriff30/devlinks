import { type FC, type ReactNode, useEffect, useState } from 'react';

import { Spinner } from '@components/ui';

import type { Details, Link, Page, PageChange } from '@app-types';

import { useSavePageMutation } from '@hooks/mutations';
import { usePageQuery, usePageStore } from '@hooks/queries';
import { useAppTranslation } from '@hooks/shared';

import { applyChange } from '@utils';

import { button } from './button';
import { type Draft, DraftContext } from './draft';
import { useNotice } from './useNotice';

type Edits = { links?: Link[]; details?: Details };

const Holder: FC<{ saved: Page; children: ReactNode }> = ({ saved, children }) => {
  const { t } = useAppTranslation('links');
  const { say, warn } = useNotice();
  const { mutate, isPending } = useSavePageMutation();
  const [edits, setEdits] = useState<Edits>({});

  const isChanged = !!edits.links || !!edits.details;
  // Closing the window would lose them.
  useEffect(() => {
    if (!isChanged) return;
    const hold = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', hold);
    return () => window.removeEventListener('beforeunload', hold);
  }, [isChanged]);

  const withLinks = edits.links ? applyChange(saved, { links: edits.links }) : saved;
  const draft: Draft = {
    page: edits.details ? applyChange(withLinks, { details: edits.details }) : withLinks,
    isChanged,
    isSaving: isPending,
    edit: (change) => setEdits((before) => ({ ...before, ...change })),
    save: (change: PageChange) => {
      const part = 'links' in change ? 'links' : 'details';
      const sent: Edits = change;
      mutate(change, {
        onSuccess: () => {
          // Unless something was typed in the meantime.
          setEdits((before) => (before[part] === sent[part] ? { ...before, [part]: undefined } : before));
          say(t('saved'));
        },
        onError: () => warn(t('notSaved')),
      });
    },
  };

  return <DraftContext value={draft}>{children}</DraftContext>;
};

/** Waits for the page, then keeps its unsaved changes. Another account starts afresh. */
export const DraftProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const { t } = useAppTranslation('links');
  const { queryKey } = usePageStore();
  const { data, isError, refetch } = usePageQuery();

  if (data) {
    return (
      <Holder key={queryKey.join()} saved={data}>
        {children}
      </Holder>
    );
  }
  if (isError) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-6 p-6 text-center">
        <p className="type-strong text-fg">{t('failed.title')}</p>
        <button type="button" onClick={() => void refetch()} className={button()}>
          {t('failed.retry')}
        </button>
      </div>
    );
  }
  return <Spinner size="lg" className="mx-auto my-72" />;
};
