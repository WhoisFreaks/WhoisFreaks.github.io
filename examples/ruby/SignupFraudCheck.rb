# Signup Fraud Check
#
# Parameters for signupFraudCheck (POST /v1.0/signup/fraud):
#   - body: SignupFraudRequest (required): request body object

require "json"
require "whoisfreaks"

# Read the API key from the environment and set it once.
WhoisFreaks.configure do |config|
  config.api_key["apiKey"] = ENV.fetch("WHOISFREAKS_API_KEY")
end

api = WhoisFreaks::SignupFraudDetectionApi.new

request = WhoisFreaks::SignupFraudRequest.new(email: "john.doe+trial3@quickmail-hub.xyz", ip: "185.220.101.4", country: "DE", deep_search: false)

begin
  result = api.signup_fraud_check(request)
  puts JSON.pretty_generate(result.to_hash)
rescue WhoisFreaks::ApiError => e
  warn "Request failed: HTTP #{e.code} #{e.response_body}"
  exit 1
end
