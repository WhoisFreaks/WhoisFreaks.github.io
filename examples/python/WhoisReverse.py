"""Reverse WHOIS lookup by keyword, email, owner or company: GET https://api.whoisfreaks.com/v2.0/whois/reverse

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python WhoisReverse.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.WHOISApi(client)

    # whois_reverse parameters:
    #   keyword (str, optional, keyword): Domain keyword to search for. Matches every domain that contains it unless ex...
    #   page (int, optional, keyword): Page number
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml
    #   email (str, optional, keyword): Email address in the WHOIS record, matched exactly or with * as a wildcard
    #   owner (str, optional, keyword): Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact...
    #   company (str, optional, keyword): Company name in the WHOIS record. Matched as a phrase unless exact is true
    #   mode (str, optional, keyword): default returns each full WHOIS record. mini returns only num, domain_name, c...; one of default, mini; default "default"
    #   exact (bool, optional, keyword): Set true to match keyword, owner or company exactly. Defaults to false; default False
    result = api.whois_reverse(page=1)
    print(json.dumps(result.to_dict(), indent=2))
