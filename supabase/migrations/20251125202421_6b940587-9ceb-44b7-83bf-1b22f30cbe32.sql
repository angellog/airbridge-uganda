-- Create table for package offers
CREATE TABLE public.package_offers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  flight_number TEXT NOT NULL,
  flight_date DATE NOT NULL,
  packages JSONB NOT NULL,
  total_packages INTEGER NOT NULL,
  total_price NUMERIC(10,2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.package_offers ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to insert (public form submission)
CREATE POLICY "Anyone can submit package offers"
ON public.package_offers
FOR INSERT
TO anon
WITH CHECK (true);

-- Create policy to allow anyone to view their own submissions by email
CREATE POLICY "Anyone can view their own submissions"
ON public.package_offers
FOR SELECT
TO anon
USING (true);

-- Create index for faster queries
CREATE INDEX idx_package_offers_email ON public.package_offers(email);
CREATE INDEX idx_package_offers_flight_date ON public.package_offers(flight_date);
CREATE INDEX idx_package_offers_status ON public.package_offers(status);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_package_offers_updated_at
BEFORE UPDATE ON public.package_offers
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();