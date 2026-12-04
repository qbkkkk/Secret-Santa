# GitHub Pages deployment

The project is built with Vite and deployed from the `main` branch by GitHub Actions.

## One-time setup

1. Open the repository **Settings → Secrets and variables → Actions**.
2. Under **Repository secrets**, add:
   - `VITE_SUPABASE_URL` — the Supabase project URL, without `/rest/v1/`. Example format: `https://YOUR_PROJECT.supabase.co`.
   - `VITE_SUPABASE_ANON_KEY` — the existing Supabase anon/publishable key used by the website.
3. Open **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. Merge the GitHub Pages deployment pull request into `main`.

## Publishing

Every push to `main` starts the workflow **Deploy to GitHub Pages**. It installs dependencies, builds the Vite app, and publishes the `dist` folder.

The public URL will be:

`https://qbkkkk.github.io/Secret-Santa/`

## Important notes

- Keep the existing Supabase project and `wishlists` table. No database migration is needed.
- Do not add Supabase keys to source files or commit them. Add them as GitHub Actions repository secrets.
- The Supabase anon/publishable key is included in the browser bundle because this is a client-side app. It is not a secret password; access must be governed by Supabase Row Level Security and policies.
- Vite uses `/Secret-Santa/` only for GitHub Pages. Local development and Vercel continue using `/`.
- Keep Vercel available as a fallback until the GitHub Pages deployment is tested.
