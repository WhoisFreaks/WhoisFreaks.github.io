"""Signup Fraud Check: POST https://api.whoisfreaks.com/v1.0/signup/fraud

Run it with your API key in the environment:
    WHOISFREAKS_API_KEY=your_api_key python SignupFraudCheck.py
"""
import json
import os

import whoisfreaks

config = whoisfreaks.Configuration()
config.api_key["ApiKeyAuth"] = os.environ["WHOISFREAKS_API_KEY"]  # set once for every request

with whoisfreaks.ApiClient(config) as client:
    api = whoisfreaks.SignupFraudDetectionApi(client)

    # signup_fraud_check parameters:
    #   signup_fraud_request (SignupFraudRequest, required): request body
    body = whoisfreaks.SignupFraudRequest(email="john.doe+trial3@quickmail-hub.xyz", ip="185.220.101.4", country="DE", deep_search=False)
    result = api.signup_fraud_check(body)
    print(json.dumps(result.to_dict(), indent=2))
