// Count reverse WHOIS matches: GET https://api.whoisfreaks.com/v2.0/whois/reverse/count
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx WhoisReverseCount.ts
import { Configuration, WHOISApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new WHOISApi(config);

// whoisReverseCount({ keyword?, email?, owner?, company?, mode?, exact?, includes?, format? })
//   keyword (string, optional): Domain keyword to search for. Matches every domain that contains it unless ex...
//   email (string, optional): Email address in the WHOIS record, matched exactly or with * as a wildcard
//   owner (string, optional): Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact...
//   company (string, optional): Company name in the WHOIS record. Matched as a phrase unless exact is true
//   mode ("default" | "mini", optional): Count with the same matching as the default or mini reverse WHOIS mode. In mi...; default "default"
//   exact (boolean, optional): Set true to match keyword, owner or company exactly. Defaults to false; default false
//   includes (string, optional): Contact types an email search looks in: a comma-separated list of registrant,...; default "registrant"
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const result = await api.whoisReverseCount();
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
