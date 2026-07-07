import { getTierList } from '@/lib/api/tierList';
import { TierRow } from '@/components/tier-list/TierRow';
import type { TierLabel } from '@/lib/types/hero';
import type { TierEntry } from '@/lib/types/tierList';
import { TierRankFilter } from './TierRankFilter';

export const metadata = {
  title: 'Tier List | MLBB Stats',
  description: 'Current Mobile Legends Bang Bang meta tier list ranked S through D.',
};

const TIER_CONFIG: { label: TierLabel; color: string; bgColor: string }[] = [
  { label: 'S', color: 'text-yellow-300', bgColor: 'bg-yellow-500/30' },
  { label: 'A', color: 'text-orange-300', bgColor: 'bg-orange-500/30' },
  { label: 'B', color: 'text-green-300', bgColor: 'bg-green-500/30' },
  { label: 'C', color: 'text-blue-300', bgColor: 'bg-blue-500/30' },
  { label: 'D', color: 'text-gray-300', bgColor: 'bg-gray-500/30' },
];

interface TierListPageProps {
  searchParams: Promise<{ rank?: string }>;
}

export default async function TierListPage({ searchParams }: TierListPageProps) {
  const { rank = 'all' } = await searchParams;
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

  if (!backendUrl) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="rounded-xl bg-yellow-500/10 border border-yellow-500/30 p-8">
          <h2 className="text-yellow-400 font-bold text-lg mb-2">Backend Not Configured</h2>
          <p className="text-gray-400 text-sm">
            Set <code className="bg-gray-800 px-1 rounded text-yellow-300">NEXT_PUBLIC_BACKEND_URL</code> to load tier list data.
          </p>
        </div>
      </div>
    );
  }

  let entries: TierEntry[] = [];
  let error: string | null = null;

  try {
    const res = await getTierList(rank);
    entries = res.data ?? [];
  } catch (err) {
    error = err instanceof Error ? err.message : 'Failed to load tier list.';
  }

  // Group by tier label
  const grouped = TIER_CONFIG.map((tier) => ({
    ...tier,
    heroes: entries.filter((e) => e.tier_label === tier.label),
  }));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white mb-1">Tier List</h1>
        <p className="text-gray-400 text-sm">
          Current meta rankings based on win rate and pick rate data.
        </p>
      </div>

      {/* Rank filter */}
      <TierRankFilter currentRank={rank} />

      {error ? (
        <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-6 text-center mt-6">
          <p className="text-red-400 font-medium">{error}</p>
          <p className="text-gray-500 text-sm mt-1">Make sure the backend is running and accessible.</p>
        </div>
      ) : entries.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <p>No tier list data available.</p>
        </div>
      ) : (
        <div className="space-y-3 mt-6">
          {grouped.map((tier) => (
            <TierRow
              key={tier.label}
              label={tier.label}
              heroes={tier.heroes}
              color={tier.color}
              bgColor={tier.bgColor}
            />
          ))}
        </div>
      )}
    </div>
  );
}
