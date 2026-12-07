// Reverse WHOIS lookup by email (v3.0): GET https://api.whoisfreaks.com/v3.0/whois/reverse
// Run: WHOISFREAKS_API_KEY=your_api_key node WhoisReverseV3.js
const { ApiClient, WHOISApi } = require("whoisfreaks-js");

// Set the API key once; the client adds it to every request.
const client = ApiClient.instance;
client.authentications["ApiKeyAuth"].apiKey = process.env.WHOISFREAKS_API_KEY;
const api = new WHOISApi(client);

// whoisReverseV3(email, opts)
//   email (string, required): Email address to search for, matched exactly or with * as a wildcard
//   opts.includes (string, optional): Contact types an email search looks in: a comma-separated list of registrant,...; default "registrant"
//   opts.pageToken (string, optional): nextPageToken from the previous response. Leave out for the first page
//   opts.format (string, optional): Response format. JSON when the parameter is left out; one of json, xml; default "json"
async function main() {
  const result = await api.whoisReverseV3("admin@example.com");
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  // API errors carry the HTTP status and the parsed error body
  console.error(err.status ? `HTTP ${err.status}: ${JSON.stringify(err.body)}` : err);
  process.exitCode = 1;
});
