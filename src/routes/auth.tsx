import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DemoBanner } from "@/components/demo-banner";
import { DEMO_ACCOUNTS, DEMO_PASSWORD } from "@/lib/demo-accounts";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in | Manchester Graduation" },
      { name: "description", content: "Sign in to the Manchester Graduation demonstration with a ready-made demo account." },
      { property: "og:title", content: "Sign in | Manchester Graduation" },
      { property: "og:description", content: "Sign in to the Manchester Graduation demonstration with a ready-made demo account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

const GROUPS = [...new Set(DEMO_ACCOUNTS.map((a) => a.group))];

function AuthPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) void navigate({ to: "/home", replace: true });
    });
  }, [navigate]);

  async function signIn(signInEmail: string, signInPassword: string) {
    setBusy(signInEmail);
    setError(null);
    const { error: signInError } = await supabase.auth.signInWithPassword({ email: signInEmail, password: signInPassword });
    setBusy(null);
    if (signInError) {
      setError("That email and password were not recognised.");
      toast.error("Sign-in failed");
      return;
    }
    await navigate({ to: "/home" });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void signIn(email.trim(), password);
  }

  return (
    <div className="min-h-screen bg-background">
      <DemoBanner />
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-3xl px-4 py-8">
          <Link to="/" className="font-display text-2xl font-bold underline-offset-4 hover:underline">
            Manchester Graduation
          </Link>
          <h1 className="mt-2 text-3xl font-semibold">Sign in</h1>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-10 px-4 py-8">
        <section aria-labelledby="demo-heading">
          <h2 id="demo-heading" className="text-2xl font-semibold text-foreground">
            Choose a demo account
          </h2>
          <p className="mt-1 text-muted-foreground">
            Each account opens a different portal. All use the password{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">{DEMO_PASSWORD}</code>.
          </p>
          <div className="mt-5 space-y-6">
            {GROUPS.map((group) => (
              <div key={group}>
                <h3 className="text-lg font-semibold text-foreground">{group}</h3>
                <ul className="mt-2 divide-y divide-border rounded-lg border border-border bg-card">
                  {DEMO_ACCOUNTS.filter((a) => a.group === group).map((account) => (
                    <li key={account.email} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
                      <div className="min-w-0">
                        <p className="truncate font-medium text-foreground">{account.displayName}</p>
                        <p className="truncate text-sm text-muted-foreground">{account.note}</p>
                      </div>
                      <Button
                        className="min-h-11 shrink-0"
                        disabled={busy !== null}
                        aria-label={`Sign in as ${account.displayName}`}
                        onClick={() => void signIn(account.email, DEMO_PASSWORD)}
                      >
                        {busy === account.email ? "Signing in" : "Sign in"}
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="manual-heading" className="rounded-lg border border-border bg-card p-5">
          <h2 id="manual-heading" className="text-xl font-semibold text-foreground">
            Or enter account details
          </h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="username" required className="h-11" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" autoComplete="current-password" required className="h-11" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <p role="alert" className="min-h-5 text-sm font-medium text-destructive">
              {error}
            </p>
            <Button type="submit" className="min-h-11 w-full sm:w-auto" disabled={busy !== null}>
              Sign in with email
            </Button>
          </form>
        </section>
      </main>
    </div>
  );
}
