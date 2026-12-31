// Runnable example: Typosquatting Lookup with Variant Type (v3.1) (GET /v3.1/domain/typos)
// Run it from the Getting Started project: gradle run -PmainClass=TyposquattingV31Kt
// Parameters for typosquattingV31 (GET /v3.1/domain/typos):
//   - keyword (string, optional): Brand or label to find lookalike domains for. Pass either keyword or pattern, not both.
//   - pattern (string, optional): Wildcard search string, where '*' matches any characters. Pass either keyword or patter...
//   - pageToken (string, optional): Token from nextPageToken in the previous response, needed from page 2 onward. Send it w...
//   - includeCombos (boolean, optional): Set true to also return registered domains whose name starts with the keyword, such as ...
import com.whoisfreaks.client.apis.TyposquattingApi
import com.whoisfreaks.client.infrastructure.ApiClient

fun main() {
    ApiClient.apiKey["apiKey"] = System.getenv("WHOISFREAKS_API_KEY")  // set once, sent with every call
    val api = TyposquattingApi()

    val result = api.typosquattingV31(keyword = "whoisfreaks")
    println(result)
}
