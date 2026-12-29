-- Devlinks, in its own schema: the Supabase project is shared by the portfolio's apps.
create schema if not exists links;
grant usage on schema links to anon, authenticated, service_role;

-- A link may only lead to the platform it is named after, over https: these pages are public.
create function links.leads_to(platform text, url text) returns boolean
language sql immutable set search_path = '' as $$
  select char_length(url) <= 300 and url ~* ('^https://([a-z0-9-]+\.)*(' || case platform
    when 'github' then 'github\.com'
    when 'frontend-mentor' then 'frontendmentor\.io'
    when 'twitter' then 'twitter\.com|x\.com'
    when 'linkedin' then 'linkedin\.com'
    when 'youtube' then 'youtube\.com|youtu\.be'
    when 'facebook' then 'facebook\.com'
    when 'twitch' then 'twitch\.tv'
    when 'devto' then 'dev\.to'
    when 'codewars' then 'codewars\.com'
    when 'freecodecamp' then 'freecodecamp\.org'
    when 'gitlab' then 'gitlab\.com'
    when 'hashnode' then 'hashnode\.com|hashnode\.dev'
    when 'stack-overflow' then 'stackoverflow\.com'
  end || ')/[^\s<>"]*$') and url !~* '^https://[^/]*@';
$$;
-- Up to twenty of { id, platform, url }, and nothing else.
create function links.links_ok(links jsonb) returns boolean
language plpgsql immutable set search_path = '' as $$
declare
  link jsonb;
begin
  if jsonb_typeof(links) <> 'array' or jsonb_array_length(links) > 20 then return false; end if;
  for link in select * from jsonb_array_elements(links) loop
    if jsonb_typeof(link) <> 'object' or link - 'id' - 'platform' - 'url' <> '{}'::jsonb then return false; end if;
    if jsonb_typeof(link -> 'id') is distinct from 'string' or char_length(link ->> 'id') > 36 then return false; end if;
    if links.leads_to(link ->> 'platform', link ->> 'url') is not true then return false; end if;
  end loop;
  return true;
end;
$$;

-- One page each. Its slug is the public link. The picture is small enough to live in the row.
create table links.pages (
  owner_id uuid primary key references auth.users (id) on delete cascade,
  slug text not null unique default left(replace(gen_random_uuid()::text, '-', ''), 10),
  first_name text not null default '' check (char_length(first_name) <= 40),
  last_name text not null default '' check (char_length(last_name) <= 40),
  email text not null default '' check (email = '' or (char_length(email) <= 254 and email ~ '^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$')),
  photo text check (char_length(photo) <= 120000 and photo ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$'),
  links jsonb not null default '[]' check (links.links_ok(links))
);
-- Nobody reaches the table: the functions below say what may be seen and done.
alter table links.pages enable row level security;

create function links.page_json(page links.pages) returns jsonb
language sql stable set search_path = '' as $$
  select jsonb_build_object(
    'slug', page.slug, 'firstName', page.first_name, 'lastName', page.last_name, 'email', page.email, 'photo', page.photo,
    'links', page.links, 'isMine', page.owner_id is not distinct from auth.uid()
  );
$$;

-- Anyone with the link can see a page.
create function links.get_page(slug text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select links.page_json(p) from links.pages p where p.slug = get_page.slug;
$$;

create function links.me() returns uuid
language plpgsql stable set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'unknown' using errcode = '42501'; end if;
  return auth.uid();
end;
$$;

-- The person's own page, made the first time they come.
create function links.open_page() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  person uuid := links.me();
begin
  insert into links.pages (owner_id) values (person) on conflict (owner_id) do nothing;
  return (select links.page_json(p) from links.pages p where p.owner_id = person);
end;
$$;

create function links.save_links(links jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare
  person uuid := links.me();
begin
  update links.pages p set links = save_links.links where p.owner_id = person;
end;
$$;

create function links.save_details(first_name text, last_name text, email text, photo text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  person uuid := links.me();
begin
  if trim(save_details.first_name) = '' or trim(save_details.last_name) = '' then raise exception 'invalid' using errcode = '22023'; end if;
  update links.pages p set
    first_name = trim(save_details.first_name), last_name = trim(save_details.last_name), email = trim(save_details.email),
    photo = save_details.photo
  where p.owner_id = person;
end;
$$;

revoke execute on all functions in schema links from public;
grant execute on function links.get_page to anon, authenticated;
grant execute on function links.open_page, links.save_links, links.save_details to authenticated;
