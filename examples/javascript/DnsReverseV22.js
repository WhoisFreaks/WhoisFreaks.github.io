// Reverse DNS Lookup (v2.2): GET https://api.whoisfreaks.com/v2.2/dns/reverse
// Run: WHOISFREAKS_API_KEY=your_api_key node DnsReverseV22.js
const { ApiClient, DNSApi } = require("whoisfreaks-js");

// Set the API key once; the client adds it to every request.
const client = ApiClient.instance;
client.authentications["ApiKeyAuth"].apiKey = process.env.WHOISFREAKS_API_KEY;
const api = new DNSApi(client);

// dnsReverseV22(value, type, opts)
//   value (string, required): What to search for; what fits depends on type. For a and aaaa, an IP address ...
//   type (string, required): DNS record type to search by; one of a, mx, cname, ns, aaaa, txt, soa, spf
//   opts.exact (boolean, optional): Set true to match value exactly. Defaults to false, where value is treated as...; default false
//   opts.page (number, optional): Page of results to return. Defaults to 1; default 1
//   opts.sort (string, optional): Sort direction. Omit to leave the results unsorted; one of asc, desc
//   opts.sortBy (string, optional): Field to sort on. Only applies when sort is given; one of firstSeen, lastSeen; default "lastSeen"
//   opts.format (string, optional): Response format. JSON when the parameter is left out; one of json, xml; default "json"
async function main() {
  const result = await api.dnsReverseV22("8.8.8.8", "a", { page: 1 });
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  // API errors carry the HTTP status and the parsed error body
  console.error(err.status ? `HTTP ${err.status}: ${JSON.stringify(err.body)}` : err);
  process.exitCode = 1;
});
