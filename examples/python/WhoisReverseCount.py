"""Count reverse WHOIS matches: GET https://api.whoisfreaks.com/v2.0/whois/reverse/count

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python WhoisReverseCount.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.WHOISApi(client)

    # whois_reverse_count parameters:
    #   keyword (str, optional, keyword): Domain keyword to search for. Matches every domain that contains it unless ex...
    #   email (str, optional, keyword): Email address in the WHOIS record, matched exactly or with * as a wildcard
    #   owner (str, optional, keyword): Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact...
    #   company (str, optional, keyword): Company name in the WHOIS record. Matched as a phrase unless exact is true
    #   mode (str, optional, keyword): Count with the same matching as the default or mini reverse WHOIS mode. In mi...; one of default, mini; default "default"
    #   exact (bool, optional, keyword): Set true to match keyword, owner or company exactly. Defaults to false; default False
    #   includes (str, optional, keyword): Contact types an email search looks in: a comma-separated list of registrant,...; default "registrant"
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.whois_reverse_count()
    print(json.dumps(result.to_dict(), indent=2))
