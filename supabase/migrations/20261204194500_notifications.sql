-- Create personal notifications on server-side events.
create or replace function public.notify_message_recipient()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.notifications (profile_id, type, title, body)
  values (new.recipient_id, 'message', 'Nouveau message', new.body);
  return new;
end;
$$;
revoke execute on function public.notify_message_recipient() from public;
create trigger on_message_created after insert on public.messages
for each row execute procedure public.notify_message_recipient();

create or replace function public.notify_session_invitee()
returns trigger language plpgsql security definer set search_path = '' as $$
declare session_title text;
begin
  select title into session_title from public.sessions where id = new.session_id;
  insert into public.notifications (profile_id, type, title, body)
  values (new.profile_id, 'invitation', 'Nouvelle invitation', coalesce(session_title, 'Formation'));
  return new;
end;
$$;
revoke execute on function public.notify_session_invitee() from public;
create trigger on_session_participant_created after insert on public.session_participants
for each row execute procedure public.notify_session_invitee();

