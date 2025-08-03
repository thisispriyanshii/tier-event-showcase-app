'use client';

import { UserButton } from "@clerk/nextjs";
import { useTierUpgrade } from "@/hooks/useTierUpgrade";

export default function TierUpgradePanel() {
  const { upgradeTier, isLoading, error, currentTier } = useTierUpgrade();

  const tiers = ['free', 'silver', 'gold', 'platinum'] as const;

  return (
    <div className="fixed top-4 right-4 flex items-center gap-4">
      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-300">Your Tier:</span>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold
            ${currentTier === 'free' ? 'bg-green-900 text-green-100' :
            currentTier === 'silver' ? 'bg-gray-700 text-gray-100' :
            currentTier === 'gold' ? 'bg-yellow-900 text-yellow-100' :
            'bg-purple-900 text-purple-100'}`}>
            {currentTier.charAt(0).toUpperCase() + currentTier.slice(1)}
          </span>
        </div>
        
        {error && (
          <p className="text-red-400 text-sm">{error}</p>
        )}
        
        <div className="flex gap-2">
          {tiers.map((tier) => (
            tier !== currentTier && (
              <button
                key={tier}
                onClick={() => upgradeTier(tier)}
                disabled={isLoading}
                className={`px-3 py-1 text-sm font-medium rounded-full transition-colors
                  ${tier === 'silver' ? 'bg-gray-700 hover:bg-gray-600 text-gray-100' :
                  tier === 'gold' ? 'bg-yellow-700 hover:bg-yellow-600 text-yellow-100' :
                  tier === 'platinum' ? 'bg-purple-700 hover:bg-purple-600 text-purple-100' :
                  'bg-green-700 hover:bg-green-600 text-green-100'}
                  disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                Upgrade to {tier.charAt(0).toUpperCase() + tier.slice(1)}
              </button>
            )
          ))}
        </div>
      </div>
      <UserButton />
    </div>
  );
}
