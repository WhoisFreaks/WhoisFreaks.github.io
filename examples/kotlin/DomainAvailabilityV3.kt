// Runnable example: Domain Availability Check with Lifecycle Stage (v3.0) (GET /v3.0/domain/availability)
// Run it from the Getting Started project: gradle run -PmainClass=DomainAvailabilityV3Kt
// Parameters for domainAvailabilityV3 (GET /v3.0/domain/availability):
//   - domain (string, required): The domain name to check
//   - sug (boolean, optional): Whether to return TLD suggestions alongside the queried domain.
//   - count (integer, optional): Number of TLD suggestions to return when sug=true, from 5 to 100. A value below 5 is tr...
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
import com.whoisfreaks.client.apis.DomainAvailabilityApi
import com.whoisfreaks.client.infrastructure.ApiClient

fun main() {
    ApiClient.apiKey["apiKey"] = System.getenv("WHOISFREAKS_API_KEY")  // set once, sent with every call
    val api = DomainAvailabilityApi()

    val result = api.domainAvailabilityV3("whoisfreaks.com", sug = true, count = 5)
    println(result)
}
