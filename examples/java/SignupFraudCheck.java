// Runnable example: Signup Fraud Check (POST /v1.0/signup/fraud)
// Run it from the Getting Started project: mvn -q compile exec:java -Dexec.mainClass=SignupFraudCheck
// Parameters for signupFraudCheck (POST /v1.0/signup/fraud):
//   - body: SignupFraudRequest (required): request body object
import com.whoisfreaks.client.ApiClient;
import com.whoisfreaks.client.Configuration;
import com.whoisfreaks.client.api.SignupFraudDetectionApi;
import com.whoisfreaks.client.auth.ApiKeyAuth;
import com.whoisfreaks.client.model.SignupFraudRequest;
import com.whoisfreaks.client.model.SignupFraudResponse;

public class SignupFraudCheck {
    public static void main(String[] args) throws Exception {
        ApiClient client = Configuration.getDefaultApiClient();
        ApiKeyAuth auth = (ApiKeyAuth) client.getAuthentication("ApiKeyAuth");
        auth.setApiKey(System.getenv("WHOISFREAKS_API_KEY"));  // set once, sent with every call
        SignupFraudDetectionApi api = new SignupFraudDetectionApi(client);

        SignupFraudRequest body = new SignupFraudRequest()
            .email("john.doe+trial3@quickmail-hub.xyz")
            .ip("185.220.101.4")
            .country("DE")
            .deepSearch(false);
        SignupFraudResponse result = api.signupFraudCheck(body);
        System.out.println(result);
    }
}
