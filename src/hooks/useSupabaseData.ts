import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

// Generic hook for fetching data from Supabase
export function useSupabaseData<T>(
  table: string,
  query?: string,
  dependencies: any[] = []
) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        
        let supabaseQuery = supabase.from(table).select(query || '*');
        
        const { data: result, error: fetchError } = await supabaseQuery;
        
        if (fetchError) {
          throw fetchError;
        }
        
        setData(result || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error(`Error fetching ${table}:`, err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, dependencies);

  return { data, loading, error, refetch: () => fetchData() };
}

// Specific hooks for different data types
export function useCustomers() {
  return useSupabaseData('insurance_customers', '*');
}

export function usePolicies() {
  return useSupabaseData('insurance_policies', `
    *,
    insurance_customers!policies_customer_id_fkey(first_name, last_name, email),
    insurance_app_users!policies_agent_id_fkey(name)
  `);
}

export function useClaims() {
  return useSupabaseData('insurance_claims', `
    *,
    insurance_customers!claims_customer_id_fkey(first_name, last_name, email),
    insurance_policies!claims_policy_id_fkey(policy_number),
    insurance_app_users!claims_adjuster_id_fkey(name)
  `);
}

export function useInvoices() {
  return useSupabaseData('insurance_invoices', `
    *,
    insurance_customers!invoices_customer_id_fkey(first_name, last_name, email),
    insurance_policies!invoices_policy_id_fkey(policy_number, type)
  `);
}

export function usePayments() {
  return useSupabaseData('insurance_payments', `
    *,
    insurance_customers!payments_customer_id_fkey(first_name, last_name, email),
    insurance_invoices!payments_invoice_id_fkey(invoice_number)
  `);
}

export function useDocuments() {
  // Documents table doesn't exist in current schema
  return { data: [], loading: false, error: 'Documents table not implemented', refetch: () => {} };
}

export function useInteractions() {
  return useSupabaseData('insurance_interactions', `
    *,
    insurance_customers!interactions_customer_id_fkey(first_name, last_name, email),
    insurance_app_users!interactions_agent_id_fkey(name)
  `);
}

export function useActivities() {
  // Activities table doesn't exist in current schema
  return { data: [], loading: false, error: 'Activities table not implemented', refetch: () => {} };
}

export function useTasks() {
  // Tasks table doesn't exist in current schema
  return { data: [], loading: false, error: 'Tasks table not implemented', refetch: () => {} };
}

export function useAppUsers() {
  return useSupabaseData('insurance_app_users', `
    *,
    insurance_user_roles!app_users_role_id_fkey(name, display_name)
  `);
}

export function useFlaggedClaims() {
  return useSupabaseData('insurance_flagged_claims', `
    *,
    insurance_claims!flagged_claims_claim_id_fkey(claim_number, type, description, incident_date, location),
    insurance_customers!flagged_claims_customer_id_fkey(first_name, last_name, email),
    insurance_policies!flagged_claims_policy_id_fkey(policy_number, type),
    insurance_app_users!flagged_claims_investigator_id_fkey(name)
  `);
}

export function useDependents() {
  return useSupabaseData('insurance_dependents', '*');
}

export function useCustomerDependents(customerId: string) {
  return useSupabaseData('insurance_dependents', '*', [customerId]);
}

// Hook for customer-specific data
export function useCustomerData(customerId: string) {
  const [policies, setPolicies] = useState({ data: [], loading: true, error: null });
  const [claims, setClaims] = useState({ data: [], loading: true, error: null });
  const [invoices, setInvoices] = useState({ data: [], loading: true, error: null });
  const [payments, setPayments] = useState({ data: [], loading: true, error: null });
  const [interactions, setInteractions] = useState({ data: [], loading: true, error: null });
  const [dependents, setDependents] = useState({ data: [], loading: true, error: null });

  useEffect(() => {
    async function fetchCustomerData() {
      try {
        // Fetch policies for this customer
        const { data: policiesData, error: policiesError } = await supabase
          .from('insurance_policies')
          .select(`
            *,
            insurance_app_users!policies_agent_id_fkey(name)
          `)
          .eq('customer_id', customerId);

        if (policiesError) throw policiesError;
        setPolicies({ data: policiesData || [], loading: false, error: null });

        // Fetch claims for this customer
        const { data: claimsData, error: claimsError } = await supabase
          .from('insurance_claims')
          .select(`
            *,
            insurance_policies!claims_policy_id_fkey(policy_number),
            insurance_app_users!claims_adjuster_id_fkey(name)
          `)
          .eq('customer_id', customerId);

        if (claimsError) throw claimsError;
        setClaims({ data: claimsData || [], loading: false, error: null });

        // Fetch invoices for this customer
        const { data: invoicesData, error: invoicesError } = await supabase
          .from('insurance_invoices')
          .select(`
            *,
            insurance_policies!invoices_policy_id_fkey(policy_number, type)
          `)
          .eq('customer_id', customerId);

        if (invoicesError) throw invoicesError;
        setInvoices({ data: invoicesData || [], loading: false, error: null });

        // Fetch payments for this customer
        const { data: paymentsData, error: paymentsError } = await supabase
          .from('insurance_payments')
          .select(`
            *,
            insurance_invoices!payments_invoice_id_fkey(invoice_number)
          `)
          .eq('customer_id', customerId);

        if (paymentsError) throw paymentsError;
        setPayments({ data: paymentsData || [], loading: false, error: null });

        // Fetch interactions for this customer
        const { data: interactionsData, error: interactionsError } = await supabase
          .from('insurance_interactions')
          .select(`
            *,
            insurance_app_users!interactions_agent_id_fkey(name)
          `)
          .eq('customer_id', customerId);

        if (interactionsError) throw interactionsError;
        setInteractions({ data: interactionsData || [], loading: false, error: null });

        // Fetch dependents for this customer
        const { data: dependentsData, error: dependentsError } = await supabase
          .from('insurance_dependents')
          .select('*')
          .eq('customer_id', customerId);

        if (dependentsError) throw dependentsError;
        setDependents({ data: dependentsData || [], loading: false, error: null });

      } catch (error) {
        console.error('Error fetching customer data:', error);
        setPolicies({ data: [], loading: false, error: error.message });
        setClaims({ data: [], loading: false, error: error.message });
        setInvoices({ data: [], loading: false, error: error.message });
        setPayments({ data: [], loading: false, error: error.message });
        setInteractions({ data: [], loading: false, error: error.message });
        setDependents({ data: [], loading: false, error: error.message });
      }
    }

    if (customerId) {
      fetchCustomerData();
    }
  }, [customerId]);

  return {
    policies,
    claims,
    invoices,
    payments,
    documents: { data: [], loading: false, error: 'Documents table not implemented', refetch: () => {} },
    interactions,
    dependents
  };
}