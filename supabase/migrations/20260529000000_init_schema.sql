-- Create public.users table
create table if not exists public.users (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  role text not null check (role in ('admin', 'user')) default 'user',
  full_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on public.users
alter table public.users enable row level security;

-- Policies for public.users
create policy "Allow authenticated users to read profiles" on public.users
  for select to authenticated
  using (true);

create policy "Allow users to update their own profiles" on public.users
  for update to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Create public.materials table
create table if not exists public.materials (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  content text not null,
  type text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on public.materials
alter table public.materials enable row level security;

-- Policies for public.materials
-- 1. Read: all authenticated users can read materials
create policy "Allow authenticated to select materials" on public.materials
  for select to authenticated
  using (true);

-- 2. Write: only admin users can insert, update, or delete materials
create policy "Allow admin to insert materials" on public.materials
  for insert to authenticated
  with check (
    exists (
      select 1 from public.users
      where users.id = auth.uid() and users.role = 'admin'
    )
  );

create policy "Allow admin to update materials" on public.materials
  for update to authenticated
  using (
    exists (
      select 1 from public.users
      where users.id = auth.uid() and users.role = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.users
      where users.id = auth.uid() and users.role = 'admin'
    )
  );

create policy "Allow admin to delete materials" on public.materials
  for delete to authenticated
  using (
    exists (
      select 1 from public.users
      where users.id = auth.uid() and users.role = 'admin'
    )
  );

-- Trigger function to automatically insert new auth user into public.users
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, role, full_name)
  values (
    new.id,
    new.email,
    'user', -- default role
    coalesce(new.raw_user_meta_data->>'full_name', '')
  );
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to execute trigger function when new user is created in auth
create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
