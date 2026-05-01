-- Drop existing policy that only shows verified agents
DROP POLICY IF EXISTS "Anyone can view verified clearing agents" ON clearing_agents;

-- Create new policy allowing everyone to view all agents
CREATE POLICY "Anyone can view all clearing agents" 
ON clearing_agents FOR SELECT 
USING (true);