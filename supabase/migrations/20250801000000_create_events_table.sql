-- Create enum for tier levels
create type tier_level as enum ('free', 'silver', 'gold', 'platinum');

-- Create events table
create table events (
    id uuid default gen_random_uuid() primary key,
    title text not null,
    description text not null,
    date timestamp with time zone not null,
    image_url text,
    tier tier_level not null default 'free',
    created_at timestamp with time zone default now(),
    updated_at timestamp with time zone default now()
);

-- Add some sample events
insert into events (title, description, date, tier) values
    ('Community Meetup', 'Join us for a casual community gathering', now() + interval '14 days', 'free'),
    ('Open Mic Night', 'A fun community event with music and stories', now() + interval '21 days', 'silver'),
    ('Workshop', 'Learn the basics of coding', now() + interval '7 days', 'gold'),
    ('VIP Event', 'Exclusive networking opportunity', now() + interval '30 days', 'platinum');

-- Enable RLS
alter table events enable row level security;

-- Create RLS policies
create policy "Public can view free events"
    on events for select
    using (tier = 'free');

create policy "Silver members can view silver events"
    on events for select
    using (
        tier = 'silver' and
        auth.role() = 'authenticated' and
        (current_user_tier() = 'silver' or current_user_tier() = 'gold' or current_user_tier() = 'platinum')
    );

create policy "Gold members can view gold events"
    on events for select
    using (
        tier = 'gold' and
        auth.role() = 'authenticated' and
        (current_user_tier() = 'gold' or current_user_tier() = 'platinum')
    );

create policy "Platinum members can view all events"
    on events for select
    using (
        auth.role() = 'authenticated' and
        current_user_tier() = 'platinum'
    );

-- Create function to get current user's tier
create or replace function current_user_tier()
returns tier_level
language plpgsql
security definer
as $$
begin
    return (
        select (metadata->>'tier')::tier_level
        from auth.users
        where id = auth.uid()
    );
end;
$$;
