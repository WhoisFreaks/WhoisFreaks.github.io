# IP WHOIS

*Section: API Solutions*

IP address WHOIS

1 endpoint. Requests need your API key unless noted otherwise. See [Authentication](../authentication.md).

## IP WHOIS Lookup

`GET https://api.whoisfreaks.com/v1.0/ip-whois`

WHOIS for an IP address. 1 credit.

**Parameters**

| Parameter | In | Required | Type | Default | Description |
|-----------|----|----------|------|---------|-------------|
| `ip` | query | yes | string |  | IP address to look up. |
| `format` | query | no | string | `json` | Response format. JSON when the parameter is left out. (one of: json, xml) |

**Response** (`IpWhoisResponse`)

| Field | Type | Description |
|-------|------|-------------|
| `status` | boolean |  |
| `ip_address` | string |  |
| `as_number` | string |  |
| `query_time` | string |  |
| `whois_server` | string |  |
| `whois_raw_response` | string |  |
| `r_whois_raw_response` | string |  |
| `inet_nums` | array&lt;InetNum&gt; |  |
| `organization` | WhoisOrganization |  |
| `irt` | Irt |  |
| `administrative_contacts` | array&lt;WhoisPerson&gt; |  |
| `technical_contacts` | array&lt;WhoisPerson&gt; |  |
| `abuse_contacts` | array&lt;WhoisPerson&gt; |  |
| `routes` | array&lt;Route&gt; |  |

<details markdown="1">
<summary markdown="span"><code>InetNum</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `start_ip` | string |  |
| `end_ip` | string |  |
| `cidr` | array&lt;string&gt; |  |
| `net_name` | string |  |
| `net_handle` | string |  |
| `description` | array&lt;string&gt; |  |
| `countries` | array&lt;string&gt; |  |
| `geofeed` | string |  |
| `latitude` | number |  |
| `longitude` | number |  |
| `city` | string |  |
| `languages` | array&lt;string&gt; |  |
| `status` | string |  |
| `organization` | string |  |
| `sponsoring_organization` | string |  |
| `remarks` | array&lt;string&gt; |  |
| `assignment_size` | string |  |
| `notify` | array&lt;string&gt; |  |
| `mnt_by` | array&lt;string&gt; |  |
| `mnt_lower` | array&lt;string&gt; |  |
| `mnt_domains` | array&lt;string&gt; |  |
| `mnt_routes` | array&lt;string&gt; |  |
| `mnt_irt` | array&lt;string&gt; |  |
| `date_created` | string |  |
| `date_updated` | string |  |
| `source` | string |  |
| `parents` | array&lt;string&gt; |  |

</details>

<details markdown="1">
<summary markdown="span"><code>WhoisOrganization</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `handle` | string |  |
| `name` | string |  |
| `type` | string |  |
| `description` | array&lt;string&gt; |  |
| `address` | array&lt;string&gt; |  |
| `street` | string |  |
| `city` | string |  |
| `district` | string |  |
| `state` | string |  |
| `zip_code` | string |  |
| `country` | array&lt;string&gt; |  |
| `latitude` | number |  |
| `longitude` | number |  |
| `email` | array&lt;string&gt; |  |
| `abuse_mailbox` | array&lt;string&gt; |  |
| `phone` | array&lt;string&gt; |  |
| `fax_no` | array&lt;string&gt; |  |
| `organizations` | array&lt;string&gt; |  |
| `admin_contacts` | array&lt;string&gt; |  |
| `tech_contacts` | array&lt;string&gt; |  |
| `abuse_contacts` | array&lt;string&gt; |  |
| `languages` | array&lt;string&gt; |  |
| `remarks` | array&lt;string&gt; |  |
| `notify` | array&lt;string&gt; |  |
| `ref_nfy` | array&lt;string&gt; |  |
| `mnt_ref` | array&lt;string&gt; |  |
| `mnt_by` | array&lt;string&gt; |  |
| `date_created` | string |  |
| `date_updated` | string |  |
| `source` | string |  |

</details>

<details markdown="1">
<summary markdown="span"><code>Irt</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `handle` | string |  |
| `address` | array&lt;string&gt; |  |
| `street` | string |  |
| `city` | string |  |
| `district` | string |  |
| `state` | string |  |
| `zip_code` | string |  |
| `country` | string |  |
| `email` | array&lt;string&gt; |  |
| `abuse_mailbox` | array&lt;string&gt; |  |
| `phone` | array&lt;string&gt; |  |
| `fax_no` | array&lt;string&gt; |  |
| `organizations` | array&lt;string&gt; |  |
| `admin_contacts` | array&lt;string&gt; |  |
| `tech_contacts` | array&lt;string&gt; |  |
| `remarks` | array&lt;string&gt; |  |
| `signature` | array&lt;string&gt; |  |
| `encryption` | array&lt;string&gt; |  |
| `auth` | array&lt;string&gt; |  |
| `notify` | array&lt;string&gt; |  |
| `irt_nfy` | array&lt;string&gt; |  |
| `mnt_by` | array&lt;string&gt; |  |
| `mnt_ref` | array&lt;string&gt; |  |

</details>

<details markdown="1">
<summary markdown="span"><code>WhoisPerson</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `handle` | string |  |
| `name` | string |  |
| `address` | array&lt;string&gt; |  |
| `street` | string |  |
| `city` | string |  |
| `district` | string |  |
| `state` | string |  |
| `zip_code` | string |  |
| `country` | string |  |
| `email` | array&lt;string&gt; |  |
| `abuse_mailbox` | array&lt;string&gt; |  |
| `phone` | array&lt;string&gt; |  |
| `fax_no` | array&lt;string&gt; |  |
| `organizations` | array&lt;string&gt; |  |
| `admin_contacts` | array&lt;string&gt; |  |
| `tech_contacts` | array&lt;string&gt; |  |
| `remarks` | array&lt;string&gt; |  |
| `notify` | array&lt;string&gt; |  |
| `mnt_by` | array&lt;string&gt; |  |
| `mnt_ref` | array&lt;string&gt; |  |
| `date_created` | string |  |
| `date_updated` | string |  |
| `source` | string |  |

</details>

<details markdown="1">
<summary markdown="span"><code>Route</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `route` | string |  |
| `description` | array&lt;string&gt; |  |
| `origin` | string |  |
| `pingable` | array&lt;string&gt; |  |
| `ping_hdl` | array&lt;string&gt; |  |
| `holes` | array&lt;string&gt; |  |
| `country` | string |  |
| `organizations` | array&lt;string&gt; |  |
| `member_of` | array&lt;string&gt; |  |
| `inject` | array&lt;string&gt; |  |
| `aggr_mtd` | string |  |
| `aggr_bndry` | string |  |
| `export_comps` | string |  |
| `components` | string |  |
| `remarks` | array&lt;string&gt; |  |
| `notify` | array&lt;string&gt; |  |
| `mnt_lower` | array&lt;string&gt; |  |
| `mnt_routes` | array&lt;string&gt; |  |
| `mnt_by` | array&lt;string&gt; |  |
| `date_created` | string |  |
| `date_updated` | string |  |
| `source` | string |  |

</details>


**Usage**

<details markdown="1">
<summary markdown="span">Python</summary>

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

</details>

<details markdown="1">
<summary markdown="span">TypeScript</summary>

```typescript
// IP WHOIS Lookup: GET https://api.whoisfreaks.com/v1.0/ip-whois
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx IpWhois.ts
import { Configuration, IPWHOISApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new IPWHOISApi(config);

// ipWhois({ ip, format? })
//   ip (string, required): IP address to look up
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const result = await api.ipWhois({ ip: "8.8.8.8" });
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
// Runnable example: IP WHOIS Lookup (GET /v1.0/ip-whois)
// Run it from the Getting Started module: save it as main.go, then `go run .`
// Parameters for ipWhois (GET /v1.0/ip-whois):
//   - ip (string, required): IP address to look up.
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

	result, _, err := client.IPWHOISAPI.IpWhois(ctx).Ip("8.8.8.8").Execute()
	if err != nil {
		log.Fatal(err)
	}
	out, _ := json.MarshalIndent(result, "", "  ")
	fmt.Println(string(out))
}

```

</details>

---
