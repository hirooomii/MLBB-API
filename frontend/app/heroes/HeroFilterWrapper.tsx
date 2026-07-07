'use client';

import { useState, useMemo } from 'react';
import { HeroFilter } from '@/components/heroes/HeroFilter';
import { HeroGrid } from '@/components/heroes/HeroGrid';
import type { Hero } from '@/lib/types/hero';

interface HeroFilterWrapperProps {
  initialHeroes: Hero[];
}

export function HeroFilterWrapper({ initialHeroes }: HeroFilterWrapperProps) {
  const [filters, setFilters] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    return initialHeroes.filter((hero) => {
      if (filters.role && !hero.roles.includes(filters.role)) return false;
      if (filters.name && !hero.name.toLowerCase().includes(filters.name.toLowerCase())) return false;
      return true;
    });
  }, [initialHeroes, filters]);

  return (
    <>
      <HeroFilter onFilter={setFilters} />
      <HeroGrid heroes={filtered} />
    </>
  );
}
