import { createFileRoute, redirect } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeading, PortalShell, StatusPill } from "@/components/portal-shell";
import { PortalError, PortalNotFound } from "@/components/route-states";
import { formatCeremonyDateTime, formatLocalDate, formatLocalTime, registrationStatusLabel, sentenceCase } from "@/lib/format";
import { studentDashboardQuery } from "@/lib/portal-queries";
import { canOpenPortal } from "@/lib/roles";

export const Route = createFileRoute("/_authenticated/student")({
  head: () => ({
    meta: [
      { title: "Student portal | Manchester Graduation" },
      { name: "description", content: "Your graduation ceremony, registration and guest tickets." },
      { name: "robots", content: "noindex" },
    ],
  }),
  beforeLoad: ({ context }) => {
    if (!canOpenPortal("student", context.roles)) throw redirect({ to: "/home" });
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(studentDashboardQuery(context.user.id)),
  component: StudentPage,
  errorComponent: PortalError,
  notFoundComponent: PortalNotFound,
});

function statusTone(status: string) {
  if (status === "confirmed") return "good" as const;
  if (status === "declined" || status === "cancelled") return "stop" as const;
  return "wait" as const;
}

function StudentPage() {
  const { user, roles } = Route.useRouteContext();
  const { data: student } = useSuspenseQuery(studentDashboardQuery(user.id));

  if (!student) {
    return (
      <PortalShell portalKey="student" userName={user.displayName} roles={roles}>
        <PageHeading title="Student portal" lead="No student record is linked to this account." />
      </PortalShell>
    );
  }

  const registration = student.registrations[0];
  const ceremony = registration?.ceremonies;
  const zone = ceremony?.venues.time_zone ?? "Europe/London";
  const tickets = registration?.tickets ?? [];
  const ticketCounts = tickets.reduce<Record<string, number>>((acc, t) => {
    acc[t.status] = (acc[t.status] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <PortalShell portalKey="student" userName={user.displayName} roles={roles}>
      <PageHeading
        title={`Welcome, ${student.first_name}`}
        lead={`${student.academic_programmes.award} ${student.academic_programmes.name} · Student number ${student.student_number}`}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Eligibility</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <StatusPill tone={student.eligibility_status === "eligible" ? "good" : "wait"}>
              {student.eligibility_status === "eligible" ? "Eligible to graduate" : sentenceCase(student.eligibility_status)}
            </StatusPill>
            <p className="text-sm text-muted-foreground">
              {student.academic_programmes.schools.name}, {student.academic_programmes.schools.faculties.name}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Your registration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {registration && ceremony ? (
              <>
                <StatusPill tone={statusTone(registration.status)}>{registrationStatusLabel(registration.status)}</StatusPill>
                <p className="text-sm text-muted-foreground">
                  Registration is open from {formatLocalDate(ceremony.graduation_events.registration_opens_at, zone)} to{" "}
                  {formatLocalDate(ceremony.graduation_events.registration_closes_at, zone)}.
                </p>
                <p className="text-sm text-muted-foreground">Confirming, declining and deferring arrive in Phase 2.</p>
              </>
            ) : (
              <p className="text-muted-foreground">You have not been allocated to a ceremony yet.</p>
            )}
          </CardContent>
        </Card>

        {ceremony ? (
          <Card>
            <CardHeader>
              <CardTitle>Your ceremony</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm text-muted-foreground">Ceremony</dt>
                  <dd className="font-medium text-foreground">
                    {ceremony.name} ({ceremony.code})
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Date and time</dt>
                  <dd className="font-medium text-foreground">{formatCeremonyDateTime(ceremony.starts_at, zone)}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Doors open</dt>
                  <dd className="font-medium text-foreground">{formatLocalTime(ceremony.doors_open_at, zone)}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Venue</dt>
                  <dd className="font-medium text-foreground">
                    {ceremony.venues.name}, {ceremony.venues.city}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        ) : null}

        {ceremony ? (
          <Card>
            <CardHeader>
              <CardTitle>Guest tickets</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-foreground">
                Standard entitlement: <strong>{ceremony.standard_entitlement} guest tickets</strong>
              </p>
              {tickets.length === 0 ? (
                <p className="text-sm text-muted-foreground">No tickets have been set aside for you yet.</p>
              ) : (
                <ul className="flex flex-wrap gap-2">
                  {Object.entries(ticketCounts).map(([status, count]) => (
                    <li key={status}>
                      <StatusPill tone={status === "issued" ? "good" : status === "cancelled" ? "stop" : "wait"}>
                        {count} {status}
                      </StatusPill>
                    </li>
                  ))}
                </ul>
              )}
              <p className="text-sm text-muted-foreground">Viewing and downloading tickets arrives in Phase 3.</p>
            </CardContent>
          </Card>
        ) : null}
      </div>
    </PortalShell>
  );
}
