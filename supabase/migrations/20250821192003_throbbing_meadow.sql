/*
  # Add Jessica Williams' Active Policies

  1. New Policy Records
    - Auto Insurance Policy (P-2024-002001)
      - 2021 Toyota Camry
      - Full Coverage
      - $1,350/year premium
      - Active status
    - Homeowners Insurance Policy (P-2024-002002)
      - 456 Oak Avenue property
      - HO-3 Policy coverage
      - $2,800/year premium
      - Active status
    - Life Insurance Policy (P-2024-002003)
      - Term Life coverage
      - $850/year premium
      - Active status

  2. Security
    - All policies linked to Jessica's customer ID
    - Assigned to appropriate agents
*/

-- Add Jessica Williams' Auto Insurance Policy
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
  agent_id,
  created_at,
  updated_at
) VALUES (
  gen_random_uuid(),
  'P-2024-002001',
  '31561561-15a7-440c-af89-f63c3d5216be',
  'Auto Insurance',
  'Active',
  '2024-01-01',
  '2025-01-01',
  1350.00,
  'Full Coverage',
  '2021 Toyota Camry - Comprehensive & Collision',
  (SELECT id FROM app_users WHERE email = 'sarah@insurance.com' LIMIT 1),
  now(),
  now()
);

-- Add Jessica Williams' Homeowners Insurance Policy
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
  agent_id,
  created_at,
  updated_at
) VALUES (
  gen_random_uuid(),
  'P-2024-002002',
  '31561561-15a7-440c-af89-f63c3d5216be',
  'Homeowners Insurance',
  'Active',
  '2023-08-15',
  '2024-08-15',
  2800.00,
  'HO-3 Policy',
  '456 Oak Avenue - Standard Homeowners Coverage',
  (SELECT id FROM app_users WHERE email = 'sarah@insurance.com' LIMIT 1),
  now(),
  now()
);

-- Add Jessica Williams' Life Insurance Policy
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
  agent_id,
  created_at,
  updated_at
) VALUES (
  gen_random_uuid(),
  'P-2024-002003',
  '31561561-15a7-440c-af89-f63c3d5216be',
  'Life Insurance',
  'Active',
  '2023-03-10',
  '2024-03-10',
  850.00,
  'Term Life Coverage',
  '$500,000 Term Life Insurance Policy',
  (SELECT id FROM app_users WHERE email = 'lisa@insurance.com' LIMIT 1),
  now(),
  now()
);