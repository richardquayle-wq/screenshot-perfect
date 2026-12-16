# Manchester Graduation: proposed design and roadmap

A proof of concept using fictional data only. Nothing is built until you approve; each phase is then built, tested and reported on before the next starts.

## 1. Application architecture

One web application, one central database (Lovable's built-in backend, Lovable Cloud), six portals sharing the same records:

```text
              Sign-in (role decides which portals appear)
                               |
  Student | Graduation Admin | Academic Staff | Supplier | Ceremony Ops | System Admin
                               |
        Server rules: every read and write is checked against the user's role
                               |
   Central database: one record per ceremony, registration and ticket
```

- Permissions are enforced on the server and in the database, not only by hiding menu items.
- Every ticket change, scan, override and export writes an audit record.
- Email, payments, student records and Entra ID are simulated, behind clearly separated "integration points" so real services can replace them later.
- Every screen carries a "Demonstration data" label.

## 2. Database schema (grouped)

- People and access: users, user_roles, students, academic_staff, suppliers, honorary_graduates
- Academic structure: faculties, schools, academic_programmes
- Events: graduation_events (location, time zone, rules), ceremonies, venues, venue_entrances, seating_configurations, seating_zones, seats
- Registration: registrations (one per student per ceremony, with graduand QR identifier), accessibility_requests, academic_dress_orders
- Ticketing: ticket_categories (per ceremony), ticket_entitlements, ticket_requests, ticket_allocations, tickets
- Admission: scanner_devices, ticket_scan_events, graduand_checkins, supervisor_overrides
- Staff and suppliers: staff_participations, supplier_assignments, supplier_exports (what was shared, when, with whom)
- Honorary and tasks: honorary_arrangements, operational_tasks (owner team: Graduation Team, ERET, CME)
- System: notifications (simulated messages), audit_records, system_settings

Key safeguards: unique ticket code; one valid ticket per seat per ceremony; one registration per student per ceremony; capacity checked inside the same database transaction that allocates tickets.

## 3. Permissions matrix

| Capability | Student | Grad Admin | Academic | Supplier | Scanner | Supervisor | Sys Admin |
|---|---|---|---|---|---|---|---|
| Own registration and tickets | Yes | - | - | - | - | - | - |
| All registrations and tickets | - | Yes | - | - | - | Search only | View |
| Configure events, ceremonies, capacity | - | Yes | - | - | - | - | Yes |
| Approve additional-ticket requests | - | Yes | - | - | - | - | - |
| Cancel, revoke, reissue tickets | - | Yes | - | - | - | - | - |
| Scan tickets, check in graduands | - | Yes | - | - | Yes | Yes | - |
| Override an admission (reason required) | - | Yes | - | - | - | Yes | - |
| Live ceremony dashboard | - | Yes | - | - | Totals only | Yes | View |
| Own ceremony participation | - | View all | Yes | - | - | - | - |
| Assigned supplier information | - | Manage | - | Own only | - | - | - |
| Honorary graduates and tasks | - | Yes | - | - | - | - | - |
| Reports and CSV export | - | Yes | - | Controlled | - | - | Yes |
| Roles, settings, audit log | - | View audit | - | - | - | - | Yes |

## 4. Navigation

- Student: Dashboard, My ceremony, Registration, Guest tickets, Additional tickets, Academic dress, Accessibility, Documents
- Graduation Admin: Overview, Events, Ceremonies, Registrations, Ticketing (capacity, requests, tickets), Seating, Academic staff, Suppliers, Honorary graduates, Tasks, Reports
- Academic Staff: Invitations, Schedule, Academic dress, Briefings
- Supplier: Dashboard, Schedules, service-specific page, Exports
- Ceremony Ops: Scan tickets, Graduand check-in, Live dashboard, Exceptions (supervisors only)
- System Admin: Users and roles, Configuration, Scanner devices, Audit log

## 5. Ticketing and scanning

Ticket life cycle:

```text
Reserved -> Issued -> Used
              |-> Cancelled / Revoked / Expired
              |-> Reissued (new code; old ticket becomes Revoked)
```

- Each ticket has its own random code. The QR code contains only that code, with no names or personal details.
- Standard tickets are created when a student confirms attendance, using the ceremony's configured entitlement (two for the demo). Additional tickets go through a request, with the ceremony's chosen method: first come first served, manual, waiting list or ballot. A price field exists but is unused.
- Capacity = total guest capacity minus reserved, accessible, VIP and staff allocations; the database refuses any allocation beyond it.
- Tickets can be viewed on screen, downloaded singly or all together as PDF, printed, or shared by link. A shared link shows the same ticket, never a new one.
- Scanning: the phone camera reads the code, the server looks it up and, in one indivisible step, marks it Used only if it is still Issued and belongs to the selected ceremony and admission period. If two devices scan the same ticket at once, exactly one gets ADMIT and the other gets ALREADY SCANNED. This will be tested with simultaneous requests.
- Results: ADMIT, ALREADY SCANNED (with earlier time), INVALID TICKET, WRONG CEREMONY, TICKET NOT VALID. Each uses text, an icon and a spoken announcement as well as colour.
- Every scan records device, entrance, ceremony, time and result. Supervisors can search and override with a mandatory reason.
- Graduand check-in uses the registration's own QR code and a separate record, so it never consumes a guest ticket.
- Offline: the scanner detects loss of connection, shows "NOT CONFIRMED - offline" instead of ADMIT, and holds scans in a visible queue to be checked when the connection returns. This is a demonstration only.
- Proposed production approach for offline: each device downloads the ceremony's valid ticket list beforehand, records scans locally, synchronises when connected, and flags conflicts between devices for a supervisor. Duplicate prevention across devices cannot be guaranteed while offline, so venues should have a dedicated network.

## 6. Roadmap

1. Foundation: structure, database, sign-in, roles, navigation, purple and gold design, fictional data (200 students, 20 staff, 6 ceremonies, 5 suppliers, 3 administrators, 1,000 guest tickets)
2. Student registration: dashboard, ceremony, confirm, decline, defer, accessibility, ticket requirement
3. Ticketing: allocation, capacity, issue, QR codes, PDF, sharing, cancel and reissue, audit
4. Scanning: mobile scanner, validation, duplicate prevention test, devices and entrances, overrides, offline demonstration
5. Ceremony operations: graduand check-in, live dashboard, entrance monitoring, simplified seating
6. Administration: ceremony management, reports with filters and CSV, academic staff portal, supplier portal
7. Advanced: honorary graduates, international rules and time zones, task management, further reports

After each phase you get: what was tested, what still works, outstanding issues, and the recommended next step.

## 7. Risks and limitations

- Proof of concept only: not security-tested, load-tested or formally accessibility-tested. It targets WCAG 2.2 AA but will not claim compliance.
- Camera scanning depends on the phone, browser and lighting; manual code entry is always available.
- Offline scanning is demonstrated, not dependable.
- A shared ticket link can be forwarded; only the first scan admits.
- 1,000 guest tickets across 200 students needs more than two each, so the sample data will include additional, VIP, staff and complimentary tickets, and higher entitlements at some locations.
- University branding is "inspired by" only; the official logo is not used unless you supply it.
- The size of this build means seven phases over many sessions.

## 8. Decisions needing your input

I will ask these one at a time, each with a recommendation, before the phase that needs it.

1. Demo sign-in: recommended ready-made demo accounts for each role, listed on the sign-in page.
2. How many of the 200 fictional students can sign in: recommended five, the rest as records only.
3. Spread of the six ceremonies: recommended three Manchester, one each Shanghai, Hong Kong, Dubai.
4. When a student declines after tickets are issued: recommended cancel their tickets at once and return them to capacity.
5. Deferral: recommended allowed until registration closes, with administrator approval.
6. Default method for additional tickets: recommended waiting list for Manchester.
7. Guest names on tickets: recommended none, to limit personal data.
8. Re-entry: recommended supervisor override only.
9. Admission period: recommended doors open 90 minutes before, close at ceremony start.
10. Seating for the demo: recommended allocated seating at one ceremony, general admission elsewhere.
11. What suppliers may export: recommended totals and sizes only, no student names except gown orders.

## Technical details

- Stack: existing TanStack Start app with Lovable Cloud (database, sign-in, live updates). Routes grouped by portal under role-guarded layouts.
- Roles in a separate user_roles table checked by a security-definer function; row-level security on every table; students and suppliers limited to their own rows.
- Ticket allocation, issue, reissue, scan and check-in run as database functions in single transactions; scan uses a conditional update (status Issued to Used) returning the row, so concurrent scans cannot both succeed.
- Live dashboard via realtime subscriptions on scan and check-in records.
- QR generation and PDF tickets produced in the browser; camera decoding with a QR reader library plus manual entry.
- Times stored in UTC and displayed in each ceremony's time zone.
- Seed data generated by script and flagged is_demo.
- Automated tests for capacity limits, entitlement rules, ticket release on decline, reissue invalidation and concurrent scans.
