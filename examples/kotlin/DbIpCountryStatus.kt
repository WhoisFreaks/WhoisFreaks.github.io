// Runnable example: IP to Country Snapshot Status (GET /v3.3/status/snapshot/ip/country)
// Run it from the Getting Started project: gradle run -PmainClass=DbIpCountryStatusKt
// Parameters for dbIpCountryStatus (GET /v3.3/status/snapshot/ip/country):
//   (no parameters; no API key required)
import com.whoisfreaks.client.apis.DatabasesIPGeolocationApi

fun main() {
    // Public endpoint: no API key needed.
    val api = DatabasesIPGeolocationApi()

    val result = api.dbIpCountryStatus()
    println(result)
}
