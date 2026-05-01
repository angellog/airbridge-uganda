-- Create function to increment profile views
CREATE OR REPLACE FUNCTION public.increment_profile_views(agent_slug TEXT)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE clearing_agents 
  SET profile_views = profile_views + 1 
  WHERE slug = agent_slug;
END;
$$;