"""SSL certificate lookup (v2.0): GET https://api.whoisfreaks.com/v2.0/ssl/live

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python SslLookupV2.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.SSLApi(client)

    # ssl_lookup_v2 parameters:
    #   domain_name (str, required): Domain to fetch the certificates for
    #   chain (bool, optional, keyword): Set true to include the full certificate chain, up to the root; default False
    #   ssl_raw (bool, optional, keyword): Set true to include the raw PEM text of the certificates; default False
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.ssl_lookup_v2("whoisfreaks.com")
    print(json.dumps(result.to_dict(), indent=2))
