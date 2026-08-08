-- Vexa Car Insurance Tracker Database Migration
-- Target Engine: Supabase (PostgreSQL)

-- 1. Create Policy Status Enum Type if not exists
DO $$ BEGIN
    CREATE TYPE policy_status AS ENUM ('active', 'expiring_soon', 'expired');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 2. VEHICLES TABLE
CREATE TABLE IF NOT EXISTS public.vehicles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    registration_number TEXT NOT NULL,
    make TEXT NOT NULL,
    model TEXT NOT NULL,
    year INTEGER NOT NULL DEFAULT 2020,
    nickname TEXT,
    color TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. INSURANCE POLICIES TABLE
CREATE TABLE IF NOT EXISTS public.insurance_policies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vehicle_id UUID REFERENCES public.vehicles(id) ON DELETE CASCADE NOT NULL,
    provider TEXT NOT NULL,
    policy_number TEXT NOT NULL,
    start_date DATE NOT NULL,
    expiry_date DATE NOT NULL,
    status policy_status DEFAULT 'active' NOT NULL,
    policy_holder_name TEXT,
    coverage_type TEXT DEFAULT 'Comprehensive Insurance',
    premium_amount TEXT,
    document_name TEXT,
    document_url TEXT,
    document_size TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. NOTIFICATION SETTINGS TABLE
CREATE TABLE IF NOT EXISTS public.notification_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE NOT NULL,
    thirty_days BOOLEAN DEFAULT true,
    fourteen_days BOOLEAN DEFAULT true,
    seven_days BOOLEAN DEFAULT true,
    three_days BOOLEAN DEFAULT true,
    on_expiry_date BOOLEAN DEFAULT true,
    push_notifications BOOLEAN DEFAULT true,
    email_notifications BOOLEAN DEFAULT true,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.insurance_policies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notification_settings ENABLE ROW LEVEL SECURITY;

-- Security RLS Policies
CREATE POLICY "Users can view and manage their own vehicles"
ON public.vehicles FOR ALL
USING (auth.uid() = user_id);

CREATE POLICY "Users can view and manage policies for their vehicles"
ON public.insurance_policies FOR ALL
USING (
    vehicle_id IN (SELECT id FROM public.vehicles WHERE user_id = auth.uid())
);

CREATE POLICY "Users can manage notification settings"
ON public.notification_settings FOR ALL
USING (auth.uid() = user_id);
