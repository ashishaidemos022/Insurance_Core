/*
  # Create policies table

  1. New Tables
    - `policies`
      - `id` (uuid, primary key)
      - `policy_number` (text, unique)
      - `customer_id` (uuid, foreign key to customers)
      - `type` (text) - Auto, Home, Renters, Commercial, etc.
      - `status` (text) - Active, Renewal Pending, Expired, Cancelled
      - `effective_date` (date)
      - `expiration_date` (date)
      - `premium` (numeric)
      - `coverage` (text) - coverage type description
      - `product` (text) - insured product/asset description
      - `agent_id` (uuid, foreign key to app_users)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on policies table
    - Add policies for authenticated users
*/

CREATE TABLE IF NOT EXISTS policies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  policy_number text UNIQUE NOT NULL,
  customer_id uuid REFERENCES customers(customer_id) ON DELETE CASCADE,
  type text NOT NULL,
  status text DEFAULT 'Active',
  effective_date date NOT NULL,
  expiration_date date NOT NULL,
  premium numeric(10,2) NOT NULL,
  coverage text NOT NULL,
  product text NOT NULL,
  agent_id uuid REFERENCES app_users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE policies ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow read access to policies"
  ON policies
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow insert access to policies"
  ON policies
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow update access to policies"
  ON policies
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_policies_customer_id ON policies(customer_id);
CREATE INDEX IF NOT EXISTS idx_policies_agent_id ON policies(agent_id);
CREATE INDEX IF NOT EXISTS idx_policies_status ON policies(status);
CREATE INDEX IF NOT EXISTS idx_policies_type ON policies(type);
CREATE INDEX IF NOT EXISTS idx_policies_expiration_date ON policies(expiration_date);

-- Add constraint for status values
ALTER TABLE policies ADD CONSTRAINT policies_status_check 
  CHECK (status IN ('Active', 'Renewal Pending', 'Expired', 'Cancelled'));

-- Insert mock policies
INSERT INTO policies (policy_number, customer_id, type, status, effective_date, expiration_date, premium, coverage, product, agent_id) VALUES
  ('AUTO-123456789', (SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1), 'Auto Insurance', 'Active', '2024-01-15', '2025-01-15', 1200.00, 'Full Coverage', '2022 Honda Accord', (SELECT id FROM app_users WHERE email = 'sarah@insurance.com')),
  ('HOME-987654321', (SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1), 'Homeowners', 'Active', '2023-06-01', '2024-06-01', 2400.00, 'HO-3 Policy', '123 Main St Property', (SELECT id FROM app_users WHERE email = 'sarah@insurance.com')),
  ('RENT-456789123', (SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1), 'Renters', 'Renewal Pending', '2023-09-15', '2024-09-15', 350.00, 'Personal Property', 'Apartment 4B', (SELECT id FROM app_users WHERE email = 'lisa@insurance.com')),
  ('COMM-789123456', (SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1), 'Commercial Auto', 'Active', '2024-01-01', '2025-01-01', 5200.00, 'Fleet Coverage', 'Fleet of 8 vehicles', (SELECT id FROM app_users WHERE email = 'mike@insurance.com'));