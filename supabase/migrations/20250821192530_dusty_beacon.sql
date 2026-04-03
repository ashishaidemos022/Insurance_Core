/*
  # Add Marcus Rodriguez's Active Policies

  1. New Policies
    - Auto Insurance (P-2024-004001) - 2023 Honda Civic
    - Renters Insurance (P-2024-004002) - Downtown Apartment
    - Motorcycle Insurance (P-2024-004003) - 2022 Yamaha MT-07

  2. Details
    - All policies linked to Marcus Rodriguez (6a74cd56-c298-4b98-ba0d-86c375d9ce67)
    - Mix of vehicle and property coverage
    - One expired policy to show renewal needs
    - Assigned to various agents
*/

-- Insert Marcus Rodriguez's policies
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
  'P-2024-004001',
  '6a74cd56-c298-4b98-ba0d-86c375d9ce67',
  'Auto Insurance',
  'Active',
  '2024-03-01',
  '2025-03-01',
  1150.00,
  'Full Coverage with Collision and Comprehensive',
  '2023 Honda Civic Sedan',
  (SELECT id FROM app_users WHERE email = 'sarah@insurance.com' LIMIT 1)
),
-- Renters Insurance Policy
(
  'P-2024-004002',
  '6a74cd56-c298-4b98-ba0d-86c375d9ce67',
  'Renters Insurance',
  'Active',
  '2023-09-01',
  '2024-09-01',
  420.00,
  'Personal Property and Liability Coverage',
  'Downtown Loft Apartment - Unit 12A',
  (SELECT id FROM app_users WHERE email = 'lisa@insurance.com' LIMIT 1)
),
-- Motorcycle Insurance Policy
(
  'P-2024-004003',
  '6a74cd56-c298-4b98-ba0d-86c375d9ce67',
  'Motorcycle Insurance',
  'Expired',
  '2023-06-15',
  '2024-06-15',
  680.00,
  'Liability and Comprehensive Coverage',
  '2022 Yamaha MT-07',
  (SELECT id FROM app_users WHERE email = 'mike@insurance.com' LIMIT 1)
);