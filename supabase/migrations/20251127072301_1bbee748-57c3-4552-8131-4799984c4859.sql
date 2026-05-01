-- Add enhanced profile fields to clearing_agents
ALTER TABLE public.clearing_agents 
ADD COLUMN services_description TEXT,
ADD COLUMN company_profile TEXT,
ADD COLUMN pricing_info TEXT,
ADD COLUMN operating_hours TEXT,
ADD COLUMN website TEXT,
ADD COLUMN upvotes INTEGER NOT NULL DEFAULT 0,
ADD COLUMN downvotes INTEGER NOT NULL DEFAULT 0;

-- Create agent_votes table for tracking user votes
CREATE TABLE public.agent_votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id UUID NOT NULL REFERENCES public.clearing_agents(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  vote_type INTEGER NOT NULL CHECK (vote_type IN (-1, 1)),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(agent_id, user_id)
);

-- Enable RLS on agent_votes
ALTER TABLE public.agent_votes ENABLE ROW LEVEL SECURITY;

-- RLS Policies for agent_votes
-- Anyone can view votes (for counting)
CREATE POLICY "Anyone can view votes"
ON public.agent_votes
FOR SELECT
USING (true);

-- Authenticated users can insert their own votes
CREATE POLICY "Users can insert their own votes"
ON public.agent_votes
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- Users can update their own votes
CREATE POLICY "Users can update their own votes"
ON public.agent_votes
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Users can delete their own votes
CREATE POLICY "Users can delete their own votes"
ON public.agent_votes
FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

-- Function to handle vote updates (updates counters on clearing_agents)
CREATE OR REPLACE FUNCTION public.handle_agent_vote()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- On INSERT: increment appropriate counter
  IF TG_OP = 'INSERT' THEN
    IF NEW.vote_type = 1 THEN
      UPDATE clearing_agents SET upvotes = upvotes + 1 WHERE id = NEW.agent_id;
    ELSE
      UPDATE clearing_agents SET downvotes = downvotes + 1 WHERE id = NEW.agent_id;
    END IF;
    RETURN NEW;
  
  -- On UPDATE: adjust counters based on vote change
  ELSIF TG_OP = 'UPDATE' THEN
    IF OLD.vote_type = 1 AND NEW.vote_type = -1 THEN
      UPDATE clearing_agents 
      SET upvotes = upvotes - 1, downvotes = downvotes + 1 
      WHERE id = NEW.agent_id;
    ELSIF OLD.vote_type = -1 AND NEW.vote_type = 1 THEN
      UPDATE clearing_agents 
      SET upvotes = upvotes + 1, downvotes = downvotes - 1 
      WHERE id = NEW.agent_id;
    END IF;
    RETURN NEW;
  
  -- On DELETE: decrement appropriate counter
  ELSIF TG_OP = 'DELETE' THEN
    IF OLD.vote_type = 1 THEN
      UPDATE clearing_agents SET upvotes = upvotes - 1 WHERE id = OLD.agent_id;
    ELSE
      UPDATE clearing_agents SET downvotes = downvotes - 1 WHERE id = OLD.agent_id;
    END IF;
    RETURN OLD;
  END IF;
END;
$$;

-- Create trigger for vote handling
CREATE TRIGGER on_agent_vote_change
  AFTER INSERT OR UPDATE OR DELETE ON public.agent_votes
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_agent_vote();