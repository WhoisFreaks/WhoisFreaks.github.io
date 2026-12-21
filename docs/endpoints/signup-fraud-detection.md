# Signup Fraud Detection

*Section: API Solutions*

Decide whether a new signup is real from its email, IP and country

1 endpoint. Requests need your API key unless noted otherwise. See [Authentication](../authentication.md).

## Signup Fraud Check

`POST https://api.whoisfreaks.com/v1.0/signup/fraud`

Send the email address from your signup form, and optionally the signup IP and the country the user gave, and get back one decision (allow, review or block), a risk score from 0 to 100 and the reasons behind it. The mailbox, the email's domain (WHOIS, DNS and Domain Reputation) and the IP (IP Reputation) are checked in parallel; the answer comes within 5 seconds, or 15 seconds with deep_search. If one check is slow or fails, the API still answers 200 with a verdict from the checks that completed. Emails and IPs are not stored or logged.

**Parameters**

None. The API key is set once on the client.

**Request body** (`application/json`, model `SignupFraudRequest`)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `email` | string | yes | The email address typed into your signup form. An invalid address returns 400 and nothing is checked. |
| `ip` | string | no | The IP address the signup request came from, IPv4 or IPv6. Leave it out to skip the IP checks. Private and reserved IPs are not looked up (private_ip). |
| `country` | string | no | The country the user gave at signup, as a two-letter ISO 3166-1 code (case-insensitive; XK is accepted and UK is read as GB). When ip is also sent and the IP is in a different country, country_mismatch is added. Any other value returns 400. |
| `deep_search` | boolean | no | true also validates the mailbox itself for every domain (exists, catch-all, full). Takes up to 15 seconds instead of 5. Well-established providers such as Gmail and Outlook always get the mailbox check. |

Example: `{"email": "john.doe+trial3@quickmail-hub.xyz", "ip": "185.220.101.4", "country": "DE", "deep_search": false}`

**Response** (`SignupFraudResponse`)

| Field | Type | Description |
|-------|------|-------------|
| `request_id` | string | ID of this check. Quote it when you contact support about a result. |
| `verdict` | string | The decision for this signup. allow: let it through. review: add a step (email verification, CAPTCHA, phone check, or hold free credits). block: refuse it, or create the account without trial credits. |
| `risk_score` | integer | Sum of the weights of the reasons that fired, capped to 0 to 100. Hard-block reasons set it to 100. |
| `risk_level` | string | low (0 to 39), medium (40 to 69) or high (70 to 100). |
| `reasons` | array&lt;SignupFraudReason&gt; | Every signal that fired, hard blocks first, then by weight. Empty when nothing fired. |
| `email` | SignupFraudEmail |  |
| `domain` | SignupFraudDomain |  |
| `ip` | SignupFraudIp |  |

<details markdown="1">
<summary markdown="span"><code>SignupFraudReason</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `code` | string | Stable identifier your systems can key off, e.g. tor_network or disposable_domain. |
| `severity` | string | critical for hard blocks; otherwise from the weight: high (30 or more), medium (15 to 29), low (1 to 14), info (0 or negative). |
| `weight` | integer | Points this reason adds to risk_score. Negative for trust signals; 100 for hard blocks. |
| `description` | string | Plain-English explanation of the code. |
| `evidence` | string | The data behind the reason, such as the domain's creation date or the IP. Omitted when there is nothing to show. |

</details>

<details markdown="1">
<summary markdown="span"><code>SignupFraudEmail</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `address` | string | The address as sent. |
| `normalized` | string | The address with +tags removed (and dots removed for Gmail). |
| `is_free_provider` | boolean | The domain is a free mail provider such as Gmail or Outlook. |
| `is_disposable` | boolean | The domain is a disposable or temporary email service. |
| `is_role` | boolean | Role or shared address (admin@, info@, support@...). |
| `is_subaddressed` | boolean | The address uses a +tag. |
| `is_relay` | boolean | Privacy relay or alias, such as Apple Hide My Email. |
| `username_random_score` | number | 0 to 1, how machine-generated the username looks. Higher is more random. |
| `did_you_mean` | string | The likely intended address when the domain looks like a typo of a popular mail domain. Present only then. |
| `deliverability` | string | Result of the mailbox check. Present only when the mailbox was checked. |
| `is_catch_all` | boolean | The domain accepts mail for any address. Mailbox check only. |
| `is_mailbox_full` | boolean | The mailbox is full, often a sign it is abandoned. Mailbox check only. |

</details>

<details markdown="1">
<summary markdown="span"><code>SignupFraudDomain</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `name` | string | The email's domain. |
| `is_trusted_provider` | boolean | Well-established email provider. |
| `is_known_abusive` | boolean | Known disposable or abusive email provider (a hard block). |
| `registered` | boolean | The domain is registered. |
| `created_date` | string | Registration date. |
| `updated_date` | string | Last update of the registration. |
| `expiry_date` | string | Expiry date. |
| `age_days` | integer | Days since registration. |
| `registrar` | string | Registrar name. |
| `privacy_whois` | boolean | The registrant is hidden or redacted. |
| `mx_records` | array&lt;string&gt; | The domain's mail servers. |
| `mx_provider` | string | Mail provider recognised from the MX records, such as google, microsoft, zoho, proofpoint. |
| `has_null_mx` | boolean | The domain publishes a null MX and accepts no email (a hard block). |
| `disposable_mx_host` | string | The mail server shared with known disposable services, when one is found. |
| `has_spf` | boolean | The domain publishes an SPF record. |
| `has_dmarc` | boolean | The domain publishes a DMARC record. |
| `dmarc_policy` | string | The DMARC policy, when DMARC exists. |
| `is_risky_tld` | boolean | The TLD is frequently abused. |
| `is_spam_listed` | boolean | The domain is listed in spam databases. |
| `reputation` | SignupFraudDomainReputation |  |

</details>

<details markdown="1">
<summary markdown="span"><code>SignupFraudIp</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `address` | string | The IP as sent. |
| `is_public` | boolean | false for private or reserved IPs; then no IP lookup is made and private_ip is added. |
| `country_code` | string | ISO 3166-1 alpha-2 country of the IP. |
| `country_name` | string | Country name. |
| `asn` | string | Autonomous system number. |
| `as_organization` | string | Organization that owns the AS. |
| `as_type` | string | Type of network, as reported by the IP Reputation API. |
| `threat_score` | integer | 0 to 100; 50 or more adds elevated_threat_ip, 75 or more high_threat_ip. |
| `is_vpn` | boolean | VPN service. |
| `is_proxy` | boolean | Proxy. |
| `is_residential_proxy` | boolean | Residential proxy network. |
| `is_tor` | boolean | Tor exit node. |
| `is_relay` | boolean | Privacy relay egress, such as iCloud Private Relay. |
| `is_anonymous` | boolean | Any anonymizer (VPN, proxy, Tor or relay). |
| `is_known_attacker` | boolean | Known source of attacks. |
| `is_bot` | boolean | Bot activity seen from this IP. |
| `is_known_good_bot` | boolean | A known good bot, such as a search engine crawler. |
| `is_spam` | boolean | Associated with spam. |
| `is_cloud_provider` | boolean | Cloud or hosting provider. |
| `cloud_provider` | string | Name of the cloud provider, when known. |
| `is_corporate_gateway` | boolean | Corporate secure web gateway (Zscaler, Netskope...); lowers the score. |

</details>


**Usage**

<details markdown="1">
<summary markdown="span">Python</summary>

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

</details>

<details markdown="1">
<summary markdown="span">TypeScript</summary>

```typescript
// Signup Fraud Check: POST https://api.whoisfreaks.com/v1.0/signup/fraud
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx SignupFraudCheck.ts
import { Configuration, SignupFraudDetectionApi, ResponseError, type SignupFraudRequest } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new SignupFraudDetectionApi(config);

// signupFraudCheck({ signupFraudRequest })
//   signupFraudRequest (SignupFraudRequest, required): request body
async function main(): Promise<void> {
  const body: SignupFraudRequest = { email: "john.doe+trial3@quickmail-hub.xyz", ip: "185.220.101.4", country: "DE", deep_search: false };
  const result = await api.signupFraudCheck({ signupFraudRequest: body });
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
// Runnable example: Signup Fraud Check (POST /v1.0/signup/fraud)
// Run it from the Getting Started module: save it as main.go, then `go run .`
// Parameters for signupFraudCheck (POST /v1.0/signup/fraud):
//   - body: SignupFraudRequest (required): request body object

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

	body := whoisfreaks.NewSignupFraudRequest("john.doe+trial3@quickmail-hub.xyz")
	body.SetIp("185.220.101.4")
	body.SetCountry("DE")
	body.SetDeepSearch(false)
	result, _, err := client.SignupFraudDetectionAPI.SignupFraudCheck(ctx).
		SignupFraudRequest(*body).Execute()
	if err != nil {
		log.Fatal(err)
	}
	out, _ := json.MarshalIndent(result, "", "  ")
	fmt.Println(string(out))
}

```

</details>

---
