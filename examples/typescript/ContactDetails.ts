// Contact Details Lookup: GET https://api.whoisfreaks.com/v1.0/contact-details
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx ContactDetails.ts
import { Configuration, ContactDetailsApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new ContactDetailsApi(config);

// contactDetails({ domainName, type?, page? })
//   domainName (string, required): The website to look up, e.g. cloudflare.com or shop.example.com. A full URL a...
//   type ("email" | "phone" | "fax", optional): Returns only that type (any case), best first, with only that type's total. L...
//   page (number, optional): Page number, starting at 1. Each page holds up to 100 contacts; default 1
async function main(): Promise<void> {
  const result = await api.contactDetails({ domainName: "cloudflare.com", page: 1 });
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
