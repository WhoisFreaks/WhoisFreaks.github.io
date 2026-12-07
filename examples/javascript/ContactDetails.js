// Contact Details Lookup: GET https://api.whoisfreaks.com/v1.0/contact-details
// Run: WHOISFREAKS_API_KEY=your_api_key node ContactDetails.js
const { ApiClient, ContactDetailsApi } = require("whoisfreaks-js");

// Set the API key once; the client adds it to every request.
const client = ApiClient.instance;
client.authentications["ApiKeyAuth"].apiKey = process.env.WHOISFREAKS_API_KEY;
const api = new ContactDetailsApi(client);

// contactDetails(domainName, opts)
//   domainName (string, required): The website to look up, e.g. cloudflare.com or shop.example.com. A full URL a...
//   opts.type (string, optional): Returns only that type (any case), best first, with only that type's total. L...; one of email, phone, fax
//   opts.page (number, optional): Page number, starting at 1. Each page holds up to 100 contacts; default 1
async function main() {
  const result = await api.contactDetails("cloudflare.com", { page: 1 });
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  // API errors carry the HTTP status and the parsed error body
  console.error(err.status ? `HTTP ${err.status}: ${JSON.stringify(err.body)}` : err);
  process.exitCode = 1;
});
