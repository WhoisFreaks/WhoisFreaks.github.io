// Runnable example: Count reverse WHOIS matches (GET /v2.0/whois/reverse/count)
// Run it from the Getting Started project: mvn -q compile exec:java -Dexec.mainClass=WhoisReverseCount
// Parameters for whoisReverseCount (GET /v2.0/whois/reverse/count):
//   - keyword (string, optional): Domain keyword to search for. Matches every domain that contains it unless exact is true.
//   - email (string, optional): Email address in the WHOIS record, matched exactly or with * as a wildcard.
//   - owner (string, optional): Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact is true.
//   - company (string, optional): Company name in the WHOIS record. Matched as a phrase unless exact is true.
//   - mode (string (one of: default, mini), optional): Count with the same matching as the default or mini reverse WHOIS mode. In mini mode an...
//   - exact (boolean, optional): Set true to match keyword, owner or company exactly. Defaults to false.
//   - includes (string, optional): Contact types an email search looks in: a comma-separated list of registrant, technical...
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
import com.whoisfreaks.client.ApiClient;
import com.whoisfreaks.client.Configuration;
import com.whoisfreaks.client.api.WhoisApi;
import com.whoisfreaks.client.auth.ApiKeyAuth;
import com.whoisfreaks.client.model.ReverseWhoisCountResponse;

public class WhoisReverseCount {
    public static void main(String[] args) throws Exception {
        ApiClient client = Configuration.getDefaultApiClient();
        ApiKeyAuth auth = (ApiKeyAuth) client.getAuthentication("ApiKeyAuth");
        auth.setApiKey(System.getenv("WHOISFREAKS_API_KEY"));  // set once, sent with every call
        WhoisApi api = new WhoisApi(client);

        // whoisReverseCount(keyword, email, owner, company, mode, exact, includes, format); null leaves an optional parameter unset
        ReverseWhoisCountResponse result = api.whoisReverseCount("whoisfreaks", null, null, null, null, null, null, null);
        System.out.println(result);
    }
}
