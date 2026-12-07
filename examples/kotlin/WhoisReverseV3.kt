// Runnable example: Reverse WHOIS lookup by email (v3.0) (GET /v3.0/whois/reverse)
// Run it from the Getting Started project: gradle run -PmainClass=WhoisReverseV3Kt
// Parameters for whoisReverseV3 (GET /v3.0/whois/reverse):
//   - email (string, required): Email address to search for, matched exactly or with * as a wildcard.
//   - includes (string, optional): Contact types an email search looks in: a comma-separated list of registrant, technical...
//   - pageToken (string, optional): nextPageToken from the previous response. Leave out for the first page.
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
import com.whoisfreaks.client.apis.WHOISApi
import com.whoisfreaks.client.infrastructure.ApiClient

fun main() {
    ApiClient.apiKey["apiKey"] = System.getenv("WHOISFREAKS_API_KEY")  // set once, sent with every call
    val api = WHOISApi()

    val result = api.whoisReverseV3("admin@example.com")
    println(result)
}
