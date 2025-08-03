'use client';

import { useUser } from '@clerk/nextjs';
import { useState } from 'react';

export default function TierUpgrade() {
  const { user } = useUser();
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  
  const setTier = async (newTier: 'free' | 'silver' | 'gold' | 'platinum') => {
    try {
      setUpdating(true);
      setError('');
      
      await user?.update({
        unsafeMetadata: { tier: newTier },
      });
      
      window.location.reload();
    } catch (err) {
      console.error('Error updating tier:', err);
      setError('Failed to update tier. Please try again.');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Try Different Tiers</h3>
      <div className="flex flex-col gap-3">
        <button
          onClick={() => setTier('free')}
          disabled={updating}
          className="w-full px-6 py-2.5 bg-emerald-100 text-emerald-800 rounded-lg font-semibold hover:bg-emerald-200 disabled:opacity-50"
        >
          Free Tier
        </button>
        <button
          onClick={() => setTier('silver')}
          disabled={updating}
          className="w-full px-6 py-2.5 bg-gray-100 text-gray-800 rounded-lg font-semibold hover:bg-gray-200 disabled:opacity-50"
        >
          Silver Tier
        </button>
        <button
          onClick={() => setTier('gold')}
          disabled={updating}
          className="w-full px-6 py-2.5 bg-yellow-100 text-yellow-800 rounded-lg font-semibold hover:bg-yellow-200 disabled:opacity-50"
        >
          Gold Tier
        </button>
        <button
          onClick={() => setTier('platinum')}
          disabled={updating}
          className="w-full px-6 py-2.5 bg-purple-100 text-purple-800 rounded-lg font-semibold hover:bg-purple-200 disabled:opacity-50"
        >
          Platinum Tier
        </button>
      </div>
      {updating && (
        <div className="mt-3 text-center text-sm text-gray-600">
          Updating tier...
        </div>
      )}
      {error && (
        <div className="mt-3 text-center text-sm text-red-600">
          {error}
        </div>
      )}
    </div>
  );
}
