/*
  # Initial Database Schema for Automation & Intelligence Platform

  1. New Tables
    - `users` - User profiles with role-based access
    - `automation_services` - Bookable automation services
    - `workflows` - One-click deployable workflows
    - `digital_assets` - Marketplace downloadable assets
    - `ai_agents` - Intelligent task automation agents
    - `affiliate_links` - Tracked affiliate campaign links
    - `decision_guides` - Interactive decision tree guides
    - `productivity_tools` - Available utility tools
    - `events` - System event log for cross-module communication

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own data
    - Add policies for public read access where appropriate

  3. Indexes
    - Add performance indexes for frequently queried columns
*/

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users/Profiles table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text,
  avatar_url text,
  role text DEFAULT 'user' CHECK (role IN ('owner', 'user')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Automation Services
CREATE TABLE IF NOT EXISTS automation_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  price_cents integer DEFAULT 0,
  duration_minutes integer DEFAULT 30,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Workflows
CREATE TABLE IF NOT EXISTS workflows (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  description text NOT NULL,
  config jsonb NOT NULL DEFAULT '{}',
  published boolean DEFAULT false,
  price_cents integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Digital Assets
CREATE TABLE IF NOT EXISTS digital_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  slug text UNIQUE NOT NULL,
  price_cents integer DEFAULT 0,
  file_path text,
  file_size bigint,
  download_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- AI Agents
CREATE TABLE IF NOT EXISTS ai_agents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  description text NOT NULL,
  prompt text NOT NULL,
  tools jsonb DEFAULT '[]',
  requires_api_key boolean DEFAULT true,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Affiliate Links
CREATE TABLE IF NOT EXISTS affiliate_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  code text UNIQUE NOT NULL,
  target_url text NOT NULL,
  title text NOT NULL,
  description text,
  click_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Decision Guides
CREATE TABLE IF NOT EXISTS decision_guides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  slug text UNIQUE NOT NULL,
  tree jsonb NOT NULL DEFAULT '{}',
  view_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Productivity Tools
CREATE TABLE IF NOT EXISTS productivity_tools (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Events (for cross-module communication)
CREATE TABLE IF NOT EXISTS events (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  event_type text NOT NULL,
  payload jsonb NOT NULL DEFAULT '{}',
  user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  processed boolean DEFAULT false
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE automation_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflows ENABLE ROW LEVEL SECURITY;
ALTER TABLE digital_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE affiliate_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE decision_guides ENABLE ROW LEVEL SECURITY;
ALTER TABLE productivity_tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users
CREATE POLICY "Users can read own profile"
  ON users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON users
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- RLS Policies for automation_services
CREATE POLICY "Users can read all services"
  ON automation_services
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can manage own services"
  ON automation_services
  FOR ALL
  TO authenticated
  USING (auth.uid() = owner_id);

-- RLS Policies for workflows
CREATE POLICY "Users can read published workflows"
  ON workflows
  FOR SELECT
  TO authenticated
  USING (published = true OR auth.uid() = owner_id);

CREATE POLICY "Users can manage own workflows"
  ON workflows
  FOR ALL
  TO authenticated
  USING (auth.uid() = owner_id);

-- RLS Policies for digital_assets
CREATE POLICY "Users can read all assets"
  ON digital_assets
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can manage own assets"
  ON digital_assets
  FOR ALL
  TO authenticated
  USING (auth.uid() = owner_id);

-- RLS Policies for ai_agents
CREATE POLICY "Users can read all agents"
  ON ai_agents
  FOR SELECT
  TO authenticated
  USING (active = true OR auth.uid() = owner_id);

CREATE POLICY "Users can manage own agents"
  ON ai_agents
  FOR ALL
  TO authenticated
  USING (auth.uid() = owner_id);

-- RLS Policies for affiliate_links
CREATE POLICY "Users can read own affiliate links"
  ON affiliate_links
  FOR SELECT
  TO authenticated
  USING (auth.uid() = owner_id);

CREATE POLICY "Users can manage own affiliate links"
  ON affiliate_links
  FOR ALL
  TO authenticated
  USING (auth.uid() = owner_id);

-- RLS Policies for decision_guides
CREATE POLICY "Users can read all guides"
  ON decision_guides
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can manage own guides"
  ON decision_guides
  FOR ALL
  TO authenticated
  USING (auth.uid() = owner_id);

-- RLS Policies for productivity_tools
CREATE POLICY "Users can read active tools"
  ON productivity_tools
  FOR SELECT
  TO authenticated
  USING (active = true);

-- RLS Policies for events
CREATE POLICY "Users can read own events"
  ON events
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can insert events"
  ON events
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_automation_services_owner ON automation_services(owner_id);
CREATE INDEX IF NOT EXISTS idx_automation_services_active ON automation_services(active);
CREATE INDEX IF NOT EXISTS idx_workflows_owner ON workflows(owner_id);
CREATE INDEX IF NOT EXISTS idx_workflows_published ON workflows(published);
CREATE INDEX IF NOT EXISTS idx_digital_assets_owner ON digital_assets(owner_id);
CREATE INDEX IF NOT EXISTS idx_digital_assets_slug ON digital_assets(slug);
CREATE INDEX IF NOT EXISTS idx_ai_agents_owner ON ai_agents(owner_id);
CREATE INDEX IF NOT EXISTS idx_ai_agents_active ON ai_agents(active);
CREATE INDEX IF NOT EXISTS idx_affiliate_links_owner ON affiliate_links(owner_id);
CREATE INDEX IF NOT EXISTS idx_affiliate_links_code ON affiliate_links(code);
CREATE INDEX IF NOT EXISTS idx_decision_guides_owner ON decision_guides(owner_id);
CREATE INDEX IF NOT EXISTS idx_decision_guides_slug ON decision_guides(slug);
CREATE INDEX IF NOT EXISTS idx_events_type ON events(event_type);
CREATE INDEX IF NOT EXISTS idx_events_user ON events(user_id);
CREATE INDEX IF NOT EXISTS idx_events_processed ON events(processed);

-- Function to automatically create user profile
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, avatar_url)
  VALUES (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create user profile on signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add updated_at triggers to all tables
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_automation_services_updated_at BEFORE UPDATE ON automation_services FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_workflows_updated_at BEFORE UPDATE ON workflows FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_digital_assets_updated_at BEFORE UPDATE ON digital_assets FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_ai_agents_updated_at BEFORE UPDATE ON ai_agents FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_affiliate_links_updated_at BEFORE UPDATE ON affiliate_links FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_decision_guides_updated_at BEFORE UPDATE ON decision_guides FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();