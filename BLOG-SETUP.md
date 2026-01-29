# Configuração do blog (um usuário admin)

O blog tem **um único usuário** (a psicóloga) que faz login para publicar. Os visitantes **não fazem login**; apenas entram no site e leem os conteúdos.

## 1. Usuário admin (psicóloga)

O usuário admin já foi criado no Supabase com:

- **E-mail:** `psicamilams@gmail.com`
- **Senha:** a definida em `ADMIN_PASSWORD` no `.env.local`

Ela usa esses dados em **Área da autora** → **Entrar** (`/blog/login`).

**Se o projeto Supabase exige confirmação de e-mail:** confirme o e-mail antes de fazer login (link no e-mail enviado).

**Para criar ou recriar o usuário:** configure `ADMIN_EMAIL` e `ADMIN_PASSWORD` em `.env.local` e rode `npm run create-admin`. Opcional: defina `SUPABASE_SERVICE_ROLE_KEY` (Supabase → Settings → API) para criar o usuário já confirmado, sem e-mail.

## 2. Configurar permissões (RLS) no banco

1. No Supabase, vá em **SQL Editor** → **New query**.
2. Copie todo o conteúdo do arquivo `supabase-setup.sql` do projeto.
3. Cole na query e clique em **Run**.

Isso configura as políticas para:

- **Leitura (SELECT)**: todos podem ler os posts (visitantes e autora), sem login.
- **Criar/editar/deletar (INSERT/UPDATE/DELETE)**: apenas usuários autenticados (a psicóloga logada).

## 3. Onde a psicóloga entra para publicar

- No **blog** (`/blog`), há o link **"Área da autora"** (visível só para quem não está logada).
- Ele leva para **`/blog/login`**, onde ela coloca e-mail e senha.
- Depois de entrar, aparecem **"Nova Ideia"**, o editor e o botão de **deletar** em cada post.
- Para sair: botão **"Sair"** no próprio blog.

## 4. Visitantes

- Acessam o site normalmente, vão em **Blog** e leem os posts.
- Não há login, cadastro nem área restrita para eles.

## 5. Variáveis de ambiente

Certifique-se de ter no `.env` ou `.env.local`:

```
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-anon-key
```

As mesmas do projeto Supabase (**Settings** → **API**).
