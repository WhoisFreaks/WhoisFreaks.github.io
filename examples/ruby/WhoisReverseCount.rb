# Count reverse WHOIS matches
#
# Parameters for whoisReverseCount (GET /v2.0/whois/reverse/count):
#   - keyword (string, optional): Domain keyword to search for. Matches every domain that contains it unless exact is true.
#   - email (string, optional): Email address in the WHOIS record, matched exactly or with * as a wildcard.
#   - owner (string, optional): Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact is true.
#   - company (string, optional): Company name in the WHOIS record. Matched as a phrase unless exact is true.
#   - mode (string (one of: default, mini), optional): Count with the same matching as the default or mini reverse WHOIS mode. In mini mode an...
#   - exact (boolean, optional): Set true to match keyword, owner or company exactly. Defaults to false.
#   - includes (string, optional): Contact types an email search looks in: a comma-separated list of registrant, technical...
#   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.

require "json"
require "whoisfreaks"

# Read the API key from the environment and set it once.
WhoisFreaks.configure do |config|
  config.api_key["apiKey"] = ENV.fetch("WHOISFREAKS_API_KEY")
end

api = WhoisFreaks::WHOISApi.new

begin
  result = api.whois_reverse_count(keyword: "whoisfreaks")
  puts JSON.pretty_generate(result.to_hash)
rescue WhoisFreaks::ApiError => e
  warn "Request failed: HTTP #{e.code} #{e.response_body}"
  exit 1
end
