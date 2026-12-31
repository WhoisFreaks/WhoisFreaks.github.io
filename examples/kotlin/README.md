# Kotlin Runnable Examples

Install: see the [Kotlin guide](../../docs/languages/kotlin.md). Set the `WHOISFREAKS_API_KEY` environment variable and run any file below.

## WHOIS
- [`WhoisLive.kt`](WhoisLive.kt): Live WHOIS Lookup (`GET /v2.0/whois/live`)
- [`BulkWhois.kt`](BulkWhois.kt): Bulk WHOIS Lookup (`POST /v2.0/bulkwhois/live`)
- [`WhoisHistory.kt`](WhoisHistory.kt): Historical WHOIS records for a domain (`GET /v2.0/whois/history`)
- [`WhoisReverse.kt`](WhoisReverse.kt): Reverse WHOIS lookup by keyword, email, owner or company (`GET /v2.0/whois/reverse`)
- [`WhoisReverseCount.kt`](WhoisReverseCount.kt): Count reverse WHOIS matches (`GET /v2.0/whois/reverse/count`)
- [`WhoisReverseV3.kt`](WhoisReverseV3.kt): Reverse WHOIS lookup by email (v3.0) (`GET /v3.0/whois/reverse`)

## DNS
- [`DnsLive.kt`](DnsLive.kt): Live DNS Lookup (`GET /v2.0/dns/live`)
- [`DnsHistorical.kt`](DnsHistorical.kt): Historical DNS Lookup (`GET /v2.0/dns/historical`)
- [`DnsReverse.kt`](DnsReverse.kt): Reverse DNS Lookup (`GET /v2.1/dns/reverse`)
- [`DnsHistoricalV22.kt`](DnsHistoricalV22.kt): Historical DNS Lookup (v2.2) (`GET /v2.2/dns/historical`)
- [`DnsHistoricalV23.kt`](DnsHistoricalV23.kt): Historical DNS Lookup (v2.3) (`GET /v2.3/dns/historical`)
- [`DnsHistoricalV24.kt`](DnsHistoricalV24.kt): Historical DNS Lookup (v2.4) (`GET /v2.4/dns/historical`)
- [`DnsReverseV22.kt`](DnsReverseV22.kt): Reverse DNS Lookup (v2.2) (`GET /v2.2/dns/reverse`)
- [`DnsReverseV23.kt`](DnsReverseV23.kt): Reverse DNS Lookup (v2.3) (`GET /v2.3/dns/reverse`)
- [`DnsReverseV24.kt`](DnsReverseV24.kt): Reverse DNS Lookup (v2.4) (`GET /v2.4/dns/reverse`)
- [`DnsBulk.kt`](DnsBulk.kt): Bulk DNS Lookup (`POST /v2.0/dns/bulk/live`)

## Domain Availability
- [`DomainAvailabilityV2.kt`](DomainAvailabilityV2.kt): Domain Availability Check with Suggestions (`GET /v2.0/domain/availability`)
- [`BulkDomainAvailabilityV2.kt`](BulkDomainAvailabilityV2.kt): Bulk Domain Availability Check (`POST /v2.0/domain/availability`)
- [`DomainAvailabilityV3.kt`](DomainAvailabilityV3.kt): Domain Availability Check with Lifecycle Stage (v3.0) (`GET /v3.0/domain/availability`)
- [`BulkDomainAvailabilityV3.kt`](BulkDomainAvailabilityV3.kt): Bulk Domain Availability Check with Lifecycle Stage (v3.0) (`POST /v3.0/domain/availability`)

## Typosquatting
- [`Typosquatting.kt`](Typosquatting.kt): Typosquatting Lookup (`GET /v3.0/domain/typos`)
- [`TyposquattingV31.kt`](TyposquattingV31.kt): Typosquatting Lookup with Variant Type (v3.1) (`GET /v3.1/domain/typos`)
- [`SubdomainTyposquatting.kt`](SubdomainTyposquatting.kt): Subdomain Typosquatting Lookup (`GET /v3.0/subdomains/typos`)

## SSL
- [`SslLookup.kt`](SslLookup.kt): SSL Certificate Lookup (`GET /v1.0/ssl/live`)
- [`SslLookupV2.kt`](SslLookupV2.kt): SSL certificate lookup (v2.0) (`GET /v2.0/ssl/live`)

## Geolocation
- [`Geolocation.kt`](Geolocation.kt): IP Geolocation Lookup (`GET /v1.0/geolocation`)
- [`BulkGeolocation.kt`](BulkGeolocation.kt): Bulk IP Geolocation (`POST /v1.0/geolocation`)

## Subdomains
- [`Subdomains.kt`](Subdomains.kt): Subdomains Lookup (`GET /v1.0/subdomains`)

## IP Reputation
- [`IpReputation.kt`](IpReputation.kt): IP Reputation Lookup (`GET /v1.0/security`)
- [`BulkIpReputation.kt`](BulkIpReputation.kt): Bulk IP Reputation (`POST /v1.0/security`)
- [`IpReputationV2.kt`](IpReputationV2.kt): IP Reputation Lookup (v2.0) (`GET /v2.0/security`)
- [`BulkIpReputationV2.kt`](BulkIpReputationV2.kt): Bulk IP Reputation (v2.0) (`POST /v2.0/security`)

## Domain Reputation
- [`DomainReputation.kt`](DomainReputation.kt): Domain Reputation Lookup (`GET /v1/domain/security`)

## Signup Fraud Detection
- [`SignupFraudCheck.kt`](SignupFraudCheck.kt): Signup Fraud Check (`POST /v1.0/signup/fraud`)

## Contact Details
- [`ContactDetails.kt`](ContactDetails.kt): Contact Details Lookup (`GET /v1.0/contact-details`)

## ASN WHOIS
- [`AsnWhois.kt`](AsnWhois.kt): ASN WHOIS Lookup (`GET /v2.0/asn-whois`)

## IP WHOIS
- [`IpWhois.kt`](IpWhois.kt): IP WHOIS Lookup (`GET /v1.0/ip-whois`)

## Account
- [`RotateApiKey.kt`](RotateApiKey.kt): Rotate API Key (`GET /v1.0/api-key/rotate`)
- [`AccountUsage.kt`](AccountUsage.kt): Account Usage (`GET /v1.0/whoisapi/usage`)
- [`DatabaseFileStatus.kt`](DatabaseFileStatus.kt): Database File Status (Public) (`GET /v3.4/status`)

## Databases - Newly Registered
- [`DbNewlyGtld.kt`](DbNewlyGtld.kt): Newly Registered gTLD (CSV) (`GET /v3.1/download/domainer/gtld`)
- [`DbNewlyCctld.kt`](DbNewlyCctld.kt): Newly Registered ccTLD (CSV) (`GET /v3.1/download/domainer/cctld`)
- [`DbNewlyGtldCleaned.kt`](DbNewlyGtldCleaned.kt): Newly Registered gTLD Cleaned WHOIS (CSV) (`GET /v3.1/download/domainer/gtld/cleaned`)
- [`DbNewlyCctldCleaned.kt`](DbNewlyCctldCleaned.kt): Newly Registered ccTLD Cleaned WHOIS (CSV) (`GET /v3.1/download/domainer/cctld/cleaned`)
- [`DbNewlyGtldJson.kt`](DbNewlyGtldJson.kt): Newly Registered gTLD (JSON) (`GET /v3.1/domains/newly/gtld`)
- [`DbNewlyCctldJson.kt`](DbNewlyCctldJson.kt): Newly Registered ccTLD (JSON) (`GET /v3.1/domains/newly/cctld`)
- [`DbNewlyDns.kt`](DbNewlyDns.kt): Newly Registered With DNS (`GET /v3.1/download/domainer/newly/dns`)

## Databases - Expiring & Dropped
- [`DbExpired.kt`](DbExpired.kt): Expiring Domains (`GET /v3.1/download/domainer/expired`)
- [`DbExpiredCleaned.kt`](DbExpiredCleaned.kt): Expiring Cleaned WHOIS (`GET /v3.1/download/domainer/expired/cleaned`)
- [`DbDropped.kt`](DbDropped.kt): Dropped Domains (`GET /v3.1/download/domainer/dropped`)
- [`DbDroppedJson.kt`](DbDroppedJson.kt): Dropped Domains (JSON) (`GET /v3.1/domains/dropped`)
- [`DbDroppedBacklinks.kt`](DbDroppedBacklinks.kt): Dropped With Backlinks (`GET /v3.3/download/domainer/dropped/backlinks`)

## Databases - WHOIS
- [`DbWhoisDaily.kt`](DbWhoisDaily.kt): WHOIS Database Daily (`GET /v3.3/download/dbupdate/daily/domains/whois`)
- [`DbWhoisWeekly.kt`](DbWhoisWeekly.kt): WHOIS Database Weekly (`GET /v3.3/download/dbupdate/weekly/domains/whois`)
- [`DbWhoisMonthly.kt`](DbWhoisMonthly.kt): WHOIS Database Monthly (`GET /v3.3/download/dbupdate/monthly/domains/whois`)

## Databases - DNS
- [`DbDnsDaily.kt`](DbDnsDaily.kt): DNS Database Daily (`GET /v3.2/download/dbupdate/daily/dns`)
- [`DbDnsWeekly.kt`](DbDnsWeekly.kt): DNS Database Weekly (`GET /v3.2/download/dbupdate/weekly/dns`)
- [`DbDnsMonthly.kt`](DbDnsMonthly.kt): DNS Database Monthly (`GET /v3.2/download/dbupdate/monthly/dns`)

## Databases - Subdomains
- [`DbSubdomainsDaily.kt`](DbSubdomainsDaily.kt): Subdomains Daily (`GET /v3.2/download/dbupdate/daily/subdomains`)
- [`DbSubdomainsWeekly.kt`](DbSubdomainsWeekly.kt): Subdomains Weekly (`GET /v3.2/download/dbupdate/weekly/subdomains`)
- [`DbSubdomainsMonthly.kt`](DbSubdomainsMonthly.kt): Subdomains Monthly (`GET /v3.2/download/dbupdate/monthly/subdomains`)

## Databases - IP Geolocation
- [`DbIpCountryStatus.kt`](DbIpCountryStatus.kt): IP to Country Snapshot Status (`GET /v3.3/status/snapshot/ip/country`)
- [`DbIpCountry.kt`](DbIpCountry.kt): IP to Country Snapshot (`GET /v3.3/download/snapshot/ip/country`)
- [`DbIpCityStatus.kt`](DbIpCityStatus.kt): IP to City Snapshot Status (`GET /v3.3/status/snapshot/ip/city`)
- [`DbIpCity.kt`](DbIpCity.kt): IP to City Snapshot (`GET /v3.3/download/snapshot/ip/city`)

## Databases - ASN WHOIS
- [`DbAsnWhois.kt`](DbAsnWhois.kt): ASN WHOIS Snapshot (`GET /v3.3/download/snapshot/asn/whois`)
- [`DbAsnWhoisStatus.kt`](DbAsnWhoisStatus.kt): ASN WHOIS Snapshot Status (`GET /v3.3/status/snapshot/asn/whois`)

## Databases - IP WHOIS
- [`DbIpWhois.kt`](DbIpWhois.kt): IP WHOIS Snapshot (`GET /v3.3/download/snapshot/ip/whois`)
- [`DbIpWhoisStatus.kt`](DbIpWhoisStatus.kt): IP WHOIS Snapshot Status (`GET /v3.3/status/snapshot/ip/whois`)

## Databases - IP Security
- [`DbIpSecurity.kt`](DbIpSecurity.kt): IP Security Snapshot (`GET /v3.3/download/snapshot/ip/security`)
- [`DbIpSecurityStatus.kt`](DbIpSecurityStatus.kt): IP Security Snapshot Status (`GET /v3.3/status/snapshot/ip/security`)

## Databases - Threat Feed
- [`DownloadThreatFeedPhishing.kt`](DownloadThreatFeedPhishing.kt): Download the daily phishing threat feed (CSV) (`GET /v3.4/download/threat-feed/phishing`)
- [`DownloadThreatFeedPhishingSample.kt`](DownloadThreatFeedPhishingSample.kt): Download a sample of the phishing threat feed (CSV) (`GET /v3.4/download/threat-feed/phishing/sample`)
- [`DownloadThreatFeedMalware.kt`](DownloadThreatFeedMalware.kt): Download the daily malware threat feed (CSV) (`GET /v3.4/download/threat-feed/malware`)
- [`DownloadThreatFeedMalwareSample.kt`](DownloadThreatFeedMalwareSample.kt): Download a sample of the malware threat feed (CSV) (`GET /v3.4/download/threat-feed/malware/sample`)
- [`DownloadThreatFeedSpam.kt`](DownloadThreatFeedSpam.kt): Download the daily spam threat feed (CSV) (`GET /v3.4/download/threat-feed/spam`)
- [`DownloadThreatFeedSpamSample.kt`](DownloadThreatFeedSpamSample.kt): Download a sample of the spam threat feed (CSV) (`GET /v3.4/download/threat-feed/spam/sample`)

## Databases - Streaming
- [`StreamThreatFeedPhishing.kt`](StreamThreatFeedPhishing.kt): Stream the daily phishing threat feed (CSV) (`GET /v3.4/stream/threat-feed/phishing`)
- [`StreamThreatFeedPhishingSample.kt`](StreamThreatFeedPhishingSample.kt): Stream a sample of the phishing threat feed (CSV) (`GET /v3.4/stream/threat-feed/phishing/sample`)
- [`StreamThreatFeedMalware.kt`](StreamThreatFeedMalware.kt): Stream the daily malware threat feed (CSV) (`GET /v3.4/stream/threat-feed/malware`)
- [`StreamThreatFeedMalwareSample.kt`](StreamThreatFeedMalwareSample.kt): Stream a sample of the malware threat feed (CSV) (`GET /v3.4/stream/threat-feed/malware/sample`)
- [`StreamThreatFeedSpam.kt`](StreamThreatFeedSpam.kt): Stream the daily spam threat feed (CSV) (`GET /v3.4/stream/threat-feed/spam`)
- [`StreamThreatFeedSpamSample.kt`](StreamThreatFeedSpamSample.kt): Stream a sample of the spam threat feed (CSV) (`GET /v3.4/stream/threat-feed/spam/sample`)
- [`StreamDomainerGtld.kt`](StreamDomainerGtld.kt): Stream newly registered gTLD domains (CSV) (`GET /v3.3/stream/domainer/gtld`)
- [`StreamDomainerGtldCleaned.kt`](StreamDomainerGtldCleaned.kt): Stream cleaned newly registered gTLD domains (CSV) (`GET /v3.3/stream/domainer/gtld/cleaned`)
- [`StreamDomainerGtldCleanedEmail.kt`](StreamDomainerGtldCleanedEmail.kt): Stream cleaned newly registered gTLD domains with an email (CSV) (`GET /v3.3/stream/domainer/gtld/cleaned/email`)
- [`StreamDomainerGtldCleanedPhone.kt`](StreamDomainerGtldCleanedPhone.kt): Stream cleaned newly registered gTLD domains with a phone (CSV) (`GET /v3.3/stream/domainer/gtld/cleaned/phone`)
- [`StreamDomainerCctld.kt`](StreamDomainerCctld.kt): Stream newly registered ccTLD domains (CSV) (`GET /v3.3/stream/domainer/cctld`)
- [`StreamDomainerCctldCleaned.kt`](StreamDomainerCctldCleaned.kt): Stream cleaned newly registered ccTLD domains (CSV) (`GET /v3.3/stream/domainer/cctld/cleaned`)
- [`StreamDomainerCctldCleanedEmail.kt`](StreamDomainerCctldCleanedEmail.kt): Stream cleaned newly registered ccTLD domains with an email (CSV) (`GET /v3.3/stream/domainer/cctld/cleaned/email`)
- [`StreamDomainerCctldCleanedPhone.kt`](StreamDomainerCctldCleanedPhone.kt): Stream cleaned newly registered ccTLD domains with a phone (CSV) (`GET /v3.3/stream/domainer/cctld/cleaned/phone`)
- [`StreamDomainerExpired.kt`](StreamDomainerExpired.kt): Stream expiring domains (CSV) (`GET /v3.3/stream/domainer/expired`)
- [`StreamDomainerExpiredCleaned.kt`](StreamDomainerExpiredCleaned.kt): Stream cleaned expiring domains (CSV) (`GET /v3.3/stream/domainer/expired/cleaned`)
- [`StreamDomainerExpiredCleanedEmail.kt`](StreamDomainerExpiredCleanedEmail.kt): Stream cleaned expiring domains with an email (CSV) (`GET /v3.3/stream/domainer/expired/cleaned/email`)
- [`StreamDomainerExpiredCleanedPhone.kt`](StreamDomainerExpiredCleanedPhone.kt): Stream cleaned expiring domains with a phone (CSV) (`GET /v3.3/stream/domainer/expired/cleaned/phone`)
- [`StreamDomainerDropped.kt`](StreamDomainerDropped.kt): Stream dropped domains (CSV) (`GET /v3.3/stream/domainer/dropped`)
- [`StreamDomainerDroppedBacklinks.kt`](StreamDomainerDroppedBacklinks.kt): Stream dropped domains with backlinks (CSV) (`GET /v3.3/stream/domainer/dropped/backlinks`)
- [`StreamDomainerGtldSample.kt`](StreamDomainerGtldSample.kt): Stream a sample of newly registered gTLD domains (CSV) (`GET /v3.3/stream/domainer/sample/gtld`)
- [`StreamDomainerGtldCleanedSample.kt`](StreamDomainerGtldCleanedSample.kt): Stream a sample of cleaned newly registered gTLD domains (CSV) (`GET /v3.3/stream/domainer/sample/gtld/cleaned`)
- [`StreamDomainerCctldSample.kt`](StreamDomainerCctldSample.kt): Stream a sample of newly registered ccTLD domains (CSV) (`GET /v3.3/stream/domainer/sample/cctld`)
- [`StreamDomainerCctldCleanedSample.kt`](StreamDomainerCctldCleanedSample.kt): Stream a sample of cleaned newly registered ccTLD domains (CSV) (`GET /v3.3/stream/domainer/sample/cctld/cleaned`)
- [`StreamDomainerExpiredSample.kt`](StreamDomainerExpiredSample.kt): Stream a sample of expiring domains (CSV) (`GET /v3.3/stream/domainer/sample/expired`)
- [`StreamDomainerExpiredCleanedSample.kt`](StreamDomainerExpiredCleanedSample.kt): Stream a sample of cleaned expiring domains (CSV) (`GET /v3.3/stream/domainer/sample/expired/cleaned`)
- [`StreamDomainerDroppedSample.kt`](StreamDomainerDroppedSample.kt): Stream a sample of dropped domains (CSV) (`GET /v3.3/stream/domainer/sample/dropped`)
- [`StreamDomainerDroppedBacklinksSample.kt`](StreamDomainerDroppedBacklinksSample.kt): Stream a sample of dropped domains with backlinks (CSV) (`GET /v3.3/stream/domainer/sample/dropped/backlinks`)
