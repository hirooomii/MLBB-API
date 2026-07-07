import { apiFetch } from './client';
import type { Hero, HeroCounter } from '../types/hero';
import type { HeroBuild } from '../types/build';

export const getHeroes = (params?: Record<string, string>) => {
  const qs = params ? '?' + new URLSearchParams(params).toString() : '';
  return apiFetch<{ data: Hero[]; status: string }>(`/heroes${qs}`, { next: { revalidate: 3600 } });
};

export const getHero = (slug: string) =>
  apiFetch<{ data: Hero; status: string }>(`/heroes/${slug}`, { next: { revalidate: 3600 } });

export const getHeroStats = (slug: string, rank = 'all', days = 7) =>
  apiFetch<{ data: unknown; status: string }>(`/heroes/${slug}/stats?rank=${rank}&days=${days}`);

export const getHeroCounters = (slug: string) =>
  apiFetch<{ data: HeroCounter[]; status: string }>(`/heroes/${slug}/counters`);

export const getHeroSynergies = (slug: string) =>
  apiFetch<{ data: HeroCounter[]; status: string }>(`/heroes/${slug}/synergies`);

export const getHeroBuilds = (slug: string) =>
  apiFetch<{ data: HeroBuild[]; status: string }>(`/heroes/${slug}/builds`);
