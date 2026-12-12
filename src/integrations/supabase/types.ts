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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      advance_requests: {
        Row: {
          amount_uzs: number
          ceo_approved_at: string | null
          ceo_approved_by: string | null
          ceo_note: string | null
          created_at: string
          deducted_in_salary_id: string | null
          employee_id: string | null
          finance_approved_at: string | null
          finance_approved_by: string | null
          finance_note: string | null
          id: string
          notif_messages: Json | null
          paid_at: string | null
          paid_by: string | null
          purpose: string
          rejected_at: string | null
          rejected_by: string | null
          rejected_reason: string | null
          source: string
          status: string
          telegram_id: number | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_uzs: number
          ceo_approved_at?: string | null
          ceo_approved_by?: string | null
          ceo_note?: string | null
          created_at?: string
          deducted_in_salary_id?: string | null
          employee_id?: string | null
          finance_approved_at?: string | null
          finance_approved_by?: string | null
          finance_note?: string | null
          id?: string
          notif_messages?: Json | null
          paid_at?: string | null
          paid_by?: string | null
          purpose: string
          rejected_at?: string | null
          rejected_by?: string | null
          rejected_reason?: string | null
          source?: string
          status?: string
          telegram_id?: number | null
          tenant_id?: string
          updated_at?: string
        }
        Update: {
          amount_uzs?: number
          ceo_approved_at?: string | null
          ceo_approved_by?: string | null
          ceo_note?: string | null
          created_at?: string
          deducted_in_salary_id?: string | null
          employee_id?: string | null
          finance_approved_at?: string | null
          finance_approved_by?: string | null
          finance_note?: string | null
          id?: string
          notif_messages?: Json | null
          paid_at?: string | null
          paid_by?: string | null
          purpose?: string
          rejected_at?: string | null
          rejected_by?: string | null
          rejected_reason?: string | null
          source?: string
          status?: string
          telegram_id?: number | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "advance_requests_deducted_in_salary_id_fkey"
            columns: ["deducted_in_salary_id"]
            isOneToOne: false
            referencedRelation: "salaries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advance_requests_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advance_requests_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance: {
        Row: {
          check_in_at: string
          created_at: string
          date: string
          employee_id: string
          face_id_confirmed: boolean
          id: string
          source: string
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          check_in_at?: string
          created_at?: string
          date: string
          employee_id: string
          face_id_confirmed?: boolean
          id?: string
          source?: string
          tenant_id?: string
          updated_at?: string
        }
        Update: {
          check_in_at?: string
          created_at?: string
          date?: string
          employee_id?: string
          face_id_confirmed?: boolean
          id?: string
          source?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      bot_settings: {
        Row: {
          created_at: string
          daily_report_enabled: boolean
          daily_report_hour: number
          employee_features: NonNullable<Json>
          mention_bosses: boolean
          notify_on_contract: boolean
          notify_on_payment: boolean
          payment_receivers: string[]
          payment_template: string
          tenant_id: string
          updated_at: string
          welcome_text: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          daily_report_enabled?: boolean
          daily_report_hour?: number
          employee_features?: NonNullable<Json>
          mention_bosses?: boolean
          notify_on_contract?: boolean
          notify_on_payment?: boolean
          payment_receivers?: string[]
          payment_template?: string
          tenant_id: string
          updated_at?: string
          welcome_text?: string | null
        }
        Update: {
          created_at?: string
          daily_report_enabled?: boolean
          daily_report_hour?: number
          employee_features?: NonNullable<Json>
          mention_bosses?: boolean
          notify_on_contract?: boolean
          notify_on_payment?: boolean
          payment_receivers?: string[]
          payment_template?: string
          tenant_id?: string
          updated_at?: string
          welcome_text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bot_settings_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: true
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      call_centre_tiers: {
        Row: {
          base_uzs: number
          created_at: string
          id: string
          kpi_pct: number
          max_count: number | null
          min_count: number
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_uzs?: number
          created_at?: string
          id?: string
          kpi_pct?: number
          max_count?: number | null
          min_count: number
          tenant_id?: string
          updated_at?: string
        }
        Update: {
          base_uzs?: number
          created_at?: string
          id?: string
          kpi_pct?: number
          max_count?: number | null
          min_count?: number
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_centre_tiers_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      companies: {
        Row: {
          created_at: string
          id: string
          name: string
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          tenant_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "companies_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_payments: {
        Row: {
          amount: number
          contract_id: string
          created_at: string
          created_by: string | null
          currency: string
          id: string
          method: string | null
          note: string | null
          paid_at: string
          received_by: string | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          contract_id: string
          created_at?: string
          created_by?: string | null
          currency?: string
          id?: string
          method?: string | null
          note?: string | null
          paid_at?: string
          received_by?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          contract_id?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          id?: string
          method?: string | null
          note?: string | null
          paid_at?: string
          received_by?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_payments_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_payments_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_types: {
        Row: {
          created_at: string
          id: string
          name: string
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          tenant_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_types_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      contracts: {
        Row: {
          back_office_manager: string | null
          call_centre: string | null
          client_name: string
          client_photo_url: string | null
          commission: number
          company: string | null
          contract_date: string | null
          contract_no: string | null
          contract_pdf_url: string | null
          contract_type: string | null
          created_at: string
          created_by: string | null
          docs_usd: number
          id: string
          month: string | null
          note: string | null
          payment: string | null
          people: number
          phone: string | null
          price_usd: number
          price_uzs: number
          sales_manager: string | null
          tenant_id: string
          updated_at: string
          visa_result: string | null
          visa_taken_date: string | null
          year: string | null
        }
        ComputedFields: never
        Insert: {
          back_office_manager?: string | null
          call_centre?: string | null
          client_name: string
          client_photo_url?: string | null
          commission?: number
          company?: string | null
          contract_date?: string | null
          contract_no?: string | null
          contract_pdf_url?: string | null
          contract_type?: string | null
          created_at?: string
          created_by?: string | null
          docs_usd?: number
          id?: string
          month?: string | null
          note?: string | null
          payment?: string | null
          people?: number
          phone?: string | null
          price_usd?: number
          price_uzs?: number
          sales_manager?: string | null
          tenant_id?: string
          updated_at?: string
          visa_result?: string | null
          visa_taken_date?: string | null
          year?: string | null
        }
        Update: {
          back_office_manager?: string | null
          call_centre?: string | null
          client_name?: string
          client_photo_url?: string | null
          commission?: number
          company?: string | null
          contract_date?: string | null
          contract_no?: string | null
          contract_pdf_url?: string | null
          contract_type?: string | null
          created_at?: string
          created_by?: string | null
          docs_usd?: number
          id?: string
          month?: string | null
          note?: string | null
          payment?: string | null
          people?: number
          phone?: string | null
          price_usd?: number
          price_uzs?: number
          sales_manager?: string | null
          tenant_id?: string
          updated_at?: string
          visa_result?: string | null
          visa_taken_date?: string | null
          year?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contracts_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      cron_secrets: {
        Row: {
          created_at: string
          name: string
          secret: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          name: string
          secret: string
        }
        Update: {
          created_at?: string
          name?: string
          secret?: string
        }
        Relationships: []
      }
      daily_cash_reports: {
        Row: {
          chat_id: number
          created_at: string
          date: string
          decided_at: string | null
          decided_by_name: string | null
          decided_by_tg: number | null
          details: NonNullable<Json>
          id: string
          message_id: number | null
          payments_count: number
          receiver: string
          status: string
          tenant_id: string
          total_usd: number
          total_uzs: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chat_id: number
          created_at?: string
          date: string
          decided_at?: string | null
          decided_by_name?: string | null
          decided_by_tg?: number | null
          details?: NonNullable<Json>
          id?: string
          message_id?: number | null
          payments_count?: number
          receiver?: string
          status?: string
          tenant_id?: string
          total_usd?: number
          total_uzs?: number
          updated_at?: string
        }
        Update: {
          chat_id?: number
          created_at?: string
          date?: string
          decided_at?: string | null
          decided_by_name?: string | null
          decided_by_tg?: number | null
          details?: NonNullable<Json>
          id?: string
          message_id?: number | null
          payments_count?: number
          receiver?: string
          status?: string
          tenant_id?: string
          total_usd?: number
          total_uzs?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_cash_reports_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_base_salaries: {
        Row: {
          amount_uzs: number
          created_at: string
          employee_name: string
          id: string
          note: string | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_uzs?: number
          created_at?: string
          employee_name: string
          id?: string
          note?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Update: {
          amount_uzs?: number
          created_at?: string
          employee_name?: string
          id?: string
          note?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_base_salaries_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_schedules: {
        Row: {
          created_at: string
          effective_from: string | null
          employee_id: string
          id: string
          is_working: boolean
          start_time: string
          tenant_id: string
          updated_at: string
          weekday: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          effective_from?: string | null
          employee_id: string
          id?: string
          is_working?: boolean
          start_time?: string
          tenant_id?: string
          updated_at?: string
          weekday: number
        }
        Update: {
          created_at?: string
          effective_from?: string | null
          employee_id?: string
          id?: string
          is_working?: boolean
          start_time?: string
          tenant_id?: string
          updated_at?: string
          weekday?: number
        }
        Relationships: [
          {
            foreignKeyName: "employee_schedules_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_schedules_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_targets: {
        Row: {
          contracts_target: number
          created_at: string
          created_by: string | null
          docs_target: number
          employee_id: string
          id: string
          month: number
          tenant_id: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          contracts_target?: number
          created_at?: string
          created_by?: string | null
          docs_target?: number
          employee_id: string
          id?: string
          month: number
          tenant_id?: string
          updated_at?: string
          year: number
        }
        Update: {
          contracts_target?: number
          created_at?: string
          created_by?: string | null
          docs_target?: number
          employee_id?: string
          id?: string
          month?: number
          tenant_id?: string
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "employee_targets_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_targets_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_telegram: {
        Row: {
          bot_role: Database["public"]["Enums"]["telegram_bot_role"]
          bot_state: Json | null
          created_at: string
          employee_id: string | null
          first_name: string | null
          id: string
          last_name: string | null
          linked_at: string | null
          telegram_id: number
          telegram_username: string | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bot_role?: Database["public"]["Enums"]["telegram_bot_role"]
          bot_state?: Json | null
          created_at?: string
          employee_id?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          linked_at?: string | null
          telegram_id: number
          telegram_username?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Update: {
          bot_role?: Database["public"]["Enums"]["telegram_bot_role"]
          bot_state?: Json | null
          created_at?: string
          employee_id?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          linked_at?: string | null
          telegram_id?: number
          telegram_username?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_telegram_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_telegram_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      employees: {
        Row: {
          avatar_url: string | null
          created_at: string
          created_by: string | null
          full_name: string
          hired_at: string | null
          id: string
          note: string | null
          phone: string | null
          position: string | null
          report_required: boolean
          tenant_id: string
          terminated_at: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          created_by?: string | null
          full_name: string
          hired_at?: string | null
          id?: string
          note?: string | null
          phone?: string | null
          position?: string | null
          report_required?: boolean
          tenant_id?: string
          terminated_at?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          created_by?: string | null
          full_name?: string
          hired_at?: string | null
          id?: string
          note?: string | null
          phone?: string | null
          position?: string | null
          report_required?: boolean
          tenant_id?: string
          terminated_at?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employees_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      expense_categories: {
        Row: {
          created_at: string
          id: string
          name: string
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          tenant_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "expense_categories_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      expense_payments: {
        Row: {
          amount: number
          created_at: string
          expense_id: string
          id: string
          note: string | null
          paid_at: string
          payment_method: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          expense_id: string
          id?: string
          note?: string | null
          paid_at?: string
          payment_method?: string | null
          tenant_id?: string
        }
        Update: {
          amount?: number
          created_at?: string
          expense_id?: string
          id?: string
          note?: string | null
          paid_at?: string
          payment_method?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "expense_payments_expense_id_fkey"
            columns: ["expense_id"]
            isOneToOne: false
            referencedRelation: "expenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_payments_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      expenses: {
        Row: {
          category: string
          created_at: string
          created_by: string | null
          currency: string
          expense_date: string
          id: string
          notes: string | null
          status: string
          tenant_id: string
          title: string
          total_amount: number
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          created_by?: string | null
          currency?: string
          expense_date?: string
          id?: string
          notes?: string | null
          status?: string
          tenant_id?: string
          title: string
          total_amount: number
          vendor?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          expense_date?: string
          id?: string
          notes?: string | null
          status?: string
          tenant_id?: string
          title?: string
          total_amount?: number
          vendor?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expenses_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      extra_bonuses: {
        Row: {
          amount_uzs: number
          created_at: string
          created_by: string | null
          description: string | null
          employee_name: string
          id: string
          month: number
          tenant_id: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          amount_uzs?: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          employee_name: string
          id?: string
          month: number
          tenant_id?: string
          updated_at?: string
          year: number
        }
        Update: {
          amount_uzs?: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          employee_name?: string
          id?: string
          month?: number
          tenant_id?: string
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "extra_bonuses_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      fine_rules: {
        Row: {
          amount_uzs: number
          created_at: string
          employee_id: string | null
          id: string
          kind: string
          label: string | null
          max_minutes: number | null
          min_minutes: number | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_uzs: number
          created_at?: string
          employee_id?: string | null
          id?: string
          kind?: string
          label?: string | null
          max_minutes?: number | null
          min_minutes?: number | null
          tenant_id?: string
          updated_at?: string
        }
        Update: {
          amount_uzs?: number
          created_at?: string
          employee_id?: string | null
          id?: string
          kind?: string
          label?: string | null
          max_minutes?: number | null
          min_minutes?: number | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fine_rules_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fine_rules_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      fines: {
        Row: {
          amount_uzs: number
          created_at: string
          date: string
          employee_id: string
          id: string
          minutes_late: number
          note: string | null
          reason: string
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_uzs?: number
          created_at?: string
          date: string
          employee_id: string
          id?: string
          minutes_late?: number
          note?: string | null
          reason?: string
          tenant_id?: string
          updated_at?: string
        }
        Update: {
          amount_uzs?: number
          created_at?: string
          date?: string
          employee_id?: string
          id?: string
          minutes_late?: number
          note?: string | null
          reason?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fines_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fines_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      leave_requests: {
        Row: {
          ceo_decided_at: string | null
          ceo_decided_by_tg: number | null
          ceo_note: string | null
          ceo_status: string
          created_at: string
          created_by: string | null
          date: string
          decided_at: string | null
          decided_by: string | null
          employee_id: string
          fine_amount_uzs: number
          id: string
          note: string | null
          notif_messages: NonNullable<Json>
          proposed_salary_counts: boolean | null
          reason: string | null
          salary_counts: boolean | null
          source: string
          status: Database["public"]["Enums"]["leave_status"]
          telegram_id: number | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ceo_decided_at?: string | null
          ceo_decided_by_tg?: number | null
          ceo_note?: string | null
          ceo_status?: string
          created_at?: string
          created_by?: string | null
          date: string
          decided_at?: string | null
          decided_by?: string | null
          employee_id: string
          fine_amount_uzs?: number
          id?: string
          note?: string | null
          notif_messages?: NonNullable<Json>
          proposed_salary_counts?: boolean | null
          reason?: string | null
          salary_counts?: boolean | null
          source?: string
          status?: Database["public"]["Enums"]["leave_status"]
          telegram_id?: number | null
          tenant_id?: string
          updated_at?: string
        }
        Update: {
          ceo_decided_at?: string | null
          ceo_decided_by_tg?: number | null
          ceo_note?: string | null
          ceo_status?: string
          created_at?: string
          created_by?: string | null
          date?: string
          decided_at?: string | null
          decided_by?: string | null
          employee_id?: string
          fine_amount_uzs?: number
          id?: string
          note?: string | null
          notif_messages?: NonNullable<Json>
          proposed_salary_counts?: boolean | null
          reason?: string | null
          salary_counts?: boolean | null
          source?: string
          status?: Database["public"]["Enums"]["leave_status"]
          telegram_id?: number | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "leave_requests_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      operators: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          kind: string
          name: string
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          kind: string
          name: string
          tenant_id?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          kind?: string
          name?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "operators_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      plans: {
        Row: {
          code: string
          created_at: string
          features: NonNullable<Json>
          id: string
          interval: string
          is_active: boolean
          max_users: number | null
          name: string
          price_uzs: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          features?: NonNullable<Json>
          id?: string
          interval?: string
          is_active?: boolean
          max_users?: number | null
          name: string
          price_uzs?: number
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          features?: NonNullable<Json>
          id?: string
          interval?: string
          is_active?: boolean
          max_users?: number | null
          name?: string
          price_uzs?: number
          updated_at?: string
        }
        Relationships: []
      }
      platform_admins: {
        Row: {
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      positions: {
        Row: {
          created_at: string
          id: string
          name: string
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          tenant_id?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "positions_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          position: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          position?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          position?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      salaries: {
        Row: {
          advance_amount: number
          created_at: string
          created_by: string | null
          employee_name: string
          fixed_amount: number
          id: string
          kpi_amount: number
          month: number
          note: string | null
          penalty_amount: number
          tenant_id: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          advance_amount?: number
          created_at?: string
          created_by?: string | null
          employee_name: string
          fixed_amount?: number
          id?: string
          kpi_amount?: number
          month: number
          note?: string | null
          penalty_amount?: number
          tenant_id?: string
          updated_at?: string
          year: number
        }
        Update: {
          advance_amount?: number
          created_at?: string
          created_by?: string | null
          employee_name?: string
          fixed_amount?: number
          id?: string
          kpi_amount?: number
          month?: number
          note?: string | null
          penalty_amount?: number
          tenant_id?: string
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "salaries_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      salary_payments: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          id: string
          kind: string
          note: string | null
          paid_at: string
          salary_id: string
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          id?: string
          kind?: string
          note?: string | null
          paid_at?: string
          salary_id: string
          tenant_id?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          id?: string
          kind?: string
          note?: string | null
          paid_at?: string
          salary_id?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "salary_payments_salary_id_fkey"
            columns: ["salary_id"]
            isOneToOne: false
            referencedRelation: "salaries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "salary_payments_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_kpi_approvals: {
        Row: {
          approved_at: string
          approved_by: string | null
          approved_month: number
          approved_year: number
          bonus_uzs: number
          contract_id: string
          id: string
          manager_name: string
          role: string
          status: string
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string
          approved_by?: string | null
          approved_month: number
          approved_year: number
          bonus_uzs?: number
          contract_id: string
          id?: string
          manager_name: string
          role?: string
          status?: string
          tenant_id?: string
        }
        Update: {
          approved_at?: string
          approved_by?: string | null
          approved_month?: number
          approved_year?: number
          bonus_uzs?: number
          contract_id?: string
          id?: string
          manager_name?: string
          role?: string
          status?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_kpi_approvals_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_kpi_approvals_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_kpi_rates: {
        Row: {
          created_at: string
          id: string
          manager_name: string
          rate_per_usd: number
          role: string
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          manager_name: string
          rate_per_usd?: number
          role?: string
          tenant_id?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          manager_name?: string
          rate_per_usd?: number
          role?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_kpi_rates_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_invoices: {
        Row: {
          amount_uzs: number
          created_at: string
          id: string
          note: string | null
          paid_at: string | null
          period_end: string | null
          period_start: string | null
          status: string
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_uzs: number
          created_at?: string
          id?: string
          note?: string | null
          paid_at?: string | null
          period_end?: string | null
          period_start?: string | null
          status?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          amount_uzs?: number
          created_at?: string
          id?: string
          note?: string | null
          paid_at?: string | null
          period_end?: string | null
          period_start?: string | null
          status?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscription_invoices_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          id: string
          note: string | null
          plan_id: string | null
          status: string
          tenant_id: string
          trial_ends_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          note?: string | null
          plan_id?: string | null
          status?: string
          tenant_id: string
          trial_ends_at?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          note?: string | null
          plan_id?: string | null
          status?: string
          tenant_id?: string
          trial_ends_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subscriptions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: true
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_groups: {
        Row: {
          chat_id: number
          created_at: string
          is_active: boolean
          kind: string
          tenant_id: string
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chat_id: number
          created_at?: string
          is_active?: boolean
          kind?: string
          tenant_id?: string
          title?: string | null
          updated_at?: string
        }
        Update: {
          chat_id?: number
          created_at?: string
          is_active?: boolean
          kind?: string
          tenant_id?: string
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "telegram_groups_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_members: {
        Row: {
          created_at: string
          id: string
          is_owner: boolean
          tenant_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_owner?: boolean
          tenant_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_owner?: boolean
          tenant_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_members_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_settings: {
        Row: {
          brand_logo_url: string | null
          brand_name: string | null
          brand_primary: string | null
          business_rules: NonNullable<Json>
          created_at: string
          currency: string
          enabled_modules: string[]
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand_logo_url?: string | null
          brand_name?: string | null
          brand_primary?: string | null
          business_rules?: NonNullable<Json>
          created_at?: string
          currency?: string
          enabled_modules?: string[]
          tenant_id: string
          updated_at?: string
        }
        Update: {
          brand_logo_url?: string | null
          brand_name?: string | null
          brand_primary?: string | null
          business_rules?: NonNullable<Json>
          created_at?: string
          currency?: string
          enabled_modules?: string[]
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_settings_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: true
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenants: {
        Row: {
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          id: string
          is_active: boolean
          logo_url: string | null
          name: string
          note: string | null
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name: string
          note?: string | null
          slug: string
          updated_at?: string
        }
        Update: {
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name?: string
          note?: string | null
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      usd_rates: {
        Row: {
          created_at: string
          id: string
          month: number
          rate: number
          tenant_id: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          month: number
          rate: number
          tenant_id?: string
          updated_at?: string
          year: number
        }
        Update: {
          created_at?: string
          id?: string
          month?: number
          rate?: number
          tenant_id?: string
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "usd_rates_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          tenant_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          tenant_id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          tenant_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      widget_permissions: {
        Row: {
          created_at: string
          id: string
          tenant_id: string
          user_id: string
          widget_key: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          tenant_id?: string
          user_id: string
          widget_key: string
        }
        Update: {
          created_at?: string
          id?: string
          tenant_id?: string
          user_id?: string
          widget_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "widget_permissions_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      work_reports: {
        Row: {
          content: string
          created_at: string
          date: string
          employee_id: string
          id: string
          notif_messages: Json | null
          telegram_id: number | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          date?: string
          employee_id: string
          id?: string
          notif_messages?: Json | null
          telegram_id?: number | null
          tenant_id?: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          date?: string
          employee_id?: string
          id?: string
          notif_messages?: Json | null
          telegram_id?: number | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_reports_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_reports_tenant_fk"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      current_tenant_id: { Args: Record<PropertyKey, never>; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_platform_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      month_compare_metrics: {
        Args: { _from: string; _to: string; _years: number[] }
        Returns: Json
      }
      recompute_expense_status: {
        Args: { _expense_id: string }
        Returns: undefined
      }
      save_kpi_participants: {
        Args: { p_participants: Json }
        Returns: undefined
      }
      tenant_default: { Args: Record<PropertyKey, never>; Returns: string }
    }
    Enums: {
      app_role: "admin" | "user" | "owner_ceo" | "financier"
      leave_status: "pending" | "approved" | "rejected"
      telegram_bot_role:
        | "none"
        | "director"
        | "finance"
        | "owner"
        | "ceo"
        | "financier"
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
      app_role: ["admin", "user", "owner_ceo", "financier"],
      leave_status: ["pending", "approved", "rejected"],
      telegram_bot_role: [
        "none",
        "director",
        "finance",
        "owner",
        "ceo",
        "financier",
      ],
    },
  },
} as const
