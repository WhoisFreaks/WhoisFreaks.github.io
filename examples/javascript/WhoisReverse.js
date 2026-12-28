// Reverse WHOIS lookup by keyword, email, owner or company: GET https://api.whoisfreaks.com/v2.0/whois/reverse
// Run: WHOISFREAKS_API_KEY=your_api_key node WhoisReverse.js
const { ApiClient, WHOISApi } = require("whoisfreaks-js");

// Set the API key once; the client adds it to every request.
const client = ApiClient.instance;
client.authentications["ApiKeyAuth"].apiKey = process.env.WHOISFREAKS_API_KEY;
const api = new WHOISApi(client);

// whoisReverse(opts)
//   opts.keyword (string, optional): Domain keyword to search for. Matches every domain that contains it unless ex...
//   opts.page (number, optional): Page number
//   opts.format (string, optional): Response format. JSON when the parameter is left out; one of json, xml
//   opts.email (string, optional): Email address in the WHOIS record, matched exactly or with * as a wildcard
//   opts.owner (string, optional): Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact...
//   opts.company (string, optional): Company name in the WHOIS record. Matched as a phrase unless exact is true
//   opts.mode (string, optional): default returns each full WHOIS record. mini returns only num, domain_name, c...; one of default, mini; default "default"
//   opts.exact (boolean, optional): Set true to match keyword, owner or company exactly. Defaults to false; default false
async function main() {
  const result = await api.whoisReverse({ page: 1 });
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  // API errors carry the HTTP status and the parsed error body
  console.error(err.status ? `HTTP ${err.status}: ${JSON.stringify(err.body)}` : err);
  process.exitCode = 1;
});
