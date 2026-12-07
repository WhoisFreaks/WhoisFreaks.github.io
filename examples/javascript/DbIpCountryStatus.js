// IP to Country Snapshot Status: GET https://files.whoisfreaks.com/v3.3/status/snapshot/ip/country
// Run (public endpoint, no API key needed): node DbIpCountryStatus.js
const { DatabasesIPGeolocationApi } = require("whoisfreaks-js");

// Public endpoint: no API key needed.
const api = new DatabasesIPGeolocationApi();

// dbIpCountryStatus() takes no parameters.
async function main() {
  const result = await api.dbIpCountryStatus();
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  // API errors carry the HTTP status and the parsed error body
  console.error(err.status ? `HTTP ${err.status}: ${JSON.stringify(err.body)}` : err);
  process.exitCode = 1;
});
