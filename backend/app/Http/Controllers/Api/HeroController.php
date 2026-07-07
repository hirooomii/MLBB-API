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

            return response()->json(array_merge(['status' => 'ok'], $result));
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
            return response()->json(array_merge(['status' => 'ok'], $result));
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }

    public function stats(Request $request, string $slug): JsonResponse
    {
        try {
            $result = $this->api->getHeroStats(
                $slug,
                $request->get('rank', 'all'),
                (int) $request->get('days', 7)
            );
            return response()->json(array_merge(['status' => 'ok'], $result));
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }

    public function counters(string $slug): JsonResponse
    {
        try {
            $result = $this->api->getHeroCounters($slug);
            return response()->json(array_merge(['status' => 'ok'], $result));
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
            $result = $this->api->getHeroSynergies($slug);
            return response()->json(array_merge(['status' => 'ok'], $result));
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }
}
