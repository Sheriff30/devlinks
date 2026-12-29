import { type ChangeEvent, type FC, useId, useState } from 'react';

import { Conditional } from '@components/utils';

import { useAppTranslation } from '@hooks/shared';

import { PictureIcon } from '@assets/icons';
import { cn, readPhoto } from '@utils';

type PhotoFieldProps = { value: string | null; onChange: (photo: string | null) => void };

/** The profile picture: chosen from the computer, cut to a square before it goes anywhere. */
export const PhotoField: FC<PhotoFieldProps> = ({ value, onChange }) => {
  const { t } = useAppTranslation('links');
  const id = useId();
  const [error, setError] = useState<string | null>(null);

  const handlePick = async ({ target }: ChangeEvent<HTMLInputElement>) => {
    const [file] = target.files ?? [];
    // So the same file can be picked again.
    target.value = '';
    if (!file) return;
    try {
      onChange(await readPhoto(file));
      setError(null);
    } catch (problem) {
      setError(t(problem instanceof Error && problem.message === 'size' ? 'details.photoSize' : 'details.photoType'));
    }
  };

  return (
    <div className="bg-canvas rounded-panel tablet:flex-row tablet:items-center tablet:gap-4 flex flex-col gap-4 p-6">
      <span className="type-text text-fg-muted tablet:w-60 shrink-0">{t('details.photo')}</span>
      <div className="tablet:flex-row tablet:items-center flex min-w-0 grow flex-col gap-6">
        <label className="group focus-within:outline-brand rounded-panel bg-fog tablet:size-48.25 relative flex size-37.5 shrink-0 cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden outline-offset-2 focus-within:outline-2">
          <Conditional.If condition={!!value}>
            <img src={value ?? ''} alt="" className="absolute inset-0 size-full object-cover" />
            <span className="absolute inset-0 bg-black/50" />
          </Conditional.If>
          <PictureIcon className={cn('relative', value ? 'text-white' : 'text-brand')} />
          <span className={cn('type-strong relative', value ? 'text-white' : 'text-brand')}>
            {value ? t('details.change') : `+ ${t('details.upload')}`}
          </span>
          <input
            type="file"
            accept="image/png,image/jpeg"
            aria-describedby={`${id}-hint`}
            onChange={(event) => void handlePick(event)}
            className="sr-only"
          />
        </label>
        <div className="min-w-0">
          <p id={`${id}-hint`} role={error ? 'alert' : undefined} className={cn('type-small', error ? 'text-danger' : 'text-fg-muted')}>
            {error ?? t('details.photoHint')}
          </p>
          <Conditional.If condition={!!value}>
            <button
              type="button"
              onClick={() => onChange(null)}
              className="type-small text-brand focus-ring mt-2 cursor-pointer rounded-xs underline"
            >
              {t('details.removePhoto')}
            </button>
          </Conditional.If>
        </div>
      </div>
    </div>
  );
};
