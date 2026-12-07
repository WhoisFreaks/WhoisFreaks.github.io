// Runnable example: SSL certificate lookup (v2.0) (GET /v2.0/ssl/live)
// Run it from the Getting Started project: gradle run -PmainClass=SslLookupV2Kt
// Parameters for sslLookupV2 (GET /v2.0/ssl/live):
//   - domainName (string, required): Domain to fetch the certificates for
//   - chain (boolean, optional): Set true to include the full certificate chain, up to the root.
//   - sslRaw (boolean, optional): Set true to include the raw PEM text of the certificates.
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
import com.whoisfreaks.client.apis.SSLApi
import com.whoisfreaks.client.infrastructure.ApiClient

fun main() {
    ApiClient.apiKey["apiKey"] = System.getenv("WHOISFREAKS_API_KEY")  // set once, sent with every call
    val api = SSLApi()

    val result = api.sslLookupV2("whoisfreaks.com")
    println(result)
}
