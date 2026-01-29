-- Configuração do blog: um único usuário (a psicóloga) publica;
-- visitantes apenas leem, sem login.
--
-- Execute este SQL no Supabase: SQL Editor > New query > Cole e rode.

-- 1. Garantir que a tabela "posts" existe (ajuste se já tiver)
-- CREATE TABLE IF NOT EXISTS public.posts (
--   id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
--   title text NOT NULL,
--   content text NOT NULL,
--   type text NOT NULL DEFAULT 'reflection' CHECK (type IN ('reflection', 'social')),
--   image text,
--   created_at timestamptz NOT NULL DEFAULT now()
-- );

-- 2. Ativar RLS na tabela posts
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;

-- 3. Remover políticas antigas (se existirem) para evitar conflito
DROP POLICY IF EXISTS "posts_select_all" ON public.posts;
DROP POLICY IF EXISTS "posts_insert_authenticated" ON public.posts;
DROP POLICY IF EXISTS "posts_update_authenticated" ON public.posts;
DROP POLICY IF EXISTS "posts_delete_authenticated" ON public.posts;

-- 4. Leituras: todos podem ler (visitantes e autora), sem login
CREATE POLICY "posts_select_all"
  ON public.posts FOR SELECT
  TO public
  USING (true);

-- 5. Escritas: só usuários autenticados (a psicóloga logada)
CREATE POLICY "posts_insert_authenticated"
  ON public.posts FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "posts_update_authenticated"
  ON public.posts FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "posts_delete_authenticated"
  ON public.posts FOR DELETE
  TO authenticated
  USING (true);
