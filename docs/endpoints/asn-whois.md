# ASN WHOIS

*Section: API Solutions*

Autonomous System Number WHOIS

1 endpoint. Requests need your API key unless noted otherwise. See [Authentication](../authentication.md).

## ASN WHOIS Lookup

`GET https://api.whoisfreaks.com/v2.0/asn-whois`

WHOIS for an ASN. 1 credit.

**Parameters**

| Parameter | In | Required | Type | Default | Description |
|-----------|----|----------|------|---------|-------------|
| `asn` | query | yes | string |  | Autonomous system number to look up, with or without the AS prefix. |
| `format` | query | no | string | `json` | Response format. JSON when the parameter is left out. (one of: json, xml) |

**Response** (`AsnWhoisResponse`)

| Field | Type | Description |
|-------|------|-------------|
| `asn` | AsnInfo |  |

<details markdown="1">
<summary markdown="span"><code>AsnInfo</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `as_number` | string |  |
| `organization` | string |  |
| `country` | string |  |
| `type` | string |  |
| `domain` | string |  |
| `date_allocated` | string |  |
| `asn_name` | string |  |
| `allocation_status` | string |  |
| `num_of_ipv4_routes` | string |  |
| `num_of_ipv6_routes` | string |  |
| `rir` | string |  |
| `routes` | array&lt;string&gt; |  |
| `downstreams` | array&lt;AsnPeer&gt; |  |
| `upstreams` | array&lt;AsnPeer&gt; |  |
| `peers` | array&lt;AsnPeer&gt; |  |
| `whois_response` | string |  |

</details>


**Usage**

<details markdown="1">
<summary markdown="span">Python</summary>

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

</details>

<details markdown="1">
<summary markdown="span">TypeScript</summary>

```typescript
// ASN WHOIS Lookup: GET https://api.whoisfreaks.com/v2.0/asn-whois
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx AsnWhois.ts
import { Configuration, ASNWHOISApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new ASNWHOISApi(config);

// asnWhois({ asn, format? })
//   asn (string, required): Autonomous system number to look up, with or without the AS prefix
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const result = await api.asnWhois({ asn: "as15169" });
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
// Runnable example: ASN WHOIS Lookup (GET /v2.0/asn-whois)
// Run it from the Getting Started module: save it as main.go, then `go run .`
// Parameters for asnWhois (GET /v2.0/asn-whois):
//   - asn (string, required): Autonomous system number to look up, with or without the AS prefix.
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

	result, _, err := client.ASNWHOISAPI.AsnWhois(ctx).Asn("as15169").Execute()
	if err != nil {
		log.Fatal(err)
	}
	out, _ := json.MarshalIndent(result, "", "  ")
	fmt.Println(string(out))
}

```

</details>

---
