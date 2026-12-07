// Download a sample of the spam threat feed (CSV): GET https://files.whoisfreaks.com/v3.4/download/threat-feed/spam/sample
// Run (public endpoint, no API key needed): npx tsx DownloadThreatFeedSpamSample.ts
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { DatabasesThreatFeedApi, ResponseError } from "whoisfreaks";

// Public endpoint: no API key needed.
const api = new DatabasesThreatFeedApi();

// downloadThreatFeedSpamSample() takes no parameters.
async function main(): Promise<void> {
  const blob = await api.downloadThreatFeedSpamSample(); // a Blob with the file's bytes
  const file = "DownloadThreatFeedSpamSample.csv";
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
