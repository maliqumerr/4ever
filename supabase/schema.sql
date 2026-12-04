-- 4Ever Miles Tour and Travel — Kashmir-Only Tourism Platform Schema
-- Run this in your Supabase SQL Editor

create extension if not exists "pgcrypto";

-- 1. Admin Users Table (maps Supabase Auth users to admin role)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  created_at timestamptz default now()
);

-- Helper function to check admin membership safely
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

-- 2. Kashmir Tour Packages
create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null, -- e.g. Standard, Honeymoon, Family, Adventure, Winter, Summer, Luxury, Budget
  nights integer not null check (nights >= 1),
  days integer not null check (days >= 1),
  starting_price integer, -- nullable; null means "Price on Request"
  is_sample_price boolean default true,
  short_description text not null,
  overview text not null,
  destinations_covered text[] not null default '{}',
  highlights text[] not null default '{}',
  image_url text not null,
  gallery text[] not null default '{}',
  itinerary jsonb not null default '[]',
  hotel_details text not null,
  transport_details text not null,
  meals_info text not null,
  inclusions text[] not null default '{}',
  exclusions text[] not null default '{}',
  important_info text[] not null default '{}',
  featured boolean default false,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 3. Kashmir Destinations (Jammu & Kashmir only)
create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  region text not null default 'Kashmir Valley',
  tagline text not null,
  description text not null,
  best_time_to_visit text not null,
  altitude text,
  distance_from_srinagar text,
  image_url text not null,
  gallery text[] not null default '{}',
  top_attractions text[] not null default '{}',
  activities text[] not null default '{}',
  nearby_destinations text[] not null default '{}',
  featured boolean default false,
  created_at timestamptz default now()
);

-- 4. Kashmir Hotels & Houseboats
create table if not exists public.hotels (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null, -- Luxury Hotels, Budget Hotels, Houseboats, Resorts, Homestays, Premium Cottages
  location text not null,
  description text not null,
  facilities text[] not null default '{}',
  image_url text not null,
  starting_tariff integer,
  is_sample_tariff boolean default true,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- 5. Kashmir Activities & Experiences
create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  location text not null,
  season text not null,
  duration text,
  description text not null,
  image_url text not null,
  highlights text[] not null default '{}',
  created_at timestamptz default now()
);

-- 6. Travel Blogs & Guides
create table if not exists public.blogs (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null,
  read_time text not null default '5 min read',
  excerpt text not null,
  content text not null,
  image_url text not null,
  author text not null default '4Ever Miles Editorial Team',
  is_published boolean default true,
  published_at date default current_date,
  created_at timestamptz default now()
);

-- 7. Special Offers & Gift Cards
create table if not exists public.offers (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  offer_type text not null, -- Gift Card, Seasonal Offer, Honeymoon Discount, Family Offer, Early Booking
  badge text not null,
  discount_note text not null,
  valid_till text,
  description text not null,
  image_url text not null,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- 8. Genuine Customer Reviews (Moderated — only published reviews appear publicly)
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_location text,
  avatar_url text,
  rating integer not null check (rating between 1 and 5),
  package_title text,
  experience text not null,
  review_date date not null default current_date,
  is_verified boolean default false,
  is_published boolean default false,
  created_at timestamptz default now()
);

-- 9. Our Travel Stories (Owner-curated tourist photos & experiences)
create table if not exists public.travel_stories (
  id uuid primary key default gen_random_uuid(),
  tourist_name text not null,
  location text,
  travel_date date,
  photo_url text not null,
  photos text[] not null default '{}',
  experience text not null,
  created_at timestamptz default now()
);

-- 10. Enquiries & Booking Requests (Never auto-confirmed; handled by Kashmir specialists)
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  ref_code text unique not null,
  enquiry_type text not null, -- package_booking, custom_tour, hotel_enquiry, honeymoon, offer, contact
  package_slug text,
  package_title text,
  hotel_name text,
  full_name text not null,
  mobile text not null,
  email text not null,
  travel_date text,
  adults integer default 2,
  children integer default 0,
  days integer,
  budget text,
  preferred_destinations text[] default '{}',
  hotel_category text,
  message text,
  status text not null default 'pending_review', -- pending_review, contacted, quoted, archived
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.admin_users enable row level security;
alter table public.packages enable row level security;
alter table public.destinations enable row level security;
alter table public.hotels enable row level security;
alter table public.activities enable row level security;
alter table public.blogs enable row level security;
alter table public.offers enable row level security;
alter table public.reviews enable row level security;
alter table public.travel_stories enable row level security;
alter table public.enquiries enable row level security;

-- Public read policies
create policy "Public read active packages" on public.packages for select using (is_active = true or public.is_admin());
create policy "Public read destinations" on public.destinations for select using (true);
create policy "Public read active hotels" on public.hotels for select using (is_active = true or public.is_admin());
create policy "Public read activities" on public.activities for select using (true);
create policy "Public read published blogs" on public.blogs for select using (is_published = true or public.is_admin());
create policy "Public read active offers" on public.offers for select using (is_active = true or public.is_admin());
create policy "Public read published reviews" on public.reviews for select using (is_published = true or public.is_admin());
create policy "Public read travel stories" on public.travel_stories for select using (true);

-- Public submission policies (enquiries & unapproved customer reviews)
create policy "Anyone can submit enquiry" on public.enquiries for insert with check (true);
create policy "Anyone can submit review for moderation" on public.reviews for insert with check (is_published = false and is_verified = false);

-- Admin full-management policies
create policy "Admin read admin_users" on public.admin_users for select using (auth.uid() = user_id);
create policy "Admin manage packages" on public.packages for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage destinations" on public.destinations for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage hotels" on public.hotels for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage activities" on public.activities for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage blogs" on public.blogs for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage offers" on public.offers for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage reviews" on public.reviews for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage enquiries" on public.enquiries for all using (public.is_admin()) with check (public.is_admin());

-- Storage Bucket for destination/package/hotel image uploads
insert into storage.buckets (id, name, public)
values ('kashmir-media', 'kashmir-media', true)
on conflict (id) do nothing;

create policy "Public read kashmir-media"
  on storage.objects for select
  using (bucket_id = 'kashmir-media');

create policy "Admin upload kashmir-media"
  on storage.objects for insert
  with check (bucket_id = 'kashmir-media' and public.is_admin());

create policy "Admin update kashmir-media"
  on storage.objects for update
  using (bucket_id = 'kashmir-media' and public.is_admin());

create policy "Admin delete kashmir-media"
  on storage.objects for delete
  using (bucket_id = 'kashmir-media' and public.is_admin());
