-- Create clearing_agents table
CREATE TABLE public.clearing_agents (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  company_name TEXT NOT NULL,
  ura_license_number TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  whatsapp TEXT,
  location TEXT NOT NULL,
  specialties JSONB NOT NULL DEFAULT '[]'::jsonb,
  years_experience INTEGER NOT NULL,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  rating NUMERIC(3,2) DEFAULT 0.00,
  bio TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.clearing_agents ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Anyone can view verified clearing agents" 
ON public.clearing_agents 
FOR SELECT 
USING (is_verified = true);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_clearing_agents_updated_at
BEFORE UPDATE ON public.clearing_agents
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample data
INSERT INTO public.clearing_agents (name, company_name, ura_license_number, phone, email, whatsapp, location, specialties, years_experience, is_verified, rating, bio) VALUES
('John Mukasa', 'Swift Clearing Services Ltd', 'URA/CL/2019/456', '+256782123456', 'john@swiftclearing.ug', '+256782123456', 'Entebbe - Airport Area', '["Commercial Goods", "Personal Effects", "Electronics"]'::jsonb, 8, true, 4.8, 'Specialized in fast-track clearing for commercial imports. Available 24/7 for urgent shipments.'),
('Sarah Namuli', 'Prime Logistics & Clearing', 'URA/CL/2018/234', '+256701987654', 'sarah@primelogistics.ug', '+256701987654', 'Kampala - Industrial Area', '["Vehicles", "Machinery", "Commercial Goods"]'::jsonb, 12, true, 4.9, 'Expert in vehicle importation and heavy machinery clearance. URA-certified with extensive experience.'),
('David Okello', 'Express Cargo Clearing', 'URA/CL/2020/789', '+256772345678', 'david@expresscargo.ug', '+256772345678', 'Entebbe - Cargo Center', '["Personal Effects", "Pharmaceuticals", "Perishables"]'::jsonb, 6, true, 4.7, 'Fast and reliable service for personal effects and time-sensitive cargo. Multilingual support available.'),
('Grace Nabirye', 'Gateway Clearing Agents', 'URA/CL/2017/123', '+256754321098', 'grace@gatewayclearing.ug', '+256754321098', 'Kampala - Port Bell', '["Commercial Goods", "Industrial Equipment", "Construction Materials"]'::jsonb, 15, true, 5.0, 'Top-rated clearing agent with 15 years experience. Specializing in large-scale commercial imports.');