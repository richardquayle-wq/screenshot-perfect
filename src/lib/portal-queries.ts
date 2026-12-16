import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

// Every query here runs as the signed-in person, so the database's access rules decide what comes back.

export const studentDashboardQuery = (userId: string) =>
  queryOptions({
    queryKey: ["student-dashboard", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("students")
        .select(
          "id, student_number, first_name, last_name, eligibility_status, academic_programmes(name, award, schools(name, faculties(name))), registrations(id, status, registration_code, guest_tickets_required, ceremonies(code, name, starts_at, doors_open_at, standard_entitlement, max_additional_tickets, venues(name, city, time_zone), graduation_events(name, registration_opens_at, registration_closes_at)), tickets(id, status))",
        )
        .eq("user_id", userId)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

export const adminOverviewQuery = () =>
  queryOptions({
    queryKey: ["admin-overview"],
    queryFn: async () => {
      const [ceremonies, students, staff, suppliers, pending] = await Promise.all([
        supabase.from("ceremony_summaries").select("*").order("starts_at"),
        supabase.from("students").select("id", { count: "exact", head: true }),
        supabase.from("academic_staff").select("id", { count: "exact", head: true }),
        supabase.from("suppliers").select("id", { count: "exact", head: true }),
        supabase.from("ticket_requests").select("id", { count: "exact", head: true }).eq("status", "pending"),
      ]);
      const failed = [ceremonies, students, staff, suppliers, pending].find((r) => r.error);
      if (failed?.error) throw failed.error;
      return {
        ceremonies: ceremonies.data ?? [],
        students: students.count ?? 0,
        staff: staff.count ?? 0,
        suppliers: suppliers.count ?? 0,
        pendingRequests: pending.count ?? 0,
      };
    },
  });

export const staffOverviewQuery = (userId: string) =>
  queryOptions({
    queryKey: ["staff-overview", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("academic_staff")
        .select(
          "id, title, first_name, last_name, staff_number, schools(name), staff_participations(id, role_in_ceremony, status, ceremonies(code, name, starts_at, venues(name, time_zone)))",
        )
        .eq("user_id", userId)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

export const supplierOverviewQuery = (userId: string) =>
  queryOptions({
    queryKey: ["supplier-overview", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("suppliers")
        .select(
          "id, name, service_type, supplier_assignments(id, service_description, ceremonies(code, name, starts_at, doors_open_at, venues(name, time_zone)))",
        )
        .eq("user_id", userId)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

export const operationsOverviewQuery = () =>
  queryOptions({
    queryKey: ["operations-overview"],
    queryFn: async () => {
      const [ceremonies, devices] = await Promise.all([
        supabase
          .from("ceremonies")
          .select("id, code, name, starts_at, doors_open_at, venues(name, time_zone)")
          .order("starts_at"),
        supabase.from("scanner_devices").select("id, name, is_active, venue_entrances(name)").order("name"),
      ]);
      if (ceremonies.error) throw ceremonies.error;
      if (devices.error) throw devices.error;
      return { ceremonies: ceremonies.data, devices: devices.data };
    },
  });

export const systemOverviewQuery = () =>
  queryOptions({
    queryKey: ["system-overview"],
    queryFn: async () => {
      const [profiles, roles, settings, audit] = await Promise.all([
        supabase.from("profiles").select("id, display_name, email").order("display_name"),
        supabase.from("user_roles").select("user_id, role"),
        supabase.from("system_settings").select("key, value, description").order("key"),
        supabase.from("audit_records").select("id", { count: "exact", head: true }),
      ]);
      if (profiles.error) throw profiles.error;
      if (roles.error) throw roles.error;
      if (settings.error) throw settings.error;
      if (audit.error) throw audit.error;
      return {
        users: profiles.data.map((p) => ({
          ...p,
          roles: roles.data.filter((r) => r.user_id === p.id).map((r) => r.role),
        })),
        settings: settings.data,
        auditCount: audit.count ?? 0,
      };
    },
  });
