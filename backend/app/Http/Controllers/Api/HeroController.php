<?php

namespace App\Http\Controllers\Api;

use App\Exceptions\ExternalApiException;
use App\Http\Controllers\Controller;
use App\Services\ExternalApi\OpenMlbbApiService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class HeroController extends Controller
{
    public function __construct(
        protected OpenMlbbApiService $api
    ) {}

    /**
     * GET /api/heroes
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $result = $this->api->getHeroes(
                $request->only(['lang', 'size', 'page', 'role', 'lane'])
            );

            return response()->json([
                'data'   => $result,
                'status' => 'ok',
            ]);
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }

    /**
     * GET /api/heroes/{slug}
     */
    public function show(string $slug): JsonResponse
    {
        try {
            $result = $this->api->getHeroDetail($slug);

            return response()->json([
                'data'   => $result,
                'status' => 'ok',
            ]);
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }

    /**
     * GET /api/heroes/{slug}/stats
     */
    public function stats(Request $request, string $slug): JsonResponse
    {
        try {
            $result = $this->api->getHeroStats(
                $slug,
                $request->get('rank', 'all'),
                (int) $request->get('days', 7)
            );

            return response()->json([
                'data'   => $result,
                'status' => 'ok',
            ]);
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }

    /**
     * GET /api/heroes/{slug}/counters
     */
    public function counters(string $slug): JsonResponse
    {
        try {
            $result = $this->api->getHeroCounters($slug);

            return response()->json([
                'data'   => $result,
                'status' => 'ok',
            ]);
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }

    /**
     * GET /api/heroes/{slug}/synergies
     * Filters the compatibility response for synergy-type entries.
     */
    public function synergies(string $slug): JsonResponse
    {
        try {
            $result = $this->api->getHeroCounters($slug);

            // The compatibility endpoint returns counters and synergies mixed.
            // Filter for entries flagged as synergy/partner type.
            $synergies = $result;
            if (isset($result['data']) && is_array($result['data'])) {
                $synergies = array_merge($result, [
                    'data' => array_values(
                        array_filter($result['data'], function ($item) {
                            $type = strtolower((string) ($item['type'] ?? $item['relationship'] ?? ''));
                            return in_array($type, ['synergy', 'partner', 'good_with', 'good with'], true);
                        })
                    ),
                ]);
            }

            return response()->json([
                'data'   => $synergies,
                'status' => 'ok',
            ]);
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }
}
