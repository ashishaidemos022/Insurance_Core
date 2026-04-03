/*
  # Add Robert James Anderson's Active Policies

  1. New Policies
    - Auto Insurance (P-2024-003001) - 2020 Ford F-150
    - Homeowners Insurance (P-2024-003002) - 789 Pine Street property  
    - Commercial Insurance (P-2024-003003) - Small business coverage
    - Umbrella Insurance (P-2024-003004) - Additional liability protection

  2. Details
    - All policies linked to Robert's customer ID: 499136c9-95ef-48be-a085-d2d06ba45901
    - Assigned to various agents from existing app_users
    - Mix of active policies with realistic coverage amounts
    - One policy approaching renewal for demonstration
*/

-- Insert Robert James Anderson's policies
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
  'P-2024-003001',
  '499136c9-95ef-48be-a085-d2d06ba45901',
  'Auto Insurance',
  'Active',
  '2024-03-01',
  '2025-03-01',
  1450.00,
  'Full Coverage with Comprehensive and Collision',
  '2020 Ford F-150 Pickup Truck',
  (SELECT id FROM app_users WHERE email = 'sarah@insurance.com' LIMIT 1)
),
-- Homeowners Insurance Policy
(
  'P-2024-003002',
  '499136c9-95ef-48be-a085-d2d06ba45901',
  'Homeowners Insurance',
  'Active',
  '2023-08-15',
  '2024-08-15',
  3200.00,
  'HO-3 Comprehensive Coverage',
  '789 Pine Street, Anytown ST 12345',
  (SELECT id FROM app_users WHERE email = 'lisa@insurance.com' LIMIT 1)
),
-- Commercial Insurance Policy
(
  'P-2024-003003',
  '499136c9-95ef-48be-a085-d2d06ba45901',
  'Commercial Insurance',
  'Active',
  '2024-01-01',
  '2025-01-01',
  2750.00,
  'General Liability and Property Coverage',
  'Anderson Construction LLC',
  (SELECT id FROM app_users WHERE email = 'mike@insurance.com' LIMIT 1)
),
-- Umbrella Insurance Policy
(
  'P-2024-003004',
  '499136c9-95ef-48be-a085-d2d06ba45901',
  'Umbrella Insurance',
  'Renewal Pending',
  '2023-11-01',
  '2024-11-01',
  650.00,
  '$2M Additional Liability Protection',
  'Personal Umbrella Policy',
  (SELECT id FROM app_users WHERE email = 'sarah@insurance.com' LIMIT 1)
);