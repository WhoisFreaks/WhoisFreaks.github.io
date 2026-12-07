// Runnable example: IP Security Snapshot Status (GET /v3.3/status/snapshot/ip/security)
// Run it from the Getting Started project: gradle run -PmainClass=DbIpSecurityStatusKt
// Parameters for dbIpSecurityStatus (GET /v3.3/status/snapshot/ip/security):
//   (no parameters; no API key required)
import com.whoisfreaks.client.apis.DatabasesIPSecurityApi

fun main() {
    // Public endpoint: no API key needed.
    val api = DatabasesIPSecurityApi()

    val result = api.dbIpSecurityStatus()
    println(result)
}
