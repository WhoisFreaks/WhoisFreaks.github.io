// Domain Availability Check with Lifecycle Stage (v3.0): GET https://api.whoisfreaks.com/v3.0/domain/availability
// Run: WHOISFREAKS_API_KEY=your_api_key node DomainAvailabilityV3.js
const { ApiClient, DomainAvailabilityApi } = require("whoisfreaks-js");

// Set the API key once; the client adds it to every request.
const client = ApiClient.instance;
client.authentications["ApiKeyAuth"].apiKey = process.env.WHOISFREAKS_API_KEY;
const api = new DomainAvailabilityApi(client);

// domainAvailabilityV3(domain, opts)
//   domain (string, required): The domain name to check
//   opts.sug (boolean, optional): Whether to return TLD suggestions alongside the queried domain; default false
//   opts.count (number, optional): Number of TLD suggestions to return when sug=true, from 5 to 100. A value bel...; default 5
//   opts.format (string, optional): Response format. JSON when the parameter is left out; one of json, xml; default "json"
async function main() {
  const result = await api.domainAvailabilityV3("whoisfreaks.com");
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  // API errors carry the HTTP status and the parsed error body
  console.error(err.status ? `HTTP ${err.status}: ${JSON.stringify(err.body)}` : err);
  process.exitCode = 1;
});
