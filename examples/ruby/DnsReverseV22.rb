# Reverse DNS Lookup (v2.2)
#
# Parameters for dnsReverseV22 (GET /v2.2/dns/reverse):
#   - value (string, required): What to search for; what fits depends on type. For a and aaaa, an IP address or a CIDR ...
#   - type (string (one of: a, mx, cname, ns, aaaa, txt, soa, spf), required): DNS record type to search by.
#   - exact (boolean, optional): Set true to match value exactly. Defaults to false, where value is treated as a pattern...
#   - page (integer, optional): Page of results to return. Defaults to 1.
#   - sort (string (one of: asc, desc), optional): Sort direction. Omit to leave the results unsorted.
#   - sort_by (string (one of: firstSeen, lastSeen), optional): Field to sort on. Only applies when sort is given.
#   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.

require "json"
require "whoisfreaks"

# Read the API key from the environment and set it once.
WhoisFreaks.configure do |config|
  config.api_key["apiKey"] = ENV.fetch("WHOISFREAKS_API_KEY")
end

api = WhoisFreaks::DNSApi.new

begin
  result = api.dns_reverse_v22("8.8.8.8", "a", page: 1)
  puts JSON.pretty_generate(result.to_hash)
rescue WhoisFreaks::ApiError => e
  warn "Request failed: HTTP #{e.code} #{e.response_body}"
  exit 1
end
