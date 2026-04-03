/*
  # Add Claims Data for Jessica Lynn Williams

  1. New Claims
    - Auto minor collision claim (Closed - Paid)
    - Life insurance beneficiary claim (Under Investigation)

  2. Security
    - All claims linked to existing customer and policies
    - Proper adjuster assignments from app_users table
*/

-- Jessica Lynn Williams' Claims
INSERT INTO claims (
  claim_number,
  customer_id,
  policy_id,
  type,
  status,
  priority,
  report_date,
  incident_date,
  claim_amount,
  reserve_amount,
  adjuster_id,
  description,
  location,
  last_activity,
  created_at,
  updated_at
) VALUES
-- Auto Minor Collision Claim
(
  'C-2023-131415',
  '31561561-15a7-440c-af89-f63c3d5216be',
  (SELECT id FROM policies WHERE policy_number = 'P-2024-002001'),
  'Auto Collision',
  'Closed - Paid',
  'Low',
  '2023-09-22T11:15:00Z',
  '2023-09-21T17:30:00Z',
  2850.00,
  3000.00,
  (SELECT id FROM app_users WHERE email = 'sarah@insurance.com'),
  'Minor fender bender in parking lot - rear bumper damage',
  'Shopping Center Parking Lot, 123 Commerce Dr',
  '2023-10-05T14:20:00Z',
  '2023-09-22T11:15:00Z',
  '2023-10-05T14:20:00Z'
),
-- Life Insurance Inquiry (Not a typical claim but using claims table for demo)
(
  'C-2024-141516',
  '31561561-15a7-440c-af89-f63c3d5216be',
  (SELECT id FROM policies WHERE policy_number = 'P-2024-002003'),
  'Life Insurance',
  'Under Investigation',
  'Medium',
  '2024-01-13T10:00:00Z',
  '2024-01-13T10:00:00Z',
  0.00,
  0.00,
  (SELECT id FROM app_users WHERE email = 'lisa@insurance.com'),
  'Beneficiary information update request and policy review',
  'Insurance Office - Policy Review',
  '2024-01-16T15:30:00Z',
  '2024-01-13T10:00:00Z',
  '2024-01-16T15:30:00Z'
);