import { useEffect } from 'react';
import { useParams } from 'react-router';

import { Spinner } from '@components/ui';

import { KitLink } from '@contexts';
import { useSharedPageQuery } from '@hooks/queries';
import { useAppTranslation } from '@hooks/shared';

import { nameOf } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';
import { button, OwnerBar, Stage } from '@views/links';

const NOTE = 'flex min-h-dvh flex-col items-center justify-center gap-6 p-6 text-center';

/** Somebody's page, at its public link. */
export default function SharedPage() {
  const { t } = useAppTranslation('links');
  const { slug = '' } = useParams();
  const { data, isError, refetch } = useSharedPageQuery(slug);
  const name = data && nameOf(data);

  // The tab says whose page it is.
  useEffect(() => {
    if (!name) return;
    const before = document.title;
    document.title = name;
    return () => {
      document.title = before;
    };
  }, [name]);

  if (data?.isMine) return <Stage page={data} bar={<OwnerBar slug={data.slug} />} />;
  if (data) return <Stage page={data} />;
  if (isError) {
    return (
      <div className={NOTE}>
        <p className="type-strong text-fg">{t('failed.title')}</p>
        <button type="button" onClick={() => void refetch()} className={button()}>
          {t('failed.retry')}
        </button>
      </div>
    );
  }
  if (data === null) {
    return (
      <div className={NOTE}>
        <h1 className="type-title text-fg">{t('missing.title')}</h1>
        <p className="type-text text-fg-muted">{t('missing.text')}</p>
        <KitLink href={FULL_ROUTES_PATH.HOME.INDEX} className={button()}>
          {t('missing.home')}
        </KitLink>
      </div>
    );
  }
  return <Spinner size="lg" className="mx-auto my-72" />;
}
