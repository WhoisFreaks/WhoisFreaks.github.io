"""Typosquatting Lookup with Variant Type (v3.1): GET https://api.whoisfreaks.com/v3.1/domain/typos

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python TyposquattingV31.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.TyposquattingApi(client)

    # typosquatting_v31 parameters:
    #   keyword (str, optional, keyword): Brand or label to find lookalike domains for. Pass either keyword or pattern,...
    #   pattern (str, optional, keyword): Wildcard search string, where '*' matches any characters. Pass either keyword...
    #   page_token (str, optional, keyword): Token from nextPageToken in the previous response, needed from page 2 onward....
    #   include_combos (bool, optional, keyword): Set true to also return registered domains whose name starts with the keyword...; default False
    result = api.typosquatting_v31(keyword="whoisfreaks")
    print(json.dumps(result.to_dict(), indent=2))
