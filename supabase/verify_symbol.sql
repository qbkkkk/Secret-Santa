-- INTERDESIGN SECRET SANTA 2026
-- Server-side symbol verification for viewing shared wishlists.

create or replace function public.verify_symbol(p_name text, p_symbol_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  expected_symbol text;
  wishlist_data jsonb;
begin
  expected_symbol := case p_name
    when 'Ірина' then 'gold_star'
    when 'Тетяна' then 'red_flower'
    when 'Людмила' then 'christmas_tree'
    when 'Володимир' then 'reindeer'
    when 'Лілія' then 'snowflake'
    when 'Діана' then 'moon_stars'
    when 'Даша' then 'gift_box'
    when 'Валерія' then 'jingle_bell'
    when 'Максим' then 'gingerbread'
    when 'Наталка' then 'bauble'
    when 'Світлана' then 'fireworks'
    when 'Валентина' then 'golden_flower'
    else null
  end;

  if expected_symbol is null or expected_symbol <> p_symbol_id then
    return jsonb_build_object('success', false);
  end if;

  select coalesce(items, '[]'::jsonb)
    into wishlist_data
    from public.wishlists
   where participant_name = p_name
   limit 1;

  return jsonb_build_object(
    'success', true,
    'wishlist', coalesce(wishlist_data, '[]'::jsonb)
  );
end;
$$;

revoke all on function public.verify_symbol(text, text) from public;
grant execute on function public.verify_symbol(text, text) to anon, authenticated;

notify pgrst, 'reload schema';
