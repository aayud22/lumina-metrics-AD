-- =============================================
-- LUMINA METRICS - FULL DATABASE SCHEMA
-- Run this in Supabase SQL Editor
-- =============================================

-- =============================================
-- 1. PROJECTS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in-progress', 'completed')),
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  progress INT DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  due_date TEXT,
  column_id TEXT NOT NULL DEFAULT 'pending',
  owner_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- 2. PROJECT ASSIGNEES (junction table)
-- =============================================
CREATE TABLE IF NOT EXISTS project_assignees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  assignee_name TEXT NOT NULL,
  assignee_initials TEXT NOT NULL,
  assignee_avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- 3. PROJECT MILESTONES
-- =============================================
CREATE TABLE IF NOT EXISTS project_milestones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  start_date TEXT,
  due_date TEXT,
  end_date TEXT,
  status TEXT DEFAULT 'BACKLOG' CHECK (status IN ('BACKLOG', 'IN PROGRESS', 'COMPLETED')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- 4. TEAM MEMBERS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS team_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  title TEXT,
  role TEXT NOT NULL DEFAULT 'EDITOR' CHECK (role IN ('ADMIN', 'EDITOR', 'VIEWER')),
  status TEXT DEFAULT 'Offline' CHECK (status IN ('Online', 'Away', 'Offline')),
  status_context TEXT,
  avatar_url TEXT,
  initials TEXT NOT NULL,
  account_status TEXT DEFAULT 'active' CHECK (account_status IN ('active', 'pending', 'deactivated')),
  last_active_date TIMESTAMPTZ DEFAULT NOW(),
  owner_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- 5. TEAM ACTIVITY
-- =============================================
CREATE TABLE IF NOT EXISTS team_activity (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('user_added', 'permissions_updated', 'security_rotated', 'account_deactivated')),
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  target TEXT,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  owner_id UUID REFERENCES auth.users(id) ON DELETE SET NULL
);

-- =============================================
-- 6. SUBSCRIPTIONS / BILLING
-- =============================================
CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  tier TEXT NOT NULL DEFAULT 'FREE' CHECK (tier IN ('FREE', 'PRO', 'ENTERPRISE')),
  name TEXT NOT NULL DEFAULT 'Free Plan',
  price NUMERIC(10,2) DEFAULT 0,
  interval TEXT DEFAULT 'mo' CHECK (interval IN ('mo', 'yr')),
  next_billing_date TIMESTAMPTZ,
  seats_included INT DEFAULT 1,
  api_credits INT DEFAULT 1000,
  storage_gb INT DEFAULT 5,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS usage_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  api_calls INT DEFAULT 0,
  api_limit INT DEFAULT 1000,
  seats_used INT DEFAULT 1,
  seats_limit INT DEFAULT 1,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS payment_methods (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  type TEXT DEFAULT 'card' CHECK (type IN ('card', 'bank', 'paypal')),
  last4 TEXT,
  expiry_month INT,
  expiry_year INT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  invoice_number TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PAID', 'REFUNDED', 'PENDING')),
  amount NUMERIC(10,2) NOT NULL,
  billing_date TIMESTAMPTZ DEFAULT NOW(),
  download_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- 7. NOTIFICATIONS
-- =============================================
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- 8. API KEYS
-- =============================================
CREATE TABLE IF NOT EXISTS api_keys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  key_prefix TEXT NOT NULL,
  key_hash TEXT NOT NULL,
  last_used TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- 9. ANALYTICS EVENTS (for real-time tracking)
-- =============================================
CREATE TABLE IF NOT EXISTS analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  page_url TEXT NOT NULL,
  visitors INT DEFAULT 0,
  avg_time_seconds INT DEFAULT 0,
  goal_completion NUMERIC(5,2) DEFAULT 0,
  device_type TEXT DEFAULT 'desktop' CHECK (device_type IN ('desktop', 'mobile', 'tablet')),
  recorded_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- ENABLE ROW LEVEL SECURITY
-- =============================================
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_assignees ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_activity ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE usage_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_methods ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

-- =============================================
-- RLS POLICIES
-- =============================================

-- Projects: authenticated users can read all, owner can modify
CREATE POLICY "Authenticated users can view projects" ON projects
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Users can insert projects" ON projects
  FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Users can update own projects" ON projects
  FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "Users can delete own projects" ON projects
  FOR DELETE USING (auth.uid() = owner_id);

-- Project Assignees
CREATE POLICY "Authenticated users can view assignees" ON project_assignees
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Users can manage assignees" ON project_assignees
  FOR ALL USING (auth.role() = 'authenticated');

-- Project Milestones
CREATE POLICY "Authenticated users can view milestones" ON project_milestones
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Users can manage milestones" ON project_milestones
  FOR ALL USING (auth.role() = 'authenticated');

-- Team Members
CREATE POLICY "Authenticated users can view team" ON team_members
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Users can insert team members" ON team_members
  FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Users can update team members" ON team_members
  FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "Users can delete team members" ON team_members
  FOR DELETE USING (auth.uid() = owner_id);

-- Team Activity
CREATE POLICY "Authenticated users can view activity" ON team_activity
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Users can insert activity" ON team_activity
  FOR INSERT WITH CHECK (auth.uid() = owner_id);

-- Subscriptions
CREATE POLICY "Authenticated users can view subscriptions" ON subscriptions
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Users can insert own subscription" ON subscriptions
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own subscription" ON subscriptions
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own subscription" ON subscriptions
  FOR DELETE USING (auth.uid() = user_id);

-- Usage Metrics
CREATE POLICY "Users can view own usage" ON usage_metrics
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own usage" ON usage_metrics
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own usage" ON usage_metrics
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own usage" ON usage_metrics
  FOR DELETE USING (auth.uid() = user_id);

-- Payment Methods
CREATE POLICY "Users can view own payment methods" ON payment_methods
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own payment methods" ON payment_methods
  FOR ALL USING (auth.uid() = user_id);

-- Invoices
CREATE POLICY "Authenticated users can view invoices" ON invoices
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Users can insert own invoices" ON invoices
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Notifications
CREATE POLICY "Users can view own notifications" ON notifications
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own notifications" ON notifications
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own notifications" ON notifications
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own notifications" ON notifications
  FOR DELETE USING (auth.uid() = user_id);

-- API Keys
CREATE POLICY "Users can view own api keys" ON api_keys
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own api keys" ON api_keys
  FOR ALL USING (auth.uid() = user_id);

-- Analytics Events
CREATE POLICY "Authenticated users can view analytics" ON analytics_events
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can insert analytics" ON analytics_events
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- =============================================
-- SEED DATA - Projects
-- =============================================
INSERT INTO projects (id, name, description, status, priority, progress, due_date, column_id, owner_id) VALUES
  ('proj-1', 'Redesign Landing Page', 'Complete visual overhaul of the main marketing site to improve conversions.', 'in-progress', 'high', 65, 'Oct 24', 'in-progress', NULL),
  ('proj-2', 'Stripe API Integration', 'Backend integration to support new enterprise subscription plans.', 'completed', 'medium', 100, 'Sep 12', 'completed', NULL),
  ('proj-3', 'User Authentication V2', 'Migrating to OAuth2 and implementing passkey support.', 'in-progress', 'urgent', 30, 'Nov 05', 'in-progress', NULL),
  ('proj-4', 'Mobile App Wireframes', 'Initial design phases for the iOS and Android companion app.', 'pending', 'low', 0, NULL, 'pending', NULL),
  ('proj-5', 'Q4 Marketing Campaign', 'Holiday promotional material and ad spend allocation.', 'pending', 'medium', 10, 'Dec 01', 'pending', NULL)
ON CONFLICT (id) DO NOTHING;

-- =============================================
-- SEED DATA - Project Assignees
-- =============================================
INSERT INTO project_assignees (project_id, assignee_name, assignee_initials, assignee_avatar_url) VALUES
  ('proj-1', 'Alex Reyes', 'AR', NULL),
  ('proj-1', 'Jane Doe', 'JD', NULL),
  ('proj-1', 'Mike Kramer', 'MK', NULL),
  ('proj-2', 'Jane Doe', 'JD', NULL),
  ('proj-2', 'Tom Smith', 'TS', NULL),
  ('proj-3', 'Mike Kramer', 'MK', NULL),
  ('proj-4', 'Alex Reyes', 'AR', NULL),
  ('proj-4', 'Tom Smith', 'TS', NULL),
  ('proj-5', 'Jane Doe', 'JD', NULL);

-- =============================================
-- SEED DATA - Team Members
-- =============================================
INSERT INTO team_members (name, title, role, status, status_context, avatar_url, initials, account_status, last_active_date, owner_id) VALUES
  ('Sarah Chen', 'Lead Product Designer', 'ADMIN', 'Online', 'Last active 2m ago', 'https://i.pravatar.cc/150?u=sarah', 'SC', 'active', NOW() - INTERVAL '2 minutes', NULL),
  ('Marcus Thompson', 'Senior Frontend Engineer', 'EDITOR', 'Away', 'In a meeting', 'https://i.pravatar.cc/150?u=marcus', 'MT', 'active', NOW() - INTERVAL '1 hour', NULL),
  ('Leila Jaffery', 'Project Manager', 'EDITOR', 'Online', 'Active in #project-omega', 'https://i.pravatar.cc/150?u=leila', 'LJ', 'active', NOW(), NULL),
  ('Jordan Smith', 'Backend Architect', 'VIEWER', 'Offline', 'Last active 4h ago', 'https://i.pravatar.cc/150?u=jordan', 'JS', 'active', NOW() - INTERVAL '4 hours', NULL),
  ('Emily Davis', 'UX Researcher', 'VIEWER', 'Offline', 'Invite sent 2 days ago', NULL, 'ED', 'pending', NOW() - INTERVAL '2 days', NULL),
  ('Michael Chang', 'Data Analyst', 'EDITOR', 'Offline', 'Invite sent 5 days ago', NULL, 'MC', 'pending', NOW() - INTERVAL '5 days', NULL),
  ('Anna Williams', 'Former QA Lead', 'VIEWER', 'Offline', 'Deactivated on Jan 15', NULL, 'AW', 'deactivated', '2026-01-15T00:00:00Z', NULL);

-- =============================================
-- SEED DATA - Team Activity
-- =============================================
INSERT INTO team_activity (type, actor, action, target, timestamp, owner_id) VALUES
  ('user_added', 'Sarah Chen', 'added', 'Liam Vance to Design Team', NOW() - INTERVAL '12 minutes', NULL),
  ('permissions_updated', 'Marcus Thompson', 'updated permissions for', 'Project Alpha', NOW() - INTERVAL '1 hour', NULL),
  ('security_rotated', 'System', 'rotated security keys for', '4 members', NOW() - INTERVAL '3 hours', NULL),
  ('account_deactivated', 'Alex Rivera', 'deactivated', 'Guest Account #402', NOW() - INTERVAL '1 day', NULL);

-- =============================================
-- SEED DATA - Subscriptions (default for all users)
-- =============================================
-- Note: This will be inserted per-user via trigger or app logic

-- =============================================
-- SEED DATA - Invoices
-- =============================================
INSERT INTO invoices (user_id, invoice_number, status, amount, billing_date) VALUES
  (NULL, 'INV-2023-009', 'PAID', 499, '2023-09-12T00:00:00Z'),
  (NULL, 'INV-2023-008', 'PAID', 499, '2023-08-12T00:00:00Z'),
  (NULL, 'INV-2023-007', 'PAID', 499, '2023-07-12T00:00:00Z'),
  (NULL, 'INV-2023-006', 'REFUNDED', -499, '2023-06-25T00:00:00Z');

-- =============================================
-- SEED DATA - Notifications
-- =============================================
INSERT INTO notifications (user_id, title, message, read) VALUES
  (NULL, 'New User Registered', 'Alice Johnson just signed up.', FALSE),
  (NULL, 'Project Completed', 'The Stripe API Integration is marked as completed.', FALSE),
  (NULL, 'Server Alert', 'High CPU usage detected on Node 3.', TRUE);

-- =============================================
-- SEED DATA - Analytics Events
-- =============================================
INSERT INTO analytics_events (page_url, visitors, avg_time_seconds, goal_completion, device_type, recorded_at) VALUES
  ('/dashboard/analytics/overview', 42904, 312, 85, 'desktop', NOW()),
  ('/products/enterprise-plan', 31042, 225, 62, 'desktop', NOW()),
  ('/features/collaboration-tools', 28109, 242, 45, 'mobile', NOW()),
  ('/blog/ai-future-of-analytics', 19450, 382, 30, 'desktop', NOW()),
  ('/pricing', 15230, 180, 55, 'mobile', NOW()),
  ('/about', 12100, 120, 20, 'tablet', NOW()),
  ('/contact', 8900, 90, 15, 'desktop', NOW()),
  ('/support', 7600, 240, 40, 'mobile', NOW()),
  ('/docs/getting-started', 6500, 360, 70, 'desktop', NOW()),
  ('/api/webhooks', 5200, 200, 50, 'desktop', NOW());
