import type { FC } from 'react';

import { Conditional } from '@components/utils';

import type { Page } from '@app-types';

import { useAppTranslation } from '@hooks/shared';

import { ArrowIcon } from '@assets/icons';
import { PLATFORM_INFO } from '@constants';
import { cn, nameOf } from '@utils';

import { LOOKS } from './platforms';
import { Portrait } from './Portrait';

const SLOTS = [0, 1, 2, 3, 4];

/** The page as it is being made, on the design's phone. What isn't there yet is a grey shape. */
export const Phone: FC<{ page: Page }> = ({ page }) => {
  const { t } = useAppTranslation('links');
  const name = nameOf(page);
  const free = SLOTS.slice(page.links.length);

  return (
    <div role="img" aria-label={t('phone')} className="relative h-157.75 w-76.75 shrink-0">
      <img src="/art/phone.svg" alt="" width="308" height="632" className="absolute inset-0" />
      <div className="relative flex h-full flex-col items-center px-8.75 pt-16">
        <Conditional>
          <Conditional.If condition={!!page.photo || !!name}>
            <Portrait details={page} className="size-24" />
          </Conditional.If>
          <Conditional.Else>
            <span className="bg-fog size-24 shrink-0 rounded-full" />
          </Conditional.Else>
        </Conditional>
        <Conditional>
          <Conditional.If condition={!!name}>
            <p className="type-name text-fg mt-6.25 max-w-full truncate">
              <bdi>{name}</bdi>
            </p>
          </Conditional.If>
          <Conditional.Else>
            <span className="bg-fog mt-6.25 h-4 w-40 shrink-0 rounded-full" />
          </Conditional.Else>
        </Conditional>
        <Conditional>
          <Conditional.If condition={!!page.email}>
            <p className="type-mail text-fg-muted mt-2 max-w-full truncate">{page.email}</p>
          </Conditional.If>
          <Conditional.Else>
            <span className={cn('bg-fog mt-3.25 h-2 w-18 shrink-0 rounded-full', !!name && 'invisible')} />
          </Conditional.Else>
        </Conditional>
        <ul className="absolute inset-x-8.75 top-69.5 flex h-75 flex-col gap-5 overflow-hidden">
          {page.links.map(({ id, platform }) => {
            const { Icon, className } = LOOKS[platform];
            return (
              <li key={id} className={cn('type-small rounded-box flex h-11 shrink-0 items-center gap-2 px-4', className)}>
                <Icon />
                <span className="grow">{PLATFORM_INFO[platform].name}</span>
                <ArrowIcon className="rtl:-scale-x-100" />
              </li>
            );
          })}
          {free.map((slot) => (
            <li key={slot} className="bg-fog rounded-box h-11 shrink-0" />
          ))}
        </ul>
      </div>
    </div>
  );
};
