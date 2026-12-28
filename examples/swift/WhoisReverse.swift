// Reverse WHOIS lookup by keyword, email, owner or company
//
// Parameters for whoisReverse (GET /v2.0/whois/reverse):
//   - keyword (string, optional): Domain keyword to search for. Matches every domain that contains it unless exact is true.
//   - page (integer, optional): Page number
//   - format (string (one of: json, xml), optional): Response format. JSON when the parameter is left out.
//   - email (string, optional): Email address in the WHOIS record, matched exactly or with * as a wildcard.
//   - owner (string, optional): Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact is true.
//   - company (string, optional): Company name in the WHOIS record. Matched as a phrase unless exact is true.
//   - mode (string (one of: default, mini), optional): default returns each full WHOIS record. mini returns only num, domain_name, create_date...
//   - exact (boolean, optional): Set true to match keyword, owner or company exactly. Defaults to false.
//
// Top-level code for Sources/<YourTarget>/main.swift (see Getting Started).

import Foundation
import WhoisFreaks

// Read the API key from the environment and set it once.
WhoisFreaksAPI.apiKey = ProcessInfo.processInfo.environment["WHOISFREAKS_API_KEY"]

do {
    let result = try await WHOISAPI.whoisReverse(keyword: "whoisfreaks", page: 1)
    print(String(decoding: try CodableHelper.jsonEncoder.encode(result), as: UTF8.self))
} catch ErrorResponse.error(let status, let data, _, let underlying) {
    let body = data.map { String(decoding: $0, as: UTF8.self) } ?? "\(underlying)"
    print("Request failed: HTTP \(status) \(body)")
    exit(1)
} catch {
    print("Request failed: \(error)")
    exit(1)
}
