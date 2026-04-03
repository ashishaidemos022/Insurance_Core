/*
  # Create dependents table

  1. New Tables
    - `dependents`
      - `id` (uuid, primary key)
      - `customer_id` (uuid, foreign key to customers)
      - `first_name` (text)
      - `middle_name` (text, optional)
      - `last_name` (text)
      - `relationship` (text, enum-like constraint)
      - `date_of_birth` (date)
      - `gender` (text, optional)
      - `dependent_id` (text, unique identifier)
      - `policy_ids` (jsonb array of policy IDs)
      - `coverage_type` (text)
      - `coverage_start_date` (date)
      - `coverage_end_date` (date)
      - `eligibility_status` (text)
      - `benefit_tier` (text)
      - `address` (text, optional)
      - `phone` (text, optional)
      - `email` (text, optional)
      - `ssn_masked` (text)
      - `member_id` (text)
      - `claims_count` (integer, default 0)
      - `added_on` (timestamp)
      - `added_by` (text)
      - `verification_status` (text)
      - `notes` (text, optional)
      - `vehicle_attached` (text, optional)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `dependents` table
    - Add policy for authenticated users to read dependents data
    - Add policy for authenticated users to insert dependents data
    - Add policy for authenticated users to update dependents data

  3. Sample Data
    - Insert 3 sample dependents for the first customer
*/

CREATE TABLE IF NOT EXISTS dependents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL REFERENCES customers(customer_id) ON DELETE CASCADE,
  first_name text NOT NULL,
  middle_name text,
  last_name text NOT NULL,
  relationship text NOT NULL CHECK (relationship IN ('Spouse', 'Child', 'Parent', 'Domestic Partner', 'Other')),
  date_of_birth date NOT NULL,
  gender text CHECK (gender IN ('Male', 'Female', 'Other', 'Prefer not to say')),
  dependent_id text UNIQUE NOT NULL,
  policy_ids jsonb DEFAULT '[]'::jsonb,
  coverage_type text NOT NULL,
  coverage_start_date date NOT NULL,
  coverage_end_date date NOT NULL,
  eligibility_status text NOT NULL DEFAULT 'Active' CHECK (eligibility_status IN ('Active', 'Pending', 'Terminated')),
  benefit_tier text NOT NULL,
  address text,
  phone text,
  email text,
  ssn_masked text,
  member_id text,
  claims_count integer DEFAULT 0,
  added_on timestamptz DEFAULT now(),
  added_by text NOT NULL,
  verification_status text NOT NULL DEFAULT 'Pending' CHECK (verification_status IN ('Verified', 'Pending', 'Rejected')),
  notes text,
  vehicle_attached text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE dependents ENABLE ROW LEVEL SECURITY;

-- Create policies for authenticated users
CREATE POLICY "Allow read access to dependents"
  ON dependents
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow insert access to dependents"
  ON dependents
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow update access to dependents"
  ON dependents
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_dependents_customer_id ON dependents(customer_id);
CREATE INDEX IF NOT EXISTS idx_dependents_dependent_id ON dependents(dependent_id);
CREATE INDEX IF NOT EXISTS idx_dependents_relationship ON dependents(relationship);
CREATE INDEX IF NOT EXISTS idx_dependents_eligibility_status ON dependents(eligibility_status);
CREATE INDEX IF NOT EXISTS idx_dependents_verification_status ON dependents(verification_status);

-- Insert sample data for the first customer
DO $$
DECLARE
  first_customer_id uuid;
BEGIN
  -- Get the first customer ID
  SELECT customer_id INTO first_customer_id FROM customers LIMIT 1;
  
  IF first_customer_id IS NOT NULL THEN
    INSERT INTO dependents (
      customer_id,
      first_name,
      middle_name,
      last_name,
      relationship,
      date_of_birth,
      gender,
      dependent_id,
      policy_ids,
      coverage_type,
      coverage_start_date,
      coverage_end_date,
      eligibility_status,
      benefit_tier,
      address,
      phone,
      email,
      ssn_masked,
      member_id,
      claims_count,
      added_by,
      verification_status,
      notes,
      vehicle_attached
    ) VALUES
    (
      first_customer_id,
      'Sarah',
      'Marie',
      'Smith',
      'Spouse',
      '1987-03-15',
      'Female',
      'DEP-2024-001',
      '["P-2024-001234"]'::jsonb,
      'Comprehensive Auto Coverage',
      '2024-01-01',
      '2024-12-31',
      'Active',
      'Family',
      'Same as Policyholder',
      '(555) 234-5678',
      'sarah.smith@email.com',
      '***-**-6789',
      'MEM-789456',
      1,
      'Customer Self-Service',
      'Verified',
      'Marriage certificate on file',
      '2022 Honda Accord - License: ABC123'
    ),
    (
      first_customer_id,
      'Michael',
      'James',
      'Smith',
      'Child',
      '2010-08-22',
      'Male',
      'DEP-2024-002',
      '["P-2024-001234", "P-2024-001235"]'::jsonb,
      'Auto & Homeowners Coverage',
      '2024-01-01',
      '2024-12-31',
      'Active',
      'Employee + Child(ren)',
      'Same as Policyholder',
      NULL,
      NULL,
      '***-**-4567',
      'MEM-789457',
      0,
      'John Smith',
      'Verified',
      'Birth certificate on file',
      'Not applicable (minor)'
    ),
    (
      first_customer_id,
      'Emma',
      'Grace',
      'Smith',
      'Child',
      '2015-12-10',
      'Female',
      'DEP-2024-003',
      '["P-2024-001235"]'::jsonb,
      'Homeowners Coverage',
      '2024-01-01',
      '2024-12-31',
      'Active',
      'Employee + Child(ren)',
      'Same as Policyholder',
      NULL,
      NULL,
      '***-**-2345',
      'MEM-789458',
      0,
      'John Smith',
      'Pending',
      'Birth certificate pending upload',
      'Not applicable (minor)'
    );
  END IF;
END $$;