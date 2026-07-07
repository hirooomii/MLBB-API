'use client';

import { useRouter, usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const RANKS = [
  { value: 'all', label: 'All Ranks' },
  { value: 'mythic', label: 'Mythic' },
  { value: 'legend', label: 'Legend' },
  { value: 'epic', label: 'Epic' },
  { value: 'gold', label: 'Gold' },
];

interface TierRankFilterProps {
  currentRank: string;
}

export function TierRankFilter({ currentRank }: TierRankFilterProps) {
  const router = useRouter();
  const pathname = usePathname();

  function handleRankChange(rank: string) {
    const params = new URLSearchParams();
    if (rank !== 'all') params.set('rank', rank);
    router.push(`${pathname}${params.toString() ? '?' + params.toString() : ''}`);
  }

  return (
    <div className="flex flex-wrap gap-2">
      {RANKS.map((r) => (
        <button
          key={r.value}
          onClick={() => handleRankChange(r.value)}
          className={cn(
            'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border',
            currentRank === r.value
              ? 'bg-yellow-500 text-gray-900 border-yellow-500'
              : 'bg-gray-800 text-gray-300 border-gray-700 hover:border-yellow-500/50 hover:text-yellow-400'
          )}
        >
          {r.label}
        </button>
      ))}
    </div>
  );
}
