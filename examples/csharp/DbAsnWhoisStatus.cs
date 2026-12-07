// Runnable example: ASN WHOIS Snapshot Status (GET /v3.3/status/snapshot/asn/whois)
// Run it from the Getting Started project: replace Program.cs with this file, then `dotnet run`
// Parameters for dbAsnWhoisStatus (GET /v3.3/status/snapshot/asn/whois):
//   (no parameters; no API key required)
using System;
using WhoisFreaks.Api;
using WhoisFreaks.Client;
using WhoisFreaks.Model;

var config = new Configuration();
// Public endpoint: no API key needed.
var api = new DatabasesASNWHOISApi(config);

SnapshotStatus result = api.DbAsnWhoisStatus();
Console.WriteLine(result.ToJson());
