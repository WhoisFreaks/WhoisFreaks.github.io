// Signup Fraud Check: POST https://api.whoisfreaks.com/v1.0/signup/fraud
// Run: WHOISFREAKS_API_KEY=your_api_key node SignupFraudCheck.js
const { ApiClient, SignupFraudDetectionApi, SignupFraudRequest } = require("whoisfreaks-js");

// Set the API key once; the client adds it to every request.
const client = ApiClient.instance;
client.authentications["ApiKeyAuth"].apiKey = process.env.WHOISFREAKS_API_KEY;
const api = new SignupFraudDetectionApi(client);

// signupFraudCheck(signupFraudRequest)
//   signupFraudRequest (SignupFraudRequest, required): request body
async function main() {
  const body = SignupFraudRequest.constructFromObject({ email: "john.doe+trial3@quickmail-hub.xyz", ip: "185.220.101.4", country: "DE", deep_search: false });
  const result = await api.signupFraudCheck(body);
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  // API errors carry the HTTP status and the parsed error body
  console.error(err.status ? `HTTP ${err.status}: ${JSON.stringify(err.body)}` : err);
  process.exitCode = 1;
});
