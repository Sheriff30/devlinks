import type { FC, ReactNode, SubmitEvent } from 'react';

import { useAppTranslation } from '@hooks/shared';

import { button } from './button';
import { useDraft } from './draft';

type EditorCardProps = { title: string; text: string; canSave: boolean; onSave: () => void; children: ReactNode };

/** One of the editor's pages: its form, and a Save that stays in reach. */
export const EditorCard: FC<EditorCardProps> = ({ title, text, canSave, onSave, children }) => {
  const { t } = useAppTranslation('links');
  const { isSaving } = useDraft();

  const handleSave = (event: SubmitEvent) => {
    event.preventDefault();
    onSave();
  };

  return (
    <form noValidate onSubmit={handleSave} className="rounded-panel flex min-w-0 flex-col bg-white">
      <div className="tablet:p-10 grow p-6">
        <h1 className="type-title text-fg">{title}</h1>
        <p className="type-text text-fg-muted mt-2">{text}</p>
        <div className="mt-10">{children}</div>
      </div>
      <div className="border-border tablet:px-10 tablet:py-6 rounded-b-panel sticky bottom-0 z-20 border-t bg-white p-4">
        <button type="submit" disabled={!canSave || isSaving} className={button({ className: 'tablet:ms-auto max-tablet:w-full' })}>
          {t('links.save')}
        </button>
      </div>
    </form>
  );
};
