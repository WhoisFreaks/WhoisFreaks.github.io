// Signup Fraud Check: POST https://api.whoisfreaks.com/v1.0/signup/fraud
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx SignupFraudCheck.ts
import { Configuration, SignupFraudDetectionApi, ResponseError, type SignupFraudRequest } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new SignupFraudDetectionApi(config);

// signupFraudCheck({ signupFraudRequest })
//   signupFraudRequest (SignupFraudRequest, required): request body
async function main(): Promise<void> {
  const body: SignupFraudRequest = { email: "john.doe+trial3@quickmail-hub.xyz", ip: "185.220.101.4", country: "DE", deep_search: false };
  const result = await api.signupFraudCheck({ signupFraudRequest: body });
  console.log(JSON.stringify(result, null, 2));
}

main().catch(async (err: unknown) => {
  // API errors carry the HTTP response
  if (err instanceof ResponseError) {
    console.error(`HTTP ${err.response.status}: ${await err.response.text()}`);
  } else {
    console.error(err);
  }
  process.exitCode = 1;
});
