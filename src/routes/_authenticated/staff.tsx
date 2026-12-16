import { createFileRoute, redirect } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageHeading, PortalShell, StatusPill } from "@/components/portal-shell";
import { PortalError, PortalNotFound } from "@/components/route-states";
import { formatCeremonyDateTime, sentenceCase } from "@/lib/format";
import { staffOverviewQuery } from "@/lib/portal-queries";
import { canOpenPortal } from "@/lib/roles";

export const Route = createFileRoute("/_authenticated/staff")({
  head: () => ({
    meta: [
      { title: "Academic staff portal | Manchester Graduation" },
      { name: "description", content: "Your ceremony invitations." },
      { name: "robots", content: "noindex" },
    ],
  }),
  beforeLoad: ({ context }) => {
    if (!canOpenPortal("staff", context.roles)) throw redirect({ to: "/home" });
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(staffOverviewQuery(context.user.id)),
  component: StaffPage,
  errorComponent: PortalError,
  notFoundComponent: PortalNotFound,
});

function StaffPage() {
  const { user, roles } = Route.useRouteContext();
  const { data: staff } = useSuspenseQuery(staffOverviewQuery(user.id));
  const invitations = [...(staff?.staff_participations ?? [])].sort((a, b) =>
    a.ceremonies.starts_at.localeCompare(b.ceremonies.starts_at),
  );

  return (
    <PortalShell portalKey="staff" userName={user.displayName} roles={roles}>
      <PageHeading
        title="Ceremony invitations"
        lead={staff ? `${staff.title} ${staff.first_name} ${staff.last_name} · ${staff.schools.name}` : "No staff record is linked to this account."}
      />
      {invitations.length === 0 ? (
        <p className="text-muted-foreground">You have no ceremony invitations.</p>
      ) : (
        <ul className="space-y-3">
          {invitations.map((p) => (
            <li key={p.id} className="grid gap-2 rounded-lg border border-border bg-card p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
              <div className="min-w-0">
                <h2 className="text-lg font-semibold text-foreground">{p.ceremonies.name}</h2>
                <p className="text-sm text-muted-foreground">
                  {formatCeremonyDateTime(p.ceremonies.starts_at, p.ceremonies.venues.time_zone)} · {p.ceremonies.venues.name}
                </p>
                <p className="text-sm text-foreground">Role: {p.role_in_ceremony}</p>
              </div>
              <div>
                <StatusPill tone={p.status === "confirmed" ? "good" : p.status === "declined" ? "stop" : "wait"}>
                  {p.status === "invited" ? "Awaiting your reply" : sentenceCase(p.status)}
                </StatusPill>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="text-sm text-muted-foreground">Replying to invitations and requesting academic dress arrive in Phase 6.</p>
    </PortalShell>
  );
}
