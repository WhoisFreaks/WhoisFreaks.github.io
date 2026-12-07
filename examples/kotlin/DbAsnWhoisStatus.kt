// Runnable example: ASN WHOIS Snapshot Status (GET /v3.3/status/snapshot/asn/whois)
// Run it from the Getting Started project: gradle run -PmainClass=DbAsnWhoisStatusKt
// Parameters for dbAsnWhoisStatus (GET /v3.3/status/snapshot/asn/whois):
//   (no parameters; no API key required)
import com.whoisfreaks.client.apis.DatabasesASNWHOISApi

fun main() {
    // Public endpoint: no API key needed.
    val api = DatabasesASNWHOISApi()

    val result = api.dbAsnWhoisStatus()
    println(result)
}
