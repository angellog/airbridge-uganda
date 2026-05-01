-- Add user_id column to link agents to their submitting user
ALTER TABLE clearing_agents 
ADD COLUMN user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL;

-- Create index for performance
CREATE INDEX idx_clearing_agents_user_id ON clearing_agents(user_id);

-- Drop the anonymous submission policy
DROP POLICY IF EXISTS "Anyone can submit agent profiles" ON clearing_agents;

-- New policy: Only authenticated users can submit their own profiles
CREATE POLICY "Authenticated users can submit agent profiles"
ON clearing_agents FOR INSERT
TO authenticated
WITH CHECK (
  is_verified = false 
  AND user_id = auth.uid()
);

-- Allow users to view their own pending submissions (in addition to public viewing)
CREATE POLICY "Users can view their own agent profiles"
ON clearing_agents FOR SELECT
TO authenticated
USING (user_id = auth.uid());