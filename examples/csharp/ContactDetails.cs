// Runnable example: Contact Details Lookup (GET /v1.0/contact-details)
// Run it from the Getting Started project: replace Program.cs with this file, then `dotnet run`
// Parameters for contactDetails (GET /v1.0/contact-details):
//   - domainName (string, required): The website to look up, e.g. cloudflare.com or shop.example.com. A full URL and interna...
//   - type (string (one of: email, phone, fax), optional): Returns only that type (any case), best first, with only that type's total. Leave it ou...
//   - page (integer, optional): Page number, starting at 1. Each page holds up to 100 contacts.
using System;
using WhoisFreaks.Api;
using WhoisFreaks.Client;
using WhoisFreaks.Model;

var config = new Configuration();
var apiKey = Environment.GetEnvironmentVariable("WHOISFREAKS_API_KEY")
    ?? throw new InvalidOperationException("Set the WHOISFREAKS_API_KEY environment variable");
config.AddApiKey("apiKey", apiKey);  // set once, sent with every call
var api = new ContactDetailsApi(config);

ContactDetailsResponse result = api.ContactDetails("cloudflare.com", page: 1);
Console.WriteLine(result.ToJson());
