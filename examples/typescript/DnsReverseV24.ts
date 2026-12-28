// Reverse DNS Lookup (v2.4): GET https://api.whoisfreaks.com/v2.4/dns/reverse
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx DnsReverseV24.ts
import { Configuration, DNSApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new DNSApi(config);

// dnsReverseV24({ value, type, exact?, page?, sort?, sortBy?, format? })
//   value (string, required): What to search for; what fits depends on type. For a and aaaa, an IP address ...
//   type ("a" | "mx" | "cname" | "ns" | "aaaa" | "txt" | "soa" | "spf", required): DNS record type to search by
//   exact (boolean, optional): Set true to match value exactly. Defaults to false, where value is treated as...; default false
//   page (number, optional): Page of results to return. Defaults to 1; default 1
//   sort ("asc" | "desc", optional): Sort direction. Omit to leave the results unsorted
//   sortBy ("firstSeen" | "lastSeen", optional): Field to sort on. Only applies when sort is given; default "lastSeen"
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const result = await api.dnsReverseV24({ value: "8.8.8.8", type: "a", page: 1 });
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
