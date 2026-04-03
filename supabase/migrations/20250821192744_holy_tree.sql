/*
  # Add Emily Rose Chen's Active Policies

  1. New Policies
    - Auto Insurance for 2019 Subaru Outback
    - Homeowners Insurance for Maple Drive property
    - Life Insurance term policy
    - Pet Insurance for Golden Retriever

  2. Policy Details
    - All policies linked to Emily's customer ID
    - Mix of coverage types with realistic premiums
    - Various agents assigned
    - One renewal pending policy for demonstration
*/

-- Add Emily Rose Chen's policies
INSERT INTO policies (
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
) VALUES
-- Auto Insurance Policy
(
  'P-2024-005001',
  '8b9864ae-3777-48de-8fbc-77ae3d716828',
  'Auto Insurance',
  'Active',
  '2024-03-01',
  '2025-03-01',
  1275.00,
  'Full Coverage with Comprehensive and Collision',
  '2019 Subaru Outback AWD',
  (SELECT id FROM app_users WHERE email = 'sarah@insurance.com' LIMIT 1)
),

-- Homeowners Insurance Policy
(
  'P-2024-005002',
  '8b9864ae-3777-48de-8fbc-77ae3d716828',
  'Homeowners Insurance',
  'Renewal Pending',
  '2023-07-15',
  '2024-07-15',
  2650.00,
  'HO-3 Comprehensive Coverage',
  '321 Maple Drive, Suburban Home',
  (SELECT id FROM app_users WHERE email = 'lisa@insurance.com' LIMIT 1)
),

-- Life Insurance Policy
(
  'P-2024-005003',
  '8b9864ae-3777-48de-8fbc-77ae3d716828',
  'Life Insurance',
  'Active',
  '2023-11-01',
  '2024-11-01',
  950.00,
  'Term Life Insurance',
  '$750,000 Coverage Amount',
  (SELECT id FROM app_users WHERE email = 'mike@insurance.com' LIMIT 1)
),

-- Pet Insurance Policy
(
  'P-2024-005004',
  '8b9864ae-3777-48de-8fbc-77ae3d716828',
  'Pet Insurance',
  'Active',
  '2024-01-10',
  '2025-01-10',
  485.00,
  'Comprehensive Pet Health Coverage',
  'Golden Retriever - Max (Age 4)',
  (SELECT id FROM app_users WHERE email = 'sarah@insurance.com' LIMIT 1)
);