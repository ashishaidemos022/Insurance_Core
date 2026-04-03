/*
  # Create claims table

  1. New Tables
    - `claims`
      - `id` (uuid, primary key)
      - `claim_number` (text, unique)
      - `customer_id` (uuid, foreign key to customers)
      - `policy_id` (uuid, foreign key to policies)
      - `type` (text) - Auto Collision, Property Damage, Theft, etc.
      - `status` (text) - FNOL Received, Under Investigation, Closed - Paid, etc.
      - `priority` (text) - Urgent, High, Medium, Low
      - `report_date` (timestamptz)
      - `incident_date` (timestamptz)
      - `claim_amount` (numeric)
      - `reserve_amount` (numeric)
      - `adjuster_id` (uuid, foreign key to app_users)
      - `description` (text)
      - `location` (text)
      - `last_activity` (timestamptz)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on claims table
    - Add policies for authenticated users
*/

CREATE TABLE IF NOT EXISTS claims (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  claim_number text UNIQUE NOT NULL,
  customer_id uuid REFERENCES customers(customer_id) ON DELETE CASCADE,
  policy_id uuid REFERENCES policies(id) ON DELETE CASCADE,
  type text NOT NULL,
  status text DEFAULT 'FNOL Received',
  priority text DEFAULT 'Medium',
  report_date timestamptz DEFAULT now(),
  incident_date timestamptz NOT NULL,
  claim_amount numeric(12,2) NOT NULL DEFAULT 0,
  reserve_amount numeric(12,2) NOT NULL DEFAULT 0,
  adjuster_id uuid REFERENCES app_users(id) ON DELETE SET NULL,
  description text NOT NULL,
  location text,
  last_activity timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE claims ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow read access to claims"
  ON claims
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow insert access to claims"
  ON claims
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow update access to claims"
  ON claims
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_claims_customer_id ON claims(customer_id);
CREATE INDEX IF NOT EXISTS idx_claims_policy_id ON claims(policy_id);
CREATE INDEX IF NOT EXISTS idx_claims_adjuster_id ON claims(adjuster_id);
CREATE INDEX IF NOT EXISTS idx_claims_status ON claims(status);
CREATE INDEX IF NOT EXISTS idx_claims_priority ON claims(priority);
CREATE INDEX IF NOT EXISTS idx_claims_report_date ON claims(report_date);
CREATE INDEX IF NOT EXISTS idx_claims_incident_date ON claims(incident_date);

-- Add constraints
ALTER TABLE claims ADD CONSTRAINT claims_status_check 
  CHECK (status IN ('FNOL Received', 'Under Investigation', 'Pending Review', 'Closed - Paid', 'Closed - Denied'));

ALTER TABLE claims ADD CONSTRAINT claims_priority_check 
  CHECK (priority IN ('Urgent', 'High', 'Medium', 'Low'));

-- Insert mock claims
INSERT INTO claims (claim_number, customer_id, policy_id, type, status, priority, report_date, incident_date, claim_amount, reserve_amount, adjuster_id, description, location) VALUES
  ('CLM-20240110-001', 
   (SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1),
   (SELECT id FROM policies WHERE policy_number = 'AUTO-123456789'),
   'Auto Collision', 'Under Investigation', 'High',
   '2024-01-10 08:30:00+00', '2024-01-08 17:45:00+00',
   15000.00, 18000.00,
   (SELECT id FROM app_users WHERE email = 'mike@insurance.com'),
   'Rear-end collision at intersection during rush hour',
   'Main St & Oak Ave, Anytown ST'),
  
  ('CLM-20231215-002',
   (SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1),
   (SELECT id FROM policies WHERE policy_number = 'HOME-987654321'),
   'Property Damage', 'Closed - Paid', 'Medium',
   '2023-12-15 09:22:00+00', '2023-12-14 23:00:00+00',
   8500.00, 10000.00,
   (SELECT id FROM app_users WHERE email = 'lisa@insurance.com'),
   'Storm damage to roof and exterior siding',
   '123 Main St, Anytown ST'),
   
  ('CLM-20240112-003',
   (SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1),
   (SELECT id FROM policies WHERE policy_number = 'RENT-456789123'),
   'Theft', 'FNOL Received', 'High',
   '2024-01-12 11:15:00+00', '2024-01-11 20:00:00+00',
   4500.00, 5000.00,
   (SELECT id FROM app_users WHERE email = 'mike@insurance.com'),
   'Laptop and personal items stolen from vehicle',
   'Downtown Parking Garage, Level 3');