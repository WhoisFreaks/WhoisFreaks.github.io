"""Download a sample of the spam threat feed (CSV): GET https://files.whoisfreaks.com/v3.4/download/threat-feed/spam/sample

Run it (public endpoint, no API key needed):
    python DownloadThreatFeedSpamSample.py
"""
import os

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesThreatFeedApi(client)

    # download_threat_feed_spam_sample takes no parameters.
    data = api.download_threat_feed_spam_sample()  # the file's raw bytes
    path = "DownloadThreatFeedSpamSample.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
