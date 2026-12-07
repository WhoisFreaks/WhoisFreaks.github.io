// Runnable example: Contact Details Lookup (GET /v1.0/contact-details)
// Run it from the Getting Started project: gradle run -PmainClass=ContactDetailsKt
// Parameters for contactDetails (GET /v1.0/contact-details):
//   - domainName (string, required): The website to look up, e.g. cloudflare.com or shop.example.com. A full URL and interna...
//   - type (string (one of: email, phone, fax), optional): Returns only that type (any case), best first, with only that type's total. Leave it ou...
//   - page (integer, optional): Page number, starting at 1. Each page holds up to 100 contacts.
import com.whoisfreaks.client.apis.ContactDetailsApi
import com.whoisfreaks.client.infrastructure.ApiClient

fun main() {
    ApiClient.apiKey["apiKey"] = System.getenv("WHOISFREAKS_API_KEY")  // set once, sent with every call
    val api = ContactDetailsApi()

    val result = api.contactDetails("cloudflare.com", page = 1)
    println(result)
}
