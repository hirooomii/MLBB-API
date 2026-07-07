<?php

namespace App\Http\Controllers\Api;

use App\Exceptions\ExternalApiException;
use App\Http\Controllers\Controller;
use App\Services\ExternalApi\OpenMlbbApiService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TierListController extends Controller
{
    public function __construct(
        protected OpenMlbbApiService $api
    ) {}

    /**
     * GET /api/tier-list
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $result = $this->api->getTierList($request->get('rank', 'all'));

            return response()->json([
                'data'   => $result,
                'status' => 'ok',
            ]);
        } catch (ExternalApiException $e) {
            return response()->json(['error' => $e->getMessage()], $e->getStatusCode());
        }
    }
}
