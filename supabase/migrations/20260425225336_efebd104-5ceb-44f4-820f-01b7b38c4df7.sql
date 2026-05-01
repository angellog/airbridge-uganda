CREATE TABLE public.ai_consultant_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  cargo_type text,
  route text,
  urgency text DEFAULT 'soon',
  conversation_summary text,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE public.ai_consultant_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit AI consultant leads"
ON public.ai_consultant_leads
FOR INSERT
TO public
WITH CHECK (
  length(trim(name)) BETWEEN 2 AND 120
  AND length(trim(phone)) BETWEEN 7 AND 30
  AND (email IS NULL OR length(trim(email)) <= 255)
  AND (cargo_type IS NULL OR length(trim(cargo_type)) <= 120)
  AND (route IS NULL OR length(trim(route)) <= 160)
  AND (urgency IS NULL OR urgency IN ('today', 'this_week', 'soon', 'planning'))
  AND (conversation_summary IS NULL OR length(trim(conversation_summary)) <= 2000)
  AND status = 'new'
);

CREATE POLICY "Admins can manage AI consultant leads"
ON public.ai_consultant_leads
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER update_ai_consultant_leads_updated_at
BEFORE UPDATE ON public.ai_consultant_leads
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_ai_consultant_leads_status_created_at
ON public.ai_consultant_leads (status, created_at DESC);