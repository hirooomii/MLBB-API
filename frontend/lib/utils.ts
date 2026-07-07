import { clsx, type ClassValue } from 'clsx';
import type { TierLabel } from './types/hero';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatRate(rate?: number): string {
  if (rate == null) return 'N/A';
  return (rate * 100).toFixed(1) + '%';
}

export function getTierColor(tier?: TierLabel): string {
  const map: Record<TierLabel, string> = {
    S: 'text-yellow-400',
    A: 'text-orange-400',
    B: 'text-green-400',
    C: 'text-blue-400',
    D: 'text-gray-400',
  };
  return tier ? (map[tier] ?? 'text-gray-400') : 'text-gray-400';
}

export function getTierBg(tier?: TierLabel): string {
  const map: Record<TierLabel, string> = {
    S: 'bg-yellow-500/20 border-yellow-500/40',
    A: 'bg-orange-500/20 border-orange-500/40',
    B: 'bg-green-500/20 border-green-500/40',
    C: 'bg-blue-500/20 border-blue-500/40',
    D: 'bg-gray-500/20 border-gray-500/40',
  };
  return tier ? (map[tier] ?? 'bg-gray-500/20 border-gray-500/40') : 'bg-gray-500/20 border-gray-500/40';
}

export function slugify(name: string): string {
  return name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

export function formatDate(dateStr?: string): string {
  if (!dateStr) return 'TBD';
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
