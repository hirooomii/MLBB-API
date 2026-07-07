import { apiFetch } from './client';
import type { Tournament, TournamentMatch } from '../types/tournament';

export const getTournaments = (status = 'past', page = 1) =>
  apiFetch<{ data: Tournament[]; status: string }>(`/tournaments?status=${status}&page=${page}`, { next: { revalidate: 21600 } });

export const getTournament = (id: number) =>
  apiFetch<{ data: Tournament; status: string }>(`/tournaments/${id}`);

export const getTournamentMatches = (id: number) =>
  apiFetch<{ data: TournamentMatch[]; status: string }>(`/tournaments/${id}/matches`);

export const getMatches = (status = 'past', page = 1) =>
  apiFetch<{ data: TournamentMatch[]; status: string }>(`/matches?status=${status}&page=${page}`, { next: { revalidate: 21600 } });
