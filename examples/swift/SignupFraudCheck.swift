// Signup Fraud Check
//
// Parameters for signupFraudCheck (POST /v1.0/signup/fraud):
//   - body: SignupFraudRequest (required): request body object
//
// Top-level code for Sources/<YourTarget>/main.swift (see Getting Started).

import Foundation
import WhoisFreaks

// Read the API key from the environment and set it once.
WhoisFreaksAPI.apiKey = ProcessInfo.processInfo.environment["WHOISFREAKS_API_KEY"]

let request = SignupFraudRequest(email: "john.doe+trial3@quickmail-hub.xyz", ip: "185.220.101.4", country: "DE", deepSearch: false)

do {
    let result = try await SignupFraudDetectionAPI.signupFraudCheck(signupFraudRequest: request)
    print(String(decoding: try CodableHelper.jsonEncoder.encode(result), as: UTF8.self))
} catch ErrorResponse.error(let status, let data, _, let underlying) {
    let body = data.map { String(decoding: $0, as: UTF8.self) } ?? "\(underlying)"
    print("Request failed: HTTP \(status) \(body)")
    exit(1)
} catch {
    print("Request failed: \(error)")
    exit(1)
}
