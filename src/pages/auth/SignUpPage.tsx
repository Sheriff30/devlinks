import { useState } from 'react';

import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router';

import { Alert } from '@components/ui';

import { Conditional } from '@components/utils';

import { KitLink } from '@contexts';
import { useAppTranslation, useAuth } from '@hooks/shared';

import { authApi } from '@api/handlers/auth';
import { errorMessage } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';

import { button } from '@views/links/button';

import { AuthField } from './AuthField';
import { emailRules } from './fields';

const MIN_PASSWORD = 8;

type SignUpForm = { email: string; password: string; again: string };

/** Creates an account. With email confirmation on, it says where the link went; otherwise it signs straight in. */
function SignUpPage() {
  const { signIn } = useAuth();
  const { t } = useAppTranslation('auth');
  // Carries ?next= along, so an invite survives switching between signing in and signing up.
  const { search } = useLocation();

  const form = useForm<SignUpForm>({ defaultValues: { email: '', password: '', again: '' } });
  const { errors, isSubmitting } = form.formState;

  const [failure, setFailure] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const handleSubmit = async ({ email, password }: SignUpForm) => {
    setFailure(null);
    try {
      const session = await authApi.signUp({ displayName: '', email: email.trim(), password });
      if (session) await signIn(session);
      else setSentTo(email.trim());
    } catch (error) {
      setFailure(errorMessage(error, t('signup.failed')));
    }
  };

  return (
    <section aria-labelledby="signup-title" className="flex w-full max-w-sm flex-col gap-10">
      <header className="flex flex-col gap-2">
        <h1 id="signup-title" className="type-panel-title text-fg">
          {t('signup.title')}
        </h1>
        <p className="type-body text-fg-muted">{t('signup.subtitle')}</p>
      </header>

      <Conditional.If condition={!!failure}>
        <Alert tone="danger">
          <Alert.Description>{failure}</Alert.Description>
        </Alert>
      </Conditional.If>

      <Conditional>
        <Conditional.If condition={!!sentTo}>
          <Alert tone="success">
            <Alert.Description>{t('signup.confirm', { email: sentTo })}</Alert.Description>
          </Alert>
        </Conditional.If>
        <Conditional.Else>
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
              label={t('signup.password')}
              placeholder={t('signup.passwordHint')}
              autoComplete="new-password"
              error={errors.password?.message}
              {...form.register('password', {
                required: t('login.passwordRequired'),
                minLength: { value: MIN_PASSWORD, message: t('signup.passwordShort') },
              })}
            />
            <div>
              <AuthField
                id="again"
                type="password"
                label={t('signup.confirmPassword')}
                placeholder={t('signup.passwordHint')}
                autoComplete="new-password"
                error={errors.again?.message}
                {...form.register('again', {
                  validate: (value, { password }) => value === password || t('signup.passwordOther'),
                })}
              />
              <p className="type-small text-fg-muted mt-2">{t('signup.passwordRule')}</p>
            </div>
            <button type="submit" disabled={isSubmitting} className={button()}>
              {t('signup.submit')}
            </button>
          </form>
        </Conditional.Else>
      </Conditional>

      <p className="type-text text-fg-muted -mt-4 text-center">
        {t('signup.haveAccount')}{' '}
        <KitLink href={`${FULL_ROUTES_PATH.AUTH.LOGIN}${search}`} className="text-brand focus-ring rounded-xs underline underline-offset-4">
          {t('signup.signIn')}
        </KitLink>
      </p>
    </section>
  );
}

export default SignUpPage;
