<?php

namespace App\Services\ExternalApi;

use App\Exceptions\ExternalApiException;
use Illuminate\Http\Client\RequestException;
use Illuminate\Support\Facades\Http;

class OpenMlbbApiService
{
    protected string $baseUrl;
    protected int $timeout;

    public function __construct()
    {
        $this->baseUrl = rtrim((string) config('mlbb.openmlbb.base_url', 'https://openmlbb.fastapicloud.dev/api'), '/');
        $this->timeout = (int) config('mlbb.openmlbb.timeout', 15);
    }

    /**
     * Build a base HTTP client for OpenMLBB.
     */
    protected function client(): \Illuminate\Http\Client\PendingRequest
    {
        return Http::baseUrl($this->baseUrl)
            ->timeout($this->timeout)
            ->acceptJson();
    }

    /**
     * GET /heroes/all
     */
    public function getHeroes(array $params = []): array
    {
        try {
            $response = $this->client()
                ->get('/heroes/all', $params);

            $response->throw();

            return $response->json() ?? [];
        } catch (RequestException $e) {
            throw new ExternalApiException(
                'openmlbb',
                $e->response->status(),
                'OpenMLBB getHeroes failed: ' . $e->getMessage()
            );
        }
    }

    /**
     * GET /heroes/detail/{hero_id}
     */
    public function getHeroDetail(string $heroId): array
    {
        try {
            $response = $this->client()
                ->get("/heroes/detail/{$heroId}");

            $response->throw();

            return $response->json() ?? [];
        } catch (RequestException $e) {
            throw new ExternalApiException(
                'openmlbb',
                $e->response->status(),
                'OpenMLBB getHeroDetail failed: ' . $e->getMessage()
            );
        }
    }

    /**
     * GET /heroes/stats/{hero_id}
     */
    public function getHeroStats(string $heroId, string $rank = 'all', int $days = 7): array
    {
        try {
            $response = $this->client()
                ->get("/heroes/stats/{$heroId}", [
                    'rank' => $rank,
                    'days' => $days,
                ]);

            $response->throw();

            return $response->json() ?? [];
        } catch (RequestException $e) {
            throw new ExternalApiException(
                'openmlbb',
                $e->response->status(),
                'OpenMLBB getHeroStats failed: ' . $e->getMessage()
            );
        }
    }

    /**
     * GET /heroes/compatibility/{hero_id}
     */
    public function getHeroCounters(string $heroId): array
    {
        try {
            $response = $this->client()
                ->get("/heroes/compatibility/{$heroId}");

            $response->throw();

            return $response->json() ?? [];
        } catch (RequestException $e) {
            throw new ExternalApiException(
                'openmlbb',
                $e->response->status(),
                'OpenMLBB getHeroCounters failed: ' . $e->getMessage()
            );
        }
    }

    /**
     * GET /heroes/recommended/{hero_id}
     */
    public function getHeroBuilds(string $heroId): array
    {
        try {
            $response = $this->client()
                ->get("/heroes/recommended/{$heroId}");

            $response->throw();

            return $response->json() ?? [];
        } catch (RequestException $e) {
            throw new ExternalApiException(
                'openmlbb',
                $e->response->status(),
                'OpenMLBB getHeroBuilds failed: ' . $e->getMessage()
            );
        }
    }

    /**
     * GET /heroes/rank
     */
    public function getTierList(string $rank = 'all'): array
    {
        try {
            $response = $this->client()
                ->get('/heroes/rank', ['rank' => $rank]);

            $response->throw();

            return $response->json() ?? [];
        } catch (RequestException $e) {
            throw new ExternalApiException(
                'openmlbb',
                $e->response->status(),
                'OpenMLBB getTierList failed: ' . $e->getMessage()
            );
        }
    }

    /**
     * GET /players/search
     */
    public function searchPlayer(string $name, string $server = ''): array
    {
        try {
            $params = ['name' => $name];

            if ($server !== '') {
                $params['server'] = $server;
            }

            $response = $this->client()
                ->get('/players/search', $params);

            $response->throw();

            return $response->json() ?? [];
        } catch (RequestException $e) {
            throw new ExternalApiException(
                'openmlbb',
                $e->response->status(),
                'OpenMLBB searchPlayer failed: ' . $e->getMessage()
            );
        }
    }

    /**
     * GET /players/{server_id}/{player_id}
     */
    public function getPlayerDetail(string $serverId, string $playerId): array
    {
        try {
            $response = $this->client()
                ->get("/players/{$serverId}/{$playerId}");

            $response->throw();

            return $response->json() ?? [];
        } catch (RequestException $e) {
            throw new ExternalApiException(
                'openmlbb',
                $e->response->status(),
                'OpenMLBB getPlayerDetail failed: ' . $e->getMessage()
            );
        }
    }

    /**
     * GET /players/{server_id}/{player_id}/heroes
     */
    public function getPlayerHeroes(string $serverId, string $playerId): array
    {
        try {
            $response = $this->client()
                ->get("/players/{$serverId}/{$playerId}/heroes");

            $response->throw();

            return $response->json() ?? [];
        } catch (RequestException $e) {
            throw new ExternalApiException(
                'openmlbb',
                $e->response->status(),
                'OpenMLBB getPlayerHeroes failed: ' . $e->getMessage()
            );
        }
    }

    /**
     * GET /academy/equipment
     */
    public function getItems(): array
    {
        try {
            $response = $this->client()
                ->get('/academy/equipment');

            $response->throw();

            return $response->json() ?? [];
        } catch (RequestException $e) {
            throw new ExternalApiException(
                'openmlbb',
                $e->response->status(),
                'OpenMLBB getItems failed: ' . $e->getMessage()
            );
        }
    }

    /**
     * GET /academy/emblems
     */
    public function getEmblems(): array
    {
        try {
            $response = $this->client()
                ->get('/academy/emblems');

            $response->throw();

            return $response->json() ?? [];
        } catch (RequestException $e) {
            throw new ExternalApiException(
                'openmlbb',
                $e->response->status(),
                'OpenMLBB getEmblems failed: ' . $e->getMessage()
            );
        }
    }

    /**
     * GET /academy/spells
     */
    public function getSpells(): array
    {
        try {
            $response = $this->client()
                ->get('/academy/spells');

            $response->throw();

            return $response->json() ?? [];
        } catch (RequestException $e) {
            throw new ExternalApiException(
                'openmlbb',
                $e->response->status(),
                'OpenMLBB getSpells failed: ' . $e->getMessage()
            );
        }
    }
}
