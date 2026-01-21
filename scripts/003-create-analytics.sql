-- Analytics Events Table
-- Simple, flexible table to track user interactions without disturbing core tables

CREATE TABLE IF NOT EXISTS analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  event_name TEXT NOT NULL, -- e.g., 'lesson_completed', 'vault_download', 'ai_consultation'
  event_data JSONB DEFAULT '{}'::jsonb, -- Flexible tracking data (e.g., lesson_id, doc_title)
  path_name TEXT, -- The URL path where event happened
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster querying by event type and time
CREATE INDEX IF NOT EXISTS idx_analytics_events_user ON analytics_events(user_id);
CREATE INDEX IF NOT EXISTS idx_analytics_events_name ON analytics_events(event_name);
CREATE INDEX IF NOT EXISTS idx_analytics_events_date ON analytics_events(created_at);

-- RLS
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

-- Policy: Users can insert their own events
CREATE POLICY "Users can log own events" ON analytics_events
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Policy: Users cannot view others' events (Admin only usually, but for now restricted)
-- Only inserting is critical for the frontend. Viewing is for backend dashboards.
