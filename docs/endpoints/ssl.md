# SSL

*Section: API Solutions*

SSL certificate lookup

2 endpoints. Requests need your API key unless noted otherwise. See [Authentication](../authentication.md).

## SSL Certificate Lookup

`GET https://api.whoisfreaks.com/v1.0/ssl/live`

Real-time SSL cert with optional chain.

**Parameters**

| Parameter | In | Required | Type | Default | Description |
|-----------|----|----------|------|---------|-------------|
| `domainName` | query | yes | string |  | Domain to look up. |
| `chain` | query | no | boolean | `false` | Set true to return the full certificate chain, ordered from the end-user certificate to the root. Defaults to false. |
| `sslRaw` | query | no | boolean | `false` | Set true to include the raw OpenSSL response for the domain. Defaults to false. |
| `format` | query | no | string | `json` | Response format. JSON when the parameter is left out. (one of: json, xml) |

**Response** (`SslResponse`)

| Field | Type | Description |
|-------|------|-------------|
| `domainName` | string |  |
| `queryTime` | string |  |
| `validation` | SslValidation |  |
| `sslCertificates` | array&lt;SslCertificate&gt; |  |
| `sslRaw` | string |  |

<details markdown="1">
<summary markdown="span"><code>SslValidation</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `hostnameMatch` | boolean | Whether the certificate covers the host name looked up: matched against its Subject Alternative Names, with a wildcard covering one level of subdomain |
| `chainComplete` | boolean | Whether the certificates the host sends link up to a trusted root or to a self-signed certificate. false means an intermediate certificate is missing |
| `trust` | string | trusted: the chain reaches a root in Mozilla's list. untrusted: it ends at a self-signed certificate that isn't in the list. unknown: the chain is incomplete |
| `selfSigned` | boolean | Whether the host's own certificate signs itself |

</details>

<details markdown="1">
<summary markdown="span"><code>SslCertificate</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `chainOrder` | string |  |
| `authenticationType` | string |  |
| `validityStartDate` | string |  |
| `validityEndDate` | string |  |
| `serialNumber` | string |  |
| `signatureAlgorithm` | string |  |
| `subject` | SslUnitInfo |  |
| `issuer` | SslUnitInfo |  |
| `publicKey` | SslPublicKeyInfo |  |
| `extensions` | SslExtensionsInfo |  |
| `pemRaw` | string |  |

</details>


**Usage**

<details markdown="1">
<summary markdown="span">Python</summary>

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

</details>

<details markdown="1">
<summary markdown="span">TypeScript</summary>

```typescript
// SSL Certificate Lookup: GET https://api.whoisfreaks.com/v1.0/ssl/live
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx SslLookup.ts
import { Configuration, SSLApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new SSLApi(config);

// sslLookup({ domainName, chain?, sslRaw?, format? })
//   domainName (string, required): Domain to look up
//   chain (boolean, optional): Set true to return the full certificate chain, ordered from the end-user cert...; default false
//   sslRaw (boolean, optional): Set true to include the raw OpenSSL response for the domain. Defaults to false; default false
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const result = await api.sslLookup({ domainName: "whoisfreaks.com" });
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
// Runnable example: SSL Certificate Lookup (GET /v1.0/ssl/live)
// Run it from the Getting Started module: save it as main.go, then `go run .`
// Parameters for sslLookup (GET /v1.0/ssl/live):
//   - domainName (string, required): Domain to look up.
//   - chain (boolean, optional): Set true to return the full certificate chain, ordered from the end-user certificate to...
//   - sslRaw (boolean, optional): Set true to include the raw OpenSSL response for the domain. Defaults to false.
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

	result, _, err := client.SSLAPI.SslLookup(ctx).DomainName("whoisfreaks.com").Execute()
	if err != nil {
		log.Fatal(err)
	}
	out, _ := json.MarshalIndent(result, "", "  ")
	fmt.Println(string(out))
}

```

</details>

---

## SSL certificate lookup (v2.0)

`GET https://api.whoisfreaks.com/v2.0/ssl/live`

Real-time SSL certificates for a domain, fetched both with SNI and without SNI from the domain's IP address. 1 credit per certificate returned, or 0.5 per certificate with chain=true.

**Parameters**

| Parameter | In | Required | Type | Default | Description |
|-----------|----|----------|------|---------|-------------|
| `domainName` | query | yes | string |  | Domain to fetch the certificates for |
| `chain` | query | no | boolean | `false` | Set true to include the full certificate chain, up to the root. |
| `sslRaw` | query | no | boolean | `false` | Set true to include the raw PEM text of the certificates. |
| `format` | query | no | string | `json` | Response format. JSON when the parameter is left out. (one of: json, xml) |

**Response** (`SslResponseV2`)

| Field | Type | Description |
|-------|------|-------------|
| `domainName` | string |  |
| `queryTime` | string | yyyy-MM-dd HH:mm:ss |
| `ipAddress` | string | IP address the non-SNI certificates were fetched from |
| `sniValidation` | SslValidation |  |
| `nonSniValidation` | SslValidation |  |
| `sniSslCertificates` | array&lt;SslCertificate&gt; |  |
| `nonSniSslCertificates` | array&lt;SslCertificate&gt; |  |
| `sniSslRaw` | string | Raw PEM of the SNI certificates, with sslRaw=true |
| `nonSniSslRaw` | string | Raw PEM of the non-SNI certificates, with sslRaw=true |

<details markdown="1">
<summary markdown="span"><code>SslValidation</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `hostnameMatch` | boolean | Whether the certificate covers the host name looked up: matched against its Subject Alternative Names, with a wildcard covering one level of subdomain |
| `chainComplete` | boolean | Whether the certificates the host sends link up to a trusted root or to a self-signed certificate. false means an intermediate certificate is missing |
| `trust` | string | trusted: the chain reaches a root in Mozilla's list. untrusted: it ends at a self-signed certificate that isn't in the list. unknown: the chain is incomplete |
| `selfSigned` | boolean | Whether the host's own certificate signs itself |

</details>

<details markdown="1">
<summary markdown="span"><code>SslCertificate</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `chainOrder` | string |  |
| `authenticationType` | string |  |
| `validityStartDate` | string |  |
| `validityEndDate` | string |  |
| `serialNumber` | string |  |
| `signatureAlgorithm` | string |  |
| `subject` | SslUnitInfo |  |
| `issuer` | SslUnitInfo |  |
| `publicKey` | SslPublicKeyInfo |  |
| `extensions` | SslExtensionsInfo |  |
| `pemRaw` | string |  |

</details>


**Usage**

<details markdown="1">
<summary markdown="span">Python</summary>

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

</details>

<details markdown="1">
<summary markdown="span">TypeScript</summary>

```typescript
// SSL certificate lookup (v2.0): GET https://api.whoisfreaks.com/v2.0/ssl/live
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx SslLookupV2.ts
import { Configuration, SSLApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new SSLApi(config);

// sslLookupV2({ domainName, chain?, sslRaw?, format? })
//   domainName (string, required): Domain to fetch the certificates for
//   chain (boolean, optional): Set true to include the full certificate chain, up to the root; default false
//   sslRaw (boolean, optional): Set true to include the raw PEM text of the certificates; default false
//   format ("json" | "xml", optional): Response format. JSON when the parameter is left out; default "json"
async function main(): Promise<void> {
  const result = await api.sslLookupV2({ domainName: "whoisfreaks.com" });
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
// Runnable example: SSL certificate lookup (v2.0) (GET /v2.0/ssl/live)
// Run it from the Getting Started module: save it as main.go, then `go run .`
// Parameters for sslLookupV2 (GET /v2.0/ssl/live):
//   - domainName (string, required): Domain to fetch the certificates for
//   - chain (boolean, optional): Set true to include the full certificate chain, up to the root.
//   - sslRaw (boolean, optional): Set true to include the raw PEM text of the certificates.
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

	result, _, err := client.SSLAPI.SslLookupV2(ctx).DomainName("whoisfreaks.com").Execute()
	if err != nil {
		log.Fatal(err)
	}
	out, _ := json.MarshalIndent(result, "", "  ")
	fmt.Println(string(out))
}

```

</details>

---
