// Runnable example: SSL certificate lookup (v2.0) (GET /v2.0/ssl/live)
// Run it from the Getting Started project: mvn -q compile exec:java -Dexec.mainClass=SslLookupV2
// Parameters for sslLookupV2 (GET /v2.0/ssl/live):
//   - domainName (string, required): Domain to fetch the certificates for
//   - chain (boolean, optional): Set true to include the full certificate chain, up to the root.
//   - sslRaw (boolean, optional): Set true to include the raw PEM text of the certificates.
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
import com.whoisfreaks.client.ApiClient;
import com.whoisfreaks.client.Configuration;
import com.whoisfreaks.client.api.SslApi;
import com.whoisfreaks.client.auth.ApiKeyAuth;
import com.whoisfreaks.client.model.SslResponseV2;

public class SslLookupV2 {
    public static void main(String[] args) throws Exception {
        ApiClient client = Configuration.getDefaultApiClient();
        ApiKeyAuth auth = (ApiKeyAuth) client.getAuthentication("ApiKeyAuth");
        auth.setApiKey(System.getenv("WHOISFREAKS_API_KEY"));  // set once, sent with every call
        SslApi api = new SslApi(client);

        // sslLookupV2(domainName, chain, sslRaw, format); null leaves an optional parameter unset
        SslResponseV2 result = api.sslLookupV2("whoisfreaks.com", null, null, null);
        System.out.println(result);
    }
}
