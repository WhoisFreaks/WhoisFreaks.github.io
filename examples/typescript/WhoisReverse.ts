// Reverse WHOIS lookup by keyword, email, owner or company: GET https://api.whoisfreaks.com/v2.0/whois/reverse
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx WhoisReverse.ts
import { Configuration, WHOISApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new WHOISApi(config);

// whoisReverse({ keyword?, page?, format?, email?, owner?, company?, mode?, exact? })
//   keyword (string, optional): Domain keyword to search for. Matches every domain that contains it unless ex...
//   page (number, optional): Page number
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out
//   email (string, optional): Email address in the WHOIS record, matched exactly or with * as a wildcard
//   owner (string, optional): Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact...
//   company (string, optional): Company name in the WHOIS record. Matched as a phrase unless exact is true
//   mode ("default" | "mini", optional): default returns each full WHOIS record. mini returns only num, domain_name, c...; default "default"
//   exact (boolean, optional): Set true to match keyword, owner or company exactly. Defaults to false; default false
async function main(): Promise<void> {
  const result = await api.whoisReverse({ page: 1 });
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
