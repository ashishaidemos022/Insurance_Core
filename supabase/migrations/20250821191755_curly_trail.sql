/*
  # Add Sarah Johnson's Active Policies

  1. New Data
    - Add 3 active policies for Sarah Michelle Johnson (Customer ID: 0d922d3f-5fa5-4d0b-980f-9a1b9229baea)
    - Auto Insurance Policy (P-2024-001234)
    - Homeowners Insurance Policy (P-2024-001235) 
    - Renters Insurance Policy (P-2024-001236)

  2. Policy Details
    - All policies are active status
    - Realistic premium amounts and coverage details
    - Proper effective and expiration dates
    - Assigned to appropriate agents from existing app_users
*/

-- Insert Sarah Johnson's Auto Insurance Policy
INSERT INTO policies (
  id,
  policy_number,
  customer_id,
  type,
  status,
  effective_date,
  expiration_date,
  premium,
  coverage,
  product,
  agent_id
) VALUES (
  gen_random_uuid(),
  'P-2024-001234',
  '0d922d3f-5fa5-4d0b-980f-9a1b9229baea',
  'Auto Insurance',
  'Active',
  '2024-01-15',
  '2025-01-15',
  1200.00,
  'Full Coverage',
  '2022 Honda Accord - Comprehensive & Collision',
  (SELECT id FROM app_users WHERE email = 'sarah@insurance.com' LIMIT 1)
);

-- Insert Sarah Johnson's Homeowners Insurance Policy
INSERT INTO policies (
  id,
  policy_number,
  customer_id,
  type,
  status,
  effective_date,
  expiration_date,
  premium,
  coverage,
  product,
  agent_id
) VALUES (
  gen_random_uuid(),
  'P-2024-001235',
  '0d922d3f-5fa5-4d0b-980f-9a1b9229baea',
  'Homeowners Insurance',
  'Active',
  '2023-06-01',
  '2024-06-01',
  2400.00,
  'HO-3 Policy',
  '123 Main St, Anytown ST - Dwelling & Personal Property',
  (SELECT id FROM app_users WHERE email = 'sarah@insurance.com' LIMIT 1)
);

-- Insert Sarah Johnson's Renters Insurance Policy
INSERT INTO policies (
  id,
  policy_number,
  customer_id,
  type,
  status,
  effective_date,
  expiration_date,
  premium,
  coverage,
  product,
  agent_id
) VALUES (
  gen_random_uuid(),
  'P-2024-001236',
  '0d922d3f-5fa5-4d0b-980f-9a1b9229baea',
  'Renters Insurance',
  'Renewal Pending',
  '2023-09-15',
  '2024-09-15',
  350.00,
  'Personal Property',
  'Apartment 4B, Downtown Complex - Contents Coverage',
  (SELECT id FROM app_users WHERE email = 'lisa@insurance.com' LIMIT 1)
);