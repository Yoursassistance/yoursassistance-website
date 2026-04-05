-- GlowBook Database Schema
-- Run this in your Supabase SQL editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ──────────────────────────────────────────────
-- BUSINESSES
-- ──────────────────────────────────────────────
create table if not exists businesses (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  slug text unique not null,
  name text not null,
  bio text not null default '',
  location text not null default '',
  business_type text not null check (business_type in ('hair','nails','lashes','brows','spa','barber','skincare','makeup','massage','other')),
  template text not null check (template in ('luxe','soft_glow','bold_studio','serene')),
  accent_color_override text,
  logo_url text,
  hours jsonb not null default '{}',
  social_instagram text,
  social_tiktok text,
  social_whatsapp text,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists businesses_owner_id_idx on businesses(owner_id);
create index if not exists businesses_slug_idx on businesses(slug);

-- ──────────────────────────────────────────────
-- SERVICES
-- ──────────────────────────────────────────────
create table if not exists services (
  id uuid primary key default uuid_generate_v4(),
  business_id uuid not null references businesses(id) on delete cascade,
  name text not null,
  price_cents integer not null check (price_cents >= 0),
  currency text not null default 'AUD',
  duration_minutes integer not null check (duration_minutes > 0),
  deposit_cents integer check (deposit_cents >= 0),
  sort_order integer not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists services_business_id_idx on services(business_id);

-- ──────────────────────────────────────────────
-- BOOKINGS
-- ──────────────────────────────────────────────
create table if not exists bookings (
  id uuid primary key default uuid_generate_v4(),
  business_id uuid not null references businesses(id) on delete cascade,
  service_id uuid not null references services(id) on delete restrict,
  client_first_name text not null,
  client_last_name text not null,
  client_email text not null,
  client_phone text not null,
  notes text,
  booking_date date not null,
  booking_time time not null,
  status text not null default 'confirmed' check (status in ('confirmed','cancelled','completed')),
  review_requested boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists bookings_business_id_idx on bookings(business_id);
create index if not exists bookings_date_idx on bookings(booking_date);

-- ──────────────────────────────────────────────
-- REVIEWS
-- ──────────────────────────────────────────────
create table if not exists reviews (
  id uuid primary key default uuid_generate_v4(),
  business_id uuid not null references businesses(id) on delete cascade,
  booking_id uuid references bookings(id) on delete set null,
  client_first_name text not null,
  rating integer not null check (rating between 1 and 5),
  text text not null check (char_length(text) >= 10),
  status text not null default 'pending' check (status in ('pending','approved','hidden')),
  owner_reply text,
  created_at timestamptz not null default now()
);

create index if not exists reviews_business_id_idx on reviews(business_id);
create index if not exists reviews_status_idx on reviews(status);

-- ──────────────────────────────────────────────
-- ROW LEVEL SECURITY
-- ──────────────────────────────────────────────

alter table businesses enable row level security;
alter table services enable row level security;
alter table bookings enable row level security;
alter table reviews enable row level security;

-- Businesses: owners can CRUD their own, public can read published ones
create policy "owners_manage_businesses" on businesses
  for all using (auth.uid() = owner_id);

create policy "public_read_published_businesses" on businesses
  for select using (is_published = true);

-- Services: owners manage theirs, public can read all
create policy "owners_manage_services" on services
  for all using (
    exists (select 1 from businesses where id = services.business_id and owner_id = auth.uid())
  );

create policy "public_read_services" on services
  for select using (is_visible = true);

-- Bookings: owners can read/update theirs, anyone can create
create policy "anyone_can_create_bookings" on bookings
  for insert with check (true);

create policy "owners_read_bookings" on bookings
  for select using (
    exists (select 1 from businesses where id = bookings.business_id and owner_id = auth.uid())
  );

create policy "owners_update_bookings" on bookings
  for update using (
    exists (select 1 from businesses where id = bookings.business_id and owner_id = auth.uid())
  );

-- Reviews: owners manage theirs, anyone can create pending, public reads approved
create policy "anyone_can_create_reviews" on reviews
  for insert with check (true);

create policy "public_read_approved_reviews" on reviews
  for select using (status = 'approved');

create policy "owners_manage_reviews" on reviews
  for all using (
    exists (select 1 from businesses where id = reviews.business_id and owner_id = auth.uid())
  );

-- ──────────────────────────────────────────────
-- STORAGE
-- ──────────────────────────────────────────────

-- Create the storage bucket for business logos
insert into storage.buckets (id, name, public)
values ('business-logos', 'business-logos', true)
on conflict (id) do nothing;

create policy "Authenticated users can upload logos"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'business-logos');

create policy "Anyone can view logos"
  on storage.objects for select
  using (bucket_id = 'business-logos');

create policy "Owners can update their logos"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'business-logos' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Owners can delete their logos"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'business-logos' and auth.uid()::text = (storage.foldername(name))[1]);
