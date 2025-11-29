-- Create erp_profiles table
CREATE TABLE public.erp_profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    full_name TEXT,
    company_id UUID REFERENCES public.customers(id),
    role TEXT DEFAULT 'employee',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.erp_profiles ENABLE ROW LEVEL SECURITY;

-- Policies
-- Allow users to view their own profile
CREATE POLICY "Users can view own profile" ON public.erp_profiles
    FOR SELECT TO authenticated USING (auth.uid() = id);

-- Allow users to update their own profile
CREATE POLICY "Users can update own profile" ON public.erp_profiles
    FOR UPDATE TO authenticated USING (auth.uid() = id);

-- Allow anon insert for signup flow (or use a trigger)
-- For simplicity in this dev phase, we'll allow authenticated users to insert (which they are after signup)
CREATE POLICY "Users can insert own profile" ON public.erp_profiles
    FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

-- Allow anon read/write for development (optional, remove in prod)
CREATE POLICY "Allow anon access" ON public.erp_profiles
    FOR ALL TO anon USING (true) WITH CHECK (true);
