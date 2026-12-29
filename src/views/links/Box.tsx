import type { ComponentProps, FC, ReactNode } from 'react';

import { Conditional } from '@components/utils';

import { cn } from '@utils';

/** The design's box around a field, and how it looks when something is wrong with it. */
export const BOX =
  'border-border focus-within:border-brand focus-within:shadow-glow data-[state=open]:border-brand data-[state=open]:shadow-glow type-text text-fg flex h-14 w-full items-center gap-3 rounded-box border bg-white px-4 transition';

type BoxProps = ComponentProps<'input'> & { id: string; icon?: ReactNode; error?: string };

/** A text box with its sign in front, and what is wrong with it at the end. */
export const Box: FC<BoxProps> = ({ id, icon, error, className, ...props }) => (
  <div className={cn(BOX, !!error && 'border-danger')}>
    <Conditional.If condition={!!icon}>
      <span aria-hidden className="text-fg-muted shrink-0">
        {icon}
      </span>
    </Conditional.If>
    <input
      data-own
      id={id}
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : undefined}
      className={cn('placeholder:text-fg/50 min-w-0 grow bg-transparent outline-none', className)}
      {...props}
    />
    <Conditional.If condition={!!error}>
      <span id={`${id}-error`} role="alert" className="type-small text-danger shrink-0">
        {error}
      </span>
    </Conditional.If>
  </div>
);
