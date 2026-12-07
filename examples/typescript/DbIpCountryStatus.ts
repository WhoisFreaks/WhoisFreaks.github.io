// IP to Country Snapshot Status: GET https://files.whoisfreaks.com/v3.3/status/snapshot/ip/country
// Run (public endpoint, no API key needed): npx tsx DbIpCountryStatus.ts
import { DatabasesIPGeolocationApi, ResponseError } from "whoisfreaks";

// Public endpoint: no API key needed.
const api = new DatabasesIPGeolocationApi();

// dbIpCountryStatus() takes no parameters.
async function main(): Promise<void> {
  const result = await api.dbIpCountryStatus();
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
