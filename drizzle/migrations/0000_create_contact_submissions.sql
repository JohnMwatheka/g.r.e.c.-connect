CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT contact_submissions_name_length CHECK (char_length(btrim(name)) BETWEEN 2 AND 100),
  CONSTRAINT contact_submissions_email_length CHECK (char_length(btrim(email)) BETWEEN 5 AND 255),
  CONSTRAINT contact_submissions_subject_length CHECK (char_length(btrim(subject)) BETWEEN 3 AND 120),
  CONSTRAINT contact_submissions_message_length CHECK (char_length(btrim(message)) BETWEEN 10 AND 2000)
);
GRANT INSERT ON public.contact_submissions TO anon, authenticated;
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can submit contact messages"
  ON public.contact_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);