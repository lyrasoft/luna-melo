<?php

declare(strict_types=1);

namespace Lyrasoft\Melo\Features\Payment;

use Ecpay\Sdk\Factories\Factory;
use Ecpay\Sdk\Services\CheckMacValueService;

trait EcpayTrait
{
    abstract public function getEndpoint(string $path): string;

    public function isTest(): bool
    {
        return $this->getMerchantID() === '2000132';
    }

    public function getMerchantID(): string
    {
        return $this->getEnvCredentials()[0];
    }

    public function getHashKey(): string
    {
        return $this->getEnvCredentials()[1];
    }

    public function getHashIV(): string
    {
        return $this->getEnvCredentials()[2];
    }

    public function getEcpayFactory(string $hashMethod = CheckMacValueService::METHOD_SHA256): Factory
    {
        return new Factory(
            [
                'hashKey' => $this->getHashKey(),
                'hashIv' => $this->getHashIV(),
                'hashMethod' => $hashMethod,
            ]
        );
    }

    /**
     * @return  string[]
     */
    protected function getEnvCredentials(): array
    {
        $credentials = [
            (string) env("MELO_ECPAY_MERCHANT_ID"),
            (string) env("MELO_ECPAY_HASH_KEY"),
            (string) env("MELO_ECPAY_HASH_IV"),
        ];

        if (in_array('', $credentials, true)) {
            throw new \RuntimeException(
                'ECPay credentials are not configured: MELO_ECPAY_MERCHANT_ID, MELO_ECPAY_HASH_KEY, MELO_ECPAY_HASH_IV'
            );
        }

        return $credentials;
    }
}
