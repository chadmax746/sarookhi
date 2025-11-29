-- Create customers table
CREATE TABLE public.customers (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    company_name TEXT NOT NULL UNIQUE,
    contact_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    status TEXT CHECK (status IN ('Active', 'Inactive', 'Pending')) DEFAULT 'Pending',
    plan TEXT CHECK (plan IN ('Basic', 'Pro', 'Enterprise')) DEFAULT 'Basic',
    amount DECIMAL(12, 2) DEFAULT 0.00,
    renewal_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;

-- Create policy to allow Super Admin full access (assuming you have a way to identify super admins)
-- For now, we'll allow all authenticated users to view, but you should restrict this in production.
CREATE POLICY "Allow authenticated read access" ON public.customers
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow authenticated insert access" ON public.customers
    FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Allow authenticated update access" ON public.customers
    FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Allow authenticated delete access" ON public.customers
    FOR DELETE TO authenticated USING (true);
