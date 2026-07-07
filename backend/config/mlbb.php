<?php

return [
    'openmlbb' => [
        'base_url' => env('OPENMLBB_BASE_URL', 'https://openmlbb.fastapicloud.dev/api'),
        'fallback_url' => env('OPENMLBB_FALLBACK_URL', 'https://mlbb.rone.dev/api'),
        'timeout' => env('OPENMLBB_TIMEOUT', 15),
    ],
    'pandascore' => [
        'base_url' => env('PANDASCORE_BASE_URL', 'https://api.pandascore.co'),
        'api_key' => env('PANDASCORE_API_KEY', ''),
        'timeout' => env('PANDASCORE_TIMEOUT', 10),
    ],
    'ttl' => [
        'heroes'      => env('CACHE_TTL_HEROES', 86400),
        'hero_stats'  => env('CACHE_TTL_HERO_STATS', 21600),
        'builds'      => env('CACHE_TTL_BUILDS', 86400),
        'counters'    => env('CACHE_TTL_COUNTERS', 21600),
        'tournaments' => env('CACHE_TTL_TOURNAMENTS', 21600),
        'items'       => env('CACHE_TTL_ITEMS', 86400),
    ],
];
