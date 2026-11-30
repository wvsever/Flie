# Belgian contract sources (BE1 manifest)

Retrieved 30 November 2026 between 08:56 and 09:05 UTC from public pages only, without login. Nothing was sent to the simulation or production services. This is a manifest only: no official document is copied into the repository (see [redistribution](#redistribution)). The findings drawn from these sources are in [Belgian statutory attendance](belgium.md). Recheck on any specification change and again before activation (BE3).

The issuing authority of every entry is the National Social Security Office (RSZ/ONSS), published on socialsecurity.be and its REST documentation site; the documents name Smals as the technical author. The SHA-256 is of the bytes as downloaded. A contract file inside an archive is listed with its own hash under the archive.

## Check In and Out at Work (CIaO), REST

| Title | Language | Version | URL | SHA-256 of the download |
|---|---|---|---|---|
| Web service page: Check in and out at work via webservice | NL | page of 30 November 2026 | https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/introduction/webservice.htm | page, not hashed |
| OpenAPI archive `services-rest-presenceregistration-1.4.1-backend-openapi.zip` | EN | 1.4.1 (file `info.version` "1.4", dated 22 August 2024) | https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/yaml/services-rest-presenceregistration-1.4.1-backend-openapi.zip?v=2 | `0578980c6756b2fdd33304cbbc5bcaa385d3cc6c92b9ea94192256ca188d9765` |
| ↳ `services-rest-presenceregistration-1.4.1-backend-openapi.yaml` | EN | 1.4 | inside the archive | `513f22277eeffbc108363c8c914746308a4ac8aad6c29803fe38cb70c3e29d13` |
| Gebruikershandleiding REST Webservice presenceRegistration | NL | 1.4 of 3 September 2026, "integrates release 2.0.0" | https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/handleiding_ciao-rest_nl_1.4.pdf?v=1211261533 | `799a532c9378a5a4f47ea618c589260d59bdae2e948df210a0f78c54db04a734` |
| Release note webservice REST presenceRegistration | NL | 1.7, production 11 December 2025 | https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/Release_Note_1.7_N.pdf?v=3 | `10f4719366457fcc7b0bb889db1c2d1db92260cd73520f4d0db65a94347805ed` |
| Release note webservice REST presenceRegistration | NL | 1.4, production 22 August 2024 | https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/Release_Note_1.4_N.pdf?v=2 | `87d30e79d7122af68af672b8945e2f34bfbd5721383573b67218b3072bba2dbe` |
| Procedures bij technisch defect, nalatigheid en vergissing | NL | 5.0 | https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/procedures_nl.pdf | `46dc7d61edcbc16afbf52cb5169f32c6d65bf9f1f06e1673e969eb5efda54816` |
| Veelgestelde vragen voor schoonmaakactiviteiten | NL | 15 October 2025 (cleaning) | https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/faq_ciao_nl.pdf | `27c66c598b0dc3ece5d3685a5605af07710b61cd60ade83147ad282a2f333422` |
| REST documentation: introduction | EN | page of 30 November 2026 | https://www.rest-documentation.socialsecurity.be/ | page, not hashed |
| Activating and managing your REST channel in Chaman | EN | page | https://www.rest-documentation.socialsecurity.be/documentation/activating-and-managing-your-rest-channel-in-chaman.html | `0fbaeb8d556b1a660123624f6d88043eae67bdb170fb2d90dbdac342b8be0276` |
| Obtaining an access token from Social Security OAuth server | EN | page | https://www.rest-documentation.socialsecurity.be/documentation/developer-guide/obtaining-an-access-token-from-social-security-oauth-server.html | `826df9912b72dfd919e4c1b3531f5c41130792cf8006673d7640e490f2b5ab11` |
| Specifications (RFC) involved in accessing the protected resource | EN | page | https://www.rest-documentation.socialsecurity.be/documentation/developer-guide/specifications-involved-in-the-process-of-accessing-the-protected-resource.html | `974b1422cd231d5e871427fc279d9293cb8d145dccaee1ca863aa0f06a4eefcf` |
| Generating your self-signed certificate | EN | page | https://www.rest-documentation.socialsecurity.be/documentation/developer-guide/token/generating-your-self-signed-certificate.html | `0129d04dc47552da23ae0248550f3360f7629e8badd7aa75e462c77f976816bd` |
| Sample Java source code | EN | page | https://www.rest-documentation.socialsecurity.be/documentation/developer-guide/token/sample-java-source-code.html | `f02830245860916eaf7b8d36eb8cfe8195efa8bce81927300d07c3fd6b53cefd` |
| Accessing the protected REST API using an access token | EN | page | https://www.rest-documentation.socialsecurity.be/documentation/developer-guide/accessing-the-protected-rest-api-using-an-access-token.html | `ac13c2c98f0546cf86b2abf7455671a82d48ca435d2d85ee8189c14457d82bb8` |
| Additional guidelines for calling REST APIs | EN | page | https://www.rest-documentation.socialsecurity.be/documentation/developer-guide/additional-guidelines-for-calling-rest-apis.html | `bdac23a14d154bcfb30364e07b3af14d95812457eb4df51516a261d2bcf8f663` |
| API portal catalogue (lists REST-presenceRegistration v1.4 and PresenceRegistration SOAP v1.11) | EN | page | https://apiportal.socialsecurity.be/ | page, not hashed |

The page hashes record what was read; the pages change without notice, so a later hash mismatch on a page is expected and only means it must be reread.

## Checkinatwork (CIAW), SOAP

| Title | Language | Version | URL | SHA-256 of the download |
|---|---|---|---|---|
| Service page: PresenceRegistration v1 (specification, WSDL, contract archive, endpoints) | NL | release 1.11, production 6 February 2020 | https://www.socialsecurity.be/site_nl/general/helpcentre/soa/presence_registration.htm | `d9842a32a95330d98bce75743ae78e56239e54dce91f731e95d7993d24ac8e76` |
| Service Specification PresenceRegistration | EN | 1.11 (document 0.8 of 3 July 2024) | https://www.socialsecurity.be/site_nl/general/helpcentre/soa/documents/PresenceRegistration/PresenceRegistration_v1.pdf | `07c9ec7522428d00fcf60c23b6cc55956573eec9c0278e7d3f3c7ef2cf0b600a` |
| WSDL `PresenceRegistration_v1.wsdl` (the SAML holder-of-key SHA-256 variant) | EN | 1.11.0 | https://www.socialsecurity.be/site_nl/general/helpcentre/soa/documents/PresenceRegistration/PresenceRegistration_v1.wsdl | `5e3ccf8cc8c2ef2681eae0ec064ceaa10b5ff0910beffe766a849dfaa8aa703e` |
| Contract archive `PresenceRegistration_v1.zip` | EN | 1.11 | https://www.socialsecurity.be/site_nl/general/helpcentre/soa/documents/PresenceRegistration/PresenceRegistration_v1.zip | `3ea7201deee7712325f201eefe38d7f7aa0c5789b01f7d38c7c0cc0ccf7a7d35` |
| ↳ `PresenceRegistration-SAMLHokSha256_v1.wsdl` | EN | 1.11.0 | inside the archive | `5e3ccf8cc8c2ef2681eae0ec064ceaa10b5ff0910beffe766a849dfaa8aa703e` |
| ↳ `PresenceRegistration-X509Sha256_v1.wsdl` | EN | 1.11.0 | inside the archive | `b51d8682c10180e9cb7b6c54db19dd2bbcc4c50a0f500ab78ee194807d036b76` |
| ↳ `PresenceRegistration_protocol_v1.xsd` | EN | schema version attribute 1.9 | inside the archive | `a1f8daf885b859040e3a7d871fad3f68440b70c826c9a6ddcc505d8606a4adff` |
| ↳ `PresenceRegistration_types_v1.xsd` | EN | 1.11 | inside the archive | `46cf6728e74a04b4ce05b32d803a5949a5670d639eca8c1fae271b7c50a17abf` |
| ↳ `socsec-errors-schema-v1.xsd` | EN | v1 | inside the archive | `132970d81d5b3da9a56062a57c21227e889279302fd57d65c6c7c25a3b1d88ae` |
| ↳ `README.TXT` | EN | 1.11 | inside the archive | `2cd6178675efd3a0e9f59a7aaa2e645e7dd4abdd6901a24e86536010df006542` |
| Service page: SecurityTokenService v2 | NL | release 2.0, production 19 October 2021 | https://www.socialsecurity.be/site_nl/general/helpcentre/soa/security_token_service.htm | `41992e82904b2b57d0acf622ad53e859d849aaa36273c6f5b0c533d78328d094` |
| Service Specification SecurityTokenService (STS) | EN | 2.0 of October 2021 | https://www.socialsecurity.be/site_nl/general/helpcentre/soa/documents/pdf/SecurityTokenService_v2.pdf | `1df2f69dae5d72f39cee6370f9d14aeb0f3e3fe9fe633a8c03dde20b1bf99c34` |
| Contract archive `SecurityTokenService_v2.zip` | EN | 2.0 | https://www.socialsecurity.be/site_nl/general/helpcentre/soa/documents/zip/SecurityTokenService_v2.zip | `4f51c14a71329b634e3efa333629ce8f88b1756c86bf74c138064970163f6eda` |
| ↳ `SecurityTokenService-X509_v2.wsdl` | EN | 2.0 | inside the archive | `1ebce1248285f273829d3c7d386ed641f8ad229f31cb193d873ced2ba615ac18` |
| Security of web services | NL | page | https://www.socialsecurity.be/site_nl/general/helpcentre/soa/security.htm | `781847661c24be3d8f3a05b67a5eb678dff5a261545d3823129a2a18a704e1da` |
| WS-Security X.509 Certificate Token Profile | NL | page | https://www.socialsecurity.be/site_nl/general/helpcentre/soa/security_ws_x509.htm | `e2a09da77bf649dec294aede617bf6d74cc74e629e0d8a59e64ef2ac6a3a9ac3` |
| WS-Security SAML Token Profile / Holder-of-Key | NL | page | https://www.socialsecurity.be/site_nl/general/helpcentre/soa/security_ws_saml.htm | `b3d6f5845c4e0caa751ac0425721009f758bec2190faa93f2fb2c2b1a888acc6` |
| TLS connection | NL | page | https://www.socialsecurity.be/site_nl/general/helpcentre/soa/security_ssl_tls.htm | `7439163464d12e11437a9771d0b8835a236a2a484be555c9b1823c714f0c6528` |
| Environments | NL | page | https://www.socialsecurity.be/site_nl/general/helpcentre/soa/technical_environment.htm | `7d3361b6968de5cc32a16df8107756ac49de0b425b445e0e2b3e4b0ee41be76e` |
| Error handling | NL | page | https://www.socialsecurity.be/site_nl/general/helpcentre/soa/technical_error.htm | `1dea28694b754672f47e4e890c5ccbdd758f85451ff400223a2cb5f4dbe6fac0` |
| Versions | NL | page | https://www.socialsecurity.be/site_nl/general/helpcentre/soa/technical_versions.htm | `ee9d96972983055084f9677bad1664d62ca8d168b86d86c43e0340c57cfc7127` |
| Creating the web service channel (certificate, Chaman) | NL | page | https://www.socialsecurity.be/site_nl/general/helpcentre/soa/local_manager_activate_channel.htm | `397567ba13a67fa101707c17649cf85928af6e8866dc1ea568f25e694c0faa84` |
| Registering a technical user | NL | page | https://www.socialsecurity.be/site_nl/general/helpcentre/soa/local_manager_register_user.htm | `b65c056cc90f819bf1fb8cece9126f9872103521d80b3545cc6fe3fe58aa6d53` |
| Checkinatwork employer page | NL | page | https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/index.htm | `02f190d403ca9a68fb8c722f79599d10db2fcfd2eae31a6267765321f77b386c` |
| Checkinatwork: how to register | NL | page | https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/general/how.htm | `659d188557ca4fa9b413e19afaaaf65dd6249c5361066e3202df9943301b17eb` |

The UDDI link on the English CIAW page (`/portal/web7/registrysocsec/uddi/...presenceregistration:v1`) returned the portal's 404 page on 30 November 2026. The service page above is the current location. The API portal shows the WSDL only through a session-bound request, which was not used.

## Legal basis and start date

| Title | Language | Version | URL | SHA-256 of the download |
|---|---|---|---|---|
| Checkinatwork employer page, with the online service link "Checkinatwork - registreren" (`https://checkinatwork.socialsecurity.be/checkinatwork/`) and the duty to register daily before work begins | NL | page of 30 November 2026 | https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/index.htm | page, not hashed |
| CIaO employer page, notice of 30 July 2026 (1 April 2027 start, Programme Act arts. 124 to 131) | NL | page | https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/index.htm | `d549d931c9183ef1454d1a33123ffeaf8079cdedf36851c1d678383dcdd69283` |
| CIaO citizen page, same notice | NL | page | https://www.socialsecurity.be/citizen/nl/static/applics/check-in-and-out-at-work/index.htm | `67fd5f1cf576bd71f6759005e8c2b16d79b7b5c43696a3369dc145beb6f118ed` |
| Programme Act of 30 May 2026 (Justel) | NL | as published | https://www.ejustice.just.fgov.be/eli/wet/2026/05/30/2026003986/justel | not retrieved: the site answered automated requests with a CAPTCHA page, which was not bypassed |

## Adapter served

| Source group | Serves |
|---|---|
| CIaO OpenAPI, manual, release notes, procedures, REST documentation | CIaO adapter (BE2), official link wording |
| CIAW specification, WSDL, schemas, STS specification and contract, SOA security pages | CIAW adapter (BE2) |
| Legal basis and start date | Policy resolver (BE2): the configured CIaO start date and the CIAW cut-off |

## Redistribution

The general reuse conditions of socialsecurity.be ([Voorwaarden voor het hergebruik](https://www.socialsecurity.be/site_nl/general/open-data.htm), SHA-256 `163335e47d02453dfb41640a1de234bad970609c0dabed2b740fc6cc3314e84d`) and of the REST documentation site ([Conditions for reuse](https://www.rest-documentation.socialsecurity.be/general/reuse.html), SHA-256 `d8694b281671f58ccbe45c196cc598f181d0d28fbd5c7a93995d7bd3ed099d98`) make site information free to reuse but put "content contained in downloadable documents" under prior approval. Whether that covers the PDF manuals, the OpenAPI archive and the WSDL and XSD archives is unclear. The CIAW and STS specification PDFs each state "All are free to circulate this document with reference to the URL source", which permits circulation but says nothing about the contract archives. Because the terms are unclear for the files an adapter would actually use, the repository keeps this manifest only. BE2 downloads the contract files at build or test time and checks them against the hashes above, or asks RSZ for permission to vendor them.
