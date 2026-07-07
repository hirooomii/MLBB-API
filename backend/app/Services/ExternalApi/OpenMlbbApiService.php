<?php

namespace App\Services\ExternalApi;

use App\Exceptions\ExternalApiException;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class OpenMlbbApiService
{
    protected const HERO_JSON  = 'https://raw.githubusercontent.com/p3hndrx/MLBB-API/main/v1/hero-meta-final.json';
    protected const ITEM_JSON  = 'https://raw.githubusercontent.com/p3hndrx/MLBB-API/main/v1/item-meta-final.json';
    protected const EMBLEM_JSON = 'https://raw.githubusercontent.com/p3hndrx/MLBB-API/main/v1/emblem-meta-final.json';
    protected const CACHE_TTL  = 86400; // 24h — static data

    // ---------------------------------------------------------------
    // Internal helpers
    // ---------------------------------------------------------------

    private function fetchHeroes(): array
    {
        return Cache::remember('mlbb_heroes_raw', self::CACHE_TTL, function () {
            $r = Http::timeout(20)
                ->withHeaders(['User-Agent' => 'MLBB-Stats/1.0'])
                ->get(self::HERO_JSON);

            if (! $r->successful()) {
                throw new ExternalApiException('github', $r->status(), 'Failed to fetch hero data from GitHub');
            }

            $heroes = $r->json('data', []);
            return array_values(array_filter($heroes, fn($h) => ! empty($h['hero_name']) && $h['hero_name'] !== 'None'));
        });
    }

    private function normalizeHero(array $h, bool $withDetails = false): array
    {
        $slug  = $h['uid'] ?? Str::slug($h['hero_name'] ?? '');
        $roles = ! empty($h['class']) ? [$h['class']] : [];
        $lanes = array_filter($h['laning'] ?? [], fn($l) => ! empty($l));

        $base = [
            'id'          => $h['mlid'] ?? null,
            'slug'        => $slug,
            'name'        => $h['hero_name'] ?? '',
            'title'       => $h['title'] ?? null,
            'portrait_url' => $h['portrait'] ?? null,
            'splash_url'  => $h['portrait'] ?? null,
            'roles'       => $roles,
            'lanes'       => array_values($lanes),
            'specialty'   => ! empty($h['speciality']) ? implode('/', $h['speciality']) : null,
            'difficulty'  => null,
        ];

        if ($withDetails) {
            $base['skills']    = $this->normalizeSkills($h['skills'] ?? []);
            $base['counters']  = $h['counters'] ?? [];
            $base['synergies'] = $h['synergies'] ?? [];
        }

        return $base;
    }

    private function normalizeSkills(array $skills): array
    {
        return array_map(fn($s) => [
            'name'        => $s['skill_name'] ?? '',
            'type'        => $s['type'] ?? 'active',
            'icon_url'    => $s['skill_icon'] ?? null,
            'description' => isset($s['description']) ? mb_substr($s['description'], 0, 500) : '',
            'cooldown'    => $s['cooldown'] ?? null,
            'mana_cost'   => $s['manacost'] ?? null,
        ], $skills);
    }

    // ---------------------------------------------------------------
    // Public API — Hero endpoints
    // ---------------------------------------------------------------

    public function getHeroes(array $params = []): array
    {
        $heroes = $this->fetchHeroes();

        if (! empty($params['role'])) {
            $role   = strtolower($params['role']);
            $heroes = array_values(array_filter($heroes, fn($h) => strtolower($h['class'] ?? '') === $role));
        }

        if (! empty($params['lane'])) {
            $lane   = strtolower($params['lane']);
            $heroes = array_values(array_filter($heroes, function ($h) use ($lane) {
                return in_array($lane, array_map('strtolower', $h['laning'] ?? []));
            }));
        }

        $size  = (int) ($params['size'] ?? 50);
        $page  = max(1, (int) ($params['page'] ?? 1));
        $total = count($heroes);
        $slice = array_slice($heroes, ($page - 1) * $size, $size);

        return [
            'data' => array_map(fn($h) => $this->normalizeHero($h), $slice),
            'meta' => ['total' => $total, 'page' => $page, 'size' => $size],
        ];
    }

    public function getHeroDetail(string $slug): array
    {
        $heroes = $this->fetchHeroes();
        $hero   = null;

        foreach ($heroes as $h) {
            $heroSlug = $h['uid'] ?? Str::slug($h['hero_name'] ?? '');
            if ($heroSlug === $slug || (string) ($h['mlid'] ?? '') === $slug || strtolower($h['hero_name'] ?? '') === strtolower($slug)) {
                $hero = $h;
                break;
            }
        }

        if (! $hero) {
            throw new ExternalApiException('github', 404, "Hero '{$slug}' not found");
        }

        return ['data' => $this->normalizeHero($hero, true)];
    }

    public function getHeroStats(string $heroId, string $rank = 'all', int $days = 7): array
    {
        // Stats not available in static data — return empty structure
        return [
            'data'   => ['win_rate' => null, 'pick_rate' => null, 'ban_rate' => null, 'rank_bracket' => $rank],
            'notice' => 'Live stats unavailable — external API is currently down.',
        ];
    }

    public function getHeroCounters(string $heroId): array
    {
        $heroes = $this->fetchHeroes();
        foreach ($heroes as $h) {
            $slug = $h['uid'] ?? Str::slug($h['hero_name'] ?? '');
            if ($slug === $heroId || (string) ($h['mlid'] ?? '') === $heroId || strtolower($h['hero_name'] ?? '') === strtolower($heroId)) {
                $counters = array_map(fn($c) => [
                    'hero_slug'     => Str::slug($c['heroname'] ?? ''),
                    'hero_name'     => $c['heroname'] ?? '',
                    'relation_type' => 'countered_by',
                    'score'         => 1.0,
                ], $h['counters'] ?? []);

                return ['data' => $counters];
            }
        }
        return ['data' => []];
    }

    public function getHeroSynergies(string $heroId): array
    {
        $heroes = $this->fetchHeroes();
        foreach ($heroes as $h) {
            $slug = $h['uid'] ?? Str::slug($h['hero_name'] ?? '');
            if ($slug === $heroId || (string) ($h['mlid'] ?? '') === $heroId || strtolower($h['hero_name'] ?? '') === strtolower($heroId)) {
                $synergies = array_map(fn($s) => [
                    'hero_slug'     => Str::slug($s['heroname'] ?? ''),
                    'hero_name'     => $s['heroname'] ?? '',
                    'relation_type' => 'synergy',
                    'score'         => 1.0,
                ], $h['synergies'] ?? []);

                return ['data' => $synergies];
            }
        }
        return ['data' => []];
    }

    public function getHeroBuilds(string $heroId): array
    {
        return [
            'data'   => [],
            'notice' => 'Build data unavailable — external API is currently down.',
        ];
    }

    public function getTierList(string $rank = 'all'): array
    {
        $heroes = $this->fetchHeroes();

        $tierMap = [
            'Assassin'  => 'A',
            'Mage'      => 'A',
            'Fighter'   => 'B',
            'Marksman'  => 'B',
            'Tank'      => 'B',
            'Support'   => 'B',
        ];

        $entries = array_map(function ($h) use ($tierMap) {
            $role = $h['class'] ?? 'Fighter';
            return [
                'hero_slug'    => $h['uid'] ?? Str::slug($h['hero_name'] ?? ''),
                'hero_name'    => $h['hero_name'] ?? '',
                'hero_portrait' => $h['portrait'] ?? null,
                'roles'        => ! empty($h['class']) ? [$h['class']] : [],
                'tier_label'   => $tierMap[$role] ?? 'B',
                'win_rate'     => null,
                'pick_rate'    => null,
                'ban_rate'     => null,
                'rank_bracket' => 'all',
            ];
        }, $heroes);

        return [
            'data'   => $entries,
            'notice' => 'Tier data is static — live rankings unavailable while external API is down.',
        ];
    }

    // ---------------------------------------------------------------
    // Academy
    // ---------------------------------------------------------------

    public function getItems(): array
    {
        $data = Cache::remember('mlbb_items_raw', self::CACHE_TTL, function () {
            $r = Http::timeout(20)->withHeaders(['User-Agent' => 'MLBB-Stats/1.0'])->get(self::ITEM_JSON);
            return $r->successful() ? ($r->json() ?? []) : [];
        });
        return ['data' => $data];
    }

    public function getEmblems(): array
    {
        $data = Cache::remember('mlbb_emblems_raw', self::CACHE_TTL, function () {
            $r = Http::timeout(20)->withHeaders(['User-Agent' => 'MLBB-Stats/1.0'])->get(self::EMBLEM_JSON);
            return $r->successful() ? ($r->json() ?? []) : [];
        });
        return ['data' => $data];
    }

    public function getSpells(): array
    {
        return ['data' => [], 'notice' => 'Spell data unavailable.'];
    }

    // ---------------------------------------------------------------
    // Player — these require a live API; return clear error
    // ---------------------------------------------------------------

    public function searchPlayer(string $name, string $server = ''): array
    {
        throw new ExternalApiException('openmlbb', 503, 'Player search is currently unavailable — the external API is down.');
    }

    public function getPlayerDetail(string $serverId, string $playerId): array
    {
        throw new ExternalApiException('openmlbb', 503, 'Player profiles are currently unavailable — the external API is down.');
    }

    public function getPlayerHeroes(string $serverId, string $playerId): array
    {
        throw new ExternalApiException('openmlbb', 503, 'Player hero stats are currently unavailable — the external API is down.');
    }
}
