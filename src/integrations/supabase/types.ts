export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      academic_dress_orders: {
        Row: {
          cap_size: string | null
          created_at: string
          gown_size: string
          hood: string | null
          id: string
          registration_id: string | null
          staff_participation_id: string | null
          status: string
          supplier_id: string | null
        }
        ComputedFields: never
        Insert: {
          cap_size?: string | null
          created_at?: string
          gown_size: string
          hood?: string | null
          id?: string
          registration_id?: string | null
          staff_participation_id?: string | null
          status?: string
          supplier_id?: string | null
        }
        Update: {
          cap_size?: string | null
          created_at?: string
          gown_size?: string
          hood?: string | null
          id?: string
          registration_id?: string | null
          staff_participation_id?: string | null
          status?: string
          supplier_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "academic_dress_orders_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["registration_id"]
          },
          {
            foreignKeyName: "academic_dress_orders_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_dress_orders_staff_participation_id_fkey"
            columns: ["staff_participation_id"]
            isOneToOne: false
            referencedRelation: "staff_participations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_dress_orders_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      academic_programmes: {
        Row: {
          award: string
          id: string
          level: string
          name: string
          school_id: string
        }
        ComputedFields: never
        Insert: {
          award: string
          id?: string
          level?: string
          name: string
          school_id: string
        }
        Update: {
          award?: string
          id?: string
          level?: string
          name?: string
          school_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academic_programmes_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      academic_staff: {
        Row: {
          created_at: string
          email: string
          first_name: string
          id: string
          is_demo: boolean
          last_name: string
          school_id: string
          staff_number: string
          title: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          first_name: string
          id?: string
          is_demo?: boolean
          last_name: string
          school_id: string
          staff_number: string
          title?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          is_demo?: boolean
          last_name?: string
          school_id?: string
          staff_number?: string
          title?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "academic_staff_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      accessibility_requests: {
        Row: {
          created_at: string
          details: string | null
          id: string
          registration_id: string
          requirement_type: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: string | null
          id?: string
          registration_id: string
          requirement_type: string
          status?: string
        }
        Update: {
          created_at?: string
          details?: string | null
          id?: string
          registration_id?: string
          requirement_type?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "accessibility_requests_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["registration_id"]
          },
          {
            foreignKeyName: "accessibility_requests_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_records: {
        Row: {
          action: string
          actor_user_id: string | null
          created_at: string
          details: NonNullable<Json>
          entity_id: string | null
          entity_type: string
          id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          entity_id?: string | null
          entity_type: string
          id?: string
        }
        Update: {
          action?: string
          actor_user_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          entity_id?: string | null
          entity_type?: string
          id?: string
        }
        Relationships: []
      }
      ceremonies: {
        Row: {
          accessible_capacity: number
          additional_allocation_method: string
          code: string
          created_at: string
          doors_open_at: string
          ends_at: string
          event_id: string
          graduand_capacity: number
          id: string
          is_demo: boolean
          max_additional_tickets: number
          name: string
          release_tickets_on_decline: boolean
          reserved_allocation: number
          seating_configuration_id: string | null
          staff_allocation: number
          standard_entitlement: number
          starts_at: string
          status: string
          ticket_issue_at: string | null
          ticket_request_deadline: string | null
          total_guest_capacity: number
          venue_id: string
          vip_allocation: number
        }
        ComputedFields: never
        Insert: {
          accessible_capacity?: number
          additional_allocation_method?: string
          code: string
          created_at?: string
          doors_open_at: string
          ends_at: string
          event_id: string
          graduand_capacity: number
          id?: string
          is_demo?: boolean
          max_additional_tickets?: number
          name: string
          release_tickets_on_decline?: boolean
          reserved_allocation?: number
          seating_configuration_id?: string | null
          staff_allocation?: number
          standard_entitlement?: number
          starts_at: string
          status?: string
          ticket_issue_at?: string | null
          ticket_request_deadline?: string | null
          total_guest_capacity: number
          venue_id: string
          vip_allocation?: number
        }
        Update: {
          accessible_capacity?: number
          additional_allocation_method?: string
          code?: string
          created_at?: string
          doors_open_at?: string
          ends_at?: string
          event_id?: string
          graduand_capacity?: number
          id?: string
          is_demo?: boolean
          max_additional_tickets?: number
          name?: string
          release_tickets_on_decline?: boolean
          reserved_allocation?: number
          seating_configuration_id?: string | null
          staff_allocation?: number
          standard_entitlement?: number
          starts_at?: string
          status?: string
          ticket_issue_at?: string | null
          ticket_request_deadline?: string | null
          total_guest_capacity?: number
          venue_id?: string
          vip_allocation?: number
        }
        Relationships: [
          {
            foreignKeyName: "ceremonies_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "graduation_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ceremonies_seating_configuration_id_fkey"
            columns: ["seating_configuration_id"]
            isOneToOne: false
            referencedRelation: "seating_configurations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ceremonies_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      faculties: {
        Row: {
          id: string
          is_demo: boolean
          name: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          is_demo?: boolean
          name: string
        }
        Update: {
          id?: string
          is_demo?: boolean
          name?: string
        }
        Relationships: []
      }
      graduand_checkins: {
        Row: {
          ceremony_id: string
          checked_in_at: string
          checked_in_by: string | null
          device_id: string | null
          exception_note: string | null
          id: string
          registration_id: string
        }
        ComputedFields: never
        Insert: {
          ceremony_id: string
          checked_in_at?: string
          checked_in_by?: string | null
          device_id?: string | null
          exception_note?: string | null
          id?: string
          registration_id: string
        }
        Update: {
          ceremony_id?: string
          checked_in_at?: string
          checked_in_by?: string | null
          device_id?: string | null
          exception_note?: string | null
          id?: string
          registration_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "graduand_checkins_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremonies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "graduand_checkins_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremony_summaries"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "graduand_checkins_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "graduand_checkins_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "scanner_devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "graduand_checkins_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: true
            referencedRelation: "registration_overview"
            referencedColumns: ["registration_id"]
          },
          {
            foreignKeyName: "graduand_checkins_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: true
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      graduation_events: {
        Row: {
          admission_notes: string | null
          communications_notes: string | null
          created_at: string
          id: string
          is_demo: boolean
          location: string
          name: string
          registration_closes_at: string
          registration_opens_at: string
          time_zone: string
        }
        ComputedFields: never
        Insert: {
          admission_notes?: string | null
          communications_notes?: string | null
          created_at?: string
          id?: string
          is_demo?: boolean
          location: string
          name: string
          registration_closes_at: string
          registration_opens_at: string
          time_zone: string
        }
        Update: {
          admission_notes?: string | null
          communications_notes?: string | null
          created_at?: string
          id?: string
          is_demo?: boolean
          location?: string
          name?: string
          registration_closes_at?: string
          registration_opens_at?: string
          time_zone?: string
        }
        Relationships: []
      }
      honorary_graduates: {
        Row: {
          availability_status: string
          certificate_status: string
          created_at: string
          dress_notes: string | null
          full_name: string
          honorary_award: string
          id: string
          is_demo: boolean
          liaison_name: string | null
          proposed_ceremony_id: string | null
        }
        ComputedFields: never
        Insert: {
          availability_status?: string
          certificate_status?: string
          created_at?: string
          dress_notes?: string | null
          full_name: string
          honorary_award: string
          id?: string
          is_demo?: boolean
          liaison_name?: string | null
          proposed_ceremony_id?: string | null
        }
        Update: {
          availability_status?: string
          certificate_status?: string
          created_at?: string
          dress_notes?: string | null
          full_name?: string
          honorary_award?: string
          id?: string
          is_demo?: boolean
          liaison_name?: string | null
          proposed_ceremony_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "honorary_graduates_proposed_ceremony_id_fkey"
            columns: ["proposed_ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremonies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "honorary_graduates_proposed_ceremony_id_fkey"
            columns: ["proposed_ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremony_summaries"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "honorary_graduates_proposed_ceremony_id_fkey"
            columns: ["proposed_ceremony_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["ceremony_id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string
          channel: string
          created_at: string
          id: string
          recipient_label: string
          recipient_user_id: string | null
          status: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          body: string
          channel?: string
          created_at?: string
          id?: string
          recipient_label: string
          recipient_user_id?: string | null
          status?: string
          subject: string
        }
        Update: {
          body?: string
          channel?: string
          created_at?: string
          id?: string
          recipient_label?: string
          recipient_user_id?: string | null
          status?: string
          subject?: string
        }
        Relationships: []
      }
      operational_tasks: {
        Row: {
          ceremony_id: string | null
          created_at: string
          description: string | null
          due_date: string | null
          honorary_graduate_id: string | null
          id: string
          owner_name: string | null
          owner_team: string
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          ceremony_id?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          honorary_graduate_id?: string | null
          id?: string
          owner_name?: string | null
          owner_team: string
          status?: string
          title: string
        }
        Update: {
          ceremony_id?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          honorary_graduate_id?: string | null
          id?: string
          owner_name?: string | null
          owner_team?: string
          status?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "operational_tasks_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremonies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "operational_tasks_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremony_summaries"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "operational_tasks_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "operational_tasks_honorary_graduate_id_fkey"
            columns: ["honorary_graduate_id"]
            isOneToOne: false
            referencedRelation: "honorary_graduates"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string
          email: string
          id: string
          is_demo: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name: string
          email: string
          id: string
          is_demo?: boolean
        }
        Update: {
          created_at?: string
          display_name?: string
          email?: string
          id?: string
          is_demo?: boolean
        }
        Relationships: []
      }
      registrations: {
        Row: {
          ceremony_id: string
          confirmed_at: string | null
          created_at: string
          declined_at: string | null
          deferral_decided_at: string | null
          deferral_decided_by: string | null
          deferral_decision_note: string | null
          deferral_reason: string | null
          deferral_requested_at: string | null
          exception_note: string | null
          guest_tickets_required: number | null
          id: string
          registration_code: string
          status: string
          status_before_deferral: string | null
          student_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ceremony_id: string
          confirmed_at?: string | null
          created_at?: string
          declined_at?: string | null
          deferral_decided_at?: string | null
          deferral_decided_by?: string | null
          deferral_decision_note?: string | null
          deferral_reason?: string | null
          deferral_requested_at?: string | null
          exception_note?: string | null
          guest_tickets_required?: number | null
          id?: string
          registration_code?: string
          status?: string
          status_before_deferral?: string | null
          student_id: string
          updated_at?: string
        }
        Update: {
          ceremony_id?: string
          confirmed_at?: string | null
          created_at?: string
          declined_at?: string | null
          deferral_decided_at?: string | null
          deferral_decided_by?: string | null
          deferral_decision_note?: string | null
          deferral_reason?: string | null
          deferral_requested_at?: string | null
          exception_note?: string | null
          guest_tickets_required?: number | null
          id?: string
          registration_code?: string
          status?: string
          status_before_deferral?: string | null
          student_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "registrations_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremonies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registrations_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremony_summaries"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "registrations_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "registrations_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      scanner_devices: {
        Row: {
          created_at: string
          entrance_id: string
          id: string
          is_active: boolean
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entrance_id: string
          id?: string
          is_active?: boolean
          name: string
        }
        Update: {
          created_at?: string
          entrance_id?: string
          id?: string
          is_active?: boolean
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "scanner_devices_entrance_id_fkey"
            columns: ["entrance_id"]
            isOneToOne: false
            referencedRelation: "venue_entrances"
            referencedColumns: ["id"]
          },
        ]
      }
      schools: {
        Row: {
          faculty_id: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          faculty_id: string
          id?: string
          name: string
        }
        Update: {
          faculty_id?: string
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "schools_faculty_id_fkey"
            columns: ["faculty_id"]
            isOneToOne: false
            referencedRelation: "faculties"
            referencedColumns: ["id"]
          },
        ]
      }
      seating_configurations: {
        Row: {
          id: string
          mode: string
          name: string
          venue_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          mode?: string
          name: string
          venue_id: string
        }
        Update: {
          id?: string
          mode?: string
          name?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "seating_configurations_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      seating_zones: {
        Row: {
          capacity: number
          configuration_id: string
          id: string
          name: string
          zone_type: string
        }
        ComputedFields: never
        Insert: {
          capacity?: number
          configuration_id: string
          id?: string
          name: string
          zone_type?: string
        }
        Update: {
          capacity?: number
          configuration_id?: string
          id?: string
          name?: string
          zone_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "seating_zones_configuration_id_fkey"
            columns: ["configuration_id"]
            isOneToOne: false
            referencedRelation: "seating_configurations"
            referencedColumns: ["id"]
          },
        ]
      }
      seats: {
        Row: {
          id: string
          row_label: string
          seat_number: number
          section: string
          zone_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          row_label: string
          seat_number: number
          section: string
          zone_id: string
        }
        Update: {
          id?: string
          row_label?: string
          seat_number?: number
          section?: string
          zone_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "seats_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "seating_zones"
            referencedColumns: ["id"]
          },
        ]
      }
      staff_participations: {
        Row: {
          ceremony_id: string
          id: string
          responded_at: string | null
          role_in_ceremony: string
          staff_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          ceremony_id: string
          id?: string
          responded_at?: string | null
          role_in_ceremony?: string
          staff_id: string
          status?: string
        }
        Update: {
          ceremony_id?: string
          id?: string
          responded_at?: string | null
          role_in_ceremony?: string
          staff_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "staff_participations_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremonies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "staff_participations_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremony_summaries"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "staff_participations_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "staff_participations_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "academic_staff"
            referencedColumns: ["id"]
          },
        ]
      }
      students: {
        Row: {
          created_at: string
          eligibility_status: string
          email: string
          first_name: string
          id: string
          is_demo: boolean
          last_name: string
          programme_id: string
          student_number: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          eligibility_status?: string
          email: string
          first_name: string
          id?: string
          is_demo?: boolean
          last_name: string
          programme_id: string
          student_number: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          eligibility_status?: string
          email?: string
          first_name?: string
          id?: string
          is_demo?: boolean
          last_name?: string
          programme_id?: string
          student_number?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "students_programme_id_fkey"
            columns: ["programme_id"]
            isOneToOne: false
            referencedRelation: "academic_programmes"
            referencedColumns: ["id"]
          },
        ]
      }
      supervisor_overrides: {
        Row: {
          action: string
          ceremony_id: string
          created_at: string
          id: string
          performed_by: string
          reason: string
          registration_id: string | null
          ticket_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          ceremony_id: string
          created_at?: string
          id?: string
          performed_by: string
          reason: string
          registration_id?: string | null
          ticket_id?: string | null
        }
        Update: {
          action?: string
          ceremony_id?: string
          created_at?: string
          id?: string
          performed_by?: string
          reason?: string
          registration_id?: string | null
          ticket_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "supervisor_overrides_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremonies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supervisor_overrides_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremony_summaries"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "supervisor_overrides_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "supervisor_overrides_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["registration_id"]
          },
          {
            foreignKeyName: "supervisor_overrides_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supervisor_overrides_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_assignments: {
        Row: {
          ceremony_id: string
          id: string
          service_description: string
          supplier_id: string
        }
        ComputedFields: never
        Insert: {
          ceremony_id: string
          id?: string
          service_description: string
          supplier_id: string
        }
        Update: {
          ceremony_id?: string
          id?: string
          service_description?: string
          supplier_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "supplier_assignments_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremonies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_assignments_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremony_summaries"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "supplier_assignments_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "supplier_assignments_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_exports: {
        Row: {
          ceremony_id: string | null
          created_at: string
          created_by: string | null
          export_type: string
          id: string
          row_count: number
          supplier_id: string
        }
        ComputedFields: never
        Insert: {
          ceremony_id?: string | null
          created_at?: string
          created_by?: string | null
          export_type: string
          id?: string
          row_count?: number
          supplier_id: string
        }
        Update: {
          ceremony_id?: string | null
          created_at?: string
          created_by?: string | null
          export_type?: string
          id?: string
          row_count?: number
          supplier_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "supplier_exports_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremonies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_exports_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremony_summaries"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "supplier_exports_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "supplier_exports_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      suppliers: {
        Row: {
          contact_email: string
          created_at: string
          id: string
          is_demo: boolean
          name: string
          service_type: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          contact_email: string
          created_at?: string
          id?: string
          is_demo?: boolean
          name: string
          service_type: string
          user_id?: string | null
        }
        Update: {
          contact_email?: string
          created_at?: string
          id?: string
          is_demo?: boolean
          name?: string
          service_type?: string
          user_id?: string | null
        }
        Relationships: []
      }
      system_settings: {
        Row: {
          description: string | null
          key: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          key: string
          value: NonNullable<Json>
        }
        Update: {
          description?: string | null
          key?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      ticket_allocations: {
        Row: {
          allocated_by: string | null
          category_id: string
          ceremony_id: string
          created_at: string
          id: string
          note: string | null
          quantity: number
          registration_id: string | null
          request_id: string | null
        }
        ComputedFields: never
        Insert: {
          allocated_by?: string | null
          category_id: string
          ceremony_id: string
          created_at?: string
          id?: string
          note?: string | null
          quantity: number
          registration_id?: string | null
          request_id?: string | null
        }
        Update: {
          allocated_by?: string | null
          category_id?: string
          ceremony_id?: string
          created_at?: string
          id?: string
          note?: string | null
          quantity?: number
          registration_id?: string | null
          request_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ticket_allocations_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "ticket_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_allocations_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremonies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_allocations_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremony_summaries"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "ticket_allocations_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "ticket_allocations_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["registration_id"]
          },
          {
            foreignKeyName: "ticket_allocations_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_allocations_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "ticket_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_categories: {
        Row: {
          admission_instructions: string | null
          capacity: number | null
          ceremony_id: string
          code: string
          id: string
          is_active: boolean
          name: string
        }
        ComputedFields: never
        Insert: {
          admission_instructions?: string | null
          capacity?: number | null
          ceremony_id: string
          code: string
          id?: string
          is_active?: boolean
          name: string
        }
        Update: {
          admission_instructions?: string | null
          capacity?: number | null
          ceremony_id?: string
          code?: string
          id?: string
          is_active?: boolean
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_categories_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremonies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_categories_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremony_summaries"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "ticket_categories_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["ceremony_id"]
          },
        ]
      }
      ticket_entitlements: {
        Row: {
          additional_entitled: number
          created_at: string
          id: string
          registration_id: string
          standard_entitled: number
        }
        ComputedFields: never
        Insert: {
          additional_entitled?: number
          created_at?: string
          id?: string
          registration_id: string
          standard_entitled?: number
        }
        Update: {
          additional_entitled?: number
          created_at?: string
          id?: string
          registration_id?: string
          standard_entitled?: number
        }
        Relationships: [
          {
            foreignKeyName: "ticket_entitlements_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: true
            referencedRelation: "registration_overview"
            referencedColumns: ["registration_id"]
          },
          {
            foreignKeyName: "ticket_entitlements_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: true
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_requests: {
        Row: {
          created_at: string
          decided_at: string | null
          decided_by: string | null
          id: string
          price_pence: number | null
          quantity_allocated: number
          quantity_requested: number
          registration_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          price_pence?: number | null
          quantity_allocated?: number
          quantity_requested: number
          registration_id: string
          status?: string
        }
        Update: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          price_pence?: number | null
          quantity_allocated?: number
          quantity_requested?: number
          registration_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_requests_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["registration_id"]
          },
          {
            foreignKeyName: "ticket_requests_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_scan_events: {
        Row: {
          ceremony_id: string
          device_id: string | null
          entrance_id: string | null
          id: string
          result: string
          scanned_at: string
          scanned_by: string | null
          scanned_code: string
          ticket_id: string | null
        }
        ComputedFields: never
        Insert: {
          ceremony_id: string
          device_id?: string | null
          entrance_id?: string | null
          id?: string
          result: string
          scanned_at?: string
          scanned_by?: string | null
          scanned_code: string
          ticket_id?: string | null
        }
        Update: {
          ceremony_id?: string
          device_id?: string | null
          entrance_id?: string | null
          id?: string
          result?: string
          scanned_at?: string
          scanned_by?: string | null
          scanned_code?: string
          ticket_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ticket_scan_events_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremonies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_scan_events_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremony_summaries"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "ticket_scan_events_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "ticket_scan_events_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "scanner_devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_scan_events_entrance_id_fkey"
            columns: ["entrance_id"]
            isOneToOne: false
            referencedRelation: "venue_entrances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_scan_events_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tickets: {
        Row: {
          allocation_id: string | null
          cancelled_at: string | null
          category_id: string
          ceremony_id: string
          created_at: string
          id: string
          is_demo: boolean
          issued_at: string | null
          registration_id: string | null
          replaced_by_ticket_id: string | null
          seat_id: string | null
          status: string
          ticket_code: string
          updated_at: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          allocation_id?: string | null
          cancelled_at?: string | null
          category_id: string
          ceremony_id: string
          created_at?: string
          id?: string
          is_demo?: boolean
          issued_at?: string | null
          registration_id?: string | null
          replaced_by_ticket_id?: string | null
          seat_id?: string | null
          status?: string
          ticket_code?: string
          updated_at?: string
          used_at?: string | null
        }
        Update: {
          allocation_id?: string | null
          cancelled_at?: string | null
          category_id?: string
          ceremony_id?: string
          created_at?: string
          id?: string
          is_demo?: boolean
          issued_at?: string | null
          registration_id?: string | null
          replaced_by_ticket_id?: string | null
          seat_id?: string | null
          status?: string
          ticket_code?: string
          updated_at?: string
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tickets_allocation_id_fkey"
            columns: ["allocation_id"]
            isOneToOne: false
            referencedRelation: "ticket_allocations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "ticket_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremonies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "ceremony_summaries"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "tickets_ceremony_id_fkey"
            columns: ["ceremony_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["ceremony_id"]
          },
          {
            foreignKeyName: "tickets_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registration_overview"
            referencedColumns: ["registration_id"]
          },
          {
            foreignKeyName: "tickets_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_replaced_by_ticket_id_fkey"
            columns: ["replaced_by_ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_seat_id_fkey"
            columns: ["seat_id"]
            isOneToOne: false
            referencedRelation: "seats"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      venue_entrances: {
        Row: {
          id: string
          is_accessible: boolean
          name: string
          venue_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          is_accessible?: boolean
          name: string
          venue_id: string
        }
        Update: {
          id?: string
          is_accessible?: boolean
          name?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_entrances_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venues: {
        Row: {
          address: string | null
          city: string
          country: string
          id: string
          is_demo: boolean
          name: string
          time_zone: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city: string
          country: string
          id?: string
          is_demo?: boolean
          name: string
          time_zone: string
        }
        Update: {
          address?: string | null
          city?: string
          country?: string
          id?: string
          is_demo?: boolean
          name?: string
          time_zone?: string
        }
        Relationships: []
      }
    }
    Views: {
      ceremony_summaries: {
        Row: {
          awaiting: number | null
          ceremony_id: string | null
          city: string | null
          code: string | null
          confirmed: number | null
          declined: number | null
          event_name: string | null
          graduand_capacity: number | null
          location: string | null
          name: string | null
          standard_entitlement: number | null
          starts_at: string | null
          status: string | null
          students_allocated: number | null
          tickets_allocated: number | null
          tickets_cancelled: number | null
          tickets_issued: number | null
          tickets_used: number | null
          time_zone: string | null
          total_guest_capacity: number | null
          venue_name: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      registration_overview: {
        Row: {
          award: string | null
          ceremony_code: string | null
          ceremony_id: string | null
          ceremony_name: string | null
          confirmed_at: string | null
          declined_at: string | null
          deferral_decided_at: string | null
          deferral_decision_note: string | null
          deferral_reason: string | null
          deferral_requested_at: string | null
          first_name: string | null
          guest_tickets_required: number | null
          last_name: string | null
          programme_name: string | null
          registration_id: string | null
          search_text: string | null
          status: string | null
          student_number: string | null
          tickets_held: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      admin_decide_deferral: {
        Args: { p_approve: boolean; p_note: string; p_registration_id: string }
        Returns: Json
      }
      current_registration_ids: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      current_staff_id: { Args: Record<PropertyKey, never>; Returns: string }
      current_staff_participation_ids: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      current_student_id: { Args: Record<PropertyKey, never>; Returns: string }
      current_supplier_id: { Args: Record<PropertyKey, never>; Returns: string }
      guest_places_available: {
        Args: { p_ceremony_id: string }
        Returns: number
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_any_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_ceremony_staff: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_graduation_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_supervisor: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_system_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      release_registration_tickets: {
        Args: { p_registration_id: string }
        Returns: number
      }
      simulate_message: {
        Args: {
          p_body: string
          p_label: string
          p_subject: string
          p_user_id: string
        }
        Returns: undefined
      }
      student_cancel_ticket_request: {
        Args: { p_request_id: string }
        Returns: Json
      }
      student_confirm_attendance: {
        Args: { p_guest_tickets: number; p_registration_id: string }
        Returns: Json
      }
      student_decline_attendance: {
        Args: { p_registration_id: string }
        Returns: Json
      }
      student_request_additional_tickets: {
        Args: { p_quantity: number; p_registration_id: string }
        Returns: Json
      }
      student_request_deferral: {
        Args: { p_reason: string; p_registration_id: string }
        Returns: Json
      }
      write_audit: {
        Args: {
          p_action: string
          p_details: Json
          p_entity_id: string
          p_entity_type: string
        }
        Returns: undefined
      }
    }
    Enums: {
      app_role:
        | "student"
        | "graduation_admin"
        | "academic_staff"
        | "supplier"
        | "scanner"
        | "supervisor"
        | "system_admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "student",
        "graduation_admin",
        "academic_staff",
        "supplier",
        "scanner",
        "supervisor",
        "system_admin",
      ],
    },
  },
} as const
