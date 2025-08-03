'use client';

import Image from 'next/image';
import { useState } from 'react';
import { TierLevel } from '@/types';

interface EventCardProps {
  title: string;
  description: string;
  date: string;
  tier: TierLevel;
  userTier: TierLevel;
  imagePath?: string;
}

const tierLevels: Record<TierLevel, number> = {
  'free': 0,
  'silver': 1,
  'gold': 2,
  'platinum': 3
};

// Function to get relevant placeholder image based on event title/description
const getEventImage = (title: string, description: string) => {
  const lowerTitle = title.toLowerCase();
  const lowerDesc = description.toLowerCase();
  
  if (lowerTitle.includes('meetup') || lowerTitle.includes('community')) {
    return 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=300&fit=crop';
  }
  if (lowerTitle.includes('mic') || lowerTitle.includes('music')) {
    return 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop';
  }
  if (lowerTitle.includes('workshop') || lowerTitle.includes('coding') || lowerDesc.includes('coding')) {
    return 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop';
  }
  if (lowerTitle.includes('conference') || lowerTitle.includes('tech')) {
    return 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop';
  }
  if (lowerTitle.includes('networking') || lowerTitle.includes('summit')) {
    return 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop';
  }
  if (lowerTitle.includes('hackathon')) {
    return 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop';
  }
  if (lowerTitle.includes('gala') || lowerTitle.includes('dinner') || lowerTitle.includes('celebration')) {
    return 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop';
  }
  if (lowerTitle.includes('executive') || lowerTitle.includes('vip')) {
    return 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=300&fit=crop';
  }
  
  // Default image for other events
  return 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop';
};

export default function EventCard({ title, description, date, tier, userTier, imagePath }: EventCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const canAccess = tierLevels[userTier] >= tierLevels[tier];
  const placeholderImage = getEventImage(title, description);
  
  return (
    <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden relative border border-gray-700 hover:border-gray-600 transition-colors">
      {isLoading && (
        <div className="absolute inset-0 bg-gray-700 bg-opacity-75 flex items-center justify-center z-10">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
        </div>
      )}
      
      <div className="relative h-48 bg-gray-700">
        {imagePath ? (
          <Image
            src={imagePath}
            alt={title}
            fill
            className="object-cover"
            onError={() => setError('Failed to load image')}
          />
        ) : (
          <Image
            src={placeholderImage}
            alt={title}
            fill
            className="object-cover"
            onError={() => setError('Failed to load image')}
          />
        )}
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 text-sm font-semibold rounded-full
            ${tier.toLowerCase() === 'free' ? 'bg-green-900 text-green-100' :
            tier.toLowerCase() === 'silver' ? 'bg-gray-700 text-gray-100' :
            tier.toLowerCase() === 'gold' ? 'bg-yellow-900 text-yellow-100' :
            'bg-purple-900 text-purple-100'}`}>
            {tier}
          </span>
        </div>
      </div>

      <div className="p-6">
        {error && (
          <div className="mb-4 text-red-400 text-sm">{error}</div>
        )}
        
        <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
        <p className="text-gray-300 mb-4">{description}</p>
        <div className="flex items-center text-gray-400 text-sm">
          <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {date}
        </div>

        {!canAccess && (
          <div className="mt-4 p-3 bg-yellow-900/20 border border-yellow-700/50 rounded-lg">
            <p className="text-yellow-200 text-sm">
              Upgrade to {tier} to access this event
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
