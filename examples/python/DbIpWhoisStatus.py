"""IP WHOIS Snapshot Status: GET https://files.whoisfreaks.com/v3.3/status/snapshot/ip/whois

Run it (public endpoint, no API key needed):
    python DbIpWhoisStatus.py
"""
import json

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesIPWHOISApi(client)

    # db_ip_whois_status takes no parameters.
    result = api.db_ip_whois_status()
    print(json.dumps(result.to_dict(), indent=2))
