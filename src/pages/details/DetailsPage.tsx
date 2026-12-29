import { useState } from 'react';

import type { Details } from '@app-types';

import { useAppTranslation } from '@hooks/shared';

import { LONGEST } from '@constants';
import { detailsOf } from '@utils';
import { Box, EditorCard, PhotoField, useDraft } from '@views/links';

const FIELDS = [
  { name: 'firstName', hint: 'firstHint', type: 'text', longest: LONGEST.name, autoComplete: 'given-name' },
  { name: 'lastName', hint: 'lastHint', type: 'text', longest: LONGEST.name, autoComplete: 'family-name' },
  { name: 'email', hint: 'emailHint', type: 'email', longest: LONGEST.email, autoComplete: 'email' },
] as const;
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

const problemOf = (name: (typeof FIELDS)[number]['name'], typed: string) => {
  const value = typed.trim();
  if (name === 'email') return value && !EMAIL.test(value) ? 'badEmail' : null;
  return value ? null : 'empty';
};

/** The editor's second page: who the links belong to. */
export default function DetailsPage() {
  const { t } = useAppTranslation('links');
  const { page, edit, save } = useDraft();
  const details = detailsOf(page);
  /** Problems show once Save was pressed, then follow the typing. */
  const [isChecking, setIsChecking] = useState(false);

  const change = (part: Partial<Details>) => edit({ details: { ...details, ...part } });
  const handleSave = () => {
    const wrong = FIELDS.find(({ name }) => problemOf(name, details[name]));
    setIsChecking(!!wrong);
    if (wrong) return document.getElementById(wrong.name)?.focus();
    const tidy = { ...details, firstName: details.firstName.trim(), lastName: details.lastName.trim(), email: details.email.trim() };
    // The sample's picture is a file of ours, and stays one.
    edit({ details: tidy });
    save({ details: tidy });
  };

  return (
    <EditorCard canSave title={t('details.title')} text={t('details.text')} onSave={handleSave}>
      <PhotoField value={details.photo} onChange={(photo) => change({ photo })} />
      <div className="bg-canvas rounded-panel tablet:gap-4 mt-6 flex flex-col gap-2 p-6">
        {FIELDS.map(({ name, hint, type, longest, autoComplete }) => {
          const problem = isChecking && problemOf(name, details[name]);
          return (
            <div key={name} className="tablet:flex tablet:items-center tablet:gap-4">
              <label
                htmlFor={name}
                className="max-tablet:type-small type-text max-tablet:text-fg text-fg-muted tablet:w-60 max-tablet:mb-2 block shrink-0"
              >
                {t(`details.${name}`)}
              </label>
              <Box
                id={name}
                type={type}
                maxLength={longest}
                autoComplete={autoComplete}
                placeholder={t(`details.${hint}`)}
                value={details[name]}
                error={problem ? t(`details.${problem}`) : undefined}
                onChange={(event) => change({ [name]: event.target.value })}
                className="own-direction"
              />
            </div>
          );
        })}
      </div>
    </EditorCard>
  );
}
