import { apiFetch } from './client';
import type { PlayerProfile, PlayerHeroStat } from '../types/player';

export const searchPlayer = (name: string, server = '') =>
  apiFetch<{ data: PlayerProfile[]; status: string }>(`/players/search?name=${encodeURIComponent(name)}&server=${server}`);

export const getPlayer = (serverId: string, playerId: string) =>
  apiFetch<{ data: PlayerProfile; status: string }>(`/players/${serverId}/${playerId}`);

export const getPlayerHeroes = (serverId: string, playerId: string) =>
  apiFetch<{ data: PlayerHeroStat[]; status: string }>(`/players/${serverId}/${playerId}/heroes`);
