// Typosquatting Lookup with Variant Type (v3.1): GET https://api.whoisfreaks.com/v3.1/domain/typos
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx TyposquattingV31.ts
import { Configuration, TyposquattingApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new TyposquattingApi(config);

// typosquattingV31({ keyword?, pattern?, pageToken?, includeCombos? })
//   keyword (string, optional): Brand or label to find lookalike domains for. Pass either keyword or pattern,...
//   pattern (string, optional): Wildcard search string, where '*' matches any characters. Pass either keyword...
//   pageToken (string, optional): Token from nextPageToken in the previous response, needed from page 2 onward....
//   includeCombos (boolean, optional): Set true to also return registered domains whose name starts with the keyword...; default false
async function main(): Promise<void> {
  const result = await api.typosquattingV31({ keyword: "whoisfreaks" });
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
