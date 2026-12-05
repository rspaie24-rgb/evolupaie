alter table public.profiles add column if not exists avatar_path text;

alter table public.profiles drop constraint if exists profiles_avatar_path_length;
alter table public.profiles add constraint profiles_avatar_path_length check (avatar_path is null or char_length(avatar_path) <= 500);
