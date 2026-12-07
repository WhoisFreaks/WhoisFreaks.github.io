// Reverse WHOIS lookup by email (v3.0): GET https://api.whoisfreaks.com/v3.0/whois/reverse
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx WhoisReverseV3.ts
import { Configuration, WHOISApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new WHOISApi(config);

// whoisReverseV3({ email, includes?, pageToken?, format? })
//   email (string, required): Email address to search for, matched exactly or with * as a wildcard
//   includes (string, optional): Contact types an email search looks in: a comma-separated list of registrant,...; default "registrant"
//   pageToken (string, optional): nextPageToken from the previous response. Leave out for the first page
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const result = await api.whoisReverseV3({ email: "admin@example.com" });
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
