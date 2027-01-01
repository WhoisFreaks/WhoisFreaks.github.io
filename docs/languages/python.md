# Python SDK

## About

The official **WhoisFreaks Python SDK**: a complete client for WHOIS, DNS, SSL, domain availability, subdomain, IP geolocation, IP reputation, ASN, typosquatting, and domain reputation lookups, plus bulk database downloads. Query real-time and historical domain data, reverse WHOIS, and threat intelligence from Python with a single API key. Generated from the WhoisFreaks OpenAPI specification and published to PyPI.

**Keywords:** python whois api, python whois sdk, whoisfreaks python, python domain lookup, python dns api, whois api, whois lookup, domain api, dns api, dns lookup, reverse whois, historical whois, domain availability api, ssl certificate api, ip geolocation api, ip reputation api, asn lookup, subdomain finder, typosquatting api, domain reputation, threat intelligence api, domain data api, whois sdk, domain monitoring, brand protection api

- **Registry:** PyPI
- **Package:** `whoisfreaks`

## Install

```bash
pip install whoisfreaks
```

## Build from Source

Prefer to build the SDK yourself instead of installing from PyPI? Clone the Python SDK repository and build it locally:

```bash
git clone https://github.com/WhoisFreaks/whoisfreaks-python
cd whoisfreaks-python
pip install -e .   # editable local install
```

## Getting Started

A complete walkthrough from an empty directory to a running program:

1. Create a project folder with a virtual environment and install the SDK:

```bash
mkdir whoisfreaks-test && cd whoisfreaks-test
python3 -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install whoisfreaks
```

2. Create `main.py`:

```python
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    record = whoisfreaks.WHOISApi(client).whois_live("whoisfreaks.com")
    print("Domain: ", record.domain_name)
    print("Created:", record.create_date)
    print("Expires:", record.expiry_date)
```

3. Set your API key and run it:

```bash
export WHOISFREAKS_API_KEY="your_api_key"   # PowerShell: $env:WHOISFREAKS_API_KEY="your_api_key"
python main.py
```

## Configure

See [Authentication](../authentication.md) for how to obtain a key. Minimal setup:

```python
"""Live WHOIS Lookup: GET https://api.whoisfreaks.com/v2.0/whois/live

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python WhoisLive.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.WHOISApi(client)

    # whois_live parameters:
    #   domain_name (str, required): Domain to look up
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.whois_live("whoisfreaks.com")
    print(json.dumps(result.to_dict(), indent=2))
```

## Endpoints

All 105 endpoints are shown below, grouped by category. Each includes its method, path, parameters, and a runnable example. See the [full endpoint reference](../endpoints/README.md) for response shapes and field details.

### WHOIS

#### Live WHOIS Lookup

`GET /v2.0/whois/live`

```python
"""Live WHOIS Lookup: GET https://api.whoisfreaks.com/v2.0/whois/live

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python WhoisLive.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.WHOISApi(client)

    # whois_live parameters:
    #   domain_name (str, required): Domain to look up
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.whois_live("whoisfreaks.com")
    print(json.dumps(result.to_dict(), indent=2))
```

#### Bulk WHOIS Lookup

`POST /v2.0/bulkwhois/live`

```python
"""Bulk WHOIS Lookup: POST https://api.whoisfreaks.com/v2.0/bulkwhois/live

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python BulkWhois.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.WHOISApi(client)

    # bulk_whois parameters:
    #   bulk_whois_request (BulkWhoisRequest, required): request body
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    body = whoisfreaks.BulkWhoisRequest(domain_names=["whoisfreaks.com", "jfreaks.com"])
    result = api.bulk_whois(body)
    print(json.dumps(result.to_dict(), indent=2))
```

#### Historical WHOIS records for a domain

`GET /v2.0/whois/history`

```python
"""Historical WHOIS records for a domain: GET https://api.whoisfreaks.com/v2.0/whois/history

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python WhoisHistory.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.WHOISApi(client)

    # whois_history parameters:
    #   domain_name (str, required): Domain to fetch historical WHOIS records for
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml
    result = api.whois_history("whoisfreaks.com")
    print(json.dumps(result.to_dict(), indent=2))
```

#### Reverse WHOIS lookup by keyword, email, owner or company

`GET /v2.0/whois/reverse`

```python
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
```

#### Count reverse WHOIS matches

`GET /v2.0/whois/reverse/count`

```python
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
```

#### Reverse WHOIS lookup by email (v3.0)

`GET /v3.0/whois/reverse`

```python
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
```

### DNS

#### Live DNS Lookup

`GET /v2.0/dns/live`

```python
"""Live DNS Lookup: GET https://api.whoisfreaks.com/v2.0/dns/live

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DnsLive.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DNSApi(client)

    # dns_live parameters:
    #   type (str, required): all, or a comma separated list of A, AAAA, NS, MX, CNAME, TXT, SPF and SOA. A...
    #   domain_name (str, optional, keyword): Domain to look up
    #   ip_address (str, optional, keyword): Use for PTR lookups
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    #   cname_depth (int, optional, keyword): How many CNAME links to follow before returning the records they point at, fr...; default 0
    #   relative_records (bool, optional, keyword): Keeps the records picked up for other names along the way, such as a CNAME ta...; default True
    #   is_authoritative (bool, optional, keyword): Set true to read the records from the zone's own nameservers instead of a rec...; default False
    result = api.dns_live("A,MX,TXT", domain_name="whoisfreaks.com")
    print(json.dumps(result.to_dict(), indent=2))
```

#### Historical DNS Lookup

`GET /v2.0/dns/historical`

```python
"""Historical DNS Lookup: GET https://api.whoisfreaks.com/v2.0/dns/historical

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DnsHistorical.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DNSApi(client)

    # dns_historical parameters:
    #   domain_name (str, required): Domain to look up
    #   type (str, required): all, or a comma separated list of A, AAAA, NS, MX, CNAME, TXT, SPF and SOA. A...
    #   page (int, optional, keyword): Page of results to return. Defaults to 1; default 1
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.dns_historical("whoisfreaks.com", "A,MX,TXT", page=1)
    print(json.dumps(result.to_dict(), indent=2))
```

#### Reverse DNS Lookup

`GET /v2.1/dns/reverse`

```python
"""Reverse DNS Lookup: GET https://api.whoisfreaks.com/v2.1/dns/reverse

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DnsReverse.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DNSApi(client)

    # dns_reverse parameters:
    #   value (str, required): What to search for; what fits depends on type. For a and aaaa, an IP address ...
    #   type (str, required): DNS record type to search by; one of a, mx, cname, ns, aaaa, txt, soa, spf
    #   exact (bool, optional, keyword): Set true to match value exactly. Defaults to false, where value is treated as...; default False
    #   page (int, optional, keyword): Page of results to return. Defaults to 1; default 1
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    #   sort (str, optional, keyword): Sort direction. Omit to leave the results unsorted; one of asc, desc
    result = api.dns_reverse("8.8.8.8", "a", page=1)
    print(json.dumps(result.to_dict(), indent=2))
```

#### Historical DNS Lookup (v2.2)

`GET /v2.2/dns/historical`

```python
"""Historical DNS Lookup (v2.2): GET https://api.whoisfreaks.com/v2.2/dns/historical

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DnsHistoricalV22.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DNSApi(client)

    # dns_historical_v22 parameters:
    #   domain_name (str, required): Domain to look up
    #   type (str, required): all, or a comma separated list of A, AAAA, NS, MX, CNAME, TXT, SPF and SOA. A...
    #   page (int, optional, keyword): Page of results to return. Defaults to 1; default 1
    #   sort (str, optional, keyword): Sort direction. Omit to leave the results unsorted; one of asc, desc
    #   sort_by (str, optional, keyword): Field to sort on. Only applies when sort is given; one of firstSeen, lastSeen; default "lastSeen"
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.dns_historical_v22("whoisfreaks.com", "A,MX,TXT", page=1)
    print(json.dumps(result.to_dict(), indent=2))
```

#### Historical DNS Lookup (v2.3)

`GET /v2.3/dns/historical`

```python
"""Historical DNS Lookup (v2.3): GET https://api.whoisfreaks.com/v2.3/dns/historical

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DnsHistoricalV23.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DNSApi(client)

    # dns_historical_v23 parameters:
    #   domain_name (str, required): Domain to look up
    #   type (str, required): all, or a comma separated list of A, AAAA, NS, MX, CNAME, TXT, SPF and SOA. A...
    #   page (int, optional, keyword): Page of results to return. Defaults to 1; default 1
    #   sort (str, optional, keyword): Sort direction. Omit to leave the results unsorted; one of asc, desc
    #   sort_by (str, optional, keyword): Field to sort on. Only applies when sort is given; one of firstSeen, lastSeen; default "lastSeen"
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.dns_historical_v23("whoisfreaks.com", "A,MX,TXT", page=1)
    print(json.dumps(result.to_dict(), indent=2))
```

#### Historical DNS Lookup (v2.4)

`GET /v2.4/dns/historical`

```python
"""Historical DNS Lookup (v2.4): GET https://api.whoisfreaks.com/v2.4/dns/historical

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DnsHistoricalV24.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DNSApi(client)

    # dns_historical_v24 parameters:
    #   domain_name (str, required): Domain to look up
    #   type (str, required): all, or a comma separated list of A, AAAA, NS, MX, CNAME, TXT, SPF and SOA. A...
    #   page (int, optional, keyword): Page of results to return. Defaults to 1; default 1
    #   sort (str, optional, keyword): Sort direction. Omit to leave the results unsorted; one of asc, desc
    #   sort_by (str, optional, keyword): Field to sort on. Only applies when sort is given; one of firstSeen, lastSeen; default "lastSeen"
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.dns_historical_v24("whoisfreaks.com", "A,MX,TXT", page=1)
    print(json.dumps(result.to_dict(), indent=2))
```

#### Reverse DNS Lookup (v2.2)

`GET /v2.2/dns/reverse`

```python
"""Reverse DNS Lookup (v2.2): GET https://api.whoisfreaks.com/v2.2/dns/reverse

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DnsReverseV22.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DNSApi(client)

    # dns_reverse_v22 parameters:
    #   value (str, required): What to search for; what fits depends on type. For a and aaaa, an IP address ...
    #   type (str, required): DNS record type to search by; one of a, mx, cname, ns, aaaa, txt, soa, spf
    #   exact (bool, optional, keyword): Set true to match value exactly. Defaults to false, where value is treated as...; default False
    #   page (int, optional, keyword): Page of results to return. Defaults to 1; default 1
    #   sort (str, optional, keyword): Sort direction. Omit to leave the results unsorted; one of asc, desc
    #   sort_by (str, optional, keyword): Field to sort on. Only applies when sort is given; one of firstSeen, lastSeen; default "lastSeen"
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.dns_reverse_v22("8.8.8.8", "a", page=1)
    print(json.dumps(result.to_dict(), indent=2))
```

#### Reverse DNS Lookup (v2.3)

`GET /v2.3/dns/reverse`

```python
"""Reverse DNS Lookup (v2.3): GET https://api.whoisfreaks.com/v2.3/dns/reverse

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DnsReverseV23.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DNSApi(client)

    # dns_reverse_v23 parameters:
    #   value (str, required): What to search for; what fits depends on type. For a and aaaa, an IP address ...
    #   type (str, required): DNS record type to search by; one of a, mx, cname, ns, aaaa, txt, soa, spf
    #   exact (bool, optional, keyword): Set true to match value exactly. Defaults to false, where value is treated as...; default False
    #   page (int, optional, keyword): Page of results to return. Defaults to 1; default 1
    #   sort (str, optional, keyword): Sort direction. Omit to leave the results unsorted; one of asc, desc
    #   sort_by (str, optional, keyword): Field to sort on. Only applies when sort is given; one of firstSeen, lastSeen; default "lastSeen"
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.dns_reverse_v23("8.8.8.8", "a", page=1)
    print(json.dumps(result.to_dict(), indent=2))
```

#### Reverse DNS Lookup (v2.4)

`GET /v2.4/dns/reverse`

```python
"""Reverse DNS Lookup (v2.4): GET https://api.whoisfreaks.com/v2.4/dns/reverse

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DnsReverseV24.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DNSApi(client)

    # dns_reverse_v24 parameters:
    #   value (str, required): What to search for; what fits depends on type. For a and aaaa, an IP address ...
    #   type (str, required): DNS record type to search by; one of a, mx, cname, ns, aaaa, txt, soa, spf
    #   exact (bool, optional, keyword): Set true to match value exactly. Defaults to false, where value is treated as...; default False
    #   page (int, optional, keyword): Page of results to return. Defaults to 1; default 1
    #   sort (str, optional, keyword): Sort direction. Omit to leave the results unsorted; one of asc, desc
    #   sort_by (str, optional, keyword): Field to sort on. Only applies when sort is given; one of firstSeen, lastSeen; default "lastSeen"
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.dns_reverse_v24("8.8.8.8", "a", page=1)
    print(json.dumps(result.to_dict(), indent=2))
```

#### Bulk DNS Lookup

`POST /v2.0/dns/bulk/live`

```python
"""Bulk DNS Lookup: POST https://api.whoisfreaks.com/v2.0/dns/bulk/live

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DnsBulk.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DNSApi(client)

    # dns_bulk parameters:
    #   type (str, required): all, or a comma separated list of A, AAAA, NS, MX, CNAME, TXT, SPF and SOA. A...
    #   dns_bulk_request (DnsBulkRequest, required): request body
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    #   cname_depth (int, optional, keyword): How many CNAME links to follow before returning the records they point at, fr...; default 0
    #   is_authoritative (bool, optional, keyword): Set true to read the records from each zone's own nameservers instead of a re...; default False
    body = whoisfreaks.DnsBulkRequest(domain_names=["whoisfreaks.com", "example.com"])
    result = api.dns_bulk("A,MX,TXT", body)
    print(json.dumps(result.to_dict(), indent=2))
```

### Domain Availability

#### Domain Availability Check with Suggestions

`GET /v2.0/domain/availability`

```python
"""Domain Availability Check with Suggestions: GET https://api.whoisfreaks.com/v2.0/domain/availability

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DomainAvailabilityV2.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DomainAvailabilityApi(client)

    # domain_availability_v2 parameters:
    #   domain (str, required): The domain name to check
    #   sug (bool, optional, keyword): Whether to return TLD suggestions alongside the queried domain; default False
    #   count (int, optional, keyword): Number of TLD suggestions to return when sug=true. Maximum is 100; default 5
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.domain_availability_v2("google.com", sug=True, count=5)
    print(json.dumps(result.to_dict(), indent=2))
```

#### Bulk Domain Availability Check

`POST /v2.0/domain/availability`

```python
"""Bulk Domain Availability Check: POST https://api.whoisfreaks.com/v2.0/domain/availability

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python BulkDomainAvailabilityV2.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DomainAvailabilityApi(client)

    # bulk_domain_availability_v2 parameters:
    #   bulk_domain_availability_request (BulkDomainAvailabilityRequest, required): request body
    #   domain (str, optional, keyword): Required for TLD-mode bulk check (base domain)
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    body = whoisfreaks.BulkDomainAvailabilityRequest(domain_names=["whoisfreaks.com", "example.com"])
    result = api.bulk_domain_availability_v2(body)
    print(json.dumps(result.to_dict(), indent=2))
```

#### Domain Availability Check with Lifecycle Stage (v3.0)

`GET /v3.0/domain/availability`

```python
"""Domain Availability Check with Lifecycle Stage (v3.0): GET https://api.whoisfreaks.com/v3.0/domain/availability

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DomainAvailabilityV3.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DomainAvailabilityApi(client)

    # domain_availability_v3 parameters:
    #   domain (str, required): The domain name to check
    #   sug (bool, optional, keyword): Whether to return TLD suggestions alongside the queried domain; default False
    #   count (int, optional, keyword): Number of TLD suggestions to return when sug=true, from 5 to 100. A value bel...; default 5
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.domain_availability_v3("whoisfreaks.com")
    print(json.dumps(result.to_dict(), indent=2))
```

#### Bulk Domain Availability Check with Lifecycle Stage (v3.0)

`POST /v3.0/domain/availability`

```python
"""Bulk Domain Availability Check with Lifecycle Stage (v3.0): POST https://api.whoisfreaks.com/v3.0/domain/availability

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python BulkDomainAvailabilityV3.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DomainAvailabilityApi(client)

    # bulk_domain_availability_v3 parameters:
    #   bulk_domain_availability_request (BulkDomainAvailabilityRequest, required): request body
    #   domain (str, optional, keyword): Required for TLD-mode bulk check (base domain)
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    body = whoisfreaks.BulkDomainAvailabilityRequest(domain_names=["whoisfreaks.com", "example.com"])
    result = api.bulk_domain_availability_v3(body)
    print(json.dumps(result.to_dict(), indent=2))
```

### Typosquatting

#### Typosquatting Lookup

`GET /v3.0/domain/typos`

```python
"""Typosquatting Lookup: GET https://api.whoisfreaks.com/v3.0/domain/typos

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python Typosquatting.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.TyposquattingApi(client)

    # typosquatting parameters:
    #   keyword (str, optional, keyword): Brand or label to find typo variants for. Pass either keyword or pattern, not...
    #   pattern (str, optional, keyword): Wildcard search string, where '*' matches any characters. Pass either keyword...
    #   page_token (str, optional, keyword): Token from nextPageToken in the previous response, needed from page 2 onward....
    #   include_combos (bool, optional, keyword): Set true to also return registered domains whose name starts with the keyword...; default False
    result = api.typosquatting(keyword="whoisfreaks")
    print(json.dumps(result.to_dict(), indent=2))
```

#### Typosquatting Lookup with Variant Type (v3.1)

`GET /v3.1/domain/typos`

```python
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
```

#### Subdomain Typosquatting Lookup

`GET /v3.0/subdomains/typos`

```python
"""Subdomain Typosquatting Lookup: GET https://api.whoisfreaks.com/v3.0/subdomains/typos

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python SubdomainTyposquatting.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.TyposquattingApi(client)

    # subdomain_typosquatting parameters:
    #   keyword (str, optional, keyword): Brand or label to find typo variants for. 3 to 63 characters, letters, digits...
    #   pattern (str, optional, keyword): Wildcard search string, where '*' matches any characters and '?' matches one....
    #   page_token (str, optional, keyword): Token from nextPageToken in the previous response, needed from page 2 onward....
    #   fetch_size (int, optional, keyword): Subdomains per page. 100 when the parameter is left out, and values above 100...; default 100
    result = api.subdomain_typosquatting()
    print(json.dumps(result.to_dict(), indent=2))
```

### SSL

#### SSL Certificate Lookup

`GET /v1.0/ssl/live`

```python
"""SSL Certificate Lookup: GET https://api.whoisfreaks.com/v1.0/ssl/live

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python SslLookup.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.SSLApi(client)

    # ssl_lookup parameters:
    #   domain_name (str, required): Domain to look up
    #   chain (bool, optional, keyword): Set true to return the full certificate chain, ordered from the end-user cert...; default False
    #   ssl_raw (bool, optional, keyword): Set true to include the raw OpenSSL response for the domain. Defaults to false; default False
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.ssl_lookup("whoisfreaks.com")
    print(json.dumps(result.to_dict(), indent=2))
```

#### SSL certificate lookup (v2.0)

`GET /v2.0/ssl/live`

```python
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
```

### Geolocation

#### IP Geolocation Lookup

`GET /v1.0/geolocation`

```python
"""IP Geolocation Lookup: GET https://api.whoisfreaks.com/v1.0/geolocation

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python Geolocation.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.GeolocationApi(client)

    # geolocation parameters:
    #   ip (str, required): IP address to look up
    result = api.geolocation("8.8.8.8")
    print(json.dumps(result.to_dict(), indent=2))
```

#### Bulk IP Geolocation

`POST /v1.0/geolocation`

```python
"""Bulk IP Geolocation: POST https://api.whoisfreaks.com/v1.0/geolocation

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python BulkGeolocation.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.GeolocationApi(client)

    # bulk_geolocation parameters:
    #   bulk_geolocation_request (BulkGeolocationRequest, required): request body
    body = whoisfreaks.BulkGeolocationRequest(ips=["8.8.8.8", "1.1.1.1"])
    results = api.bulk_geolocation(body)
    print(json.dumps([item.to_dict() for item in results], indent=2))
```

### Subdomains

#### Subdomains Lookup

`GET /v1.0/subdomains`

```python
"""Subdomains Lookup: GET https://api.whoisfreaks.com/v1.0/subdomains

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python Subdomains.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.SubdomainsApi(client)

    # subdomains parameters:
    #   domain (str, required): Domain whose subdomains you want
    #   after (datetime.date, optional, keyword): Only return records created after this date, in YYYY-MM-DD format. Defaults t...
    #   before (datetime.date, optional, keyword): Only return records created before this date, in YYYY-MM-DD format. Defaults ...
    #   status (str, optional, keyword): Limit results to active or inactive subdomains. Both are returned when the pa...; one of active, inactive
    #   page (int, optional, keyword): Page of results to return. Defaults to 1. The last page is 5000, a later one ...; default 1
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.subdomains("whoisfreaks.com", page=1)
    print(json.dumps(result.to_dict(), indent=2))
```

### IP Reputation

#### IP Reputation Lookup

`GET /v1.0/security`

```python
"""IP Reputation Lookup: GET https://api.whoisfreaks.com/v1.0/security

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python IpReputation.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.IPReputationApi(client)

    # ip_reputation parameters:
    #   ip (str, required): IP address to look up
    result = api.ip_reputation("8.8.8.8")
    print(json.dumps(result.to_dict(), indent=2))
```

#### Bulk IP Reputation

`POST /v1.0/security`

```python
"""Bulk IP Reputation: POST https://api.whoisfreaks.com/v1.0/security

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python BulkIpReputation.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.IPReputationApi(client)

    # bulk_ip_reputation parameters:
    #   bulk_geolocation_request (BulkGeolocationRequest, required): request body
    body = whoisfreaks.BulkGeolocationRequest(ips=["8.8.8.8", "1.1.1.1"])
    results = api.bulk_ip_reputation(body)
    print(json.dumps([item.to_dict() for item in results], indent=2))
```

#### IP Reputation Lookup (v2.0)

`GET /v2.0/security`

```python
"""IP Reputation Lookup (v2.0): GET https://api.whoisfreaks.com/v2.0/security

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python IpReputationV2.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.IPReputationApi(client)

    # ip_reputation_v2 parameters:
    #   ip (str, required): IP address to look up
    result = api.ip_reputation_v2("8.8.8.8")
    print(json.dumps(result.to_dict(), indent=2))
```

#### Bulk IP Reputation (v2.0)

`POST /v2.0/security`

```python
"""Bulk IP Reputation (v2.0): POST https://api.whoisfreaks.com/v2.0/security

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python BulkIpReputationV2.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.IPReputationApi(client)

    # bulk_ip_reputation_v2 parameters:
    #   bulk_ip_reputation_v2_request (BulkIpReputationV2Request, required): request body
    body = whoisfreaks.BulkIpReputationV2Request(ips=["1.1.1.1", "2.2.2.2", "8.8.8.8"])
    results = api.bulk_ip_reputation_v2(body)
    print(json.dumps([item.to_dict() for item in results], indent=2))
```

### Domain Reputation

#### Domain Reputation Lookup

`GET /v1/domain/security`

```python
"""Domain Reputation Lookup: GET https://api.whoisfreaks.com/v1/domain/security

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DomainReputation.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DomainReputationApi(client)

    # domain_reputation parameters:
    #   domain_name (str, required): The domain name to assess
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.domain_reputation("amazon.com")
    print(json.dumps(result.to_dict(), indent=2))
```

### Signup Fraud Detection

#### Signup Fraud Check

`POST /v1.0/signup/fraud`

```python
"""Signup Fraud Check: POST https://api.whoisfreaks.com/v1.0/signup/fraud

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python SignupFraudCheck.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.SignupFraudDetectionApi(client)

    # signup_fraud_check parameters:
    #   signup_fraud_request (SignupFraudRequest, required): request body
    body = whoisfreaks.SignupFraudRequest(email="john.doe+trial3@quickmail-hub.xyz", ip="185.220.101.4", country="DE", deep_search=False)
    result = api.signup_fraud_check(body)
    print(json.dumps(result.to_dict(), indent=2))
```

### Contact Details

#### Contact Details Lookup

`GET /v1.0/contact-details`

```python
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
```

### ASN WHOIS

#### ASN WHOIS Lookup

`GET /v2.0/asn-whois`

```python
"""ASN WHOIS Lookup: GET https://api.whoisfreaks.com/v2.0/asn-whois

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python AsnWhois.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.ASNWHOISApi(client)

    # asn_whois parameters:
    #   asn (str, required): Autonomous system number to look up, with or without the AS prefix
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.asn_whois("as15169")
    print(json.dumps(result.to_dict(), indent=2))
```

### IP WHOIS

#### IP WHOIS Lookup

`GET /v1.0/ip-whois`

```python
"""IP WHOIS Lookup: GET https://api.whoisfreaks.com/v1.0/ip-whois

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python IpWhois.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.IPWHOISApi(client)

    # ip_whois parameters:
    #   ip (str, required): IP address to look up
    #   format (str, optional, keyword): Response format. JSON when the parameter is left out; one of json, xml; default "json"
    result = api.ip_whois("8.8.8.8")
    print(json.dumps(result.to_dict(), indent=2))
```

### Account

#### Rotate API Key

`GET /v1.0/api-key/rotate`

```python
"""Rotate API Key: GET https://api.whoisfreaks.com/v1.0/api-key/rotate

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python RotateApiKey.py
"""
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.AccountApi(client)

    # rotate_api_key takes no parameters.
    new_key = api.rotate_api_key()  # use this key from now on
    print("New API key:", new_key)
```

#### Account Usage

`GET /v1.0/whoisapi/usage`

```python
"""Account Usage: GET https://api.whoisfreaks.com/v1.0/whoisapi/usage

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python AccountUsage.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.AccountApi(client)

    # account_usage takes no parameters.
    result = api.account_usage()
    print(json.dumps(result.to_dict(), indent=2))
```

#### Database File Status (Public)

`GET /v3.4/status`

```python
"""Database File Status (Public): GET https://files.whoisfreaks.com/v3.4/status

Run it (public endpoint, no API key needed):
    python DatabaseFileStatus.py
"""
import json

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.AccountApi(client)

    # database_file_status takes no parameters.
    result = api.database_file_status()
    print(json.dumps(result.to_dict(), indent=2))
```

### Databases - Newly Registered

#### Newly Registered gTLD (CSV)

`GET /v3.1/download/domainer/gtld`

```python
"""Newly Registered gTLD (CSV): GET https://files.whoisfreaks.com/v3.1/download/domainer/gtld

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbNewlyGtld.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesNewlyRegisteredApi(client)

    # db_newly_gtld parameters:
    #   whois (bool, required): Set true for the file with full WHOIS records, false for domain names only
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    #   tlds (str, optional, keyword): Comma separated TLDs to limit the file to, for example com,net. Every TLD is ...
    data = api.db_newly_gtld(True, var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbNewlyGtld.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### Newly Registered ccTLD (CSV)

`GET /v3.1/download/domainer/cctld`

```python
"""Newly Registered ccTLD (CSV): GET https://files.whoisfreaks.com/v3.1/download/domainer/cctld

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbNewlyCctld.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesNewlyRegisteredApi(client)

    # db_newly_cctld parameters:
    #   whois (bool, required): Set true for the file with full WHOIS records, false for domain names only
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    #   tlds (str, optional, keyword): Comma separated TLDs to limit the file to, for example com,net. Every TLD is ...
    data = api.db_newly_cctld(True, var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbNewlyCctld.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### Newly Registered gTLD Cleaned WHOIS (CSV)

`GET /v3.1/download/domainer/gtld/cleaned`

```python
"""Newly Registered gTLD Cleaned WHOIS (CSV): GET https://files.whoisfreaks.com/v3.1/download/domainer/gtld/cleaned

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbNewlyGtldCleaned.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesNewlyRegisteredApi(client)

    # db_newly_gtld_cleaned parameters:
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    data = api.db_newly_gtld_cleaned(var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbNewlyGtldCleaned.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### Newly Registered ccTLD Cleaned WHOIS (CSV)

`GET /v3.1/download/domainer/cctld/cleaned`

```python
"""Newly Registered ccTLD Cleaned WHOIS (CSV): GET https://files.whoisfreaks.com/v3.1/download/domainer/cctld/cleaned

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbNewlyCctldCleaned.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesNewlyRegisteredApi(client)

    # db_newly_cctld_cleaned parameters:
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    data = api.db_newly_cctld_cleaned(var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbNewlyCctldCleaned.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### Newly Registered gTLD (JSON)

`GET /v3.1/domains/newly/gtld`

```python
"""Newly Registered gTLD (JSON): GET https://files.whoisfreaks.com/v3.1/domains/newly/gtld

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbNewlyGtldJson.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesNewlyRegisteredApi(client)

    # db_newly_gtld_json parameters:
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    #   tlds (str, optional, keyword): Comma separated TLDs to limit the file to, for example com,net. Every TLD is ...
    domains = api.db_newly_gtld_json(var_date=date(2026, 10, 1))
    print(f"{len(domains)} domains")
    print("\n".join(domains[:10]))
```

#### Newly Registered ccTLD (JSON)

`GET /v3.1/domains/newly/cctld`

```python
"""Newly Registered ccTLD (JSON): GET https://files.whoisfreaks.com/v3.1/domains/newly/cctld

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbNewlyCctldJson.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesNewlyRegisteredApi(client)

    # db_newly_cctld_json parameters:
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    #   tlds (str, optional, keyword): Comma separated TLDs to limit the file to, for example com,net. Every TLD is ...
    domains = api.db_newly_cctld_json(var_date=date(2026, 10, 1))
    print(f"{len(domains)} domains")
    print("\n".join(domains[:10]))
```

#### Newly Registered With DNS

`GET /v3.1/download/domainer/newly/dns`

```python
"""Newly Registered With DNS: GET https://files.whoisfreaks.com/v3.1/download/domainer/newly/dns

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbNewlyDns.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesNewlyRegisteredApi(client)

    # db_newly_dns parameters:
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    data = api.db_newly_dns(var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbNewlyDns.json"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

### Databases - Expiring & Dropped

#### Expiring Domains

`GET /v3.1/download/domainer/expired`

```python
"""Expiring Domains: GET https://files.whoisfreaks.com/v3.1/download/domainer/expired

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbExpired.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesExpiringDroppedApi(client)

    # db_expired parameters:
    #   whois (bool, required): Set true for the file with full WHOIS records, false for domain names only
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    data = api.db_expired(True, var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbExpired.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### Expiring Cleaned WHOIS

`GET /v3.1/download/domainer/expired/cleaned`

```python
"""Expiring Cleaned WHOIS: GET https://files.whoisfreaks.com/v3.1/download/domainer/expired/cleaned

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbExpiredCleaned.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesExpiringDroppedApi(client)

    # db_expired_cleaned parameters:
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    data = api.db_expired_cleaned(var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbExpiredCleaned.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### Dropped Domains

`GET /v3.1/download/domainer/dropped`

```python
"""Dropped Domains: GET https://files.whoisfreaks.com/v3.1/download/domainer/dropped

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbDropped.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesExpiringDroppedApi(client)

    # db_dropped parameters:
    #   whois (bool, required): Set true for the file with full WHOIS records, false for domain names only
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    data = api.db_dropped(True, var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbDropped.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### Dropped Domains (JSON)

`GET /v3.1/domains/dropped`

```python
"""Dropped Domains (JSON): GET https://files.whoisfreaks.com/v3.1/domains/dropped

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbDroppedJson.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesExpiringDroppedApi(client)

    # db_dropped_json parameters:
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    #   tlds (str, optional, keyword): Comma separated TLDs to limit the file to, for example com,net. Every TLD is ...
    domains = api.db_dropped_json(var_date=date(2026, 10, 1))
    print(f"{len(domains)} domains")
    print("\n".join(domains[:10]))
```

#### Dropped With Backlinks

`GET /v3.3/download/domainer/dropped/backlinks`

```python
"""Dropped With Backlinks: GET https://files.whoisfreaks.com/v3.3/download/domainer/dropped/backlinks

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbDroppedBacklinks.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesExpiringDroppedApi(client)

    # db_dropped_backlinks parameters:
    #   whois (bool, optional, keyword): Set true for the file with full WHOIS records, false for domain names only
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    data = api.db_dropped_backlinks(var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbDroppedBacklinks.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

### Databases - WHOIS

#### WHOIS Database Daily

`GET /v3.3/download/dbupdate/daily/domains/whois`

```python
"""WHOIS Database Daily: GET https://files.whoisfreaks.com/v3.3/download/dbupdate/daily/domains/whois

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbWhoisDaily.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesWHOISApi(client)

    # db_whois_daily parameters:
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    data = api.db_whois_daily(var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbWhoisDaily.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### WHOIS Database Weekly

`GET /v3.3/download/dbupdate/weekly/domains/whois`

```python
"""WHOIS Database Weekly: GET https://files.whoisfreaks.com/v3.3/download/dbupdate/weekly/domains/whois

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbWhoisWeekly.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesWHOISApi(client)

    # db_whois_weekly parameters:
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    data = api.db_whois_weekly(var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbWhoisWeekly.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### WHOIS Database Monthly

`GET /v3.3/download/dbupdate/monthly/domains/whois`

```python
"""WHOIS Database Monthly: GET https://files.whoisfreaks.com/v3.3/download/dbupdate/monthly/domains/whois

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbWhoisMonthly.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesWHOISApi(client)

    # db_whois_monthly parameters:
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    data = api.db_whois_monthly(var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbWhoisMonthly.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

### Databases - DNS

#### DNS Database Daily

`GET /v3.2/download/dbupdate/daily/dns`

```python
"""DNS Database Daily: GET https://files.whoisfreaks.com/v3.2/download/dbupdate/daily/dns

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbDnsDaily.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesDNSApi(client)

    # db_dns_daily parameters:
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    data = api.db_dns_daily(var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbDnsDaily.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### DNS Database Weekly

`GET /v3.2/download/dbupdate/weekly/dns`

```python
"""DNS Database Weekly: GET https://files.whoisfreaks.com/v3.2/download/dbupdate/weekly/dns

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbDnsWeekly.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesDNSApi(client)

    # db_dns_weekly parameters:
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    data = api.db_dns_weekly(var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbDnsWeekly.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### DNS Database Monthly

`GET /v3.2/download/dbupdate/monthly/dns`

```python
"""DNS Database Monthly: GET https://files.whoisfreaks.com/v3.2/download/dbupdate/monthly/dns

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbDnsMonthly.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesDNSApi(client)

    # db_dns_monthly parameters:
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    data = api.db_dns_monthly(var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbDnsMonthly.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

### Databases - Subdomains

#### Subdomains Daily

`GET /v3.2/download/dbupdate/daily/subdomains`

```python
"""Subdomains Daily: GET https://files.whoisfreaks.com/v3.2/download/dbupdate/daily/subdomains

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbSubdomainsDaily.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesSubdomainsApi(client)

    # db_subdomains_daily parameters:
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    data = api.db_subdomains_daily(var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbSubdomainsDaily.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### Subdomains Weekly

`GET /v3.2/download/dbupdate/weekly/subdomains`

```python
"""Subdomains Weekly: GET https://files.whoisfreaks.com/v3.2/download/dbupdate/weekly/subdomains

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbSubdomainsWeekly.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesSubdomainsApi(client)

    # db_subdomains_weekly parameters:
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    data = api.db_subdomains_weekly(var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbSubdomainsWeekly.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### Subdomains Monthly

`GET /v3.2/download/dbupdate/monthly/subdomains`

```python
"""Subdomains Monthly: GET https://files.whoisfreaks.com/v3.2/download/dbupdate/monthly/subdomains

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbSubdomainsMonthly.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesSubdomainsApi(client)

    # db_subdomains_monthly parameters:
    #   var_date (datetime.date, optional, keyword): yyyy-MM-dd; omit for latest
    data = api.db_subdomains_monthly(var_date=date(2026, 10, 1))  # the file's raw bytes
    path = "DbSubdomainsMonthly.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

### Databases - IP Geolocation

#### IP to Country Snapshot Status

`GET /v3.3/status/snapshot/ip/country`

```python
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
```

#### IP to Country Snapshot

`GET /v3.3/download/snapshot/ip/country`

```python
"""IP to Country Snapshot: GET https://files.whoisfreaks.com/v3.3/download/snapshot/ip/country

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbIpCountry.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesIPGeolocationApi(client)

    # db_ip_country parameters:
    #   var_date (datetime.date, required): The day whose file you want, in YYYY-MM-DD format
    data = api.db_ip_country(date(2026, 10, 1))  # the file's raw bytes
    path = "DbIpCountry.zip"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### IP to City Snapshot Status

`GET /v3.3/status/snapshot/ip/city`

```python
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
```

#### IP to City Snapshot

`GET /v3.3/download/snapshot/ip/city`

```python
"""IP to City Snapshot: GET https://files.whoisfreaks.com/v3.3/download/snapshot/ip/city

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbIpCity.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesIPGeolocationApi(client)

    # db_ip_city parameters:
    #   var_date (datetime.date, required): The day whose file you want, in YYYY-MM-DD format
    data = api.db_ip_city(date(2026, 10, 1))  # the file's raw bytes
    path = "DbIpCity.zip"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

### Databases - ASN WHOIS

#### ASN WHOIS Snapshot

`GET /v3.3/download/snapshot/asn/whois`

```python
"""ASN WHOIS Snapshot: GET https://files.whoisfreaks.com/v3.3/download/snapshot/asn/whois

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbAsnWhois.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesASNWHOISApi(client)

    # db_asn_whois parameters:
    #   var_date (datetime.date, required): The day whose file you want, in YYYY-MM-DD format
    data = api.db_asn_whois(date(2026, 10, 1))  # the file's raw bytes
    path = "DbAsnWhois.json.gz"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### ASN WHOIS Snapshot Status

`GET /v3.3/status/snapshot/asn/whois`

```python
"""ASN WHOIS Snapshot Status: GET https://files.whoisfreaks.com/v3.3/status/snapshot/asn/whois

Run it (public endpoint, no API key needed):
    python DbAsnWhoisStatus.py
"""
import json

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesASNWHOISApi(client)

    # db_asn_whois_status takes no parameters.
    result = api.db_asn_whois_status()
    print(json.dumps(result.to_dict(), indent=2))
```

### Databases - IP WHOIS

#### IP WHOIS Snapshot

`GET /v3.3/download/snapshot/ip/whois`

```python
"""IP WHOIS Snapshot: GET https://files.whoisfreaks.com/v3.3/download/snapshot/ip/whois

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbIpWhois.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesIPWHOISApi(client)

    # db_ip_whois parameters:
    #   var_date (datetime.date, required): The day whose file you want, in YYYY-MM-DD format
    data = api.db_ip_whois(date(2026, 10, 1))  # the file's raw bytes
    path = "DbIpWhois.json.gz"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### IP WHOIS Snapshot Status

`GET /v3.3/status/snapshot/ip/whois`

```python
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
```

### Databases - IP Security

#### IP Security Snapshot

`GET /v3.3/download/snapshot/ip/security`

```python
"""IP Security Snapshot: GET https://files.whoisfreaks.com/v3.3/download/snapshot/ip/security

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DbIpSecurity.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesIPSecurityApi(client)

    # db_ip_security parameters:
    #   var_date (datetime.date, required): The day whose file you want, in YYYY-MM-DD format
    data = api.db_ip_security(date(2026, 10, 1))  # the file's raw bytes
    path = "DbIpSecurity.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### IP Security Snapshot Status

`GET /v3.3/status/snapshot/ip/security`

```python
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
```

### Databases - Threat Feed

#### Download the daily phishing threat feed (CSV)

`GET /v3.4/download/threat-feed/phishing`

```python
"""Download the daily phishing threat feed (CSV): GET https://files.whoisfreaks.com/v3.4/download/threat-feed/phishing

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DownloadThreatFeedPhishing.py
"""
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesThreatFeedApi(client)

    # download_threat_feed_phishing parameters:
    #   var_date (str, optional, keyword): Feed date (yyyy-MM-dd); omit for the full dump of the feed
    data = api.download_threat_feed_phishing(var_date="2026-10-01")  # the file's raw bytes
    path = "DownloadThreatFeedPhishing.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### Download a sample of the phishing threat feed (CSV)

`GET /v3.4/download/threat-feed/phishing/sample`

```python
"""Download a sample of the phishing threat feed (CSV): GET https://files.whoisfreaks.com/v3.4/download/threat-feed/phishing/sample

Run it (public endpoint, no API key needed):
    python DownloadThreatFeedPhishingSample.py
"""
import os

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesThreatFeedApi(client)

    # download_threat_feed_phishing_sample takes no parameters.
    data = api.download_threat_feed_phishing_sample()  # the file's raw bytes
    path = "DownloadThreatFeedPhishingSample.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### Download the daily malware threat feed (CSV)

`GET /v3.4/download/threat-feed/malware`

```python
"""Download the daily malware threat feed (CSV): GET https://files.whoisfreaks.com/v3.4/download/threat-feed/malware

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DownloadThreatFeedMalware.py
"""
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesThreatFeedApi(client)

    # download_threat_feed_malware parameters:
    #   var_date (str, optional, keyword): Feed date (yyyy-MM-dd); omit for the full dump of the feed
    data = api.download_threat_feed_malware(var_date="2026-10-01")  # the file's raw bytes
    path = "DownloadThreatFeedMalware.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### Download a sample of the malware threat feed (CSV)

`GET /v3.4/download/threat-feed/malware/sample`

```python
"""Download a sample of the malware threat feed (CSV): GET https://files.whoisfreaks.com/v3.4/download/threat-feed/malware/sample

Run it (public endpoint, no API key needed):
    python DownloadThreatFeedMalwareSample.py
"""
import os

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesThreatFeedApi(client)

    # download_threat_feed_malware_sample takes no parameters.
    data = api.download_threat_feed_malware_sample()  # the file's raw bytes
    path = "DownloadThreatFeedMalwareSample.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### Download the daily spam threat feed (CSV)

`GET /v3.4/download/threat-feed/spam`

```python
"""Download the daily spam threat feed (CSV): GET https://files.whoisfreaks.com/v3.4/download/threat-feed/spam

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python DownloadThreatFeedSpam.py
"""
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesThreatFeedApi(client)

    # download_threat_feed_spam parameters:
    #   var_date (str, optional, keyword): Feed date (yyyy-MM-dd); omit for the full dump of the feed
    data = api.download_threat_feed_spam(var_date="2026-10-01")  # the file's raw bytes
    path = "DownloadThreatFeedSpam.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

#### Download a sample of the spam threat feed (CSV)

`GET /v3.4/download/threat-feed/spam/sample`

```python
"""Download a sample of the spam threat feed (CSV): GET https://files.whoisfreaks.com/v3.4/download/threat-feed/spam/sample

Run it (public endpoint, no API key needed):
    python DownloadThreatFeedSpamSample.py
"""
import os

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesThreatFeedApi(client)

    # download_threat_feed_spam_sample takes no parameters.
    data = api.download_threat_feed_spam_sample()  # the file's raw bytes
    path = "DownloadThreatFeedSpamSample.csv"
    with open(path, "wb") as f:
        f.write(data)
    print(f"Saved {len(data)} bytes to {os.path.abspath(path)}")
```

### Databases - Streaming

#### Stream the daily phishing threat feed (CSV)

`GET /v3.4/stream/threat-feed/phishing`

```python
"""Stream the daily phishing threat feed (CSV): GET https://files.whoisfreaks.com/v3.4/stream/threat-feed/phishing

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python StreamThreatFeedPhishing.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_threat_feed_phishing parameters:
    #   var_date (datetime.date, required): yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_threat_feed_phishing(date(2026, 10, 1))  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream a sample of the phishing threat feed (CSV)

`GET /v3.4/stream/threat-feed/phishing/sample`

```python
"""Stream a sample of the phishing threat feed (CSV): GET https://files.whoisfreaks.com/v3.4/stream/threat-feed/phishing/sample

Run it (public endpoint, no API key needed):
    python StreamThreatFeedPhishingSample.py
"""

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_threat_feed_phishing_sample parameters:
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_threat_feed_phishing_sample()  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream the daily malware threat feed (CSV)

`GET /v3.4/stream/threat-feed/malware`

```python
"""Stream the daily malware threat feed (CSV): GET https://files.whoisfreaks.com/v3.4/stream/threat-feed/malware

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python StreamThreatFeedMalware.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_threat_feed_malware parameters:
    #   var_date (datetime.date, required): yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_threat_feed_malware(date(2026, 10, 1))  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream a sample of the malware threat feed (CSV)

`GET /v3.4/stream/threat-feed/malware/sample`

```python
"""Stream a sample of the malware threat feed (CSV): GET https://files.whoisfreaks.com/v3.4/stream/threat-feed/malware/sample

Run it (public endpoint, no API key needed):
    python StreamThreatFeedMalwareSample.py
"""

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_threat_feed_malware_sample parameters:
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_threat_feed_malware_sample()  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream the daily spam threat feed (CSV)

`GET /v3.4/stream/threat-feed/spam`

```python
"""Stream the daily spam threat feed (CSV): GET https://files.whoisfreaks.com/v3.4/stream/threat-feed/spam

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python StreamThreatFeedSpam.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_threat_feed_spam parameters:
    #   var_date (datetime.date, required): yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_threat_feed_spam(date(2026, 10, 1))  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream a sample of the spam threat feed (CSV)

`GET /v3.4/stream/threat-feed/spam/sample`

```python
"""Stream a sample of the spam threat feed (CSV): GET https://files.whoisfreaks.com/v3.4/stream/threat-feed/spam/sample

Run it (public endpoint, no API key needed):
    python StreamThreatFeedSpamSample.py
"""

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_threat_feed_spam_sample parameters:
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_threat_feed_spam_sample()  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream newly registered gTLD domains (CSV)

`GET /v3.3/stream/domainer/gtld`

```python
"""Stream newly registered gTLD domains (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/gtld

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python StreamDomainerGtld.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_gtld parameters:
    #   var_date (datetime.date, required): yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_gtld(date(2026, 10, 1))  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream cleaned newly registered gTLD domains (CSV)

`GET /v3.3/stream/domainer/gtld/cleaned`

```python
"""Stream cleaned newly registered gTLD domains (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/gtld/cleaned

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python StreamDomainerGtldCleaned.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_gtld_cleaned parameters:
    #   var_date (datetime.date, required): yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_gtld_cleaned(date(2026, 10, 1))  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream cleaned newly registered gTLD domains with an email (CSV)

`GET /v3.3/stream/domainer/gtld/cleaned/email`

```python
"""Stream cleaned newly registered gTLD domains with an email (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/gtld/cleaned/email

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python StreamDomainerGtldCleanedEmail.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_gtld_cleaned_email parameters:
    #   var_date (datetime.date, required): yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_gtld_cleaned_email(date(2026, 10, 1))  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream cleaned newly registered gTLD domains with a phone (CSV)

`GET /v3.3/stream/domainer/gtld/cleaned/phone`

```python
"""Stream cleaned newly registered gTLD domains with a phone (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/gtld/cleaned/phone

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python StreamDomainerGtldCleanedPhone.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_gtld_cleaned_phone parameters:
    #   var_date (datetime.date, required): yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_gtld_cleaned_phone(date(2026, 10, 1))  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream newly registered ccTLD domains (CSV)

`GET /v3.3/stream/domainer/cctld`

```python
"""Stream newly registered ccTLD domains (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/cctld

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python StreamDomainerCctld.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_cctld parameters:
    #   var_date (datetime.date, required): yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_cctld(date(2026, 10, 1))  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream cleaned newly registered ccTLD domains (CSV)

`GET /v3.3/stream/domainer/cctld/cleaned`

```python
"""Stream cleaned newly registered ccTLD domains (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/cctld/cleaned

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python StreamDomainerCctldCleaned.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_cctld_cleaned parameters:
    #   var_date (datetime.date, required): yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_cctld_cleaned(date(2026, 10, 1))  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream cleaned newly registered ccTLD domains with an email (CSV)

`GET /v3.3/stream/domainer/cctld/cleaned/email`

```python
"""Stream cleaned newly registered ccTLD domains with an email (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/cctld/cleaned/email

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python StreamDomainerCctldCleanedEmail.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_cctld_cleaned_email parameters:
    #   var_date (datetime.date, required): yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_cctld_cleaned_email(date(2026, 10, 1))  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream cleaned newly registered ccTLD domains with a phone (CSV)

`GET /v3.3/stream/domainer/cctld/cleaned/phone`

```python
"""Stream cleaned newly registered ccTLD domains with a phone (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/cctld/cleaned/phone

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python StreamDomainerCctldCleanedPhone.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_cctld_cleaned_phone parameters:
    #   var_date (datetime.date, required): yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_cctld_cleaned_phone(date(2026, 10, 1))  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream expiring domains (CSV)

`GET /v3.3/stream/domainer/expired`

```python
"""Stream expiring domains (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/expired

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python StreamDomainerExpired.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_expired parameters:
    #   var_date (datetime.date, required): yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_expired(date(2026, 10, 1))  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream cleaned expiring domains (CSV)

`GET /v3.3/stream/domainer/expired/cleaned`

```python
"""Stream cleaned expiring domains (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/expired/cleaned

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python StreamDomainerExpiredCleaned.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_expired_cleaned parameters:
    #   var_date (datetime.date, required): yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_expired_cleaned(date(2026, 10, 1))  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream cleaned expiring domains with an email (CSV)

`GET /v3.3/stream/domainer/expired/cleaned/email`

```python
"""Stream cleaned expiring domains with an email (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/expired/cleaned/email

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python StreamDomainerExpiredCleanedEmail.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_expired_cleaned_email parameters:
    #   var_date (datetime.date, required): yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_expired_cleaned_email(date(2026, 10, 1))  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream cleaned expiring domains with a phone (CSV)

`GET /v3.3/stream/domainer/expired/cleaned/phone`

```python
"""Stream cleaned expiring domains with a phone (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/expired/cleaned/phone

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python StreamDomainerExpiredCleanedPhone.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_expired_cleaned_phone parameters:
    #   var_date (datetime.date, required): yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_expired_cleaned_phone(date(2026, 10, 1))  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream dropped domains (CSV)

`GET /v3.3/stream/domainer/dropped`

```python
"""Stream dropped domains (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/dropped

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python StreamDomainerDropped.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_dropped parameters:
    #   var_date (datetime.date, required): yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_dropped(date(2026, 10, 1))  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream dropped domains with backlinks (CSV)

`GET /v3.3/stream/domainer/dropped/backlinks`

```python
"""Stream dropped domains with backlinks (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/dropped/backlinks

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python StreamDomainerDroppedBacklinks.py
"""
import os
from datetime import date

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_dropped_backlinks parameters:
    #   var_date (datetime.date, required): yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_dropped_backlinks(date(2026, 10, 1))  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream a sample of newly registered gTLD domains (CSV)

`GET /v3.3/stream/domainer/sample/gtld`

```python
"""Stream a sample of newly registered gTLD domains (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/sample/gtld

Run it (public endpoint, no API key needed):
    python StreamDomainerGtldSample.py
"""

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_gtld_sample parameters:
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_gtld_sample()  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream a sample of cleaned newly registered gTLD domains (CSV)

`GET /v3.3/stream/domainer/sample/gtld/cleaned`

```python
"""Stream a sample of cleaned newly registered gTLD domains (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/sample/gtld/cleaned

Run it (public endpoint, no API key needed):
    python StreamDomainerGtldCleanedSample.py
"""

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_gtld_cleaned_sample parameters:
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_gtld_cleaned_sample()  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream a sample of newly registered ccTLD domains (CSV)

`GET /v3.3/stream/domainer/sample/cctld`

```python
"""Stream a sample of newly registered ccTLD domains (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/sample/cctld

Run it (public endpoint, no API key needed):
    python StreamDomainerCctldSample.py
"""

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_cctld_sample parameters:
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_cctld_sample()  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream a sample of cleaned newly registered ccTLD domains (CSV)

`GET /v3.3/stream/domainer/sample/cctld/cleaned`

```python
"""Stream a sample of cleaned newly registered ccTLD domains (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/sample/cctld/cleaned

Run it (public endpoint, no API key needed):
    python StreamDomainerCctldCleanedSample.py
"""

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_cctld_cleaned_sample parameters:
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_cctld_cleaned_sample()  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream a sample of expiring domains (CSV)

`GET /v3.3/stream/domainer/sample/expired`

```python
"""Stream a sample of expiring domains (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/sample/expired

Run it (public endpoint, no API key needed):
    python StreamDomainerExpiredSample.py
"""

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_expired_sample parameters:
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_expired_sample()  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream a sample of cleaned expiring domains (CSV)

`GET /v3.3/stream/domainer/sample/expired/cleaned`

```python
"""Stream a sample of cleaned expiring domains (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/sample/expired/cleaned

Run it (public endpoint, no API key needed):
    python StreamDomainerExpiredCleanedSample.py
"""

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_expired_cleaned_sample parameters:
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_expired_cleaned_sample()  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream a sample of dropped domains (CSV)

`GET /v3.3/stream/domainer/sample/dropped`

```python
"""Stream a sample of dropped domains (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/sample/dropped

Run it (public endpoint, no API key needed):
    python StreamDomainerDroppedSample.py
"""

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_dropped_sample parameters:
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_dropped_sample()  # plain CSV text, already decompressed
    print(csv_text)
```

#### Stream a sample of dropped domains with backlinks (CSV)

`GET /v3.3/stream/domainer/sample/dropped/backlinks`

```python
"""Stream a sample of dropped domains with backlinks (CSV): GET https://files.whoisfreaks.com/v3.3/stream/domainer/sample/dropped/backlinks

Run it (public endpoint, no API key needed):
    python StreamDomainerDroppedBacklinksSample.py
"""

import whoisfreaks

config = whoisfreaks.Configuration()
# Public endpoint: no API key needed.

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.DatabasesStreamingApi(client)

    # stream_domainer_dropped_backlinks_sample parameters:
    #   whois (bool, optional, keyword): true streams the full WHOIS record per domain with a CSV header row; false st...; default False
    #   offset (int, optional, keyword): Data rows to skip from the start of the file. The header row is never counted...
    #   limit (int, optional, keyword): Maximum data rows to return. Omit for the whole file. limit=0 returns the hea...
    csv_text = api.stream_domainer_dropped_backlinks_sample()  # plain CSV text, already decompressed
    print(csv_text)
```
