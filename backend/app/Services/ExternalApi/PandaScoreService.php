<?php

namespace App\Services\ExternalApi;

use App\Exceptions\ExternalApiException;
use Illuminate\Http\Client\RequestException;
use Illuminate\Support\Facades\Http;

class PandaScoreService
{
    protected string $baseUrl;
    protected string $apiKey;
    protected int $timeout;

    public function __construct()
    {
        $this->baseUrl = rtrim((string) config('mlbb.pandascore.base_url', 'https://api.pandascore.co'), '/');
        $this->apiKey = (string) config('mlbb.pandascore.api_key', '');
        $this->timeout = (int) config('mlbb.pandascore.timeout', 10);
    }

    /**
     * Build a base HTTP client for PandaScore.
     */
    protected function client(): \Illuminate\Http\Client\PendingRequest
    {
        $client = Http::baseUrl($this->baseUrl)
            ->timeout($this->timeout)
            ->acceptJson();

        if ($this->apiKey !== '') {
            $client = $client->withToken($this->apiKey);
        }

        return $client;
    }

    /**
     * GET /mlbb/matches
     */
    public function getMatches(string $status = 'past', int $page = 1, int $perPage = 20): array
    {
        try {
            $response = $this->client()
                ->get('/mlbb/matches', [
                    'filter[status]' => $status,
                    'page'           => $page,
                    'per_page'       => $perPage,
                ]);

            $response->throw();

            return $response->json() ?? [];
        } catch (RequestException $e) {
            throw new ExternalApiException(
                'pandascore',
                $e->response->status(),
                'PandaScore getMatches failed: ' . $e->getMessage()
            );
        }
    }

    /**
     * GET /mlbb/matches/{id}
     */
    public function getMatch(int $id): array
    {
        try {
            $response = $this->client()
                ->get("/mlbb/matches/{$id}");

            $response->throw();

            return $response->json() ?? [];
        } catch (RequestException $e) {
            throw new ExternalApiException(
                'pandascore',
                $e->response->status(),
                'PandaScore getMatch failed: ' . $e->getMessage()
            );
        }
    }

    /**
     * GET /mlbb/tournaments
     */
    public function getTournaments(string $status = 'past', int $page = 1, int $perPage = 20): array
    {
        try {
            $response = $this->client()
                ->get('/mlbb/tournaments', [
                    'filter[status]' => $status,
                    'page'           => $page,
                    'per_page'       => $perPage,
                ]);

            $response->throw();

            return $response->json() ?? [];
        } catch (RequestException $e) {
            throw new ExternalApiException(
                'pandascore',
                $e->response->status(),
                'PandaScore getTournaments failed: ' . $e->getMessage()
            );
        }
    }

    /**
     * GET /mlbb/tournaments/{id}
     */
    public function getTournament(int $id): array
    {
        try {
            $response = $this->client()
                ->get("/mlbb/tournaments/{$id}");

            $response->throw();

            return $response->json() ?? [];
        } catch (RequestException $e) {
            throw new ExternalApiException(
                'pandascore',
                $e->response->status(),
                'PandaScore getTournament failed: ' . $e->getMessage()
            );
        }
    }

    /**
     * GET /mlbb/tournaments/{id}/matches
     */
    public function getTournamentMatches(int $tournamentId): array
    {
        try {
            $response = $this->client()
                ->get("/mlbb/tournaments/{$tournamentId}/matches");

            $response->throw();

            return $response->json() ?? [];
        } catch (RequestException $e) {
            throw new ExternalApiException(
                'pandascore',
                $e->response->status(),
                'PandaScore getTournamentMatches failed: ' . $e->getMessage()
            );
        }
    }
}
