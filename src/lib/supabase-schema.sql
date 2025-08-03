-- Drop existing type if exists
drop type if exists tier_level cascade;

-- Create enum type for tiers
create type tier_level as enum ('free', 'silver', 'gold', 'platinum');

-- Backup existing events if any
create table if not exists events_backup as select * from events;

-- Drop and recreate events table
drop table if exists events;
create table events (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text not null,
  event_date timestamp with time zone not null,
  image_url text,
  tier tier_level not null,
  created_at timestamp with time zone default now()
);

-- Seed data with existing and new events
insert into events (title, description, event_date, image_url, tier, created_at) values
-- Existing events with updated tiers
('Open Mic Night', 'A fun community event with music and stories.', '2025-08-20 00:00:00+00', '/images/events/open-mic.jpg', 'free', '2025-07-31 16:39:51.03762+00'),

-- Free tier events (additional)
('Community Meetup', 'Join us for a casual community gathering', '2025-08-15 18:00:00+00', '/images/events/community.jpg', 'free', now()),
('Open Workshop', 'Learn the basics of coding', '2025-08-20 14:00:00+00', '/images/events/coding.jpg', 'free', now()),

-- Silver tier events (upgraded from premium)
('Pro Networking Summit', 'Connect with industry professionals.', '2025-09-10 00:00:00+00', '/images/events/networking-pro.jpg', 'silver', '2025-07-31 16:39:51.03762+00'),
('Tech Conference', 'A day full of tech talks and networking', '2025-09-01 09:00:00+00', '/images/events/tech-conference.jpg', 'silver', now()),

-- Gold tier events
('Hackathon', 'Exclusive 24-hour coding competition', '2025-09-15 10:00:00+00', '/images/events/hackathon-event.jpg', 'gold', now()),
('VIP Gala Dinner', 'An exclusive event for our top members.', '2025-09-25 00:00:00+00', '/images/events/gala-dinner.jpg', 'gold', '2025-07-31 16:39:51.03762+00'),

-- Platinum tier events
('Executive Summit', 'Strategic planning with industry experts', '2025-10-01 11:00:00+00', '/images/events/executive-summit.jpg', 'platinum', now()),
('Private Gala', 'Celebration of excellence', '2025-10-10 20:00:00+00', '/images/events/platinum-gala.jpg', 'platinum', now());
