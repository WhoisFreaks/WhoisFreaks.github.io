"""Contact Details Lookup: GET https://api.whoisfreaks.com/v1.0/contact-details

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python ContactDetails.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.ContactDetailsApi(client)

    # contact_details parameters:
    #   domain_name (str, required): The website to look up, e.g. cloudflare.com or shop.example.com. A full URL a...
    #   type (str, optional, keyword): Returns only that type (any case), best first, with only that type's total. L...; one of email, phone, fax
    #   page (int, optional, keyword): Page number, starting at 1. Each page holds up to 100 contacts; default 1
    result = api.contact_details("cloudflare.com", page=1)
    print(json.dumps(result.to_dict(), indent=2))
