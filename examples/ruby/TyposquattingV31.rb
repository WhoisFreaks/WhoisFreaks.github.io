# Typosquatting Lookup with Variant Type (v3.1)
#
# Parameters for typosquattingV31 (GET /v3.1/domain/typos):
#   - keyword (string, optional): Brand or label to find lookalike domains for. Pass either keyword or pattern, not both.
#   - pattern (string, optional): Wildcard search string, where '*' matches any characters. Pass either keyword or patter...
#   - page_token (string, optional): Token from nextPageToken in the previous response, needed from page 2 onward. Send it w...
#   - include_combos (boolean, optional): Set true to also return registered domains whose name starts with the keyword, such as ...

require "json"
require "whoisfreaks"

# Read the API key from the environment and set it once.
WhoisFreaks.configure do |config|
  config.api_key["apiKey"] = ENV.fetch("WHOISFREAKS_API_KEY")
end

api = WhoisFreaks::TyposquattingApi.new

begin
  result = api.typosquatting_v31(keyword: "whoisfreaks")
  puts JSON.pretty_generate(result.to_hash)
rescue WhoisFreaks::ApiError => e
  warn "Request failed: HTTP #{e.code} #{e.response_body}"
  exit 1
end
