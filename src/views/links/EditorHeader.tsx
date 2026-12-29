import type { FC } from 'react';
import { NavLink } from 'react-router';

import { KitLink } from '@contexts';
import { useAppTranslation } from '@hooks/shared';

import { EyeIcon, LinksTabIcon, PersonIcon } from '@assets/icons';
import { FULL_ROUTES_PATH } from '@routes';

import { AccountMenu } from './AccountMenu';
import { button } from './button';

const { EDITOR, HOME } = FULL_ROUTES_PATH;
const TABS = [
  { key: 'links', href: HOME.INDEX, Icon: LinksTabIcon },
  { key: 'details', href: EDITOR.DETAILS, Icon: PersonIcon },
] as const;

export const EditorHeader: FC = () => {
  const { t } = useAppTranslation('links');

  return (
    <header className="tablet:p-6">
      <div className="tablet:rounded-panel tablet:h-22 tablet:ps-6 tablet:pe-6 flex h-21 items-center justify-between gap-2 bg-white ps-6 pe-4">
        <KitLink href={HOME.INDEX} aria-label={t('title')} className="focus-ring rounded-sm">
          <picture>
            <source media="(width >= 48rem)" srcSet="/art/logo-large.svg" width="146" height="32" />
            <img src="/art/logo-small.svg" alt="" width="32" height="32" />
          </picture>
        </KitLink>
        <nav aria-label={t('nav.main')} className="desktop:gap-4 desktop:translate-x-7 rtl:desktop:-translate-x-7 flex">
          {TABS.map(({ key, href, Icon }) => (
            <NavLink
              key={key}
              end
              to={href}
              aria-label={t(`nav.${key}`)}
              className="type-strong text-fg-muted hover:text-brand aria-[current]:text-brand aria-[current]:bg-fog focus-ring rounded-box tablet:h-14 tablet:px-6 flex h-13 items-center gap-2 px-5 transition-colors"
            >
              <Icon />
              <span className="max-tablet:hidden">{t(`nav.${key}`)}</span>
            </NavLink>
          ))}
        </nav>
        <div className="tablet:gap-4 flex items-center gap-2">
          <AccountMenu />
          <KitLink
            href={EDITOR.PREVIEW}
            aria-label={t('nav.preview')}
            className={button({ look: 'line', className: 'max-tablet:size-13 max-tablet:px-0' })}
          >
            <EyeIcon className="tablet:hidden" />
            <span className="max-tablet:hidden">{t('nav.preview')}</span>
          </KitLink>
        </div>
      </div>
    </header>
  );
};
