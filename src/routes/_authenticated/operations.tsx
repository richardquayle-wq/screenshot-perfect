import { createFileRoute, redirect } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageHeading, PortalShell, StatusPill } from "@/components/portal-shell";
import { PortalError, PortalNotFound } from "@/components/route-states";
import { formatCeremonyDateTime, formatLocalTime } from "@/lib/format";
import { operationsOverviewQuery } from "@/lib/portal-queries";
import { canOpenPortal } from "@/lib/roles";

export const Route = createFileRoute("/_authenticated/operations")({
  head: () => ({
    meta: [
      { title: "Ceremony operations | Manchester Graduation" },
      { name: "description", content: "Ceremonies and scanning devices for the day." },
      { name: "robots", content: "noindex" },
    ],
  }),
  beforeLoad: ({ context }) => {
    if (!canOpenPortal("operations", context.roles)) throw redirect({ to: "/home" });
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(operationsOverviewQuery()),
  component: OperationsPage,
  errorComponent: PortalError,
  notFoundComponent: PortalNotFound,
});

function OperationsPage() {
  const { user, roles } = Route.useRouteContext();
  const { data } = useSuspenseQuery(operationsOverviewQuery());

  return (
    <PortalShell portalKey="operations" userName={user.displayName} roles={roles}>
      <PageHeading title="Ceremonies" lead="Ticket scanning arrives in Phase 4 and graduand check-in in Phase 5." />

      <ul className="grid gap-3 md:grid-cols-2">
        {data.ceremonies.map((c) => (
          <li key={c.id} className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm font-semibold text-primary">{c.code}</p>
            <h2 className="text-lg font-semibold text-foreground">{c.name}</h2>
            <p className="text-sm text-muted-foreground">{formatCeremonyDateTime(c.starts_at, c.venues.time_zone)}</p>
            <p className="text-sm text-foreground">
              Doors open {formatLocalTime(c.doors_open_at, c.venues.time_zone)} · {c.venues.name}
            </p>
          </li>
        ))}
      </ul>

      <section aria-labelledby="devices-heading">
        <h2 id="devices-heading" className="text-xl font-semibold text-foreground">
          Scanning devices
        </h2>
        <ul className="mt-3 divide-y divide-border rounded-lg border border-border bg-card">
          {data.devices.map((d) => (
            <li key={d.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
              <div className="min-w-0">
                <p className="truncate font-medium text-foreground">{d.name}</p>
                <p className="truncate text-sm text-muted-foreground">{d.venue_entrances.name}</p>
              </div>
              <StatusPill tone={d.is_active ? "good" : "plain"}>{d.is_active ? "Active" : "Inactive"}</StatusPill>
            </li>
          ))}
        </ul>
      </section>
    </PortalShell>
  );
}
