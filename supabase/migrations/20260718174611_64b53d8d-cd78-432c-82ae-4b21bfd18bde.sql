
DROP POLICY "Anyone can submit creator applications" ON public.creator_applications;
CREATE POLICY "Anyone can submit creator applications"
  ON public.creator_applications FOR INSERT TO anon, authenticated
  WITH CHECK (
    char_length(name) BETWEEN 1 AND 200
    AND char_length(email) BETWEEN 3 AND 320
    AND char_length(ig) BETWEEN 1 AND 200
    AND (pitch IS NULL OR char_length(pitch) <= 4000)
  );

DROP POLICY "Anyone can submit campaign briefs" ON public.campaign_briefs;
CREATE POLICY "Anyone can submit campaign briefs"
  ON public.campaign_briefs FOR INSERT TO anon, authenticated
  WITH CHECK (
    char_length(name) BETWEEN 1 AND 200
    AND char_length(company) BETWEEN 1 AND 200
    AND char_length(email) BETWEEN 3 AND 320
    AND char_length(brief) BETWEEN 1 AND 5000
  );
