import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import type { AppRole } from "@/lib/roles";

// Client-only gate: the session lives in the browser, so the server cannot check it.
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ context }) => {
    const { data } = await supabase.auth.getUser();
    const authUser = data.user;
    if (!authUser) throw redirect({ to: "/auth" });

    const access = await context.queryClient.fetchQuery({
      queryKey: ["session-access", authUser.id],
      staleTime: 60_000,
      queryFn: async () => {
        const [roles, profile] = await Promise.all([
          supabase.from("user_roles").select("role").eq("user_id", authUser.id),
          supabase.from("profiles").select("display_name").eq("id", authUser.id).maybeSingle(),
        ]);
        if (roles.error) throw roles.error;
        return {
          roles: roles.data.map((r) => r.role),
          displayName: profile.data?.display_name ?? authUser.email ?? "Signed in",
        };
      },
    });

    const roles: AppRole[] = access.roles;
    return { user: { id: authUser.id, displayName: access.displayName }, roles };
  },
  component: () => <Outlet />,
});
