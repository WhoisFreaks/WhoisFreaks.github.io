// SSL certificate lookup (v2.0): GET https://api.whoisfreaks.com/v2.0/ssl/live
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx SslLookupV2.ts
import { Configuration, SSLApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new SSLApi(config);

// sslLookupV2({ domainName, chain?, sslRaw?, format? })
//   domainName (string, required): Domain to fetch the certificates for
//   chain (boolean, optional): Set true to include the full certificate chain, up to the root; default false
//   sslRaw (boolean, optional): Set true to include the raw PEM text of the certificates; default false
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const result = await api.sslLookupV2({ domainName: "whoisfreaks.com" });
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
