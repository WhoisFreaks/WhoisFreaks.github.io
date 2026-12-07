// ASN WHOIS Snapshot Status: GET https://files.whoisfreaks.com/v3.3/status/snapshot/asn/whois
// Run (public endpoint, no API key needed): node DbAsnWhoisStatus.js
const { DatabasesASNWHOISApi } = require("whoisfreaks-js");

// Public endpoint: no API key needed.
const api = new DatabasesASNWHOISApi();

// dbAsnWhoisStatus() takes no parameters.
async function main() {
  const result = await api.dbAsnWhoisStatus();
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  // API errors carry the HTTP status and the parsed error body
  console.error(err.status ? `HTTP ${err.status}: ${JSON.stringify(err.body)}` : err);
  process.exitCode = 1;
});
