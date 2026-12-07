"""IP Security Snapshot Status: GET https://files.whoisfreaks.com/v3.3/status/snapshot/ip/security

Run it (public endpoint, no API key needed):
    python DbIpSecurityStatus.py
"""
import json

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesIPSecurityApi(client)

    # db_ip_security_status takes no parameters.
    result = api.db_ip_security_status()
    print(json.dumps(result.to_dict(), indent=2))
