-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, phone, roles)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', 'User'),
    coalesce(new.raw_user_meta_data ->> 'phone', null),
    coalesce(
      array(select jsonb_array_elements_text(new.raw_user_meta_data -> 'roles')),
      array['buyer']::text[]
    )
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if not exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();
