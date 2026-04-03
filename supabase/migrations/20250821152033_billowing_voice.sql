/*
  # Create billing tables

  1. New Tables
    - `invoices`
      - `id` (uuid, primary key)
      - `invoice_number` (text, unique)
      - `customer_id` (uuid, foreign key to customers)
      - `policy_id` (uuid, foreign key to policies)
      - `amount` (numeric)
      - `status` (text) - Paid, Pending, Overdue
      - `invoice_date` (date)
      - `due_date` (date)
      - `description` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `payments`
      - `id` (uuid, primary key)
      - `payment_number` (text, unique)
      - `customer_id` (uuid, foreign key to customers)
      - `invoice_id` (uuid, foreign key to invoices, nullable)
      - `amount` (numeric)
      - `payment_method` (text)
      - `status` (text) - Completed, Pending, Failed
      - `payment_date` (date)
      - `reference_number` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users
*/

-- Create invoices table
CREATE TABLE IF NOT EXISTS invoices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_number text UNIQUE NOT NULL,
  customer_id uuid REFERENCES customers(customer_id) ON DELETE CASCADE,
  policy_id uuid REFERENCES policies(id) ON DELETE CASCADE,
  amount numeric(10,2) NOT NULL,
  status text DEFAULT 'Pending',
  invoice_date date NOT NULL,
  due_date date NOT NULL,
  description text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create payments table
CREATE TABLE IF NOT EXISTS payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  payment_number text UNIQUE NOT NULL,
  customer_id uuid REFERENCES customers(customer_id) ON DELETE CASCADE,
  invoice_id uuid REFERENCES invoices(id) ON DELETE SET NULL,
  amount numeric(10,2) NOT NULL,
  payment_method text NOT NULL,
  status text DEFAULT 'Completed',
  payment_date date NOT NULL,
  reference_number text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow read access to invoices"
  ON invoices
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow insert access to invoices"
  ON invoices
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow update access to invoices"
  ON invoices
  FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Allow read access to payments"
  ON payments
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow insert access to payments"
  ON payments
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow update access to payments"
  ON payments
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_invoices_customer_id ON invoices(customer_id);
CREATE INDEX IF NOT EXISTS idx_invoices_policy_id ON invoices(policy_id);
CREATE INDEX IF NOT EXISTS idx_invoices_status ON invoices(status);
CREATE INDEX IF NOT EXISTS idx_invoices_due_date ON invoices(due_date);

CREATE INDEX IF NOT EXISTS idx_payments_customer_id ON payments(customer_id);
CREATE INDEX IF NOT EXISTS idx_payments_invoice_id ON payments(invoice_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);
CREATE INDEX IF NOT EXISTS idx_payments_payment_date ON payments(payment_date);

-- Add constraints
ALTER TABLE invoices ADD CONSTRAINT invoices_status_check 
  CHECK (status IN ('Paid', 'Pending', 'Overdue'));

ALTER TABLE payments ADD CONSTRAINT payments_status_check 
  CHECK (status IN ('Completed', 'Pending', 'Failed'));

-- Insert mock invoices
INSERT INTO invoices (invoice_number, customer_id, policy_id, amount, status, invoice_date, due_date, description) VALUES
  ('INV-2024-001', 
   (SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1),
   (SELECT id FROM policies WHERE policy_number = 'AUTO-123456789'),
   1200.00, 'Paid', '2024-01-15', '2024-02-01', 'Auto Insurance Premium'),
  
  ('INV-2023-012',
   (SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1),
   (SELECT id FROM policies WHERE policy_number = 'HOME-987654321'),
   600.00, 'Paid', '2023-12-15', '2024-01-01', 'Homeowners Insurance Premium'),
   
  ('INV-2023-011',
   (SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1),
   (SELECT id FROM policies WHERE policy_number = 'RENT-456789123'),
   87.50, 'Paid', '2023-11-15', '2023-12-01', 'Renters Insurance Premium');

-- Insert mock payments
INSERT INTO payments (payment_number, customer_id, invoice_id, amount, payment_method, status, payment_date, reference_number) VALUES
  ('PAY-2024-001',
   (SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1),
   (SELECT id FROM invoices WHERE invoice_number = 'INV-2024-001'),
   1200.00, 'Bank Transfer', 'Completed', '2024-01-10', 'TXN-789012345'),
   
  ('PAY-2023-012',
   (SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1),
   (SELECT id FROM invoices WHERE invoice_number = 'INV-2023-012'),
   600.00, 'Credit Card', 'Completed', '2023-12-10', 'TXN-678901234'),
   
  ('PAY-2023-011',
   (SELECT customer_id FROM customers WHERE email = 'john.smith@email.com' LIMIT 1),
   (SELECT id FROM invoices WHERE invoice_number = 'INV-2023-011'),
   87.50, 'Bank Transfer', 'Completed', '2023-11-10', 'TXN-567890123');