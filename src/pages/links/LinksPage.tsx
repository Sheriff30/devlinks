import { useState } from 'react';

import { Conditional } from '@components/utils';

import type { Link } from '@app-types';

import { useAppTranslation } from '@hooks/shared';

import { MOST_LINKS, PLATFORMS } from '@constants';
import { checkUrl, tidyLinks } from '@utils';
import { button, EditorCard, LinkList, useDraft } from '@views/links';

/** The editor's first page: the links, in the order people will see them. */
export default function LinksPage() {
  const { t } = useAppTranslation('links');
  const { page, edit, save, isChanged } = useDraft();
  const { links } = page;
  /** Problems show once Save was pressed, then follow the typing. */
  const [isChecking, setIsChecking] = useState(false);

  const problems = links.flatMap(({ id, platform, url }) => {
    const problem = checkUrl(platform, url);
    return problem ? [[id, t(`links.${problem}`)] as const] : [];
  });
  const isFull = links.length >= MOST_LINKS;

  const handleAdd = () => {
    const used = new Set(links.map(({ platform }) => platform));
    const platform = PLATFORMS.find((candidate) => !used.has(candidate)) ?? 'github';
    edit({ links: [...links, { id: crypto.randomUUID(), platform, url: '' }] });
    setIsChecking(false);
  };
  const handleChange = (next: Link[]) => edit({ links: next });
  const handleSave = () => {
    const [first] = problems;
    setIsChecking(!!first);
    if (first) return document.getElementById(`${first[0]}-url`)?.focus();
    const tidy = tidyLinks(links);
    edit({ links: tidy });
    save({ links: tidy });
  };

  return (
    <EditorCard title={t('links.title')} text={t('links.text')} canSave={links.length > 0 || isChanged} onSave={handleSave}>
      <button type="button" disabled={isFull} onClick={handleAdd} className={button({ look: 'line', className: 'w-full' })}>
        {isFull ? t('links.full', { count: MOST_LINKS }) : `+ ${t('links.add')}`}
      </button>
      <div className="mt-6">
        <Conditional>
          <Conditional.If condition={links.length > 0}>
            <LinkList links={links} errors={isChecking ? Object.fromEntries(problems) : {}} onChange={handleChange} />
          </Conditional.If>
          <Conditional.Else>
            <section className="bg-canvas rounded-panel tablet:py-17 flex flex-col items-center px-5 py-12 text-center">
              <img src="/art/empty.svg" alt="" className="tablet:h-40 h-20" />
              <h2 className="type-title text-fg tablet:mt-10 mt-6">{t('links.emptyTitle')}</h2>
              <p className="type-text text-fg-muted mt-6 max-w-122">{t('links.emptyText')}</p>
            </section>
          </Conditional.Else>
        </Conditional>
      </div>
    </EditorCard>
  );
}
