# Python Runnable Examples

Install: see the [Python guide](../../docs/languages/python.md). Set the `WHOISFREAKS_API_KEY` environment variable and run any file below.

## WHOIS
- [`WhoisLive.py`](WhoisLive.py): Live WHOIS Lookup (`GET /v2.0/whois/live`)
- [`BulkWhois.py`](BulkWhois.py): Bulk WHOIS Lookup (`POST /v2.0/bulkwhois/live`)
- [`WhoisHistory.py`](WhoisHistory.py): Historical WHOIS records for a domain (`GET /v2.0/whois/history`)
- [`WhoisReverse.py`](WhoisReverse.py): Reverse WHOIS lookup by keyword, email, owner or company (`GET /v2.0/whois/reverse`)
- [`WhoisReverseCount.py`](WhoisReverseCount.py): Count reverse WHOIS matches (`GET /v2.0/whois/reverse/count`)
- [`WhoisReverseV3.py`](WhoisReverseV3.py): Reverse WHOIS lookup by email (v3.0) (`GET /v3.0/whois/reverse`)

## DNS
- [`DnsLive.py`](DnsLive.py): Live DNS Lookup (`GET /v2.0/dns/live`)
- [`DnsHistorical.py`](DnsHistorical.py): Historical DNS Lookup (`GET /v2.0/dns/historical`)
- [`DnsReverse.py`](DnsReverse.py): Reverse DNS Lookup (`GET /v2.1/dns/reverse`)
- [`DnsHistoricalV22.py`](DnsHistoricalV22.py): Historical DNS Lookup (v2.2) (`GET /v2.2/dns/historical`)
- [`DnsHistoricalV23.py`](DnsHistoricalV23.py): Historical DNS Lookup (v2.3) (`GET /v2.3/dns/historical`)
- [`DnsHistoricalV24.py`](DnsHistoricalV24.py): Historical DNS Lookup (v2.4) (`GET /v2.4/dns/historical`)
- [`DnsReverseV22.py`](DnsReverseV22.py): Reverse DNS Lookup (v2.2) (`GET /v2.2/dns/reverse`)
- [`DnsReverseV23.py`](DnsReverseV23.py): Reverse DNS Lookup (v2.3) (`GET /v2.3/dns/reverse`)
- [`DnsReverseV24.py`](DnsReverseV24.py): Reverse DNS Lookup (v2.4) (`GET /v2.4/dns/reverse`)
- [`DnsBulk.py`](DnsBulk.py): Bulk DNS Lookup (`POST /v2.0/dns/bulk/live`)

## Domain Availability
- [`DomainAvailabilityV2.py`](DomainAvailabilityV2.py): Domain Availability Check with Suggestions (`GET /v2.0/domain/availability`)
- [`BulkDomainAvailabilityV2.py`](BulkDomainAvailabilityV2.py): Bulk Domain Availability Check (`POST /v2.0/domain/availability`)
- [`DomainAvailabilityV3.py`](DomainAvailabilityV3.py): Domain Availability Check with Lifecycle Stage (v3.0) (`GET /v3.0/domain/availability`)
- [`BulkDomainAvailabilityV3.py`](BulkDomainAvailabilityV3.py): Bulk Domain Availability Check with Lifecycle Stage (v3.0) (`POST /v3.0/domain/availability`)

## Typosquatting
- [`Typosquatting.py`](Typosquatting.py): Typosquatting Lookup (`GET /v3.0/domain/typos`)
- [`TyposquattingV31.py`](TyposquattingV31.py): Typosquatting Lookup with Variant Type (v3.1) (`GET /v3.1/domain/typos`)
- [`SubdomainTyposquatting.py`](SubdomainTyposquatting.py): Subdomain Typosquatting Lookup (`GET /v3.0/subdomains/typos`)

## SSL
- [`SslLookup.py`](SslLookup.py): SSL Certificate Lookup (`GET /v1.0/ssl/live`)
- [`SslLookupV2.py`](SslLookupV2.py): SSL certificate lookup (v2.0) (`GET /v2.0/ssl/live`)

## Geolocation
- [`Geolocation.py`](Geolocation.py): IP Geolocation Lookup (`GET /v1.0/geolocation`)
- [`BulkGeolocation.py`](BulkGeolocation.py): Bulk IP Geolocation (`POST /v1.0/geolocation`)

## Subdomains
- [`Subdomains.py`](Subdomains.py): Subdomains Lookup (`GET /v1.0/subdomains`)

## IP Reputation
- [`IpReputation.py`](IpReputation.py): IP Reputation Lookup (`GET /v1.0/security`)
- [`BulkIpReputation.py`](BulkIpReputation.py): Bulk IP Reputation (`POST /v1.0/security`)
- [`IpReputationV2.py`](IpReputationV2.py): IP Reputation Lookup (v2.0) (`GET /v2.0/security`)
- [`BulkIpReputationV2.py`](BulkIpReputationV2.py): Bulk IP Reputation (v2.0) (`POST /v2.0/security`)

## Domain Reputation
- [`DomainReputation.py`](DomainReputation.py): Domain Reputation Lookup (`GET /v1/domain/security`)

## Signup Fraud Detection
- [`SignupFraudCheck.py`](SignupFraudCheck.py): Signup Fraud Check (`POST /v1.0/signup/fraud`)

## Contact Details
- [`ContactDetails.py`](ContactDetails.py): Contact Details Lookup (`GET /v1.0/contact-details`)

## ASN WHOIS
- [`AsnWhois.py`](AsnWhois.py): ASN WHOIS Lookup (`GET /v2.0/asn-whois`)

## IP WHOIS
- [`IpWhois.py`](IpWhois.py): IP WHOIS Lookup (`GET /v1.0/ip-whois`)

## Account
- [`RotateApiKey.py`](RotateApiKey.py): Rotate API Key (`GET /v1.0/api-key/rotate`)
- [`AccountUsage.py`](AccountUsage.py): Account Usage (`GET /v1.0/whoisapi/usage`)
- [`DatabaseFileStatus.py`](DatabaseFileStatus.py): Database File Status (Public) (`GET /v3.4/status`)

## Databases - Newly Registered
- [`DbNewlyGtld.py`](DbNewlyGtld.py): Newly Registered gTLD (CSV) (`GET /v3.1/download/domainer/gtld`)
- [`DbNewlyCctld.py`](DbNewlyCctld.py): Newly Registered ccTLD (CSV) (`GET /v3.1/download/domainer/cctld`)
- [`DbNewlyGtldCleaned.py`](DbNewlyGtldCleaned.py): Newly Registered gTLD Cleaned WHOIS (CSV) (`GET /v3.1/download/domainer/gtld/cleaned`)
- [`DbNewlyCctldCleaned.py`](DbNewlyCctldCleaned.py): Newly Registered ccTLD Cleaned WHOIS (CSV) (`GET /v3.1/download/domainer/cctld/cleaned`)
- [`DbNewlyGtldJson.py`](DbNewlyGtldJson.py): Newly Registered gTLD (JSON) (`GET /v3.1/domains/newly/gtld`)
- [`DbNewlyCctldJson.py`](DbNewlyCctldJson.py): Newly Registered ccTLD (JSON) (`GET /v3.1/domains/newly/cctld`)
- [`DbNewlyDns.py`](DbNewlyDns.py): Newly Registered With DNS (`GET /v3.1/download/domainer/newly/dns`)

## Databases - Expiring & Dropped
- [`DbExpired.py`](DbExpired.py): Expiring Domains (`GET /v3.1/download/domainer/expired`)
- [`DbExpiredCleaned.py`](DbExpiredCleaned.py): Expiring Cleaned WHOIS (`GET /v3.1/download/domainer/expired/cleaned`)
- [`DbDropped.py`](DbDropped.py): Dropped Domains (`GET /v3.1/download/domainer/dropped`)
- [`DbDroppedJson.py`](DbDroppedJson.py): Dropped Domains (JSON) (`GET /v3.1/domains/dropped`)
- [`DbDroppedBacklinks.py`](DbDroppedBacklinks.py): Dropped With Backlinks (`GET /v3.3/download/domainer/dropped/backlinks`)

## Databases - WHOIS
- [`DbWhoisDaily.py`](DbWhoisDaily.py): WHOIS Database Daily (`GET /v3.3/download/dbupdate/daily/domains/whois`)
- [`DbWhoisWeekly.py`](DbWhoisWeekly.py): WHOIS Database Weekly (`GET /v3.3/download/dbupdate/weekly/domains/whois`)
- [`DbWhoisMonthly.py`](DbWhoisMonthly.py): WHOIS Database Monthly (`GET /v3.3/download/dbupdate/monthly/domains/whois`)

## Databases - DNS
- [`DbDnsDaily.py`](DbDnsDaily.py): DNS Database Daily (`GET /v3.2/download/dbupdate/daily/dns`)
- [`DbDnsWeekly.py`](DbDnsWeekly.py): DNS Database Weekly (`GET /v3.2/download/dbupdate/weekly/dns`)
- [`DbDnsMonthly.py`](DbDnsMonthly.py): DNS Database Monthly (`GET /v3.2/download/dbupdate/monthly/dns`)

## Databases - Subdomains
- [`DbSubdomainsDaily.py`](DbSubdomainsDaily.py): Subdomains Daily (`GET /v3.2/download/dbupdate/daily/subdomains`)
- [`DbSubdomainsWeekly.py`](DbSubdomainsWeekly.py): Subdomains Weekly (`GET /v3.2/download/dbupdate/weekly/subdomains`)
- [`DbSubdomainsMonthly.py`](DbSubdomainsMonthly.py): Subdomains Monthly (`GET /v3.2/download/dbupdate/monthly/subdomains`)

## Databases - IP Geolocation
- [`DbIpCountryStatus.py`](DbIpCountryStatus.py): IP to Country Snapshot Status (`GET /v3.3/status/snapshot/ip/country`)
- [`DbIpCountry.py`](DbIpCountry.py): IP to Country Snapshot (`GET /v3.3/download/snapshot/ip/country`)
- [`DbIpCityStatus.py`](DbIpCityStatus.py): IP to City Snapshot Status (`GET /v3.3/status/snapshot/ip/city`)
- [`DbIpCity.py`](DbIpCity.py): IP to City Snapshot (`GET /v3.3/download/snapshot/ip/city`)

## Databases - ASN WHOIS
- [`DbAsnWhois.py`](DbAsnWhois.py): ASN WHOIS Snapshot (`GET /v3.3/download/snapshot/asn/whois`)
- [`DbAsnWhoisStatus.py`](DbAsnWhoisStatus.py): ASN WHOIS Snapshot Status (`GET /v3.3/status/snapshot/asn/whois`)

## Databases - IP WHOIS
- [`DbIpWhois.py`](DbIpWhois.py): IP WHOIS Snapshot (`GET /v3.3/download/snapshot/ip/whois`)
- [`DbIpWhoisStatus.py`](DbIpWhoisStatus.py): IP WHOIS Snapshot Status (`GET /v3.3/status/snapshot/ip/whois`)

## Databases - IP Security
- [`DbIpSecurity.py`](DbIpSecurity.py): IP Security Snapshot (`GET /v3.3/download/snapshot/ip/security`)
- [`DbIpSecurityStatus.py`](DbIpSecurityStatus.py): IP Security Snapshot Status (`GET /v3.3/status/snapshot/ip/security`)

## Databases - Threat Feed
- [`DownloadThreatFeedPhishing.py`](DownloadThreatFeedPhishing.py): Download the daily phishing threat feed (CSV) (`GET /v3.4/download/threat-feed/phishing`)
- [`DownloadThreatFeedPhishingSample.py`](DownloadThreatFeedPhishingSample.py): Download a sample of the phishing threat feed (CSV) (`GET /v3.4/download/threat-feed/phishing/sample`)
- [`DownloadThreatFeedMalware.py`](DownloadThreatFeedMalware.py): Download the daily malware threat feed (CSV) (`GET /v3.4/download/threat-feed/malware`)
- [`DownloadThreatFeedMalwareSample.py`](DownloadThreatFeedMalwareSample.py): Download a sample of the malware threat feed (CSV) (`GET /v3.4/download/threat-feed/malware/sample`)
- [`DownloadThreatFeedSpam.py`](DownloadThreatFeedSpam.py): Download the daily spam threat feed (CSV) (`GET /v3.4/download/threat-feed/spam`)
- [`DownloadThreatFeedSpamSample.py`](DownloadThreatFeedSpamSample.py): Download a sample of the spam threat feed (CSV) (`GET /v3.4/download/threat-feed/spam/sample`)

## Databases - Streaming
- [`StreamThreatFeedPhishing.py`](StreamThreatFeedPhishing.py): Stream the daily phishing threat feed (CSV) (`GET /v3.4/stream/threat-feed/phishing`)
- [`StreamThreatFeedPhishingSample.py`](StreamThreatFeedPhishingSample.py): Stream a sample of the phishing threat feed (CSV) (`GET /v3.4/stream/threat-feed/phishing/sample`)
- [`StreamThreatFeedMalware.py`](StreamThreatFeedMalware.py): Stream the daily malware threat feed (CSV) (`GET /v3.4/stream/threat-feed/malware`)
- [`StreamThreatFeedMalwareSample.py`](StreamThreatFeedMalwareSample.py): Stream a sample of the malware threat feed (CSV) (`GET /v3.4/stream/threat-feed/malware/sample`)
- [`StreamThreatFeedSpam.py`](StreamThreatFeedSpam.py): Stream the daily spam threat feed (CSV) (`GET /v3.4/stream/threat-feed/spam`)
- [`StreamThreatFeedSpamSample.py`](StreamThreatFeedSpamSample.py): Stream a sample of the spam threat feed (CSV) (`GET /v3.4/stream/threat-feed/spam/sample`)
- [`StreamDomainerGtld.py`](StreamDomainerGtld.py): Stream newly registered gTLD domains (CSV) (`GET /v3.3/stream/domainer/gtld`)
- [`StreamDomainerGtldCleaned.py`](StreamDomainerGtldCleaned.py): Stream cleaned newly registered gTLD domains (CSV) (`GET /v3.3/stream/domainer/gtld/cleaned`)
- [`StreamDomainerGtldCleanedEmail.py`](StreamDomainerGtldCleanedEmail.py): Stream cleaned newly registered gTLD domains with an email (CSV) (`GET /v3.3/stream/domainer/gtld/cleaned/email`)
- [`StreamDomainerGtldCleanedPhone.py`](StreamDomainerGtldCleanedPhone.py): Stream cleaned newly registered gTLD domains with a phone (CSV) (`GET /v3.3/stream/domainer/gtld/cleaned/phone`)
- [`StreamDomainerCctld.py`](StreamDomainerCctld.py): Stream newly registered ccTLD domains (CSV) (`GET /v3.3/stream/domainer/cctld`)
- [`StreamDomainerCctldCleaned.py`](StreamDomainerCctldCleaned.py): Stream cleaned newly registered ccTLD domains (CSV) (`GET /v3.3/stream/domainer/cctld/cleaned`)
- [`StreamDomainerCctldCleanedEmail.py`](StreamDomainerCctldCleanedEmail.py): Stream cleaned newly registered ccTLD domains with an email (CSV) (`GET /v3.3/stream/domainer/cctld/cleaned/email`)
- [`StreamDomainerCctldCleanedPhone.py`](StreamDomainerCctldCleanedPhone.py): Stream cleaned newly registered ccTLD domains with a phone (CSV) (`GET /v3.3/stream/domainer/cctld/cleaned/phone`)
- [`StreamDomainerExpired.py`](StreamDomainerExpired.py): Stream expiring domains (CSV) (`GET /v3.3/stream/domainer/expired`)
- [`StreamDomainerExpiredCleaned.py`](StreamDomainerExpiredCleaned.py): Stream cleaned expiring domains (CSV) (`GET /v3.3/stream/domainer/expired/cleaned`)
- [`StreamDomainerExpiredCleanedEmail.py`](StreamDomainerExpiredCleanedEmail.py): Stream cleaned expiring domains with an email (CSV) (`GET /v3.3/stream/domainer/expired/cleaned/email`)
- [`StreamDomainerExpiredCleanedPhone.py`](StreamDomainerExpiredCleanedPhone.py): Stream cleaned expiring domains with a phone (CSV) (`GET /v3.3/stream/domainer/expired/cleaned/phone`)
- [`StreamDomainerDropped.py`](StreamDomainerDropped.py): Stream dropped domains (CSV) (`GET /v3.3/stream/domainer/dropped`)
- [`StreamDomainerDroppedBacklinks.py`](StreamDomainerDroppedBacklinks.py): Stream dropped domains with backlinks (CSV) (`GET /v3.3/stream/domainer/dropped/backlinks`)
- [`StreamDomainerGtldSample.py`](StreamDomainerGtldSample.py): Stream a sample of newly registered gTLD domains (CSV) (`GET /v3.3/stream/domainer/sample/gtld`)
- [`StreamDomainerGtldCleanedSample.py`](StreamDomainerGtldCleanedSample.py): Stream a sample of cleaned newly registered gTLD domains (CSV) (`GET /v3.3/stream/domainer/sample/gtld/cleaned`)
- [`StreamDomainerCctldSample.py`](StreamDomainerCctldSample.py): Stream a sample of newly registered ccTLD domains (CSV) (`GET /v3.3/stream/domainer/sample/cctld`)
- [`StreamDomainerCctldCleanedSample.py`](StreamDomainerCctldCleanedSample.py): Stream a sample of cleaned newly registered ccTLD domains (CSV) (`GET /v3.3/stream/domainer/sample/cctld/cleaned`)
- [`StreamDomainerExpiredSample.py`](StreamDomainerExpiredSample.py): Stream a sample of expiring domains (CSV) (`GET /v3.3/stream/domainer/sample/expired`)
- [`StreamDomainerExpiredCleanedSample.py`](StreamDomainerExpiredCleanedSample.py): Stream a sample of cleaned expiring domains (CSV) (`GET /v3.3/stream/domainer/sample/expired/cleaned`)
- [`StreamDomainerDroppedSample.py`](StreamDomainerDroppedSample.py): Stream a sample of dropped domains (CSV) (`GET /v3.3/stream/domainer/sample/dropped`)
- [`StreamDomainerDroppedBacklinksSample.py`](StreamDomainerDroppedBacklinksSample.py): Stream a sample of dropped domains with backlinks (CSV) (`GET /v3.3/stream/domainer/sample/dropped/backlinks`)
