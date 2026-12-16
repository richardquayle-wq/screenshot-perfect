<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Access is enforced in the database (row-level security plus `has_role`-style helper functions); route guards and hidden menu items are convenience only. Why: the owner requires server-enforced role-based access.
- Portals and which roles open them are defined once in `src/lib/roles.ts`; each portal is a route under `src/routes/_authenticated/` guarded with `canOpenPortal`. Why: one source of truth for navigation and guards.
- Portal pages read data with the browser client as the signed-in user (`src/lib/portal-queries.ts`); multi-step changes (allocate, issue, scan, check in) go in database functions run in one transaction. Why: capacity and duplicate-scan rules must be atomic.
- Schema changes go through the migration tool; fictional demo rows are loaded with data statements, flagged `is_demo`, never created on page load. Why: keeps demo data repeatable and labelled.
- Demo sign-in accounts are listed in `src/lib/demo-accounts.ts`; public sign-up is disabled. Why: owner chose ready-made demo accounts only.
- Ceremony times are stored in UTC and always formatted with the venue's time zone via `src/lib/format.ts`. Why: overseas ceremonies must show local time.
