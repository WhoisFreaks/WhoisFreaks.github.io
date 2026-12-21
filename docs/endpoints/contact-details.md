# Contact Details

*Section: API Solutions*

Emails, phone and fax numbers a website publishes for itself

1 endpoint. Requests need your API key unless noted otherwise. See [Authentication](../authentication.md).

## Contact Details Lookup

`GET https://api.whoisfreaks.com/v1.0/contact-details`

Returns the emails, phone numbers and fax numbers a website publishes for itself, each with the page it was found on and the dates it was first and last seen in our crawl. Phone and fax numbers are in E.164 form. Contacts that belong to someone else (other companies' emails, values from long lists and directories, values shared by many websites, and people-search or public-records sites) are filtered out. Up to 100 contacts per page.

**Parameters**

| Parameter | In | Required | Type | Default | Description |
|-----------|----|----------|------|---------|-------------|
| `domainName` | query | yes | string |  | The website to look up, e.g. cloudflare.com or shop.example.com. A full URL and internationalized names are accepted too. A leading www. is removed, so www.example.com and example.com return the same record; any other subdomain is looked up as its own record. |
| `type` | query | no | string |  | Returns only that type (any case), best first, with only that type's total. Leave it out to get all three types in one list, with a total for each. (one of: email, phone, fax) |
| `page` | query | no | integer | `1` | Page number, starting at 1. Each page holds up to 100 contacts. |

**Response** (`ContactDetailsResponse`)

| Field | Type | Description |
|-------|------|-------------|
| `domain_name` | string | The hostname that was looked up, lowercased, with a leading www. removed and an internationalized name in its xn-- form. |
| `page` | integer | The page returned, starting at 1. |
| `total_pages` | integer | Number of pages for the contacts you asked for (all types, or only the type you passed), at up to 100 contacts per page. |
| `total_emails` | integer | Number of emails the site has. Left out when type is phone or fax. |
| `total_phones` | integer | Number of phone numbers the site has. Left out when type is email or fax. |
| `total_faxes` | integer | Number of fax numbers the site has. Left out when type is email or phone. |
| `contacts` | array&lt;ContactDetail&gt; | The site's contacts on this page. Without type, all three types are mixed in a fixed order, so paging never repeats or skips a contact. With type, they are ranked best first. |

<details markdown="1">
<summary markdown="span"><code>ContactDetail</code> object</summary>

| Field | Type | Description |
|-------|------|-------------|
| `type` | string | What the value is. |
| `value` | string | The email address in lowercase, or the phone or fax number in E.164 form. |
| `source_page` | string | A page of the site the value was found on. |
| `first_seen` | string | Date of the first crawl the value was seen in. |
| `last_seen` | string | Date of the latest crawl the value was seen in. An old date means the site may no longer show it. |

</details>


**Usage**

<details markdown="1">
<summary markdown="span">Python</summary>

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

</details>

<details markdown="1">
<summary markdown="span">TypeScript</summary>

```typescript
// Contact Details Lookup: GET https://api.whoisfreaks.com/v1.0/contact-details
// Run: WHOISFREAKS_API_KEY=your_api_key npx tsx ContactDetails.ts
import { Configuration, ContactDetailsApi, ResponseError } from "whoisfreaks";

// Set the API key once; the client adds it to every request.
const config = new Configuration({ apiKey: process.env.WHOISFREAKS_API_KEY });
const api = new ContactDetailsApi(config);

// contactDetails({ domainName, type?, page? })
//   domainName (string, required): The website to look up, e.g. cloudflare.com or shop.example.com. A full URL a...
//   type ("email" | "phone" | "fax", optional): Returns only that type (any case), best first, with only that type's total. L...
//   page (number, optional): Page number, starting at 1. Each page holds up to 100 contacts; default 1
async function main(): Promise<void> {
  const result = await api.contactDetails({ domainName: "cloudflare.com", page: 1 });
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
// Runnable example: Contact Details Lookup (GET /v1.0/contact-details)
// Run it from the Getting Started module: save it as main.go, then `go run .`
// Parameters for contactDetails (GET /v1.0/contact-details):
//   - domainName (string, required): The website to look up, e.g. cloudflare.com or shop.example.com. A full URL and interna...
//   - type (string (one of: email, phone, fax), optional): Returns only that type (any case), best first, with only that type's total. Leave it ou...
//   - page (integer, optional): Page number, starting at 1. Each page holds up to 100 contacts.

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

	result, _, err := client.ContactDetailsAPI.ContactDetails(ctx).
		DomainName("cloudflare.com").Page(1).Execute()
	if err != nil {
		log.Fatal(err)
	}
	out, _ := json.MarshalIndent(result, "", "  ")
	fmt.Println(string(out))
}

```

</details>

---
