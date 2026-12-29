'use client';

import { type ReactElement, type ReactNode, useEffect } from 'react';

import { Spinner } from '@components/ui';
import { LanguageSwitcher, Toaster } from '@components/shared';
import { Conditional } from '@components/utils';

import { KitLink, useKitNavigate } from '@contexts';
import { useAppTranslation, useAuth } from '@hooks/shared';

import { FULL_ROUTES_PATH } from '@routes';

type AuthLayoutShellProps = {
  children: ReactNode;
  /** Where a signed-in visitor goes on to: a path inside this app, without a language prefix. */
  redirectTo: string;
};

/** The sign-in pages' frame. Signed in (or just signed in): it continues to `redirectTo`, keeping the frame while the app loads. */
export function AuthLayoutShell({ children, redirectTo }: AuthLayoutShellProps): ReactElement {
  const navigate = useKitNavigate();
  const { isAuthed } = useAuth();
  const { t } = useAppTranslation('links');

  useEffect(() => {
    if (isAuthed) navigate(redirectTo, { replace: true });
  }, [isAuthed, navigate, redirectTo]);

  return (
    <>
      <Toaster />

      <main className="auth-look tablet:bg-canvas text-fg tablet:items-center tablet:justify-center tablet:gap-12 relative flex min-h-dvh flex-col gap-16 bg-white p-8">
        <div className="absolute end-4 top-4">
          <LanguageSwitcher />
        </div>

        <KitLink href={FULL_ROUTES_PATH.HOME.INDEX} aria-label={t('title')} className="focus-ring tablet:self-center self-start rounded-sm">
          <img src="/art/logo-large.svg" alt="" width="183" height="40" />
        </KitLink>

        <div className="tablet:w-119 tablet:bg-white rounded-panel tablet:p-10 flex w-full flex-col *:max-w-none!">
          <Conditional>
            <Conditional.If condition={isAuthed}>
              <Spinner size="lg" />
            </Conditional.If>

            <Conditional.Else>{children}</Conditional.Else>
          </Conditional>
        </div>

        <p lang="en" dir="ltr" className="text-fg-muted text-center text-sm">
          Made with love by Sherif Fouad
        </p>
      </main>
    </>
  );
}
