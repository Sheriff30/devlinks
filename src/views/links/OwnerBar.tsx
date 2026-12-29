import type { FC } from 'react';

import { Conditional } from '@components/utils';

import { KitLink } from '@contexts';
import { useAppTranslation } from '@hooks/shared';

import { FULL_ROUTES_PATH } from '@routes';

import { button } from './button';
import { useNotice } from './useNotice';

type OwnerBarProps = {
  /** The end of the public link; the demo has none. */
  slug: string | null;
  isChanged?: boolean;
};

export const OwnerBar: FC<OwnerBarProps> = ({ slug, isChanged = false }) => {
  const { t } = useAppTranslation('links');
  const { say, warn } = useNotice();
  const link = `${window.location.origin}/u/${slug}`;

  const handleShare = () => {
    if (isChanged) return warn(t('preview.saveFirst'));
    // Not there at all on a page that isn't secure.
    const { clipboard } = navigator as { clipboard?: Clipboard };
    const copying = clipboard?.writeText(link) ?? Promise.reject(new Error('no clipboard'));
    copying.then(
      () => say(t('preview.copied')),
      () => warn(t('preview.copyFailed', { link })),
    );
  };

  return (
    <>
      <KitLink href={FULL_ROUTES_PATH.HOME.INDEX} className={button({ look: 'line', className: 'max-tablet:px-3' })}>
        {t('preview.back')}
      </KitLink>
      <Conditional>
        <Conditional.If condition={!!slug}>
          <button type="button" onClick={handleShare} className={button({ className: 'max-tablet:px-3' })}>
            {t('preview.share')}
          </button>
        </Conditional.If>
        <Conditional.Else>
          <KitLink
            href={`${FULL_ROUTES_PATH.AUTH.SIGN_UP}?next=${encodeURIComponent(FULL_ROUTES_PATH.EDITOR.PREVIEW)}`}
            onClick={() => warn(t('preview.needsAccount'))}
            className={button({ className: 'max-tablet:px-3' })}
          >
            {t('preview.share')}
          </KitLink>
        </Conditional.Else>
      </Conditional>
    </>
  );
};
