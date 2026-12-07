# Reverse WHOIS lookup by email (v3.0)
#
# Parameters for whoisReverseV3 (GET /v3.0/whois/reverse):
#   - email (string, required): Email address to search for, matched exactly or with * as a wildcard.
#   - includes (string, optional): Contact types an email search looks in: a comma-separated list of registrant, technical...
#   - page_token (string, optional): nextPageToken from the previous response. Leave out for the first page.
#   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.

require "json"
require "whoisfreaks"

# Read the API key from the environment and set it once.
WhoisFreaks.configure do |config|
  config.api_key["apiKey"] = ENV.fetch("WHOISFREAKS_API_KEY")
end

api = WhoisFreaks::WHOISApi.new

begin
  result = api.whois_reverse_v3("admin@example.com")
  puts JSON.pretty_generate(result.to_hash)
rescue WhoisFreaks::ApiError => e
  warn "Request failed: HTTP #{e.code} #{e.response_body}"
  exit 1
end
