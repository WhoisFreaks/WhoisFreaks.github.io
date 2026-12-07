// IP WHOIS Snapshot Status: GET https://files.whoisfreaks.com/v3.3/status/snapshot/ip/whois
// Run (public endpoint, no API key needed): node DbIpWhoisStatus.js
const { DatabasesIPWHOISApi } = require("whoisfreaks-js");

// Public endpoint: no API key needed.
const api = new DatabasesIPWHOISApi();

// dbIpWhoisStatus() takes no parameters.
async function main() {
  const result = await api.dbIpWhoisStatus();
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  // API errors carry the HTTP status and the parsed error body
  console.error(err.status ? `HTTP ${err.status}: ${JSON.stringify(err.body)}` : err);
  process.exitCode = 1;
});
