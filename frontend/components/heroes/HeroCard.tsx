'use client';

import Link from 'next/link';
import { cn, getTierColor, getTierBg, slugify, formatRate } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import type { Hero } from '@/lib/types/hero';

const ROLE_COLORS: Record<string, string> = {
  Tank: 'bg-blue-600/30 text-blue-300 border-blue-600/40',
  Fighter: 'bg-red-600/30 text-red-300 border-red-600/40',
  Assassin: 'bg-purple-600/30 text-purple-300 border-purple-600/40',
  Mage: 'bg-indigo-600/30 text-indigo-300 border-indigo-600/40',
  Marksman: 'bg-yellow-600/30 text-yellow-300 border-yellow-600/40',
  Support: 'bg-green-600/30 text-green-300 border-green-600/40',
};

interface HeroCardProps {
  hero: Hero;
}

export function HeroCard({ hero }: HeroCardProps) {
  const slug = hero.slug ?? slugify(hero.name);

  return (
    <Link href={`/heroes/${slug}`} className="group block">
      <div className="rounded-xl bg-gray-800 overflow-hidden border border-gray-700/50 hover:border-yellow-500/50 transition-all duration-200 hover:shadow-lg hover:shadow-yellow-500/10">
        {/* Portrait */}
        <div className="relative h-40 w-full bg-gray-700 overflow-hidden">
          {hero.portrait_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={hero.portrait_url}
              alt={hero.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-800">
              <span className="text-gray-500 text-4xl font-bold">
                {hero.name.charAt(0)}
              </span>
            </div>
          )}
          {/* Tier badge overlay */}
          {hero.tier_label && (
            <div
              className={cn(
                'absolute top-2 right-2 w-7 h-7 rounded-full border flex items-center justify-center text-xs font-bold',
                getTierBg(hero.tier_label),
                getTierColor(hero.tier_label)
              )}
            >
              {hero.tier_label}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-3 space-y-2">
          <h3 className="text-white font-semibold text-sm truncate">{hero.name}</h3>

          {/* Roles */}
          <div className="flex flex-wrap gap-1">
            {hero.roles.slice(0, 2).map((role) => (
              <Badge
                key={role}
                label={role}
                className={cn(
                  'border text-xs',
                  ROLE_COLORS[role] ?? 'bg-gray-700 text-gray-300 border-gray-600'
                )}
              />
            ))}
          </div>

          {/* Win rate */}
          {hero.win_rate != null && (
            <p className="text-xs text-gray-400">
              WR:{' '}
              <span className="text-green-400 font-medium">{formatRate(hero.win_rate)}</span>
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
