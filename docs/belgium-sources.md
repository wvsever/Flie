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
| Poster: Je aanwezigheid al geregistreerd? (works in immovable property from 1 April 2027; added 8 December 2026; the leaflet is archived as `rsz-ciao-leaflet-construction`) | NL | undated | https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/ciao_poster_nl.pdf | `dfffcc59bbf509ba369d8001a6e55300dce4899fd069b95bd192a5c3e0afbff8` |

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

## Sources added on 3 December 2026

Retrieved on 3 December 2026 for the [open questions analysis](open-questions-analysis-2026-12-03.md), from public pages only, without login, and with nothing sent to any simulation or production service. As above, RSZ's documents and contracts are listed, not copied. Legal acts are different: Belgian official acts are not protected by copyright, so their copies are kept in `legal-sources/`, listed in [legal sources](legal-sources.md).

| Title | Issuer | Version | URL | SHA-256 of the download |
|---|---|---|---|---|
| Catena vervangt Aangifte van werken | RSZ | page of 3 December 2026 | https://www.socialsecurity.be/site_nl/employer/infos/catena.htm | `e4050e064ec7d68ddaad2c54316cc80c9f5bd9424dd999a2b0fc7cf53d6b8209` |
| Ketenaangifte via webservice | RSZ | version 1, production 1 April 2027, simulation 8 September 2026 | https://www.socialsecurity.be/site_nl/employer/applics/ddt/introduction/webservice.htm | `c37bc2511ea5e13f9ba0cf5c4e8be6b2fcfd5a022ca6b4a790d61da924730026` |
| OpenAPI archive `catena-openapi.zip` | RSZ | `info.version` 1.2.0 | https://www.socialsecurity.be/site_nl/employer/applics/ddt/documents/yaml/catena-openapi.zip | `d70c72e2a5d2d638f8888ca69c3504c53ff50edac7e8d17beeb3d7c186b6fcde` |
| ↳ `catena-openapi.yaml` | RSZ | 1.2.0 | inside the archive | `c9ca58916504d7408cf09f86bfb9f3e42ba2a9c93b68392e587ea9cd16985e33` |
| Catena Webservice (enterpriseWorkContractChain), user manual | RSZ | 1.1 of 27 August 2026 | https://www.socialsecurity.be/site_nl/employer/applics/ddt/documents/pdf/webservice-catena-cookbook-enterprise.pdf | `ebc6bb933d03de3843907b369c04574ba6401f124052f1b781fc78f4fada7983` |
| Over de Aangifte van werken 30bis | RSZ | page | https://www.socialsecurity.be/site_nl/employer/applics/ddt/general/declaration_bis.htm | `dda06619661173cd29108100868d67c030a77459d75f63cd7d28b1fd8fe19512` |
| Bericht aan de aannemers en opdrachtgevers (article 30bis § 7 of the Act of 27 June 1969) | RSZ | undated; cites the Act of 15 May 2024 | https://www.socialsecurity.be/site_nl/employer/applics/ddt/documents/pdf/Bericht_aan_de_aannemers_en_opdrachtgevers_N.pdf?v=6 | `75b4597bdebde3106f3ed150b87b139732ac42b1ae53ae79791c8c1a3755ac3b` |
| Inhoudingsplicht via webservice (BillRetainment) | RSZ | version 2.1, notice of 27 January 2026; fetched again and reread on 23 December 2026, when its hash differed from 3 December's `789d77432490ae26d63583eef6adb722e5b0b49fec38bab7cdee12c199f77fb1` (no copy of that one was kept, so what changed is unknown) | https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm | `ae112224fbc091d7cb46234f67840f06567b7a4d3a0eca06e43971371c93211b` |
| OpenAPI archive `billretainment_v2.zip` | RSZ | file `info.version` "2.0", published as 2.1 | https://www.socialsecurity.be/site_nl/employer/applics/30bis/documents/yaml/billretainment_v2.zip | `18210e158d1acf9d1405b5c875c75345ea9201f5a5d18e961761f05f7c3ee4bf` |
| ↳ `billretainmentV2.1 extern.yaml` | RSZ | 2.0 | inside the archive | `3993212edaf2b7449d946f6ad9c65c8bd91d1fe452ed587f720bd09176372f6e` |
| Web service REST billRetainment v2.1, testscenario's | RSZ | 2.1 of 13 March 2026 | https://www.socialsecurity.be/site_nl/employer/applics/30bis/documents/pdf/testscenario_billRetainment_v2.1_sim_N.pdf | `1ac09c7c10494668e101573ba4d7ae8e92359c96a83daf70de6e0af968322530` |
| FAQ: consultatie, voorbereiding en betaling van de inhouding op factuur | RSZ | page | https://www.socialsecurity.be/site_nl/employer/applics/30bis/general/invoice.htm | `57a933b6954ad21f90af04d3c4764f614362582b4efd25f5b1df9b8191696849` |
| Checkinatwork: voor wie (temporary agency workers) | RSZ | page | https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/general/who.htm | `90db7a39644ed7fceb7978830b4f02e19b2939b47ffef1428bf1b030c92d8bc8` |
| Aanwezigheidsregistratie: vraag en antwoord (Checkinatwork) | RSZ | last changed 18 April 2025 | https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/documents/pdf/vragen_aanwezigheidsregistratie_NL.pdf | `9b050cd60a227d8b8d88878e4ee2255cd0eff8effbea044ec373e2adc9574294` |
| Wet van 4 augustus 1996 betreffende het welzijn van de werknemers, coordinated text | FOD WASO | coordinated to the Act of 16 March 2026 (Gazette of 1 April 2026); the Programme Act of 30 May 2026 is not yet in it | https://werk.belgie.be/sites/default/files/content/documents/Welzijn%20op%20het%20werk/Regelgeving/Wet_Welzijn.pdf | `5b9fec0c61197c7be291f6e11e1b613cd94cc91cfacc2ae9d8910258de4762ae` |
| Koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, 31quinquies, 31sexies en 31septies | FOD WASO | Gazette of 21 February 2014; the copy carries no coordination date | https://werk.belgie.be/sites/default/files/content/documents/Welzijn%20op%20het%20werk/Regelgeving/KB_11_2_2014_2.pdf | `8305a39bb3115248f605028d2bcbdbbfaee78d6ed63a1d8489979db35b28dafd` |
| KLIP-decreet van 14 maart 2008, full document | Vlaamse overheid (Vlaamse Codex open data) | texts updated to 2 December 2026; Gazette of 6 May 2008 | https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1016754/VolledigDocument | `c66b5af426278b53fcf1d0edc4baabcc76dec062c3f283a8ff065c26a9f4cb22` |

Unchanged since 30 November 2026, by hash: the CIaO employer page, the CIaO OpenAPI 1.4.1 archive, the CIaO manual 1.4, the cleaning questions and answers and the procedures v5.0.

Read through a fetch tool only, because a plain download still gets a CAPTCHA page, which was not bypassed; no hash exists and a person must confirm the wording:

| Title | URL | What was read |
|---|---|---|
| Programme Act of 30 May 2026 (Justel) | https://www.ejustice.just.fgov.be/eli/wet/2026/05/30/2026003986/justel | Publication on 1 June 2026, an erratum of 19 June 2026, and the entry-into-force wording of articles 129 and 131 |
| Welfare Act of 4 August 1996 (Justel, consolidated) | https://www.ejustice.just.fgov.be/eli/wet/1996/08/04/1996012650/justel | The footnotes on articles 31ter to 31septies and the items of article 31ter § 2 as amended |

Later on 3 December 2026 the project owner opened the Justel page of the Programme Act of 30 May 2026 in a browser and supplied its text. That copy confirms the wording read above and adds:

| What the owner's copy shows | Detail |
|---|---|
| Publication | Gazette of 1 June 2026, number 2026003986, page 29687; erratum in the Gazette of 19 June 2026, number 2026201633, page 32763 |
| Articles 124 to 128 | The amendments to articles 31ter § 2 (5°: the company number of a self-employed person or helper; 6°: the time of each arrival on and each departure from the site; 7°: the identification number of the notification of works), 31quater § 2, 31quinquies, 31sexies (registration "bij elke aankomst en vertrek"; § 3 repealed; with the online application each person must have their own registration means) and 31septies of the Welfare Act |
| Articles 129 and 131 | "op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027" |
| Justel's list of changes to the Act | "INWERKINGTREDING DOOR Koninklijk Besluit van 16-09-2026 gepubliceerd op 25-09-2026", for articles 124 to 131, with the Gazette image at https://www.ejustice.just.fgov.be/mopdf/2026/09/25_1.pdf#Page37 |

The copy is a rendering of the page, not the bytes of a download, so no hash is recorded. A plain download of the Gazette PDF of 25 September 2026 returned the site's challenge page, which was not bypassed; the project owner then downloaded the PDF in a browser and supplied it:

| Title | Issuer | Version | URL | SHA-256 of the file supplied |
|---|---|---|---|---|
| Belgisch Staatsblad of 25 September 2026, first edition, with the Koninklijk besluit van 16 september 2026 tot wijziging van het koninklijk besluit van 11 februari 2014 (pp. 51471–51472, ref. 2026/201998) | FOD Sociale Zekerheid (publisher: FOD Justitie) | as published, 230 pages | https://www.ejustice.just.fgov.be/mopdf/2026/09/25_1.pdf | `d76b134c740adfab5e709ea495baaa6e016313dae947dc3e1a4d6c1e29d6dba2` |

What the decree says, read directly (Dutch and French columns):

- **Article 8:** "Treden in werking op 1 januari 2027: 1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 2° dit besluit." Articles 124 to 131 of the Programme Act therefore take effect on **1 January 2027**, not 1 April 2027.
- **Articles 2, 5 and 6:** remove anticipatory registration from the Royal Decree of 11 February 2014 (article 4 loses "tegelijk" and the anticipatory registration; article 9 keeps only "onmiddellijk"; article 10 is repealed).
- **Article 4:** the time of registration is "het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd", timestamped by RSZ on receipt.
- **Article 1:** security standards set by the Data Protection Authority become "passende technische en organisatorische maatregelen" under article 32 GDPR.
- **Articles 3 and 7:** repeal the last sentence of article 7, 4° and article 11, 5° of the 2014 decree; the wording they repeal was not compared.
- Article 3 of the 2014 decree, the list of registration means, is not changed.

The supplied hash identifies the whole edition, which is no longer archived: the rest of it holds personal data, such as guardianship and bankruptcy notices, with no project purpose. Only the decree's pages are kept, as the excerpt `legal-sources/royal-decree-2026-09-16.pdf` (PDF pages 37 and 38) with its own hash ([legal sources](legal-sources.md), [ADR 0055](adr/0055-personal-data-in-archived-legal-sources.md)).

The project owner also supplied Justel's consolidated PDF of the Welfare Act:

| Title | Issuer | Version | URL | SHA-256 of the file supplied |
|---|---|---|---|---|
| Wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, consolidated (42 pages) | Justel (FOD Justitie) | "gepubliceerd tot en met 01-06-2026", printed 8 September 2026; includes the Programme Act's changes with "Inwerkingtreding : 01-01-2027" | https://www.ejustice.just.fgov.be/img_l/pdf/1996/08/04/1996012650_N.pdf | `91451d94d48572c97ca708523b2a91245689fc924ce78f6a36d26c81a629938e` |

Read directly in it, articles 31bis to 31octies:

- **Confirms** the reading through the fetch tool and the FOD WASO coordination: the €500,000 threshold (art. 31bis § 2, set by the Royal Decree of 15 February 2016 from 1 March 2016, which the King may change); the "other automatic registration method" with equivalent guarantees set by the King (art. 31ter § 1, 2°); the items of art. 31ter § 2 as amended, including 6° each arrival and departure and 7° the identification number of the notification of works under article 30 of the Royal Decree of 27 December 2007; the device duty (art. 31quater § 2); registration before entering or leaving (art. 31quinquies); the employer handing each worker a means compatible with the device and, with the government's online application, each person's own means (art. 31sexies § 2); the repeal of art. 31sexies § 3; and the user's duties for agency workers (art. 31octies).
- **Not shown in the consolidation:** article 127, 2° of the Programme Act adds "bij elke aankomst en vertrek" to art. 31sexies § 1, but the consolidated § 1 reads only "is ertoe gehouden onmiddellijk [...] zijn aanwezigheid op de bouwplaats te registreren", with "en dagelijks" removed. The duty to register each arrival and departure still follows from art. 31ter § 2, 6° and from the Programme Act itself; the gap is Justel's.
- **Art. 31septies, 1°:** the King sets how each person may consult the database for their own presences.

The Welfare Act is no longer only "read through a fetch tool": this file is its hashed source for articles 31bis to 31octies.

The project owner also supplied Justel's consolidated PDF of the Act of 27 June 1969:

| Title | Issuer | Version | URL | SHA-256 of the file supplied |
|---|---|---|---|---|
| Wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, consolidated (45 pages) | Justel (FOD Justitie) | "gepubliceerd tot en met 02-07-2026"; article 30bis in its current version and as "TOEKOMSTIG RECHT" | https://www.ejustice.just.fgov.be/img_l/pdf/1969/06/27/1969062710_N.pdf | `f1a6f6aadbfa16ae63706872ced0cc118035ebe058ce99d6c9f80aa5a70ee0f4` |

Read directly in article 30bis (current version, last changed by the Act of 15 May 2024 with effect from 1 April 2022):

- **§ 1, works:** the works of article 20, § 2 of VAT Royal Decree no. 1 and the delivery of ready-mixed concrete, with 33 agricultural and forestry activities excluded; for §§ 7 to 9 also works that need a prior notification under the Welfare Act. Principal, contractor and subcontractor are defined; a subcontractor includes one who puts workers at a contractor's disposal.
- **§ 3, joint liability:** a principal or contractor who engages a contractor or subcontractor with social debts when the contract is concluded is jointly liable for those debts, and for debts arising during the contract, up to the total price of the works excluding VAT; 65% where the fiscal joint liability (article 54, § 4 of the Recovery Code) is also applied. § 3/1: not a debtor towards RSZ with all declarations sent to the second-last quarter and no more than €2,500 owed (for joint committee 124, the provisions of article 34bis of the Royal Decree of 28 November 1969 paid); not a debtor towards the construction sector fund with the gross wage data to the second-last quarter available and no more than €70 owed. § 3/2: liability cascades up the chain, the principal last.
- **§ 4, withholding:** whoever pays "een deel of het geheel van de prijs" to a contractor or subcontractor with social debts **at the moment of payment** withholds 35% of the amount owed excluding VAT and pays it to RSZ, limited to the debts at that moment. Correct withholding at every payment removes the joint liability. For an invoice of €7,143 or more the payer asks the counterparty for an attestation of the debt; without it within a month, 35% of the invoice is withheld. No withholding for a contractor not established in Belgium without Belgian social debts whose workers all hold a valid posting certificate.
- **§ 5:** a payer who does not pay over the withholding owes a surcharge equal to the amount, which RSZ may reduce to 20% or waive.
- **§ 7, declaration:** before the works start, the contractor engaged by the principal gives RSZ the information to assess the works and identify the principal and every subcontractor; a later subcontractor is reported beforehand, through the contractor, in writing; start and end dates and a withdrawn subcontractor are reported too. A contractor who is its own principal, or works for its own account, counts as the contractor (public bodies without economic activity and certain cleaning excepted).
- **§ 8:** 5% of the undeclared works excluding VAT; § 9: **the King sets the thresholds** below which §§ 7 and 8 do not apply, without or with one subcontractor, never for works needing a prior notification. The amounts are in the implementing decree, not the Act.
- **§ 10:** not applicable to a natural person as principal who has the works done for private purposes only.
- **"Toekomstig recht":** § 7/1 (Act of 15 May 2024, art. 203, in force on **1 January 2027**) has RSZ keep the declaration data at most three years after the works end, a court case ends or § 8 sums are recovered; and a change to § 9 (Act of 26 December 2022, art. 49, date "onbepaald") would deny the threshold limits to maintenance and cleaning.

Partial payments are covered by "een deel of het geheel van de prijs"; advances and credit notes are not addressed in the article.

Not reached by this review on 3 December 2026: the Act of 27 June 1969 on Justel (the address was not found and two attempts returned an error), FOD Financiën's withholding pages (CAPTCHA page), and Brussels and Walloon legislation. Later that day the project owner saved the Justel page of the Act of 27 June 1969 and other texts in a browser; they are listed with their hashes in [legal sources](legal-sources.md#copies-taken-on-3-december-2026).

## Adapter served

| Source group | Serves |
|---|---|
| CIaO OpenAPI, manual, release notes, procedures, REST documentation | CIaO adapter (BE2), official link wording |
| CIAW specification, WSDL, schemas, STS specification and contract, SOA security pages | CIAW adapter (BE2) |
| Legal basis and start date | Policy resolver (BE2): the configured CIaO start date and the CIAW cut-off |

## Redistribution

The general reuse conditions of socialsecurity.be ([Voorwaarden voor het hergebruik](https://www.socialsecurity.be/site_nl/general/open-data.htm), SHA-256 `163335e47d02453dfb41640a1de234bad970609c0dabed2b740fc6cc3314e84d`) and of the REST documentation site ([Conditions for reuse](https://www.rest-documentation.socialsecurity.be/general/reuse.html), SHA-256 `d8694b281671f58ccbe45c196cc598f181d0d28fbd5c7a93995d7bd3ed099d98`) make site information free to reuse but put "content contained in downloadable documents" under prior approval. Whether that covers the PDF manuals, the OpenAPI archive and the WSDL and XSD archives is unclear. The CIAW and STS specification PDFs each state "All are free to circulate this document with reference to the URL source", which permits circulation but says nothing about the contract archives. Because the terms are unclear for the files an adapter would actually use, the repository keeps this manifest only. BE2 downloads the contract files at build or test time and checks them against the hashes above, or asks RSZ for permission to vendor them.
