// Runnable example: Typosquatting Lookup with Variant Type (v3.1) (GET /v3.1/domain/typos)
// Run it from the Getting Started project: mvn -q compile exec:java -Dexec.mainClass=TyposquattingV31
// Parameters for typosquattingV31 (GET /v3.1/domain/typos):
//   - keyword (string, optional): Brand or label to find lookalike domains for. Pass either keyword or pattern, not both.
//   - pattern (string, optional): Wildcard search string, where '*' matches any characters. Pass either keyword or patter...
//   - pageToken (string, optional): Token from nextPageToken in the previous response, needed from page 2 onward. Send it w...
//   - includeCombos (boolean, optional): Set true to also return registered domains whose name starts with the keyword, such as ...
import com.whoisfreaks.client.ApiClient;
import com.whoisfreaks.client.Configuration;
import com.whoisfreaks.client.api.TyposquattingApi;
import com.whoisfreaks.client.auth.ApiKeyAuth;
import com.whoisfreaks.client.model.TyposquattingResponseV31;

public class TyposquattingV31 {
    public static void main(String[] args) throws Exception {
        ApiClient client = Configuration.getDefaultApiClient();
        ApiKeyAuth auth = (ApiKeyAuth) client.getAuthentication("ApiKeyAuth");
        auth.setApiKey(System.getenv("WHOISFREAKS_API_KEY"));  // set once, sent with every call
        TyposquattingApi api = new TyposquattingApi(client);

        // typosquattingV31(keyword, pattern, pageToken, includeCombos); null leaves an optional parameter unset
        TyposquattingResponseV31 result = api.typosquattingV31("whoisfreaks", null, null, null);
        System.out.println(result);
    }
}
