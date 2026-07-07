import { apiFetch } from './client';
import type { TierEntry } from '../types/tierList';

export const getTierList = (rank = 'all') =>
  apiFetch<{ data: TierEntry[]; status: string }>(`/tier-list?rank=${rank}`, { next: { revalidate: 3600 } });
