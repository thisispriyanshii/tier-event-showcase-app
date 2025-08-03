import { auth, currentUser } from "@clerk/nextjs";
import { createClient } from '@/lib/supabase';
import { TierLevel, Event } from '@/types';
import EventCard from '@/components/EventCard';
import TierUpgradePanel from '@/components/TierUpgradePanel';

const tierLevels = {
  'free': 0,
  'silver': 1,
  'gold': 2,
  'platinum': 3
};

export default async function EventsPage() {
  const { userId } = auth();
  const user = await currentUser();
  
  // Default to free tier for unauthenticated users
  const userTier = (user?.unsafeMetadata?.tier as TierLevel) || 'free';

  const supabase = createClient();
  let events: Event[] = [];

  try {
    const { data, error } = await supabase
      .from('events')
      .select('id, title, description, event_date, image_url, tier')
      .order('event_date', { ascending: true });

    if (error) {
      console.error('Supabase error:', error);
      throw new Error('Failed to fetch events');
    }

    if (!data) {
      throw new Error('No events data received');
    }

    events = data as Event[];

    return (
      <main className="min-h-screen p-8 bg-gray-900">
        <TierUpgradePanel />
        
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-white">Events</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <EventCard
                key={event.id}
                title={event.title}
                description={event.description}
                date={new Date(event.event_date).toLocaleDateString()}
                tier={event.tier}
                imagePath={event.image_url || undefined}
                userTier={userTier}
              />
            ))}
            {events.length === 0 && (
              <div className="col-span-3 text-center py-8 text-gray-400">
                No events available. Check back later!
              </div>
            )}
          </div>
        </div>
      </main>
    );
  } catch (err) {
    console.error('Error in EventsPage:', err);
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="bg-gray-800 p-8 rounded-xl shadow-lg max-w-md w-full border border-gray-700">
          <h2 className="text-2xl font-bold text-white mb-4">Unable to load events</h2>
          <p className="text-gray-300 mb-6">
            We're having trouble loading the events. Please try again later or contact support if the problem persists.
          </p>
          <p className="text-sm text-gray-400">
            Error: {err instanceof Error ? err.message : 'Unknown error'}
          </p>
        </div>
      </div>
    );
  }

    return (
    <main className="min-h-screen p-8 bg-gray-900">
      <TierUpgradePanel />
      
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-white">Events</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(events as Event[]).map((event) => (
            <EventCard
              key={event.id}
              title={event.title}
              description={event.description}
              date={new Date(event.event_date).toLocaleDateString()}
              tier={event.tier}
              imagePath={event.image_url || undefined}
              userTier={userTier}
            />
          ))}
          {events?.length === 0 && (
            <div className="col-span-3 text-center py-8 text-gray-400">
              No events available. Check back later!
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
