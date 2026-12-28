# WHOIS

*Section: API Solutions*

WHOIS lookup APIs (live, historical, reverse, bulk)

6 endpoints. Requests need your API key unless noted otherwise. See [Authentication](../authentication.md).

## Live WHOIS Lookup

`GET https://api.whoisfreaks.com/v2.0/whois/live`

Real-time WHOIS lookup from authoritative servers. Cost 1 credit.

**Parameters**

| Parameter | In | Required | Type | Default | Description |
|-----------|----|----------|------|---------|-------------|
| `domainName` | query | yes | string |  | Domain to look up. |
| `format` | query | no | string | `json` | Response format. JSON when the parameter is left out. (one of: json, xml) |

**Response** (`WhoisResponse`)

| Field | Type | Description |
|-------|------|-------------|
| `status` | boolean |  |
| `domain_name` | string |  |
| `query_time` | string |  |
| `whois_server` | string |  |
| `domain_registered` | string |  |
| `secure_dns` | boolean |  |
| `domain_handle` | string |  |
| `create_date` | string |  |
| `update_date` | string |  |
| `expiry_date` | string |  |
| `domain_registrar` | RegistrarInformation |  |
| `reseller_contact` | ResellerContact |  |
| `registrant_contact` | PersonalInformation |  |
| `administrative_contact` | PersonalInformation |  |
| `technical_contact` | PersonalInformation |  |
| `billing_contact` | PersonalInformation |  |
| `eligibility_info` | EligibilityInfo |  |
| `abuse_contact` | RegistrarInformation |  |
| `name_servers` | array&lt;string&gt; |  |
| `domain_status` | array&lt;string&gt; |  |
| `whois_raw_domain` | string |  |
| `registry_data` | RegistryData |  |

<details markdown="1">
<summary markdown="span"><code>RegistrarInformation</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `id` | string |  |
| `id_type` | string |  |
| `iana_id` | string |  |
| `registry_id` | string |  |
| `handle` | string |  |
| `status` | string |  |
| `registrar_name` | string |  |
| `normalized_name` | string |  |
| `whois_server` | string |  |
| `rdap_server` | string |  |
| `website_url` | string |  |
| `email_address` | string |  |
| `phone_number` | string |  |
| `authoritative_registry_name` | string |  |
| `organization_number` | string |  |
| `is_sponsor` | boolean |  |

</details>

<details markdown="1">
<summary markdown="span"><code>ResellerContact</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `name` | string |  |
| `email_address` | string |  |
| `phone` | string |  |

</details>

<details markdown="1">
<summary markdown="span"><code>PersonalInformation</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `id` | string |  |
| `id_type` | string |  |
| `handle` | string |  |
| `name` | string |  |
| `company` | string |  |
| `street` | string |  |
| `city` | string |  |
| `state` | string |  |
| `zip_code` | string |  |
| `country_name` | string |  |
| `country_code` | string |  |
| `email_address` | string |  |
| `phone` | string |  |
| `fax` | string |  |
| `mailing_address` | string |  |

</details>

<details markdown="1">
<summary markdown="span"><code>EligibilityInfo</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `id` | string |  |
| `name` | string |  |
| `type` | string |  |

</details>

<details markdown="1">
<summary markdown="span"><code>RegistryData</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `domain_name` | string |  |
| `query_time` | string |  |
| `whois_server` | string |  |
| `domain_registered` | string |  |
| `create_date` | string |  |
| `update_date` | string |  |
| `expiry_date` | string |  |
| `domain_registrar` | RegistrarInformation |  |
| `name_servers` | array&lt;string&gt; |  |
| `domain_status` | array&lt;string&gt; |  |
| `whois_raw_registery` | string | Raw registry WHOIS text (field name spelled as the API returns it) |

</details>


**Usage**

<details markdown="1">
<summary markdown="span">Python</summary>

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

</details>

<details markdown="1">
<summary markdown="span">TypeScript</summary>

```typescript
// Live WHOIS Lookup: GET https://api.whoisfreaks.com/v2.0/whois/live
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx WhoisLive.ts
import { Configuration, WHOISApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new WHOISApi(config);

// whoisLive({ domainName, format? })
//   domainName (string, required): Domain to look up
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const result = await api.whoisLive({ domainName: "whoisfreaks.com" });
  console.log(JSON.stringify(result, null, 2));
}

main().catch(async (err: unknown) => {
  // API errors carry the HTTP response
  if (err instanceof ResponseError) {
    console.error(`HTTP ${err.response.status}: ${await err.response.text()}`);
  } else {
    console.error(err);
  }
  process.exitCode = 1;
});
```

</details>

<details markdown="1">
<summary markdown="span">Go</summary>

```go
// Runnable example: Live WHOIS Lookup (GET /v2.0/whois/live)
// Run it from the Getting Started module: save it as main.go, then `go run .`
// Parameters for whoisLive (GET /v2.0/whois/live):
//   - domainName (string, required): Domain to look up.
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.

package main

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"os"

	whoisfreaks "github.com/WhoisFreaks/whoisfreaks-go"
)

func main() {
	// Set the API key once on the context; every call made with ctx sends it.
	ctx := context.WithValue(context.Background(), whoisfreaks.ContextAPIKeys,
		map[string]whoisfreaks.APIKey{"ApiKeyAuth": {Key: os.Getenv("WHOISFREAKS_API_KEY")}})
	client := whoisfreaks.NewAPIClient(whoisfreaks.NewConfiguration())

	result, _, err := client.WHOISAPI.WhoisLive(ctx).DomainName("whoisfreaks.com").Execute()
	if err != nil {
		log.Fatal(err)
	}
	out, _ := json.MarshalIndent(result, "", "  ")
	fmt.Println(string(out))
}

```

</details>

---

## Bulk WHOIS Lookup

`POST https://api.whoisfreaks.com/v2.0/bulkwhois/live`

Up to 100 domains in one request. 1 credit per successful domain.

**Parameters**

| Parameter | In | Required | Type | Default | Description |
|-----------|----|----------|------|---------|-------------|
| `format` | query | no | string | `json` | Response format. JSON when the parameter is left out. (one of: json, xml) |

**Request body** (`application/json`, model `BulkWhoisRequest`)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `domainNames` | array&lt;string&gt; | yes | Up to 100 items. |

Example: `{"domainNames": ["whoisfreaks.com", "jfreaks.com"]}`

**Response** (`BulkWhoisResponse`)

| Field | Type | Description |
|-------|------|-------------|
| `bulk_whois_response` | array&lt;BulkWhoisItem&gt; |  |

<details markdown="1">
<summary markdown="span"><code>BulkWhoisItem</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `status` | boolean |  |
| `domain_name` | string |  |
| `error` | string |  |
| `query_time` | string |  |
| `whois_server` | string |  |
| `domain_registered` | string |  |
| `secure_dns` | boolean |  |
| `domain_handle` | string |  |
| `create_date` | string |  |
| `update_date` | string |  |
| `expiry_date` | string |  |
| `domain_registrar` | RegistrarInformation |  |
| `reseller_contact` | ResellerContact |  |
| `registrant_contact` | PersonalInformation |  |
| `administrative_contact` | PersonalInformation |  |
| `technical_contact` | PersonalInformation |  |
| `billing_contact` | PersonalInformation |  |
| `eligibility_info` | EligibilityInfo |  |
| `abuse_contact` | RegistrarInformation |  |
| `name_servers` | array&lt;string&gt; |  |
| `domain_status` | array&lt;string&gt; |  |
| `whois_raw_domain` | string |  |
| `registry_data` | RegistryData |  |

</details>


**Usage**

<details markdown="1">
<summary markdown="span">Python</summary>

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

</details>

<details markdown="1">
<summary markdown="span">TypeScript</summary>

```typescript
// Bulk WHOIS Lookup: POST https://api.whoisfreaks.com/v2.0/bulkwhois/live
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx BulkWhois.ts
import { Configuration, WHOISApi, ResponseError, type BulkWhoisRequest } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new WHOISApi(config);

// bulkWhois({ bulkWhoisRequest, format? })
//   bulkWhoisRequest (BulkWhoisRequest, required): request body
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const body: BulkWhoisRequest = { domainNames: ["whoisfreaks.com", "jfreaks.com"] };
  const result = await api.bulkWhois({ bulkWhoisRequest: body });
  console.log(JSON.stringify(result, null, 2));
}

main().catch(async (err: unknown) => {
  // API errors carry the HTTP response
  if (err instanceof ResponseError) {
    console.error(`HTTP ${err.response.status}: ${await err.response.text()}`);
  } else {
    console.error(err);
  }
  process.exitCode = 1;
});
```

</details>

<details markdown="1">
<summary markdown="span">Go</summary>

```go
// Runnable example: Bulk WHOIS Lookup (POST /v2.0/bulkwhois/live)
// Run it from the Getting Started module: save it as main.go, then `go run .`
// Parameters for bulkWhois (POST /v2.0/bulkwhois/live):
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
//   - body: BulkWhoisRequest (required): request body object

package main

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"os"

	whoisfreaks "github.com/WhoisFreaks/whoisfreaks-go"
)

func main() {
	// Set the API key once on the context; every call made with ctx sends it.
	ctx := context.WithValue(context.Background(), whoisfreaks.ContextAPIKeys,
		map[string]whoisfreaks.APIKey{"ApiKeyAuth": {Key: os.Getenv("WHOISFREAKS_API_KEY")}})
	client := whoisfreaks.NewAPIClient(whoisfreaks.NewConfiguration())

	body := whoisfreaks.NewBulkWhoisRequest([]string{"whoisfreaks.com", "jfreaks.com"})
	result, _, err := client.WHOISAPI.BulkWhois(ctx).BulkWhoisRequest(*body).Execute()
	if err != nil {
		log.Fatal(err)
	}
	out, _ := json.MarshalIndent(result, "", "  ")
	fmt.Println(string(out))
}

```

</details>

---

## Historical WHOIS records for a domain

`GET https://api.whoisfreaks.com/v2.0/whois/history`

Every WHOIS record captured for the domain since 1985, in one response (no pagination). Cost 2 credits.

**Parameters**

| Parameter | In | Required | Type | Default | Description |
|-----------|----|----------|------|---------|-------------|
| `domainName` | query | yes | string |  | Domain to fetch historical WHOIS records for |
| `format` | query | no | string |  | Response format. JSON when the parameter is left out. (one of: json, xml) |

**Response** (`WhoisHistoricalResponse`)

| Field | Type | Description |
|-------|------|-------------|
| `status` | boolean |  |
| `whois` | string |  |
| `total_records` | string |  |
| `whois_domains_historical` | array&lt;WhoisHistoricalItem&gt; |  |

<details markdown="1">
<summary markdown="span"><code>WhoisHistoricalItem</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `num` | integer |  |
| `status` | boolean |  |
| `domain_name` | string |  |
| `query_time` | string |  |
| `whois_server` | string |  |
| `domain_registered` | string |  |
| `secure_dns` | boolean |  |
| `domain_handle` | string |  |
| `create_date` | string |  |
| `update_date` | string |  |
| `expiry_date` | string |  |
| `domain_registrar` | RegistrarInformation |  |
| `reseller_contact` | ResellerContact |  |
| `registrant_contact` | PersonalInformation |  |
| `administrative_contact` | PersonalInformation |  |
| `technical_contact` | PersonalInformation |  |
| `billing_contact` | PersonalInformation |  |
| `eligibility_info` | EligibilityInfo |  |
| `abuse_contact` | RegistrarInformation |  |
| `name_servers` | array&lt;string&gt; |  |
| `domain_status` | array&lt;string&gt; |  |
| `whois_raw_domain` | string |  |
| `registry_data` | RegistryData |  |

</details>


**Usage**

<details markdown="1">
<summary markdown="span">Python</summary>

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

</details>

<details markdown="1">
<summary markdown="span">TypeScript</summary>

```typescript
// Historical WHOIS records for a domain: GET https://api.whoisfreaks.com/v2.0/whois/history
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx WhoisHistory.ts
import { Configuration, WHOISApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new WHOISApi(config);

// whoisHistory({ domainName, format? })
//   domainName (string, required): Domain to fetch historical WHOIS records for
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out
async function main(): Promise<void> {
  const result = await api.whoisHistory({ domainName: "whoisfreaks.com" });
  console.log(JSON.stringify(result, null, 2));
}

main().catch(async (err: unknown) => {
  // API errors carry the HTTP response
  if (err instanceof ResponseError) {
    console.error(`HTTP ${err.response.status}: ${await err.response.text()}`);
  } else {
    console.error(err);
  }
  process.exitCode = 1;
});
```

</details>

<details markdown="1">
<summary markdown="span">Go</summary>

```go
// Runnable example: Historical WHOIS records for a domain (GET /v2.0/whois/history)
// Run it from the Getting Started module: save it as main.go, then `go run .`
// Parameters for whoisHistory (GET /v2.0/whois/history):
//   - domainName (string, required): Domain to fetch historical WHOIS records for
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.

package main

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"os"

	whoisfreaks "github.com/WhoisFreaks/whoisfreaks-go"
)

func main() {
	// Set the API key once on the context; every call made with ctx sends it.
	ctx := context.WithValue(context.Background(), whoisfreaks.ContextAPIKeys,
		map[string]whoisfreaks.APIKey{"ApiKeyAuth": {Key: os.Getenv("WHOISFREAKS_API_KEY")}})
	client := whoisfreaks.NewAPIClient(whoisfreaks.NewConfiguration())

	result, _, err := client.WHOISAPI.WhoisHistory(ctx).DomainName("whoisfreaks.com").Execute()
	if err != nil {
		log.Fatal(err)
	}
	out, _ := json.MarshalIndent(result, "", "  ")
	fmt.Println(string(out))
}

```

</details>

---

## Reverse WHOIS lookup by keyword, email, owner or company

`GET https://api.whoisfreaks.com/v2.0/whois/reverse`

Find the domains registered with an email, owner name or company, or whose name contains a keyword. Pass exactly one of keyword, email, owner or company. Results come 50 domains per page, or 100 with mode=mini. 5 credits per page, and none when no domain matches.

**Parameters**

| Parameter | In | Required | Type | Default | Description |
|-----------|----|----------|------|---------|-------------|
| `keyword` | query | no | string |  | Domain keyword to search for. Matches every domain that contains it unless exact is true. |
| `page` | query | no | integer |  | Page number |
| `format` | query | no | string |  | Response format. JSON when the parameter is left out. (one of: json, xml) |
| `email` | query | no | string |  | Email address in the WHOIS record, matched exactly or with * as a wildcard. |
| `owner` | query | no | string |  | Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact is true. |
| `company` | query | no | string |  | Company name in the WHOIS record. Matched as a phrase unless exact is true. |
| `mode` | query | no | string | `default` | default returns each full WHOIS record. mini returns only num, domain_name, create_date, update_date, expiry_date and the registrant's name, email and company_name. (one of: default, mini) |
| `exact` | query | no | boolean | `false` | Set true to match keyword, owner or company exactly. Defaults to false. |

**Response** (`ReverseWhoisResponse`)

| Field | Type | Description |
|-------|------|-------------|
| `total_Result` | integer |  |
| `total_Pages` | integer |  |
| `current_Page` | integer |  |
| `whois_domains_historical` | array&lt;WhoisHistoricalItem&gt; |  |

<details markdown="1">
<summary markdown="span"><code>WhoisHistoricalItem</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `num` | integer |  |
| `status` | boolean |  |
| `domain_name` | string |  |
| `query_time` | string |  |
| `whois_server` | string |  |
| `domain_registered` | string |  |
| `secure_dns` | boolean |  |
| `domain_handle` | string |  |
| `create_date` | string |  |
| `update_date` | string |  |
| `expiry_date` | string |  |
| `domain_registrar` | RegistrarInformation |  |
| `reseller_contact` | ResellerContact |  |
| `registrant_contact` | PersonalInformation |  |
| `administrative_contact` | PersonalInformation |  |
| `technical_contact` | PersonalInformation |  |
| `billing_contact` | PersonalInformation |  |
| `eligibility_info` | EligibilityInfo |  |
| `abuse_contact` | RegistrarInformation |  |
| `name_servers` | array&lt;string&gt; |  |
| `domain_status` | array&lt;string&gt; |  |
| `whois_raw_domain` | string |  |
| `registry_data` | RegistryData |  |

</details>


**Usage**

<details markdown="1">
<summary markdown="span">Python</summary>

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

</details>

<details markdown="1">
<summary markdown="span">TypeScript</summary>

```typescript
// Reverse WHOIS lookup by keyword, email, owner or company: GET https://api.whoisfreaks.com/v2.0/whois/reverse
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx WhoisReverse.ts
import { Configuration, WHOISApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new WHOISApi(config);

// whoisReverse({ keyword?, page?, format?, email?, owner?, company?, mode?, exact? })
//   keyword (string, optional): Domain keyword to search for. Matches every domain that contains it unless ex...
//   page (number, optional): Page number
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out
//   email (string, optional): Email address in the WHOIS record, matched exactly or with * as a wildcard
//   owner (string, optional): Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact...
//   company (string, optional): Company name in the WHOIS record. Matched as a phrase unless exact is true
//   mode ("default" | "mini", optional): default returns each full WHOIS record. mini returns only num, domain_name, c...; default "default"
//   exact (boolean, optional): Set true to match keyword, owner or company exactly. Defaults to false; default false
async function main(): Promise<void> {
  const result = await api.whoisReverse({ page: 1 });
  console.log(JSON.stringify(result, null, 2));
}

main().catch(async (err: unknown) => {
  // API errors carry the HTTP response
  if (err instanceof ResponseError) {
    console.error(`HTTP ${err.response.status}: ${await err.response.text()}`);
  } else {
    console.error(err);
  }
  process.exitCode = 1;
});
```

</details>

<details markdown="1">
<summary markdown="span">Go</summary>

```go
// Runnable example: Reverse WHOIS lookup by keyword, email, owner or company (GET /v2.0/whois/reverse)
// Run it from the Getting Started module: save it as main.go, then `go run .`
// Parameters for whoisReverse (GET /v2.0/whois/reverse):
//   - keyword (string, optional): Domain keyword to search for. Matches every domain that contains it unless exact is true.
//   - page (integer, optional): Page number
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
//   - email (string, optional): Email address in the WHOIS record, matched exactly or with * as a wildcard.
//   - owner (string, optional): Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact is true.
//   - company (string, optional): Company name in the WHOIS record. Matched as a phrase unless exact is true.
//   - mode (string (one of: default, mini), optional): default returns each full WHOIS record. mini returns only num, domain_name, create_date...
//   - exact (boolean, optional): Set true to match keyword, owner or company exactly. Defaults to false.

package main

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"os"

	whoisfreaks "github.com/WhoisFreaks/whoisfreaks-go"
)

func main() {
	// Set the API key once on the context; every call made with ctx sends it.
	ctx := context.WithValue(context.Background(), whoisfreaks.ContextAPIKeys,
		map[string]whoisfreaks.APIKey{"ApiKeyAuth": {Key: os.Getenv("WHOISFREAKS_API_KEY")}})
	client := whoisfreaks.NewAPIClient(whoisfreaks.NewConfiguration())

	result, _, err := client.WHOISAPI.WhoisReverse(ctx).Keyword("whoisfreaks").Page(1).Execute()
	if err != nil {
		log.Fatal(err)
	}
	out, _ := json.MarshalIndent(result, "", "  ")
	fmt.Println(string(out))
}

```

</details>

---

## Count reverse WHOIS matches

`GET https://api.whoisfreaks.com/v2.0/whois/reverse/count`

Count the domains a reverse WHOIS search by keyword, email, owner or company would return, without fetching them. Pass exactly one of keyword, email, owner or company. Above 500,000 matches the count is an estimate. 5 credits per call.

**Parameters**

| Parameter | In | Required | Type | Default | Description |
|-----------|----|----------|------|---------|-------------|
| `keyword` | query | no | string |  | Domain keyword to search for. Matches every domain that contains it unless exact is true. |
| `email` | query | no | string |  | Email address in the WHOIS record, matched exactly or with * as a wildcard. |
| `owner` | query | no | string |  | Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact is true. |
| `company` | query | no | string |  | Company name in the WHOIS record. Matched as a phrase unless exact is true. |
| `mode` | query | no | string | `default` | Count with the same matching as the default or mini reverse WHOIS mode. In mini mode an email search looks in the registrant contact only. (one of: default, mini) |
| `exact` | query | no | boolean | `false` | Set true to match keyword, owner or company exactly. Defaults to false. |
| `includes` | query | no | string | `registrant` | Contact types an email search looks in: a comma-separated list of registrant, technical, admin and billing, or all. Defaults to registrant. Not available with mode=mini. |
| `format` | query | no | string | `json` | Response format. JSON when the parameter is left out. (one of: json, xml) |

**Response** (`ReverseWhoisCountResponse`)

| Field | Type | Description |
|-------|------|-------------|
| `count` | integer | Number of matching domains. An estimate above 500,000. |


**Usage**

<details markdown="1">
<summary markdown="span">Python</summary>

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

</details>

<details markdown="1">
<summary markdown="span">TypeScript</summary>

```typescript
// Count reverse WHOIS matches: GET https://api.whoisfreaks.com/v2.0/whois/reverse/count
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx WhoisReverseCount.ts
import { Configuration, WHOISApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new WHOISApi(config);

// whoisReverseCount({ keyword?, email?, owner?, company?, mode?, exact?, includes?, format? })
//   keyword (string, optional): Domain keyword to search for. Matches every domain that contains it unless ex...
//   email (string, optional): Email address in the WHOIS record, matched exactly or with * as a wildcard
//   owner (string, optional): Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact...
//   company (string, optional): Company name in the WHOIS record. Matched as a phrase unless exact is true
//   mode ("default" | "mini", optional): Count with the same matching as the default or mini reverse WHOIS mode. In mi...; default "default"
//   exact (boolean, optional): Set true to match keyword, owner or company exactly. Defaults to false; default false
//   includes (string, optional): Contact types an email search looks in: a comma-separated list of registrant,...; default "registrant"
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const result = await api.whoisReverseCount();
  console.log(JSON.stringify(result, null, 2));
}

main().catch(async (err: unknown) => {
  // API errors carry the HTTP response
  if (err instanceof ResponseError) {
    console.error(`HTTP ${err.response.status}: ${await err.response.text()}`);
  } else {
    console.error(err);
  }
  process.exitCode = 1;
});
```

</details>

<details markdown="1">
<summary markdown="span">Go</summary>

```go
// Runnable example: Count reverse WHOIS matches (GET /v2.0/whois/reverse/count)
// Run it from the Getting Started module: save it as main.go, then `go run .`
// Parameters for whoisReverseCount (GET /v2.0/whois/reverse/count):
//   - keyword (string, optional): Domain keyword to search for. Matches every domain that contains it unless exact is true.
//   - email (string, optional): Email address in the WHOIS record, matched exactly or with * as a wildcard.
//   - owner (string, optional): Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact is true.
//   - company (string, optional): Company name in the WHOIS record. Matched as a phrase unless exact is true.
//   - mode (string (one of: default, mini), optional): Count with the same matching as the default or mini reverse WHOIS mode. In mini mode an...
//   - exact (boolean, optional): Set true to match keyword, owner or company exactly. Defaults to false.
//   - includes (string, optional): Contact types an email search looks in: a comma-separated list of registrant, technical...
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.

package main

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"os"

	whoisfreaks "github.com/WhoisFreaks/whoisfreaks-go"
)

func main() {
	// Set the API key once on the context; every call made with ctx sends it.
	ctx := context.WithValue(context.Background(), whoisfreaks.ContextAPIKeys,
		map[string]whoisfreaks.APIKey{"ApiKeyAuth": {Key: os.Getenv("WHOISFREAKS_API_KEY")}})
	client := whoisfreaks.NewAPIClient(whoisfreaks.NewConfiguration())

	result, _, err := client.WHOISAPI.WhoisReverseCount(ctx).Keyword("whoisfreaks").Execute()
	if err != nil {
		log.Fatal(err)
	}
	out, _ := json.MarshalIndent(result, "", "  ")
	fmt.Println(string(out))
}

```

</details>

---

## Reverse WHOIS lookup by email (v3.0)

`GET https://api.whoisfreaks.com/v3.0/whois/reverse`

Find every domain whose WHOIS contacts carry an email address, from the search index. Results come 50 domains per page; pass nextPageToken from one response as pageToken to get the next page. totalRecords is approximate. 5 credits per page.

**Parameters**

| Parameter | In | Required | Type | Default | Description |
|-----------|----|----------|------|---------|-------------|
| `email` | query | yes | string |  | Email address to search for, matched exactly or with * as a wildcard. |
| `includes` | query | no | string | `registrant` | Contact types an email search looks in: a comma-separated list of registrant, technical, admin and billing, or all. Defaults to registrant. |
| `pageToken` | query | no | string |  | nextPageToken from the previous response. Leave out for the first page. |
| `format` | query | no | string | `json` | Response format. JSON when the parameter is left out. (one of: json, xml) |

**Response** (`ReverseWhoisV3Response`)

| Field | Type | Description |
|-------|------|-------------|
| `status` | boolean |  |
| `totalRecords` | integer | Approximate number of distinct matching domains |
| `currentPage` | integer |  |
| `totalPages` | integer |  |
| `hasNextPage` | boolean | True when nextPageToken is set. The page after the last full page can come back empty. |
| `nextPageToken` | string | Pass as pageToken to get the next page |
| `data` | array&lt;WhoisRecordV3&gt; |  |

<details markdown="1">
<summary markdown="span"><code>WhoisRecordV3</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `domainName` | string |  |
| `queryTime` | string | yyyy-MM-dd HH:mm:ss |
| `secureDns` | boolean |  |
| `domainHandle` | string |  |
| `createDate` | string |  |
| `updateDate` | string |  |
| `expiryDate` | string |  |
| `domainRegistrar` | RegistrarInformationV3 |  |
| `resellerContact` | ResellerContactV3 |  |
| `registrantContact` | ContactV3 |  |
| `administrativeContact` | ContactV3 |  |
| `technicalContact` | ContactV3 |  |
| `billingContact` | ContactV3 |  |
| `eligibilityInfo` | EligibilityInfoV3 |  |
| `abuseContact` | RegistrarInformationV3 |  |
| `nameServers` | array&lt;string&gt; |  |
| `domainStatus` | array&lt;string&gt; |  |

</details>


**Usage**

<details markdown="1">
<summary markdown="span">Python</summary>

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

</details>

<details markdown="1">
<summary markdown="span">TypeScript</summary>

```typescript
// Reverse WHOIS lookup by email (v3.0): GET https://api.whoisfreaks.com/v3.0/whois/reverse
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx WhoisReverseV3.ts
import { Configuration, WHOISApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new WHOISApi(config);

// whoisReverseV3({ email, includes?, pageToken?, format? })
//   email (string, required): Email address to search for, matched exactly or with * as a wildcard
//   includes (string, optional): Contact types an email search looks in: a comma-separated list of registrant,...; default "registrant"
//   pageToken (string, optional): nextPageToken from the previous response. Leave out for the first page
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const result = await api.whoisReverseV3({ email: "admin@example.com" });
  console.log(JSON.stringify(result, null, 2));
}

main().catch(async (err: unknown) => {
  // API errors carry the HTTP response
  if (err instanceof ResponseError) {
    console.error(`HTTP ${err.response.status}: ${await err.response.text()}`);
  } else {
    console.error(err);
  }
  process.exitCode = 1;
});
```

</details>

<details markdown="1">
<summary markdown="span">Go</summary>

```go
// Runnable example: Reverse WHOIS lookup by email (v3.0) (GET /v3.0/whois/reverse)
// Run it from the Getting Started module: save it as main.go, then `go run .`
// Parameters for whoisReverseV3 (GET /v3.0/whois/reverse):
//   - email (string, required): Email address to search for, matched exactly or with * as a wildcard.
//   - includes (string, optional): Contact types an email search looks in: a comma-separated list of registrant, technical...
//   - pageToken (string, optional): nextPageToken from the previous response. Leave out for the first page.
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.

package main

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"os"

	whoisfreaks "github.com/WhoisFreaks/whoisfreaks-go"
)

func main() {
	// Set the API key once on the context; every call made with ctx sends it.
	ctx := context.WithValue(context.Background(), whoisfreaks.ContextAPIKeys,
		map[string]whoisfreaks.APIKey{"ApiKeyAuth": {Key: os.Getenv("WHOISFREAKS_API_KEY")}})
	client := whoisfreaks.NewAPIClient(whoisfreaks.NewConfiguration())

	result, _, err := client.WHOISAPI.WhoisReverseV3(ctx).Email("admin@example.com").Execute()
	if err != nil {
		log.Fatal(err)
	}
	out, _ := json.MarshalIndent(result, "", "  ")
	fmt.Println(string(out))
}

```

</details>

---
