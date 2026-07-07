import { formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';
import type { TournamentMatch } from '@/lib/types/tournament';

interface MatchCardProps {
  match: TournamentMatch;
}

const STATUS_STYLES: Record<string, string> = {
  past: 'bg-gray-700 text-gray-300',
  running: 'bg-green-500/20 text-green-400 border border-green-500/40',
  upcoming: 'bg-blue-500/20 text-blue-400 border border-blue-500/40',
};

const STATUS_LABELS: Record<string, string> = {
  past: 'Finished',
  running: 'Live',
  upcoming: 'Upcoming',
};

export function MatchCard({ match }: MatchCardProps) {
  const dateStr = match.status === 'past' ? match.finished_at : match.scheduled_at;

  return (
    <div className="rounded-xl bg-gray-800 border border-gray-700/50 p-4 hover:border-gray-600 transition-colors">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-xs text-gray-500 truncate">
          {match.tournament_name && (
            <span className="truncate">{match.tournament_name}</span>
          )}
          {match.league_name && (
            <>
              <span>&bull;</span>
              <span className="truncate">{match.league_name}</span>
            </>
          )}
        </div>
        <span
          className={cn(
            'px-2 py-0.5 rounded text-xs font-medium shrink-0 ml-2',
            STATUS_STYLES[match.status] ?? STATUS_STYLES.past
          )}
        >
          {STATUS_LABELS[match.status] ?? match.status}
        </span>
      </div>

      {/* Teams vs */}
      <div className="flex items-center justify-between gap-2">
        {/* Team A */}
        <div className="flex-1 flex flex-col items-start gap-1 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            {match.team_a_image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={match.team_a_image}
                alt={match.team_a_name ?? 'Team A'}
                className="w-6 h-6 object-contain rounded shrink-0"
              />
            )}
            <span className="font-semibold text-gray-100 text-sm truncate">
              {match.team_a_name ?? 'TBD'}
            </span>
          </div>
        </div>

        {/* Score */}
        <div className="flex items-center gap-2 shrink-0">
          {match.status === 'past' || match.status === 'running' ? (
            <span className="text-lg font-bold text-white tabular-nums">
              {match.team_a_score ?? 0}{' '}
              <span className="text-gray-500 text-sm">-</span>{' '}
              {match.team_b_score ?? 0}
            </span>
          ) : (
            <span className="text-gray-500 font-medium text-sm">vs</span>
          )}
        </div>

        {/* Team B */}
        <div className="flex-1 flex flex-col items-end gap-1 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-semibold text-gray-100 text-sm truncate">
              {match.team_b_name ?? 'TBD'}
            </span>
            {match.team_b_image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={match.team_b_image}
                alt={match.team_b_name ?? 'Team B'}
                className="w-6 h-6 object-contain rounded shrink-0"
              />
            )}
          </div>
        </div>
      </div>

      {/* Date */}
      {dateStr && (
        <p className="mt-3 text-xs text-gray-500 text-center">{formatDate(dateStr)}</p>
      )}
    </div>
  );
}
