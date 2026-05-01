-- Fix search_path for the update function to address security warning
DROP FUNCTION IF EXISTS public.update_updated_at_column CASCADE;

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Recreate the trigger
CREATE TRIGGER update_package_offers_updated_at
BEFORE UPDATE ON public.package_offers
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();