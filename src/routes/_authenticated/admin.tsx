import { createFileRoute, redirect } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Progress } from "@/components/ui/progress";
import { PageHeading, PortalShell, StatCard } from "@/components/portal-shell";
import { PortalError, PortalNotFound } from "@/components/route-states";
import { formatCeremonyDateTime } from "@/lib/format";
import { adminOverviewQuery } from "@/lib/portal-queries";
import { canOpenPortal } from "@/lib/roles";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Graduation administration | Manchester Graduation" },
      { name: "description", content: "Overview of ceremonies, registrations and tickets." },
      { name: "robots", content: "noindex" },
    ],
  }),
  beforeLoad: ({ context }) => {
    if (!canOpenPortal("admin", context.roles)) throw redirect({ to: "/home" });
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(adminOverviewQuery()),
  component: AdminPage,
  errorComponent: PortalError,
  notFoundComponent: PortalNotFound,
});

function AdminPage() {
  const { user, roles } = Route.useRouteContext();
  const { data } = useSuspenseQuery(adminOverviewQuery());
  const sum = (pick: (c: (typeof data.ceremonies)[number]) => number | null) =>
    data.ceremonies.reduce((total, c) => total + (pick(c) ?? 0), 0);

  return (
    <PortalShell portalKey="admin" userName={user.displayName} roles={roles}>
      <PageHeading title="Overview" lead="Summer Graduation 2027 at a glance." />

      <section aria-label="Key figures" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Students" value={data.students} />
        <StatCard label="Attending" value={sum((c) => c.confirmed)} hint={`${sum((c) => c.awaiting)} awaiting reply`} />
        <StatCard label="Tickets set aside" value={sum((c) => c.tickets_allocated)} hint={`${sum((c) => c.tickets_issued)} issued`} />
        <StatCard label="Tickets cancelled" value={sum((c) => c.tickets_cancelled)} />
        <StatCard label="Extra ticket requests" value={data.pendingRequests} hint="waiting for a decision" />
        <StatCard label="Ceremonies" value={data.ceremonies.length} />
        <StatCard label="Academic staff" value={data.staff} />
        <StatCard label="Suppliers" value={data.suppliers} />
      </section>

      <section aria-labelledby="ceremonies-heading">
        <h2 id="ceremonies-heading" className="text-xl font-semibold text-foreground">
          Ceremonies
        </h2>
        <ul className="mt-3 grid gap-4 xl:grid-cols-2">
          {data.ceremonies.map((c) => {
            const capacity = c.total_guest_capacity ?? 0;
            const allocated = c.tickets_allocated ?? 0;
            const percent = capacity > 0 ? Math.round((allocated / capacity) * 100) : 0;
            return (
              <li key={c.ceremony_id} className="rounded-lg border border-border bg-card p-4">
                <p className="text-sm font-semibold text-primary">{c.code}</p>
                <h3 className="text-lg font-semibold text-foreground">{c.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {c.starts_at && c.time_zone ? formatCeremonyDateTime(c.starts_at, c.time_zone) : ""} · {c.venue_name}
                </p>
                <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-md bg-muted p-2">
                    <dt className="text-xs text-muted-foreground">Attending</dt>
                    <dd className="text-lg font-semibold text-foreground">{c.confirmed ?? 0}</dd>
                  </div>
                  <div className="rounded-md bg-muted p-2">
                    <dt className="text-xs text-muted-foreground">Awaiting reply</dt>
                    <dd className="text-lg font-semibold text-foreground">{c.awaiting ?? 0}</dd>
                  </div>
                  <div className="rounded-md bg-muted p-2">
                    <dt className="text-xs text-muted-foreground">Not attending</dt>
                    <dd className="text-lg font-semibold text-foreground">{c.declined ?? 0}</dd>
                  </div>
                </dl>
                <div className="mt-3">
                  <p className="text-sm text-foreground">
                    Guest places: <strong>{allocated}</strong> of {capacity} set aside ({percent}%)
                  </p>
                  <Progress value={percent} className="mt-1.5 h-2" aria-label={`${percent}% of guest places set aside`} />
                  <p className="mt-1 text-sm text-muted-foreground">
                    {c.tickets_issued ?? 0} issued · {c.tickets_cancelled ?? 0} cancelled · {c.tickets_used ?? 0} scanned
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </PortalShell>
  );
}
