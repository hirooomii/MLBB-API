import type { TierLabel } from './hero';

export interface TierEntry {
  hero_slug: string;
  hero_name: string;
  hero_portrait?: string;
  roles: string[];
  tier_label: TierLabel;
  win_rate: number;
  pick_rate: number;
  ban_rate: number;
  rank_bracket: string;
}

export interface TierGroup {
  label: TierLabel;
  color: string;
  bgColor: string;
  heroes: TierEntry[];
}
