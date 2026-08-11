-- =============================================
-- CLEAN UP LEGACY PLACEHOLDER BILLING DATA
-- =============================================
-- Run once in the Supabase SQL Editor.
--
-- The old `src/app/api/billing/route.ts` used a "get or create" pattern that
-- inserted mock rows (Enterprise Growth @ $499, usage metrics, card 4242) for
-- real users who had no data yet. That code has been removed, and the Billing
-- API is now self-healing: it detects that legacy signature and purges those
-- rows automatically. Running this script once will:
--
--   1. Grant users the missing DELETE policies (also added to schema.sql) so
--      the self-healing cleanup can remove rows through the app.
--   2. Delete any leftover placeholder billing rows that are still in the DB.
--
-- Idempotent: safe to run multiple times.

-- ---- 1. RLS DELETE policies (required for the self-healing cleanup) ----
DROP POLICY IF EXISTS "Users can delete own subscription" ON subscriptions;
CREATE POLICY "Users can delete own subscription" ON subscriptions
  FOR DELETE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own usage" ON usage_metrics;
CREATE POLICY "Users can delete own usage" ON usage_metrics
  FOR DELETE USING (auth.uid() = user_id);

-- ---- 2. Delete legacy placeholder rows ----
-- Every account carrying the placeholder "Enterprise Growth" plan (the exact
-- signature the old code wrote) had its usage + payment rows auto-created
-- alongside it, so remove all of them together.

-- Usage metrics belonging to placeholder-plan accounts
DELETE FROM usage_metrics
WHERE user_id IN (
  SELECT user_id
  FROM subscriptions
  WHERE name = 'Enterprise Growth'
    AND price = 499
    AND interval = 'mo'
    AND seats_included = 50
    AND api_credits = 1000000
    AND storage_gb = 500
);

-- Payment methods belonging to placeholder-plan accounts
DELETE FROM payment_methods
WHERE user_id IN (
  SELECT user_id
  FROM subscriptions
  WHERE name = 'Enterprise Growth'
    AND price = 499
    AND interval = 'mo'
    AND seats_included = 50
    AND api_credits = 1000000
    AND storage_gb = 500
);

-- The placeholder subscriptions themselves
DELETE FROM subscriptions
WHERE name = 'Enterprise Growth'
  AND price = 499
  AND interval = 'mo'
  AND seats_included = 50
  AND api_credits = 1000000
  AND storage_gb = 500;
