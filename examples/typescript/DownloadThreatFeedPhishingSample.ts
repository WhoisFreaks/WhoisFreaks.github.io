// Download a sample of the phishing threat feed (CSV): GET https://files.whoisfreaks.com/v3.4/download/threat-feed/phishing/sample
// Run (public endpoint, no API key needed): npx tsx DownloadThreatFeedPhishingSample.ts
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { DatabasesThreatFeedApi, ResponseError } from "whoisfreaks";

// Public endpoint: no API key needed.
const api = new DatabasesThreatFeedApi();

// downloadThreatFeedPhishingSample() takes no parameters.
async function main(): Promise<void> {
  const blob = await api.downloadThreatFeedPhishingSample(); // a Blob with the file's bytes
  const file = "DownloadThreatFeedPhishingSample.csv";
  await writeFile(file, new Uint8Array(await blob.arrayBuffer()));
  console.log(`Saved ${blob.size} bytes to ${resolve(file)}`);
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
