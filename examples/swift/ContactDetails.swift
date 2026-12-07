// Contact Details Lookup
//
// Parameters for contactDetails (GET /v1.0/contact-details):
//   - domainName (string, required): The website to look up, e.g. cloudflare.com or shop.example.com. A full URL and interna...
//   - type (string (one of: email, phone, fax), optional): Returns only that type (any case), best first, with only that type's total. Leave it ou...
//   - page (integer, optional): Page number, starting at 1. Each page holds up to 100 contacts.
//
// Top-level code for Sources/<YourTarget>/main.swift (see Getting Started).

import Foundation
import WhoisFreaks

// Read the API key from the environment and set it once.
WhoisFreaksAPI.apiKey = ProcessInfo.processInfo.environment["WHOISFREAKS_API_KEY"]

do {
    let result = try await ContactDetailsAPI.contactDetails(domainName: "cloudflare.com", page: 1)
    print(String(decoding: try CodableHelper.jsonEncoder.encode(result), as: UTF8.self))
} catch ErrorResponse.error(let status, let data, _, let underlying) {
    let body = data.map { String(decoding: $0, as: UTF8.self) } ?? "\(underlying)"
    print("Request failed: HTTP \(status) \(body)")
    exit(1)
} catch {
    print("Request failed: \(error)")
    exit(1)
}
