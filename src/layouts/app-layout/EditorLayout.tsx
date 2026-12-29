import { Outlet } from 'react-router';

import { EditorHeader, Phone, useDraft } from '@views/links';

/** The editor: the phone beside the form on a wide window, the form alone on a narrow one. */
export default function EditorLayout() {
  const { page } = useDraft();

  return (
    <div className="flex min-h-dvh flex-col">
      <EditorHeader />
      <div className="tablet:px-6 tablet:pb-6 tablet:pt-0 desktop:grid-cols-editor desktop:gap-6 grid grow p-4">
        <aside className="desktop:block rounded-panel hidden bg-white">
          <div className="sticky top-0 flex h-216 max-h-dvh min-h-170 items-center justify-center">
            <Phone page={page} />
          </div>
        </aside>
        <Outlet />
      </div>
    </div>
  );
}
