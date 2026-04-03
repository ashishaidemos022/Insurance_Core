/*
  # Add Claims Data for Marcus Antonio Rodriguez

  1. New Claims
    - Motorcycle accident claim (Pending Review)
    - Renters theft claim (FNOL Received)

  2. Security
    - All claims linked to existing customer and policies
    - Proper adjuster assignments from app_users table
*/

-- Marcus Antonio Rodriguez's Claims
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
-- Motorcycle Accident Claim
(
  'C-2024-008901',
  '6a74cd56-c298-4b98-ba0d-86c375d9ce67',
  (SELECT id FROM policies WHERE policy_number = 'P-2024-004003'),
  'Motorcycle Accident',
  'Pending Review',
  'High',
  '2024-01-08T15:45:00Z',
  '2024-01-07T18:20:00Z',
  8750.00,
  10000.00,
  (SELECT id FROM app_users WHERE email = 'mike@insurance.com'),
  'Single vehicle motorcycle accident - lost control on wet pavement',
  'Downtown Bridge, Eastbound Lane',
  '2024-01-14T11:15:00Z',
  '2024-01-08T15:45:00Z',
  '2024-01-14T11:15:00Z'
),
-- Renters Theft Claim
(
  'C-2024-009012',
  '6a74cd56-c298-4b98-ba0d-86c375d9ce67',
  (SELECT id FROM policies WHERE policy_number = 'P-2024-004002'),
  'Theft',
  'FNOL Received',
  'Medium',
  '2024-01-14T09:00:00Z',
  '2024-01-13T20:30:00Z',
  4200.00,
  5000.00,
  (SELECT id FROM app_users WHERE email = 'sarah@insurance.com'),
  'Apartment break-in - electronics and personal items stolen',
  'Downtown Loft Complex, Unit 12A',
  '2024-01-14T09:00:00Z',
  '2024-01-14T09:00:00Z',
  '2024-01-14T09:00:00Z'
);