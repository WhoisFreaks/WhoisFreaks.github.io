// Typosquatting Lookup with Variant Type (v3.1): GET https://api.whoisfreaks.com/v3.1/domain/typos
// Run: WHOISFREAKS_API_KEY=your_api_key node TyposquattingV31.js
const { ApiClient, TyposquattingApi } = require("whoisfreaks-js");

// Set the API key once; the client adds it to every request.
const client = ApiClient.instance;
client.authentications["ApiKeyAuth"].apiKey = process.env.WHOISFREAKS_API_KEY;
const api = new TyposquattingApi(client);

// typosquattingV31(opts)
//   opts.keyword (string, optional): Brand or label to find lookalike domains for. Pass either keyword or pattern,...
//   opts.pattern (string, optional): Wildcard search string, where '*' matches any characters. Pass either keyword...
//   opts.pageToken (string, optional): Token from nextPageToken in the previous response, needed from page 2 onward....
//   opts.includeCombos (boolean, optional): Set true to also return registered domains whose name starts with the keyword...; default false
async function main() {
  const result = await api.typosquattingV31({ keyword: "whoisfreaks" });
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  // API errors carry the HTTP status and the parsed error body
  console.error(err.status ? `HTTP ${err.status}: ${JSON.stringify(err.body)}` : err);
  process.exitCode = 1;
});
