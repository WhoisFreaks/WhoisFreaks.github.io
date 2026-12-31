# TypeScript Runnable Examples

Install: see the [TypeScript guide](../../docs/languages/typescript.md). Set the `WHOISFREAKS_API_KEY` environment variable and run any file below.

## WHOIS
- [`WhoisLive.ts`](WhoisLive.ts): Live WHOIS Lookup (`GET /v2.0/whois/live`)
- [`BulkWhois.ts`](BulkWhois.ts): Bulk WHOIS Lookup (`POST /v2.0/bulkwhois/live`)
- [`WhoisHistory.ts`](WhoisHistory.ts): Historical WHOIS records for a domain (`GET /v2.0/whois/history`)
- [`WhoisReverse.ts`](WhoisReverse.ts): Reverse WHOIS lookup by keyword, email, owner or company (`GET /v2.0/whois/reverse`)
- [`WhoisReverseCount.ts`](WhoisReverseCount.ts): Count reverse WHOIS matches (`GET /v2.0/whois/reverse/count`)
- [`WhoisReverseV3.ts`](WhoisReverseV3.ts): Reverse WHOIS lookup by email (v3.0) (`GET /v3.0/whois/reverse`)

## DNS
- [`DnsLive.ts`](DnsLive.ts): Live DNS Lookup (`GET /v2.0/dns/live`)
- [`DnsHistorical.ts`](DnsHistorical.ts): Historical DNS Lookup (`GET /v2.0/dns/historical`)
- [`DnsReverse.ts`](DnsReverse.ts): Reverse DNS Lookup (`GET /v2.1/dns/reverse`)
- [`DnsHistoricalV22.ts`](DnsHistoricalV22.ts): Historical DNS Lookup (v2.2) (`GET /v2.2/dns/historical`)
- [`DnsHistoricalV23.ts`](DnsHistoricalV23.ts): Historical DNS Lookup (v2.3) (`GET /v2.3/dns/historical`)
- [`DnsHistoricalV24.ts`](DnsHistoricalV24.ts): Historical DNS Lookup (v2.4) (`GET /v2.4/dns/historical`)
- [`DnsReverseV22.ts`](DnsReverseV22.ts): Reverse DNS Lookup (v2.2) (`GET /v2.2/dns/reverse`)
- [`DnsReverseV23.ts`](DnsReverseV23.ts): Reverse DNS Lookup (v2.3) (`GET /v2.3/dns/reverse`)
- [`DnsReverseV24.ts`](DnsReverseV24.ts): Reverse DNS Lookup (v2.4) (`GET /v2.4/dns/reverse`)
- [`DnsBulk.ts`](DnsBulk.ts): Bulk DNS Lookup (`POST /v2.0/dns/bulk/live`)

## Domain Availability
- [`DomainAvailabilityV2.ts`](DomainAvailabilityV2.ts): Domain Availability Check with Suggestions (`GET /v2.0/domain/availability`)
- [`BulkDomainAvailabilityV2.ts`](BulkDomainAvailabilityV2.ts): Bulk Domain Availability Check (`POST /v2.0/domain/availability`)
- [`DomainAvailabilityV3.ts`](DomainAvailabilityV3.ts): Domain Availability Check with Lifecycle Stage (v3.0) (`GET /v3.0/domain/availability`)
- [`BulkDomainAvailabilityV3.ts`](BulkDomainAvailabilityV3.ts): Bulk Domain Availability Check with Lifecycle Stage (v3.0) (`POST /v3.0/domain/availability`)

## Typosquatting
- [`Typosquatting.ts`](Typosquatting.ts): Typosquatting Lookup (`GET /v3.0/domain/typos`)
- [`TyposquattingV31.ts`](TyposquattingV31.ts): Typosquatting Lookup with Variant Type (v3.1) (`GET /v3.1/domain/typos`)
- [`SubdomainTyposquatting.ts`](SubdomainTyposquatting.ts): Subdomain Typosquatting Lookup (`GET /v3.0/subdomains/typos`)

## SSL
- [`SslLookup.ts`](SslLookup.ts): SSL Certificate Lookup (`GET /v1.0/ssl/live`)
- [`SslLookupV2.ts`](SslLookupV2.ts): SSL certificate lookup (v2.0) (`GET /v2.0/ssl/live`)

## Geolocation
- [`Geolocation.ts`](Geolocation.ts): IP Geolocation Lookup (`GET /v1.0/geolocation`)
- [`BulkGeolocation.ts`](BulkGeolocation.ts): Bulk IP Geolocation (`POST /v1.0/geolocation`)

## Subdomains
- [`Subdomains.ts`](Subdomains.ts): Subdomains Lookup (`GET /v1.0/subdomains`)

## IP Reputation
- [`IpReputation.ts`](IpReputation.ts): IP Reputation Lookup (`GET /v1.0/security`)
- [`BulkIpReputation.ts`](BulkIpReputation.ts): Bulk IP Reputation (`POST /v1.0/security`)
- [`IpReputationV2.ts`](IpReputationV2.ts): IP Reputation Lookup (v2.0) (`GET /v2.0/security`)
- [`BulkIpReputationV2.ts`](BulkIpReputationV2.ts): Bulk IP Reputation (v2.0) (`POST /v2.0/security`)

## Domain Reputation
- [`DomainReputation.ts`](DomainReputation.ts): Domain Reputation Lookup (`GET /v1/domain/security`)

## Signup Fraud Detection
- [`SignupFraudCheck.ts`](SignupFraudCheck.ts): Signup Fraud Check (`POST /v1.0/signup/fraud`)

## Contact Details
- [`ContactDetails.ts`](ContactDetails.ts): Contact Details Lookup (`GET /v1.0/contact-details`)

## ASN WHOIS
- [`AsnWhois.ts`](AsnWhois.ts): ASN WHOIS Lookup (`GET /v2.0/asn-whois`)

## IP WHOIS
- [`IpWhois.ts`](IpWhois.ts): IP WHOIS Lookup (`GET /v1.0/ip-whois`)

## Account
- [`RotateApiKey.ts`](RotateApiKey.ts): Rotate API Key (`GET /v1.0/api-key/rotate`)
- [`AccountUsage.ts`](AccountUsage.ts): Account Usage (`GET /v1.0/whoisapi/usage`)
- [`DatabaseFileStatus.ts`](DatabaseFileStatus.ts): Database File Status (Public) (`GET /v3.4/status`)

## Databases - Newly Registered
- [`DbNewlyGtld.ts`](DbNewlyGtld.ts): Newly Registered gTLD (CSV) (`GET /v3.1/download/domainer/gtld`)
- [`DbNewlyCctld.ts`](DbNewlyCctld.ts): Newly Registered ccTLD (CSV) (`GET /v3.1/download/domainer/cctld`)
- [`DbNewlyGtldCleaned.ts`](DbNewlyGtldCleaned.ts): Newly Registered gTLD Cleaned WHOIS (CSV) (`GET /v3.1/download/domainer/gtld/cleaned`)
- [`DbNewlyCctldCleaned.ts`](DbNewlyCctldCleaned.ts): Newly Registered ccTLD Cleaned WHOIS (CSV) (`GET /v3.1/download/domainer/cctld/cleaned`)
- [`DbNewlyGtldJson.ts`](DbNewlyGtldJson.ts): Newly Registered gTLD (JSON) (`GET /v3.1/domains/newly/gtld`)
- [`DbNewlyCctldJson.ts`](DbNewlyCctldJson.ts): Newly Registered ccTLD (JSON) (`GET /v3.1/domains/newly/cctld`)
- [`DbNewlyDns.ts`](DbNewlyDns.ts): Newly Registered With DNS (`GET /v3.1/download/domainer/newly/dns`)

## Databases - Expiring & Dropped
- [`DbExpired.ts`](DbExpired.ts): Expiring Domains (`GET /v3.1/download/domainer/expired`)
- [`DbExpiredCleaned.ts`](DbExpiredCleaned.ts): Expiring Cleaned WHOIS (`GET /v3.1/download/domainer/expired/cleaned`)
- [`DbDropped.ts`](DbDropped.ts): Dropped Domains (`GET /v3.1/download/domainer/dropped`)
- [`DbDroppedJson.ts`](DbDroppedJson.ts): Dropped Domains (JSON) (`GET /v3.1/domains/dropped`)
- [`DbDroppedBacklinks.ts`](DbDroppedBacklinks.ts): Dropped With Backlinks (`GET /v3.3/download/domainer/dropped/backlinks`)

## Databases - WHOIS
- [`DbWhoisDaily.ts`](DbWhoisDaily.ts): WHOIS Database Daily (`GET /v3.3/download/dbupdate/daily/domains/whois`)
- [`DbWhoisWeekly.ts`](DbWhoisWeekly.ts): WHOIS Database Weekly (`GET /v3.3/download/dbupdate/weekly/domains/whois`)
- [`DbWhoisMonthly.ts`](DbWhoisMonthly.ts): WHOIS Database Monthly (`GET /v3.3/download/dbupdate/monthly/domains/whois`)

## Databases - DNS
- [`DbDnsDaily.ts`](DbDnsDaily.ts): DNS Database Daily (`GET /v3.2/download/dbupdate/daily/dns`)
- [`DbDnsWeekly.ts`](DbDnsWeekly.ts): DNS Database Weekly (`GET /v3.2/download/dbupdate/weekly/dns`)
- [`DbDnsMonthly.ts`](DbDnsMonthly.ts): DNS Database Monthly (`GET /v3.2/download/dbupdate/monthly/dns`)

## Databases - Subdomains
- [`DbSubdomainsDaily.ts`](DbSubdomainsDaily.ts): Subdomains Daily (`GET /v3.2/download/dbupdate/daily/subdomains`)
- [`DbSubdomainsWeekly.ts`](DbSubdomainsWeekly.ts): Subdomains Weekly (`GET /v3.2/download/dbupdate/weekly/subdomains`)
- [`DbSubdomainsMonthly.ts`](DbSubdomainsMonthly.ts): Subdomains Monthly (`GET /v3.2/download/dbupdate/monthly/subdomains`)

## Databases - IP Geolocation
- [`DbIpCountryStatus.ts`](DbIpCountryStatus.ts): IP to Country Snapshot Status (`GET /v3.3/status/snapshot/ip/country`)
- [`DbIpCountry.ts`](DbIpCountry.ts): IP to Country Snapshot (`GET /v3.3/download/snapshot/ip/country`)
- [`DbIpCityStatus.ts`](DbIpCityStatus.ts): IP to City Snapshot Status (`GET /v3.3/status/snapshot/ip/city`)
- [`DbIpCity.ts`](DbIpCity.ts): IP to City Snapshot (`GET /v3.3/download/snapshot/ip/city`)

## Databases - ASN WHOIS
- [`DbAsnWhois.ts`](DbAsnWhois.ts): ASN WHOIS Snapshot (`GET /v3.3/download/snapshot/asn/whois`)
- [`DbAsnWhoisStatus.ts`](DbAsnWhoisStatus.ts): ASN WHOIS Snapshot Status (`GET /v3.3/status/snapshot/asn/whois`)

## Databases - IP WHOIS
- [`DbIpWhois.ts`](DbIpWhois.ts): IP WHOIS Snapshot (`GET /v3.3/download/snapshot/ip/whois`)
- [`DbIpWhoisStatus.ts`](DbIpWhoisStatus.ts): IP WHOIS Snapshot Status (`GET /v3.3/status/snapshot/ip/whois`)

## Databases - IP Security
- [`DbIpSecurity.ts`](DbIpSecurity.ts): IP Security Snapshot (`GET /v3.3/download/snapshot/ip/security`)
- [`DbIpSecurityStatus.ts`](DbIpSecurityStatus.ts): IP Security Snapshot Status (`GET /v3.3/status/snapshot/ip/security`)

## Databases - Threat Feed
- [`DownloadThreatFeedPhishing.ts`](DownloadThreatFeedPhishing.ts): Download the daily phishing threat feed (CSV) (`GET /v3.4/download/threat-feed/phishing`)
- [`DownloadThreatFeedPhishingSample.ts`](DownloadThreatFeedPhishingSample.ts): Download a sample of the phishing threat feed (CSV) (`GET /v3.4/download/threat-feed/phishing/sample`)
- [`DownloadThreatFeedMalware.ts`](DownloadThreatFeedMalware.ts): Download the daily malware threat feed (CSV) (`GET /v3.4/download/threat-feed/malware`)
- [`DownloadThreatFeedMalwareSample.ts`](DownloadThreatFeedMalwareSample.ts): Download a sample of the malware threat feed (CSV) (`GET /v3.4/download/threat-feed/malware/sample`)
- [`DownloadThreatFeedSpam.ts`](DownloadThreatFeedSpam.ts): Download the daily spam threat feed (CSV) (`GET /v3.4/download/threat-feed/spam`)
- [`DownloadThreatFeedSpamSample.ts`](DownloadThreatFeedSpamSample.ts): Download a sample of the spam threat feed (CSV) (`GET /v3.4/download/threat-feed/spam/sample`)

## Databases - Streaming
- [`StreamThreatFeedPhishing.ts`](StreamThreatFeedPhishing.ts): Stream the daily phishing threat feed (CSV) (`GET /v3.4/stream/threat-feed/phishing`)
- [`StreamThreatFeedPhishingSample.ts`](StreamThreatFeedPhishingSample.ts): Stream a sample of the phishing threat feed (CSV) (`GET /v3.4/stream/threat-feed/phishing/sample`)
- [`StreamThreatFeedMalware.ts`](StreamThreatFeedMalware.ts): Stream the daily malware threat feed (CSV) (`GET /v3.4/stream/threat-feed/malware`)
- [`StreamThreatFeedMalwareSample.ts`](StreamThreatFeedMalwareSample.ts): Stream a sample of the malware threat feed (CSV) (`GET /v3.4/stream/threat-feed/malware/sample`)
- [`StreamThreatFeedSpam.ts`](StreamThreatFeedSpam.ts): Stream the daily spam threat feed (CSV) (`GET /v3.4/stream/threat-feed/spam`)
- [`StreamThreatFeedSpamSample.ts`](StreamThreatFeedSpamSample.ts): Stream a sample of the spam threat feed (CSV) (`GET /v3.4/stream/threat-feed/spam/sample`)
- [`StreamDomainerGtld.ts`](StreamDomainerGtld.ts): Stream newly registered gTLD domains (CSV) (`GET /v3.3/stream/domainer/gtld`)
- [`StreamDomainerGtldCleaned.ts`](StreamDomainerGtldCleaned.ts): Stream cleaned newly registered gTLD domains (CSV) (`GET /v3.3/stream/domainer/gtld/cleaned`)
- [`StreamDomainerGtldCleanedEmail.ts`](StreamDomainerGtldCleanedEmail.ts): Stream cleaned newly registered gTLD domains with an email (CSV) (`GET /v3.3/stream/domainer/gtld/cleaned/email`)
- [`StreamDomainerGtldCleanedPhone.ts`](StreamDomainerGtldCleanedPhone.ts): Stream cleaned newly registered gTLD domains with a phone (CSV) (`GET /v3.3/stream/domainer/gtld/cleaned/phone`)
- [`StreamDomainerCctld.ts`](StreamDomainerCctld.ts): Stream newly registered ccTLD domains (CSV) (`GET /v3.3/stream/domainer/cctld`)
- [`StreamDomainerCctldCleaned.ts`](StreamDomainerCctldCleaned.ts): Stream cleaned newly registered ccTLD domains (CSV) (`GET /v3.3/stream/domainer/cctld/cleaned`)
- [`StreamDomainerCctldCleanedEmail.ts`](StreamDomainerCctldCleanedEmail.ts): Stream cleaned newly registered ccTLD domains with an email (CSV) (`GET /v3.3/stream/domainer/cctld/cleaned/email`)
- [`StreamDomainerCctldCleanedPhone.ts`](StreamDomainerCctldCleanedPhone.ts): Stream cleaned newly registered ccTLD domains with a phone (CSV) (`GET /v3.3/stream/domainer/cctld/cleaned/phone`)
- [`StreamDomainerExpired.ts`](StreamDomainerExpired.ts): Stream expiring domains (CSV) (`GET /v3.3/stream/domainer/expired`)
- [`StreamDomainerExpiredCleaned.ts`](StreamDomainerExpiredCleaned.ts): Stream cleaned expiring domains (CSV) (`GET /v3.3/stream/domainer/expired/cleaned`)
- [`StreamDomainerExpiredCleanedEmail.ts`](StreamDomainerExpiredCleanedEmail.ts): Stream cleaned expiring domains with an email (CSV) (`GET /v3.3/stream/domainer/expired/cleaned/email`)
- [`StreamDomainerExpiredCleanedPhone.ts`](StreamDomainerExpiredCleanedPhone.ts): Stream cleaned expiring domains with a phone (CSV) (`GET /v3.3/stream/domainer/expired/cleaned/phone`)
- [`StreamDomainerDropped.ts`](StreamDomainerDropped.ts): Stream dropped domains (CSV) (`GET /v3.3/stream/domainer/dropped`)
- [`StreamDomainerDroppedBacklinks.ts`](StreamDomainerDroppedBacklinks.ts): Stream dropped domains with backlinks (CSV) (`GET /v3.3/stream/domainer/dropped/backlinks`)
- [`StreamDomainerGtldSample.ts`](StreamDomainerGtldSample.ts): Stream a sample of newly registered gTLD domains (CSV) (`GET /v3.3/stream/domainer/sample/gtld`)
- [`StreamDomainerGtldCleanedSample.ts`](StreamDomainerGtldCleanedSample.ts): Stream a sample of cleaned newly registered gTLD domains (CSV) (`GET /v3.3/stream/domainer/sample/gtld/cleaned`)
- [`StreamDomainerCctldSample.ts`](StreamDomainerCctldSample.ts): Stream a sample of newly registered ccTLD domains (CSV) (`GET /v3.3/stream/domainer/sample/cctld`)
- [`StreamDomainerCctldCleanedSample.ts`](StreamDomainerCctldCleanedSample.ts): Stream a sample of cleaned newly registered ccTLD domains (CSV) (`GET /v3.3/stream/domainer/sample/cctld/cleaned`)
- [`StreamDomainerExpiredSample.ts`](StreamDomainerExpiredSample.ts): Stream a sample of expiring domains (CSV) (`GET /v3.3/stream/domainer/sample/expired`)
- [`StreamDomainerExpiredCleanedSample.ts`](StreamDomainerExpiredCleanedSample.ts): Stream a sample of cleaned expiring domains (CSV) (`GET /v3.3/stream/domainer/sample/expired/cleaned`)
- [`StreamDomainerDroppedSample.ts`](StreamDomainerDroppedSample.ts): Stream a sample of dropped domains (CSV) (`GET /v3.3/stream/domainer/sample/dropped`)
- [`StreamDomainerDroppedBacklinksSample.ts`](StreamDomainerDroppedBacklinksSample.ts): Stream a sample of dropped domains with backlinks (CSV) (`GET /v3.3/stream/domainer/sample/dropped/backlinks`)
