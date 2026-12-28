// Runnable example: Live DNS Lookup (GET /v2.0/dns/live)
// Run it from the Getting Started project: mvn -q compile exec:java -Dexec.mainClass=DnsLive
// Parameters for dnsLive (GET /v2.0/dns/live):
//   - domainName (string, optional): Domain to look up.
//   - ipAddress (string, optional): Use for PTR lookups
//   - type (string, required): all, or a comma separated list of A, AAAA, NS, MX, CNAME, TXT, SPF and SOA. A request w...
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
//   - cnameDepth (integer, optional): How many CNAME links to follow before returning the records they point at, from 0 (the ...
//   - relativeRecords (boolean, optional): Keeps the records picked up for other names along the way, such as a CNAME target's own...
//   - isAuthoritative (boolean, optional): Set true to read the records from the zone's own nameservers instead of a recursive res...
import com.whoisfreaks.client.ApiClient;
import com.whoisfreaks.client.Configuration;
import com.whoisfreaks.client.api.DnsApi;
import com.whoisfreaks.client.auth.ApiKeyAuth;
import com.whoisfreaks.client.model.DnsResponse;

public class DnsLive {
    public static void main(String[] args) throws Exception {
        ApiClient client = Configuration.getDefaultApiClient();
        ApiKeyAuth auth = (ApiKeyAuth) client.getAuthentication("ApiKeyAuth");
        auth.setApiKey(System.getenv("WHOISFREAKS_API_KEY"));  // set once, sent with every call
        DnsApi api = new DnsApi(client);

        // dnsLive(type, domainName, ipAddress, format, cnameDepth, relativeRecords, isAuthoritative); null leaves an optional parameter unset
        DnsResponse result = api.dnsLive("A,MX,TXT", "whoisfreaks.com", null, null, null, null, null);
        System.out.println(result);
    }
}
