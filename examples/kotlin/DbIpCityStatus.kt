// Runnable example: IP to City Snapshot Status (GET /v3.3/status/snapshot/ip/city)
// Run it from the Getting Started project: gradle run -PmainClass=DbIpCityStatusKt
// Parameters for dbIpCityStatus (GET /v3.3/status/snapshot/ip/city):
//   (no parameters; no API key required)
import com.whoisfreaks.client.apis.DatabasesIPGeolocationApi

fun main() {
    // Public endpoint: no API key needed.
    val api = DatabasesIPGeolocationApi()

    val result = api.dbIpCityStatus()
    println(result)
}
