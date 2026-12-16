import { createFileRoute, redirect } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageHeading, PortalShell } from "@/components/portal-shell";
import { PortalError, PortalNotFound } from "@/components/route-states";
import { formatCeremonyDateTime, formatLocalTime, sentenceCase } from "@/lib/format";
import { supplierOverviewQuery } from "@/lib/portal-queries";
import { canOpenPortal } from "@/lib/roles";

export const Route = createFileRoute("/_authenticated/supplier")({
  head: () => ({
    meta: [
      { title: "Supplier portal | Manchester Graduation" },
      { name: "description", content: "The ceremonies assigned to your service." },
      { name: "robots", content: "noindex" },
    ],
  }),
  beforeLoad: ({ context }) => {
    if (!canOpenPortal("supplier", context.roles)) throw redirect({ to: "/home" });
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(supplierOverviewQuery(context.user.id)),
  component: SupplierPage,
  errorComponent: PortalError,
  notFoundComponent: PortalNotFound,
});

function SupplierPage() {
  const { user, roles } = Route.useRouteContext();
  const { data: supplier } = useSuspenseQuery(supplierOverviewQuery(user.id));
  const assignments = [...(supplier?.supplier_assignments ?? [])].sort((a, b) =>
    a.ceremonies.starts_at.localeCompare(b.ceremonies.starts_at),
  );

  return (
    <PortalShell portalKey="supplier" userName={user.displayName} roles={roles}>
      <PageHeading
        title={supplier?.name ?? "Supplier portal"}
        lead={supplier ? `Service: ${sentenceCase(supplier.service_type)}` : "No supplier record is linked to this account."}
      />
      <section aria-labelledby="assigned-heading">
        <h2 id="assigned-heading" className="text-xl font-semibold text-foreground">
          Assigned ceremonies ({assignments.length})
        </h2>
        <ul className="mt-3 space-y-3">
          {assignments.map((a) => (
            <li key={a.id} className="rounded-lg border border-border bg-card p-4">
              <p className="text-sm font-semibold text-primary">{a.ceremonies.code}</p>
              <h3 className="text-lg font-semibold text-foreground">{a.ceremonies.name}</h3>
              <p className="text-sm text-muted-foreground">
                {formatCeremonyDateTime(a.ceremonies.starts_at, a.ceremonies.venues.time_zone)} · doors open{" "}
                {formatLocalTime(a.ceremonies.doors_open_at, a.ceremonies.venues.time_zone)} · {a.ceremonies.venues.name}
              </p>
              <p className="mt-1 text-foreground">{a.service_description}</p>
            </li>
          ))}
        </ul>
      </section>
      <p className="text-sm text-muted-foreground">
        You only see ceremonies assigned to you. Service details and controlled exports arrive in Phase 6.
      </p>
    </PortalShell>
  );
}
