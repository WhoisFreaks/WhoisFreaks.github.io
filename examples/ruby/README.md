# Ruby Runnable Examples

Install: see the [Ruby guide](../../docs/languages/ruby.md). Set the `WHOISFREAKS_API_KEY` environment variable and run any file below.

## WHOIS
- [`WhoisLive.rb`](WhoisLive.rb): Live WHOIS Lookup (`GET /v2.0/whois/live`)
- [`BulkWhois.rb`](BulkWhois.rb): Bulk WHOIS Lookup (`POST /v2.0/bulkwhois/live`)
- [`WhoisHistory.rb`](WhoisHistory.rb): Historical WHOIS records for a domain (`GET /v2.0/whois/history`)
- [`WhoisReverse.rb`](WhoisReverse.rb): Reverse WHOIS lookup by keyword, email, owner or company (`GET /v2.0/whois/reverse`)
- [`WhoisReverseCount.rb`](WhoisReverseCount.rb): Count reverse WHOIS matches (`GET /v2.0/whois/reverse/count`)
- [`WhoisReverseV3.rb`](WhoisReverseV3.rb): Reverse WHOIS lookup by email (v3.0) (`GET /v3.0/whois/reverse`)

## DNS
- [`DnsLive.rb`](DnsLive.rb): Live DNS Lookup (`GET /v2.0/dns/live`)
- [`DnsHistorical.rb`](DnsHistorical.rb): Historical DNS Lookup (`GET /v2.0/dns/historical`)
- [`DnsReverse.rb`](DnsReverse.rb): Reverse DNS Lookup (`GET /v2.1/dns/reverse`)
- [`DnsHistoricalV22.rb`](DnsHistoricalV22.rb): Historical DNS Lookup (v2.2) (`GET /v2.2/dns/historical`)
- [`DnsHistoricalV23.rb`](DnsHistoricalV23.rb): Historical DNS Lookup (v2.3) (`GET /v2.3/dns/historical`)
- [`DnsHistoricalV24.rb`](DnsHistoricalV24.rb): Historical DNS Lookup (v2.4) (`GET /v2.4/dns/historical`)
- [`DnsReverseV22.rb`](DnsReverseV22.rb): Reverse DNS Lookup (v2.2) (`GET /v2.2/dns/reverse`)
- [`DnsReverseV23.rb`](DnsReverseV23.rb): Reverse DNS Lookup (v2.3) (`GET /v2.3/dns/reverse`)
- [`DnsReverseV24.rb`](DnsReverseV24.rb): Reverse DNS Lookup (v2.4) (`GET /v2.4/dns/reverse`)
- [`DnsBulk.rb`](DnsBulk.rb): Bulk DNS Lookup (`POST /v2.0/dns/bulk/live`)

## Domain Availability
- [`DomainAvailabilityV2.rb`](DomainAvailabilityV2.rb): Domain Availability Check with Suggestions (`GET /v2.0/domain/availability`)
- [`BulkDomainAvailabilityV2.rb`](BulkDomainAvailabilityV2.rb): Bulk Domain Availability Check (`POST /v2.0/domain/availability`)
- [`DomainAvailabilityV3.rb`](DomainAvailabilityV3.rb): Domain Availability Check with Lifecycle Stage (v3.0) (`GET /v3.0/domain/availability`)
- [`BulkDomainAvailabilityV3.rb`](BulkDomainAvailabilityV3.rb): Bulk Domain Availability Check with Lifecycle Stage (v3.0) (`POST /v3.0/domain/availability`)

## Typosquatting
- [`Typosquatting.rb`](Typosquatting.rb): Typosquatting Lookup (`GET /v3.0/domain/typos`)
- [`TyposquattingV31.rb`](TyposquattingV31.rb): Typosquatting Lookup with Variant Type (v3.1) (`GET /v3.1/domain/typos`)
- [`SubdomainTyposquatting.rb`](SubdomainTyposquatting.rb): Subdomain Typosquatting Lookup (`GET /v3.0/subdomains/typos`)

## SSL
- [`SslLookup.rb`](SslLookup.rb): SSL Certificate Lookup (`GET /v1.0/ssl/live`)
- [`SslLookupV2.rb`](SslLookupV2.rb): SSL certificate lookup (v2.0) (`GET /v2.0/ssl/live`)

## Geolocation
- [`Geolocation.rb`](Geolocation.rb): IP Geolocation Lookup (`GET /v1.0/geolocation`)
- [`BulkGeolocation.rb`](BulkGeolocation.rb): Bulk IP Geolocation (`POST /v1.0/geolocation`)

## Subdomains
- [`Subdomains.rb`](Subdomains.rb): Subdomains Lookup (`GET /v1.0/subdomains`)

## IP Reputation
- [`IpReputation.rb`](IpReputation.rb): IP Reputation Lookup (`GET /v1.0/security`)
- [`BulkIpReputation.rb`](BulkIpReputation.rb): Bulk IP Reputation (`POST /v1.0/security`)
- [`IpReputationV2.rb`](IpReputationV2.rb): IP Reputation Lookup (v2.0) (`GET /v2.0/security`)
- [`BulkIpReputationV2.rb`](BulkIpReputationV2.rb): Bulk IP Reputation (v2.0) (`POST /v2.0/security`)

## Domain Reputation
- [`DomainReputation.rb`](DomainReputation.rb): Domain Reputation Lookup (`GET /v1/domain/security`)

## Signup Fraud Detection
- [`SignupFraudCheck.rb`](SignupFraudCheck.rb): Signup Fraud Check (`POST /v1.0/signup/fraud`)

## Contact Details
- [`ContactDetails.rb`](ContactDetails.rb): Contact Details Lookup (`GET /v1.0/contact-details`)

## ASN WHOIS
- [`AsnWhois.rb`](AsnWhois.rb): ASN WHOIS Lookup (`GET /v2.0/asn-whois`)

## IP WHOIS
- [`IpWhois.rb`](IpWhois.rb): IP WHOIS Lookup (`GET /v1.0/ip-whois`)

## Account
- [`RotateApiKey.rb`](RotateApiKey.rb): Rotate API Key (`GET /v1.0/api-key/rotate`)
- [`AccountUsage.rb`](AccountUsage.rb): Account Usage (`GET /v1.0/whoisapi/usage`)
- [`DatabaseFileStatus.rb`](DatabaseFileStatus.rb): Database File Status (Public) (`GET /v3.4/status`)

## Databases - Newly Registered
- [`DbNewlyGtld.rb`](DbNewlyGtld.rb): Newly Registered gTLD (CSV) (`GET /v3.1/download/domainer/gtld`)
- [`DbNewlyCctld.rb`](DbNewlyCctld.rb): Newly Registered ccTLD (CSV) (`GET /v3.1/download/domainer/cctld`)
- [`DbNewlyGtldCleaned.rb`](DbNewlyGtldCleaned.rb): Newly Registered gTLD Cleaned WHOIS (CSV) (`GET /v3.1/download/domainer/gtld/cleaned`)
- [`DbNewlyCctldCleaned.rb`](DbNewlyCctldCleaned.rb): Newly Registered ccTLD Cleaned WHOIS (CSV) (`GET /v3.1/download/domainer/cctld/cleaned`)
- [`DbNewlyGtldJson.rb`](DbNewlyGtldJson.rb): Newly Registered gTLD (JSON) (`GET /v3.1/domains/newly/gtld`)
- [`DbNewlyCctldJson.rb`](DbNewlyCctldJson.rb): Newly Registered ccTLD (JSON) (`GET /v3.1/domains/newly/cctld`)
- [`DbNewlyDns.rb`](DbNewlyDns.rb): Newly Registered With DNS (`GET /v3.1/download/domainer/newly/dns`)

## Databases - Expiring & Dropped
- [`DbExpired.rb`](DbExpired.rb): Expiring Domains (`GET /v3.1/download/domainer/expired`)
- [`DbExpiredCleaned.rb`](DbExpiredCleaned.rb): Expiring Cleaned WHOIS (`GET /v3.1/download/domainer/expired/cleaned`)
- [`DbDropped.rb`](DbDropped.rb): Dropped Domains (`GET /v3.1/download/domainer/dropped`)
- [`DbDroppedJson.rb`](DbDroppedJson.rb): Dropped Domains (JSON) (`GET /v3.1/domains/dropped`)
- [`DbDroppedBacklinks.rb`](DbDroppedBacklinks.rb): Dropped With Backlinks (`GET /v3.3/download/domainer/dropped/backlinks`)

## Databases - WHOIS
- [`DbWhoisDaily.rb`](DbWhoisDaily.rb): WHOIS Database Daily (`GET /v3.3/download/dbupdate/daily/domains/whois`)
- [`DbWhoisWeekly.rb`](DbWhoisWeekly.rb): WHOIS Database Weekly (`GET /v3.3/download/dbupdate/weekly/domains/whois`)
- [`DbWhoisMonthly.rb`](DbWhoisMonthly.rb): WHOIS Database Monthly (`GET /v3.3/download/dbupdate/monthly/domains/whois`)

## Databases - DNS
- [`DbDnsDaily.rb`](DbDnsDaily.rb): DNS Database Daily (`GET /v3.2/download/dbupdate/daily/dns`)
- [`DbDnsWeekly.rb`](DbDnsWeekly.rb): DNS Database Weekly (`GET /v3.2/download/dbupdate/weekly/dns`)
- [`DbDnsMonthly.rb`](DbDnsMonthly.rb): DNS Database Monthly (`GET /v3.2/download/dbupdate/monthly/dns`)

## Databases - Subdomains
- [`DbSubdomainsDaily.rb`](DbSubdomainsDaily.rb): Subdomains Daily (`GET /v3.2/download/dbupdate/daily/subdomains`)
- [`DbSubdomainsWeekly.rb`](DbSubdomainsWeekly.rb): Subdomains Weekly (`GET /v3.2/download/dbupdate/weekly/subdomains`)
- [`DbSubdomainsMonthly.rb`](DbSubdomainsMonthly.rb): Subdomains Monthly (`GET /v3.2/download/dbupdate/monthly/subdomains`)

## Databases - IP Geolocation
- [`DbIpCountryStatus.rb`](DbIpCountryStatus.rb): IP to Country Snapshot Status (`GET /v3.3/status/snapshot/ip/country`)
- [`DbIpCountry.rb`](DbIpCountry.rb): IP to Country Snapshot (`GET /v3.3/download/snapshot/ip/country`)
- [`DbIpCityStatus.rb`](DbIpCityStatus.rb): IP to City Snapshot Status (`GET /v3.3/status/snapshot/ip/city`)
- [`DbIpCity.rb`](DbIpCity.rb): IP to City Snapshot (`GET /v3.3/download/snapshot/ip/city`)

## Databases - ASN WHOIS
- [`DbAsnWhois.rb`](DbAsnWhois.rb): ASN WHOIS Snapshot (`GET /v3.3/download/snapshot/asn/whois`)
- [`DbAsnWhoisStatus.rb`](DbAsnWhoisStatus.rb): ASN WHOIS Snapshot Status (`GET /v3.3/status/snapshot/asn/whois`)

## Databases - IP WHOIS
- [`DbIpWhois.rb`](DbIpWhois.rb): IP WHOIS Snapshot (`GET /v3.3/download/snapshot/ip/whois`)
- [`DbIpWhoisStatus.rb`](DbIpWhoisStatus.rb): IP WHOIS Snapshot Status (`GET /v3.3/status/snapshot/ip/whois`)

## Databases - IP Security
- [`DbIpSecurity.rb`](DbIpSecurity.rb): IP Security Snapshot (`GET /v3.3/download/snapshot/ip/security`)
- [`DbIpSecurityStatus.rb`](DbIpSecurityStatus.rb): IP Security Snapshot Status (`GET /v3.3/status/snapshot/ip/security`)

## Databases - Threat Feed
- [`DownloadThreatFeedPhishing.rb`](DownloadThreatFeedPhishing.rb): Download the daily phishing threat feed (CSV) (`GET /v3.4/download/threat-feed/phishing`)
- [`DownloadThreatFeedPhishingSample.rb`](DownloadThreatFeedPhishingSample.rb): Download a sample of the phishing threat feed (CSV) (`GET /v3.4/download/threat-feed/phishing/sample`)
- [`DownloadThreatFeedMalware.rb`](DownloadThreatFeedMalware.rb): Download the daily malware threat feed (CSV) (`GET /v3.4/download/threat-feed/malware`)
- [`DownloadThreatFeedMalwareSample.rb`](DownloadThreatFeedMalwareSample.rb): Download a sample of the malware threat feed (CSV) (`GET /v3.4/download/threat-feed/malware/sample`)
- [`DownloadThreatFeedSpam.rb`](DownloadThreatFeedSpam.rb): Download the daily spam threat feed (CSV) (`GET /v3.4/download/threat-feed/spam`)
- [`DownloadThreatFeedSpamSample.rb`](DownloadThreatFeedSpamSample.rb): Download a sample of the spam threat feed (CSV) (`GET /v3.4/download/threat-feed/spam/sample`)

## Databases - Streaming
- [`StreamThreatFeedPhishing.rb`](StreamThreatFeedPhishing.rb): Stream the daily phishing threat feed (CSV) (`GET /v3.4/stream/threat-feed/phishing`)
- [`StreamThreatFeedPhishingSample.rb`](StreamThreatFeedPhishingSample.rb): Stream a sample of the phishing threat feed (CSV) (`GET /v3.4/stream/threat-feed/phishing/sample`)
- [`StreamThreatFeedMalware.rb`](StreamThreatFeedMalware.rb): Stream the daily malware threat feed (CSV) (`GET /v3.4/stream/threat-feed/malware`)
- [`StreamThreatFeedMalwareSample.rb`](StreamThreatFeedMalwareSample.rb): Stream a sample of the malware threat feed (CSV) (`GET /v3.4/stream/threat-feed/malware/sample`)
- [`StreamThreatFeedSpam.rb`](StreamThreatFeedSpam.rb): Stream the daily spam threat feed (CSV) (`GET /v3.4/stream/threat-feed/spam`)
- [`StreamThreatFeedSpamSample.rb`](StreamThreatFeedSpamSample.rb): Stream a sample of the spam threat feed (CSV) (`GET /v3.4/stream/threat-feed/spam/sample`)
- [`StreamDomainerGtld.rb`](StreamDomainerGtld.rb): Stream newly registered gTLD domains (CSV) (`GET /v3.3/stream/domainer/gtld`)
- [`StreamDomainerGtldCleaned.rb`](StreamDomainerGtldCleaned.rb): Stream cleaned newly registered gTLD domains (CSV) (`GET /v3.3/stream/domainer/gtld/cleaned`)
- [`StreamDomainerGtldCleanedEmail.rb`](StreamDomainerGtldCleanedEmail.rb): Stream cleaned newly registered gTLD domains with an email (CSV) (`GET /v3.3/stream/domainer/gtld/cleaned/email`)
- [`StreamDomainerGtldCleanedPhone.rb`](StreamDomainerGtldCleanedPhone.rb): Stream cleaned newly registered gTLD domains with a phone (CSV) (`GET /v3.3/stream/domainer/gtld/cleaned/phone`)
- [`StreamDomainerCctld.rb`](StreamDomainerCctld.rb): Stream newly registered ccTLD domains (CSV) (`GET /v3.3/stream/domainer/cctld`)
- [`StreamDomainerCctldCleaned.rb`](StreamDomainerCctldCleaned.rb): Stream cleaned newly registered ccTLD domains (CSV) (`GET /v3.3/stream/domainer/cctld/cleaned`)
- [`StreamDomainerCctldCleanedEmail.rb`](StreamDomainerCctldCleanedEmail.rb): Stream cleaned newly registered ccTLD domains with an email (CSV) (`GET /v3.3/stream/domainer/cctld/cleaned/email`)
- [`StreamDomainerCctldCleanedPhone.rb`](StreamDomainerCctldCleanedPhone.rb): Stream cleaned newly registered ccTLD domains with a phone (CSV) (`GET /v3.3/stream/domainer/cctld/cleaned/phone`)
- [`StreamDomainerExpired.rb`](StreamDomainerExpired.rb): Stream expiring domains (CSV) (`GET /v3.3/stream/domainer/expired`)
- [`StreamDomainerExpiredCleaned.rb`](StreamDomainerExpiredCleaned.rb): Stream cleaned expiring domains (CSV) (`GET /v3.3/stream/domainer/expired/cleaned`)
- [`StreamDomainerExpiredCleanedEmail.rb`](StreamDomainerExpiredCleanedEmail.rb): Stream cleaned expiring domains with an email (CSV) (`GET /v3.3/stream/domainer/expired/cleaned/email`)
- [`StreamDomainerExpiredCleanedPhone.rb`](StreamDomainerExpiredCleanedPhone.rb): Stream cleaned expiring domains with a phone (CSV) (`GET /v3.3/stream/domainer/expired/cleaned/phone`)
- [`StreamDomainerDropped.rb`](StreamDomainerDropped.rb): Stream dropped domains (CSV) (`GET /v3.3/stream/domainer/dropped`)
- [`StreamDomainerDroppedBacklinks.rb`](StreamDomainerDroppedBacklinks.rb): Stream dropped domains with backlinks (CSV) (`GET /v3.3/stream/domainer/dropped/backlinks`)
- [`StreamDomainerGtldSample.rb`](StreamDomainerGtldSample.rb): Stream a sample of newly registered gTLD domains (CSV) (`GET /v3.3/stream/domainer/sample/gtld`)
- [`StreamDomainerGtldCleanedSample.rb`](StreamDomainerGtldCleanedSample.rb): Stream a sample of cleaned newly registered gTLD domains (CSV) (`GET /v3.3/stream/domainer/sample/gtld/cleaned`)
- [`StreamDomainerCctldSample.rb`](StreamDomainerCctldSample.rb): Stream a sample of newly registered ccTLD domains (CSV) (`GET /v3.3/stream/domainer/sample/cctld`)
- [`StreamDomainerCctldCleanedSample.rb`](StreamDomainerCctldCleanedSample.rb): Stream a sample of cleaned newly registered ccTLD domains (CSV) (`GET /v3.3/stream/domainer/sample/cctld/cleaned`)
- [`StreamDomainerExpiredSample.rb`](StreamDomainerExpiredSample.rb): Stream a sample of expiring domains (CSV) (`GET /v3.3/stream/domainer/sample/expired`)
- [`StreamDomainerExpiredCleanedSample.rb`](StreamDomainerExpiredCleanedSample.rb): Stream a sample of cleaned expiring domains (CSV) (`GET /v3.3/stream/domainer/sample/expired/cleaned`)
- [`StreamDomainerDroppedSample.rb`](StreamDomainerDroppedSample.rb): Stream a sample of dropped domains (CSV) (`GET /v3.3/stream/domainer/sample/dropped`)
- [`StreamDomainerDroppedBacklinksSample.rb`](StreamDomainerDroppedBacklinksSample.rb): Stream a sample of dropped domains with backlinks (CSV) (`GET /v3.3/stream/domainer/sample/dropped/backlinks`)
