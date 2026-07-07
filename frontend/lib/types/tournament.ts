export interface TournamentMatch {
  id: number;
  tournament_name?: string;
  league_name?: string;
  status: 'past' | 'running' | 'upcoming';
  scheduled_at?: string;
  finished_at?: string;
  team_a_name?: string;
  team_a_image?: string;
  team_a_score?: number;
  team_b_name?: string;
  team_b_image?: string;
  team_b_score?: number;
  winner_id?: number;
  team_a_id?: number;
  team_b_id?: number;
}

export interface Tournament {
  id: number;
  name: string;
  league_name?: string;
  start_date?: string;
  end_date?: string;
  status?: string;
  logo_url?: string;
}
