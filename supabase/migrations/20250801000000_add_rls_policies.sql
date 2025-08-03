-- Enable RLS
alter table events enable row level security;

-- Create policies for different tiers
create policy "Anyone can read free events"
  on events
  for select
  using (tier = 'free');

create policy "Silver members can read silver events"
  on events
  for select
  using (
    tier = 'silver' and
    exists (
      select 1
      from users
      where users.id = auth.uid()
      and (users.metadata->>'tier')::text in ('silver', 'gold', 'platinum')
    )
  );

create policy "Gold members can read gold events"
  on events
  for select
  using (
    tier = 'gold' and
    exists (
      select 1
      from users
      where users.id = auth.uid()
      and (users.metadata->>'tier')::text in ('gold', 'platinum')
    )
  );

create policy "Platinum members can read all events"
  on events
  for select
  using (
    exists (
      select 1
      from users
      where users.id = auth.uid()
      and (users.metadata->>'tier')::text = 'platinum'
    )
  );
