export interface PlayerProfile {
  player_id: string;
  server_id: string;
  name: string;
  avatar_url?: string;
  level?: number;
  rank?: string;
  rank_score?: number;
  win_rate?: number;
  matches_played?: number;
  region?: string;
}

export interface PlayerHeroStat {
  hero_slug: string;
  hero_name: string;
  hero_portrait?: string;
  matches: number;
  wins: number;
  win_rate: number;
  kda?: number;
}
