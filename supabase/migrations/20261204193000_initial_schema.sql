-- EvoluPaie: initial shared application schema.
create extension if not exists pgcrypto;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Nouveau membre',
  headline text,
  avatar_url text,
  time_train text,
  time_learn text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.skills (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 80),
  kind text not null check (kind in ('mastered', 'learning')),
  created_at timestamptz not null default now(),
  unique (profile_id, name, kind)
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null check (kind in ('tip', 'news')),
  title text not null check (char_length(trim(title)) between 1 and 180),
  content text not null check (char_length(trim(content)) between 1 and 10000),
  software text not null default 'Général',
  category text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.post_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  content text not null check (char_length(trim(content)) between 1 and 3000),
  created_at timestamptz not null default now()
);

create table public.documents (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 1 and 180),
  type text not null default 'Document',
  software text not null default 'Général',
  storage_path text not null unique,
  created_at timestamptz not null default now()
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references public.profiles(id) on delete cascade,
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(trim(body)) between 1 and 5000), created_at timestamptz not null default now()
);
create table public.sessions (
  id uuid primary key default gen_random_uuid(), organizer_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 1 and 180), description text, starts_at timestamptz not null,
  status text not null default 'planned' check (status in ('planned', 'cancelled', 'completed')), created_at timestamptz not null default now()
);
create table public.session_participants (
  session_id uuid not null references public.sessions(id) on delete cascade, profile_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined')), primary key (session_id, profile_id)
);
create table public.notifications (
  id uuid primary key default gen_random_uuid(), profile_id uuid not null references public.profiles(id) on delete cascade,
  type text not null, title text not null, body text, read_at timestamptz, created_at timestamptz not null default now()
);

create index posts_created_at_idx on public.posts (created_at desc);
create index messages_recipient_created_at_idx on public.messages (recipient_id, created_at);
create index notifications_profile_created_at_idx on public.notifications (profile_id, created_at desc);

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (new.id, coalesce(nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''), split_part(new.email, '@', 1)), new.raw_user_meta_data ->> 'avatar_url');
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.skills enable row level security;
alter table public.posts enable row level security;
alter table public.post_comments enable row level security;
alter table public.documents enable row level security;
alter table public.messages enable row level security;
alter table public.sessions enable row level security;
alter table public.session_participants enable row level security;
alter table public.notifications enable row level security;

create policy "authenticated users read profiles" on public.profiles for select to authenticated using (true);
create policy "users update own profile" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "users manage own skills" on public.skills for all to authenticated using ((select auth.uid()) = profile_id) with check ((select auth.uid()) = profile_id);
create policy "authenticated users read posts" on public.posts for select to authenticated using (true);
create policy "users create own posts" on public.posts for insert to authenticated with check ((select auth.uid()) = author_id);
create policy "users update own posts" on public.posts for update to authenticated using ((select auth.uid()) = author_id) with check ((select auth.uid()) = author_id);
create policy "users delete own posts" on public.posts for delete to authenticated using ((select auth.uid()) = author_id);
create policy "authenticated users read comments" on public.post_comments for select to authenticated using (true);
create policy "users create own comments" on public.post_comments for insert to authenticated with check ((select auth.uid()) = author_id);
create policy "users manage own comments" on public.post_comments for update to authenticated using ((select auth.uid()) = author_id) with check ((select auth.uid()) = author_id);
create policy "users delete own comments" on public.post_comments for delete to authenticated using ((select auth.uid()) = author_id);
create policy "authenticated users read documents" on public.documents for select to authenticated using (true);
create policy "users create own documents" on public.documents for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy "users update own documents" on public.documents for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy "users delete own documents" on public.documents for delete to authenticated using ((select auth.uid()) = owner_id);
create policy "participants read messages" on public.messages for select to authenticated using ((select auth.uid()) in (sender_id, recipient_id));
create policy "users send messages" on public.messages for insert to authenticated with check ((select auth.uid()) = sender_id);
create policy "participants read sessions" on public.sessions for select to authenticated using (organizer_id = (select auth.uid()) or exists (select 1 from public.session_participants p where p.session_id = id and p.profile_id = (select auth.uid())));
create policy "users create sessions" on public.sessions for insert to authenticated with check ((select auth.uid()) = organizer_id);
create policy "organizers update sessions" on public.sessions for update to authenticated using ((select auth.uid()) = organizer_id) with check ((select auth.uid()) = organizer_id);
create policy "participants read invitations" on public.session_participants for select to authenticated using ((select auth.uid()) = profile_id or exists (select 1 from public.sessions s where s.id = session_id and s.organizer_id = (select auth.uid())));
create policy "organizers invite participants" on public.session_participants for insert to authenticated with check (exists (select 1 from public.sessions s where s.id = session_id and s.organizer_id = (select auth.uid())));
create policy "participants update own invitation" on public.session_participants for update to authenticated using ((select auth.uid()) = profile_id) with check ((select auth.uid()) = profile_id);
create policy "users manage own notifications" on public.notifications for all to authenticated using ((select auth.uid()) = profile_id) with check ((select auth.uid()) = profile_id);

insert into storage.buckets (id, name, public) values ('documents', 'documents', false) on conflict (id) do nothing;
create policy "authenticated users read documents storage" on storage.objects for select to authenticated using (bucket_id = 'documents');
create policy "users upload own documents" on storage.objects for insert to authenticated with check (bucket_id = 'documents' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "users update own documents storage" on storage.objects for update to authenticated using (bucket_id = 'documents' and owner_id = (select auth.uid())::text) with check (bucket_id = 'documents' and owner_id = (select auth.uid())::text);
create policy "users delete own documents storage" on storage.objects for delete to authenticated using (bucket_id = 'documents' and owner_id = (select auth.uid())::text);

grant usage on schema public to authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;

