DROP POLICY IF EXISTS "Anyone can submit quotes" ON public.quote_requests;
CREATE POLICY "Anyone can submit valid quotes"
ON public.quote_requests
FOR INSERT
TO public
WITH CHECK (
  length(trim(name)) BETWEEN 2 AND 120
  AND length(trim(email)) BETWEEN 5 AND 255
  AND email LIKE '%@%'
  AND (phone IS NULL OR length(trim(phone)) BETWEEN 7 AND 30)
  AND (weight_kg IS NULL OR weight_kg > 0)
  AND (origin IS NULL OR length(trim(origin)) <= 120)
  AND (destination IS NULL OR length(trim(destination)) <= 120)
  AND (cargo_type IS NULL OR length(trim(cargo_type)) <= 120)
  AND (service_type IS NULL OR service_type IN ('standard', 'express', 'consolidation', 'door-to-door'))
  AND (message IS NULL OR length(trim(message)) BETWEEN 5 AND 1500)
  AND (status IS NULL OR status = 'new')
);

DROP POLICY IF EXISTS "Anyone can submit inquiries" ON public.agent_inquiries;
CREATE POLICY "Anyone can submit valid inquiries"
ON public.agent_inquiries
FOR INSERT
TO public
WITH CHECK (
  length(trim(name)) BETWEEN 2 AND 120
  AND length(trim(email)) BETWEEN 5 AND 255
  AND email LIKE '%@%'
  AND length(trim(phone)) BETWEEN 7 AND 30
  AND (cargo_type IS NULL OR length(trim(cargo_type)) <= 120)
  AND (weight_kg IS NULL OR weight_kg > 0)
  AND (origin IS NULL OR length(trim(origin)) <= 120)
  AND (destination IS NULL OR length(trim(destination)) <= 120)
  AND (message IS NULL OR length(trim(message)) <= 1000)
  AND (status IS NULL OR status = 'new')
);

DROP POLICY IF EXISTS "Anyone can submit package offers" ON public.package_offers;
CREATE POLICY "Anyone can submit valid package offers"
ON public.package_offers
FOR INSERT
TO anon
WITH CHECK (
  length(trim(name)) BETWEEN 2 AND 120
  AND length(trim(email)) BETWEEN 5 AND 255
  AND email LIKE '%@%'
  AND length(trim(phone)) BETWEEN 7 AND 30
  AND length(trim(flight_number)) BETWEEN 2 AND 20
  AND flight_date >= CURRENT_DATE
  AND total_packages BETWEEN 1 AND 5
  AND total_price > 0
  AND jsonb_typeof(packages) = 'array'
  AND (status IS NULL OR status = 'pending')
);

CREATE POLICY "Admins can manage package offers"
ON public.package_offers
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Anyone can view their own submissions" ON public.package_offers;
CREATE POLICY "Anyone can view active package offers"
ON public.package_offers
FOR SELECT
TO public
USING (status IN ('pending', 'approved'));