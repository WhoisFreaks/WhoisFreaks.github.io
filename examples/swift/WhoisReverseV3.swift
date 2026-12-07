// Reverse WHOIS lookup by email (v3.0)
//
// Parameters for whoisReverseV3 (GET /v3.0/whois/reverse):
//   - email (string, required): Email address to search for, matched exactly or with * as a wildcard.
//   - includes (string, optional): Contact types an email search looks in: a comma-separated list of registrant, technical...
//   - pageToken (string, optional): nextPageToken from the previous response. Leave out for the first page.
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
//
// Top-level code for Sources/<YourTarget>/main.swift (see Getting Started).

import Foundation
import WhoisFreaks

// Read the API key from the environment and set it once.
WhoisFreaksAPI.apiKey = ProcessInfo.processInfo.environment["WHOISFREAKS_API_KEY"]

do {
    let result = try await WHOISAPI.whoisReverseV3(email: "admin@example.com")
    print(String(decoding: try CodableHelper.jsonEncoder.encode(result), as: UTF8.self))
} catch ErrorResponse.error(let status, let data, _, let underlying) {
    let body = data.map { String(decoding: $0, as: UTF8.self) } ?? "\(underlying)"
    print("Request failed: HTTP \(status) \(body)")
    exit(1)
} catch {
    print("Request failed: \(error)")
    exit(1)
}
