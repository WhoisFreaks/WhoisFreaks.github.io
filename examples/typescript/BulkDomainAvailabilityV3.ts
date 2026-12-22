// Bulk Domain Availability Check with Lifecycle Stage (v3.0): POST https://api.whoisfreaks.com/v3.0/domain/availability
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx BulkDomainAvailabilityV3.ts
import { Configuration, DomainAvailabilityApi, ResponseError, type BulkDomainAvailabilityRequest } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new DomainAvailabilityApi(config);

// bulkDomainAvailabilityV3({ bulkDomainAvailabilityRequest, domain?, format? })
//   bulkDomainAvailabilityRequest (BulkDomainAvailabilityRequest, required): request body
//   domain (string, optional): Required for TLD-mode bulk check (base domain)
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const body: BulkDomainAvailabilityRequest = { domainNames: ["whoisfreaks.com", "example.com"] };
  const result = await api.bulkDomainAvailabilityV3({ bulkDomainAvailabilityRequest: body });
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
