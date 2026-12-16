import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { DemoBanner } from "@/components/demo-banner";
import { portalsForRoles } from "@/lib/roles";

export const Route = createFileRoute("/_authenticated/home")({
  head: () => ({
    meta: [
      { title: "Your portals | Manchester Graduation" },
      { name: "description", content: "Choose which Manchester Graduation portal to open." },
      { name: "robots", content: "noindex" },
    ],
  }),
  beforeLoad: ({ context }) => {
    const portals = portalsForRoles(context.roles);
    const only = portals[0];
    if (portals.length === 1 && only) throw redirect({ to: only.path });
  },
  component: HomePage,
});

function HomePage() {
  const { roles, user } = Route.useRouteContext();
  const portals = portalsForRoles(roles);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-3xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-4">
          <p className="truncate font-display text-xl font-semibold">Manchester Graduation</p>
          <Button variant="secondary" className="min-h-11" onClick={() => void handleSignOut()}>
            Sign out
          </Button>
        </div>
      </header>
      <DemoBanner />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="text-3xl font-semibold text-foreground">Welcome, {user.displayName}</h1>
        {portals.length === 0 ? (
          <p className="mt-3 text-muted-foreground">
            Your account has not been given access to a portal yet. Please ask a system administrator.
          </p>
        ) : (
          <>
            <p className="mt-1 text-muted-foreground">Choose a portal to open.</p>
            <ul className="mt-6 space-y-3">
              {portals.map((portal) => (
                <li key={portal.key}>
                  <Link
                    to={portal.path}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-border border-l-4 border-l-primary bg-card p-4 hover:bg-accent"
                  >
                    <span className="min-w-0">
                      <span className="block text-lg font-semibold text-foreground">{portal.name}</span>
                      <span className="block text-sm text-muted-foreground">{portal.description}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </div>
  );
}
