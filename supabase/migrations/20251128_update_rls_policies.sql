-- Allow anonymous access for development purposes
-- WARNING: This is for development only. In production, you must restrict this.

DROP POLICY IF EXISTS "Allow authenticated read access" ON public.customers;
DROP POLICY IF EXISTS "Allow authenticated insert access" ON public.customers;
DROP POLICY IF EXISTS "Allow authenticated update access" ON public.customers;
DROP POLICY IF EXISTS "Allow authenticated delete access" ON public.customers;

CREATE POLICY "Allow anon read access" ON public.customers
    FOR SELECT TO anon USING (true);

CREATE POLICY "Allow anon insert access" ON public.customers
    FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Allow anon update access" ON public.customers
    FOR UPDATE TO anon USING (true);

CREATE POLICY "Allow anon delete access" ON public.customers
    FOR DELETE TO anon USING (true);
