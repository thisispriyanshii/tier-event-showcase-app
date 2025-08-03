export type TierLevel = 'free' | 'silver' | 'gold' | 'platinum';

export interface Event {
  id: string;
  title: string;
  description: string;
  event_date: string;
  tier: TierLevel;
  image_url: string | null;
  created_at: string;
}
