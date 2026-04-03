/*
  # Create interactions table

  1. New Tables
    - `interactions`
      - `id` (uuid, primary key)
      - `customer_id` (uuid, foreign key to customers)
      - `type` (text) - Phone Call, Email, Online Chat, In-Person Meeting
      - `subject` (text)
      - `summary` (text)
      - `agent_id` (uuid, foreign key to app_users)
      - `outcome` (text)
      - `priority` (text) - high, normal, low
      - `duration` (text, nullable) - for calls and meetings
      - `interaction_date` (timestamptz)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on interactions table
    - Add policies for authenticated users
*/

CREATE TABLE IF NOT EXISTS interactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid REFERENCES customers(customer_id) ON DELETE CASCADE,
  type text NOT NULL,
  subject text NOT NULL,
  summary text NOT NULL,
  agent_id uuid REFERENCES app_users(id) ON DELETE SET NULL,
  outcome text NOT NULL,
  priority text DEFAULT 'normal',
  duration text,
  interaction_date timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE interactions ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow read access to interactions"
  ON interactions
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow insert access to interactions"
  ON interactions
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow update access to interactions"
  ON interactions
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_interactions_customer_id ON interactions(customer_id);
CREATE INDEX IF NOT EXISTS idx_interactions_agent_id ON interactions(agent_id);
CREATE INDEX IF NOT EXISTS idx_interactions_type ON interactions(type);
CREATE INDEX IF NOT EXISTS idx_interactions_priority ON interactions(priority);
CREATE INDEX IF NOT EXISTS idx_interactions_date ON interactions(interaction_date);

-- Add constraints
ALTER TABLE interactions ADD CONSTRAINT interactions_type_check 
  CHECK (type IN ('Phone Call', 'Email', 'Online Chat', 'In-Person Meeting'));

ALTER TABLE interactions ADD CONSTRAINT interactions_priority_check 
  CHECK (priority IN ('high', 'normal', 'low'));

-- Insert mock interactions
INSERT INTO interactions (customer_id, type, subject, summary, agent_id, outcome, priority, duration, interaction_date) VALUES
  ((SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1),
   'Phone Call', 'Policy renewal discussion',
   'Discussed upcoming auto policy renewal. Customer interested in increasing coverage limits.',
   (SELECT id FROM app_users WHERE email = 'sarah@insurance.com'),
   'Follow-up scheduled', 'normal', '12 minutes', '2024-01-15 10:30:00+00'),
   
  ((SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1),
   'Email', 'Claim documentation request',
   'Requested additional documentation for pending auto claim C-2024-005678.',
   (SELECT id FROM app_users WHERE email = 'mike@insurance.com'),
   'Pending customer response', 'high', NULL, '2024-01-12 14:22:00+00'),
   
  ((SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1),
   'Online Chat', 'Payment method update',
   'Customer updated automatic payment method from credit card to bank account.',
   (SELECT id FROM app_users WHERE email = 'lisa@insurance.com'),
   'Completed', 'normal', '8 minutes', '2024-01-10 09:15:00+00'),
   
  ((SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1),
   'In-Person Meeting', 'Claim investigation interview',
   'Conducted detailed interview regarding auto accident claim. Collected witness statements.',
   (SELECT id FROM app_users WHERE email = 'mike@insurance.com'),
   'Investigation ongoing', 'high', '45 minutes', '2024-01-08 11:00:00+00'),
   
  ((SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1),
   'Phone Call', 'Policy question',
   'Customer inquired about coverage for new vehicle purchase.',
   (SELECT id FROM app_users WHERE email = 'sarah@insurance.com'),
   'Information provided', 'low', '6 minutes', '2024-01-05 16:45:00+00');