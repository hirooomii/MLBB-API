<?php

use App\Http\Controllers\Api\HeroController;
use App\Http\Controllers\Api\TierListController;
use App\Http\Controllers\Api\BuildController;
use App\Http\Controllers\Api\PlayerController;
use App\Http\Controllers\Api\TournamentController;
use Illuminate\Support\Facades\Route;

Route::prefix('heroes')->group(function () {
    Route::get('/', [HeroController::class, 'index']);
    Route::get('/{slug}', [HeroController::class, 'show']);
    Route::get('/{slug}/stats', [HeroController::class, 'stats']);
    Route::get('/{slug}/counters', [HeroController::class, 'counters']);
    Route::get('/{slug}/synergies', [HeroController::class, 'synergies']);
    Route::get('/{slug}/builds', [BuildController::class, 'forHero']);
});

Route::prefix('tier-list')->group(function () {
    Route::get('/', [TierListController::class, 'index']);
});

Route::prefix('academy')->group(function () {
    Route::get('/items', [BuildController::class, 'items']);
    Route::get('/emblems', [BuildController::class, 'emblems']);
    Route::get('/spells', [BuildController::class, 'spells']);
    Route::get('/version', [BuildController::class, 'version']);
});

Route::prefix('players')->group(function () {
    Route::get('/search', [PlayerController::class, 'search']);
    Route::get('/{server_id}/{player_id}', [PlayerController::class, 'show']);
    Route::get('/{server_id}/{player_id}/heroes', [PlayerController::class, 'heroStats']);
});

Route::prefix('tournaments')->group(function () {
    Route::get('/', [TournamentController::class, 'index']);
    Route::get('/{id}', [TournamentController::class, 'show']);
    Route::get('/{id}/matches', [TournamentController::class, 'matches']);
});

Route::prefix('matches')->group(function () {
    Route::get('/', [TournamentController::class, 'matchIndex']);
    Route::get('/{id}', [TournamentController::class, 'matchShow']);
});

Route::get('/health', fn () => response()->json([
    'status'    => 'ok',
    'version'   => config('app.version', '1.0.0'),
    'timestamp' => now()->toIso8601String(),
]));
