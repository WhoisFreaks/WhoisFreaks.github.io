"""Download a sample of the phishing threat feed (CSV): GET https://files.whoisfreaks.com/v3.4/download/threat-feed/phishing/sample

Run it (public endpoint, no API key needed):
    python DownloadThreatFeedPhishingSample.py
"""
import os

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesThreatFeedApi(client)

    # download_threat_feed_phishing_sample takes no parameters.
    data = api.download_threat_feed_phishing_sample()  # the file's raw bytes
    path = "DownloadThreatFeedPhishingSample.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
