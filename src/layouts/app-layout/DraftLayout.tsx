import { Outlet } from 'react-router';

import { DraftProvider } from '@views/links';

/** The editor and its preview share one draft. */
export default function DraftLayout() {
  return (
    <DraftProvider>
      <Outlet />
    </DraftProvider>
  );
}
