// SSL certificate lookup (v2.0): GET https://api.whoisfreaks.com/v2.0/ssl/live
// Run: WHOISFREAKS_API_KEY=your_api_key node SslLookupV2.js
const { ApiClient, SSLApi } = require("whoisfreaks-js");

// Set the API key once; the client adds it to every request.
const client = ApiClient.instance;
client.authentications["ApiKeyAuth"].apiKey = process.env.WHOISFREAKS_API_KEY;
const api = new SSLApi(client);

// sslLookupV2(domainName, opts)
//   domainName (string, required): Domain to fetch the certificates for
//   opts.chain (boolean, optional): Set true to include the full certificate chain, up to the root; default false
//   opts.sslRaw (boolean, optional): Set true to include the raw PEM text of the certificates; default false
//   opts.format (string, optional): Response format. JSON when the parameter is left out; one of json, xml; default "json"
async function main() {
  const result = await api.sslLookupV2("whoisfreaks.com");
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  // API errors carry the HTTP status and the parsed error body
  console.error(err.status ? `HTTP ${err.status}: ${JSON.stringify(err.body)}` : err);
  process.exitCode = 1;
});
