import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Database {
  public: {
    Tables: {
      insurance_customers: {
        Row: {
          customer_id: string;
          first_name: string;
          last_name: string;
          email: string;
          phone_number: string | null;
          address_line1: string | null;
          address_line2: string | null;
          city: string | null;
          state: string | null;
          postal_code: string | null;
          country: string | null;
          created_at: string | null;
          last_updated: string | null;
        };
        Insert: {
          customer_id?: string;
          first_name: string;
          last_name: string;
          email: string;
          phone_number?: string | null;
          address_line1?: string | null;
          address_line2?: string | null;
          city?: string | null;
          state?: string | null;
          postal_code?: string | null;
          country?: string | null;
          created_at?: string | null;
          last_updated?: string | null;
        };
        Update: {
          customer_id?: string;
          first_name?: string;
          last_name?: string;
          email?: string;
          phone_number?: string | null;
          address_line1?: string | null;
          address_line2?: string | null;
          city?: string | null;
          state?: string | null;
          postal_code?: string | null;
          country?: string | null;
          created_at?: string | null;
          last_updated?: string | null;
        };
      };
      insurance_user_roles: {
        Row: {
          id: string;
          name: string;
          display_name: string;
          description: string | null;
          permissions: any;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          name: string;
          display_name: string;
          description?: string | null;
          permissions?: any;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          name?: string;
          display_name?: string;
          description?: string | null;
          permissions?: any;
          created_at?: string | null;
        };
      };
      insurance_app_users: {
        Row: {
          id: string;
          name: string;
          email: string;
          role_id: string;
          avatar: string | null;
          is_active: boolean | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          role_id: string;
          avatar?: string | null;
          is_active?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          role_id?: string;
          avatar?: string | null;
          is_active?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      insurance_policies: {
        Row: {
          id: string;
          policy_number: string;
          customer_id: string;
          type: string;
          status: string | null;
          effective_date: string;
          expiration_date: string;
          premium: number;
          coverage: string;
          product: string;
          agent_id: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          policy_number: string;
          customer_id: string;
          type: string;
          status?: string | null;
          effective_date: string;
          expiration_date: string;
          premium: number;
          coverage: string;
          product: string;
          agent_id?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          policy_number?: string;
          customer_id?: string;
          type?: string;
          status?: string | null;
          effective_date?: string;
          expiration_date?: string;
          premium?: number;
          coverage?: string;
          product?: string;
          agent_id?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      insurance_claims: {
        Row: {
          id: string;
          claim_number: string;
          customer_id: string;
          policy_id: string;
          type: string;
          status: string | null;
          priority: string | null;
          report_date: string | null;
          incident_date: string;
          claim_amount: number | null;
          reserve_amount: number | null;
          adjuster_id: string | null;
          description: string;
          location: string | null;
          last_activity: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          claim_number: string;
          customer_id: string;
          policy_id: string;
          type: string;
          status?: string | null;
          priority?: string | null;
          report_date?: string | null;
          incident_date: string;
          claim_amount?: number | null;
          reserve_amount?: number | null;
          adjuster_id?: string | null;
          description: string;
          location?: string | null;
          last_activity?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          claim_number?: string;
          customer_id?: string;
          policy_id?: string;
          type?: string;
          status?: string | null;
          priority?: string | null;
          report_date?: string | null;
          incident_date?: string;
          claim_amount?: number | null;
          reserve_amount?: number | null;
          adjuster_id?: string | null;
          description?: string;
          location?: string | null;
          last_activity?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      insurance_invoices: {
        Row: {
          id: string;
          invoice_number: string;
          customer_id: string;
          policy_id: string;
          amount: number;
          status: string | null;
          invoice_date: string;
          due_date: string;
          description: string;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          invoice_number: string;
          customer_id: string;
          policy_id: string;
          amount: number;
          status?: string | null;
          invoice_date: string;
          due_date: string;
          description: string;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          invoice_number?: string;
          customer_id?: string;
          policy_id?: string;
          amount?: number;
          status?: string | null;
          invoice_date?: string;
          due_date?: string;
          description?: string;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      insurance_payments: {
        Row: {
          id: string;
          payment_number: string;
          customer_id: string;
          invoice_id: string | null;
          amount: number;
          payment_method: string;
          status: string | null;
          payment_date: string;
          reference_number: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          payment_number: string;
          customer_id: string;
          invoice_id?: string | null;
          amount: number;
          payment_method: string;
          status?: string | null;
          payment_date: string;
          reference_number?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          payment_number?: string;
          customer_id?: string;
          invoice_id?: string | null;
          amount?: number;
          payment_method?: string;
          status?: string | null;
          payment_date?: string;
          reference_number?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      insurance_documents: {
        Row: {
          id: string;
          name: string;
          type: string;
          category: string;
          customer_id: string;
          policy_id: string | null;
          claim_id: string | null;
          file_path: string | null;
          file_size: string;
          file_format: string;
          uploaded_by: string;
          uploaded_at: string | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          name: string;
          type: string;
          category: string;
          customer_id: string;
          policy_id?: string | null;
          claim_id?: string | null;
          file_path?: string | null;
          file_size: string;
          file_format: string;
          uploaded_by: string;
          uploaded_at?: string | null;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          name?: string;
          type?: string;
          category?: string;
          customer_id?: string;
          policy_id?: string | null;
          claim_id?: string | null;
          file_path?: string | null;
          file_size?: string;
          file_format?: string;
          uploaded_by?: string;
          uploaded_at?: string | null;
          created_at?: string | null;
        };
      };
      insurance_interactions: {
        Row: {
          id: string;
          customer_id: string;
          type: string;
          subject: string;
          summary: string;
          agent_id: string | null;
          outcome: string;
          priority: string | null;
          duration: string | null;
          interaction_date: string | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          customer_id: string;
          type: string;
          subject: string;
          summary: string;
          agent_id?: string | null;
          outcome: string;
          priority?: string | null;
          duration?: string | null;
          interaction_date?: string | null;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          customer_id?: string;
          type?: string;
          subject?: string;
          summary?: string;
          agent_id?: string | null;
          outcome?: string;
          priority?: string | null;
          duration?: string | null;
          interaction_date?: string | null;
          created_at?: string | null;
        };
      };
      insurance_tasks: {
        Row: {
          id: string;
          title: string;
          description: string;
          type: string;
          priority: string | null;
          status: string | null;
          assignee_id: string | null;
          customer_id: string | null;
          policy_id: string | null;
          claim_id: string | null;
          due_date: string;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          type: string;
          priority?: string | null;
          status?: string | null;
          assignee_id?: string | null;
          customer_id?: string | null;
          policy_id?: string | null;
          claim_id?: string | null;
          due_date: string;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          type?: string;
          priority?: string | null;
          status?: string | null;
          assignee_id?: string | null;
          customer_id?: string | null;
          policy_id?: string | null;
          claim_id?: string | null;
          due_date?: string;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      insurance_activities: {
        Row: {
          id: string;
          type: string;
          title: string;
          description: string;
          customer_id: string | null;
          policy_id: string | null;
          claim_id: string | null;
          user_id: string | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          type: string;
          title: string;
          description: string;
          customer_id?: string | null;
          policy_id?: string | null;
          claim_id?: string | null;
          user_id?: string | null;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          type?: string;
          title?: string;
          description?: string;
          customer_id?: string | null;
          policy_id?: string | null;
          claim_id?: string | null;
          user_id?: string | null;
          created_at?: string | null;
        };
      };
    };
    insurance_dependents: {
      Row: {
        id: string;
        customer_id: string;
        first_name: string;
        middle_name: string | null;
        last_name: string;
        relationship: string;
        date_of_birth: string;
        gender: string | null;
        dependent_id: string;
        policy_ids: any;
        coverage_type: string;
        coverage_start_date: string;
        coverage_end_date: string;
        eligibility_status: string;
        benefit_tier: string;
        address: string | null;
        phone: string | null;
        email: string | null;
        ssn_masked: string | null;
        member_id: string | null;
        claims_count: number | null;
        added_on: string | null;
        added_by: string;
        verification_status: string;
        notes: string | null;
        vehicle_attached: string | null;
        created_at: string | null;
        updated_at: string | null;
      };
      Insert: {
        id?: string;
        customer_id: string;
        first_name: string;
        middle_name?: string | null;
        last_name: string;
        relationship: string;
        date_of_birth: string;
        gender?: string | null;
        dependent_id: string;
        policy_ids?: any;
        coverage_type: string;
        coverage_start_date: string;
        coverage_end_date: string;
        eligibility_status?: string;
        benefit_tier: string;
        address?: string | null;
        phone?: string | null;
        email?: string | null;
        ssn_masked?: string | null;
        member_id?: string | null;
        claims_count?: number | null;
        added_on?: string | null;
        added_by: string;
        verification_status?: string;
        notes?: string | null;
        vehicle_attached?: string | null;
        created_at?: string | null;
        updated_at?: string | null;
      };
      Update: {
        id?: string;
        customer_id?: string;
        first_name?: string;
        middle_name?: string | null;
        last_name?: string;
        relationship?: string;
        date_of_birth?: string;
        gender?: string | null;
        dependent_id?: string;
        policy_ids?: any;
        coverage_type?: string;
        coverage_start_date?: string;
        coverage_end_date?: string;
        eligibility_status?: string;
        benefit_tier?: string;
        address?: string | null;
        phone?: string | null;
        email?: string | null;
        ssn_masked?: string | null;
        member_id?: string | null;
        claims_count?: number | null;
        added_on?: string | null;
        added_by?: string;
        verification_status?: string;
        notes?: string | null;
        vehicle_attached?: string | null;
        created_at?: string | null;
        updated_at?: string | null;
      };
    };
  };
}