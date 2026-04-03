/*
  # Create users and roles tables

  1. New Tables
    - `user_roles`
      - `id` (uuid, primary key)
      - `name` (text, unique) - role name like 'policy_admin', 'claims_adjuster', etc.
      - `display_name` (text) - human readable name
      - `description` (text) - role description
      - `permissions` (jsonb) - role permissions
      - `created_at` (timestamp)
    
    - `app_users`
      - `id` (uuid, primary key)
      - `name` (text)
      - `email` (text, unique)
      - `role_id` (uuid, foreign key to user_roles)
      - `avatar` (text, nullable) - avatar URL
      - `is_active` (boolean, default true)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users
*/

-- Create user_roles table
CREATE TABLE IF NOT EXISTS user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  display_name text NOT NULL,
  description text,
  permissions jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Create app_users table
CREATE TABLE IF NOT EXISTS app_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  role_id uuid REFERENCES user_roles(id) ON DELETE RESTRICT,
  avatar text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE app_users ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow read access to user_roles"
  ON user_roles
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow read access to app_users"
  ON app_users
  FOR SELECT
  TO authenticated
  USING (true);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_app_users_email ON app_users(email);
CREATE INDEX IF NOT EXISTS idx_app_users_role_id ON app_users(role_id);

-- Insert default roles
INSERT INTO user_roles (name, display_name, description, permissions) VALUES
  ('policy_admin', 'Policy Administrator', 'Manages insurance policies and endorsements', '["policies:read", "policies:write", "customers:read", "customers:write"]'::jsonb),
  ('claims_adjuster', 'Claims Adjuster', 'Handles claim investigations and settlements', '["claims:read", "claims:write", "customers:read", "policies:read"]'::jsonb),
  ('billing_admin', 'Billing Administrator', 'Manages billing and payment processing', '["billing:read", "billing:write", "customers:read", "policies:read"]'::jsonb),
  ('super_admin', 'Super Administrator', 'Full system access and administration', '["*"]'::jsonb);

-- Insert mock users
INSERT INTO app_users (name, email, role_id) VALUES
  ('Sarah Johnson', 'sarah@insurance.com', (SELECT id FROM user_roles WHERE name = 'policy_admin')),
  ('Mike Chen', 'mike@insurance.com', (SELECT id FROM user_roles WHERE name = 'claims_adjuster')),
  ('Lisa Rodriguez', 'lisa@insurance.com', (SELECT id FROM user_roles WHERE name = 'billing_admin')),
  ('Admin User', 'admin@insurance.com', (SELECT id FROM user_roles WHERE name = 'super_admin'));