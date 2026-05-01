-- Profile claims table for agents to claim their listings
CREATE TABLE public.profile_claims (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id UUID NOT NULL REFERENCES public.clearing_agents(id) ON DELETE CASCADE,
  claimed_by UUID NOT NULL,
  status TEXT DEFAULT 'pending',
  claim_proof TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Agent inquiries table for lead capture
CREATE TABLE public.agent_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id UUID NOT NULL REFERENCES public.clearing_agents(id) ON DELETE CASCADE,
  user_id UUID,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  cargo_type TEXT,
  weight_kg NUMERIC,
  origin TEXT,
  destination TEXT,
  message TEXT,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add new columns to clearing_agents
ALTER TABLE public.clearing_agents ADD COLUMN is_featured BOOLEAN DEFAULT false;
ALTER TABLE public.clearing_agents ADD COLUMN featured_until TIMESTAMP WITH TIME ZONE;
ALTER TABLE public.clearing_agents ADD COLUMN airbridge_partner BOOLEAN DEFAULT false;
ALTER TABLE public.clearing_agents ADD COLUMN profile_views INTEGER DEFAULT 0;
ALTER TABLE public.clearing_agents ADD COLUMN slug TEXT UNIQUE;

-- Enable RLS on new tables
ALTER TABLE public.profile_claims ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agent_inquiries ENABLE ROW LEVEL SECURITY;

-- RLS policies for profile_claims
CREATE POLICY "Anyone can view approved claims" ON public.profile_claims
  FOR SELECT USING (status = 'approved');

CREATE POLICY "Users can view their own claims" ON public.profile_claims
  FOR SELECT USING (auth.uid() = claimed_by);

CREATE POLICY "Authenticated users can create claims" ON public.profile_claims
  FOR INSERT WITH CHECK (auth.uid() = claimed_by);

CREATE POLICY "Admins can manage claims" ON public.profile_claims
  FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS policies for agent_inquiries
CREATE POLICY "Anyone can submit inquiries" ON public.agent_inquiries
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can view their own inquiries" ON public.agent_inquiries
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Agents can view inquiries for their profile" ON public.agent_inquiries
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.clearing_agents 
      WHERE id = agent_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage all inquiries" ON public.agent_inquiries
  FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- Create index for slug lookups
CREATE INDEX idx_clearing_agents_slug ON public.clearing_agents(slug);

-- Create index for featured agents
CREATE INDEX idx_clearing_agents_featured ON public.clearing_agents(is_featured, featured_until);

-- Function to generate slug from company name
CREATE OR REPLACE FUNCTION public.generate_agent_slug()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.slug IS NULL THEN
    NEW.slug := lower(regexp_replace(NEW.company_name, '[^a-zA-Z0-9]+', '-', 'g'));
    -- Ensure uniqueness by appending id if needed
    IF EXISTS (SELECT 1 FROM public.clearing_agents WHERE slug = NEW.slug AND id != NEW.id) THEN
      NEW.slug := NEW.slug || '-' || substring(NEW.id::text, 1, 8);
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Trigger to auto-generate slugs
CREATE TRIGGER set_agent_slug
  BEFORE INSERT OR UPDATE ON public.clearing_agents
  FOR EACH ROW
  EXECUTE FUNCTION public.generate_agent_slug();

-- Generate slugs for existing agents
UPDATE public.clearing_agents SET slug = NULL WHERE slug IS NULL;