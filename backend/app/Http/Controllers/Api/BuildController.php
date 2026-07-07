<?php

namespace App\Http\Controllers\Api;

use App\Exceptions\ExternalApiException;
use App\Http\Controllers\Controller;
use App\Services\ExternalApi\OpenMlbbApiService;
use Illuminate\Http\JsonResponse;

class BuildController extends Controller
{
    public function __construct(
        protected OpenMlbbApiService $api
    ) {}

    /**
     * GET /api/heroes/{slug}/builds
     */
    public function forHero(string $slug): JsonResponse
    {
        try {
            $result = $this->api->getHeroBuilds($slug);

            return response()->json([
                'data'   => $result,
                'status' => 'ok',
            ]);
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }

    /**
     * GET /api/academy/items
     */
    public function items(): JsonResponse
    {
        try {
            $result = $this->api->getItems();

            return response()->json([
                'data'   => $result,
                'status' => 'ok',
            ]);
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }

    /**
     * GET /api/academy/emblems
     */
    public function emblems(): JsonResponse
    {
        try {
            $result = $this->api->getEmblems();

            return response()->json([
                'data'   => $result,
                'status' => 'ok',
            ]);
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }

    /**
     * GET /api/academy/spells
     */
    public function spells(): JsonResponse
    {
        try {
            $result = $this->api->getSpells();

            return response()->json([
                'data'   => $result,
                'status' => 'ok',
            ]);
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }

    /**
     * GET /api/academy/version
     */
    public function version(): JsonResponse
    {
        return response()->json([
            'version' => config('app.version', '1.0.0'),
            'patch'   => 'latest',
        ]);
    }
}
