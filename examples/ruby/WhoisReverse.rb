# Reverse WHOIS lookup by keyword, email, owner or company
#
# Parameters for whoisReverse (GET /v2.0/whois/reverse):
#   - keyword (string, optional): Domain keyword to search for. Matches every domain that contains it unless exact is true.
#   - page (integer, optional): Page number
#   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
#   - email (string, optional): Email address in the WHOIS record, matched exactly or with * as a wildcard.
#   - owner (string, optional): Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact is true.
#   - company (string, optional): Company name in the WHOIS record. Matched as a phrase unless exact is true.
#   - mode (string (one of: default, mini), optional): default returns each full WHOIS record. mini returns only num, domain_name, create_date...
#   - exact (boolean, optional): Set true to match keyword, owner or company exactly. Defaults to false.

require "json"
require "whoisfreaks"

# Read the API key from the environment and set it once.
WhoisFreaks.configure do |config|
  config.api_key["apiKey"] = ENV.fetch("WHOISFREAKS_API_KEY")
end

api = WhoisFreaks::WHOISApi.new

begin
  result = api.whois_reverse(keyword: "whoisfreaks", page: 1)
  puts JSON.pretty_generate(result.to_hash)
rescue WhoisFreaks::ApiError => e
  warn "Request failed: HTTP #{e.code} #{e.response_body}"
  exit 1
end
