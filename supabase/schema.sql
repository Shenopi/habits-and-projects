-- Flexly: قاعدة البيانات
-- انسخ الملف كامل والصقه في Supabase > SQL Editor > New query، بعدها اضغط Run.
-- آمن تشغله أكثر من مرة.

-- ========== الجداول ==========
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null default '',
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.user_state (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  descr text not null default '' check (char_length(descr) <= 200),
  color text not null default '#1F6F5C' check (color ~ '^#[0-9A-Fa-f]{6}$'),
  deadline date,
  owner uuid not null default auth.uid() references auth.users on delete cascade,
  invite_code text not null unique default left(replace(gen_random_uuid()::text, '-', ''), 16),
  created_at timestamptz not null default now()
);

create table if not exists public.project_members (
  project_id uuid not null references public.projects on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (project_id, user_id)
);

create table if not exists public.milestones (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  due date,
  created_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  assignee uuid references auth.users on delete set null,
  due date,
  milestone_id uuid references public.milestones on delete set null,
  done boolean not null default false,
  done_at date,
  done_by uuid references auth.users on delete set null,
  created_by uuid default auth.uid() references auth.users on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.feed (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects on delete cascade,
  type text not null check (type in ('created', 'member', 'task', 'milestone', 'project', 'habit')),
  actor uuid references auth.users on delete set null,
  x text check (char_length(x) <= 200),
  n int,
  created_at timestamptz not null default now()
);

create table if not exists public.cheers (
  feed_id uuid not null references public.feed on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  primary key (feed_id, user_id)
);

create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects on delete cascade,
  author uuid not null default auth.uid() references auth.users on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);

create index if not exists notes_project_idx on public.notes (project_id, created_at desc);
create index if not exists tasks_project_idx on public.tasks (project_id);
create index if not exists milestones_project_idx on public.milestones (project_id);
create index if not exists feed_project_idx on public.feed (project_id, created_at desc);
create index if not exists members_user_idx on public.project_members (user_id);

-- ========== دوال مساعدة ==========
create or replace function public.is_member(p uuid) returns boolean
language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.project_members where project_id = p and user_id = auth.uid());
$$;

create or replace function public.shares_project(other uuid) returns boolean
language sql security definer set search_path = public stable as $$
  select exists (
    select 1 from public.project_members a join public.project_members b on a.project_id = b.project_id
    where a.user_id = auth.uid() and b.user_id = other
  );
$$;

-- صاحب المشروع يصير عضو تلقائيًا
create or replace function public.add_owner_member() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.project_members (project_id, user_id) values (new.id, new.owner) on conflict do nothing;
  return new;
end $$;
drop trigger if exists trg_add_owner on public.projects;
create trigger trg_add_owner after insert on public.projects for each row execute function public.add_owner_member();

-- ملف شخصي تلقائي من بيانات ديسكورد
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name, avatar_url) values (
    new.id,
    left(coalesce(new.raw_user_meta_data -> 'custom_claims' ->> 'global_name', new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''), 60),
    new.raw_user_meta_data ->> 'avatar_url'
  ) on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- الانضمام برابط دعوة
create or replace function public.join_project(code text) returns uuid
language plpgsql security definer set search_path = public as $$
declare pid uuid;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  select id into pid from public.projects where invite_code = code;
  if pid is null then raise exception 'invalid invite'; end if;
  insert into public.profiles (id) values (auth.uid()) on conflict do nothing;
  insert into public.project_members (project_id, user_id) values (pid, auth.uid()) on conflict do nothing;
  return pid;
end $$;

-- اسم المشروع لشاشة الدعوة (قبل الدخول)
create or replace function public.invite_info(code text) returns table (id uuid, name text)
language sql security definer set search_path = public stable as $$
  select p.id, p.name from public.projects p where p.invite_code = code;
$$;

-- رابط دعوة جديد (للمالك)
create or replace function public.reset_invite(p uuid) returns text
language plpgsql security definer set search_path = public as $$
declare c text := left(replace(gen_random_uuid()::text, '-', ''), 16);
begin
  update public.projects set invite_code = c where id = p and owner = auth.uid();
  if not found then raise exception 'not allowed'; end if;
  return c;
end $$;

-- ========== الصلاحيات (RLS) ==========
alter table public.profiles enable row level security;
alter table public.user_state enable row level security;
alter table public.projects enable row level security;
alter table public.project_members enable row level security;
alter table public.milestones enable row level security;
alter table public.tasks enable row level security;
alter table public.feed enable row level security;
alter table public.cheers enable row level security;
alter table public.notes enable row level security;

drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles for select to authenticated using (id = auth.uid() or public.shares_project(id));
drop policy if exists profiles_insert on public.profiles;
create policy profiles_insert on public.profiles for insert to authenticated with check (id = auth.uid());
drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists state_all on public.user_state;
create policy state_all on public.user_state for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists projects_select on public.projects;
create policy projects_select on public.projects for select to authenticated using (owner = auth.uid() or public.is_member(id));
drop policy if exists projects_insert on public.projects;
create policy projects_insert on public.projects for insert to authenticated with check (owner = auth.uid());
drop policy if exists projects_update on public.projects;
create policy projects_update on public.projects for update to authenticated using (public.is_member(id)) with check (public.is_member(id));
drop policy if exists projects_delete on public.projects;
create policy projects_delete on public.projects for delete to authenticated using (owner = auth.uid());

drop policy if exists members_select on public.project_members;
create policy members_select on public.project_members for select to authenticated using (public.is_member(project_id));
drop policy if exists members_delete on public.project_members;
create policy members_delete on public.project_members for delete to authenticated using (
  user_id = auth.uid() or exists (select 1 from public.projects p where p.id = project_id and p.owner = auth.uid())
);

drop policy if exists milestones_all on public.milestones;
create policy milestones_all on public.milestones for all to authenticated using (public.is_member(project_id)) with check (public.is_member(project_id));
drop policy if exists tasks_all on public.tasks;
create policy tasks_all on public.tasks for all to authenticated using (public.is_member(project_id)) with check (public.is_member(project_id));
drop policy if exists feed_select on public.feed;
create policy feed_select on public.feed for select to authenticated using (public.is_member(project_id));
drop policy if exists feed_insert on public.feed;
create policy feed_insert on public.feed for insert to authenticated with check (public.is_member(project_id) and (actor is null or actor = auth.uid() or type in ('task', 'milestone', 'project')));

drop policy if exists cheers_select on public.cheers;
create policy cheers_select on public.cheers for select to authenticated using (exists (select 1 from public.feed f where f.id = feed_id and public.is_member(f.project_id)));
drop policy if exists cheers_insert on public.cheers;
create policy cheers_insert on public.cheers for insert to authenticated with check (user_id = auth.uid() and exists (select 1 from public.feed f where f.id = feed_id and public.is_member(f.project_id)));
drop policy if exists cheers_delete on public.cheers;
create policy cheers_delete on public.cheers for delete to authenticated using (user_id = auth.uid());

drop policy if exists notes_select on public.notes;
create policy notes_select on public.notes for select to authenticated using (public.is_member(project_id));
drop policy if exists notes_insert on public.notes;
create policy notes_insert on public.notes for insert to authenticated with check (author = auth.uid() and public.is_member(project_id));
drop policy if exists notes_delete on public.notes;
create policy notes_delete on public.notes for delete to authenticated using (author = auth.uid());

revoke execute on function public.join_project(text) from anon;
revoke execute on function public.reset_invite(uuid) from anon;
grant execute on function public.invite_info(text) to anon, authenticated;

-- ========== التحديث اللحظي ==========
do $$
declare t text;
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    foreach t in array array['projects', 'project_members', 'milestones', 'tasks', 'feed', 'cheers', 'notes'] loop
      if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = t) then
        execute format('alter publication supabase_realtime add table public.%I', t);
      end if;
    end loop;
  end if;
end $$;
