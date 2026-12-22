# Domain Availability

*Section: API Solutions*

Check domain availability

4 endpoints. Requests need your API key unless noted otherwise. See [Authentication](../authentication.md).

## Domain Availability Check with Suggestions

`GET https://api.whoisfreaks.com/v2.0/domain/availability`

Check availability of a single domain and optionally get suggestions across multiple TLDs. 1 credit per domain checked. sug=false checks only the queried domain; sug=true returns up to `count` (max 100) TLD suggestions.

**Parameters**

| Parameter | In | Required | Type | Default | Description |
|-----------|----|----------|------|---------|-------------|
| `domain` | query | yes | string |  | The domain name to check |
| `sug` | query | no | boolean | `false` | Whether to return TLD suggestions alongside the queried domain. |
| `count` | query | no | integer | `5` | Number of TLD suggestions to return when sug=true. Maximum is 100. |
| `format` | query | no | string | `json` | Response format. JSON when the parameter is left out. (one of: json, xml) |

**Response** (`DomainAvailabilityResponse`)

| Field | Type | Description |
|-------|------|-------------|
| `domain` | string |  |
| `availability` | string |  |
| `message` | string |  |
| `domain_available_response` | array&lt;DomainAvailabilityItem&gt; |  |

<details markdown="1">
<summary markdown="span"><code>DomainAvailabilityItem</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `domain` | string |  |
| `availability` | string |  |
| `status` | boolean |  |

</details>


**Usage**

<details markdown="1">
<summary markdown="span">Python</summary>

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

</details>

<details markdown="1">
<summary markdown="span">TypeScript</summary>

```typescript
// Domain Availability Check with Suggestions: GET https://api.whoisfreaks.com/v2.0/domain/availability
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx DomainAvailabilityV2.ts
import { Configuration, DomainAvailabilityApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new DomainAvailabilityApi(config);

// domainAvailabilityV2({ domain, sug?, count?, format? })
//   domain (string, required): The domain name to check
//   sug (boolean, optional): Whether to return TLD suggestions alongside the queried domain; default false
//   count (number, optional): Number of TLD suggestions to return when sug=true. Maximum is 100; default 5
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const result = await api.domainAvailabilityV2({ domain: "google.com", sug: true, count: 5 });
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
// Runnable example: Domain Availability Check with Suggestions (GET /v2.0/domain/availability)
// Run it from the Getting Started module: save it as main.go, then `go run .`
// Parameters for domainAvailabilityV2 (GET /v2.0/domain/availability):
//   - domain (string, required): The domain name to check
//   - sug (boolean, optional): Whether to return TLD suggestions alongside the queried domain.
//   - count (integer, optional): Number of TLD suggestions to return when sug=true. Maximum is 100.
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

	result, _, err := client.DomainAvailabilityAPI.DomainAvailabilityV2(ctx).
		Domain("google.com").Sug(true).Count(5).Execute()
	if err != nil {
		log.Fatal(err)
	}
	out, _ := json.MarshalIndent(result, "", "  ")
	fmt.Println(string(out))
}

```

</details>

---

## Bulk Domain Availability Check

`POST https://api.whoisfreaks.com/v2.0/domain/availability`

Two bulk modes. Mode 1: POST domainNames array. Mode 2: POST tld array plus domain query param. Max 100 domains per request. 1 credit per domain checked.

**Parameters**

| Parameter | In | Required | Type | Default | Description |
|-----------|----|----------|------|---------|-------------|
| `domain` | query | no | string |  | Required for TLD-mode bulk check (base domain). |
| `format` | query | no | string | `json` | Response format. JSON when the parameter is left out. (one of: json, xml) |

**Request body** (`application/json`, model `BulkDomainAvailabilityRequest`)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `domainNames` | array&lt;string&gt; | no | Mode 1: list of full domain names. Cannot be used with tld. |
| `tld` | array&lt;string&gt; | no | Mode 2: TLDs to check against the domain query param. Cannot be used with domainNames. |

Example: `{"domainNames": ["whoisfreaks.com", "example.com"]}`

**Response** (`BulkDomainAvailabilityResponse`)

| Field | Type | Description |
|-------|------|-------------|
| `bulk_domain_availability_response` | array&lt;DomainAvailabilityItem&gt; |  |

<details markdown="1">
<summary markdown="span"><code>DomainAvailabilityItem</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `domain` | string |  |
| `availability` | string |  |
| `status` | boolean |  |

</details>


**Usage**

<details markdown="1">
<summary markdown="span">Python</summary>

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

</details>

<details markdown="1">
<summary markdown="span">TypeScript</summary>

```typescript
// Bulk Domain Availability Check: POST https://api.whoisfreaks.com/v2.0/domain/availability
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx BulkDomainAvailabilityV2.ts
import { Configuration, DomainAvailabilityApi, ResponseError, type BulkDomainAvailabilityRequest } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new DomainAvailabilityApi(config);

// bulkDomainAvailabilityV2({ bulkDomainAvailabilityRequest, domain?, format? })
//   bulkDomainAvailabilityRequest (BulkDomainAvailabilityRequest, required): request body
//   domain (string, optional): Required for TLD-mode bulk check (base domain)
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const body: BulkDomainAvailabilityRequest = { domainNames: ["whoisfreaks.com", "example.com"] };
  const result = await api.bulkDomainAvailabilityV2({ bulkDomainAvailabilityRequest: body });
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
// Runnable example: Bulk Domain Availability Check (POST /v2.0/domain/availability)
// Run it from the Getting Started module: save it as main.go, then `go run .`
// Parameters for bulkDomainAvailabilityV2 (POST /v2.0/domain/availability):
//   - domain (string, optional): Required for TLD-mode bulk check (base domain).
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
//   - body: BulkDomainAvailabilityRequest (required): request body object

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

	body := whoisfreaks.NewBulkDomainAvailabilityRequest()
	body.SetDomainNames([]string{"whoisfreaks.com", "example.com"})
	result, _, err := client.DomainAvailabilityAPI.BulkDomainAvailabilityV2(ctx).
		BulkDomainAvailabilityRequest(*body).Execute()
	if err != nil {
		log.Fatal(err)
	}
	out, _ := json.MarshalIndent(result, "", "  ")
	fmt.Println(string(out))
}

```

</details>

---

## Domain Availability Check with Lifecycle Stage (v3.0)

`GET https://api.whoisfreaks.com/v3.0/domain/availability`

Check availability of a single domain and optionally get suggestions across multiple TLDs. Same request as v2.0; for each UNAVAILABLE domain v3.0 also returns lifecycle_stage, expiry_date and domain_status from the live WHOIS lookup, at the same credit cost. 1 credit per domain checked. sug=false checks only the queried domain; sug=true returns up to `count` (max 100) TLD suggestions.

**Parameters**

| Parameter | In | Required | Type | Default | Description |
|-----------|----|----------|------|---------|-------------|
| `domain` | query | yes | string |  | The domain name to check |
| `sug` | query | no | boolean | `false` | Whether to return TLD suggestions alongside the queried domain. |
| `count` | query | no | integer | `5` | Number of TLD suggestions to return when sug=true, from 5 to 100. A value below 5 is treated as 5. |
| `format` | query | no | string | `json` | Response format. JSON when the parameter is left out. (one of: json, xml) |

**Response** (`DomainAvailabilityResponseV3`)

| Field | Type | Description |
|-------|------|-------------|
| `domain` | string |  |
| `availability` | string | AVAILABLE, UNAVAILABLE or UNKNOWN (the lookup failed) |
| `lifecycle_stage` | string | UNAVAILABLE domains only: registered, expired, redemption, pending_delete or restricted. See DomainAvailabilityItemV3. |
| `expiry_date` | string | UNAVAILABLE domains only. The expiry date from the live WHOIS record. |
| `domain_status` | array&lt;string&gt; | UNAVAILABLE domains only. The record's status codes, in lower case. |
| `message` | string | Restricted when the registry's WHOIS reports the name as reserved or blocked. |
| `domain_available_response` | array&lt;DomainAvailabilityItemV3&gt; | Returned instead of domain and availability when sug=true. |

<details markdown="1">
<summary markdown="span"><code>DomainAvailabilityItemV3</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `domain` | string |  |
| `availability` | string | AVAILABLE, UNAVAILABLE or UNKNOWN (the lookup failed) |
| `status` | boolean | Bulk checks only. Whether this domain's result was fetched. |
| `lifecycle_stage` | string | UNAVAILABLE domains only. Where the domain is in its lifecycle, read from its live WHOIS record: registered (within its registration period), expired (past its expiry date, in the registrar's grace period), redemption (deleted by the registrar, still restorable for a fee), pending_delete (no longer restorable, deleted by the registry within about 5 days) or restricted (reserved, blocked or not open for registration). |
| `expiry_date` | string | UNAVAILABLE domains only. The expiry date from the live WHOIS record (the registry's when the registrar gives none). Left out when the record has none. |
| `domain_status` | array&lt;string&gt; | UNAVAILABLE domains only. The record's status codes, registrar and registry together, in lower case (clienttransferprohibited, redemptionperiod, pendingdelete). |
| `message` | string | Restricted when the registry's WHOIS reports the name as reserved or blocked. |

</details>


**Usage**

<details markdown="1">
<summary markdown="span">Python</summary>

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

</details>

<details markdown="1">
<summary markdown="span">TypeScript</summary>

```typescript
// Domain Availability Check with Lifecycle Stage (v3.0): GET https://api.whoisfreaks.com/v3.0/domain/availability
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx DomainAvailabilityV3.ts
import { Configuration, DomainAvailabilityApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new DomainAvailabilityApi(config);

// domainAvailabilityV3({ domain, sug?, count?, format? })
//   domain (string, required): The domain name to check
//   sug (boolean, optional): Whether to return TLD suggestions alongside the queried domain; default false
//   count (number, optional): Number of TLD suggestions to return when sug=true, from 5 to 100. A value bel...; default 5
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const result = await api.domainAvailabilityV3({ domain: "whoisfreaks.com" });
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
// Runnable example: Domain Availability Check with Lifecycle Stage (v3.0) (GET /v3.0/domain/availability)
// Run it from the Getting Started module: save it as main.go, then `go run .`
// Parameters for domainAvailabilityV3 (GET /v3.0/domain/availability):
//   - domain (string, required): The domain name to check
//   - sug (boolean, optional): Whether to return TLD suggestions alongside the queried domain.
//   - count (integer, optional): Number of TLD suggestions to return when sug=true, from 5 to 100. A value below 5 is tr...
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

	result, _, err := client.DomainAvailabilityAPI.DomainAvailabilityV3(ctx).
		Domain("whoisfreaks.com").Sug(true).Count(5).Execute()
	if err != nil {
		log.Fatal(err)
	}
	out, _ := json.MarshalIndent(result, "", "  ")
	fmt.Println(string(out))
}

```

</details>

---

## Bulk Domain Availability Check with Lifecycle Stage (v3.0)

`POST https://api.whoisfreaks.com/v3.0/domain/availability`

Two bulk modes. Mode 1: POST domainNames array. Mode 2: POST tld array plus domain query param. Max 100 domains per request. Same request as v2.0; each UNAVAILABLE domain also returns lifecycle_stage, expiry_date and domain_status. 1 credit per domain checked.

**Parameters**

| Parameter | In | Required | Type | Default | Description |
|-----------|----|----------|------|---------|-------------|
| `domain` | query | no | string |  | Required for TLD-mode bulk check (base domain). |
| `format` | query | no | string | `json` | Response format. JSON when the parameter is left out. (one of: json, xml) |

**Request body** (`application/json`, model `BulkDomainAvailabilityRequest`)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `domainNames` | array&lt;string&gt; | no | Mode 1: list of full domain names. Cannot be used with tld. |
| `tld` | array&lt;string&gt; | no | Mode 2: TLDs to check against the domain query param. Cannot be used with domainNames. |

Example: `{"domainNames": ["whoisfreaks.com", "example.com"]}`

**Response** (`BulkDomainAvailabilityResponseV3`)

| Field | Type | Description |
|-------|------|-------------|
| `bulk_domain_availability_response` | array&lt;DomainAvailabilityItemV3&gt; |  |

<details markdown="1">
<summary markdown="span"><code>DomainAvailabilityItemV3</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `domain` | string |  |
| `availability` | string | AVAILABLE, UNAVAILABLE or UNKNOWN (the lookup failed) |
| `status` | boolean | Bulk checks only. Whether this domain's result was fetched. |
| `lifecycle_stage` | string | UNAVAILABLE domains only. Where the domain is in its lifecycle, read from its live WHOIS record: registered (within its registration period), expired (past its expiry date, in the registrar's grace period), redemption (deleted by the registrar, still restorable for a fee), pending_delete (no longer restorable, deleted by the registry within about 5 days) or restricted (reserved, blocked or not open for registration). |
| `expiry_date` | string | UNAVAILABLE domains only. The expiry date from the live WHOIS record (the registry's when the registrar gives none). Left out when the record has none. |
| `domain_status` | array&lt;string&gt; | UNAVAILABLE domains only. The record's status codes, registrar and registry together, in lower case (clienttransferprohibited, redemptionperiod, pendingdelete). |
| `message` | string | Restricted when the registry's WHOIS reports the name as reserved or blocked. |

</details>


**Usage**

<details markdown="1">
<summary markdown="span">Python</summary>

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

</details>

<details markdown="1">
<summary markdown="span">TypeScript</summary>

```typescript
// Bulk Domain Availability Check with Lifecycle Stage (v3.0): POST https://api.whoisfreaks.com/v3.0/domain/availability
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx BulkDomainAvailabilityV3.ts
import { Configuration, DomainAvailabilityApi, ResponseError, type BulkDomainAvailabilityRequest } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new DomainAvailabilityApi(config);

// bulkDomainAvailabilityV3({ bulkDomainAvailabilityRequest, domain?, format? })
//   bulkDomainAvailabilityRequest (BulkDomainAvailabilityRequest, required): request body
//   domain (string, optional): Required for TLD-mode bulk check (base domain)
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const body: BulkDomainAvailabilityRequest = { domainNames: ["whoisfreaks.com", "example.com"] };
  const result = await api.bulkDomainAvailabilityV3({ bulkDomainAvailabilityRequest: body });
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
// Runnable example: Bulk Domain Availability Check with Lifecycle Stage (v3.0) (POST /v3.0/domain/availability)
// Run it from the Getting Started module: save it as main.go, then `go run .`
// Parameters for bulkDomainAvailabilityV3 (POST /v3.0/domain/availability):
//   - domain (string, optional): Required for TLD-mode bulk check (base domain).
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
//   - body: BulkDomainAvailabilityRequest (required): request body object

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

	body := whoisfreaks.NewBulkDomainAvailabilityRequest()
	body.SetDomainNames([]string{"whoisfreaks.com", "example.com"})
	result, _, err := client.DomainAvailabilityAPI.BulkDomainAvailabilityV3(ctx).
		BulkDomainAvailabilityRequest(*body).Execute()
	if err != nil {
		log.Fatal(err)
	}
	out, _ := json.MarshalIndent(result, "", "  ")
	fmt.Println(string(out))
}

```

</details>

---
