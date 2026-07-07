import type { Hero } from '@/lib/types/hero';
import { HeroCard } from './HeroCard';

interface HeroGridProps {
  heroes: Hero[];
}

export function HeroGrid({ heroes }: HeroGridProps) {
  if (heroes.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500">
        <p className="text-lg">No heroes found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {heroes.map((hero) => (
        <HeroCard key={hero.slug ?? hero.name} hero={hero} />
      ))}
    </div>
  );
}
