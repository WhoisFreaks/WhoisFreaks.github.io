// Count reverse WHOIS matches: GET https://api.whoisfreaks.com/v2.0/whois/reverse/count
// Run: WHOISFREAKS_API_KEY=your_api_key node WhoisReverseCount.js
const { ApiClient, WHOISApi } = require("whoisfreaks-js");

// Set the API key once; the client adds it to every request.
const client = ApiClient.instance;
client.authentications["ApiKeyAuth"].apiKey = process.env.WHOISFREAKS_API_KEY;
const api = new WHOISApi(client);

// whoisReverseCount(opts)
//   opts.keyword (string, optional): Domain keyword to search for. Matches every domain that contains it unless ex...
//   opts.email (string, optional): Email address in the WHOIS record, matched exactly or with * as a wildcard
//   opts.owner (string, optional): Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact...
//   opts.company (string, optional): Company name in the WHOIS record. Matched as a phrase unless exact is true
//   opts.mode (string, optional): Count with the same matching as the default or mini reverse WHOIS mode. In mi...; one of default, mini; default "default"
//   opts.exact (boolean, optional): Set true to match keyword, owner or company exactly. Defaults to false; default false
//   opts.includes (string, optional): Contact types an email search looks in: a comma-separated list of registrant,...; default "registrant"
//   opts.format (string, optional): Response format. JSON when the parameter is left out; one of json, xml; default "json"
async function main() {
  const result = await api.whoisReverseCount();
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  // API errors carry the HTTP status and the parsed error body
  console.error(err.status ? `HTTP ${err.status}: ${JSON.stringify(err.body)}` : err);
  process.exitCode = 1;
});
