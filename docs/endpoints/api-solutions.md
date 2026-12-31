# API Solutions

Real-time and on-demand lookup APIs. Query a single domain, IP, or ASN and get structured JSON (or XML) back immediately.

**37 endpoints** across **13 categories**. Requests need your API key unless noted otherwise. See [Authentication](../authentication.md).

## Categories

### [WHOIS](whois.md)

WHOIS lookup APIs (live, historical, reverse, bulk)

6 endpoints:

- **Live WHOIS Lookup**: `GET /v2.0/whois/live`
- **Bulk WHOIS Lookup**: `POST /v2.0/bulkwhois/live`
- **Historical WHOIS records for a domain**: `GET /v2.0/whois/history`
- **Reverse WHOIS lookup by keyword, email, owner or company**: `GET /v2.0/whois/reverse`
- **Count reverse WHOIS matches**: `GET /v2.0/whois/reverse/count`
- **Reverse WHOIS lookup by email (v3.0)**: `GET /v3.0/whois/reverse`

### [DNS](dns.md)

DNS lookup APIs (live, historical, reverse, bulk)

10 endpoints:

- **Live DNS Lookup**: `GET /v2.0/dns/live`
- **Historical DNS Lookup**: `GET /v2.0/dns/historical`
- **Reverse DNS Lookup**: `GET /v2.1/dns/reverse`
- **Historical DNS Lookup (v2.2)**: `GET /v2.2/dns/historical`
- **Historical DNS Lookup (v2.3)**: `GET /v2.3/dns/historical`
- **Historical DNS Lookup (v2.4)**: `GET /v2.4/dns/historical`
- **Reverse DNS Lookup (v2.2)**: `GET /v2.2/dns/reverse`
- **Reverse DNS Lookup (v2.3)**: `GET /v2.3/dns/reverse`
- **Reverse DNS Lookup (v2.4)**: `GET /v2.4/dns/reverse`
- **Bulk DNS Lookup**: `POST /v2.0/dns/bulk/live`

### [Domain Availability](domain-availability.md)

Check domain availability

4 endpoints:

- **Domain Availability Check with Suggestions**: `GET /v2.0/domain/availability`
- **Bulk Domain Availability Check**: `POST /v2.0/domain/availability`
- **Domain Availability Check with Lifecycle Stage (v3.0)**: `GET /v3.0/domain/availability`
- **Bulk Domain Availability Check with Lifecycle Stage (v3.0)**: `POST /v3.0/domain/availability`

### [Typosquatting](typosquatting.md)

Detect typo variants of brand domains

3 endpoints:

- **Typosquatting Lookup**: `GET /v3.0/domain/typos`
- **Typosquatting Lookup with Variant Type (v3.1)**: `GET /v3.1/domain/typos`
- **Subdomain Typosquatting Lookup**: `GET /v3.0/subdomains/typos`

### [SSL](ssl.md)

SSL certificate lookup

2 endpoints:

- **SSL Certificate Lookup**: `GET /v1.0/ssl/live`
- **SSL certificate lookup (v2.0)**: `GET /v2.0/ssl/live`

### [Geolocation](geolocation.md)

IP geolocation lookup

2 endpoints:

- **IP Geolocation Lookup**: `GET /v1.0/geolocation`
- **Bulk IP Geolocation**: `POST /v1.0/geolocation`

### [Subdomains](subdomains.md)

Subdomain enumeration

1 endpoint:

- **Subdomains Lookup**: `GET /v1.0/subdomains`

### [IP Reputation](ip-reputation.md)

IP threat intelligence

4 endpoints:

- **IP Reputation Lookup**: `GET /v1.0/security`
- **Bulk IP Reputation**: `POST /v1.0/security`
- **IP Reputation Lookup (v2.0)**: `GET /v2.0/security`
- **Bulk IP Reputation (v2.0)**: `POST /v2.0/security`

### [Domain Reputation](domain-reputation.md)

Real-time domain threat assessment and trust scoring

1 endpoint:

- **Domain Reputation Lookup**: `GET /v1/domain/security`

### [Signup Fraud Detection](signup-fraud-detection.md)

Decide whether a new signup is real from its email, IP and country

1 endpoint:

- **Signup Fraud Check**: `POST /v1.0/signup/fraud`

### [Contact Details](contact-details.md)

Emails, phone and fax numbers a website publishes for itself

1 endpoint:

- **Contact Details Lookup**: `GET /v1.0/contact-details`

### [ASN WHOIS](asn-whois.md)

Autonomous System Number WHOIS

1 endpoint:

- **ASN WHOIS Lookup**: `GET /v2.0/asn-whois`

### [IP WHOIS](ip-whois.md)

IP address WHOIS

1 endpoint:

- **IP WHOIS Lookup**: `GET /v1.0/ip-whois`
