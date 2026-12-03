-- Burn Book: tabel + keamanan + realtime. Jalankan SEKALI di Supabase > SQL Editor.

create table if not exists public.burnbook_pages (
  id         bigserial primary key,
  nama       text  not null check (char_length(nama) between 1 and 40),
  teks       text  not null default '' check (char_length(teks) <= 500),
  isi        jsonb not null check (pg_column_size(isi) < 60000),
  reaksi     jsonb not null default '{}'::jsonb,
  laporan    int   not null default 0,
  hidden     boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists burnbook_pages_created_idx on public.burnbook_pages (created_at desc);

alter table public.burnbook_pages enable row level security;

drop policy if exists "baca halaman yang tampil" on public.burnbook_pages;
create policy "baca halaman yang tampil" on public.burnbook_pages
  for select to anon, authenticated using (hidden = false);

drop policy if exists "tulis halaman baru" on public.burnbook_pages;
create policy "tulis halaman baru" on public.burnbook_pages
  for insert to anon, authenticated with check (hidden = false and laporan = 0 and reaksi = '{}'::jsonb);

-- anon hanya boleh membaca dan menambah 3 kolom; tidak bisa edit/hapus apa pun
revoke all on public.burnbook_pages from anon, authenticated;
grant select on public.burnbook_pages to anon, authenticated;
grant insert (nama, teks, isi) on public.burnbook_pages to anon, authenticated;
grant usage, select on sequence public.burnbook_pages_id_seq to anon, authenticated;

-- Laporin: 3 laporan = halaman otomatis disembunyikan
create or replace function public.lapor_halaman(p_id bigint) returns void
language sql security definer set search_path = public as $$
  update public.burnbook_pages
     set laporan = laporan + 1, hidden = (laporan + 1 >= 3)
   where id = p_id;
$$;

-- Reaksi emoji (+1 / -1)
create or replace function public.reaksi_halaman(p_id bigint, p_emoji text, p_delta int) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_emoji not in ('💋','💅','🎀','💖','👑','🦄','🍒','✨') or p_delta not in (-1, 1) then return; end if;
  update public.burnbook_pages
     set reaksi = jsonb_set(reaksi, array[p_emoji],
           to_jsonb(greatest(0, coalesce((reaksi ->> p_emoji)::int, 0) + p_delta)), true)
   where id = p_id and hidden = false;
end $$;

revoke all on function public.lapor_halaman(bigint) from public;
revoke all on function public.reaksi_halaman(bigint, text, int) from public;
grant execute on function public.lapor_halaman(bigint) to anon, authenticated;
grant execute on function public.reaksi_halaman(bigint, text, int) to anon, authenticated;

-- Realtime
alter publication supabase_realtime add table public.burnbook_pages;
