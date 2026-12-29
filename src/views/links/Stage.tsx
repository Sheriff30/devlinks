import type { FC, ReactNode } from 'react';

import { Conditional } from '@components/utils';

import type { Page } from '@app-types';

import { Sheet } from './Sheet';

/** The finished page on its purple. Only its owner gets a bar on top. */
export const Stage: FC<{ page: Page; bar?: ReactNode }> = ({ page, bar }) => (
  <div className="max-tablet:bg-white relative isolate flex min-h-dvh flex-col pb-16">
    <div aria-hidden className="stage-in bg-brand rounded-b-stage max-tablet:hidden absolute inset-x-0 top-0 -z-10 h-89.25" />
    <Conditional.If condition={!!bar}>
      <header className="tablet:p-6">
        <div className="tablet:rounded-panel tablet:h-22 tablet:px-6 max-tablet:*:grow flex h-22 items-center justify-between gap-4 bg-white ps-6 pe-4">
          {bar}
        </div>
      </header>
    </Conditional.If>
    <div className="tablet:pt-22 pt-12.5">
      <Sheet page={page} />
    </div>
  </div>
);
