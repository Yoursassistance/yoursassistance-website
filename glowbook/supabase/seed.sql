-- GlowBook Seed Data
-- Creates 3 demo businesses with services and reviews
-- Run AFTER schema.sql
-- Replace the owner_id UUIDs with actual auth user IDs if needed,
-- or use a single demo owner account.

-- ──────────────────────────────────────────────
-- Demo owner (create via Supabase Auth UI or API, then insert UUID here)
-- For testing, use a placeholder UUID — update after creating auth users
-- ──────────────────────────────────────────────

do $$
declare
  demo_owner_id uuid := '00000000-0000-0000-0000-000000000001';
  ava_id uuid := uuid_generate_v4();
  jess_id uuid := uuid_generate_v4();
  noir_id uuid := uuid_generate_v4();

  -- Ava Monroe services
  ava_s1 uuid := uuid_generate_v4();
  ava_s2 uuid := uuid_generate_v4();
  ava_s3 uuid := uuid_generate_v4();

  -- Jess Beauty services
  jess_s1 uuid := uuid_generate_v4();
  jess_s2 uuid := uuid_generate_v4();
  jess_s3 uuid := uuid_generate_v4();

  -- Studio Noir services
  noir_s1 uuid := uuid_generate_v4();
  noir_s2 uuid := uuid_generate_v4();
  noir_s3 uuid := uuid_generate_v4();
begin

-- ──────────────────────────────────────────────
-- 1. Ava Monroe — Luxe template, Hair
-- ──────────────────────────────────────────────
insert into businesses (id, owner_id, slug, name, bio, location, business_type, template, hours, social_instagram, social_tiktok, is_published)
values (
  ava_id, demo_owner_id, 'ava-monroe',
  'Ava Monroe',
  'Award-winning hair colourist specialising in balayage, lived-in colour, and precision cuts. Based in Knightsbridge.',
  'Knightsbridge, London',
  'hair', 'luxe',
  '{"monday":{"open":true,"from":"09:00","to":"18:00"},"tuesday":{"open":true,"from":"09:00","to":"18:00"},"wednesday":{"open":true,"from":"09:00","to":"20:00"},"thursday":{"open":true,"from":"09:00","to":"20:00"},"friday":{"open":true,"from":"09:00","to":"18:00"},"saturday":{"open":true,"from":"10:00","to":"16:00"},"sunday":{"open":false,"from":"10:00","to":"16:00"}}',
  '@avamonroe', '@avamonroe', true
);

insert into services (id, business_id, name, price_cents, currency, duration_minutes, deposit_cents, sort_order, is_visible) values
  (ava_s1, ava_id, 'Balayage & Toning', 18000, 'AUD', 180, 5000, 0, true),
  (ava_s2, ava_id, 'Cut & Blow Dry', 8500, 'AUD', 75, null, 1, true),
  (ava_s3, ava_id, 'Keratin Treatment', 22000, 'AUD', 210, 5000, 2, true);

-- Ava reviews
insert into reviews (business_id, client_first_name, rating, text, status, created_at) values
  (ava_id, 'Sophie', 5, 'Ava is absolutely incredible. My balayage looks so natural and the colour lasts for months. 100% recommend!', 'approved', now() - interval '5 days'),
  (ava_id, 'Claire', 5, 'Best hair experience I''ve ever had. The salon is stunning and Ava is so talented. Worth every penny.', 'approved', now() - interval '12 days'),
  (ava_id, 'Natasha', 5, 'I''ve been coming to Ava for 2 years and won''t go anywhere else. She always knows exactly what I want.', 'approved', now() - interval '20 days'),
  (ava_id, 'Emma', 4, 'Great experience overall. My hair looks amazing. Booking was easy and the team are so friendly.', 'approved', now() - interval '30 days'),
  (ava_id, 'Olivia', 5, 'The keratin treatment transformed my hair! It''s so smooth and manageable now. Couldn''t be happier.', 'approved', now() - interval '45 days');

-- ──────────────────────────────────────────────
-- 2. Jess Beauty — Soft Glow template, Lashes
-- ──────────────────────────────────────────────
insert into businesses (id, owner_id, slug, name, bio, location, business_type, template, hours, social_instagram, social_whatsapp, is_published)
values (
  jess_id, demo_owner_id, 'jess-beauty',
  'Jess Beauty',
  'Certified lash & brow specialist creating beautiful, natural-looking enhancements in Shoreditch. Your eyes, elevated.',
  'Shoreditch, London',
  'lashes', 'soft_glow',
  '{"monday":{"open":false,"from":"09:00","to":"18:00"},"tuesday":{"open":true,"from":"10:00","to":"18:00"},"wednesday":{"open":true,"from":"10:00","to":"18:00"},"thursday":{"open":true,"from":"10:00","to":"19:00"},"friday":{"open":true,"from":"10:00","to":"19:00"},"saturday":{"open":true,"from":"09:00","to":"17:00"},"sunday":{"open":false,"from":"10:00","to":"16:00"}}',
  '@jessbeauty_ldn', '+447700000000', true
);

insert into services (id, business_id, name, price_cents, currency, duration_minutes, deposit_cents, sort_order, is_visible) values
  (jess_s1, jess_id, 'Classic Lash Full Set', 5500, 'AUD', 90, 1500, 0, true),
  (jess_s2, jess_id, 'Volume Lash Full Set', 8500, 'AUD', 120, 2000, 1, true),
  (jess_s3, jess_id, 'Brow Lamination & Tint', 5500, 'AUD', 60, null, 2, true);

-- Jess reviews
insert into reviews (business_id, client_first_name, rating, text, status, created_at) values
  (jess_id, 'Mia', 5, 'Jess is so talented! My lashes look incredible and she made me feel so comfortable throughout.', 'approved', now() - interval '3 days'),
  (jess_id, 'Zoe', 5, 'Best lash artist in London. The classic set looks so natural and lasts so long. Already booked my infills!', 'approved', now() - interval '8 days'),
  (jess_id, 'Hannah', 4, 'Really lovely experience. Jess is very precise and my brow lamination came out great. Will definitely return.', 'approved', now() - interval '15 days');

-- ──────────────────────────────────────────────
-- 3. Studio Noir — Bold Studio template, Barber
-- ──────────────────────────────────────────────
insert into businesses (id, owner_id, slug, name, bio, location, business_type, template, hours, social_instagram, social_tiktok, is_published)
values (
  noir_id, demo_owner_id, 'studio-noir',
  'Studio Noir',
  'Premium barbering in the heart of Hackney. Sharp cuts, clean fades, hot towel shaves. Walk-ins welcome, appointments preferred.',
  'Hackney, London',
  'barber', 'bold_studio',
  '{"monday":{"open":true,"from":"09:00","to":"18:00"},"tuesday":{"open":true,"from":"09:00","to":"18:00"},"wednesday":{"open":true,"from":"09:00","to":"18:00"},"thursday":{"open":true,"from":"09:00","to":"20:00"},"friday":{"open":true,"from":"09:00","to":"20:00"},"saturday":{"open":true,"from":"09:00","to":"18:00"},"sunday":{"open":true,"from":"10:00","to":"15:00"}}',
  '@studionoir_hackney', '@studionoir', true
);

insert into services (id, business_id, name, price_cents, currency, duration_minutes, deposit_cents, sort_order, is_visible) values
  (noir_s1, noir_id, 'Haircut & Fade', 3500, 'AUD', 45, null, 0, true),
  (noir_s2, noir_id, 'Cut & Beard Trim', 4500, 'AUD', 60, null, 1, true),
  (noir_s3, noir_id, 'Hot Towel Shave', 3000, 'AUD', 30, null, 2, true);

-- Studio Noir reviews
insert into reviews (business_id, client_first_name, rating, text, status, created_at) values
  (noir_id, 'Marcus', 5, 'Best barber in East London, no debate. Always leave looking fresh. The hot towel shave is 10/10.', 'approved', now() - interval '2 days'),
  (noir_id, 'James', 5, 'Consistent, quality cuts every time. The shop has great vibes and the team always nail my fade.', 'approved', now() - interval '7 days'),
  (noir_id, 'Kai', 4, 'Really solid barbershop. Booked online in seconds. My haircut was exactly what I asked for.', 'approved', now() - interval '14 days'),
  (noir_id, 'Tom', 5, 'Been going to Studio Noir for a year. Never looked back. Top tier cuts and a great atmosphere.', 'approved', now() - interval '21 days');

end $$;
