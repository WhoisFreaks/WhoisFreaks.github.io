// Runnable example: Download a sample of the phishing threat feed (CSV) (GET /v3.4/download/threat-feed/phishing/sample)
// Run it from the Getting Started project: gradle run -PmainClass=DownloadThreatFeedPhishingSampleKt
// Parameters for downloadThreatFeedPhishingSample (GET /v3.4/download/threat-feed/phishing/sample):
//   (no parameters; no API key required)
import com.whoisfreaks.client.apis.DatabasesThreatFeedApi
import java.io.File

fun main() {
    // Public endpoint: no API key needed.
    val api = DatabasesThreatFeedApi()

    val download = api.downloadThreatFeedPhishingSample()
    // The SDK saves the response to a temporary file that is deleted on exit: copy it.
    val target = download.copyTo(File("DownloadThreatFeedPhishingSample.csv"), overwrite = true)
    println("Saved ${target.length()} bytes to ${target.absolutePath}")
}
