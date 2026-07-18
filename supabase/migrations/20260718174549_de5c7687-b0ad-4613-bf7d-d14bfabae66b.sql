
CREATE TABLE public.creator_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  ig TEXT NOT NULL,
  email TEXT NOT NULL,
  followers TEXT,
  category TEXT,
  city TEXT,
  pitch TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.creator_applications TO anon, authenticated;
GRANT ALL ON public.creator_applications TO service_role;
ALTER TABLE public.creator_applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit creator applications"
  ON public.creator_applications FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE TABLE public.campaign_briefs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  company TEXT NOT NULL,
  email TEXT NOT NULL,
  budget TEXT,
  industry TEXT,
  timeline TEXT,
  brief TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.campaign_briefs TO anon, authenticated;
GRANT ALL ON public.campaign_briefs TO service_role;
ALTER TABLE public.campaign_briefs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit campaign briefs"
  ON public.campaign_briefs FOR INSERT TO anon, authenticated WITH CHECK (true);
