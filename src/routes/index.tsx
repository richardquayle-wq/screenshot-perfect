import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DemoBanner } from "@/components/demo-banner";
import { PORTALS } from "@/lib/roles";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Manchester Graduation | Demonstration" },
      {
        name: "description",
        content: "A demonstration of one joined-up system for graduation registration, guest tickets and ceremony-day operations.",
      },
      { property: "og:title", content: "Manchester Graduation | Demonstration" },
      {
        property: "og:description",
        content: "A demonstration of one joined-up system for graduation registration, guest tickets and ceremony-day operations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PHASES = [
  "Foundation: sign-in, roles and fictional data",
  "Student registration",
  "Ticketing",
  "Ticket scanning",
  "Ceremony operations",
  "Administration and reporting",
  "Honorary graduates and overseas ceremonies",
];

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <DemoBanner />
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">Proof of concept</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-6xl">Manchester Graduation</h1>
          <p className="mt-4 max-w-2xl text-lg opacity-95">
            One joined-up system for the whole graduation journey: registration, guest tickets, admission on the day
            and reporting afterwards.
          </p>
          <Button asChild size="lg" className="mt-8 min-h-12 bg-gold text-gold-foreground hover:bg-gold/90">
            <Link to="/auth">
              Sign in to the demonstration
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-12 px-4 py-12">
        <section aria-labelledby="portals-heading">
          <h2 id="portals-heading" className="text-2xl font-semibold text-foreground">
            Six portals, one set of records
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PORTALS.map((portal) => (
              <li key={portal.key} className="rounded-lg border border-border border-l-4 border-l-primary bg-card p-4">
                <h3 className="text-lg font-semibold text-foreground">{portal.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{portal.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="phases-heading">
          <h2 id="phases-heading" className="text-2xl font-semibold text-foreground">
            Built in seven phases
          </h2>
          <ol className="mt-5 space-y-2">
            {PHASES.map((phase, index) => (
              <li key={phase} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
                <span className="flex size-8 items-center justify-center rounded-full bg-secondary font-semibold text-secondary-foreground">
                  {index + 1}
                </span>
                <span className="text-foreground">{phase}</span>
                {index === 0 ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-success/30 bg-success-soft px-2.5 py-0.5 text-sm font-medium text-success">
                    <Check aria-hidden="true" className="size-4" />
                    Ready
                  </span>
                ) : (
                  <span className="text-sm text-muted-foreground">To come</span>
                )}
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="border-t border-border">
        <p className="mx-auto max-w-5xl px-4 py-6 text-sm text-muted-foreground">
          This demonstration is not connected to any University system. It sends no real messages and takes no
          payments.
        </p>
      </footer>
    </div>
  );
}
