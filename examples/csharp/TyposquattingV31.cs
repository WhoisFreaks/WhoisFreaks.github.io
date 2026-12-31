// Runnable example: Typosquatting Lookup with Variant Type (v3.1) (GET /v3.1/domain/typos)
// Run it from the Getting Started project: replace Program.cs with this file, then `dotnet run`
// Parameters for typosquattingV31 (GET /v3.1/domain/typos):
//   - keyword (string, optional): Brand or label to find lookalike domains for. Pass either keyword or pattern, not both.
//   - pattern (string, optional): Wildcard search string, where '*' matches any characters. Pass either keyword or patter...
//   - pageToken (string, optional): Token from nextPageToken in the previous response, needed from page 2 onward. Send it w...
//   - includeCombos (boolean, optional): Set true to also return registered domains whose name starts with the keyword, such as ...
using System;
using WhoisFreaks.Api;
using WhoisFreaks.Client;
using WhoisFreaks.Model;

var config = new Configuration();
var apiKey = Environment.GetEnvironmentVariable("WHOISFREAKS_API_KEY")
    ?? throw new InvalidOperationException("Set the WHOISFREAKS_API_KEY environment variable");
config.AddApiKey("apiKey", apiKey);  // set once, sent with every call
var api = new TyposquattingApi(config);

TyposquattingResponseV31 result = api.TyposquattingV31(keyword: "whoisfreaks");
Console.WriteLine(result.ToJson());
