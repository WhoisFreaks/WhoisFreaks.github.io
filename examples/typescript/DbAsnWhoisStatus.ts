// ASN WHOIS Snapshot Status: GET https://files.whoisfreaks.com/v3.3/status/snapshot/asn/whois
// Run (public endpoint, no API key needed): npx tsx DbAsnWhoisStatus.ts
import { DatabasesASNWHOISApi, ResponseError } from "whoisfreaks";

// Public endpoint: no API key needed.
const api = new DatabasesASNWHOISApi();

// dbAsnWhoisStatus() takes no parameters.
async function main(): Promise<void> {
  const result = await api.dbAsnWhoisStatus();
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
