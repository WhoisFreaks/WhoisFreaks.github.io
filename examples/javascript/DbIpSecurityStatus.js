// IP Security Snapshot Status: GET https://files.whoisfreaks.com/v3.3/status/snapshot/ip/security
// Run (public endpoint, no API key needed): node DbIpSecurityStatus.js
const { DatabasesIPSecurityApi } = require("whoisfreaks-js");

// Public endpoint: no API key needed.
const api = new DatabasesIPSecurityApi();

// dbIpSecurityStatus() takes no parameters.
async function main() {
  const result = await api.dbIpSecurityStatus();
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  // API errors carry the HTTP status and the parsed error body
  console.error(err.status ? `HTTP ${err.status}: ${JSON.stringify(err.body)}` : err);
  process.exitCode = 1;
});
