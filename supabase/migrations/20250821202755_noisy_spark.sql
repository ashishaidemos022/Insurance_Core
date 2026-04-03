/*
  # Add Claims Data for Emily Rose Chen

  1. New Claims
    - Auto glass damage claim (Closed - Paid)
    - Property water damage claim (Under Investigation)
    - Pet insurance claim (Closed - Paid)

  2. Security
    - All claims linked to existing customer and policies
    - Proper adjuster assignments from app_users table
*/

-- Emily Rose Chen's Claims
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
-- Auto Glass Damage Claim
(
  'C-2024-006789',
  '8b9864ae-3777-48de-8fbc-77ae3d716828',
  (SELECT id FROM policies WHERE policy_number = 'P-2024-005001'),
  'Auto Glass',
  'Closed - Paid',
  'Low',
  '2024-01-05T08:15:00Z',
  '2024-01-04T16:30:00Z',
  450.00,
  500.00,
  (SELECT id FROM app_users WHERE email = 'sarah@insurance.com'),
  'Windshield cracked by road debris on highway',
  'Highway 101, Mile Marker 45',
  '2024-01-08T12:00:00Z',
  '2024-01-05T08:15:00Z',
  '2024-01-08T12:00:00Z'
),
-- Property Water Damage Claim
(
  'C-2024-007890',
  '8b9864ae-3777-48de-8fbc-77ae3d716828',
  (SELECT id FROM policies WHERE policy_number = 'P-2024-005002'),
  'Water Damage',
  'Under Investigation',
  'High',
  '2024-01-12T14:20:00Z',
  '2024-01-11T06:45:00Z',
  12500.00,
  15000.00,
  (SELECT id FROM app_users WHERE email = 'mike@insurance.com'),
  'Basement flooding due to burst water heater',
  '321 Maple Drive, Basement',
  '2024-01-16T09:30:00Z',
  '2024-01-12T14:20:00Z',
  '2024-01-16T09:30:00Z'
),
-- Pet Insurance Claim
(
  'C-2023-098765',
  '8b9864ae-3777-48de-8fbc-77ae3d716828',
  (SELECT id FROM policies WHERE policy_number = 'P-2024-005004'),
  'Pet Medical',
  'Closed - Paid',
  'Medium',
  '2023-11-20T10:30:00Z',
  '2023-11-18T14:00:00Z',
  2850.00,
  3000.00,
  (SELECT id FROM app_users WHERE email = 'lisa@insurance.com'),
  'Emergency surgery for Golden Retriever - foreign object ingestion',
  'Maple Valley Veterinary Hospital',
  '2023-12-05T16:45:00Z',
  '2023-11-20T10:30:00Z',
  '2023-12-05T16:45:00Z'
);