// Runnable example: Contact Details Lookup (GET /v1.0/contact-details)
// Run it from the Getting Started project: mvn -q compile exec:java -Dexec.mainClass=ContactDetails
// Parameters for contactDetails (GET /v1.0/contact-details):
//   - domainName (string, required): The website to look up, e.g. cloudflare.com or shop.example.com. A full URL and interna...
//   - type (string (one of: email, phone, fax), optional): Returns only that type (any case), best first, with only that type's total. Leave it ou...
//   - page (integer, optional): Page number, starting at 1. Each page holds up to 100 contacts.
import com.whoisfreaks.client.ApiClient;
import com.whoisfreaks.client.Configuration;
import com.whoisfreaks.client.api.ContactDetailsApi;
import com.whoisfreaks.client.auth.ApiKeyAuth;
import com.whoisfreaks.client.model.ContactDetailsResponse;

public class ContactDetails {
    public static void main(String[] args) throws Exception {
        ApiClient client = Configuration.getDefaultApiClient();
        ApiKeyAuth auth = (ApiKeyAuth) client.getAuthentication("ApiKeyAuth");
        auth.setApiKey(System.getenv("WHOISFREAKS_API_KEY"));  // set once, sent with every call
        ContactDetailsApi api = new ContactDetailsApi(client);

        // contactDetails(domainName, type, page); null leaves an optional parameter unset
        ContactDetailsResponse result = api.contactDetails("cloudflare.com", null, 1);
        System.out.println(result);
    }
}
