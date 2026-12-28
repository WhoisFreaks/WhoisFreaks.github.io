// Runnable example: Reverse WHOIS lookup by keyword, email, owner or company (GET /v2.0/whois/reverse)
// Run it from the Getting Started project: gradle run -PmainClass=WhoisReverseKt
// Parameters for whoisReverse (GET /v2.0/whois/reverse):
//   - keyword (string, optional): Domain keyword to search for. Matches every domain that contains it unless exact is true.
//   - page (integer, optional): Page number
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
//   - email (string, optional): Email address in the WHOIS record, matched exactly or with * as a wildcard.
//   - owner (string, optional): Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact is true.
//   - company (string, optional): Company name in the WHOIS record. Matched as a phrase unless exact is true.
//   - mode (string (one of: default, mini), optional): default returns each full WHOIS record. mini returns only num, domain_name, create_date...
//   - exact (boolean, optional): Set true to match keyword, owner or company exactly. Defaults to false.
import com.whoisfreaks.client.apis.WHOISApi
import com.whoisfreaks.client.infrastructure.ApiClient

fun main() {
    ApiClient.apiKey["apiKey"] = System.getenv("WHOISFREAKS_API_KEY")  // set once, sent with every call
    val api = WHOISApi()

    val result = api.whoisReverse(keyword = "whoisfreaks", page = 1)
    println(result)
}
