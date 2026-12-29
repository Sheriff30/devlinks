# Devlinks

One page for all your profiles: add your links, make the page yours, and share it. In English and Arabic.

**Live:** https://devlinks-two-tau.vercel.app

## What it does

- **Try it without an account:** a visitor gets a sample page, kept in their own browser
- **An account** gets a page at its own public link, and a button that copies it
- **See it as you make it:** the phone beside the form follows every change before it is saved
- **Drag links** into order by mouse, by finger or by keyboard
- **Links that lead where they say:** a GitHub link must go to GitHub, over https. The browser checks, and the database checks again
- **A profile picture** is cut to a square and made small in the browser before it goes anywhere
- **Nothing typed is lost:** changes stay while you move between pages, and closing the window asks first

## How it is built

- React 19, TypeScript, Vite+, Tailwind CSS 4, TanStack Query, React Hook Form, dnd kit
- Supabase: Postgres, Auth. A visitor trying the demo never downloads it
- Nobody reaches the table. Postgres functions show a page to whoever has its link, and let only its owner change it
- Works from right to left and left to right, with a keyboard and a screen reader

## Run it

```bash
pnpm install
cp .env.example .env   # your own Supabase URL and publishable key
pnpm dev
```

Apply `supabase/migrations` to a Supabase project and expose the `links` schema in its API settings.

The design is a [Frontend Mentor](https://www.frontendmentor.io) challenge. The accounts, the shared pages and the code are mine.
