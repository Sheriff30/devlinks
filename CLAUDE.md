# Devlinks

A link-sharing app: a Frontend Mentor challenge, built full-stack. The rules in the parent folder's `CLAUDE.md` apply. This file adds what is specific to this app and wins where the two differ.

- **Design:** the Figma file in the parent's `designs/links`. Never copy it into this repository. Its tokens are in `src/app-config/links.css`: `type-*` for text, `site-*` for the platforms' colours
- **A new platform** needs `src/lib/constants/links.ts`, its look in `src/views/links/platforms.ts`, and its case in `links.leads_to`. Change them together
- **Links are public,** so a URL is checked twice: `checkUrl` in the browser, `links.leads_to` in the database
- **The draft:** the editor and its preview read the page from `useDraft`, which holds what isn't saved yet. The shared page at `/u/:slug` reads the database only
- **Pictures** go through `readPhoto`, which makes a small JPEG. It lives in the page's row
- **Motion:** the finished page arrives, since it is somebody's site. The editor is a tool, and only answers
- **Database:** the `links` schema of the shared `portfolio` project. Migrations go through that project's own history, with names starting `links_`
