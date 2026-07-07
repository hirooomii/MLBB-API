import { getMatches } from '@/lib/api/tournaments';
import { MatchCard } from '@/components/tournaments/MatchCard';
import type { TournamentMatch } from '@/lib/types/tournament';

export const metadata = {
  title: 'Tournaments | MLBB Stats',
  description: 'Mobile Legends Bang Bang tournament results and match scores.',
};

export default async function TournamentsPage() {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

  if (!backendUrl) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="rounded-xl bg-yellow-500/10 border border-yellow-500/30 p-8">
          <h2 className="text-yellow-400 font-bold text-lg mb-2">Backend Not Configured</h2>
          <p className="text-gray-400 text-sm">
            Set <code className="bg-gray-800 px-1 rounded text-yellow-300">NEXT_PUBLIC_BACKEND_URL</code> to load match data.
          </p>
        </div>
      </div>
    );
  }

  let matches: TournamentMatch[] = [];
  let error: string | null = null;

  try {
    const res = await getMatches('past', 1);
    matches = res.data ?? [];
  } catch (err) {
    error = err instanceof Error ? err.message : 'Failed to load matches.';
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white mb-1">Tournaments</h1>
        <p className="text-gray-400 text-sm">Recent match results from professional tournaments.</p>
      </div>

      {error ? (
        <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-6 text-center">
          <p className="text-red-400 font-medium">{error}</p>
          <p className="text-gray-500 text-sm mt-1">Make sure the backend is running and accessible.</p>
        </div>
      ) : matches.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <p className="text-lg">No match data available.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {matches.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      )}
    </div>
  );
}
