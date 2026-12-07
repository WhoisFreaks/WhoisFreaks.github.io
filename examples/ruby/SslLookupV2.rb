# SSL certificate lookup (v2.0)
#
# Parameters for sslLookupV2 (GET /v2.0/ssl/live):
#   - domain_name (string, required): Domain to fetch the certificates for
#   - chain (boolean, optional): Set true to include the full certificate chain, up to the root.
#   - ssl_raw (boolean, optional): Set true to include the raw PEM text of the certificates.
#   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.

require "json"
require "whoisfreaks"

# Read the API key from the environment and set it once.
WhoisFreaks.configure do |config|
  config.api_key["apiKey"] = ENV.fetch("WHOISFREAKS_API_KEY")
end

api = WhoisFreaks::SSLApi.new

begin
  result = api.ssl_lookup_v2("whoisfreaks.com")
  puts JSON.pretty_generate(result.to_hash)
rescue WhoisFreaks::ApiError => e
  warn "Request failed: HTTP #{e.code} #{e.response_body}"
  exit 1
end
