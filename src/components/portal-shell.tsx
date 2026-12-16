import { useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut, Menu } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { DemoBanner } from "@/components/demo-banner";
import { BUILT_PHASE, getPortal, portalsForRoles, type AppRole, type Portal, type PortalKey } from "@/lib/roles";

interface PortalShellProps {
  portalKey: PortalKey;
  userName: string;
  roles: readonly AppRole[];
  children: ReactNode;
}

function NavList({ portal, showSwitch }: { portal: Portal; showSwitch: boolean }) {
  return (
    <nav aria-label={portal.name}>
      <ul className="space-y-1">
        {portal.nav.map((item, index) =>
          index === 0 && item.phase <= BUILT_PHASE ? (
            <li key={item.label}>
              <Link
                to={portal.path}
                aria-current="page"
                className="flex min-h-11 items-center rounded-md bg-primary px-3 font-medium text-primary-foreground"
              >
                {item.label}
              </Link>
            </li>
          ) : (
            <li
              key={item.label}
              className="grid min-h-11 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-md px-3 text-muted-foreground"
            >
              <span className="truncate">{item.label}</span>
              <span className="rounded-full border border-border px-2 py-0.5 text-xs">Phase {item.phase}</span>
            </li>
          ),
        )}
      </ul>
      <p className="mt-4 px-3 text-xs text-muted-foreground">
        Greyed-out sections are built in the later phase shown.
      </p>
      {showSwitch ? (
        <Link to="/home" className="mt-4 flex min-h-11 items-center rounded-md px-3 font-medium text-primary underline-offset-4 hover:underline">
          Switch portal
        </Link>
      ) : null}
    </nav>
  );
}

export function PortalShell({ portalKey, userName, roles, children }: PortalShellProps) {
  const portal = getPortal(portalKey);
  const showSwitch = portalsForRoles(roles).length > 1;
  const [menuOpen, setMenuOpen] = useState(false);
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
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-3">
        Skip to content
      </a>
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="size-11 lg:hidden" aria-label="Open menu">
                <Menu aria-hidden="true" className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[85vw] max-w-xs overflow-y-auto" onClick={() => setMenuOpen(false)}>
              <SheetHeader className="mb-4 text-left">
                <SheetTitle>{portal.name}</SheetTitle>
              </SheetHeader>
              <NavList portal={portal} showSwitch={showSwitch} />
            </SheetContent>
          </Sheet>
          <div className="hidden size-11 lg:block" aria-hidden="true">
            <div className="flex size-11 items-center justify-center rounded-md bg-gold font-display text-xl font-bold text-gold-foreground">M</div>
          </div>
          <div className="min-w-0">
            <p className="truncate font-display text-lg font-semibold leading-tight">Manchester Graduation</p>
            <p className="truncate text-sm opacity-90">{portal.name}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden max-w-48 truncate text-sm sm:inline">{userName}</span>
            <Button variant="secondary" className="min-h-11" onClick={() => void handleSignOut()}>
              <LogOut aria-hidden="true" />
              Sign out
            </Button>
          </div>
        </div>
      </header>
      <DemoBanner />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:py-8">
        <aside className="hidden lg:block">
          <NavList portal={portal} showSwitch={showSwitch} />
        </aside>
        <main id="main" className="min-w-0 space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export function PageHeading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div>
      <h1 className="text-3xl font-semibold text-foreground">{title}</h1>
      {lead ? <p className="mt-1 text-muted-foreground">{lead}</p> : null}
      <div aria-hidden="true" className="mt-3 h-1 w-16 rounded-full bg-gold" />
    </div>
  );
}

export function StatCard({ label, value, hint }: { label: string; value: number | string; hint?: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-3xl font-semibold text-primary">{value}</p>
      {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export function StatusPill({ tone, children }: { tone: "good" | "wait" | "stop" | "plain"; children: ReactNode }) {
  const tones = {
    good: "bg-success-soft text-success border-success/30",
    wait: "bg-gold-soft text-gold-foreground border-gold",
    stop: "bg-destructive/10 text-destructive border-destructive/30",
    plain: "bg-muted text-foreground border-border",
  } as const;
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-sm font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}
