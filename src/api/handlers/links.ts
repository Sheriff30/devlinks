import type { Page, PageStore } from '@app-types';

// Loaded once someone signs in or opens a shared page: a visitor trying the demo never downloads Supabase.
const database = async () => (await import('@api/config/SupabaseClient')).supabase;

/** The signed-in person's page. */
export const accountPage: PageStore = {
  async get() {
    const { data, error } = await (await database()).rpc('open_page');
    if (error) throw error;
    return data;
  },

  async save(change) {
    const db = await database();
    const sending =
      'links' in change
        ? db.rpc('save_links', { links: change.links })
        : db.rpc('save_details', {
            first_name: change.details.firstName,
            last_name: change.details.lastName,
            email: change.details.email,
            photo: change.details.photo,
          });
    const { error } = await sending;
    if (error) throw error;
  },
};

/** The page behind a link, or null when there is none. */
export const getSharedPage = async (slug: string): Promise<Page | null> => {
  const { data, error } = await (await database()).rpc('get_page', { slug });
  if (error) throw error;
  return data;
};
