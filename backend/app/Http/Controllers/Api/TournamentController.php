<?php

namespace App\Http\Controllers\Api;

use App\Exceptions\ExternalApiException;
use App\Http\Controllers\Controller;
use App\Services\ExternalApi\PandaScoreService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TournamentController extends Controller
{
    public function __construct(
        protected PandaScoreService $pandascore
    ) {}

    /**
     * GET /api/tournaments
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $result = $this->pandascore->getTournaments(
                $request->get('status', 'past'),
                (int) $request->get('page', 1)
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
     * GET /api/tournaments/{id}
     */
    public function show(int $id): JsonResponse
    {
        try {
            $result = $this->pandascore->getTournament($id);

            return response()->json([
                'data'   => $result,
                'status' => 'ok',
            ]);
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }

    /**
     * GET /api/tournaments/{id}/matches
     */
    public function matches(int $id): JsonResponse
    {
        try {
            $result = $this->pandascore->getTournamentMatches($id);

            return response()->json([
                'data'   => $result,
                'status' => 'ok',
            ]);
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }

    /**
     * GET /api/matches
     */
    public function matchIndex(Request $request): JsonResponse
    {
        try {
            $result = $this->pandascore->getMatches(
                $request->get('status', 'past'),
                (int) $request->get('page', 1)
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
     * GET /api/matches/{id}
     */
    public function matchShow(int $id): JsonResponse
    {
        try {
            $result = $this->pandascore->getMatch($id);

            return response()->json([
                'data'   => $result,
                'status' => 'ok',
            ]);
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }
}
