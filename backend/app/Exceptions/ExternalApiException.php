<?php

namespace App\Exceptions;

use RuntimeException;

class ExternalApiException extends RuntimeException
{
    protected string $service;
    protected int $statusCode;

    public function __construct(string $service, int $statusCode, string $message = '')
    {
        parent::__construct($message);
        $this->service = $service;
        $this->statusCode = $statusCode;
    }

    public function getService(): string
    {
        return $this->service;
    }

    public function getStatusCode(): int
    {
        return $this->statusCode;
    }
}
