// Runnable example: Signup Fraud Check (POST /v1.0/signup/fraud)
// Run it from the Getting Started project: gradle run -PmainClass=SignupFraudCheckKt
// Parameters for signupFraudCheck (POST /v1.0/signup/fraud):
//   - body: SignupFraudRequest (required): request body object
import com.whoisfreaks.client.apis.SignupFraudDetectionApi
import com.whoisfreaks.client.infrastructure.ApiClient
import com.whoisfreaks.client.models.SignupFraudRequest

fun main() {
    ApiClient.apiKey["apiKey"] = System.getenv("WHOISFREAKS_API_KEY")  // set once, sent with every call
    val api = SignupFraudDetectionApi()

    val body = SignupFraudRequest(email = "john.doe+trial3@quickmail-hub.xyz", ip = "185.220.101.4", country = "DE", deepSearch = false)
    val result = api.signupFraudCheck(body)
    println(result)
}
