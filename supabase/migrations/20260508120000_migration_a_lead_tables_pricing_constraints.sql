-- Migration A: lead_notes, lead_status_history, pricing columns, status constraints, trigger

-- ============================================================
-- 1. NEW TABLE: lead_notes (polymorphic — points to any lead table)
-- ============================================================
CREATE TABLE public.lead_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL,
  lead_type TEXT NOT NULL CHECK (lead_type IN ('quote_request', 'agent_inquiry', 'ai_consultant_lead', 'package_offer')),
  note TEXT NOT NULL,
  author_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.lead_notes ENABLE ROW LEVEL SECURITY;

CREATE INDEX idx_lead_notes_lead ON public.lead_notes (lead_id, lead_type);
CREATE INDEX idx_lead_notes_created_at ON public.lead_notes (created_at DESC);

-- RLS: admin + moderator can do everything; authenticated can read
CREATE POLICY "Admins can manage lead notes"
ON public.lead_notes FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'))
WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'));

CREATE POLICY "Authenticated users can read lead notes"
ON public.lead_notes FOR SELECT
TO authenticated
USING (true);

-- ============================================================
-- 2. NEW TABLE: lead_status_history (auto-populated by trigger)
-- ============================================================
CREATE TABLE public.lead_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL,
  lead_type TEXT NOT NULL CHECK (lead_type IN ('quote_request', 'agent_inquiry', 'ai_consultant_lead', 'package_offer')),
  old_status TEXT,
  new_status TEXT NOT NULL,
  changed_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.lead_status_history ENABLE ROW LEVEL SECURITY;

CREATE INDEX idx_lead_status_history_lead ON public.lead_status_history (lead_id, lead_type);
CREATE INDEX idx_lead_status_history_created_at ON public.lead_status_history (created_at DESC);

-- RLS: admin + moderator can insert; all authenticated can read
CREATE POLICY "Admins and moderators can insert status history"
ON public.lead_status_history FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'));

CREATE POLICY "Authenticated users can read status history"
ON public.lead_status_history FOR SELECT
TO authenticated
USING (true);

-- ============================================================
-- 3. ADD PRICING & ASSIGNMENT COLUMNS
-- ============================================================

-- quote_requests: quoted_price, final_price, currency, assigned_to
ALTER TABLE public.quote_requests
  ADD COLUMN IF NOT EXISTS quoted_price NUMERIC(12,2),
  ADD COLUMN IF NOT EXISTS final_price NUMERIC(12,2),
  ADD COLUMN IF NOT EXISTS currency TEXT NOT NULL DEFAULT 'USD' CHECK (currency IN ('USD', 'UGX')),
  ADD COLUMN IF NOT EXISTS assigned_to UUID REFERENCES auth.users(id) ON DELETE SET NULL;

-- agent_inquiries: quoted_price, assigned_to
ALTER TABLE public.agent_inquiries
  ADD COLUMN IF NOT EXISTS quoted_price NUMERIC(12,2),
  ADD COLUMN IF NOT EXISTS assigned_to UUID REFERENCES auth.users(id) ON DELETE SET NULL;

-- ai_consultant_leads: quoted_price, assigned_to
ALTER TABLE public.ai_consultant_leads
  ADD COLUMN IF NOT EXISTS quoted_price NUMERIC(12,2),
  ADD COLUMN IF NOT EXISTS assigned_to UUID REFERENCES auth.users(id) ON DELETE SET NULL;

-- package_offers: sold_price, assigned_to
ALTER TABLE public.package_offers
  ADD COLUMN IF NOT EXISTS sold_price NUMERIC(12,2),
  ADD COLUMN IF NOT EXISTS assigned_to UUID REFERENCES auth.users(id) ON DELETE SET NULL;

-- ============================================================
-- 4. STATUS CHECK CONSTRAINTS
-- ============================================================

-- quote_requests: new → contacted → quoted → won / lost
ALTER TABLE public.quote_requests
  DROP CONSTRAINT IF EXISTS quote_requests_status_check;
ALTER TABLE public.quote_requests
  ADD CONSTRAINT quote_requests_status_check
  CHECK (status IN ('new', 'contacted', 'quoted', 'won', 'lost'));

-- agent_inquiries: new → contacted → quoted → won / lost
ALTER TABLE public.agent_inquiries
  DROP CONSTRAINT IF EXISTS agent_inquiries_status_check;
ALTER TABLE public.agent_inquiries
  ADD CONSTRAINT agent_inquiries_status_check
  CHECK (status IN ('new', 'contacted', 'quoted', 'won', 'lost'));

-- ai_consultant_leads: new → contacted → quoted → won / lost
ALTER TABLE public.ai_consultant_leads
  DROP CONSTRAINT IF EXISTS ai_consultant_leads_status_check;
ALTER TABLE public.ai_consultant_leads
  ADD CONSTRAINT ai_consultant_leads_status_check
  CHECK (status IN ('new', 'contacted', 'quoted', 'won', 'lost'));

-- package_offers: pending → approved → sold / rejected
ALTER TABLE public.package_offers
  DROP CONSTRAINT IF EXISTS package_offers_status_check;
ALTER TABLE public.package_offers
  ADD CONSTRAINT package_offers_status_check
  CHECK (status IN ('pending', 'approved', 'rejected', 'sold'));

-- Migrate existing data: old agent_inquiry statuses to new values
UPDATE public.agent_inquiries SET status = 'contacted' WHERE status = 'in_progress';
UPDATE public.agent_inquiries SET status = 'won' WHERE status = 'resolved';

-- ============================================================
-- 5. TRIGGER FUNCTION: log_status_change()
-- ============================================================
CREATE OR REPLACE FUNCTION public.log_status_change()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_lead_type TEXT;
BEGIN
  IF OLD.status IS DISTINCT FROM NEW.status THEN
    v_lead_type := TG_TABLE_NAME;

    INSERT INTO public.lead_status_history (lead_id, lead_type, old_status, new_status, changed_by)
    VALUES (
      NEW.id,
      -- Map table names to canonical lead_type values
      CASE v_lead_type
        WHEN 'quote_requests' THEN 'quote_request'
        WHEN 'agent_inquiries' THEN 'agent_inquiry'
        WHEN 'ai_consultant_leads' THEN 'ai_consultant_lead'
        WHEN 'package_offers' THEN 'package_offer'
        ELSE v_lead_type
      END,
      OLD.status,
      NEW.status,
      auth.uid()
    );
  END IF;

  RETURN NEW;
END;
$$;

-- Attach triggers to all 4 lead tables
CREATE TRIGGER on_quote_request_status_change
  AFTER UPDATE ON public.quote_requests
  FOR EACH ROW
  EXECUTE FUNCTION public.log_status_change();

CREATE TRIGGER on_agent_inquiry_status_change
  AFTER UPDATE ON public.agent_inquiries
  FOR EACH ROW
  EXECUTE FUNCTION public.log_status_change();

CREATE TRIGGER on_ai_consultant_lead_status_change
  AFTER UPDATE ON public.ai_consultant_leads
  FOR EACH ROW
  EXECUTE FUNCTION public.log_status_change();

CREATE TRIGGER on_package_offer_status_change
  AFTER UPDATE ON public.package_offers
  FOR EACH ROW
  EXECUTE FUNCTION public.log_status_change();

-- ============================================================
-- 6. INDEXES for new columns
-- ============================================================
CREATE INDEX idx_quote_requests_assigned_to ON public.quote_requests(assigned_to);
CREATE INDEX idx_agent_inquiries_assigned_to ON public.agent_inquiries(assigned_to);
CREATE INDEX idx_ai_consultant_leads_assigned_to ON public.ai_consultant_leads(assigned_to);
CREATE INDEX idx_package_offers_assigned_to ON public.package_offers(assigned_to);
CREATE INDEX idx_quote_requests_status ON public.quote_requests(status);
CREATE INDEX idx_agent_inquiries_status ON public.agent_inquiries(status);
