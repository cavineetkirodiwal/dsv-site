-- Tables for Digital Success Vision (DSV)

-- 1. Leads Table (For contact form submissions)
CREATE TABLE IF NOT EXISTS public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT now(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    message TEXT NOT NULL
);

-- Enable RLS for leads
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Allow public INSERT (for contact form submissions)
CREATE POLICY "Allow public insert to leads" ON public.leads
FOR INSERT WITH CHECK (true);

-- 2. Posts Table (For blog content)
CREATE TABLE IF NOT EXISTS public.posts (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    created_at TIMESTAMPTZ DEFAULT now(),
    title TEXT NOT NULL,
    "desc" TEXT NOT NULL,
    tag TEXT,
    "date" TEXT, -- Can be used for custom human-readable dates
    slug TEXT UNIQUE NOT NULL
);

-- Enable RLS for posts
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;

-- Allow public SELECT (for reading blog posts)
CREATE POLICY "Allow public select on posts" ON public.posts
FOR SELECT USING (true);

-- 3. Site Content Table (For dynamic page content)
CREATE TABLE IF NOT EXISTS public.site_content (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "key" TEXT UNIQUE NOT NULL,
    "value" JSONB NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS for site_content
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

-- Allow public SELECT (for displaying content on the site)
CREATE POLICY "Allow public select on site_content" ON public.site_content
FOR SELECT USING (true);

-- Function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger for site_content to auto-update updated_at
CREATE TRIGGER update_site_content_updated_at
BEFORE UPDATE ON public.site_content
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
