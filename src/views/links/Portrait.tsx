import type { FC } from 'react';

import { Conditional } from '@components/utils';

import type { Details } from '@app-types';

import { cn, nameOf } from '@utils';

type PortraitProps = { details: Details; className?: string };

/** The person's picture in its ring, or their first letters. */
export const Portrait: FC<PortraitProps> = ({ details, className }) => {
  const letters = [details.firstName, details.lastName].map((name) => name.trim().charAt(0)).join('');

  return (
    <Conditional>
      <Conditional.If condition={!!details.photo}>
        <img
          src={details.photo ?? ''}
          alt={nameOf(details)}
          className={cn('border-brand shrink-0 rounded-full border-4 object-cover', className)}
        />
      </Conditional.If>
      <Conditional.Else>
        <span
          aria-hidden
          className={cn('bg-brand type-big flex shrink-0 items-center justify-center rounded-full text-white uppercase', className)}
        >
          {letters}
        </span>
      </Conditional.Else>
    </Conditional>
  );
};
