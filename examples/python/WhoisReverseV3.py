"""Reverse WHOIS lookup by email (v3.0): GET https://api.whoisfreaks.com/v3.0/whois/reverse

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python WhoisReverseV3.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.WHOISApi(client)

    # whois_reverse_v3 parameters:
    #   email (str, required): Email address to search for, matched exactly or with * as a wildcard
    #   includes (str, optional, keyword): Contact types an email search looks in: a comma-separated list of registrant,...; default "registrant"
    #   page_token (str, optional, keyword): nextPageToken from the previous response. Leave out for the first page
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.whois_reverse_v3("admin@example.com")
    print(json.dumps(result.to_dict(), indent=2))
