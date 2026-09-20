-- Migration B: moderator RLS on all lead tables, agent self-service RLS

-- ============================================================
-- 1. MODERATOR RLS ON quote_requests
-- ============================================================
-- Drop admin-only policy, replace with admin+moderator
DROP POLICY IF EXISTS "Admins can manage quotes" ON public.quote_requests;

CREATE POLICY "Admins and moderators can manage quotes"
ON public.quote_requests FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'))
WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'));

-- Authenticated users can view their own quotes (by email match)
CREATE POLICY "Users can view their own quotes"
ON public.quote_requests FOR SELECT
TO authenticated
USING (email = auth.email());

-- ============================================================
-- 2. MODERATOR RLS ON agent_inquiries
-- ============================================================
DROP POLICY IF EXISTS "Admins can manage all inquiries" ON public.agent_inquiries;

CREATE POLICY "Admins and moderators can manage inquiries"
ON public.agent_inquiries FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'))
WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'));

-- Agent owners can UPDATE status on inquiries for their own agent profile
-- (only to 'contacted' — means they responded)
CREATE POLICY "Agents can update inquiry status for their profile"
ON public.agent_inquiries FOR UPDATE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.clearing_agents
    WHERE id = agent_inquiries.agent_id AND user_id = auth.uid()
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.clearing_agents
    WHERE id = agent_inquiries.agent_id AND user_id = auth.uid()
  )
  AND status IN ('contacted', 'quoted', 'won', 'lost')
);

-- ============================================================
-- 3. MODERATOR RLS ON ai_consultant_leads
-- ============================================================
DROP POLICY IF EXISTS "Admins can manage AI consultant leads" ON public.ai_consultant_leads;

CREATE POLICY "Admins and moderators can manage AI leads"
ON public.ai_consultant_leads FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'))
WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'));

-- ============================================================
-- 4. MODERATOR RLS ON package_offers
-- ============================================================
DROP POLICY IF EXISTS "Admins can manage package offers" ON public.package_offers;

CREATE POLICY "Admins and moderators can manage package offers"
ON public.package_offers FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'))
WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'));

-- ============================================================
-- 5. MODERATOR RLS ON clearing_agents (admin actions)
-- ============================================================
-- Drop admin-only policies, replace with admin+moderator
DROP POLICY IF EXISTS "Admins can view all agents" ON public.clearing_agents;
DROP POLICY IF EXISTS "Admins can update agents" ON public.clearing_agents;
DROP POLICY IF EXISTS "Admins can delete agents" ON public.clearing_agents;

CREATE POLICY "Admins and moderators can view all agents"
ON public.clearing_agents FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'));

CREATE POLICY "Admins and moderators can update agents"
ON public.clearing_agents FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'))
WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'));

CREATE POLICY "Admins and moderators can delete agents"
ON public.clearing_agents FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'));

-- ============================================================
-- 6. AGENT SELF-SERVICE: UPDATE own clearing_agents row
-- ============================================================
-- Agents can UPDATE their own profile but NOT sensitive columns
-- Uses a restricted update — they can only edit business fields
CREATE POLICY "Agents can update own profile"
ON public.clearing_agents FOR UPDATE
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (
  user_id = auth.uid()
);

-- SECURITY DEFINER function to safely update own agent profile
-- Strips out columns the agent is NOT allowed to touch
CREATE OR REPLACE FUNCTION public.update_own_agent_profile()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Force-keep protected columns at their OLD values
  NEW.is_verified := OLD.is_verified;
  NEW.is_featured := OLD.is_featured;
  NEW.featured_until := OLD.featured_until;
  NEW.airbridge_partner := OLD.airbridge_partner;
  NEW.rating := OLD.rating;
  NEW.upvotes := OLD.upvotes;
  NEW.downvotes := OLD.downvotes;
  NEW.profile_views := OLD.profile_views;
  NEW.user_id := OLD.user_id;

  -- When any field is edited, require re-verification
  IF NEW IS DISTINCT FROM OLD THEN
    NEW.is_verified := false;
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER enforce_agent_profile_restrictions
  BEFORE UPDATE ON public.clearing_agents
  FOR EACH ROW
  WHEN (auth.uid() IS NOT NULL AND OLD.user_id = auth.uid())
  EXECUTE FUNCTION public.update_own_agent_profile();

-- ============================================================
-- 7. MODERATOR RLS ON profile_claims
-- ============================================================
DROP POLICY IF EXISTS "Admins can manage claims" ON public.profile_claims;

CREATE POLICY "Admins and moderators can manage claims"
ON public.profile_claims FOR ALL
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'));

-- ============================================================
-- 8. MODERATOR RLS ON lead_notes (already handled in Migration A
--    with combined admin+moderator policy, but let's ensure
--    agents can also insert notes on their own inquiries)
-- ============================================================
CREATE POLICY "Agents can add notes on their own inquiries"
ON public.lead_notes FOR INSERT
TO authenticated
WITH CHECK (
  lead_type = 'agent_inquiry'
  AND EXISTS (
    SELECT 1 FROM public.clearing_agents ca
    JOIN public.agent_inquiries ai ON ai.agent_id = ca.id
    WHERE ai.id = lead_id AND ca.user_id = auth.uid()
  )
);

CREATE POLICY "Agents can read notes on their own inquiries"
ON public.lead_notes FOR SELECT
TO authenticated
USING (
  lead_type = 'agent_inquiry'
  AND EXISTS (
    SELECT 1 FROM public.clearing_agents ca
    JOIN public.agent_inquiries ai ON ai.agent_id = ca.id
    WHERE ai.id = lead_notes.lead_id AND ca.user_id = auth.uid()
  )
);

-- ============================================================
-- 9. MODERATOR role visibility in user_roles
-- ============================================================
-- Drop existing self-view-only policy, replace with broader read
DROP POLICY IF EXISTS "Users can view their own roles" ON public.user_roles;

CREATE POLICY "Users can view their own roles"
ON public.user_roles FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Allow admins to view all roles (for assign dropdown)
CREATE POLICY "Admins can view all roles"
ON public.user_roles FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'));

-- Allow admins to insert roles
CREATE POLICY "Admins can insert roles"
ON public.user_roles FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'));
