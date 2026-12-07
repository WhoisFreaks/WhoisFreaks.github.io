"""IP to Country Snapshot Status: GET https://files.whoisfreaks.com/v3.3/status/snapshot/ip/country

Run it (public endpoint, no API key needed):
    python DbIpCountryStatus.py
"""
import json

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesIPGeolocationApi(client)

    # db_ip_country_status takes no parameters.
    result = api.db_ip_country_status()
    print(json.dumps(result.to_dict(), indent=2))
