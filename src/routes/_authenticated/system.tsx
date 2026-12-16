import { createFileRoute, redirect } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageHeading, PortalShell, StatCard } from "@/components/portal-shell";
import { PortalError, PortalNotFound } from "@/components/route-states";
import { sentenceCase } from "@/lib/format";
import { systemOverviewQuery } from "@/lib/portal-queries";
import { canOpenPortal, ROLE_LABELS } from "@/lib/roles";

export const Route = createFileRoute("/_authenticated/system")({
  head: () => ({
    meta: [
      { title: "System administration | Manchester Graduation" },
      { name: "description", content: "People, roles and settings." },
      { name: "robots", content: "noindex" },
    ],
  }),
  beforeLoad: ({ context }) => {
    if (!canOpenPortal("system", context.roles)) throw redirect({ to: "/home" });
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(systemOverviewQuery()),
  component: SystemPage,
  errorComponent: PortalError,
  notFoundComponent: PortalNotFound,
});

function SystemPage() {
  const { user, roles } = Route.useRouteContext();
  const { data } = useSuspenseQuery(systemOverviewQuery());

  return (
    <PortalShell portalKey="system" userName={user.displayName} roles={roles}>
      <PageHeading title="Users and roles" lead="Everyone who can sign in, and what they are allowed to open." />

      <section aria-label="Key figures" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <StatCard label="Sign-in accounts" value={data.users.length} />
        <StatCard label="Audit records" value={data.auditCount} hint="recorded from Phase 3" />
        <StatCard label="Settings" value={data.settings.length} />
      </section>

      <ul className="divide-y divide-border rounded-lg border border-border bg-card">
        {data.users.map((u) => (
          <li key={u.id} className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-3">
            <div className="min-w-0">
              <p className="truncate font-medium text-foreground">{u.display_name}</p>
              <p className="truncate text-sm text-muted-foreground">{u.email}</p>
            </div>
            <p className="text-sm font-medium text-primary">
              {u.roles.length > 0 ? u.roles.map((r) => ROLE_LABELS[r]).join(", ") : "No role"}
            </p>
          </li>
        ))}
      </ul>

      <section aria-labelledby="settings-heading">
        <h2 id="settings-heading" className="text-xl font-semibold text-foreground">
          Settings
        </h2>
        <dl className="mt-3 divide-y divide-border rounded-lg border border-border bg-card">
          {data.settings.map((s) => (
            <div key={s.key} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
              <dt className="min-w-0">
                <span className="block font-medium text-foreground">{sentenceCase(s.key)}</span>
                <span className="block text-sm text-muted-foreground">{s.description}</span>
              </dt>
              <dd className="font-semibold text-foreground">{String(s.value)}</dd>
            </div>
          ))}
        </dl>
      </section>
    </PortalShell>
  );
}
