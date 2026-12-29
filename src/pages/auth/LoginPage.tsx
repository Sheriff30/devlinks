'use client';

import { useState } from 'react';

import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router';

import { Alert } from '@components/ui';

import { Conditional } from '@components/utils';

import { KitLink } from '@contexts';
import { useAppTranslation, useAuth } from '@hooks/shared';

import { authApi } from '@api/handlers/auth';
import { FULL_ROUTES_PATH } from '@routes';

import { button } from '@views/links/button';

import { AuthField } from './AuthField';
import { emailRules, requiredRules } from './fields';

type LoginForm = { email: string; password: string };

/** Sign in. On success the session starts and AuthLayout sends the person on to ?next= (or the dashboard). */
function LoginPage() {
  const { signIn } = useAuth();
  const { t } = useAppTranslation('auth');
  // Carries ?next= along, so an invite survives switching between signing in and signing up.
  const { search } = useLocation();

  const form = useForm<LoginForm>({ defaultValues: { email: '', password: '' } });

  const { errors, isSubmitting } = form.formState;
  const [failure, setFailure] = useState<string | null>(null);

  const handleSubmit = async (values: LoginForm) => {
    setFailure(null);
    try {
      signIn(await authApi.signIn({ email: values.email.trim(), password: values.password }));
    } catch (error) {
      // A wrong password (401) reads as such; anything else is a connection or server problem.
      const status = (error as { status?: number } | null)?.status;
      setFailure(status === 401 ? t('login.invalid') : t('login.failed'));
    }
  };

  return (
    <section aria-labelledby="login-title" className="flex w-full max-w-sm flex-col gap-10">
      <header className="flex flex-col gap-2">
        <h1 id="login-title" className="type-panel-title text-fg">
          {t('login.title')}
        </h1>
        <p className="type-body text-fg-muted">{t('login.subtitle')}</p>
      </header>

      <Conditional.If condition={!!failure}>
        <Alert tone="danger">
          <Alert.Description>{failure}</Alert.Description>
        </Alert>
      </Conditional.If>

      <form noValidate onSubmit={(event) => void form.handleSubmit(handleSubmit)(event)} className="flex flex-col gap-6">
        <AuthField
          id="email"
          type="email"
          label={t('login.email')}
          placeholder={t('login.emailHint')}
          autoComplete="email"
          error={errors.email?.message}
          {...form.register('email', { required: t('login.passwordRequired'), ...emailRules(t('login.emailInvalid')) })}
        />
        <AuthField
          id="password"
          type="password"
          label={t('login.password')}
          placeholder={t('login.passwordHint')}
          autoComplete="current-password"
          error={errors.password?.message}
          {...form.register('password', requiredRules(t('login.passwordRequired')))}
        />
        <button type="submit" disabled={isSubmitting} className={button()}>
          {t('login.submit')}
        </button>
        <p className="type-text text-fg-muted text-center">
          {t('login.noAccount')}{' '}
          <KitLink
            href={`${FULL_ROUTES_PATH.AUTH.SIGN_UP}${search}`}
            className="text-brand focus-ring rounded-xs underline underline-offset-4"
          >
            {t('login.signUp')}
          </KitLink>
          <KitLink href={FULL_ROUTES_PATH.AUTH.FORGOT_PASSWORD} className="focus-ring mx-auto mt-3 block w-fit rounded-xs hover:underline">
            {t('login.forgot')}
          </KitLink>
        </p>
      </form>
    </section>
  );
}

export default LoginPage;
