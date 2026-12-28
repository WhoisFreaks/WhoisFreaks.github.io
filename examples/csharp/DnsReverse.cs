// Runnable example: Reverse DNS Lookup (GET /v2.1/dns/reverse)
// Run it from the Getting Started project: replace Program.cs with this file, then `dotnet run`
// Parameters for dnsReverse (GET /v2.1/dns/reverse):
//   - value (string, required): What to search for; what fits depends on type. For a and aaaa, an IP address or a CIDR ...
//   - type (string (one of: a, mx, cname, ns, aaaa, txt, soa, spf), required): DNS record type to search by.
//   - exact (boolean, optional): Set true to match value exactly. Defaults to false, where value is treated as a pattern...
//   - page (integer, optional): Page of results to return. Defaults to 1.
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
//   - sort (string (one of: asc, desc), optional): Sort direction. Omit to leave the results unsorted.
using System;
using WhoisFreaks.Api;
using WhoisFreaks.Client;
using WhoisFreaks.Model;

var config = new Configuration();
var apiKey = Environment.GetEnvironmentVariable("WHOISFREAKS_API_KEY")
    ?? throw new InvalidOperationException("Set the WHOISFREAKS_API_KEY environment variable");
config.AddApiKey("apiKey", apiKey);  // set once, sent with every call
var api = new DNSApi(config);

ReverseDnsResponse result = api.DnsReverse("8.8.8.8", "a", page: 1);
Console.WriteLine(result.ToJson());
