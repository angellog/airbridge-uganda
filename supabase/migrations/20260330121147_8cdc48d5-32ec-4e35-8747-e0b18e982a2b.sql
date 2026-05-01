CREATE TABLE public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  weight_kg numeric,
  origin text DEFAULT 'China',
  destination text DEFAULT 'Uganda',
  cargo_type text,
  service_type text DEFAULT 'standard',
  message text,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit quotes"
  ON public.quote_requests FOR INSERT
  TO public WITH CHECK (true);

CREATE POLICY "Admins can manage quotes"
  ON public.quote_requests FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));