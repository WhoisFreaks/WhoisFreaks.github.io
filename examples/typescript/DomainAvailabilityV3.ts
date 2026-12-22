// Domain Availability Check with Lifecycle Stage (v3.0): GET https://api.whoisfreaks.com/v3.0/domain/availability
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx DomainAvailabilityV3.ts
import { Configuration, DomainAvailabilityApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new DomainAvailabilityApi(config);

// domainAvailabilityV3({ domain, sug?, count?, format? })
//   domain (string, required): The domain name to check
//   sug (boolean, optional): Whether to return TLD suggestions alongside the queried domain; default false
//   count (number, optional): Number of TLD suggestions to return when sug=true, from 5 to 100. A value bel...; default 5
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const result = await api.domainAvailabilityV3({ domain: "whoisfreaks.com" });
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
