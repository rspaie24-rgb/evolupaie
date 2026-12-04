-- LinkedIn-style posts can optionally carry an image stored in the existing private bucket.
alter table public.posts add column if not exists image_path text;

alter table public.posts add constraint posts_image_path_length
  check (image_path is null or char_length(image_path) <= 500);

