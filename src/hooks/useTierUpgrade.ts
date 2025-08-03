import { useUser } from "@clerk/nextjs";
import { useState } from "react";
import { TierLevel } from "@/types";

export function useTierUpgrade() {
  const { user } = useUser();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const upgradeTier = async (newTier: TierLevel) => {
    if (!user) return;
    
    setIsLoading(true);
    setError(null);

    try {
      await user.update({
        unsafeMetadata: {
          tier: newTier
        }
      } as any);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to upgrade tier');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    upgradeTier,
    isLoading,
    error,
    currentTier: (user?.publicMetadata?.tier as TierLevel) || 'free'
  };
}
