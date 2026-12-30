// Runnable example: Bulk IP Reputation (v2.0) (POST /v2.0/security)
// Run it from the Getting Started project: mvn -q compile exec:java -Dexec.mainClass=BulkIpReputationV2
// Parameters for bulkIpReputationV2 (POST /v2.0/security):
//   - body: BulkIpReputationV2Request (required): request body object
import com.whoisfreaks.client.ApiClient;
import com.whoisfreaks.client.Configuration;
import com.whoisfreaks.client.api.IpReputationApi;
import com.whoisfreaks.client.auth.ApiKeyAuth;
import com.whoisfreaks.client.model.BulkIpReputationV2Request;
import com.whoisfreaks.client.model.IpReputationResponse;

import java.util.Arrays;
import java.util.List;

public class BulkIpReputationV2 {
    public static void main(String[] args) throws Exception {
        ApiClient client = Configuration.getDefaultApiClient();
        ApiKeyAuth auth = (ApiKeyAuth) client.getAuthentication("ApiKeyAuth");
        auth.setApiKey(System.getenv("WHOISFREAKS_API_KEY"));  // set once, sent with every call
        IpReputationApi api = new IpReputationApi(client);

        BulkIpReputationV2Request body = new BulkIpReputationV2Request()
            .ips(Arrays.asList("1.1.1.1", "2.2.2.2", "8.8.8.8"));
        List<IpReputationResponse> result = api.bulkIpReputationV2(body);
        System.out.println(result);
    }
}
