// Runnable example: Bulk Domain Availability Check with Lifecycle Stage (v3.0) (POST /v3.0/domain/availability)
// Run it from the Getting Started project: gradle run -PmainClass=BulkDomainAvailabilityV3Kt
// Parameters for bulkDomainAvailabilityV3 (POST /v3.0/domain/availability):
//   - domain (string, optional): Required for TLD-mode bulk check (base domain).
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
//   - body: BulkDomainAvailabilityRequest (required): request body object
import com.whoisfreaks.client.apis.DomainAvailabilityApi
import com.whoisfreaks.client.infrastructure.ApiClient
import com.whoisfreaks.client.models.BulkDomainAvailabilityRequest

fun main() {
    ApiClient.apiKey["apiKey"] = System.getenv("WHOISFREAKS_API_KEY")  // set once, sent with every call
    val api = DomainAvailabilityApi()

    val body = BulkDomainAvailabilityRequest(domainNames = listOf("whoisfreaks.com", "example.com"))
    val result = api.bulkDomainAvailabilityV3(body)
    println(result)
}
