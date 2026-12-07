<?php
// Signup Fraud Check
//
// Parameters for signupFraudCheck (POST /v1.0/signup/fraud):
//   - body: SignupFraudRequest (required): request body object

require __DIR__ . '/vendor/autoload.php';

use GuzzleHttp\Client;
use WhoisFreaks\Api\SignupFraudDetectionApi;
use WhoisFreaks\ApiException;
use WhoisFreaks\Configuration;
use WhoisFreaks\Model\SignupFraudRequest;

// Read the API key from the environment and set it once.
$config = Configuration::getDefaultConfiguration()
    ->setApiKey('apiKey', getenv('WHOISFREAKS_API_KEY'));

$api = new SignupFraudDetectionApi(new Client(), $config);

$request = new SignupFraudRequest([
    'email' => 'john.doe+trial3@quickmail-hub.xyz',
    'ip' => '185.220.101.4',
    'country' => 'DE',
    'deepSearch' => false,
]);

try {
    $result = $api->signupFraudCheck($request);
    echo $result, PHP_EOL;  // models print as JSON
} catch (ApiException $e) {
    fwrite(STDERR, 'Request failed: HTTP ' . $e->getCode() . ' ' . $e->getResponseBody() . PHP_EOL);
    exit(1);
}
