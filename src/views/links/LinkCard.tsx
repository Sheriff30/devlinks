import type { FC } from 'react';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import type { Link } from '@app-types';

import { useAppTranslation } from '@hooks/shared';

import { GripIcon, LinkIcon } from '@assets/icons';
import { LONGEST, PLATFORM_INFO } from '@constants';
import { cn } from '@utils';

import { Box } from './Box';
import { PlatformSelect } from './PlatformSelect';

type LinkCardProps = { link: Link; number: number; error?: string; onChange: (link: Link) => void; onRemove: () => void };

/** One link: where it goes, and a handle to drag it by. */
export const LinkCard: FC<LinkCardProps> = ({ link, number, error, onChange, onRemove }) => {
  const { t } = useAppTranslation('links');
  const { setNodeRef, setActivatorNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({ id: link.id });

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cn('bg-canvas rounded-panel tablet:p-6 flex flex-col gap-4 p-4', isDragging && 'shadow-soft relative z-10')}
    >
      <div className="text-fg-muted flex items-center justify-between">
        <h2>
          <button
            ref={setActivatorNodeRef}
            type="button"
            aria-label={t('links.move', { number })}
            className="type-bold focus-ring -m-2 flex cursor-grab touch-none items-center gap-2 rounded-sm p-2 active:cursor-grabbing"
            {...attributes}
            {...listeners}
          >
            <GripIcon />
            {t('links.link', { number })}
          </button>
        </h2>
        <button
          type="button"
          aria-label={t('links.removeNumber', { number })}
          onClick={onRemove}
          className="type-text hover:text-danger focus-ring cursor-pointer rounded-sm transition-colors"
        >
          {t('links.remove')}
        </button>
      </div>
      <div>
        <label htmlFor={`${link.id}-platform`} className="type-small text-fg mb-2 block">
          {t('links.platform')}
        </label>
        <PlatformSelect id={`${link.id}-platform`} value={link.platform} onChange={(platform) => onChange({ ...link, platform })} />
      </div>
      <div>
        <label htmlFor={`${link.id}-url`} className="type-small text-fg mb-2 block">
          {t('links.url')}
        </label>
        <Box
          id={`${link.id}-url`}
          icon={<LinkIcon />}
          type="url"
          inputMode="url"
          dir="ltr"
          autoComplete="off"
          maxLength={LONGEST.url}
          placeholder={t('links.hint', { example: PLATFORM_INFO[link.platform].example })}
          value={link.url}
          error={error}
          onChange={(event) => onChange({ ...link, url: event.target.value })}
        />
      </div>
    </li>
  );
};
