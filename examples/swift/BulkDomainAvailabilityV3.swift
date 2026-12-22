// Bulk Domain Availability Check with Lifecycle Stage (v3.0)
//
// Parameters for bulkDomainAvailabilityV3 (POST /v3.0/domain/availability):
//   - domain (string, optional): Required for TLD-mode bulk check (base domain).
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
//   - body: BulkDomainAvailabilityRequest (required): request body object
//
// Top-level code for Sources/<YourTarget>/main.swift (see Getting Started).

import Foundation
import WhoisFreaks

// Read the API key from the environment and set it once.
WhoisFreaksAPI.apiKey = ProcessInfo.processInfo.environment["WHOISFREAKS_API_KEY"]

let request = BulkDomainAvailabilityRequest(domainNames: ["whoisfreaks.com", "example.com"])

do {
    let result = try await DomainAvailabilityAPI.bulkDomainAvailabilityV3(bulkDomainAvailabilityRequest: request)
    print(String(decoding: try CodableHelper.jsonEncoder.encode(result), as: UTF8.self))
} catch ErrorResponse.error(let status, let data, _, let underlying) {
    let body = data.map { String(decoding: $0, as: UTF8.self) } ?? "\(underlying)"
    print("Request failed: HTTP \(status) \(body)")
    exit(1)
} catch {
    print("Request failed: \(error)")
    exit(1)
}
