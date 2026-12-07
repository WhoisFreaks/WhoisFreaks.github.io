// IP to City Snapshot Status: GET https://files.whoisfreaks.com/v3.3/status/snapshot/ip/city
// Run (public endpoint, no API key needed): node DbIpCityStatus.js
const { DatabasesIPGeolocationApi } = require("whoisfreaks-js");

// Public endpoint: no API key needed.
const api = new DatabasesIPGeolocationApi();

// dbIpCityStatus() takes no parameters.
async function main() {
  const result = await api.dbIpCityStatus();
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  // API errors carry the HTTP status and the parsed error body
  console.error(err.status ? `HTTP ${err.status}: ${JSON.stringify(err.body)}` : err);
  process.exitCode = 1;
});
