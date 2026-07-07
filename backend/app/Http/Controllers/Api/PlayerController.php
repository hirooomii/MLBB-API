<?php

namespace App\Http\Controllers\Api;

use App\Exceptions\ExternalApiException;
use App\Http\Controllers\Controller;
use App\Services\ExternalApi\OpenMlbbApiService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PlayerController extends Controller
{
    public function __construct(
        protected OpenMlbbApiService $api
    ) {}

    /**
     * GET /api/players/search
     */
    public function search(Request $request): JsonResponse
    {
        try {
            $result = $this->api->searchPlayer(
                $request->get('name', ''),
                $request->get('server', '')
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
     * GET /api/players/{server_id}/{player_id}
     */
    public function show(string $serverId, string $playerId): JsonResponse
    {
        try {
            $result = $this->api->getPlayerDetail($serverId, $playerId);

            return response()->json([
                'data'   => $result,
                'status' => 'ok',
            ]);
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }

    /**
     * GET /api/players/{server_id}/{player_id}/heroes
     */
    public function heroStats(string $serverId, string $playerId): JsonResponse
    {
        try {
            $result = $this->api->getPlayerHeroes($serverId, $playerId);

            return response()->json([
                'data'   => $result,
                'status' => 'ok',
            ]);
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }
}
