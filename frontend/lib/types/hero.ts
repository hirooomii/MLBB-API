export type TierLabel = 'S' | 'A' | 'B' | 'C' | 'D';

export interface HeroSkill {
  name: string;
  type: 'passive' | 'skill_1' | 'skill_2' | 'ultimate';
  icon_url?: string;
  description: string;
  cooldown?: number[];
  mana_cost?: number[];
}

export interface HeroBaseStats {
  hp?: number;
  hp_regen?: number;
  mana?: number;
  mana_regen?: number;
  physical_atk?: number;
  magic_power?: number;
  armor?: number;
  magic_resist?: number;
  attack_spd?: number;
  move_spd?: number;
}

export interface Hero {
  id?: number;
  slug?: string;
  name: string;
  title?: string;
  portrait_url?: string;
  splash_url?: string;
  roles: string[];
  lanes?: string[];
  specialty?: string;
  difficulty?: number;
  stats?: HeroBaseStats;
  skills?: HeroSkill[];
  tier_label?: TierLabel;
  win_rate?: number;
  pick_rate?: number;
  ban_rate?: number;
}

export interface HeroCounter {
  hero_slug: string;
  hero_name: string;
  hero_portrait?: string;
  relation_type: 'counter_to' | 'countered_by' | 'synergy';
  score: number;
}
