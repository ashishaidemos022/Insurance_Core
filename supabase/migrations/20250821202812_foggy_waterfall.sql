/*
  # Add Claims Data for Robert James Anderson

  1. New Claims
    - Commercial property damage claim (Under Investigation)
    - Auto vandalism claim (Closed - Paid)
    - Homeowners hail damage claim (Pending Review)

  2. Security
    - All claims linked to existing customer and policies
    - Proper adjuster assignments from app_users table
*/

-- Robert James Anderson's Claims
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
-- Commercial Property Damage Claim
(
  'C-2024-010123',
  '499136c9-95ef-48be-a085-d2d06ba45901',
  (SELECT id FROM policies WHERE policy_number = 'P-2024-003003'),
  'Commercial Property',
  'Under Investigation',
  'Urgent',
  '2024-01-09T07:30:00Z',
  '2024-01-08T23:45:00Z',
  35000.00,
  40000.00,
  (SELECT id FROM app_users WHERE email = 'mike@insurance.com'),
  'Fire damage to construction equipment storage facility',
  'Anderson Construction Yard, Building C',
  '2024-01-16T14:20:00Z',
  '2024-01-09T07:30:00Z',
  '2024-01-16T14:20:00Z'
),
-- Auto Vandalism Claim
(
  'C-2023-111213',
  '499136c9-95ef-48be-a085-d2d06ba45901',
  (SELECT id FROM policies WHERE policy_number = 'P-2024-003001'),
  'Vandalism',
  'Closed - Paid',
  'Medium',
  '2023-10-15T12:20:00Z',
  '2023-10-14T21:00:00Z',
  3200.00,
  3500.00,
  (SELECT id FROM app_users WHERE email = 'lisa@insurance.com'),
  'Truck vandalized at job site - scratched paint and broken windows',
  'Construction Site, 555 Industrial Blvd',
  '2023-11-02T10:30:00Z',
  '2023-10-15T12:20:00Z',
  '2023-11-02T10:30:00Z'
),
-- Homeowners Hail Damage Claim
(
  'C-2024-121314',
  '499136c9-95ef-48be-a085-d2d06ba45901',
  (SELECT id FROM policies WHERE policy_number = 'P-2024-003002'),
  'Hail Damage',
  'Pending Review',
  'Medium',
  '2024-01-11T16:45:00Z',
  '2024-01-10T19:30:00Z',
  18500.00,
  20000.00,
  (SELECT id FROM app_users WHERE email = 'sarah@insurance.com'),
  'Severe hailstorm damage to roof, siding, and gutters',
  '789 Pine Street, Residential Property',
  '2024-01-15T13:10:00Z',
  '2024-01-11T16:45:00Z',
  '2024-01-15T13:10:00Z'
);