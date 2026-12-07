// Runnable example: IP WHOIS Snapshot Status (GET /v3.3/status/snapshot/ip/whois)
// Run it from the Getting Started project: gradle run -PmainClass=DbIpWhoisStatusKt
// Parameters for dbIpWhoisStatus (GET /v3.3/status/snapshot/ip/whois):
//   (no parameters; no API key required)
import com.whoisfreaks.client.apis.DatabasesIPWHOISApi

fun main() {
    // Public endpoint: no API key needed.
    val api = DatabasesIPWHOISApi()

    val result = api.dbIpWhoisStatus()
    println(result)
}
