// Runnable example: Signup Fraud Check (POST /v1.0/signup/fraud)
// Run it from the Getting Started project: replace Program.cs with this file, then `dotnet run`
// Parameters for signupFraudCheck (POST /v1.0/signup/fraud):
//   - body: SignupFraudRequest (required): request body object
using System;
using System.Collections.Generic;
using WhoisFreaks.Api;
using WhoisFreaks.Client;
using WhoisFreaks.Model;

var config = new Configuration();
var apiKey = Environment.GetEnvironmentVariable("WHOISFREAKS_API_KEY")
    ?? throw new InvalidOperationException("Set the WHOISFREAKS_API_KEY environment variable");
config.AddApiKey("apiKey", apiKey);  // set once, sent with every call
var api = new SignupFraudDetectionApi(config);

var body = new SignupFraudRequest(email: "john.doe+trial3@quickmail-hub.xyz", ip: "185.220.101.4", country: "DE", deepSearch: false);
SignupFraudResponse result = api.SignupFraudCheck(body);
Console.WriteLine(result.ToJson());
