import type { Link, Page } from './Links';

/** The part of the shared Supabase project that belongs to this app: the `links` schema. Its table is reached only through these. */
type Does<TArgs, TReturns = undefined> = { Args: TArgs; Returns: TReturns };

type Functions = {
  get_page: Does<{ slug: string }, Page | null>;
  open_page: Does<Record<PropertyKey, never>, Page>;
  save_links: Does<{ links: Link[] }>;
  save_details: Does<{ first_name: string; last_name: string; email: string; photo: string | null }>;
};

export type Database = {
  links: {
    Tables: Record<never, never>;
    Views: Record<never, never>;
    Functions: Functions;
    Enums: Record<never, never>;
    CompositeTypes: Record<never, never>;
  };
};
