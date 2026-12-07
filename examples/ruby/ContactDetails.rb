# Contact Details Lookup
#
# Parameters for contactDetails (GET /v1.0/contact-details):
#   - domain_name (string, required): The website to look up, e.g. cloudflare.com or shop.example.com. A full URL and interna...
#   - type (string (one of: email, phone, fax), optional): Returns only that type (any case), best first, with only that type's total. Leave it ou...
#   - page (integer, optional): Page number, starting at 1. Each page holds up to 100 contacts.

require "json"
require "whoisfreaks"

# Read the API key from the environment and set it once.
WhoisFreaks.configure do |config|
  config.api_key["apiKey"] = ENV.fetch("WHOISFREAKS_API_KEY")
end

api = WhoisFreaks::ContactDetailsApi.new

begin
  result = api.contact_details("cloudflare.com", page: 1)
  puts JSON.pretty_generate(result.to_hash)
rescue WhoisFreaks::ApiError => e
  warn "Request failed: HTTP #{e.code} #{e.response_body}"
  exit 1
end
