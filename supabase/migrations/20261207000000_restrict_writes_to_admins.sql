-- Restringe a escrita do portfólio (tabela e Storage) a administradores.
-- Antes: qualquer usuário autenticado podia inserir/editar/excluir posts e arquivos.

-- 1. Administradores ---------------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security; -- sem policies: invisível via API
revoke all on public.admins from anon, authenticated;

-- Schema fora da API (não exposto no PostgREST), evita chamar a função via RPC
create schema if not exists private;
grant usage on schema private to anon, authenticated;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins a where a.user_id = (select auth.uid()));
$$;
revoke all on function private.is_admin() from public;
grant execute on function private.is_admin() to anon, authenticated;

-- Cadastre os administradores (executar uma vez, com os e-mails reais):
-- insert into public.admins (user_id)
--   select id from auth.users where email in ('admin1@exemplo.com', 'admin2@exemplo.com')
--   on conflict do nothing;

-- 2. portfolio_posts ---------------------------------------------------------
drop policy if exists admin_all on public.portfolio_posts;
drop policy if exists public_read_published on public.portfolio_posts;

create policy read_posts on public.portfolio_posts
  for select using (is_published or (select private.is_admin()));
create policy admin_insert on public.portfolio_posts
  for insert to authenticated with check ((select private.is_admin()));
create policy admin_update on public.portfolio_posts
  for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy admin_delete on public.portfolio_posts
  for delete to authenticated using ((select private.is_admin()));

revoke insert, update, delete, truncate, references, trigger on public.portfolio_posts from anon;
revoke truncate, references, trigger on public.portfolio_posts from authenticated;

-- 3. Storage (bucket portfolio) ---------------------------------------------
drop policy if exists "auth upload portfolio" on storage.objects;
drop policy if exists "auth delete portfolio" on storage.objects;

create policy "admin upload portfolio" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'portfolio' and (select private.is_admin()));
create policy "admin delete portfolio" on storage.objects
  for delete to authenticated
  using (bucket_id = 'portfolio' and (select private.is_admin()));

update storage.buckets
   set file_size_limit = 5242880, -- 5 MB
       allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp']
 where id = 'portfolio';
