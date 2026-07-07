'use client';

import { useState } from 'react';
import { PlayerSearchForm } from '@/components/players/PlayerSearchForm';
import { searchPlayer } from '@/lib/api/players';
import type { PlayerProfile } from '@/lib/types/player';
import { formatRate } from '@/lib/utils';
import { User } from 'lucide-react';

export default function PlayersPage() {
  const [results, setResults] = useState<PlayerProfile[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

  async function handleSearch(name: string, server: string) {
    if (!backendUrl) return;
    setIsLoading(true);
    setError(null);
    setSearched(true);
    try {
      const res = await searchPlayer(name, server);
      setResults(res.data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed. Please try again.');
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white mb-1">Player Search</h1>
        <p className="text-gray-400 text-sm">
          Look up any player by name to view their stats and hero performance.
        </p>
      </div>

      {!backendUrl ? (
        <div className="rounded-xl bg-yellow-500/10 border border-yellow-500/30 p-8 text-center">
          <h2 className="text-yellow-400 font-bold text-lg mb-2">Backend Not Configured</h2>
          <p className="text-gray-400 text-sm">
            Set{' '}
            <code className="bg-gray-800 px-1 rounded text-yellow-300">NEXT_PUBLIC_BACKEND_URL</code>{' '}
            in your{' '}
            <code className="bg-gray-800 px-1 rounded text-yellow-300">.env.local</code>{' '}
            to enable player search.
          </p>
        </div>
      ) : (
        <>
          {/* Maintenance notice */}
          <div className="rounded-xl bg-yellow-500/10 border border-yellow-500/30 p-5 mb-8 flex items-start gap-3">
            <span className="text-yellow-400 text-lg shrink-0">⚠</span>
            <div>
              <p className="text-yellow-300 font-semibold text-sm">Player Search Temporarily Unavailable</p>
              <p className="text-gray-400 text-sm mt-1">
                The external MLBB player API (<code className="text-gray-300 bg-gray-800 px-1 rounded">openmlbb.fastapicloud.dev</code>) is currently down.
                Player search will be restored automatically once the API comes back online.
              </p>
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-8 opacity-50 pointer-events-none select-none">
            <PlayerSearchForm onSearch={handleSearch} isLoading={isLoading} />
          </div>

          {error && !error.toLowerCase().includes('unavailable') && !error.toLowerCase().includes('down') && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-4 mb-6">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          {searched && !isLoading && !error && results.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg">No players found.</p>
              <p className="text-sm mt-1">Try a different name or server ID.</p>
            </div>
          )}

          {results.length > 0 && (
            <div className="space-y-3">
              <p className="text-gray-400 text-sm mb-4">{results.length} player(s) found</p>
              {results.map((player) => (
                <div
                  key={`${player.server_id}-${player.player_id}`}
                  className="rounded-xl bg-gray-800 border border-gray-700/50 p-4 flex items-center gap-4 hover:border-gray-600 transition-colors"
                >
                  {/* Avatar */}
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-700 border border-gray-600 shrink-0">
                    {player.avatar_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={player.avatar_url}
                        alt={player.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <User size={24} />
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-white font-bold text-base">{player.name}</h3>
                      {player.rank && (
                        <span className="text-xs bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 px-2 py-0.5 rounded">
                          {player.rank}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-500 text-xs mt-0.5">
                      Server {player.server_id} &bull; ID {player.player_id}
                      {player.level != null && ` • Lvl ${player.level}`}
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="hidden sm:flex items-center gap-6 text-sm shrink-0">
                    {player.win_rate != null && (
                      <div className="text-center">
                        <p className="text-green-400 font-semibold">{formatRate(player.win_rate)}</p>
                        <p className="text-gray-500 text-xs">Win Rate</p>
                      </div>
                    )}
                    {player.matches_played != null && (
                      <div className="text-center">
                        <p className="text-blue-400 font-semibold">{player.matches_played}</p>
                        <p className="text-gray-500 text-xs">Matches</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
