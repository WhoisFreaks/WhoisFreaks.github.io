// IP to City Snapshot Status: GET https://files.whoisfreaks.com/v3.3/status/snapshot/ip/city
// Run (public endpoint, no API key needed): npx tsx DbIpCityStatus.ts
import { DatabasesIPGeolocationApi, ResponseError } from "whoisfreaks";

// Public endpoint: no API key needed.
const api = new DatabasesIPGeolocationApi();

// dbIpCityStatus() takes no parameters.
async function main(): Promise<void> {
  const result = await api.dbIpCityStatus();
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
