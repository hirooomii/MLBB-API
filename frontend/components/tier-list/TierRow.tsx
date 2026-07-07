'use client';

import Link from 'next/link';
import type { TierLabel } from '@/lib/types/hero';
import type { TierEntry } from '@/lib/types/tierList';
import { cn } from '@/lib/utils';

interface TierRowProps {
  label: TierLabel;
  heroes: TierEntry[];
  color: string;
  bgColor: string;
}

export function TierRow({ label, heroes, color, bgColor }: TierRowProps) {
  return (
    <div className="flex items-stretch gap-0 rounded-xl overflow-hidden border border-gray-700/50">
      {/* Tier label cell */}
      <div
        className={cn(
          'flex items-center justify-center w-14 shrink-0 font-bold text-2xl',
          bgColor,
          color
        )}
      >
        {label}
      </div>

      {/* Heroes scroll row */}
      <div className="flex-1 bg-gray-800/50 p-2 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max">
          {heroes.length === 0 ? (
            <span className="text-gray-600 text-sm px-2 py-1">No heroes</span>
          ) : (
            heroes.map((entry) => (
              <Link
                key={entry.hero_slug}
                href={`/heroes/${entry.hero_slug}`}
                title={entry.hero_name}
                className="group flex flex-col items-center gap-1 hover:scale-105 transition-transform"
              >
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-700 border border-gray-600 group-hover:border-yellow-500/60 transition-colors">
                  {entry.hero_portrait ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={entry.hero_portrait}
                      alt={entry.hero_name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm font-bold">
                      {entry.hero_name.charAt(0)}
                    </div>
                  )}
                </div>
                <span className="text-xs text-gray-400 group-hover:text-gray-200 transition-colors max-w-[48px] truncate text-center">
                  {entry.hero_name}
                </span>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
