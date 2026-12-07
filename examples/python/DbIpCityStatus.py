"""IP to City Snapshot Status: GET https://files.whoisfreaks.com/v3.3/status/snapshot/ip/city

Run it (public endpoint, no API key needed):
    python DbIpCityStatus.py
"""
import json

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesIPGeolocationApi(client)

    # db_ip_city_status takes no parameters.
    result = api.db_ip_city_status()
    print(json.dumps(result.to_dict(), indent=2))
