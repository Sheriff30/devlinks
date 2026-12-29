import type { CSSProperties, FC } from 'react';

import { Conditional } from '@components/utils';

import type { Page } from '@app-types';

import { useAppTranslation } from '@hooks/shared';

import { ArrowIcon } from '@assets/icons';
import { PLATFORM_INFO } from '@constants';
import { cn, nameOf } from '@utils';

import { LOOKS } from './platforms';
import { Portrait } from './Portrait';

/** The finished page: who it is, and where to find them. */
export const Sheet: FC<{ page: Page }> = ({ page }) => {
  const { t } = useAppTranslation('links');
  const name = nameOf(page);
  const links = page.links.filter(({ url }) => url.trim());

  return (
    <article className="sheet-in tablet:shadow-soft tablet:rounded-sheet tablet:w-87.25 tablet:bg-white tablet:px-14 tablet:py-12 relative mx-auto flex w-59.25 flex-col items-center">
      <Conditional.If condition={!!page.photo || !!name}>
        <Portrait details={page} className="mb-6 size-26" />
      </Conditional.If>
      <h1 className="type-big text-fg max-w-full text-center break-words">
        <bdi>{name || t('nobody')}</bdi>
      </h1>
      <Conditional.If condition={!!page.email}>
        <a
          href={`mailto:${page.email}`}
          className="type-text text-fg-muted hover:text-brand focus-ring mt-2 max-w-full truncate rounded-xs transition-colors"
        >
          {page.email}
        </a>
      </Conditional.If>
      <ul className="mt-14 flex w-full flex-col gap-6">
        {links.map(({ id, platform, url }, index) => {
          const { Icon, className } = LOOKS[platform];
          const site = PLATFORM_INFO[platform].name;
          return (
            <li key={id} className="link-in" style={{ '--step': index } as CSSProperties}>
              <a
                href={url}
                target="_blank"
                rel="noreferrer me"
                aria-label={t('preview.visit', { name: name || t('nobody'), platform: site })}
                className={cn(
                  'type-text focus-ring group rounded-box flex h-14 items-center gap-2 px-4 transition-transform hover:scale-103 active:scale-100',
                  className,
                )}
              >
                <Icon className="size-5 shrink-0" />
                <span className="grow">{site}</span>
                <ArrowIcon className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
              </a>
            </li>
          );
        })}
      </ul>
      <Conditional.If condition={links.length === 0}>
        <p className="type-text text-fg-muted">{t('preview.noLinks')}</p>
      </Conditional.If>
    </article>
  );
};
