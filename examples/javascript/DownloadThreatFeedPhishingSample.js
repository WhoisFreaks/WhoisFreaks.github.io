// Download a sample of the phishing threat feed (CSV): GET https://files.whoisfreaks.com/v3.4/download/threat-feed/phishing/sample
// Run (public endpoint, no API key needed): node DownloadThreatFeedPhishingSample.js
const fs = require("node:fs");
const path = require("node:path");
const { DatabasesThreatFeedApi } = require("whoisfreaks-js");

// Public endpoint: no API key needed.
const api = new DatabasesThreatFeedApi();

// downloadThreatFeedPhishingSample() takes no parameters.
async function main() {
  const data = await api.downloadThreatFeedPhishingSample(); // a Buffer with the file's bytes
  const file = "DownloadThreatFeedPhishingSample.csv";
  fs.writeFileSync(file, data);
  console.log(`Saved ${data.length} bytes to ${path.resolve(file)}`);
}

main().catch((err) => {
  // API errors carry the HTTP status and the parsed error body
  console.error(err.status ? `HTTP ${err.status}: ${JSON.stringify(err.body)}` : err);
  process.exitCode = 1;
});
