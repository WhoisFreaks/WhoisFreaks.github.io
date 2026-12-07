// Runnable example: Reverse WHOIS lookup by email (v3.0) (GET /v3.0/whois/reverse)
// Run it from the Getting Started project: mvn -q compile exec:java -Dexec.mainClass=WhoisReverseV3
// Parameters for whoisReverseV3 (GET /v3.0/whois/reverse):
//   - email (string, required): Email address to search for, matched exactly or with * as a wildcard.
//   - includes (string, optional): Contact types an email search looks in: a comma-separated list of registrant, technical...
//   - pageToken (string, optional): nextPageToken from the previous response. Leave out for the first page.
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
import com.whoisfreaks.client.ApiClient;
import com.whoisfreaks.client.Configuration;
import com.whoisfreaks.client.api.WhoisApi;
import com.whoisfreaks.client.auth.ApiKeyAuth;
import com.whoisfreaks.client.model.ReverseWhoisV3Response;

public class WhoisReverseV3 {
    public static void main(String[] args) throws Exception {
        ApiClient client = Configuration.getDefaultApiClient();
        ApiKeyAuth auth = (ApiKeyAuth) client.getAuthentication("ApiKeyAuth");
        auth.setApiKey(System.getenv("WHOISFREAKS_API_KEY"));  // set once, sent with every call
        WhoisApi api = new WhoisApi(client);

        // whoisReverseV3(email, includes, pageToken, format); null leaves an optional parameter unset
        ReverseWhoisV3Response result = api.whoisReverseV3("admin@example.com", null, null, null);
        System.out.println(result);
    }
}
