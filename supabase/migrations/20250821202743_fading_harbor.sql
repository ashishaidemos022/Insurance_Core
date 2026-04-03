/*
  # Add Claims Data for Sarah Michelle Johnson

  1. New Claims
    - Auto collision claim (Under Investigation)
    - Property damage claim (Closed - Paid)
    - Theft claim (Closed - Denied)

  2. Security
    - All claims linked to existing customer and policies
    - Proper adjuster assignments from app_users table
*/

-- Sarah Michelle Johnson's Claims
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
-- Auto Collision Claim
(
  'C-2024-005678',
  '0d922d3f-5fa5-4d0b-980f-9a1b9229baea',
  (SELECT id FROM policies WHERE policy_number = 'P-2024-001234'),
  'Auto Collision',
  'Under Investigation',
  'High',
  '2024-01-10T09:30:00Z',
  '2024-01-08T14:45:00Z',
  15000.00,
  18000.00,
  (SELECT id FROM app_users WHERE email = 'mike@insurance.com'),
  'Rear-end collision at intersection during rush hour traffic',
  'Main St & Oak Ave, Anytown ST',
  '2024-01-15T16:20:00Z',
  '2024-01-10T09:30:00Z',
  '2024-01-15T16:20:00Z'
),
-- Property Damage Claim
(
  'C-2024-004567',
  '0d922d3f-5fa5-4d0b-980f-9a1b9229baea',
  (SELECT id FROM policies WHERE policy_number = 'P-2024-001235'),
  'Property Damage',
  'Closed - Paid',
  'Medium',
  '2023-12-15T11:20:00Z',
  '2023-12-14T22:30:00Z',
  8500.00,
  10000.00,
  (SELECT id FROM app_users WHERE email = 'lisa@insurance.com'),
  'Storm damage to roof and siding from severe weather',
  '123 Main St, Anytown ST',
  '2024-01-05T14:30:00Z',
  '2023-12-15T11:20:00Z',
  '2024-01-05T14:30:00Z'
),
-- Theft Claim
(
  'C-2023-012345',
  '0d922d3f-5fa5-4d0b-980f-9a1b9229baea',
  (SELECT id FROM policies WHERE policy_number = 'P-2024-001236'),
  'Theft',
  'Closed - Denied',
  'Low',
  '2023-08-22T13:45:00Z',
  '2023-08-20T19:15:00Z',
  3500.00,
  4000.00,
  (SELECT id FROM app_users WHERE email = 'mike@insurance.com'),
  'Personal belongings stolen from vehicle in parking garage',
  'Downtown Parking Garage, Level 3',
  '2023-09-15T10:00:00Z',
  '2023-08-22T13:45:00Z',
  '2023-09-15T10:00:00Z'
);