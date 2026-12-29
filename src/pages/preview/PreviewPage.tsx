import { OwnerBar, Stage, useDraft } from '@views/links';

/** The page as it will be, unsaved changes and all, for the one who is making it. */
export default function PreviewPage() {
  const { page, isChanged } = useDraft();
  return <Stage page={page} bar={<OwnerBar slug={page.slug} isChanged={isChanged} />} />;
}
