/*
# Create event enquiries table

1. New Tables
- `enquiries`: submissions from the event enquiry form on the venue and mall pages.
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - person making the enquiry
  - `phone` (text, not null) - callback number
  - `email` (text, optional)
  - `event_type` (text, not null) - wedding, reception, birthday, corporate, other
  - `event_date` (date, optional) - requested function date
  - `guests` (integer, optional) - expected headcount
  - `message` (text, optional) - free-text details
  - `source` (text, not null, default 'venue') - which page sent it ('venue' or 'mall')
  - `created_at` (timestamptz, not null, default now())

2. Security
- RLS enabled on `enquiries`.
- INSERT allowed for `anon, authenticated` (public enquiry form, no sign-in in this app).
- No SELECT, UPDATE or DELETE policies: submissions cannot be read back through the
  public Data API, which keeps visitors' phone numbers private. The business owner
  reads enquiries via the Supabase dashboard (service_role bypasses RLS).

3. Grants
- `INSERT` granted to `anon, authenticated` only - the minimum the form needs.
*/
CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  event_type text NOT NULL,
  event_date date,
  guests integer,
  message text,
  source text NOT NULL DEFAULT 'venue',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit an enquiry" ON enquiries;
CREATE POLICY "Anyone can submit an enquiry"
ON enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);