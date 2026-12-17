CREATE TABLE public.known_concepts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  concept text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, concept)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.known_concepts TO authenticated;
GRANT ALL ON public.known_concepts TO service_role;
ALTER TABLE public.known_concepts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own known select" ON public.known_concepts FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "own known insert" ON public.known_concepts FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "own known delete" ON public.known_concepts FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE TABLE public.explorations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  topic text NOT NULL,
  readiness int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.explorations TO authenticated;
GRANT ALL ON public.explorations TO service_role;
ALTER TABLE public.explorations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own expl select" ON public.explorations FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "own expl insert" ON public.explorations FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "own expl delete" ON public.explorations FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE TABLE public.quiz_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  topic text NOT NULL,
  score int NOT NULL,
  total int NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, DELETE ON public.quiz_attempts TO authenticated;
GRANT ALL ON public.quiz_attempts TO service_role;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own quiz select" ON public.quiz_attempts FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "own quiz insert" ON public.quiz_attempts FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);