/**
 * Local copies of the Belgian legal sources behind the top complaints
 * (docs/legal-sources.md). Files go to legal-sources/, which is committed
 * with the list, the addresses and the SHA-256 of each copy. A copy is the
 * text as retrieved on its recorded date, not the law in force today.
 *
 * Codex Vlaanderen texts come from its open data API and FisconetPlus texts from its public
 * REST service. Justel and the Belgian Official Gazette have answered this script without a
 * CAPTCHA since December 2026; when one answers with a CAPTCHA or bot-check page instead, the
 * page is not saved, and the text is saved by a person in a browser and added with `add`. This
 * script does not get around such a check: an EUR-Lex text EUR-Lex refuses is taken from the
 * EU Publications Office, which publishes the same documents.
 *
 * Usage:
 *   node scripts/legal-sources.ts list             what to get and from where; texts awaiting
 *                                                  publication or evidence only once their recheck day has come
 *   node scripts/legal-sources.ts fetch [id...]    download the sources a script may fetch (all, or those named)
 *   node scripts/legal-sources.ts lookup justel <kind> <YYYY-MM-DD> [word...]
 *                                                  Justel's texts of a kind and date, with numac and address
 *   node scripts/legal-sources.ts lookup gazette <YYYY-MM-DD> [word...]
 *                                                  what the Official Gazette published that day
 *   node scripts/legal-sources.ts lookup fisconet [--circular|--legislation|...] <word...>
 *                                                  FisconetPlus's search, with document addresses
 *   node scripts/legal-sources.ts add <id> <file>  copy a file saved in a browser
 *   node scripts/legal-sources.ts verify           check each source's authority, status and dates, the
 *                                                  tables in docs/legal-sources.md, and local copies against hashes
 *
 * Each source records what the document is (`authority`) and what the project knows about it
 * (`status`); see "Authority and status" in docs/legal-sources.md.
 */
import { createHash } from 'node:crypto';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from 'node:fs';
import { extname, join } from 'node:path';
import { repoRoot } from './lib.ts';

/**
 * What a document is, and so how much legal weight it carries.
 *
 * - `LEGISLATION`: acts, decrees, ordinances, royal, government and ministerial decrees,
 *   EU regulations, and municipal regulations and taxes.
 * - `CAO`: a registered collective labour agreement, or the Gazette notice of its deposit.
 *   The royal decree that makes one binding is `LEGISLATION`, recorded as its own source.
 * - `TECHNICAL_SPEC`: standards and specifications, such as Synergrid, NBN and IMKL, and a
 *   network operator's connection rules.
 * - `INSTRUCTION`: guidance from an administration (RSZ, RSVZ, FOD WASO, FOD Financiën,
 *   Vlaanderen), including circulars and authority decisions.
 * - `FORM`: an official form template, such as Fedris or Mijn VerbouwPremie certificates.
 * - `SECONDARY`: a copy or summary published by a third party, such as a union's barema.
 * - `CASE_LAW`: a court ruling.
 * - `PARLIAMENTARY`: a parliamentary document, such as a bill or a committee report.
 */
const AUTHORITIES = [
  'LEGISLATION',
  'CAO',
  'TECHNICAL_SPEC',
  'INSTRUCTION',
  'FORM',
  'SECONDARY',
  'CASE_LAW',
  'PARLIAMENTARY',
] as const;
type Authority = (typeof AUTHORITIES)[number];

/**
 * What the project knows about the document.
 *
 * With a saved copy (`sha256` required):
 * - `VERIFIED`: the exact authoritative text is saved.
 * - `SECONDARY_SOURCE`: saved from a reliable non-official publisher.
 * - `RELATED_DOCUMENT_FOUND`: a related text is saved; the exact target is not confirmed.
 * - `FUTURE_EFFECTIVE`: published, applicable only from `effectiveFrom`.
 * - `SUPERSEDED`: replaced or no longer applicable; kept for history.
 *
 * Without a copy (`sha256` not allowed):
 * - `PENDING_PUBLICATION`: evidence that publication or a binding declaration is still
 *   pending (`pendingEvent` and `recheckAfter` required).
 * - `NOT_PUBLICLY_AVAILABLE`: confirmed not public.
 * - `EXISTENCE_UNCONFIRMED`: no evidence that the document exists (`recheckAfter` required).
 */
const STATUSES = [
  'VERIFIED',
  'SECONDARY_SOURCE',
  'RELATED_DOCUMENT_FOUND',
  'PENDING_PUBLICATION',
  'NOT_PUBLICLY_AVAILABLE',
  'EXISTENCE_UNCONFIRMED',
  'FUTURE_EFFECTIVE',
  'SUPERSEDED',
] as const;
type Status = (typeof STATUSES)[number];

const WITH_COPY: ReadonlySet<Status> = new Set([
  'VERIFIED',
  'SECONDARY_SOURCE',
  'RELATED_DOCUMENT_FOUND',
  'FUTURE_EFFECTIVE',
  'SUPERSEDED',
]);
/** Searches skip these until `recheckAfter` has passed. */
const WAITING: ReadonlySet<Status> = new Set(['PENDING_PUBLICATION', 'EXISTENCE_UNCONFIRMED']);

interface LegalSource {
  readonly id: string;
  readonly title: string;
  /**
   * The address to open, or for `fetch` the file to download. Left out only for a source
   * without a copy whose address is not known; `find` then says where to look.
   */
  readonly url?: string;
  /** `fetch`: an official file a script may download. `browser`: a person saves it. */
  readonly how: 'fetch' | 'browser';
  readonly authority: Authority;
  readonly status: Status;
  /** First day the text applies, `YYYY-MM-DD`, when recorded. Required for `FUTURE_EFFECTIVE`. */
  readonly effectiveFrom?: string;
  /** Last day the text applies, `YYYY-MM-DD`, when recorded. */
  readonly effectiveTo?: string;
  /** What is still to happen, such as publication or the royal decree that makes a CAO binding. */
  readonly pendingEvent?: string;
  /** For `PENDING_PUBLICATION` and `EXISTENCE_UNCONFIRMED`: do not search again before this day. */
  readonly recheckAfter?: string;
  /**
   * For `fetch`: the file type the server must answer with. `fisconet` is a FisconetPlus
   * document: the JSON answer's key order varies, so the article's HTML inside it is saved
   * and hashed. `eurlex-text` and `codex-text` are an EUR-Lex (X)HTML document and a Codex
   * Vlaanderen JSON document converted to plain text, without styling or images, and saved
   * and hashed as `.txt`; used for texts too large to keep whole (see `htmlToText`).
   * `xlsx`, `docx` and `zip` are an Office Open XML spreadsheet, an Office Open XML document
   * and a ZIP archive, kept as published; each must start with the ZIP signature, and nothing
   * in them is opened or run here.
   */
  readonly ext?:
    'pdf' | 'json' | 'html' | 'fisconet' | 'eurlex-text' | 'codex-text' | 'xlsx' | 'docx' | 'zip';
  /** SHA-256 of the copy recorded in docs/legal-sources.md; required exactly when the status has a copy. */
  readonly sha256?: string;
  /** What to look for once the page is open, when the address is not the text itself. */
  readonly find?: string;
  /**
   * The copy is a page excerpt of a larger official file that is not archived, because the
   * rest holds personal data with no project purpose (ADR 0055). `originalSha256` identifies
   * the file at `url` as retrieved; `pages` are its physical PDF pages kept; the excerpt is
   * made with `scripts/legal-pdf-excerpt.py`, or, for a scan without a text layer, is a
   * plain-text OCR transcription of those pages saved as `.txt`. For a `docx`, `pages` is
   * `all`: the copy is the whole document with the person names in its file properties
   * cleared, made with `scripts/legal-docx-clean.py`.
   */
  readonly excerptOf?: { readonly originalSha256: string; readonly pages: string };
  /**
   * The id of an archived copy of the same page whose characters were lost when it was saved.
   * That copy stays, because records quote it by its hash; new evidence quotes this one.
   */
  readonly recopyOf?: string;
}

const SOURCES: readonly LegalSource[] = [
  {
    id: 'welfare-act-1996',
    title:
      'Act of 4 August 1996 on well-being at work, consolidated (whole act, incl. art. 6ter and arts. 31bis to 31octies)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1996/08/04/1996012650/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '8564e08dcf4c736e9a637d8928a39b5c84a6797b36fed35c12a629cddaaef72a',
  },
  {
    id: 'programme-act-2026',
    title: 'Programme Act of 30 May 2026, title 6, chapter 1 (arts. 124 to 131)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2026/05/30/2026003986/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '65a95bd3656f46f91abfce2613f8bb760f5a0054c8f7844c0d8403d143dc58cd',
  },
  {
    id: 'royal-decree-2026-09-16',
    title:
      'Royal decree of 16 September 2026 amending the royal decree of 11 February 2014, as published in the Belgian Official Gazette of 25 September 2026, first edition (excerpt: PDF pages 37 and 38)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2026/09/25_1.pdf#Page37',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '50d69f906692890b935be92c04091761c3d97246d4ca56ba362dd00727b2cc35',
    excerptOf: {
      originalSha256: 'd76b134c740adfab5e709ea495baaa6e016313dae947dc3e1a4d6c1e29d6dba2',
      pages: '37-38',
    },
  },
  {
    id: 'constitutional-court-2026-40-gazette',
    title:
      'Constitutional Court judgment 40/2026 of 2 April 2026 (extract), as published in the Belgian Official Gazette of 25 September 2026, first edition (excerpt: PDF pages 94 to 103)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2026/09/25_1.pdf#Page94',
    how: 'browser',
    authority: 'CASE_LAW',
    status: 'VERIFIED',
    sha256: '346186c7600a71a24d798afb53a58d887cbc3e38e30cd13e7fab96bd86b9c4d9',
    excerptOf: {
      originalSha256: 'd76b134c740adfab5e709ea495baaa6e016313dae947dc3e1a4d6c1e29d6dba2',
      pages: '94-103',
    },
  },
  {
    id: 'royal-decree-2014-02-11',
    title:
      'Royal decree of 11 February 2014 on the electronic registration of presence on temporary or mobile worksites',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2014/02/11/2014201196/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '316e5a32d895ad3fd8d1bb7aa4d5fed9d1daf6423eeedddfa5634106b5c42b7c',
  },
  {
    id: 'social-security-act-1969',
    title: 'Act of 27 June 1969 revising the decree-law of 28 December 1944 (art. 30bis)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1969/06/27/1969062710/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'ff4dfc9d3a8f80a4f8ac66f966f6769eeadcebeb8a45893547af3c3a97c0d882',
  },
  {
    id: 'royal-decree-2007-12-27-gazette',
    title:
      'Belgian Official Gazette of 31 December 2007, fourth edition, with the royal decree of 27 December 2007 as first published',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2007/12/31_4.pdf',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890',
  },
  {
    id: 'royal-decree-2007-12-27',
    title:
      'Royal decree of 27 December 2007 executing art. 53 of the recovery code and arts. 12, 30bis and 30ter of the Act of 27 June 1969 (title since 2020), consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2007/12/27/2007003609/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'f508aeb8c8683db04a46db78325f9caf20b9f72bf819d1c1b0432ece3521933b',
  },
  {
    id: 'royal-decree-2001-01-25',
    title:
      'Royal decree of 25 January 2001 on temporary or mobile construction sites, consolidated to amendments published by 14 April 2023 (prior notice, arts. 44 to 47)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2001/01/25/2001012050/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '0422bc92c04697260a63d5e362af5851ea841252673e5058b25db0b424cb3c93',
  },
  {
    id: 'recovery-code-art-53',
    title:
      'Code on amicable and forced recovery of 13 April 2019, art. 53 (definitions of works, principal, contractor, subcontractor and debts), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/f2dd7dbf-ee79-4456-9533-10bc0f250852',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '205413ccbf5ffa3f430e625ecd49428213dab3e2d1d78cb10e0e9ebad1ec1e20',
  },
  {
    id: 'recovery-code-art-54',
    title:
      'Code on amicable and forced recovery of 13 April 2019, art. 54 (joint liability for tax debts), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/151543ba-634d-4589-bdfa-046f94d4cc95',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '17d7d6061461ab2afab51e06ca62679911ec45761eac405ee6385ee7b5981d5b',
  },
  {
    id: 'recovery-code-art-55',
    title:
      'Code on amicable and forced recovery of 13 April 2019, art. 55 (15% withholding and the €7,143 certificate), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/a2e3ae61-5022-449a-a5e5-71c4394787ac',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '0f2f2fbf2e98db7d903436ef4e5849989d47999920f7100bf188fab76444cd2c',
  },
  {
    id: 'recovery-code-art-56',
    title:
      'Code on amicable and forced recovery of 13 April 2019, art. 56 (partners of a partnership without legal personality), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/8a0fdc06-5ed0-43de-97c1-c60b00b3210c',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '784e627f1af4488d060ae218ba0f377ceb58eccae2f5756e4f0fd733633ee590',
  },
  {
    id: 'recovery-code-art-57',
    title:
      'Code on amicable and forced recovery of 13 April 2019, art. 57 (use and refund of the withheld amount), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/150c3fd3-5e24-48e8-b1c4-0793ff32cdae',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '6910041c04228bdb9cd020870108276f8cbd6d77fba14752300afc6a53d1032f',
  },
  {
    id: 'recovery-code-art-58',
    title:
      'Code on amicable and forced recovery of 13 April 2019, art. 58 (private principals excluded), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/173dec0c-0412-4cb2-a559-df23b09d3f12',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '3e8a5765676ae5604429454adf35f422a7ae1832b315b017fac57d89522972c7',
  },
  {
    id: 'recovery-code-art-59',
    title:
      'Code on amicable and forced recovery of 13 April 2019, art. 59 (insolvency and assignment), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/2398198d-6deb-49ec-9dc2-b754cceafc35',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'ad36e4b9e79970e6731d1c1f70bc2d0fe5f248f8bc6e45ff193c592e1d2a6ded',
  },
  {
    id: 'royal-decree-2019-12-20',
    title:
      'Royal decree of 20 December 2019 executing the Code on amicable and forced recovery, arts. 4 to 6 (payment, certificate, refund), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/5b26b2a1-a42f-4f2d-b060-a6242fcbe7c6',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '82cbac863b2837f7bb48e86c6155195705540cf0d48e66036bd0fc724d3807e7',
  },
  {
    id: 'income-tax-decree-art-210',
    title:
      'Royal decree executing the Income Tax Code 1992, art. 210 (reduced fine for a missed tax withholding), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/3de1a0b0-c721-4d60-9155-660fbb3fe2db',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'cd88e51dd4e807e462b75b20d5277cda581a94487eb8f38e62c8585ed5022668',
  },
  {
    id: 'income-tax-code-art-393',
    title:
      'Income Tax Code 1992, art. 393 (the fine for a missed tax withholding), version "inkomsten 2027", FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/346cdb77-cbec-4cf1-8ecd-76953531fba4',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'be36f871192d03e57f8ce801cc3c63c9a6bfed6447794f71aaa2c20f63c94f68',
  },
  {
    id: 'vat-royal-decree-1-art-20',
    title:
      'VAT royal decree no. 1 of 29 December 1992, art. 20 (works in immovable property, current text from 1 January 2024), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/136d803b-a3ab-4699-ad50-c2b27d107efc',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'e1668521e59c8259501dfd5af640276c7b558e23dfe0140efc26befce5f1659a',
  },
  {
    id: 'circular-2024-c-88',
    title:
      'FOD Financiën circular 2024/C/88 on the Code on amicable and forced recovery (administrative guidance), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/e6de8118-205a-4cb6-b13b-c454be450011',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'c87d4e8a413bc49bd0286f8ca77b4ece34fc9646a6dfd6444714bd5661c141d1',
  },
  {
    id: 'rsz-withholding-overview',
    title:
      'RSZ, withholding on invoices: legal bases and the social, RSVZ and tax parts (guidance)',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/30bis/index.htm?type=freelancer',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '40cc844cbb65d62a8c22ab9867e23c4da505acc1fdc073ee6c7d4035c8f18600',
  },
  {
    id: 'rsz-withholding-faq-invoice',
    title: 'RSZ, FAQ on checking, preparing and paying the withholding (guidance)',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/30bis/general/invoice.htm',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '57a933b6954ad21f90af04d3c4764f614362582b4efd25f5b1df9b8191696849',
  },
  {
    id: 'rsz-withholding-faq-other',
    title: 'RSZ, FAQ on other questions: the 50% cap and paying the RSVZ part (guidance)',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/30bis/general/answer.htm',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '9584667fa4393836bebc38abea011b47dc604eeb45139a34d5d4061709ce48a8',
  },
  {
    id: 'rsvz-withholding',
    title: 'RSVZ, withholding in the social status of the self-employed (guidance)',
    url: 'https://www.rsvz-inasti.fgov.be/nl/inhoudingsplicht-het-sociaal-statuut-van-de-zelfstandigen',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3714315afda7d07292efb0b82e5435f0f8bc5c6c5e5c85a9e3b6da8e62166796',
  },
  {
    id: 'royal-decree-38-1967',
    title:
      'Royal decree no. 38 of 27 July 1967 on the social status of the self-employed, consolidated to amendments published by 1 June 2026 (arts. 15/1 and 17bis)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1967/07/27/1967072702/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'd05de8198187c2f57eefc0cd9c6d0eb7c6d91782e4c3e008a136fb1febcdd801',
  },
  {
    id: 'chamber-55-3697-010',
    title:
      'Chamber of Representatives, DOC 55 3697/010: report on arts. 65 to 81 of the draft Programme Act (14 December 2023)',
    url: 'https://www.lachambre.be/doc/flwb/pdf/55/3697/55K3697010.pdf',
    how: 'browser',
    authority: 'PARLIAMENTARY',
    status: 'VERIFIED',
    sha256: '04dcc11dc5f87dde79f71656534951ca71231b200440b4f3130ea18f84bd4e0e',
  },
  {
    id: 'chamber-55-3697-016',
    title:
      'Chamber of Representatives, DOC 55 3697/016: draft Programme Act, text adopted by the committees (18 December 2023)',
    url: 'https://www.lachambre.be/FLWB/PDF/55/3697/55K3697016.pdf',
    how: 'browser',
    authority: 'PARLIAMENTARY',
    status: 'VERIFIED',
    sha256: 'ae15ef61a5eeb88549447ce1b73fb2b61e24ad026c3d14d42e49b021bfe6a042',
  },
  {
    id: 'income-tax-code-1992',
    title:
      'Income Tax Code 1992, Justel page: title and list of amending acts only, no article text (Justel stopped updating it in 2002)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1992/04/10/1992041050/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'RELATED_DOCUMENT_FOUND',
    sha256: 'd00a164f3271f1c98929c4d26f03a489d52a9861f5d982f5cba69c0e9f05faca',
  },
  {
    id: 'social-penal-code-2010',
    title:
      'Social Penal Code, consolidated PDF (sanction levels, arts. 132 and 132/1 on worksite registration, art. 184/1/5 on the subcontracting ban)',
    url: 'https://www.ejustice.just.fgov.be/img_l/pdf/2010/06/06/2010A09589_N.pdf',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99',
  },
  {
    id: 'subcontracting-act-2024-05-15',
    title:
      'Act of 15 May 2024 amending social criminal law and various labour law provisions (ban on financial subcontracting)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2024/05/15/2024202958/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '3d7bc49c2139337b797768f0f484a16b8b9e8c343a394701951322d364d4968e',
  },
  {
    id: 'programme-act-2006-limosa',
    title: 'Programme Act (I) of 27 December 2006, chapter VIII (Limosa), Gazette extract',
    url: 'https://www.workinginbelgium.fgov.be/de/documents/act_mb_28122006.pdf',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'SUPERSEDED',
    ext: 'pdf',
    sha256: 'd5e7514a103e35fa39936c3d62dcd33fa405b870f61d7689eb690badc9961378',
  },
  {
    id: 'siod-checklist-2026',
    title: 'SIOD construction checklist, version 31 March 2026',
    url: 'https://www.siod.belgie.be/sites/default/files/2026-04/20260331%20checklist%20bouw.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'a2aa44291e06acc1debeea88888b56a31ac396630d68d0dd081aac1c8a3e2d2c',
  },
  {
    id: 'e-invoicing-act-2024-02-06',
    title:
      'Act of 6 February 2024 introducing structured e-invoicing in the VAT Code and the Income Tax Code 1992',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2024/02/06/2024001635/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '987d3546cd6e9b1b1aa1bacbc904c641959aaa8bf9f64da521c09f46b150ff40',
  },
  {
    id: 'vat-act-2026-02-10',
    title: 'Act of 10 February 2026 with various provisions on VAT (amends the e-invoicing act)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2026/02/10/2026001291/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '7ebe749abba7f864283644c9a0677ebc1672f9d90cb50b1c938afb48713e0a87',
  },
  {
    id: 'late-payment-act-2002',
    title: 'Act of 2 August 2002 on late payment in commercial transactions',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2002/08/02/2002009716/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'ee646692b0434de3609d8776bc9fbf83bf16b9799e3c93d0b5d250df703ca16b',
  },
  {
    id: 'programme-act-2023-12-22',
    title:
      'Programme Act of 22 December 2023, Title 5 Chapter 1 inserts the RSVZ withholding (art. 15/1 RD no. 38)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2023/12/22/2023048600/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'b3275b0687cd1aa0164ca6aef08da9c0d7d35b758fea35a5a838fd95769d95e6',
  },
  {
    id: 'royal-decree-2024-07-17',
    title:
      'Royal decree of 17 July 2024 on paying, assigning and refunding the RSVZ withholding (arts. 53bis/1-53bis/5 RD 19 December 1967)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/07/17/2024203814/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'd117f5639e4086e63b30f95617c7f4d386ee3b499604aab7844b9032e955bb5b',
  },
  {
    id: 'fod-withholding-summary',
    title: 'FOD Financiën: summary of the tax withholding (guidance, not law)',
    url: 'https://financien.belgium.be/nl/ondernemingen/inhoudingsplicht/samenvatting',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    sha256: 'eed77adec665663f3bcef33739758a9ef1b4d5ea3f9d0246c1b356f79ffd0389',
  },
  {
    id: 'fod-withholding-construction',
    title: 'FOD Financiën: tax withholding in the construction sector (guidance, not law)',
    url: 'https://financien.belgium.be/nl/ondernemingen/inhoudingsplicht/samenvatting/bouwsector',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    sha256: 'a9d6f86a1565b1a7491ff5622ba9bb0541d3ccb1c953f88844295ca28d134549',
  },
  {
    id: 'royal-decree-1974-04-18',
    title:
      'Royal decree of 18 April 1974 executing the Act of 4 January 1974 on public holidays (art. 1: the ten holidays)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1974/04/18/1974041801/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '98784cc59c8c49039e5fafa07a6aa667d15148b061b1d2cf15da4ecc732b4598',
  },
  {
    id: 'programme-act-2022-12-26',
    title:
      'Programme Act (I) of 26 December 2022, Title 4 Chapter 1: presence registration for maintenance and cleaning activities',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2022/12/26/2022043127/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '2ac14017f09ec9f1ded80679980e483f376a8fcc1d48c6230817603fc100f0ee',
  },
  {
    id: 'temporary-work-act-1987',
    title:
      'Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1987/07/24/1987012597/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323',
  },
  {
    id: 'programme-act-2006-12-27',
    title:
      'Programme Act (I) of 27 December 2006, consolidated, including the Limosa prior notice of posting',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2006/12/27/2006021362/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5',
  },
  {
    id: 'dimona-royal-decree-2002',
    title:
      'Royal decree of 5 November 2002 introducing the immediate declaration of employment (Dimona)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2002/11/05/2002022901/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32',
  },
  {
    id: 'royal-decree-2025-01-07',
    title:
      'Royal decree of 7 January 2025: sections 2 to 4 of chapter 11 and art. 178 of the Act of 15 May 2024 in force on 1 January 2025',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/01/07/2024206073/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'ddb910d0d21f2bea15e4111969ba3c8ec11ae29204e0adacd611c06093f86253',
  },
  {
    id: 'gdpr-2016-679',
    title: 'Regulation (EU) 2016/679, General Data Protection Regulation, Dutch text',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:32016R0679',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '6d6a0dd308f05ed0b4659d759e115d57bb20ae4cc0a4dff58863435921b3976f',
  },
  {
    id: 'regulation-883-2004',
    title:
      'Regulation (EC) No 883/2004 on the coordination of social security systems, consolidated to 31 July 2019, Dutch text (arts. 12-13: posting, work in several states)',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02004R0883-20190731',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '3c71cc70e4ded87d66c257f1f4aa4ae62fb76d2fe2bc606638e831b623bc5efb',
  },
  {
    id: 'regulation-987-2009',
    title:
      'Regulation (EC) No 987/2009 implementing Regulation 883/2004, Dutch text (arts. 15-19: applicable legislation, A1)',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:32009R0987',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '92c6308bba4d9fe5c5cc65bc6d234afdbc9a5153da4a90e64ae49d066037f839',
  },
  {
    id: 'regulation-883-2004-consolidated-2026-11-01',
    title:
      'Regulation (EC) No 883/2004 on the coordination of social security systems, consolidated to 1 November 2026 (version 009.001, amendments M1 to M10, M10 being Regulation (EU) 2026/2359), Dutch text; EUR-Lex consolidation, for information only ("dient louter ter informatie en is juridisch niet bindend"); only the Official Journal texts are authentic; prints the wording of Regulation (EU) 2026/2359 that applies only from 2 November 2028 (art. 91 of Regulation 883/2004 and art. 97 of Regulation 987/2009 as inserted by it), so read it with the transitional rules',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02004R0883-20261101',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '46382adbd8a6753199935856ceb2818d619881371591caf944c60da56d87b72f',
  },
  {
    id: 'regulation-987-2009-consolidated-2026-11-01',
    title:
      'Regulation (EC) No 987/2009 implementing Regulation 883/2004, consolidated to 1 November 2026 (version 008.001, M7 being Regulation (EU) 2026/2359), Dutch text; EUR-Lex consolidation, for information only ("dient louter ter informatie en is juridisch niet bindend"); only the Official Journal texts are authentic; prints the wording of Regulation (EU) 2026/2359 that applies only from 2 November 2028 (art. 91 of Regulation 883/2004 and art. 97 of Regulation 987/2009 as inserted by it), so read it with the transitional rules',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02009R0987-20261101',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f3516640fed95b60b57bb14d763dc4479db5a1230678694a38157a08b6b1e561',
  },
  {
    id: 'regulation-987-2009-consolidated-2018-01-01',
    title:
      'Regulation (EC) No 987/2009 implementing Regulation 883/2004, consolidated to 1 January 2018 (version 007.001; EUR-Lex lists no consolidation between it and 1 November 2026), Dutch text; the wording of arts. 14 to 16 before Regulation (EU) 2026/2359; EUR-Lex consolidation, for information only ("dient louter ter informatie en is juridisch niet bindend"); only the Official Journal texts are authentic',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02009R0987-20180101',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ae94964ccf38917ccfe82e240b2ccca1eabc1154483666b25e18dfce67fbb361',
  },
  {
    id: 'regulation-2026-2359',
    title:
      'Regulation (EU) 2026/2359 of 7 October 2026 amending Regulations (EC) No 883/2004 and No 987/2009 (Official Journal of 27 October 2026), Dutch text as published; art. 3 sets entry into force and the provisions that apply only from 2 November 2028',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:32026R2359',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c82deedf808d2b1e3257637da976de2d1facfb1be5743556bc027159698573a6',
  },
  {
    id: 'eea-joint-committee-decision-76-2011',
    title:
      'EEA Joint Committee Decision No 76/2011 of 1 July 2011 amending Annex VI (social security) and Protocol 37 to the EEA Agreement (OJ L 262, 6 October 2011, p. 33): takes Regulations 883/2004, 987/2009 and 988/2009 into the EEA Agreement; Dutch text as published',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:22011D0076',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a83b4300c06bedcfc0888a0b9e0cfc14cfcd690089fb44c19d169ed31e38f67b',
  },
  {
    id: 'eu-switzerland-joint-committee-decision-1-2012',
    title:
      'Decision No 1/2012 of the EU-Switzerland Joint Committee of 31 March 2012 replacing Annex II (coordination of social security schemes) to the Agreement on the free movement of persons (2012/195/EU, OJ L 103, 13 April 2012, p. 51); in force the day after adoption (art. 3); Dutch text as published',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:22012D0195',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'fbd2f1ebc3ce34575b4d1abd9c6768045b4d9b0620df2ec3b6d4387307ca0a88',
  },
  {
    id: 'eu-switzerland-free-movement-agreement-consolidated-2021-01-01',
    title:
      'Agreement between the European Community and its Member States and the Swiss Confederation on the free movement of persons, consolidated to 1 January 2021, Dutch text; Annex II, part A lists Regulations 883/2004 and 987/2009 as amended up to Regulation (EU) No 517/2013; EUR-Lex consolidation, for information only ("dient louter ter informatie en is juridisch niet bindend"); only the Official Journal texts are authentic',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02002A0430(01)-20210101',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '53b0e1a8509e31f18d1e949e2b5edced00ed19e854325d36083dd3ed601e016d',
  },
  {
    id: 'eu-uk-trade-cooperation-agreement-consolidated-2025-01-04',
    title:
      'EU-UK Trade and Cooperation Agreement, consolidated to 4 January 2025, Dutch text, whole (11 MB), including the Protocol on social security coordination: art. SSC.11 (postings up to 24 months) and Annex SSC-8 (Belgium in category A); EUR-Lex consolidation, for information only ("dient louter ter informatie en is juridisch niet bindend"); only the Official Journal texts are authentic; a later consolidation of 1 January 2027 exists and was not checked',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02021A0430(01)-20250104',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4ff076f13a5a4428d89b6b1e2e9b743c23b07b6470da65e60d35b1accdab2516',
  },
  {
    id: 'posting-directive-96-71-consolidated-2020',
    title:
      'Directive 96/71/EC on the posting of workers in the framework of the provision of services, consolidated to 30 July 2020, Dutch text; art. 3(2) and the annex listing the construction activities; EUR-Lex consolidation, for information only ("dient louter ter informatie en is juridisch niet bindend")',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:01996L0071-20200730',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3f0cb103c995b14df32296694d63ea9f18642686a302e903c7b202b0b1c1a65d',
  },
  {
    id: 'royal-decree-2023-04-07',
    title:
      'Royal decree of 7 April 2023 on basic safety training for temporary or mobile construction sites, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2023/04/07/2023201732/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '596d185d4d3c14fd555540f1a71a0e05e7f06474e496d6fb4914286b5649d948',
  },
  {
    id: 'foreign-workers-act-1999',
    title:
      'Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (repealed in part by the regions)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1999/04/30/1999012338/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'e769f178cecb6ee65e09d1e941459fcc1a13f6525e073a7c15950e9a1ebf3189',
  },
  {
    id: 'breyne-act-1971',
    title:
      'Act of 9 July 1971 on house building and the sale of dwellings to be built or under construction (Breyne Act), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1971/07/09/1971070904/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'c0272ae829b56724d0b0863b4f86bb2d5435698a8798906707bf101db07142c9',
  },
  {
    id: 'employment-contracts-act-1978',
    title:
      'Act of 3 July 1978 on employment contracts, Justel consolidated text (art. 50: bad weather)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1978/07/03/1978070303/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4',
  },
  {
    id: 'economic-law-code-2013',
    title:
      'Code of Economic Law of 28 February 2013, Justel consolidated text (art. III.86: keeping of books and records)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2013/02/28/2013A11134/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349',
  },
  {
    id: 'pc124-cao-2022-02-10-rest-days',
    title:
      'PC 124 collective agreement of 10 February 2022 on reduction of working time, 6 rest days a year 2023-2026 (172954/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2022-002443.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    sha256: '58b9889acde3efab1e41b8a1f51ef4d8f8787b77e8cf46fdb48f41d7f00778aa',
  },
  {
    id: 'pc124-cao-2011-02-10-post-traumatic-support',
    title:
      'PC 124 collective agreement of 10 February 2011 on accidents that may give rise to post-traumatic support (103472/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2011-000967.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '6d1b83b099506bb201ae419cfc4c9c80c9a0516bb26890bfd2bfac83496f6a82',
  },
  {
    id: 'pc124-cao-2014-09-11-construbadge',
    title:
      'PC 124 collective agreement of 11 September 2014 on delivery and financing of the ConstruBadge identification means (123591/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2014-010303.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '5459060ac4924e427a8a06e6a6199d865749f24495ebfd64c378027a1973b075',
  },
  {
    id: 'pc124-cao-2014-12-04-union-delegation',
    title:
      'PC 124 collective agreement of 4 December 2014 on the statute of the union delegation (125600/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2014-012631.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'e8b33703917e321665fdb78814027365784664c6a7f087456da58809e1b6ccb4',
  },
  {
    id: 'pc124-cao-2015-11-19-union-delegation',
    title:
      'PC 124 collective agreement of 19 November 2015 on the statute of the union delegation (131215/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2015-012400.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '7b68855cc2c51931ef22fe5ec1c41f71071f4cdb7e781547f767681992cf9abe',
  },
  {
    id: 'pc124-cao-2016-03-10-humanisation-of-work',
    title: 'PC 124 collective agreement of 10 March 2016 on humanisation of work (133006/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2016-004086.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '88a961648bcad63ccf66113d7d7fb417fdc7e88833379f82b002b6e5fde38731',
  },
  {
    id: 'pc124-cao-2017-11-09-humanisation-of-work-amendment',
    title:
      'PC 124 collective agreement of 9 November 2017 amending the agreement of 10 March 2016 on humanisation of work (142851/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2017-014293.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'c3dc25bcd8f3070005193ee59bf9e95a3f3ae7628426d1cff1d1f6d48d6d0db2',
  },
  {
    id: 'pc124-cao-2019-09-30-site-communication',
    title:
      'PC 124 collective agreement of 30 September 2019 on communication on the construction site (155208/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2019-013511.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '06563e622a825ce278b184a879c4e46eabf43fed1d3a40e5fd55419dbba75d43',
  },
  {
    id: 'pc124-cao-2022-11-17-training-plans',
    title:
      'PC 124 collective agreement of 17 November 2022 on training plans under the Act of 3 October 2022 on various labour provisions (176761/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2022-014520.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'fc3c14d6a87a10a6a0eb7cfa4d88e3b9d6a683bf63feed31e9e65f42c3c8fd6b',
  },
  {
    id: 'pc124-cao-2023-01-12-pension-organiser-statutes',
    title:
      'PC 124 collective agreement of 12 January 2023 on the statutes of the multi-sector organiser of the sector supplementary pension schemes (178049/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-000431.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '05757a1b432502452ce8b2902641d59494ee5fb8c927ed34d7a0b08de4e3cd11',
  },
  {
    id: 'pc124-cao-2023-01-12-pension-solidarity-regulations',
    title:
      'PC 124 collective agreement of 12 January 2023 on the pension regulation and the solidarity regulation (178050/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-000432.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '92b40122cfd95d8923e003becbc3234b6b0b1240fa919afab6c2aacb4089d97e',
  },
  {
    id: 'pc124-cao-2023-04-20-incapacity-wage-equalisation',
    title:
      'PC 124 collective agreement of 20 April 2023 on equalisation for some employers of the amounts owed to workers in incapacity from illness or an ordinary accident (179607/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-008790.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '39165550bbcbdd8df0b056ea57f48689d082ae51956780146bd989a61a377186',
  },
  {
    id: 'pc124-cao-2023-04-20-pension-regulation-amendment',
    title:
      'PC 124 collective agreement of 20 April 2023 amending the pension regulation (179608/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-008791.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'c65f57cedabbff3fdeff357e38f4f4bad34e8704ffb496de8f271113004095f8',
  },
  {
    id: 'pc124-cao-2023-06-26-wage-scales',
    title: 'PC 124 collective agreement of 26 June 2023 on sector wage scales (181685/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-011887.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'ac28650fc812f24d819a6e8164286caf7ba7f814646940d9116e416d9cb509b4',
  },
  {
    id: 'pc124-cao-2023-06-26-time-credit-motive',
    title:
      'PC 124 collective agreement of 26 June 2023 on time credit with a reason (181695/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-011869.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '64d21544e65ce6b2c5769f76fcafc8eb49e27f68ac4264890ec1412ed4cdd581',
  },
  {
    id: 'pc124-cao-2023-06-26-seniority-leave',
    title: 'PC 124 collective agreement of 26 June 2023 on seniority leave (181714/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-011898.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'ea08ea36338f11bab92040c0a5bd20951182ffc7a6e3a325ff31e42d4f715aad',
  },
  {
    id: 'pc124-cao-2023-10-12-adapted-availability-exemption',
    title:
      'PC 124 collective agreement of 12 October 2023 on exemption from the duty of adapted availability 2025-2026 (183494/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-014158.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '8b26e637c69ced58be3217903f0a7427112b87195a29de8369cfd17429bffff0',
  },
  {
    id: 'pc124-cao-2023-09-14-promotion-allowance',
    title:
      'PC 124 collective agreement of 14 September 2023 on a promotion allowance for the construction industry (183495/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-014161.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '313dcc3d786b7eb5c6d677a8101794ca75f7d3fa8feba430293ac921e6688e4e',
  },
  {
    id: 'pc124-cao-2023-09-14-sector-outplacement',
    title:
      'PC 124 collective agreement of 14 September 2023 on sector outplacement (183902/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-014164.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '562490e68436442a1187b0916fd56fb8bbed435cfc9c5b979f314cf8acb3a38b',
  },
  {
    id: 'pc124-cao-2024-11-14-pension-transition-amendment',
    title:
      'PC 124 collective agreement of 14 November 2024 amending the agreement of 16 November 2006 on a transitional pension scheme for construction workers (190882/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2024-014410.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '8a12bd37105eb3fd6319f6f8717f64bbb2a51a93b9dd448a1ad7721cd678ea85',
  },
  {
    id: 'pc124-cao-2025-04-24-programme-act-2021-art-147',
    title:
      'PC 124 collective agreement of 24 April 2025 implementing art. 147 of the Programme Act of 27 December 2021 (193282/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2025-009000.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '86f8fd49ba761b6f1754364fcd89859b51644e584c58e4da28ef3d0c1202b340',
  },
  {
    id: 'pc124-cao-2025-11-13-constructiv-quarterly-contribution',
    title:
      'PC 124 collective agreement of 13 November 2025 on the quarterly lump-sum contribution to the Constructiv subsistence fund (196608/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2025-014209.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '2c18f2f3c306084b52cadc1c00a899d89c4fdbffb6c9d898d793a6c849057883',
  },
  {
    id: 'pc124-cao-2025-11-27-pension-solidarity-regulations-coordination',
    title:
      'PC 124 collective agreement of 27 November 2025 amending and coordinating the pension and solidarity regulations (196685/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2025-014491.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'd7636f3b0265472995ce0a6b34fc2fa7583316ea05d1e40063519e0c8a0f1382',
  },
  {
    id: 'pc124-cao-2025-12-11-sector-agreement-extension',
    title:
      'PC 124 collective agreement of 11 December 2025 extending certain agreements made under the sector agreement 2023-2024 (197114/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2025-015142.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '931b07ce0bfa4ce50ec8737e3b8ab819db541f1203914f914eeaab1f2ea88e7f',
  },
  {
    id: 'pc124-cao-2025-12-11-social-peace-extension',
    title:
      'PC 124 collective agreement of 11 December 2025 extending the agreement of 26 June 2023 on social peace (197115/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2025-015149.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '57bff95061dc012106af069945c0807cd4c2bcb56f6cb30abf6eb7f70d9302fe',
  },
  {
    id: 'pc124-cao-2025-12-18-landing-jobs',
    title: 'PC 124 collective agreement of 18 December 2025 on landing jobs (197116/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2025-015160.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '8af39337c53c05698932216481f399f6ccda7f6ba92a62c0be2a700bf1e4afc9',
  },
  {
    id: 'pc124-cao-2005-06-02-seniority-bonus-binding-royal-decree-2006-07-12',
    title:
      'Royal decree of 12 July 2006 making binding the PC 124 agreement of 2 June 2005 on the seniority bonus (75641/CO/124), Gazette of 18 September 2006 (numac 2006012256, excerpt: PDF pages 23 to 24)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2006/09/18_2.pdf#Page23',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '78419cdfb3347b92a5feea1b1c63a7f2609654cda920c5c1110a6c6792e4e163',
      pages: '23-24',
    },
    ext: 'pdf',
    sha256: '6c7cad5578658d6386aa715b48d321f8d14560553f41856e27852000f915a621',
  },
  {
    id: 'pc124-cao-2005-06-24-subsistence-security-schemes-binding-royal-decree-2006-08-05',
    title:
      'Royal decree of 5 August 2006 making binding the PC 124 agreement of 24 June 2005 on subsistence security schemes (76252/CO/124), Gazette of 23 October 2006 (numac 2006202506, excerpt: PDF pages 24 to 27)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2006/10/23_1.pdf#Page24',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '76b49a8c062ae666bb6753fc70d22e176f2e7d5d78d75973a112f7b171e8d229',
      pages: '24-27',
    },
    ext: 'pdf',
    sha256: '6bf2be5399124ef3c22957b29b5e1eb058633ffea114208d2c94c9532b308dd1',
  },
  {
    id: 'pc124-cao-2005-11-10-union-delegation-binding-royal-decree-2007-01-12',
    title:
      'Royal decree of 12 January 2007 making binding the PC 124 agreement of 10 November 2005 on the statute of the union delegation (77421/CO/124), Gazette of 16 February 2007 (numac 2007200043, excerpt: PDF pages 36 to 38)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2007/02/16_1.pdf#Page36',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'de45d8161d3fac94ee5915d8a71966596322851a31a1f2f0779f7a117631a4ea',
      pages: '36-38',
    },
    ext: 'pdf',
    sha256: '449e97302a99a5a82f1c99086f207a52238f4410226e09dac6fbe139a6bbb8cc',
  },
  {
    id: 'pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05',
    title:
      'Royal decree of 5 August 2006 making binding the PC 124 agreement of 9 February 2006 setting the employer contribution to the subsistence security fund (78902/CO/124), Gazette of 18 September 2006 (numac 2006202463, excerpt: PDF pages 28 to 30)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2006/09/18_2.pdf#Page28',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '78419cdfb3347b92a5feea1b1c63a7f2609654cda920c5c1110a6c6792e4e163',
      pages: '28-30',
    },
    ext: 'pdf',
    sha256: '65e60b3284a39d94ac4312c14afa668404b63c241e9188d3953ff457ed6e5838',
  },
  {
    id: 'pc124-cao-2006-11-16-pension-transition-binding-royal-decree-2008-06-02',
    title:
      'Royal decree of 2 June 2008 making binding the PC 124 agreement of 16 November 2006 on a transitional pension scheme (81511/CO/124), Gazette of 13 August 2008 (numac 2008012733, excerpt: PDF pages 113 to 117)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2008/08/13_1.pdf#Page113',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '769efcf60b07d6a78990ccba8ac60422e81705ba52039319eb05c560a7a9b425',
      pages: '113-117',
    },
    ext: 'pdf',
    sha256: '90f473edfdf4d08ce7bbbc38e592f41b165d9014258f07891da2a03a71217709',
  },
  {
    id: 'pc124-cao-2006-11-16-pension-fund-founding-binding-royal-decree-2007-06-13',
    title:
      'Royal decree of 13 June 2007 making binding the PC 124 agreement of 16 November 2006 founding the subsistence security fund for the supplementary pensions of construction workers (81548/CO/124), Gazette of 9 July 2007 (numac 2007201947, excerpt: PDF pages 37 to 40)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2007/07/09_1.pdf#Page37',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'c1b0b0a1e96631a44e8a459445ec5cbe07b56a43b4f4c0e2ae52571ce1f63949',
      pages: '37-40',
    },
    ext: 'pdf',
    sha256: '7c9d75f8af4ee4553a399cce98ef3ce34c5a26d254b8edbf33e84212f49e1bfc',
  },
  {
    id: 'pc124-cao-2006-11-16-sector-pension-scheme-binding-royal-decree-2009-03-09',
    title:
      'Royal decree of 9 March 2009 making binding the PC 124 agreement of 16 November 2006 introducing a social sector pension scheme (81550/CO/124), Gazette of 17 April 2009 (numac 2009012101, excerpt: PDF pages 11 to 38)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2009/04/17_2.pdf#Page11',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '322f1fb9b139ed8a1f90dbeb65704677dd956b906ca7cbc25b41cd2dcb4818e8',
      pages: '11-38',
    },
    ext: 'pdf',
    sha256: '3e9a15b6c0c1b72e31580e67ce78643c0b5814bb5852b86e6c17ecbef45f4427',
  },
  {
    id: 'pc124-cao-2007-06-21-union-delegation-binding-royal-decree-2008-03-17',
    title:
      'Royal decree of 17 March 2008 making binding the PC 124 agreement of 21 June 2007 on the statute of the union delegation (85053/CO/124), Gazette of 25 April 2008 (numac 2008012402, excerpt: PDF pages 26 to 27)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2008/04/25_2.pdf#Page26',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '820d1bede16b3e6730acf55d7ca025e1104375d2f3bc0ddbcc4ef7cfd2bdb64e',
      pages: '26-27',
    },
    ext: 'pdf',
    sha256: '4125946c23f76245b020e7c813ba9ae0f16a1118a962bb0d38aa64f026c8bcd0',
  },
  {
    id: 'pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24',
    title:
      'Royal decree of 24 October 2008 making binding the PC 124 agreement of 10 April 2008 paying the wage for the public holidays of 1 January and Christmas (87941/CO/124), Gazette of 28 January 2009 (numac 2008013486, excerpt: PDF pages 28)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2009/01/28_2.pdf#Page28',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'c42f0d827b36cabd3b45f6c5773e781ae0a96390555349f934a3b51ba64f9061',
      pages: '28',
    },
    ext: 'pdf',
    sha256: 'e06d2a5af351d862d34a3df716ada19fe93228ea180bff9a33220593284319cb',
  },
  {
    id: 'pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28',
    title:
      'Royal decree of 28 April 2010 making binding the PC 124 agreement of 14 May 2009 on the pay of workers under part-time compulsory education (93292/CO/124), Gazette of 16 June 2010 (numac 2010012126, excerpt: PDF pages 40 to 41)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2010/06/16_1.pdf#Page40',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '22bfa9044aba40e0f620eed9bf303d2353672ed8d2deedc0e6fd33a989b2df43',
      pages: '40-41',
    },
    ext: 'pdf',
    sha256: 'cea074139bed8f41fca4b394bed44fe9200ffa4509829ca6d33bb61c6d4f39ca',
  },
  {
    id: 'pc124-cao-2009-05-14-work-clothes-cleaning-binding-royal-decree-2010-04-19',
    title:
      'Royal decree of 19 April 2010 making binding the PC 124 agreement of 14 May 2009 on cleaning and maintenance of work clothes (93293/CO/124), Gazette of 7 July 2010 (numac 2010201964, excerpt: PDF pages 25 to 26)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2010/07/07_2.pdf#Page25',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '3e87e0aafa6b49dbcef99e2bfbb7b52ab11baac855d29a383d40f55f9f313b4b',
      pages: '25-26',
    },
    ext: 'pdf',
    sha256: '2016d945ddc8c7dc7fe6d8654b1ff700111d625219d6eb9d2f7d9422ff8bb968',
  },
  {
    id: 'pc124-cao-2009-05-14-sector-pension-scheme-amendment-binding-royal-decree-2010-04-28',
    title:
      'Royal decree of 28 April 2010 making binding the PC 124 agreement of 14 May 2009 amending the social sector pension scheme of 16 November 2006 (81511/CO/124) (93300/CO/124), Gazette of 29 July 2010 (numac 2010202163, excerpt: PDF pages 8 to 9)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2010/07/29_2.pdf#Page8',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '769efcf60b07d6a78990ccba8ac60422e81705ba52039319eb05c560a7a9b425',
      pages: '8-9',
    },
    ext: 'pdf',
    sha256: '90f473edfdf4d08ce7bbbc38e592f41b165d9014258f07891da2a03a71217709',
  },
  {
    id: 'pc124-cao-2009-11-06-union-delegation-binding-royal-decree-2010-06-13',
    title:
      'Royal decree of 13 June 2010 making binding the PC 124 agreement of 6 November 2009 on the statute of the union delegation (96382/CO/124), Gazette of 26 August 2010 (numac 2010202883, excerpt: PDF pages 9 to 10)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2010/08/26_1.pdf#Page9',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'd0aecfd733523237929b6fa35710af940ba9ed331ecf749c66362470176ce2bf',
      pages: '9-10',
    },
    ext: 'pdf',
    sha256: 'cf6f1aa3877645a623acf133d0d024296b21cc2cab403126650892761095c823',
  },
  {
    id: 'pc124-cao-2009-12-03-sector-pension-scheme-binding-royal-decree-2010-12-06',
    title:
      'Royal decree of 6 December 2010 making binding the PC 124 agreement of 3 December 2009 on the social sector pension scheme (97008/CO/124), Gazette of 23 December 2010 (numac 2010012332, excerpt: PDF pages 45 to 66)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2010/12/23_1.pdf#Page45',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '71544b89b8034a6052742dd38bdb26cf7d3a2c842b356a6df0927a97b75b777e',
      pages: '45-66',
    },
    ext: 'pdf',
    sha256: '7282136ab28bf3a57e823f134e741689e9fac974a122c2f06f458fb25eb5faef',
  },
  {
    id: 'pc124-cao-2009-12-17-medical-plan-binding-royal-decree-2010-07-09',
    title:
      'Royal decree of 9 July 2010 making binding the PC 124 agreement of 17 December 2009 on the medical plan (97027/CO/124), Gazette of 1 September 2010 (numac 2010203466, excerpt: PDF pages 2 to 4)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2010/09/01_2.pdf#Page2',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '69717bd655d52975821b6376795e85debbd2a061642cd4d07ab703e9af7eb205',
      pages: '2-4',
    },
    ext: 'pdf',
    sha256: 'a2087eaf2b17ecfc42eba784f34dd50d2c740a00099e10045f38c1aaf6550574',
  },
  {
    id: 'pc124-cao-2010-01-21-fbz-contribution-binding-royal-decree-2010-07-30',
    title:
      'Royal decree of 30 July 2010 making binding the PC 124 agreement of 21 January 2010 setting the employer contribution to the subsistence security fund (98659/CO/124), Gazette of 7 October 2010 (numac 2010203904, excerpt: PDF pages 28 to 29)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2010/10/07_2.pdf#Page28',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '8e47c9f26674bd6c648f7374d5ac1dbbb779426335d3a727ef39eb776270287a',
      pages: '28-29',
    },
    ext: 'pdf',
    sha256: '2cada88888a16db48f0168c1ce36e8f5e0e9d5cbc081d69552edeb5fa21214f9',
  },
  {
    id: 'pc124-cao-2010-11-18-hospitalisation-insurance-binding-royal-decree-2011-06-19',
    title:
      'Royal decree of 19 June 2011 making binding the PC 124 agreement of 18 November 2010 on hospitalisation insurance (102745/CO/124), Gazette of 11 August 2011 (numac 2011012037, excerpt: PDF pages 51 to 61)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2011/08/11_1.pdf#Page51',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'eb24a2c17751bba7ac0906e9ab81d02429c5ad3425c1bd91452f99b19b2f69aa',
      pages: '51-61',
    },
    ext: 'pdf',
    sha256: '6af5d48c87a8c8f463bc24a312769945a03aea96644541da6d247e232bf7047a',
  },
  {
    id: 'pc124-cao-2010-11-18-medical-plan-binding-royal-decree-2011-06-20',
    title:
      'Royal decree of 20 June 2011 making binding the PC 124 agreement of 18 November 2010 on the medical plan (102843/CO/124), Gazette of 4 August 2011 (numac 2011202730, excerpt: PDF pages 21 to 22)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2011/08/04_1.pdf#Page21',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '41ed36c64748317ef9a3b7fd5b88699da20177f9b3c1b2f9eb42f836db97e924',
      pages: '21-22',
    },
    ext: 'pdf',
    sha256: 'ad08c8d4dba81410fa6bf116924d4ec9e1162b2aa2cbe5bdb908451c86115413',
  },
  {
    id: 'pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10',
    title:
      'Royal decree of 10 October 2012 making binding the PC 124 agreement of 1 July 2011 on the organisation of working time (104948/CO/124), Gazette of 13 November 2012 (numac 2012205614, excerpt: PDF pages 35 to 37)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2012/11/13_1.pdf#Page35',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'faebbf607ba41df6113930bce0a9ca1b5f7bc95b9248af7395da4c00ae190705',
      pages: '35-37',
    },
    ext: 'pdf',
    sha256: 'f05685c301325f3a7a33b88fe3f380e59b0df2103c72a180ff0b021b950e6d11',
  },
  {
    id: 'pc124-cao-2011-08-18-sector-pension-scheme-amendment-binding-royal-decree-2012-03-13',
    title:
      'Royal decree of 13 March 2012 making binding the PC 124 agreement of 18 August 2011 amending the agreement of 16 November 2006 introducing a social sector pension scheme (105880/CO/124), Gazette of 4 July 2012 (numac 2012012005, excerpt: PDF pages 28 to 30)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2012/07/04_1.pdf#Page28',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '83824fc69319e3a0830e5539a459bb23d886716115da88e56975097f6763b8f0',
      pages: '28-30',
    },
    ext: 'pdf',
    sha256: '610c40cc30dea9acff92d3a81988c04671a8aeb28b26f5e4f6bf5de0a948a813',
  },
  {
    id: 'pc124-cao-2012-04-12-hospitalisation-insurance-binding-royal-decree-2013-06-10',
    title:
      'Royal decree of 10 June 2013 making binding the PC 124 agreement of 12 April 2012 on hospitalisation insurance (110876/CO/124), Gazette of 9 October 2013 (numac 2013012189, excerpt: PDF pages 25 to 34)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2013/10/09_1.pdf#Page25',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '231f218a150c105726b1f9898d01e83fd5dd1120a40c2a36c86780dd7b542c46',
      pages: '25-34',
    },
    ext: 'pdf',
    sha256: 'f3440cf0fac96241da46576129112e026b27458ca39f9a99aba3509ee063b0a5',
  },
  {
    id: 'pc124-cao-2013-06-13-dredging-seafarers-binding-royal-decree-2014-02-21',
    title:
      'Royal decree of 21 February 2014 making binding the PC 124 agreement of 13 June 2013 on setting, under the Maritime Labour Convention of 23 February 2006, additional rules for open-ended contracts of seafarers on seagoing ships (116028/CO/124), Gazette of 5 August 2014 (numac 2014012001, excerpt: PDF pages 33 to 41)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2014/08/05_1.pdf#Page33',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '078c5dd401fb84eb20746608334aaa32013a266b81660156bb4ab71710efb36a',
      pages: '33-41',
    },
    ext: 'pdf',
    sha256: '399d6156825c88bf6ef9c767300620c5d695eb15780d188c205daa3f3d4662a4',
  },
  {
    id: 'pc124-cao-2014-04-17-pension-regulation-art-6-4-binding-royal-decree-2015-01-08',
    title:
      'Royal decree of 8 January 2015 making binding the PC 124 agreement of 17 April 2014 amending art. 6.4 of the pension regulation (122094/CO/124), Gazette of 18 February 2015 (numac 2015012003, excerpt: PDF pages 109 to 111)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2015/02/18_2.pdf#Page109',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'b77ee4f12d05d94f16b5091a65e93f55e8978add641e63b9f7646a91a2310aa9',
      pages: '109-111',
    },
    ext: 'pdf',
    sha256: 'f780d6fefff2adcf6c139a5e931c9aeafdfcd4c07954c829340de171a7186451',
  },
  {
    id: 'pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08',
    title:
      'Royal decree of 8 January 2017 making binding the PC 124 agreement of 10 December 2015 on time credit (132264/CO/124), Gazette of 20 February 2017 (numac 2016205433, excerpt: PDF pages 106 to 107)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2017/02/20_2.pdf#Page106',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '1ed70fe058eff773b17ba82723d7c550e4576f53e928af12283b39490681f164',
      pages: '106-107',
    },
    ext: 'pdf',
    sha256: '306f9ea46a47afd743eb924cf6c1656d86d55d597226c00b7fbb251288d10b84',
  },
  {
    id: 'pc124-cao-2015-12-10-pension-solidarity-regulations-coordination-binding-royal-decree-2017-03-07',
    title:
      'Royal decree of 7 March 2017 making binding the PC 124 agreement of 10 December 2015 amending and coordinating the pension and solidarity regulations (132267/CO/124), Gazette of 28 March 2017 (numac 2016012294, excerpt: PDF pages 8 to 31)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2017/03/28_1.pdf#Page8',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '8bc4657e5975f043c77393880df881c2650c79a39fa37f7a516e0bb91de60a83',
      pages: '8-31',
    },
    ext: 'pdf',
    sha256: '82b55ffe348bc6a8efab2879e0853977d171387bbcf20142bb0c18c3e7556b64',
  },
  {
    id: 'pc124-cao-2016-06-30-pension-transition-binding-royal-decree-2017-08-11',
    title:
      'Royal decree of 11 August 2017 making binding the PC 124 agreement of 30 June 2016 on a transitional pension scheme (134502/CO/124), Gazette of 7 September 2017 (numac 2017200630, excerpt: PDF pages 37 to 38)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2017/09/07_1.pdf#Page37',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '608da29bb50c8abeecc5c5c1e6a5377e18c4b33372571b90237a94b7842d9cf5',
      pages: '37-38',
    },
    ext: 'pdf',
    sha256: 'ee2dac564024b90de423243ecf311370f4c5efd5ad8bd776ede41248e8d9e207',
  },
  {
    id: 'pc124-cao-2016-06-30-fbz-lump-sum-contribution-binding-royal-decree-2017-02-16',
    title:
      'Royal decree of 16 February 2017 making binding the PC 124 agreement of 30 June 2016 setting the lump-sum employer contribution to the subsistence security fund and its quarterly amount (134505/CO/124), Gazette of 21 March 2017 (numac 2017010215, excerpt: PDF pages 31 to 32)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2017/03/21_1.pdf#Page31',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '8699b6ab795414f473c2cd433b0165bb235521625468ed94dbdf16e810a589b4',
      pages: '31-32',
    },
    ext: 'pdf',
    sha256: '2c58b676042e22480cfecb2933f3eea8c7c4b05eeb608489978d37665d4f6599',
  },
  {
    id: 'pc124-cao-2017-06-29-sector-pension-scheme-binding-royal-decree-2018-05-15',
    title:
      'Royal decree of 15 May 2018 making binding the PC 124 agreement of 29 June 2017 on the social sector pension scheme (140767/CO/124), Gazette of 6 June 2018 (numac 2018010927, excerpt: PDF pages 10 to 32)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2018/06/06_1.pdf#Page10',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '33efa6b4a49c5e53ffc4f238557dd11a61f31b8512162e24107149512a97cf30',
      pages: '10-32',
    },
    ext: 'pdf',
    sha256: 'fddf740ffbb028e7e0b3eb25685df8262c568a0b69b93f77a0fe8b30ea8a5019',
  },
  {
    id: 'pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27',
    title:
      'Royal decree of 27 June 2018 making binding the PC 124 agreement of 12 October 2017 amending the agreement of 3 June 2004 setting the quarterly lump-sum contribution to the subsistence security fund (142822/CO/124), Gazette of 27 July 2018 (numac 2018011541, excerpt: PDF pages 82 to 84)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2018/07/27_1.pdf#Page82',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '554f33badd6ce2c61c7d218de6acd3f750cc8a5eb417cf5e0a1bb0096bc6d6d8',
      pages: '82-84',
    },
    ext: 'pdf',
    sha256: '370eee73c67282b9e6987fd6d479fa0d66778c2daf913c99cf2c4d825e66b3f0',
  },
  {
    id: 'pc124-cao-2018-04-12-sector-pension-scheme-amendment-binding-royal-decree-2018-08-17',
    title:
      'Royal decree of 17 August 2018 making binding the PC 124 agreement of 12 April 2018 amending the sector pension scheme (146012/CO/124), Gazette of 5 September 2018 (numac 2018203633, excerpt: PDF pages 122 to 123)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2018/09/05_1.pdf#Page122',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'c907bb5e0897e2c7e6e0333a37d043d75f0286e4bfa26d7e060c5b219770f915',
      pages: '122-123',
    },
    ext: 'pdf',
    sha256: 'a8749f81a7ab157ad578000f6871879b4bf92621da892f94802ce34fdcdfe89a',
  },
  {
    id: 'pc124-cao-2019-02-14-sector-pension-scheme-binding-royal-decree-2019-08-17',
    title:
      'Royal decree of 17 August 2019 making binding the PC 124 agreement of 14 February 2019 on the social sector pension scheme (151100/CO/124), Gazette of 6 September 2019 (numac 2019012657, excerpt: PDF pages 97 to 125)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2019/09/06_1.pdf#Page97',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '7335862ec8b1afcf9a730c08313dd54064dc1a30c4661e356664cc231697b4a9',
      pages: '97-125',
    },
    ext: 'pdf',
    sha256: 'aabc85ea1c8acde8498cf6e24e640df573d3355759c1f1d8da0e3393f2d11f34',
  },
  {
    id: 'pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06',
    title:
      'Royal decree of 6 March 2020 making binding the PC 124 agreement of 30 September 2019 on various working conditions (costs of the code 95 professional competence training of drivers) (155211/CO/124), Gazette of 13 May 2020 (numac 2020200812, excerpt: PDF pages 88 to 89)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2020/05/13_1.pdf#Page88',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '92d21e58f0993d9a22f3c83880ea211e374cd05792377ec2719e2eade9c8479f',
      pages: '88-89',
    },
    ext: 'pdf',
    sha256: '2faac225122dc3d834945823c47912ca090ba04dd40fe415bb50334e6b52d8a6',
  },
  {
    id: 'pc124-cao-2019-09-30-union-premium-binding-royal-decree-2020-07-08',
    title:
      'Royal decree of 8 July 2020 making binding the PC 124 agreement of 30 September 2019 on the social benefit of the union premium (155212/CO/124), Gazette of 10 August 2020 (numac 2020202666, excerpt: PDF pages 64 to 66)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2020/08/10_1.pdf#Page64',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '4c296b057d9f6231d73b83e02665fa7fa15687d1440ddabff451f474bd83a2e2',
      pages: '64-66',
    },
    ext: 'pdf',
    sha256: 'fe189a235c09a7a455b72f6f86b4890115f923f9423649ae70dc3a069b4a20a3',
  },
  {
    id: 'pc124-cao-2020-12-10-solidarity-regulation-amendment-binding-royal-decree-2021-04-18',
    title:
      'Royal decree of 18 April 2021 making binding the PC 124 agreement of 10 December 2020 amending the solidarity regulation of the social sector pension scheme (162701/CO/124), Gazette of 10 May 2021 (numac 2021201369, excerpt: PDF pages 44 to 46)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2021/05/10_1.pdf#Page44',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '59b398fa25b2194d8abb4f593b2fc9e967e02b00cc5d5de9cc4212321d4e4977',
      pages: '44-46',
    },
    ext: 'pdf',
    sha256: 'f3331a0cd98eb08ff33f4ab98681ba7cf83180ef5881e24ec93ffe303260ebf3',
  },
  {
    id: 'pc124-cao-2021-12-16-maternity-protection-constructiv-allowance-binding-royal-decree-2022-10-14',
    title:
      'Royal decree of 14 October 2022 making binding the PC 124 agreement of 16 December 2021 on the Constructiv allowance during suspension of the contract for maternity protection (170938/CO/124), Gazette of 6 March 2023 (numac 2022204968, excerpt: PDF pages 24 to 25)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2023/03/06_1.pdf#Page24',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'ab479f58df42242037dccc95acfff19058d8b86ab2cfc1eb38fd188f73492de9',
      pages: '24-25',
    },
    ext: 'pdf',
    sha256: 'c65f75e0a7444f6f22d2b45d0b365eeb1dc4ce2573ef8c9f6efb35b1f1e81388',
  },
  {
    id: 'pc124-cao-2010-01-21-fbz-contribution',
    title:
      'PC 124 collective agreement of 21 January 2010 setting the employer contribution to the subsistence security fund (98659/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2010-000917.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '7a0f98989a0cd634adf7027e1bfd1c27451b9ce046836599bc74026f81bc494b',
  },
  {
    id: 'pc124-cao-2009-12-17-medical-plan',
    title: 'PC 124 collective agreement of 17 December 2009 on the medical plan (97027/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2009-011050.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '66c0bfc459d9af5d027a9719381c4599b5970b523c9457c8da7c0f888b2c6ded',
  },
  {
    id: 'pc124-cao-2009-12-03-sector-pension-scheme',
    title:
      'PC 124 collective agreement of 3 December 2009 on the social sector pension scheme (97008/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2009-010872.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'd04590ebb3c5d924abd6cc21e8bebb0ed86cf4b8b4d48567dc9dc8d2f3a8e237',
  },
  {
    id: 'pc124-cao-2009-11-06-union-delegation',
    title:
      'PC 124 collective agreement of 6 November 2009 on the statute of the union delegation (96382/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2009-010219.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '863c72232c5ea1f55e610e5f704105fdc46df1d83ad3d3f660d0a2d195462a8f',
  },
  {
    id: 'pc124-cao-2009-05-14-part-time-compulsory-education-pay',
    title:
      'PC 124 collective agreement of 14 May 2009 on the pay of workers under part-time compulsory education (93292/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2009-003936.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '922c7e5e249cc5588c32be74babf4097ce096f8a3828520e3388918ac7040d36',
  },
  {
    id: 'pc124-cao-2009-05-14-sector-pension-scheme-amendment',
    title:
      'PC 124 collective agreement of 14 May 2009 amending the social sector pension scheme of 16 November 2006 (81511/CO/124) (93300/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2009-003942.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '57947bd26631250747380f10eddfa48190ae8348d3d8a953431dae71ca71c2ca',
  },
  {
    id: 'pc124-cao-2009-05-14-work-clothes-cleaning',
    title:
      'PC 124 collective agreement of 14 May 2009 on cleaning and maintenance of work clothes (93293/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2009-003937.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'd2e15cfd0757fcc1b00b8148a22d2645bfdd684fb0b09c5e1dcd97734d3d3650',
  },
  {
    id: 'pc124-cao-2008-04-10-new-year-christmas-pay',
    title:
      'PC 124 collective agreement of 10 April 2008 paying the wage for the public holidays of 1 January and Christmas (87941/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2008-001752.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '60effa33779e692baf95f7723726a7a084f76b9d0dce6ae11cad965d472a9484',
  },
  {
    id: 'pc124-cao-2007-06-21-union-delegation',
    title:
      'PC 124 collective agreement of 21 June 2007 on the statute of the union delegation (85053/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2007-003348.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '754b131fc7e60a48a7c20543a124d051c69d8a3484b3a46af0b22f0fdb2bbfb6',
  },
  {
    id: 'pc124-cao-2006-11-16-pension-fund-founding',
    title:
      'PC 124 collective agreement of 16 November 2006 founding the subsistence security fund for the supplementary pensions of construction workers (81548/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2006-003661.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '4d9b850393cdcbe49a482d22bd36211ddea2163b0575b6b8fc8a97df1c47410a',
  },
  {
    id: 'pc124-cao-2006-11-16-sector-pension-scheme',
    title:
      'PC 124 collective agreement of 16 November 2006 introducing a social sector pension scheme (81550/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2006-003664.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'addec85a8de299d3c40145a79a8a3fe632608b134342c5f7f83b3930397cdb7d',
  },
  {
    id: 'pc124-cao-2006-11-16-pension-transition',
    title:
      'PC 124 collective agreement of 16 November 2006 on a transitional pension scheme (81511/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2006-003662.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'f5559f05aa1c48cb57285deab15e2975430525e13d8000c007334aa16c9af0d8',
  },
  {
    id: 'pc124-cao-2006-02-09-fbz-contribution',
    title:
      'PC 124 collective agreement of 9 February 2006 setting the employer contribution to the subsistence security fund (78902/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2006-000773.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '0cd127ce565797ad7cb28e98917ea3c7c369e00d168d15f04a5d4305f183882e',
  },
  {
    id: 'pc124-cao-2005-11-10-union-delegation',
    title:
      'PC 124 collective agreement of 10 November 2005 on the statute of the union delegation (77421/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2005-004422.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'eda313fcddc5f4db1db4071c82389fe51df810f7490832488455758c7b003def',
  },
  {
    id: 'pc124-cao-2005-06-24-subsistence-security-schemes',
    title:
      'PC 124 collective agreement of 24 June 2005 on subsistence security schemes (76252/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2005-002901.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'b93ace1946a03b7ea821eb74a55a646d78a969dce8699f992e04d0002e3c3e79',
  },
  {
    id: 'pc124-cao-2005-06-02-seniority-bonus',
    title: 'PC 124 collective agreement of 2 June 2005 on the seniority bonus (75641/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2005-002213.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'ca9d1e1669d89a4327aee60a3e19e64dd5406fc407a9a8fb0ead71c3dfd3c53a',
  },
  {
    id: 'pc124-cao-2014-06-12-staff-provision',
    title: 'PC 124 collective agreement of 12 June 2014 making staff available (123029/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2014-008256.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'd715b472542ef036f28586ea458677732e2317385fad5137590f7aa7969c1f97',
  },
  {
    id: 'pc124-cao-2014-06-12-employment-training-amendment',
    title:
      'PC 124 collective agreement of 12 June 2014 amending three agreements of 25 June 2009 on employment and training (123031/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2014-008257.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'c72c93d96de0aa5435ddcc7626ab6e4c729c6385e9bdeb24717bddc7aa8f5d4b',
  },
  {
    id: 'pc124-cao-2014-04-17-pension-regulation-art-6-4',
    title:
      'PC 124 collective agreement of 17 April 2014 amending art. 6.4 of the pension regulation (122094/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2014-005825.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '50bd07c3d974447d449f258e489f8c0fa97c4b06f72ef29c268712cdb158aaaa',
  },
  {
    id: 'pc124-cao-2013-06-13-dredging-seafarers',
    title:
      'PC 124 collective agreement of 13 June 2013 on setting, under the Maritime Labour Convention of 23 February 2006, additional rules for open-ended contracts of seafarers on seagoing ships (116028/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2013-007325.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '4b6fa4e5c20c5d764601d927bba415eb194c1c08f5ee897922f171fbc5d75cae',
  },
  {
    id: 'pc124-cao-2012-04-12-hospitalisation-insurance',
    title:
      'PC 124 collective agreement of 12 April 2012 on hospitalisation insurance (110876/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2012-003947.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '89062e407019f59ceb4b3a1147b90a8158248a0e9a6f268c73b9725f87dbc94e',
  },
  {
    id: 'pc124-cao-2011-08-18-sector-pension-scheme-amendment',
    title:
      'PC 124 collective agreement of 18 August 2011 amending the agreement of 16 November 2006 introducing a social sector pension scheme (105880/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2011-007417.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '9e7b8afaf2870056db84e97ddf4b6f5dcd3b7595f80a89b3e51c7ffb0abde700',
  },
  {
    id: 'pc124-cao-2011-07-01-working-time-organisation',
    title:
      'PC 124 collective agreement of 1 July 2011 on the organisation of working time (104948/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2011-006462.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'd9dfb44529a4e5ef3d58314e9176b5ebf5d73d0b4040b80db503b017faff48fc',
  },
  {
    id: 'pc124-cao-2010-11-18-hospitalisation-insurance',
    title:
      'PC 124 collective agreement of 18 November 2010 on hospitalisation insurance (102745/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2010-009299.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '942498a23ea369cf55010d85b752abf5d9569711597e3f6c87ae118ac982aca8',
  },
  {
    id: 'pc124-cao-2010-11-18-medical-plan',
    title: 'PC 124 collective agreement of 18 November 2010 on the medical plan (102843/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2010-009233.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '06a46dca72fde78486a1618f4039bc2e18886ea2ee5efbed154d9e2e0363a8a1',
  },
  {
    id: 'pc124-cao-2019-09-30-driver-code-95-training-costs',
    title:
      'PC 124 collective agreement of 30 September 2019 on various working conditions (costs of the code 95 professional competence training of drivers) (155211/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2019-013514.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '8a3df171b59179a7ff28e54102742447547737d17186e584916981dc6b59ca68',
  },
  {
    id: 'pc124-cao-2019-09-30-union-premium',
    title:
      'PC 124 collective agreement of 30 September 2019 on the social benefit of the union premium (155212/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2019-013515.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '396d7d1c2cd6c074c2982b7785b08ea32b749788dfefd01190e4a5e2542231b9',
  },
  {
    id: 'pc124-cao-2019-07-09-wage-scales',
    title: 'PC 124 collective agreement of 9 July 2019 on sector wage scales (153140/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2019-010445.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '304eb3e6f7b589bee4681b5994f5668148f4480b773d8b3bcb9156aef63cd3ea',
  },
  {
    id: 'pc124-cao-2019-02-14-sector-pension-scheme',
    title:
      'PC 124 collective agreement of 14 February 2019 on the social sector pension scheme (151100/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2019-002083.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'a3ac446ffab8ae2d42f67ac09e0e465d267619c81d8c4a6982ba7f9992710ec3',
  },
  {
    id: 'pc124-cao-2018-04-12-sector-pension-scheme-amendment',
    title:
      'PC 124 collective agreement of 12 April 2018 amending the sector pension scheme (146012/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2018-005630.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'd53728d388d7eb84dcc770cf6f3cbae6f5ce6d057f6ad8df7fa68d65b189f3ed',
  },
  {
    id: 'pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment',
    title:
      'PC 124 collective agreement of 12 October 2017 amending the agreement of 3 June 2004 setting the quarterly lump-sum contribution to the subsistence security fund (142822/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2017-013214.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '365426ad3381fc86f76bff3bc41d89e3bcbfb899e6252da60325cff5b299bfd2',
  },
  {
    id: 'pc124-cao-2017-06-29-wage-scales',
    title: 'PC 124 collective agreement of 29 June 2017 on wage scales (140759/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2017-009985.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '0926c66a0cf82769754dc56d00f8c26e473a8fb21b7972b08a60d096a045fb5d',
  },
  {
    id: 'pc124-cao-2017-06-29-sector-pension-scheme',
    title:
      'PC 124 collective agreement of 29 June 2017 on the social sector pension scheme (140767/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2017-009993.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '41c0f27d3fb83910f804bf3e63de5f28083b89f974c35a1eb0119c06b363fa05',
  },
  {
    id: 'pc124-cao-2016-06-30-constructiv-safety-contribution',
    title:
      'PC 124 collective agreement of 30 June 2016 setting the employer contribution to the national action committee for safety and hygiene (navb-cnac Constructiv) (134503/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2016-009906.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'bab45bb538c3ae45e2b2be1d52f6b44763b2f30d9b8a98a35915cba13aa0437a',
  },
  {
    id: 'pc124-cao-2016-06-30-fbz-lump-sum-contribution',
    title:
      'PC 124 collective agreement of 30 June 2016 setting the lump-sum employer contribution to the subsistence security fund and its quarterly amount (134505/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2016-009908.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '715fb96a6ba974670604ad94fe5ba6f1473db00a25fc486717db43018c2d75a4',
  },
  {
    id: 'pc124-cao-2016-06-30-pension-transition',
    title:
      'PC 124 collective agreement of 30 June 2016 on a transitional pension scheme (134502/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2016-009905.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '5f5999558ace18b14eb1c6128a017549dd7e41fed8adab703acdfe50480ebe7c',
  },
  {
    id: 'pc124-cao-2015-12-10-wage-scales',
    title: 'PC 124 collective agreement of 10 December 2015 on sector wage scales (132262/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2016-000118.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'c17df41cda4038eef99cda6a1ec9a2c3683da4dbd1862b138eaf4436544f6129',
  },
  {
    id: 'pc124-cao-2015-12-10-time-credit',
    title: 'PC 124 collective agreement of 10 December 2015 on time credit (132264/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2016-000119.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '9a853799ecbeaae43aedd034a1d7e11505fd4d87694cae5fa83dfaccc7f90446',
  },
  {
    id: 'pc124-cao-2015-12-10-pension-solidarity-regulations-coordination',
    title:
      'PC 124 collective agreement of 10 December 2015 amending and coordinating the pension and solidarity regulations (132267/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2016-000122.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'c0e566a8dd8b912282bb79c04e2bbd3b730cc1ad37913c7b513d299aed44ed89',
  },
  {
    id: 'pc124-cao-2021-12-16-maternity-protection-constructiv-allowance',
    title:
      'PC 124 collective agreement of 16 December 2021 on the Constructiv allowance during suspension of the contract for maternity protection (170938/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2021-015175.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'e9f26f4030f6ea6b20ff7ed513f59c69fdc976810969c4b44fba042e9a5169c6',
  },
  {
    id: 'pc124-cao-2021-12-01-wage-scales',
    title: 'PC 124 collective agreement of 1 December 2021 on sector wage scales (170263/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2021-014207.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'a1997161a0289c6d3908c5f95afd39c6984d289d68ebd65ea8991c4f8111f206',
  },
  {
    id: 'pc124-cao-2020-12-10-solidarity-regulation-amendment',
    title:
      'PC 124 collective agreement of 10 December 2020 amending the solidarity regulation of the social sector pension scheme (162701/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2020-014043.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '5ea7038b9827fb1f058cd59a7d3fb644afd4307e45943712838eaa3f868efc99',
  },
  {
    id: 'pc124-cao-2025-12-11-older-workers-constructiv-allowance',
    title:
      'PC 124 collective agreement of 11 December 2025 on a supplementary allowance for certain older workers paid by Constructiv (197250/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2025-015140.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '99d65c45981a6b66c07ca5358b32c63df962f8ddf48890f70b314bc127de08c9',
  },
  {
    id: 'pc124-cao-2026-02-05-older-workers-allowance',
    title:
      'PC 124 collective agreement of 5 February 2026 on a supplementary allowance for certain older workers (198498/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-002593.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'dcbfa00c60c2c7f17f9a3c48681e5b19312feb1a6023fa5543c31ee8f4e81531',
  },
  {
    id: 'pc124-cao-2026-02-05-constructiv-accident-illness-benefits',
    title:
      'PC 124 collective agreement of 5 February 2026 on Constructiv benefits for serious or fatal work accidents, occupational disease, illness or ordinary accident (198613/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-002584.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '0fa5b85ce0e732dc744cb857c6320e928695193b4c05bf95ba20f822d8b8f6c5',
  },
  {
    id: 'pc124-cao-2026-07-02-constructiv-quarterly-contribution',
    title:
      'PC 124 collective agreement of 2 July 2026 on the quarterly lump-sum contribution to the Constructiv subsistence fund (200905/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-013544.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '2ebfa353b8194c7a03149feb19e482822ed508c3a3f0349ae41e22cfffa81591',
  },
  {
    id: 'pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06',
    title:
      'Royal decree of 6 November 2016 making binding the PC 124 agreement of 19 November 2015 on the statute of the union delegation (131215/CO/124), Gazette of 12 December 2016 (numac 2016204087, excerpt: PDF pages 37 to 49)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2016/12/12_2.pdf#Page37',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '4c7131a012c8b81951a152271c7202a3f872b3ed03a832ec1eec7a55f3038eb5',
      pages: '37-49',
    },
    ext: 'pdf',
    sha256: 'a5528f1a4f6270a7499d7c1af1b5f01d2fcd9098ebf2a8e8dde962ca6ca415be',
  },
  {
    id: 'pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02',
    title:
      'Royal decree of 2 May 2017 making binding the PC 124 agreement of 10 March 2016 on humanisation of work (133006/CO/124), Gazette of 18 May 2017 (numac 2017200093, excerpt: PDF pages 57 to 63)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2017/05/18_1.pdf#Page57',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '0c2c588729befced7367f9b8cf481279e16b1ad90fc6e918bd97d462e4af9d92',
      pages: '57-63',
    },
    ext: 'pdf',
    sha256: 'ff7509e4ca95ad3337c388208682f4d7c20d38057cfce7f606756dca4e7102f6',
  },
  {
    id: 'pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13',
    title:
      'Royal decree of 13 June 2018 making binding the PC 124 agreement of 9 November 2017 amending the agreement of 10 March 2016 on humanisation of work (142851/CO/124), Gazette of 5 July 2018 (numac 2018202360, excerpt: PDF pages 30 to 31)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2018/07/05_1.pdf#Page30',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'af75435c72ce4b8a5711d24e17e301b78b72a15c6c8fc9c7af77be6a9d103ff7',
      pages: '30-31',
    },
    ext: 'pdf',
    sha256: 'ce348b700d73cc2a88656fe290f5f24e0afe01d253d5bbe7231feb75fc1c4fa2',
  },
  {
    id: 'pc124-cao-2019-09-30-site-communication-binding-royal-decree-2020-02-04',
    title:
      'Royal decree of 4 February 2020 making binding the PC 124 agreement of 30 September 2019 on communication on the construction site (155208/CO/124), Gazette of 19 February 2020 (numac 2020200341, excerpt: PDF pages 15 to 16)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2020/02/19_1.pdf#Page15',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '608c7259ae09475fc0d8360b77e54dff68d7ee4ef5bb658cb2ca9357b41328f9',
      pages: '15-16',
    },
    ext: 'pdf',
    sha256: '32281d36c34d252de11f05126381c08c1a4c15e657886c70c0a429a4f0a55914',
  },
  {
    id: 'pc124-cao-2022-11-17-training-plans-binding-royal-decree-2023-04-18',
    title:
      'Royal decree of 18 April 2023 making binding the PC 124 agreement of 17 November 2022 on training plans under the Act of 3 October 2022 on various labour provisions (176761/CO/124), Gazette of 30 May 2023 (numac 2023201617, excerpt: PDF pages 45 to 47)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2023/05/30_1.pdf#Page45',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'bb3129bde1c4ab7951daf622bb29c508bff44cea6a6a162b89f400c9e98780d6',
      pages: '45-47',
    },
    ext: 'pdf',
    sha256: '417621e24e6e0b4ceb86ef81022e970c1243386905012dc961bc1b3ae34e4ae3',
  },
  {
    id: 'pc124-cao-2023-01-12-pension-organiser-statutes-binding-royal-decree-2023-07-21',
    title:
      'Royal decree of 21 July 2023 making binding the PC 124 agreement of 12 January 2023 on the statutes of the multi-sector organiser of the sector supplementary pension schemes (178049/CO/124), Gazette of 10 August 2023 (numac 2023203694, excerpt: PDF pages 16 to 26)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2023/08/10_1.pdf#Page16',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '2864222e933770f79e1091eded688d866b4b5b3d0ba4e1d25fb93f122eb9c040',
      pages: '16-26',
    },
    ext: 'pdf',
    sha256: '71ad1939fd50f14116ff1ac24085baef489e48f2d1f20d5f63afa69283c7b00b',
  },
  {
    id: 'pc124-cao-2023-01-12-pension-solidarity-regulations-binding-royal-decree-2023-06-15',
    title:
      'Royal decree of 15 June 2023 making binding the PC 124 agreement of 12 January 2023 on the pension regulation and the solidarity regulation (178050/CO/124), Gazette of 8 September 2023 (numac 2023020076, excerpt: PDF pages 46 to 68)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2023/09/08_1.pdf#Page46',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '6a182843be5019018081b745c4b57ca49c83fe8b89f374400f4e4f8c9881f479',
      pages: '46-68',
    },
    ext: 'pdf',
    sha256: '25c024744dc5ec454a094f769668bba39848927cde598c352de3f62691eb9bf8',
  },
  {
    id: 'pc124-cao-2023-04-20-incapacity-wage-equalisation-binding-royal-decree-2023-07-21',
    title:
      'Royal decree of 21 July 2023 making binding the PC 124 agreement of 20 April 2023 on equalisation for some employers of the amounts owed to workers in incapacity from illness or an ordinary accident (179607/CO/124), Gazette of 10 August 2023 (numac 2023203702, excerpt: PDF pages 56 to 59)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2023/08/10_1.pdf#Page56',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '2864222e933770f79e1091eded688d866b4b5b3d0ba4e1d25fb93f122eb9c040',
      pages: '56-59',
    },
    ext: 'pdf',
    sha256: '3f94e6b36d86ce872f38bcac7562fbe7c19603cb29181d06ba16da0cd715e302',
  },
  {
    id: 'pc124-cao-2023-04-20-pension-regulation-amendment-binding-royal-decree-2023-07-31',
    title:
      'Royal decree of 31 July 2023 making binding the PC 124 agreement of 20 April 2023 amending the pension regulation (179608/CO/124), Gazette of 25 August 2023 (numac 2023203704, excerpt: PDF pages 285 to 286)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2023/08/25_1.pdf#Page285',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '3a27d242eb9a9b93767eb4733d5548d7bda6f2f5c39bf3e21e20ae45ce338b68',
      pages: '285-286',
    },
    ext: 'pdf',
    sha256: '92a9764dcb44c8d7898c485fcdbd7d980282844465186224080528f19ce170f5',
  },
  {
    id: 'pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25',
    title:
      'Royal decree of 25 December 2023 making binding the PC 124 agreement of 26 June 2023 on time credit with a reason (181695/CO/124), Gazette of 23 January 2024 (numac 2023206543, excerpt: PDF pages 100 to 102)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2024/01/23_1.pdf#Page100',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '2b570ab50a476c91e32910dd9a023838bcdd8cdf6f12eb645ebb43929c1112f3',
      pages: '100-102',
    },
    ext: 'pdf',
    sha256: 'e4b5088f752656c9c64de478953136be161d8b454867ada433eeced70c36fa46',
  },
  {
    id: 'pc124-cao-2023-06-26-seniority-leave-binding-royal-decree-2024-05-16',
    title:
      'Royal decree of 16 May 2024 making binding the PC 124 agreement of 26 June 2023 on seniority leave (181714/CO/124), Gazette of 6 June 2024 (numac 2024202500, excerpt: PDF pages 103 to 104)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2024/06/06_1.pdf#Page103',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '78e91fcfda1f6806befb3fbc9838028e130e183a8d68e21d0f9c2141318c126b',
      pages: '103-104',
    },
    ext: 'pdf',
    sha256: 'b19e8530b368979086355217d33c1107e5c9fb33e0f8172e3a1b3c5fda974519',
  },
  {
    id: 'pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24',
    title:
      'Royal decree of 24 March 2024 making binding the PC 124 agreement of 12 October 2023 on exemption from the duty of adapted availability 2025-2026 (183494/CO/124), Gazette of 19 April 2024 (numac 2024201179, excerpt: PDF pages 55 to 56)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2024/04/19_1.pdf#Page55',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '39b5d91db8dbc191d988956a90c799a2b88beac425594cd3ad9d76a43d6f5ce2',
      pages: '55-56',
    },
    ext: 'pdf',
    sha256: '03df1b188155242f365aad09ec314a38bf576c5eb7d9ef94f003eb5156f2225b',
  },
  {
    id: 'pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26',
    title:
      'Royal decree of 26 March 2024 making binding the PC 124 agreement of 14 September 2023 on a promotion allowance for the construction industry (183495/CO/124), Gazette of 2 May 2024 (numac 2024201441, excerpt: PDF pages 32 to 36)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2024/05/02_1.pdf#Page32',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '4a89f7b21c5769ade43d62ec2704f09a271a08b08c02dd4d20507b814fe3ca94',
      pages: '32-36',
    },
    ext: 'pdf',
    sha256: 'c7a015fb78e76bb0bedd0166771450e0ed6adf4b938be0336e624e36b46ab20b',
  },
  {
    id: 'pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01',
    title:
      'Royal decree of 1 September 2024 making binding the PC 124 agreement of 14 September 2023 on sector outplacement (183902/CO/124), Gazette of 9 October 2024 (numac 2024204013, excerpt: PDF pages 29 to 35)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2024/10/09_1.pdf#Page29',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '880e9f0b763c27ca7ce218063363724e59531d63d60581747d7afc9ff1345976',
      pages: '29-35',
    },
    ext: 'pdf',
    sha256: '4fef504ba1eabb8f1e273ccd7c7c95fccc73149eecf038f12d32ed7845cf368d',
  },
  {
    id: 'pc124-cao-2024-11-14-pension-transition-amendment-binding-royal-decree-2025-04-27',
    title:
      'Royal decree of 27 April 2025 making binding the PC 124 agreement of 14 November 2024 amending the agreement of 16 November 2006 on a transitional pension scheme for construction workers (190882/CO/124), Gazette of 15 May 2025 (numac 2025200286, excerpt: PDF pages 11 to 12)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2025/05/15_2.pdf#Page11',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '41e4255d598827d798df41d49619cd6589da9861f817c64b40ccbd07567f31ff',
      pages: '11-12',
    },
    ext: 'pdf',
    sha256: 'bd91a775aec2227bf97e7d2481083e0e4a3bac632ffb340fe446dd74b692aec2',
  },
  {
    id: 'pc124-cao-2025-04-24-programme-act-2021-art-147-binding-royal-decree-2025-08-29',
    title:
      'Royal decree of 29 August 2025 making binding the PC 124 agreement of 24 April 2025 implementing art. 147 of the Programme Act of 27 December 2021 (193282/CO/124), Gazette of 17 September 2025 (numac 2025202175, excerpt: PDF pages 46 to 48)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2025/09/17_1.pdf#Page46',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'b090a88652aa99f4bcbddfdb391456c5f5efc16f9c4ff3651568119b99779c31',
      pages: '46-48',
    },
    ext: 'pdf',
    sha256: '2826137bc41b74845e8e36f77d1a3c68f5a9d51bccf20bed12f32b54ef69f102',
  },
  {
    id: 'pc124-cao-2025-11-13-constructiv-quarterly-contribution-binding-royal-decree-2026-03-05',
    title:
      'Royal decree of 5 March 2026 making binding the PC 124 agreement of 13 November 2025 on the quarterly lump-sum contribution to the Constructiv subsistence fund (196608/CO/124), Gazette of 20 March 2026 (numac 2026000721, excerpt: PDF pages 11 to 13)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2026/03/20_1.pdf#Page11',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'b73ac055e457c6761ed4d27acd2a588bc443cbaf731b195ab61d63b29bcd32e6',
      pages: '11-13',
    },
    ext: 'pdf',
    sha256: 'c44775818ab9e98f52d54d035e73d675b8c043c335052f8e82ab7aedd4094b4b',
  },
  {
    id: 'pc124-cao-2025-12-18-landing-jobs-binding-royal-decree-2026-05-25',
    title:
      'Royal decree of 25 May 2026 making binding the PC 124 agreement of 18 December 2025 on landing jobs (197116/CO/124), Gazette of 9 June 2026 (numac 2026200769, excerpt: PDF pages 35 to 36)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2026/06/09_1.pdf#Page35',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'be0d5eed738cf7c5094aacfbd408db7658247ef83cb77ed06b6ebbfb608e7158',
      pages: '35-36',
    },
    ext: 'pdf',
    sha256: '90c64d3ee8da52f48255f262113346f02f1fe37cf73b0ea0d44df16814d0a3b3',
  },
  {
    id: 'pc124-cao-2025-12-11-older-workers-constructiv-allowance-binding-royal-decree-2026-07-12',
    title:
      'Royal decree of 12 July 2026 making binding the PC 124 agreement of 11 December 2025 on a supplementary allowance for certain older workers paid by Constructiv (197250/CO/124), Gazette of 24 July 2026 (numac 2026003886, excerpt: PDF pages 76 to 79)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2026/07/24_1.pdf#Page76',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '44bd2b88bcb814aedfd7f4f93c21ecff8741a616604fe6af2d26d01b092ed1fa',
      pages: '76-79',
    },
    ext: 'pdf',
    sha256: '982cd68146efe4676b6b1b512420d8c4bf1fa3d19edc17a1d72138b8508813f0',
  },
  {
    id: 'pc124-cao-2026-02-05-older-workers-allowance-binding-royal-decree-2026-08-31',
    title:
      'Royal decree of 31 August 2026 making binding the PC 124 agreement of 5 February 2026 on a supplementary allowance for certain older workers (198498/CO/124), Gazette of 30 September 2026 (numac 2026005360, excerpt: PDF pages 22 to 26)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2026/09/30_1.pdf#Page22',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '69630f0e050affc2679ca9f3271c1bd1763ec861cdf19cb68d76aa4c6b0b0882',
      pages: '22-26',
    },
    ext: 'pdf',
    sha256: '0970987cab13f1ce80458bd9a7c14cccb8acfd8aec7d8d4cff553bb25727aadd',
  },
  {
    id: 'pc124-cao-2001-07-05-fbz-contribution-binding-royal-decree-2005-12-12',
    title:
      'Royal decree of 12 December 2005 making binding the PC 124 agreement of 5 July 2001 setting the employer contribution to the subsistence security fund (58062/CO/124), Gazette of 17 January 2006 (numac 2005012596, excerpt: PDF pages 19 to 24)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2006/01/17_1.pdf#Page19',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'b52abb33d3a39e1d3ddbf24bf039925dd4bdc64c3b9bb87659ea1299aa2c3de6',
      pages: '19-24',
    },
    ext: 'pdf',
    sha256: 'f3acbeeed353e69727872d263e105d58884e4fa8d0b8a0378d034d0cbf08927e',
  },
  {
    id: 'pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24',
    title:
      'Royal decree of 24 September 2006 making binding the PC 124 agreement of 22 December 2005 on the organisation of working time (78810/CO/124), Gazette of 15 December 2006 (numac 2006012428, excerpt: PDF pages 60 to 98)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2006/12/15_2.pdf#Page60',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '6f35e35737b95a75880553495f547dbcb5f349980d3dd55c2e385838a6fa939f',
      pages: '60-98',
    },
    ext: 'pdf',
    sha256: 'a69d3ed34c23816bf9cc9365b7ccc12db537d6e9a6cf50a128f922714a90c8e5',
  },
  {
    id: 'pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10',
    title:
      'Royal decree of 10 September 2010 making binding the PC 124 agreement of 27 November 2008 on the use of planned availability time (91407/CO/124), Gazette of 18 October 2010 (numac 2010204537, excerpt: PDF pages 17 to 18)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2010/10/18_1.pdf#Page17',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '2e478e15498b26315735edd637d2f56ef7ec7e7848b82a2635cbfb218a26fb35',
      pages: '17-18',
    },
    ext: 'pdf',
    sha256: 'af824e49b11d74a75c9edb128ac6b9a30775b8de65524b0c68f610f5b1777a51',
  },
  {
    id: 'pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02',
    title:
      'Royal decree of 2 July 2015 making binding the PC 124 agreement of 4 December 2014 on the duty to inform Constructiv (125599/CO/124), Gazette of 24 July 2015 (numac 2015202795, excerpt: PDF pages 8 to 9)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2015/07/24_1.pdf#Page8',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '0f09b8073ef39c14bb14a98ce9260e7a448300be2b3143d3f6b4d1f49b82b6d1',
      pages: '8-9',
    },
    ext: 'pdf',
    sha256: 'c0c2278aa09d98d042a4845af2b6258401cba21b0da748432341fb54a09f8faa',
  },
  {
    id: 'pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20',
    title:
      'Royal decree of 20 January 2017 making binding the PC 124 agreement of 11 February 2016 amending the 2014 travel agreement (132620/CO/124), Gazette of 27 February 2017 (numac 2016012292, excerpt: PDF pages 3 to 16)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2017/02/27_2.pdf#Page3',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '5a13f72c9286827af6ee2714e3938f8dd2d17173386f41ea2bd409d2e0cfa18f',
      pages: '3-16',
    },
    ext: 'pdf',
    sha256: '105ad517c9481a2e24adebc6e5b26f1f224207426d4f22f9a664447149b71fb2',
  },
  {
    id: 'pc124-cao-2020-01-09-working-time-reduction-binding-royal-decree-2020-12-13',
    title:
      'Royal decree of 13 December 2020 making binding the PC 124 agreement of 9 January 2020 on working time reduction (157426/CO/124), Gazette of 2 February 2021 (numac 2020043966, excerpt: PDF pages 64 to 68)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2021/02/02_1.pdf#Page64',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '62c6814e5f6b4cdfdeae4925325a123f4a4635dee464481412dc518a43804738',
      pages: '64-68',
    },
    ext: 'pdf',
    sha256: '2425b32389371aef4d332d904d5447ee58fa1e254e69671929935a30cb61d98c',
  },
  {
    id: 'pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12',
    title:
      'Royal decree of 12 August 2024 making binding the PC 124 agreement of 26 June 2023 on the organisation of training and employment schemes (181689/CO/124), Gazette of 27 August 2024 (numac 2024202832, excerpt: PDF pages 6 to 20)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2024/08/27_1.pdf#Page6',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '035e9f1cf545619a51a79d04f1f3bf79055e00da645d7db571be89e592be5a5c',
      pages: '6-20',
    },
    ext: 'pdf',
    sha256: '16c114d016ba544fa39837ce770cc5626c79669fc34bb82c0084a9cc2c1ac483',
  },
  {
    id: 'pc124-cao-2014-12-04-union-delegation-binding-royal-decree-2015-07-02',
    title:
      'Royal decree of 2 July 2015 making binding the PC 124 agreement of 4 December 2014 amending the 2004 agreement on the statute of the union delegations (125600/CO/124), Gazette of 24 July 2015 (numac 2015202787, excerpt: PDF pages 9 to 10)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2015/07/24_1.pdf#Page9',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '0f09b8073ef39c14bb14a98ce9260e7a448300be2b3143d3f6b4d1f49b82b6d1',
      pages: '9-10',
    },
    ext: 'pdf',
    sha256: 'cfc117f2882e1a9ba8b2d6f2e28e0e054b1e079c55a6d5aa66d6dcc2efc2783c',
  },
  {
    id: 'pc124-cao-2025-10-28-rest-days-2026',
    title:
      'PC 124 collective agreement of 28 October 2025 amending the agreement of 10 February 2022, rest days 2026 (196413/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2025-014107.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    sha256: 'de99ba052de681329ff0560767967aeceab998adfa713e5e4242d90cd0e7d4dd',
  },
  {
    id: 'pc124-cao-2026-07-02-rest-days',
    title:
      'PC 124 collective agreement of 2 July 2026 on reduction of working time, rest days 2027-2028 (200903/CO/124, corrected 24 November 2026)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-013533.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    sha256: 'a638bdabdbf92cc1738f10e9fb011b9d8752fa62caf48bd02b679a7f8ce59077',
  },
  {
    id: 'pc124-cao-2026-02-05-social-peace',
    title: 'PC 124 CAO of 5 February 2026 on social peace (199117/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-002574.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'b575085b774dc3b604e96211dc66381418766043a98dae54d0652cb4142edf20',
  },
  {
    id: 'pc124-cao-2026-03-19-landing-job-supplementary-allowance',
    title:
      'PC 124 CAO of 19 March 2026 on the Constructiv supplementary allowance for a landing job with one-fifth time credit (199087/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-004228.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '509c09c81afef957613a6e5f4d02dd2dcc7e4ac74fbef3d8078537027584bd70',
  },
  {
    id: 'pc124-cao-2026-03-19-pension-solidarity-regulations',
    title:
      'PC 124 CAO of 19 March 2026 amending and coordinating the sector pension and solidarity regulations (199072/CO/124), with the FOD WASO erratum',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-004040.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'd3eb09c550ae79aae7e391dcc9fe4504364d9d09a976ee3a4946584666c8c48f',
  },
  {
    id: 'pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution',
    title:
      'PC 124 CAO of 7 May 2026 fixing the quarterly lump-sum contribution to the Constructiv subsistence fund (200169/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-011437.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'ae489a4055a23c543ac8fa7240b04ad5eb1f1258ed390fbdab1a9be181f09fe8',
  },
  {
    id: 'pc14901-cao-2026-02-11-transport-costs',
    title:
      'PC 149.01 collective agreement of 11 February 2026 on transport costs (199103/CO/149.01)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/14901/14901-2026-004239.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '6e8413b71e1cc965140611009c10b5b22beb45d2ca3f16ed44c4151acbcdce68',
  },
  {
    id: 'pc14901-cao-2022-03-30-transport-costs',
    title:
      'PC 149.01 collective agreement of 30 March 2022 on transport costs (174155/CO/149.01), with erratum',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/14901/14901-2022-004962.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'f59be71a4813a9610dfc52700a3c17dd3dba2ab8feaebb4742c8ca88ec36fc0e',
  },
  {
    id: 'pc10602-cao-2022-03-25-transport-costs',
    title: 'PSC 106.02 collective agreement of 25 March 2022 on transport costs (174156/CO/106.02)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/10602/10602-2022-004963.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '546dec538c6ab9669ab7060d7e483338e18b6cdbfe5afa1621dcbcebe28a9668',
  },
  {
    id: 'pc10602-cao-2023-01-31-transport-costs',
    title:
      'PSC 106.02 collective agreement of 31 January 2023 on transport costs (178078/CO/106.02)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/10602/10602-2023-001087.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '8d5719f49f258bbe158542c33fd7d105a52de9d5cf722219b4b64c03d5c88e44',
  },
  {
    id: 'pc10602-cao-2023-09-22-transport-costs',
    title:
      'PSC 106.02 collective agreement of 22 September 2023 on employer contribution to home-work transport costs (183431/CO/106.02)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/10602/10602-2023-014140.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '8eaada1bd4ab6bea81e4702171add7167204bdaa663dea020238d5443301d69d',
  },
  {
    id: 'pc10602-cao-2023-09-22-time-credit-supplement',
    title:
      'PSC 106.02 collective agreement of 22 September 2023 on a supplementary allowance for end-of-career time credit (183476/CO/106.02)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/10602/10602-2023-014144.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'abe13c39e5e1224e464d15fe25e7c5db6738316c784d7e7ca42d741d0ab8a4c1',
  },
  {
    id: 'pc10602-cao-2024-02-09-transport-costs',
    title:
      'PSC 106.02 collective agreement of 9 February 2024 on employer contribution to home-work transport costs (186325/CO/106.02)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/10602/10602-2024-002331.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '1acc6e43b191992e8d0ebf3f5a23418bea7fd6000a38e1b6dc41be8adb1aa878',
  },
  {
    id: 'pc10602-cao-2025-02-14-transport-costs',
    title:
      'PSC 106.02 collective agreement of 14 February 2025 on employer contribution to home-work transport costs (192558/CO/106.02)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/10602/10602-2025-001823.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '28b1970186c6b60d39c4253a40cf7db515c50ff093089058f1ade9da2502acb5',
  },
  {
    id: 'pc10602-cao-2026-04-27-time-credit-supplement',
    title:
      'PSC 106.02 collective agreement of 27 April 2026 on a supplementary allowance for end-of-career time credit (199626/CO/106.02)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/10602/10602-2026-008666.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'c9147f5aa3ac68f0943e59af387259147a8a7560d3bf5447bcd5deace312a980',
  },
  {
    id: 'pc10602-cao-2026-04-27-transport-costs',
    title:
      'PSC 106.02 collective agreement of 27 April 2026 on employer contribution to home-work transport costs (200272/CO/106.02)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/10602/10602-2026-011956.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '24db833ee0bca878f731f23a1489795e610dcd81fd6dbcf6a0d8df18d867d383',
  },
  {
    id: 'constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11',
    title:
      'Royal decree of 11 August 2017 making the PC 124 agreement of 30 June 2016 on the Constructiv statutes (134501/CO/124) generally binding, Gazette of 7 September 2017 (numac 2017200915, excerpt: PDF pages 39 to 41)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2017/09/07_1.pdf#Page39',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '608da29bb50c8abeecc5c5c1e6a5377e18c4b33372571b90237a94b7842d9cf5',
      pages: '39-41',
    },
    ext: 'pdf',
    sha256: '2711193ae6dcb191b51d3e040e9b3c7591543ba337f26ad5c65b9f3599868c23',
  },
  {
    id: 'pc10602-cao-2022-03-25-transport-costs-binding-royal-decree-2023-02-12',
    title:
      'Royal decree of 12 February 2023 making the PSC 106.02 transport costs agreement of 25 March 2022 (174156/CO/106.02) generally binding, Gazette of 3 April 2023 (numac 2023040005, excerpt: PDF pages 66 to 69)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2023/04/03_1.pdf#Page66',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'b39ec911e3fadf60c166aa0ce8b4d0850261ccc97fdb6464f84a0f0ca3199486',
      pages: '66-69',
    },
    ext: 'pdf',
    sha256: '2fb735408b0f85cddabd8e61bf87c7d912652504e54830078cb82daf79ce1f97',
  },
  {
    id: 'pc10602-cao-2023-01-31-transport-costs-binding-royal-decree-2023-06-15',
    title:
      'Royal decree of 15 June 2023 making the PSC 106.02 transport costs agreement of 31 January 2023 (178078/CO/106.02) generally binding, Gazette of 22 September 2023 (numac 2023042638, excerpt: PDF pages 50 to 52)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2023/09/22_1.pdf#Page50',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '5ccd5269a3d63ea43bc104bffd780b180c0469fd3c9403c63844878bb91e705d',
      pages: '50-52',
    },
    ext: 'pdf',
    sha256: 'ee3355721405a45bc60b9165fd8b47200fab69a78f9ef12980001d4207b59ea2',
  },
  {
    id: 'pc10602-cao-2023-09-22-transport-costs-binding-royal-decree-2024-02-04',
    title:
      'Royal decree of 4 February 2024 making the PSC 106.02 transport costs agreement of 22 September 2023 (183431/CO/106.02) generally binding, Gazette of 20 February 2024 (numac 2024000417, excerpt: PDF pages 81 to 83)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2024/02/20_1.pdf#Page81',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '6642c878a3e14eb2af512f2029cfb1e775a57a12c6a654abdaf7d0d43b3af3af',
      pages: '81-83',
    },
    ext: 'pdf',
    sha256: '54b6a286164cf6a996df42d5ef58d696f107c37fb089b9b741497eef3375d932',
  },
  {
    id: 'pc10602-cao-2023-09-22-time-credit-supplement-binding-royal-decree-2024-02-18',
    title:
      'Royal decree of 18 February 2024 making the PSC 106.02 agreement of 22 September 2023 on a supplementary allowance for end-of-career time credit (183476/CO/106.02) generally binding, Gazette of 1 March 2024 (numac 2024001147, excerpt: PDF pages 81 to 83)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2024/03/01_1.pdf#Page81',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '64473055444e6c8b1470d106db4d863994df52e1ab25b87ae1c8b662fb0aa82c',
      pages: '81-83',
    },
    ext: 'pdf',
    sha256: '0d36985a0ea4223506a93b1c14eab2862fe3f630a7b7ec8f5d488b6249dcc6e3',
  },
  {
    id: 'pc10602-cao-2024-02-09-transport-costs-binding-royal-decree-2024-10-01',
    title:
      'Royal decree of 1 October 2024 making the PSC 106.02 transport costs agreement of 9 February 2024 (186325/CO/106.02) generally binding, Gazette of 18 November 2024 (numac 2024009109, excerpt: PDF pages 35 to 37)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2024/11/18_1.pdf#Page35',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '6a5087847fe38032e8914a9a6e92e05b998a49bad62964578440583ed42b22d4',
      pages: '35-37',
    },
    ext: 'pdf',
    sha256: '059b1e776412ba8f8c1d4f17b0e915d3f45754357c08805591571f55ea52924f',
  },
  {
    id: 'pc10602-cao-2025-02-14-transport-costs-binding-royal-decree-2025-05-27',
    title:
      'Royal decree of 27 May 2025 making the PSC 106.02 transport costs agreement of 14 February 2025 (192558/CO/106.02) generally binding, Gazette of 20 June 2025 (numac 2025003104, excerpt: PDF pages 44 to 47)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2025/06/20_2.pdf#Page44',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '1da6e3ed4652ec32994b68cce273c4cd54a13792b72b9ddc5ea726e8dd651de2',
      pages: '44-47',
    },
    ext: 'pdf',
    sha256: 'b22be87b37f4e55566c616be6c29624e891acb0437aefbaf04ebfcb15d10476c',
  },
  {
    id: 'pc124-cao-2020-01-09-working-time-reduction',
    title:
      'PC 124 collective agreement of 9 January 2020 on working time reduction, rest days 2021-2022 (157426/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2020-000361.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '7438f0153855f362d8b2284255e9d13c857f15cd7734cc787f9074cd073712b0',
  },
  {
    id: 'pc124-cao-2019-09-30-travel',
    title:
      'PC 124 collective agreement of 30 September 2019 on travel cost allowance (156421/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2019-013357.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    sha256: '8a2a95b41f3dedf42a963ae9ab1075d7c4e1ce3fdac0b5c8c6cdf91b38ef4d7f',
  },
  {
    id: 'pc124-cao-2023-06-26-travel',
    title:
      'PC 124 collective agreement of 26 June 2023 amending the travel cost agreement of 30 September 2019 (181686/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-011886.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    sha256: 'db370d29d99025e3aaa085a3d889ed015615d4e9b33b16f635aff83629536659',
  },
  {
    id: 'pc124-cao-2026-02-05-travel',
    title:
      'PC 124 collective agreement of 5 February 2026 amending the travel cost agreement of 30 September 2019 (198496/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-002578.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    sha256: 'b8b13320b23229c1e35ffaaceca9afbef835eb9ed6075e61eb701e3dca4a1a0a',
  },
  {
    id: 'pc124-cao-2014-06-12-wage-scales',
    title: 'PC 124 collective agreement of 12 June 2014 on sector wage scales (123027/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2014-008249.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    sha256: 'c1c0d2e031dd4fdc19e05e4fe0cab2be5d8f64897ef59171ccaec2e607bdb2c1',
  },
  {
    id: 'pc124-cao-2026-03-19-wage-scales',
    title:
      'PC 124 collective agreement of 19 March 2026 amending the wage scale agreement of 12 June 2014 (199089/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-004234.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    sha256: '371bd140826ddfae852fbb248bc71fb4506624f18ff796c05731f653433561ed',
  },
  {
    id: 'pc124-cao-2019-02-14-stamps',
    title:
      'PC 124 collective agreement of 14 February 2019 (151099/CO/124) amending, for foreign employers, the agreement of 12 September 2013 on loyalty stamps and bad-weather stamps',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2019-002082.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    sha256: '55e204f49a03884039f776648a52105e45aaba9e0598dbac56d390dc9ed83e3c',
  },
  {
    id: 'flemish-permit-decree-2014',
    title:
      'Flemish decree of 25 April 2014 on the environmental permit (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1024690/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '1871f4e86935bfcf1c18ad985449e0e158e087ad6bd6c6f29a1fab156ffa5118',
  },
  {
    id: 'flemish-gipod-decree-2014',
    title:
      'Flemish GIPOD decree of 4 April 2014 on occupying the public domain (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1024277/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'fd37a1c0dd5abfe0fb65a182bde22304a4c313821e1c831d25aa31e7bcfc47cf',
  },
  {
    id: 'labour-act-1971',
    title:
      'Labour Act of 16 March 1971 (working time, overtime, Sunday and night work), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1971/03/16/1971031602/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'd63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee',
  },
  {
    id: 'royal-decree-213-1983',
    title:
      'Royal decree no. 213 of 26 September 1983 on working time in companies under the Joint Committee for Construction, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1983/09/26/1983021152/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '537ae5bdb8e84191d3ece2259dab552ed635f9b78ea57e3302867e020e349813',
  },
  {
    id: 'annual-holidays-laws-1971',
    title:
      'Laws on the annual holidays of employees, coordinated on 28 June 1971, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1971/06/28/1971062850/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '16d8c6ac45f740b82f15429242d5fd4d09de9db794723da6edd24301e2b3ecd8',
  },
  {
    id: 'annual-holidays-royal-decree-1967',
    title:
      'Royal decree of 30 March 1967 on the general implementing rules of the annual holidays laws, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1967/03/30/1967033001/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c',
  },
  {
    id: 'public-holidays-act-1974',
    title: 'Act of 4 January 1974 on public holidays, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1974/01/04/1974010407/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'cd5a68d6edf05ce2345115c172b276668b5e75e5e69e5b47c3bb937c2b16e0b8',
  },
  {
    id: 'work-rules-act-1965',
    title: 'Act of 8 April 1965 establishing work rules, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1965/04/08/1965040816/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '0029fbc50e0616ea50050cb4f5bf39b9388444b0119e0a585ce777a8b1752c8b',
  },
  {
    id: 'wage-protection-act-1965',
    title: 'Act of 12 April 1965 on the protection of employees’ wages, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1965/04/12/1965041207/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'a8b2ff0e53b3a84c6d1f7c536689f0ce5ef64ab2616e57f68bb6e94cc2ce52a8',
  },
  {
    id: 'social-documents-royal-decree-5-1978',
    title:
      'Royal decree no. 5 of 23 October 1978 on keeping social documents, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1978/10/23/1978102310/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'ebc64b7c59328c07396a5207ec404f6debdcf4ad3834e2e458e458036e421496',
  },
  {
    id: 'social-documents-royal-decree-1980',
    title:
      'Royal decree of 8 August 1980 on keeping social documents (individual account, personnel register rules), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1980/08/08/1980080803/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '89e075dbda2a8a0065b68cca1114f6e74a265a60fcd011d1912d114b4c76b349',
  },
  {
    id: 'posting-act-2002',
    title:
      'Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2002/03/05/2002012455/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '9666986e4942dc6b37413d7a2aa4fd0564f64fe41406fd324f300218125840f5',
  },
  {
    id: 'accidents-at-work-act-1971',
    title: 'Accidents at Work Act of 10 April 1971, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1971/04/10/1971041001/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '1b816f1e56085f72067a1ded5e44e670467ba2156aca6b5a0f618341843102fd',
  },
  {
    id: 'ten-year-liability-insurance-act-2017',
    title:
      'Act of 31 May 2017 on compulsory insurance of the ten-year civil liability of contractors, architects and other construction service providers, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2017/05/31/2017030353/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'da2461a6dbb2264cd9877a3230cdcab4552b2b483a356782d7e98f0acc09b81c',
  },
  {
    id: 'contractor-recognition-act-1991',
    title:
      'Act of 20 March 1991 on the recognition of contractors of works, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1991/03/20/1991014096/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'b94bafeed87e5cf66920b69f4960f3a90104cf6474198eaaa8b9c8fa73429d71',
  },
  {
    id: 'public-procurement-act-2016',
    title: 'Public Procurement Act of 17 June 2016, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2016/06/17/2016021053/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48',
  },
  {
    id: 'procurement-execution-rules-2013',
    title:
      'Royal decree of 14 January 2013 on the general execution rules of public procurement contracts, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2013/01/14/2013021005/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '5bb2beb7e3a837547cbeb2d14de64a645a0f9c2a69675e42671a49a2540d62cd',
  },
  {
    id: 'rsz-royal-decree-1969',
    title:
      'Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security (incl. art. 34bis, construction), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1969/11/28/1969112813/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '8c26e22b7b88f9443f40c645b5b47e638a49540a93436046e885f71f3b1f1593',
  },
  {
    id: 'eidas-regulation-910-2014',
    title:
      'Regulation (EU) No 910/2014 on electronic identification and trust services (eIDAS), Dutch text as published (art. 25: electronic signatures)',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:32014R0910',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '72707b1b8d2d5149f3a6479e114c9ebe520ff6451c56f9728451185f00c253a0',
  },
  {
    id: 'eidas-regulation-910-2014-consolidated-2024-05-20',
    title:
      'Regulation (EU) No 910/2014 on electronic identification and trust services (eIDAS), Dutch consolidated text of 20 May 2024, with the amendments of Regulation (EU) 2024/1183 (European Digital Identity Framework)',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02014R0910-20240520',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f521b39b20ced316dbd61b828435968e26b4b7e5a91fbe075494989197bcc186',
  },
  {
    id: 'eu-gpsr-regulation-2023-988',
    title:
      'Regulation (EU) 2023/988 on general product safety (GPSR), Dutch text as published; applies from 13 December 2024 and repeals Directive 2001/95/EC',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:32023R0988',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '993e90ddf0db87eccb6230882b3fc6a0355e73be0f9df9560be5d3a0a6235243',
  },
  {
    id: 'eu-distance-financial-services-directive-2023-2673',
    title:
      'Directive (EU) 2023/2673 amending Directive 2011/83/EU as regards financial services contracts concluded at a distance (incl. the withdrawal function, new art. 11a of Directive 2011/83/EU), Dutch text as published',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:32023L2673',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd6dcdfc59d58327a8040810fc07be608c805afcb63494c1e07ace1496b50b3dc',
  },
  {
    id: 'eu-odr-repeal-regulation-2024-3228',
    title:
      'Regulation (EU) 2024/3228 repealing Regulation (EU) No 524/2013 (online dispute resolution platform), Dutch text as published',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:32024R3228',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'fc80582d695082ffc6ca53b1b4767e1c024797deea1621d6102578f011f2dad8',
  },
  {
    id: 'eu-accessibility-act-directive-2019-882',
    title:
      'Directive (EU) 2019/882 on the accessibility requirements for products and services (European Accessibility Act), Dutch text as published; annex I holds the requirements',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:32019L0882',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bd47421380d55776e3cbd5a74f55130522698a5067a0db518749a5be9e04732f',
  },
  {
    id: 'price-indication-order-form-royal-decree-1996-06-30',
    title:
      'Royal decree of 30 June 1996 on the indication of prices of products and services and the order form (bestelbon), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1996/06/30/1996011196/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '81b5daef3c404482c55870ab87291d09bf827cb59ec3681a051601d10d3d09e4',
  },
  {
    id: 'email-advertising-royal-decree-2003-04-04',
    title:
      'Royal decree of 4 April 2003 regulating the sending of advertising by electronic mail (exceptions to prior consent), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2003/04/04/2003011238/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2a9d7245cf6189d1f17087f36c8845302ac0d09b7885c3180bfa494dce832ddb',
  },
  {
    id: 'qualified-archiving-standards-royal-decree-2019-03-29',
    title:
      'Royal decree of 29 March 2019 setting the reference numbers of standards for the qualified electronic archiving service (Code of Economic Law Book XII), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2019/03/29/2019011763/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c5f83826e9d8b99610d450866dd8c1c7c60eba37dded463e2c6c762fe348312a',
  },
  {
    id: 'judicial-code-part-5-seizure-1967',
    title:
      'Judicial Code, Part V: conservatory attachment, means of enforcement and collective debt settlement (arts. 1386 to 1675/26, incl. arts. 1409 to 1412 on the attachable part of wages), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1967/10/10/1967101056/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'cebedd72f0dc940f9538a2a15c14cd6840d2fdee31cfa9049334f127a82dbfc9',
  },
  {
    id: 'nlc-cba-82-outplacement-45-plus',
    title:
      'NLC collective agreement no. 82 of 10 July 2002 on outplacement for workers aged 45 and over who are dismissed, as amended by no. 82bis of 17 July 2007 (coordinated, Dutch)',
    url: 'https://cnt-nar.be/sites/default/files/documents/CAO-COORD/cao-082.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '6a1d6e60f4dd0b60c6b0217617355167e609ed68d5fea4a825e6a8ef47813ce5',
  },
  {
    id: 'judicial-code-part-4-civil-procedure-1967',
    title:
      'Judicial Code, Part IV: civil procedure (arts. 664 to 1385octiesdecies, incl. arts. 1034ter to 1034sexies), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1967/10/10/1967101055/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'db163440e46e70aae52b44efb1ea6dfdfccfecdc0bf6ba3991c0f8ab6f4d06d2',
  },
  {
    id: 'judicial-code-part-1-general-principles-1967',
    title:
      'Judicial Code, Part I: general principles (arts. 1 to 57, incl. service of documents and time limits, arts. 32 to 57), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1967/10/10/1967101052/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'cf352a4102d2b9a7d2eaf430dc5685a79d6e0f9e403100a502ddc42bae4d0166',
  },
  {
    id: 'judicial-code-part-3-competence-1967',
    title:
      'Judicial Code, Part III: competence (arts. 556 to 663, incl. art. 584 on interim measures by the president), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1967/10/10/1967101054/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6e0192aae4cf1df5c73af84a6d3ea69fd37fd02ca24579a3785512d1098306c1',
  },
  {
    id: 'judicial-code-part-6-arbitration-1967',
    title: 'Judicial Code, Part VI: arbitration (arts. 1676 to 1723), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1967/10/10/1967101057/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ccb9ed65dd3c4a95429e935f58af9bae5997be552a351aa7cb9b79635cfb9d71',
  },
  {
    id: 'judicial-code-part-7-mediation-1967',
    title:
      'Judicial Code, Part VII: mediation (arts. 1723/1 to 1737, inserted by the Act of 21 February 2005), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1967/10/10/1967101063/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '1b271345241943e356aa8ab2df33ae1e10ea2b9cceab2ed0def71b7f5368c395',
  },
  {
    id: 'epidemic-emergency-police-measures-act-2021-08-14',
    title:
      'Act of 14 August 2021 on administrative police measures during an epidemic emergency (Pandemic Act), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2021/08/14/2021021663/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7c930aeec8bf4ff86f993341d9243bf9016c96596af69c998581221c75939c85',
  },
  {
    id: 'covid-temporary-support-measures-act-2021-07-04',
    title:
      'Act of 4 July 2021 on temporary support measures following the COVID-19 pandemic, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2021/07/04/2021021315/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '80f0d5a4bced4f1a0c4b0508cf40295d9ab60b34d888723d1e5b1980fe991815',
  },
  {
    id: 'rva-t66-temporary-unemployment-amount-archive-2025-06-13',
    title:
      'RVA worker leaflet T66 on the temporary-unemployment benefit amount, Internet Archive copy of 13 June 2025 (not law)',
    url: 'https://web.archive.org/web/20250613033942/https://www.rva.be/burgers/tijdelijke-werkloosheid/hoeveel-bedraagt-uw-uitkering-bij-tijdelijke-werkloosheid',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b826c9f2eec98dbabaf62bf24a7fbe79b42660476f6edb67f2188a9ca149ae2c',
  },
  {
    id: 'pc124-drivers-working-time-royal-decree-2009-07-12',
    title:
      'Royal decree of 12 July 2009 on the working time of staff in some undertakings under the Joint Committee for Construction (PC 124): drivers carrying materials and tools to the sites, and drivers and loaders in the building-materials trade and ready-mixed concrete undertakings; replaces the decrees of 10 August 2005, 5 March 2006 and 12 August 2008, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2009/07/12/2009202306/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3a7737fed358cfb453d155a68e86b7b85ca1777182918a2f046038f57b4f7e7b',
  },
  {
    id: 'fps-finance-late-payment-rate-page',
    title:
      'FOD Financiën (Treasury) page on the statutory interest rate for late payment in commercial transactions (Act of 2 August 2002): 10.5% for the second half of 2026, legal interest rate 4.5% for 2026; guidance, not law',
    url: 'https://financien.belgium.be/nl/over_de_fod/structuur_en_diensten/algemene_administraties/thesaurie/rentevoet_betalingsachterstand_handelstransacties',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6e70fc93d1aaefcf48ea178287438cb14a789229a54deebcb31a38130df3f59b',
  },
  {
    id: 'fps-finance-legal-interest-rates-note-2026-h2',
    title:
      'FOD Financiën (Treasury) information note on the statutory interest rates, second half of 2026; guidance, not law',
    url: 'https://financien.belgium.be/sites/default/files/thesaurie/Fiche%20NL%20wettelijke%20rentevoeten%20tweede%20sem%202026.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '8c596d8699e5bd29a86f6f8b11b6f335f0ed833e9f2e9255dc80b346019b518a',
  },
  {
    id: 'camera-act-2007',
    title:
      'Act of 21 March 2007 regulating the installation and use of surveillance cameras (camera act), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2007/03/21/2007000528/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b606e69b8dfe7b9323ab028acdbe1e60d89ca0fdeb3cd6035c762c9242ed7e21',
  },
  {
    id: 'data-protection-authority-act-2017',
    title:
      'Act of 3 December 2017 establishing the Data Protection Authority, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2017/12/03/2017031916/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6a4b7fb4bd887bc890feef899d4ca61c361281a3b7ccc6c248ad390baef6a2e2',
  },
  {
    id: 'electronic-communications-act-2005',
    title: 'Act of 13 June 2005 on electronic communications, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2005/06/13/2005011238/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5a75d31313c884b26c0ad5f18173c1a49d5c6991807cf66c4546fa5ec42f64f8',
  },
  {
    id: 'nar-cao-102-insolvency-transfer',
    title:
      "National Labour Council collective agreement no. 102 on maintaining workers' rights when the employer changes in a transfer of an undertaking under judicial reorganisation, coordinated version",
    url: 'https://cnt-nar.be/sites/default/files/documents/CAO-COORD/cao-102.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '2b6946441ead1ea0f3fa2429cb3bacca23e0b8fc0ebb6628875020f5ceb4caa4',
  },
  {
    id: 'aggravated-risk-royal-decree-2008-12-23',
    title:
      'Royal decree of 23 December 2008 implementing the Accidents at Work Act of 10 April 1971 on disproportionately aggravated risks (prevention contribution of arts. 49bis and 49ter), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2008/12/23/2008022699/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ef998fa3ae0e99331ba457150025a45fd7d3b534505148f7b16e6c3fc722f803',
  },
  {
    id: 'fedris-terminology-accidents-at-work',
    title:
      'Fedris page on accidents-at-work terminology with the minimum and maximum base wage per year (from 1 January 2026: maximum EUR 58,096.10, minimum EUR 8,666.78); guidance, not law',
    url: 'https://www.fedris.be/nl/themas/definitie-en-verzekering-ao/terminologie',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '84c94f58ac4570e7cc96ff70d5dbde30064e082e5f3264f0170a6fab178d8357',
  },
  {
    id: 'attachable-wage-amounts-royal-decree-2025-12-03',
    title:
      'Royal decree of 3 December 2025 implementing art. 1409, § 2 of the Judicial Code (indexed amounts of the attachable and assignable part of wages for 2026), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/12/03/2025009304/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '9fdd465282efc1790eb837278cf0a8508d6ba2a7ff62f3a605cfa8b418b1a39b',
  },
  {
    id: 'protected-income-code-royal-decree-2006-07-04',
    title:
      'Royal decree of 4 July 2006 implementing art. 1411bis, §§ 2 and 3 of the Judicial Code (the code that marks protected income paid into a bank account), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2006/07/04/2006009525/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '978ffd9296770af88a9ca7eadce31cace0866d8114879037f1f42875fc7173e2',
  },
  {
    id: 'protected-income-account-royal-decree-2006-12-13',
    title:
      'Royal decree of 13 December 2006 implementing art. 1411quater, § 2, 3° of the Judicial Code (protection of credited protected income on a bank account), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2006/12/13/2006009991/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '601e09167e9ab7e3d98871164cac54c61b47466b9d622a9d18bf03278a96190c',
  },
  {
    id: 'social-criminal-law-amendment-act-2026-03-16',
    title:
      'Act of 16 March 2026 amending the Act of 5 March 1952 on criminal surcharges, the Social Penal Code and various provisions of social criminal law (new art. 101 sanction levels; in force with Books I and II of the Criminal Code), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2026/03/16/2026002190/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'de75f37210492bbc6b2c91e949aeb5b545bc41e78b700d35f121ea631df7c1ff',
  },
  {
    id: 'criminal-surcharges-act-1952-03-05',
    title:
      'Act of 5 March 1952 on criminal surcharges (opdeciemen) on criminal fines, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1952/03/05/1952030505/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '00b046d361889269e48e7089b6c2d0f25717029a7bb9e4b82a7c174ddddf9b70',
  },
  {
    id: 'labour-charges-reduction-act-2022-03-28',
    title:
      'Act of 28 March 2022 lowering charges on labour (art. 10 amends art. 275/5 WIB 92: the 30bis declaration condition and the agency-work conditions; art. 11 applies it to pay from 1 April 2022), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2022/03/28/2022031434/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '9d78ae13c66d9685357e3d7fbb290deb0c7ad9d6be14d0d7aaa1d30f57e70cca',
  },
  {
    id: 'vat-circular-2025-c-2',
    title:
      'VAT circular 2025/C/2 of 8 January 2025 on the reduced VAT rate for demolition and reconstruction of dwellings, extension of the transitional measures, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/6c9cbdbe-fc05-4ad7-84d3-dcb7d255e57e',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '9e71e29636fd2096275a0a5888a65422078371bf30617673f6cd757b19699871',
  },
  {
    id: 'income-tax-code-art-178-income-2025',
    title:
      'Income Tax Code 1992 art. 178 (indexation of amounts), version for income 2025, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/8aa9e0f7-fb51-4892-82ec-97ba8c0844da',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '8076805f315f24342538615efc58cc347ab6077782fbe154234a5bd78189d75f',
  },
  {
    id: 'income-tax-code-art-178-income-2026',
    title:
      "Income Tax Code 1992 art. 178 (indexation of amounts), version for income 2026; FisconetPlus's version for income 2027 (document dbd1d1fd-5338-4abf-81e1-68f5b37093cf) was byte-identical on 9 December 2026, FisconetPlus",
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/35053cb0-84b5-4efc-8492-07eed8ecb68b',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '36211c9081d72f144ded6ddfa5bf03305d30f734112c222de1227134e8336442',
  },
  {
    id: 'circular-2026-c-102-yearly-indexation',
    title:
      'Income tax circular 2026/C/102 of 3 December 2026 on the yearly indexation of the amounts for assessment years 2024, 2025 and 2026, its annexes (the circular itself is a cover note linking to them), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/911556e0-6465-4e3c-9d9f-a1817a357811',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '818f1c6ee1120f2b171ecbbe6997ca9b8a1008cdb4e0ce7ca7dbf00c6c671943',
  },
  {
    id: 'itc-royal-decree-art-63-19-income-2026',
    title:
      'Royal decree implementing the Income Tax Code 1992 (KB/WIB 92) art. 63/19 (overtime: withholding-tax reduction), version for income 2026, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/3041637e-6e3f-4341-b98d-c4c0e40b96a3',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '21f6d99b2ed106ac7ddd56c32aaa1131fc140cf29a31148d0b7a222f48450954',
  },
  {
    id: 'itc-royal-decree-art-95-1-income-2026',
    title:
      'Royal decree implementing the Income Tax Code 1992 (KB/WIB 92) art. 95/1 (overtime: exemption from paying over withholding tax), version for income 2026, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/7feb69be-d2c6-460d-b329-32a85dba60bc',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'ae74c5eac30621b4434c8310ffb6393b24a789def5fe776c36b390fda0c79164',
  },
  {
    id: 'programme-act-2006-12-27-gazette',
    title:
      'Programme Act (I) of 27 December 2006 as published in the Belgian Official Gazette of 28 December 2006 (numac 2006021362, p. 75178), Gazette text',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2006-12-28&numac=2006021362',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b7bb2165045279d610dfa7dd838928660aa8c1a241e85b44a922b61607ff19f2',
  },
  {
    id: 'pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr',
    title:
      'Royal decree of 7 October 2022 making the PC 124 training agreement of 16 December 2021 and its amendment of 12 May 2022 generally binding, French Gazette text of 30 January 2023 (numac 2022205126)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=fr&caller=summary&pub_date=2023-01-30&numac=2022205126',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '20196bdb48038f7d9aca90f17327d200f0d6d12f66b0b6a1b6b98a456ebd1335',
  },
  {
    id: 'pc124-dredging-binding-royal-decree-2014-02-21-fr',
    title:
      'Royal decree of 21 February 2014 making the PC 124 dredging agreement of 13 June 2013 generally binding, French Gazette text of 5 August 2014 (numac 2014012000)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=fr&caller=summary&pub_date=2014-08-05&numac=2014012000',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2e369ee5d5afbd5a3f0f5fdafcb650e2a7326c207765ba22ef8789862da92843',
  },
  {
    id: 'programme-act-2006-12-27-gazette-fr',
    title:
      'Programme Act (I) of 27 December 2006 as published in the Belgian Official Gazette of 28 December 2006 (numac 2006021362), French Gazette text',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=fr&caller=summary&pub_date=2006-12-28&numac=2006021362',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ffbc1a55f4fdd987d93fc7f228cbb3bb7fa9d3cd01b7acaaeef3f2c16a546efb',
  },
  {
    id: 'eea-joint-committee-decision-14-2013',
    title:
      'EEA Joint Committee Decision No 14/2013 of 1 February 2013 amending Annex VI (social security) to take in Regulation (EU) No 465/2012',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:22013D0014',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'eurlex-text',
    sha256: 'c765b9a774ea52dc0dd4c561a291bc9b5dd5239203d29747b5709e2d54ce60d8',
  },
  {
    id: 'eea-joint-committee-decision-101-2015',
    title:
      'EEA Joint Committee Decision No 101/2015 of 30 April 2015 amending Annex VI (social security) to take in Regulations (EU) No 1372/2013 and No 1368/2014',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:22016D1284',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'eurlex-text',
    sha256: 'a085f2ec2d6b793eb7185897bd978b50a4ca98a4de3d1d9baaf2d4d34b9963c2',
  },
  {
    id: 'eea-joint-committee-decision-246-2018',
    title:
      'EEA Joint Committee Decision No 246/2018 of 5 December 2018 amending Annex VI (social security) to take in Regulation (EU) 2017/492',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:22019D0340',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'eurlex-text',
    sha256: '2ba5e77728f99fba52089ad57414f9da04e2be240d006cb4d77805535d51df45',
  },
  {
    id: 'eea-joint-committee-decision-319-2023',
    title:
      'EEA Joint Committee Decision No 319/2023 of 8 December 2023 amending Annexes V and VI and Protocol 31 to take in Regulation (EU) 2019/1149 (European Labour Authority)',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:22024D1409',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'eurlex-text',
    sha256: '7399536c58b82ff329d0bade6d2937f11e1a2059092da46223fc1921d0c1e9c0',
  },
  {
    id: 'eea-constitutional-requirements-fulfilled-notice-2012-c-394-12',
    title:
      'Notice 2012/C 394/12 listing the EEA Joint Committee decisions whose constitutional requirements (EEA Agreement art. 103) were fulfilled, with their dates of entry into force (including Decision 76/2011: 1 June 2012)',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:22012D1220(01)',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'eurlex-text',
    sha256: 'a2f060f8c99088a961d0cb265b680fcdfc4e3043e9616ac354ed70e01b18c273',
  },
  {
    id: 'eu-switzerland-joint-committee-decision-1-2014',
    title:
      'EU-Switzerland Joint Committee Decision No 1/2014 of 28 November 2014 amending Annex II (social security) to take in Regulations (EU) No 1244/2010, 465/2012 and 1224/2012',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:22014D0947',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'eurlex-text',
    sha256: '562676abe01e1bc2bfd6b19f6081d9d832d477d7f86c52d5f901b2d05ad28708',
  },
  {
    id: 'eu-switzerland-joint-committee-decision-1-2020',
    title:
      'EU-Switzerland Joint Committee Decision No 1/2020 of 15 December 2020 amending Annex II (social security), rules for the United Kingdom after the transition period',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:22021D0137',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'eurlex-text',
    sha256: '0b052dd38cd894cab360ee6fd8bbd9ee1aafe9fb4e561e98d21fd9e16cdb7161',
  },
  {
    id: 'eu-uk-withdrawal-agreement-2020',
    title:
      'Agreement on the withdrawal of the United Kingdom from the EU and Euratom (OJ L 29, 31.1.2020), with Part Two, Title III on social security coordination',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:12020W/TXT',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'eurlex-text',
    sha256: 'b4a45814e418b131b6cc846c97cc8586d8ec869b0a0c91515eae081b70b9bd29',
  },
  {
    id: 'astrid-safety-commission-royal-decree-2008-07-25',
    title:
      'Royal decree of 25 July 2008 on the composition and working of the ASTRID safety commission, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2008/07/25/2008000755/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2ac5ede218af6922871d030054ccd3699e3df8e3542e220ebf32528856357474',
  },
  {
    id: 'astrid-coverage-criteria-royal-decree-2013-12-15',
    title:
      'Royal decree of 15 December 2013 setting the criteria for new building and infrastructure works that need ASTRID radio coverage, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2013/12/15/2013000848/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8b9bb8ecdf396268dd99ace792c140156a362252451fca132efb807e74abd3d4',
  },
  {
    id: 'nar-cao-98-12-eco-cheques',
    title:
      'National Labour Council collective agreement no. 98/12 of 24 February 2026 amending agreement no. 98 on eco-cheques (new list of products and services, from 1 June 2026)',
    url: 'https://cnt-nar.be/sites/default/files/documents/nl/cao-cct-98-12_2.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'a6288e93461d106e145be3ba20c1592c4650be71f3b8537480fd039e66ac150e',
  },
  {
    id: 'nar-cao-98-12-binding-royal-decree-2026-03-22',
    title:
      'Royal decree of 22 March 2026 making National Labour Council agreement no. 98/12 generally binding (Gazette 1 April 2026), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/03/22/2026002149/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '85e9decaec0b68a0e6f1c047706aec9065e900b97b997e6b98b7202de717e776',
  },
  {
    id: 'nar-cao-179-landing-jobs-2026-2027',
    title:
      'National Labour Council agreement no. 179 of 21 October 2025 setting for 1 January 2026 to 31 December 2027 the interprofessional framework for landing jobs (age limit 55) for workers with a long career, a heavy job or from a company in difficulty or restructuring',
    url: 'https://cnt-nar.be/sites/default/files/documents/nl/cao-179_2.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'afc5998b9be57cf2ba0bdda3ba05152df4ce660ccbe9a78380b4d93cc5805780',
  },
  {
    id: 'nar-cao-179-binding-royal-decree-2025-12-19',
    title:
      'Royal decree of 19 December 2025 making National Labour Council agreement no. 179 generally binding (Gazette 31 December 2025), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/12/19/2025008857/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'eee0984fc31380665d9fcefa4d3911c533059a75c99fb9000281c521fcba2d85',
  },
  {
    id: 'nar-cao-180-landing-jobs-2028-2029',
    title:
      'National Labour Council agreement no. 180 of 21 October 2025 setting for 1 January 2028 to 30 June 2029 the interprofessional framework for landing jobs (age limit 55) for workers with a long career, a heavy job or from a company in difficulty or restructuring',
    url: 'https://cnt-nar.be/sites/default/files/documents/nl/cao-180_2.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '632c667eb002440da704bf6fbded98ba56555b3e47a408270fa5febf3ddd7386',
  },
  {
    id: 'nar-cao-180-binding-royal-decree-2025-12-19',
    title:
      'Royal decree of 19 December 2025 making National Labour Council agreement no. 180 generally binding (Gazette 31 December 2025), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/12/19/2025008855/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e9fbb136c946038d342867fc5f05ae9c8a757c1670d46843cde8c15d71addc99',
  },
  {
    id: 'nar-cao-184-health-index-base-2025',
    title:
      'National Labour Council agreement no. 184 of 4 February 2026 on converting the health index from base 2013 to base 2025 in collective agreements',
    url: 'https://cnt-nar.be/sites/default/files/documents/nl/cao-cct-184.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '8ad6830c9e377af52b900ccfff5e8671ffaed24316eab1d305e440ebf592900b',
  },
  {
    id: 'nar-cao-184-binding-royal-decree-2026-04-30',
    title:
      'Royal decree of 30 April 2026 making National Labour Council agreement no. 184 generally binding (Gazette 8 May 2026), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/04/30/2026201012/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4f5f9001dada06b4b9a18c104841852a980f6a6301077c2187b3d1884fca7a81',
  },
  {
    id: 'nar-cao-98-12-binding-royal-decree-gazette-2026-04-01',
    title:
      'Royal decree of 22 March 2026 making National Labour Council agreement no. 98/12 binding, with the agreement and its annexed list of eco-cheque products and services (Dutch and French, printed as images), as published in the Belgian Official Gazette of 1 April 2026, first edition (excerpt: PDF pages 49 to 55, Gazette pages 19635 to 19641)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2026/04/01_1.pdf#page=49',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '44277d56e67d6b78f8af02259992e987678cd0e635976d616a1bf18e1498fecc',
    excerptOf: {
      originalSha256: '2ff279d88ff8c97ad8e9b54bc4696ee7f91f36f19bd8addad99f84f2b02ec62d',
      pages: '49-55',
    },
  },
  {
    id: 'pc200-cao-2016-06-09-eco-cheques',
    title:
      "PC 200 collective agreement of 9 June 2016 on eco-cheques (134425/CO/200), deposited text; binding royal decree of 31 January 2017 (Gazette 14 February 2017) per FOD WASO's agreement search, read 9 December 2026, not in the copy",
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/200/200-2016-009414.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    sha256: 'ee0f07e40353c8e95380cd4c4a06d1cb90bbfb1bb0e3841717d067cf986fabfd',
    ext: 'pdf',
  },
  {
    id: 'nar-cao-98bis-binding-royal-decree',
    title:
      'Royal decree of 24 March 2011 making binding National Labour Council agreement no. 98bis of 21 December 2010 amending agreement no. 98 on eco-cheques (102839/CO/300), with the agreement annexed; Gazette 2011-04-08',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2011-04-08&numac=2011200818',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '47377a75da73dfe40d70558649f73122c9875e0210a2d61c2a16fb86434d4630',
  },
  {
    id: 'nar-cao-98ter-binding-royal-decree',
    title:
      'Royal decree of 28 April 2015 making binding National Labour Council agreement no. 98ter of 24 March 2015 amending agreement no. 98 on eco-cheques (126264/CO/300), with the agreement annexed; Gazette 2015-05-12',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2015-05-12&numac=2015201872',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b346f975151061223bb5f4cbfa973a5ec4110f486b948376b633cc2b95668277',
  },
  {
    id: 'nar-cao-98quater-binding-royal-decree',
    title:
      'Royal decree of 13 May 2016 making binding National Labour Council agreement no. 98quater of 26 January 2016 amending agreement no. 98 on eco-cheques (131252/CO/300), with the agreement annexed; Gazette 2016-06-02',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2016-06-02&numac=2016201848',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3dab2c4f01e0e93051a1398ca33d1a4381797e19d331ea764b6bbce195ef2d7e',
  },
  {
    id: 'nar-cao-98quinquies-binding-royal-decree',
    title:
      'Royal decree of 2 November 2017 making binding National Labour Council agreement no. 98quinquies of 23 May 2017 amending agreement no. 98 on eco-cheques (139889/CO/300), with the agreement annexed; Gazette 2017-11-21',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2017-11-21&numac=2017205666',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '60b4bd1274a77588156e3b54df84d346b8e2cae1dca912dc2936faafca9d4cdf',
  },
  {
    id: 'nar-cao-98-6-binding-royal-decree',
    title:
      'Royal decree of 17 August 2019 making binding National Labour Council agreement no. 98/6 of 16 July 2019 amending agreement no. 98 on eco-cheques (152788/CO/300), with the agreement annexed; Gazette 2019-09-10',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2019-09-10&numac=2019203597',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '726e1206e62d8febf6c3137b79dac98d0e62d1db2fcbeed88aa71e9a4462dec2',
  },
  {
    id: 'nar-cao-98-7-binding-royal-decree',
    title:
      'Royal decree of 28 March 2021 making binding National Labour Council agreement no. 98/7 of 3 March 2021 amending agreement no. 98 on eco-cheques (163667/CO/300), with the agreement annexed; Gazette 2021-05-05',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2021-05-05&numac=2021040985',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bfef344d44313a53155496b5a86f69879deaf5bed2fac2b95b5ae8aaac4fb021',
  },
  {
    id: 'nar-cao-98-8-binding-royal-decree',
    title:
      'Royal decree of 16 September 2021 making binding National Labour Council agreement no. 98/8 of 13 July 2021 amending agreement no. 98 on eco-cheques (166860/CO/300), with the agreement annexed; Gazette 2021-10-04',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2021-10-04&numac=2021032799',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '57f99bd9157607d3355c54d7e6801762a8efd491084ffbc95e9b17266156753e',
  },
  {
    id: 'nar-cao-98-9-binding-royal-decree',
    title:
      'Royal decree of 15 March 2022 making binding National Labour Council agreement no. 98/9 of 21 December 2021 amending agreement no. 98 on eco-cheques (169873/CO/300), with the agreement annexed; Gazette 2022-05-05',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2022-05-05&numac=2022040424',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b7afed6a4c37eb0eca839ec6b51719ffee214d1afbb6ae92bd97b999ddc39c35',
  },
  {
    id: 'nar-cao-98-10-binding-royal-decree',
    title:
      'Royal decree of 7 April 2023 making binding National Labour Council agreement no. 98/10 of 24 January 2023 amending agreement no. 98 on eco-cheques (178037/CO/300), with the agreement annexed; Gazette 2023-06-28',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2023-06-28&numac=2023041347',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd6ce2e57917e8746e9e4d0d1a59301e1cc9fc4fa01d58de559dfe1b93b306774',
  },
  {
    id: 'nar-cao-98-11-binding-royal-decree',
    title:
      'Royal decree of 23 October 2025 making binding National Labour Council agreement no. 98/11 of 15 July 2025 amending agreement no. 98 on eco-cheques (194641/CO/300), with the agreement annexed; Gazette 2025-11-05',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2025-11-05&numac=2025006046',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '737541792e265d2ee8eb1078d7aa04506f7c9cffa06d795ab215c7be2fb8518f',
  },
  {
    id: 'kb-wib-92-amendment-royal-decree-2017-05-22',
    title:
      'Royal decree of 22 May 2017 with various provisions amending the royal decree implementing the Income Tax Code 1992 (KB/WIB 92); art. 7 rewrites art. 63/19 (overtime), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2017/05/22/2017030371/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '9307dff0dce55fbccca862e3d8f6e17e4c3bc158e1fccdb923019c7f4d67a82d',
  },
  {
    id: 'kb-wib-92-amendment-royal-decree-2006-08-22',
    title:
      'Royal decree of 22 August 2006 amending the KB/WIB 92 on the withholding-tax return (inserts art. 95/1), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2006/08/22/2006003400/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b2e325957c7bfcdc213d65a29d57773e63a83c1f3ec444bad91e61c175a38118',
  },
  {
    id: 'kb-wib-92-amendment-royal-decree-2007-12-20',
    title:
      'Royal decree of 20 December 2007 amending the KB/WIB 92 to implement art. 275/6, last paragraph, ITC 92 (sports practitioners), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2007/12/20/2007003618/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c2e0b0073a91cf2e2957c22b35c66c4332de909bf03c06a64d151bf43cfcabb0',
  },
  {
    id: 'pc200-eco-cheques-binding-royal-decree-2017-01-31',
    title:
      'Royal decree of 31 January 2017 making binding the PC 200 agreement of 9 June 2016 on eco-cheques (134425/CO/200), with the agreement annexed; Gazette 14 February 2017',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2017-02-14&numac=2017010207',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3c90e28256f825b8bcd953d81403fc4902973b8f111ed13665bb8f393aff5873',
  },
  {
    id: 'pc124-eco-cheques-binding-royal-decree-2024-09-12',
    title:
      'Royal decree of 12 September 2024 making binding the PC 124 agreement of 26 June 2023 on eco-cheques (181687/CO/124), with the agreement annexed; Gazette 7 October 2024',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2024-10-07&numac=2024204310',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ed69dc976843598ea64fe012286caf985562faa893cbd95cd188258f85b2a9c7',
  },
  {
    id: 'pc124-cao-2023-06-26-eco-cheques',
    title:
      'PC 124 collective agreement of 26 June 2023 on eco-cheques (181687/CO/124), deposited text; ended on 31 March 2026 by the agreement of 19 March 2026',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-011885.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'c1a6802a9c7dcf4af7c0a467b23dbf2a2222daddab018d31ec18283a2b3edf94',
  },
  {
    id: 'kb-wib-92-amendment-royal-decree-2006-12-21',
    title:
      'Royal decree of 21 December 2006 amending the KB/WIB 92 on withholding taxes and the minimum taxable profit, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2006/12/21/2006003599/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '0749c346579e0df5fb1057bc11dee54f9332acdbd771b8c86c70281abbb853dc',
  },
  {
    id: 'kb-wib-92-amendment-royal-decree-2007-03-12',
    title:
      'Royal decree of 12 March 2007 amending the KB/WIB 92 on the exemption from paying over withholding tax, with various provisions, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2007/03/12/2007003134/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ec60a613bf6471893919ac3509a0415f222348a4e0cbc96cd7e4954bf439be3e',
  },
  {
    id: 'kb-wib-92-justel-amendments-table',
    title:
      'Royal decree of 27 August 1993 implementing the Income Tax Code 1992 (KB/WIB 92), Justel page; its consolidation is suspended, so the page holds the table of amending acts with the articles each changed',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1993/08/27/1993082751/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '80bdb972939314fab2a28b4a5f56975c14558ef641cc5c28b5032696987acfb4',
  },
  {
    id: 'kb-wib-92-amendment-royal-decree-2009-01-27',
    title:
      'Royal decree of 27 January 2009 amending certain provisions of the KB/WIB 92, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2009/01/27/2009003049/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '544da8d9c9a5197a5f38266d24b99a3e97d6b44cccf1c09af4207ebad3f4d4c9',
  },
  {
    id: 'kb-wib-92-amendment-royal-decree-2009-07-31',
    title:
      'Royal decree of 31 July 2009 amending the KB/WIB 92 on the exemption from paying over withholding tax, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2009/07/31/2009003292/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6acdf90af3d9a2d919db7fdce32c0b5308bec4a4dc7f54c9fb0fc6c7ea0afe5d',
  },
  {
    id: 'kb-wib-92-amendment-royal-decree-2013-12-15',
    title:
      'Royal decree of 15 December 2013 amending the KB/WIB 92 on withholding tax (published 18 December 2013; replaces Annex III from 1 January 2014; does not amend art. 95/1), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2013/12/15/2013003416/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '1abde6e869c49bbbad71c396180f7b8f415ccf7e164ed0ed965d5e2328b94c3d',
  },
  {
    id: 'kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7',
    title:
      'Royal decree of 15 December 2013 amending the KB/WIB 92 on the exemption from paying over withholding tax under art. 275/7, fourth paragraph, ITC 92 (published 20 December 2013; adds a third paragraph to art. 95/1), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2013/12/15/2013003421/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '26aa32436106da9692c038e7e1d4642afe3f1227ec748dcd9140bd66966f4c21',
  },
  {
    id: 'programme-act-2021-12-27',
    title:
      'Programme Act of 27 December 2021, Justel consolidated text; arts. 3 and 12 concern art. 95/1 of the KB/WIB 92 (overtime, employer side)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2021/12/27/2021043625/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5d0e2c6f7b1640925281b14c2df48a85b1f3f87cfd21859ee2699381197b5990',
  },
  {
    id: 'pc124-cao-2016-02-11-travel-baremas',
    title:
      'PC 124 collective agreement of 11 February 2016 (132620/CO/124) amending the 2014 travel agreement, with Baremas A and B from 1 February 2016 annexed (historical; the 2014 agreement ended on 30 November 2019)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2016-001778.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '8fa826c0804b9a7a987be6b1ad122f252fcb1784b96e04142b19ffda81e215ae',
  },
  {
    id: 'synergrid-g6-02-gas-non-conformity-2005-fr',
    title:
      'Synergrid G6/02 (French), procedure for a non-conforming customer gas installation when a meter is opened, version of 11 April 2005',
    url: 'https://www.synergrid.be/images/downloads/g6-02-fr-procedure-non-conformite-installation-client-final-v20050411.pdf',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '8eaa76e5382ba08eb6bd0313f96add6c8393dadac6492528a8c248766091d20f',
  },
  {
    id: 'flemish-traffic-regulation-start-date-decree-2026-06-26',
    title:
      'Flemish government decree of 26 June 2026 amending the decree of 19 July 2024 as regards the date of entry into force (Gazette 10 July 2026), Codex text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1042175/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '1e033cb0c005746b5b58276951c230182a253db87e80460adc4c0a93e5e16a78',
  },
  {
    id: 'fisconet-circular-2026-c-6-indexation-freeze',
    title:
      'FOD Financien circular 2026/C/6 on not indexing certain tax amounts (Income Tax Code art. 178, para. 5), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/3ee153b5-6411-4ba0-9d35-1b857dfb233f',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'a1731e2130fc83f2660e572b826620b9ceb1f38bbd00d2b9321e51f6110d1a83',
  },
  {
    id: 'rsz-fbz-table-2026-4',
    title:
      'RSZ table of the subsistence-fund contributions collected with the DmfA, quarter 4/2026 (situation on 1 October 2026), per employer category; not law',
    url: 'https://www.socialsecurity.be/site_nl/Infos/instructs/documents/xls/FBZ_4-2026.xlsx',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'xlsx',
    sha256: '01eb31def0cf9587976db45dc36dfc68c7d9fe68fc95f0dcbc93886d529f8021',
  },
  {
    id: 'rsz-fbz-table-2027-1',
    title:
      'RSZ table of the subsistence-fund contributions collected with the DmfA, quarter 1/2027 (situation on 1 January 2027), per employer category; not law',
    url: 'https://www.socialsecurity.be/site_nl/Infos/instructs/documents/xls/FBZ_1-2027.xlsx',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'xlsx',
    sha256: '7fb7a2732bde9084a31ddca22a858032bd94eb5e99f3457f41ec7666c01a8003',
  },
  {
    id: 'asr-accident-xml-schemas-2026-3',
    title:
      'Social security portal XML schemas of the accident-at-work declaration (ASR scenarios 1 to 4), version 2026/3',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/drs/fat/documents/zip/AOATZIP_2026_3.zip',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'zip',
    sha256: '72d3bb22c1c2f57619fe52897ad97f9f433e7aa8290daa3cd40b5e8cb4b68017',
  },
  {
    id: 'flemish-klip-decree-2008',
    title:
      'Flemish decree of 14 March 2008 on underground cables and pipes (KLIP decree) (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1016754/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'c66b5af426278b53fcf1d0edc4baabcc76dec062c3f283a8ff065c26a9f4cb22',
  },
  {
    id: 'flemish-materials-decree-2011',
    title:
      'Flemish decree of 23 December 2011 on sustainable management of material cycles and waste (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1021295/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '5775fd240433226087bde89bda8b62f4fdd5151bdc76da873413d966ac084398',
  },
  {
    id: 'flemish-vlarema-2012',
    title:
      'Flemish government decree of 17 February 2012 establishing VLAREMA (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1021756/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a',
  },
  {
    id: 'wellbeing-at-work-code-2017',
    title:
      'Codex on well-being at work of 28 April 2017 (Books I to X, incl. Book V title 2 temporary or mobile construction sites), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2017/04/28/2017A10461/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d',
  },
  {
    id: 'civil-code-1804-contracts-part',
    title:
      'Old Civil Code, Book III titles VI to XIII (art. 1582-2010), incl. art. 1792 ten-year liability and art. 1798-1799 subcontractor direct claim; arts. 1787-1799 repealed from 1 September 2027 by the Act of 22 July 2026 (art. 45), still applying to contracts concluded before unless the parties chose Book 7 (art. 49), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1804/03/21/1804032154/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '010549e533abe15591087ea646d0e21b266db714d3d1885dc040643dde9a288d',
  },
  {
    id: 'civil-code-1804-limitation-part',
    title:
      'Old Civil Code, Book III titles XIV to XX (arts. 2011 to 2281), incl. limitation and its interruption (arts. 2219 et seq., 2244, 2262bis), art. 2270 ten-year discharge of architects and contractors and art. 2277ter, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1804/03/21/1804032155/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '175f1dc833a95b357dfdc85e45be0dcaed3394805d8aba06a3075b88a799dc02',
  },
  {
    id: 'civil-code-book-3-property-2020',
    title:
      'Civil Code Book 3 (property), Act of 4 February 2020, consolidated, incl. neighbour nuisance (art. 3.101), servitudes and views',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2020/02/04/2020A20347/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c813505f343a5e768caa47e5ff1be5221118047cd4aa0664d2d4d7f42c1cf732',
  },
  {
    id: 'civil-code-book-3-act-2020-02-04',
    title:
      'Act of 4 February 2020 introducing Book 3 property of the Civil Code (Gazette 17 March 2020), Justel text of the Act',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2020/02/04/2020020347/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '0d762161c97dc94d9e257c14bd710961ff1103f07c0f1053a0832d15e78a5eb7',
  },
  {
    id: 'vat-rates-royal-decree-20-1970',
    title:
      'Royal decree no. 20 of 20 July 1970 on VAT rates (articles only; the rate tables of the annex are not in the Justel text), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1970/07/20/1970072012/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '44d554d7d3b2288082fc5c27dcdb36842abd45488f145357603be5a1c4a2edb0',
  },
  {
    id: 'brussels-public-road-works-ordinance-2018',
    title: 'Brussels ordinance of 3 May 2018 on works on the public road, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/ordonnantie/2018/05/03/2018012008/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '4b17bfff58bafe90fae21557f6819fd5c35f926657ce0ee7cbc8289edfc486eb',
  },
  {
    id: 'brussels-public-road-works-ordinance-2018-implementing-decrees-list',
    title:
      'Justel list of the implementing decrees of the Brussels ordinance of 3 May 2018 on works on the public road (numac 2018012008)',
    url: 'https://www.ejustice.just.fgov.be/cgi_loi/article.pl?language=nl&arrexec=1&lg_txt=n&type=&sort=&numac_search=2018012008&cn_search=2018050308&caller=eli&&view_numac=2018050308nl',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'html',
    sha256: 'bb4c70ea75963b9303f65f6133da75092e1389b7df4d4e92041fc4bb05a343c4',
  },
  {
    id: 'brussels-planning-code-cobat-2004',
    title: 'Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/ordonnantie/2004/04/09/2004A31182/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '35ad18ccbdd033ff50e69de1b30956c6e7dfde7abb1235228bead8aeff6435f9',
  },
  {
    id: 'walloon-planning-code-codt-2016',
    title:
      'Walloon Code of Territorial Development (CoDT) of 20 July 2016, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/decreet/2016/07/20/2016A05561/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'be3df1ef9b64951ad9def80529e8eb08e4fd4567a39bdbfbfb5e229e3ed479e7',
  },
  {
    id: 'walloon-lez-decree-2019',
    title:
      'Walloon decree of 17 January 2019 on air pollution from vehicle traffic (low-emission zones), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/decreet/2019/01/17/2019200758/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '7e1eff116eb045fc94186257aa78ddcdae8885361b0730c282787325762a373b',
  },
  {
    id: 'brussels-lez-decree-2018',
    title:
      'Brussels government decree of 25 January 2018 establishing a low-emission zone, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2018/01/25/2018030279/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '2305d759a8375bf80c80f980fcb68b40c577163e8bcd73330bf4162deb7674c7',
  },
  {
    id: 'flemish-lez-decree-2015',
    title: 'Flemish decree of 27 November 2015 on low-emission zones (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1026220/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'fe615328812dfe24457ed8ffb62111ba4cb8fec6dbd8cf2347a79008f6984f76',
  },
  {
    id: 'flemish-lez-government-decree-2016',
    title:
      'Flemish government decree of 26 February 2016 on low-emission zones (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1026568/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '17924cb5278dc97fcf25d5966e20f10464335702ab971aff6981b612b3adaad1',
  },
  {
    id: 'flemish-energy-decree-2010',
    title:
      'Flemish government decree of 19 November 2010 on general energy policy provisions (Energiebesluit, incl. energy premiums) (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1019755/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a',
  },
  {
    id: 'vat-code-art-60',
    title: 'VAT Code art. 60 (keeping invoices and records), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/a3bb9145-231a-407d-9502-b1a50db14299',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '85a090d24d55868484f38f9645e0fd298d19ee8565b33e97e4caabcb70ed32d2',
  },
  {
    id: 'income-tax-code-art-315',
    title:
      'Income Tax Code 1992 art. 315 (producing books and documents on request), income 2026, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/e1db746b-7884-46ca-b1a3-4554d2617568',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '98aab22e9847d6f77a9540d97655d88a9ee02b1f92a74a43d7fa09f934099f08',
  },
  {
    id: 'vat-rates-table-a-xxxi',
    title:
      'RD no. 20 on VAT rates, annex table A, rubric XXXI (6% for work on private homes at least ten years old), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/8f627871-6578-4c8c-b940-90254775d040',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'b9d3c3f658302d04692c7abd9d536d51bcc528fea49047e8d24ff19ed7af32c0',
  },
  {
    id: 'vat-rates-table-a-xxxvii',
    title:
      'RD no. 20 on VAT rates, annex table A, rubric XXXVII (demolition and rebuilding of homes), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/7fbae3da-acd4-441f-abdf-1f5d0a2e50ea',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'a6155bf1d627b571e1fc52f771605d5ac1ad367ef2eaa5364a3c585e8c40d74b',
  },
  {
    id: 'brussels-renovation-premiums-decree-2022',
    title:
      'Brussels government decree of 31 March 2022 on premiums for improving the housing environment (RENOLUTION premiums), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2022/03/31/2022031617/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '6cc8b62869217d132cecd62873420a77de2f548053f529121281b2701157d7b3',
  },
  {
    id: 'brussels-renovation-premiums-ministerial-decree-2022',
    title:
      'Ministerial decree of 31 March 2022 implementing the Brussels decree on premiums for improving the housing environment, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2022/03/31/2022032301/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '1bc4d0d318af55935c9c3db11f31dc09e6440daab1bc724b15211a64920bcd28',
  },
  {
    id: 'brussels-renovation-premiums-decree-2022-implementing-decrees-list',
    title:
      'Justel list of the implementing decrees of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (RENOLUTION, numac 2022031617)',
    url: 'https://www.ejustice.just.fgov.be/cgi_loi/article.pl?language=nl&arrexec=1&lg_txt=n&type=&sort=&numac_search=2022031617&cn_search=2022033114&caller=eli&&view_numac=2022033114nl',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'html',
    sha256: 'b00fe34edd9b8984453085325ab34aa4c8c7d76e4fa29ab2d5eca844e002bc29',
  },
  {
    id: 'walloon-road-works-decree-2009',
    title:
      'Walloon decree of 30 April 2009 on information, coordination and organisation of works under, on or above roads and watercourses, Wallex consolidated text (French)',
    url: 'https://wallex.wallonie.be/eli/loi-decret/2009/04/30/2009202577',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '95ff8cdfcbf863a5e355169fa4a37418ebaff69f666347419ff473bc2c2b899b',
  },
  {
    id: 'walloon-housing-premiums-decree-2019',
    title:
      'Walloon government decree of 4 April 2019 on premiums for an energy audit, follow-up reports and energy-saving and renovation investments in a home, Wallex consolidated text (French)',
    url: 'https://wallex.wallonie.be/eli/arrete/2019/04/04/2019203007',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8ff571792c9365f9a93e07aafdd0f5f5e431a77a3017293eed5e10b7fc59b20e',
  },
  {
    id: 'civil-code-book-7-act-2026',
    title:
      'Act of 22 July 2026 inserting Book 7 special contracts into the Civil Code and amending the Breyne Act, the ten-year liability insurance Act and other acts (Belgian Official Gazette 23 September 2026, in force 1 September 2027), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2026/07/22/2026005775/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66',
  },
  {
    id: 'civil-code-book-7-2026',
    title:
      'Civil Code Book 7 special contracts (incl. title 4 service and building contracts), in force 1 September 2027, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2026/07/22/2026A05775/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'FUTURE_EFFECTIVE',
    effectiveFrom: '2027-09-01',
    ext: 'html',
    sha256: '3d899d0309d564ec2ee30577772c965cc7ee513e70ab104fe95db29cc1c8756e',
  },
  {
    id: 'vat-rates-royal-decree-20-coordinated',
    title:
      'Royal decree no. 20 of 20 July 1970 on VAT rates, articles and annex, unofficial coordination no. 39 (last amended by RD of 14 February 2026), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/52d3e79e-132b-4ac6-8ce6-fb79b9634d59',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'SECONDARY_SOURCE',
    ext: 'fisconet',
    sha256: 'dba90345cee8e62a2883293b7b60717e2350df0f223450f5fd1d6badb201fbbc',
  },
  {
    id: 'flemish-energy-decree-2009',
    title:
      'Flemish decree of 8 May 2009 on general energy policy provisions (Energiedecreet, incl. EPB duties) (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1018092/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c',
  },
  {
    id: 'pc124-minimum-wages-2026',
    title:
      'Joint committee 124 (construction) minimum hourly wages by category, in force on 5 December 2026 (FOD WASO minimumlonen.be)',
    url: 'https://www.minimumlonen.be/document.html?jcId=c206d961982d4ec6b997c7a485e0bf32&date=05%2F12%2F2026',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bf2f82f9346a3bb599aca5fa63af440b07eb5a3a49d2872a672ca2a763f1de16',
  },
  {
    id: 'cleaning-attendance-royal-decree-2024',
    title:
      'Royal decree of 15 May 2024 implementing articles 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (registration of presence for cleaning, in force 1 September 2024), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/05/15/2024200512/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd728e36457f0f870f802ffbffc0634f0c1599808622f5fb6c2d8d0394f16eee0',
  },
  {
    id: 'threshold-royal-decree-2016-02-15',
    title:
      'Royal decree of 15 February 2016 executing art. 31bis, para. 2 of the Welfare Act of 4 August 1996 (EUR 500,000 attendance registration threshold, in force 1 March 2016), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2016/02/15/2016022061/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '47b5d4b99062bd676e21d1b3267ced76d2c631df6f1a1e2abe2f36fb28b5a7d6',
  },
  {
    id: 'vat-code-art-53',
    title: 'VAT Code art. 53 (incl. para. 2bis structured electronic invoices), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/773cb22d-053e-4d4d-ae1f-7ddadab87d78',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'd3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca',
  },
  {
    id: 'pc124-barema-a-2026-02-01',
    title:
      'PC 124 barema A (workers travelling by train): weekly travel cost refund and daily mobility allowance from 1 February 2026, under the CAO of 30 September 2019; copy published by ABVV Algemene Centrale, a signatory union (the registry deposit itself is not online)',
    url: 'https://www.accg.be/sites/default/files/kb_articles/019fada1-b8a4-48e3-98a5-c51a1bc67da2/nl/01.02.2026%20-Bar%C3%A8me%20A%20-mobilit%C3%A9%20transport.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'afcb34a54059475c675ea619a1ddb66807d31178b9f3888c022d2a768262b80d',
  },
  {
    id: 'pc124-barema-b-2026-02-01',
    title:
      'PC 124 barema B (workers travelling by other means): weekly travel cost refund and daily mobility allowance from 1 February 2026, under the CAO of 30 September 2019; copy published by ABVV Algemene Centrale, a signatory union (the registry deposit itself is not online)',
    url: 'https://www.accg.be/sites/default/files/kb_articles/01a13938-d85b-4361-941d-ba663f5ea637/fr/BAREME%20B.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '80376395ef9dcf74d42bd4cd572330dcdd5b401d2805f83534dee64638eb7328',
  },
  {
    id: 'vat-royal-decree-3-art-11',
    title:
      'VAT royal decree no. 3 of 10 December 1969 on deductions, art. 11: books and documents on investment goods kept 15 years (buildings, art. 9, para. 2) or 25 years (art. 9, para. 3), and the table of investment goods (FisconetPlus, current version)',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/550be805-7f38-46a9-a501-a91d0cb3cf64',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '602b908235cc9ae33b25cce7c7194cca795c456f17f2c25964096efb95b24c44',
  },
  {
    id: 'limosa-royal-decree-2007-03-20',
    title:
      'Royal decree of 20 March 2007 executing chapter 8 of title IV of the Programme Act (I) of 27 December 2006 (Limosa): exempted categories of posted workers and self-employed, and the risk sectors for posted self-employed, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2007/03/20/2007022443/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '583ce7a2125a0384511ed572bd613f0f961b693b842edb75f3df394b619c9caa',
  },
  {
    id: 'brussels-lez-gazette-2022-07-11',
    title:
      'Belgian Official Gazette of 11 July 2022 with the Brussels government decree of 30 June 2022 amending the LEZ decree of 25 January 2018, including the full text of annexes 1 and 2 as replaced (Justel shows them as images)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2022/07/11_1.pdf',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '3483117977a423515e97247516897082621c1847019cc1bdcec7b07810ac3b9c',
  },
  {
    id: 'brussels-lez-report-erratum-gazette-2022-10-13',
    title:
      'Belgian Official Gazette of 13 October 2022, erratum to the Brussels government decree of 30 June 2022 amending the LEZ decree of 25 January 2018 (act 2022/15259 of 11 July 2022): publishes the report to the government left out on 11 July 2022 (numac 2022033418), Dutch text',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2022-10-13&numac=2022033418',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '10b30364bf3ae56ff1f265d71e486446e6658d0aea502ce59b2a41aef093e8d5',
  },
  {
    id: 'brussels-lez-decree-2024-03-14',
    title:
      'Brussels government decree of 14 March 2024 amending the LEZ decree of 25 January 2018; art. 7 changes one cell of annex 1 (Euro Ve to Euro VIe)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/03/14/2024002730/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'deefea5e79e5dcc2bd50737c1e2ba04ac07679da62b87fc099438580408be85e',
  },
  {
    id: 'flemish-permit-government-decree-2015',
    title:
      'Flemish government decree of 27 November 2015 implementing the environmental permit decree of 25 April 2014 (Omgevingsvergunningsbesluit) (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1026496/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'e59bf004a362ca1fc567824c31ea42270f7ce6cbdb717db23103cd11aaf2955e',
  },
  {
    id: 'pc124-cao-2022-05-12-basic-safety',
    title: 'PC 124 CAO of 12 May 2022 on basic safety training (deposit 174204)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2022-010029.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '21089ddd45840b60e75e6f70581660376060f63e497b4ae203fc2257e83ee108',
  },
  {
    id: 'pc124-cao-2023-09-14-basic-safety',
    title:
      'PC 124 CAO of 14 September 2023 amending the CAO of 12 May 2022 on basic safety training (deposit 183496)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-014162.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '89f30e7b1c7a47b78c814925be49395f13aaf18c639357ca012cfafec70d00be',
  },
  {
    id: 'pc124-cao-2026-03-19-safety-refresher',
    title:
      'PC 124 CAO of 19 March 2026 amending the CAO of 12 May 2022: mandatory refresher of basic safety training every 10 years (deposit 199090)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-004236.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '1b89caa90c16cf9520912900d704c3a108e15440cebd6a0470ea776880ec0f00',
  },
  {
    id: 'pc124-cao-2006-06-22-ready-mixed-work-regimes',
    title:
      'PC 124 agreement of 22 June 2006 on new work regimes for undertakings producing or delivering ready-mixed concrete (80435/CO/124), deposited text; binding royal decree of 18 May 2008 (Gazette 3 July 2008) per the FOD WASO search, not in the copy',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2006-002458.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'faf6e14b7a988f73f8e15728e2f90120ea5a3546b32de5206bb35b4bfe955c80',
  },
  {
    id: 'pc124-cao-2026-03-19-ready-mixed-amendment',
    title:
      'PC 124 agreement of 19 March 2026 amending the agreement of 22 June 2006 on new work regimes for undertakings producing or delivering ready-mixed concrete (199091/CO/124), deposited text; no binding royal decree in the FOD WASO search on 8 December 2026',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-004238.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '8c9638e3e4cc73064a4dd33bba4cb7b9c2b28092125643b7b8926c624eaada33',
  },
  {
    id: 'pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment',
    title:
      'PC 124 agreement of 8 October 2009 on new work regimes (96323/CO/124), amending the agreement of 22 June 2006 for undertakings producing or delivering ready-mixed concrete, deposited text; binding royal decree of 13 June 2010 per the FOD WASO search, not in the copy',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2009-009270.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '5e107694ddfca6328cc60f1b6855346161208ec53d1e728eac5cb3393ecd252c',
  },
  {
    id: 'pc124-cao-2009-05-14-seniority-bonus',
    title:
      'PC 124 agreement of 14 May 2009 on the seniority bonus (93291/CO/124), deposited text; binding royal decree of 28 April 2010 (Gazette 16 June 2010) per the FOD WASO search, not in the copy',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2009-003935.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'b037b123f76343e5b94468792c4f7735e0796e9d5592bf2b4f3ed864d4a512bd',
  },
  {
    id: 'pc124-cao-2011-10-13-conditions',
    title:
      'PC 124 CAO of 13 October 2011 on working conditions (deposit 106851, open-ended): pay before the end of the pay day, without prejudice to the Act of 12 April 1965',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2011-008985.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'b3d9be2263ecc37c4c0d8c31b06861c75a9e316175b534bc2ae71f07561a6602',
  },
  {
    id: 'collective-agreements-act-1968',
    title:
      'Act of 5 December 1968 on collective labour agreements and joint committees, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1968/12/05/1968120503/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30',
  },
  {
    id: 'construction-works-act-1960',
    title: 'Act of 6 April 1960 on the execution of construction works, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1960/04/06/1960040602/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a2fb4343167ad3b74122f9e34bbc248e4fc626c6095a9f99a35766678b89e41b',
  },
  {
    id: 'holiday-illness-act-2023-07-17',
    title:
      'Act of 17 July 2023 amending the Employment Contracts Act and the Work Rules Act on annual holiday and incapacity (art. 31/2)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2023/07/17/2023203842/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f137612d05aa14582b3bded0295d7603575d6e829d140020b18e1e800810ba92',
  },
  {
    id: 'working-time-definitions-royal-decree-2001',
    title:
      'Royal decree of 10 June 2001 on uniform definitions of working-time data for social security',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2001/06/10/2001022461/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '75470c71a2748a9d50619504e89b7982de8462b9d20b2fa26eeb8c1cdf5e9432',
  },
  {
    id: 'vehicle-technical-royal-decree-1968',
    title:
      'Royal decree of 15 March 1968, general regulation on technical requirements for motor vehicles (art. 1: categories, mobile crane), consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1968/03/15/1968031501/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '1dbf6e660ecff2a1e66e83dae9dc7da25927bd0d3cc0b26af55910c7f526a69c',
  },
  {
    id: 'brussels-air-climate-energy-code-2013',
    title:
      'Ordinance of 2 May 2013, Brussels Code of Air, Climate and Energy Management (arts. 3.2.16 to 3.2.26, 3.4.1/1), consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/ordonnantie/2013/05/02/2013031357/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3ecf26aeb6a3df458d7984f0c115d23edb0ade012ba886fabe914afbf008a91a',
  },
  {
    id: 'joint-committee-pc124-royal-decree-1975',
    title:
      'Royal decree of 4 March 1975 setting up the Joint Committee for construction (PC 124), art. 1',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1975/03/04/1975030401/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3ccff721dd38481338f07f792b676a5191e18ce266281d06ba66798c0b169aad',
  },
  {
    id: 'joint-committee-royal-decree-1973-05-18',
    title:
      'Royal decree of 18 May 1973 setting up the Joint Committee for upholstery and woodworking',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1973/05/18/1973051807/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '544d9167f7f70890a6cac9b0d7d93ce2740f68be6fb40abf1333ba9f83add819',
  },
  {
    id: 'joint-committees-royal-decree-1978-07-05',
    title: 'Royal decree of 5 July 1978 setting up certain joint committees',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1978/07/05/1978070501/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5b27be55f2d34422023e2d82530df27ae19848c3276e13a3df193d235f13641a',
  },
  {
    id: 'joint-subcommittees-royal-decree-1985-03-13',
    title:
      'Royal decree of 13 March 1985 setting up joint sub-committees for sectors related to metal, machine and electrical construction',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1985/03/13/1985012194/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '49e9e34c1cb87be19d4053b673a01cad7703de2b5b7902f694c2afd755442bfa',
  },
  {
    id: 'joint-committees-royal-decree-1971-02-09',
    title: 'Royal decree of 9 February 1971 setting up certain joint committees (cleaning)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1971/02/09/1971020903/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'eb40c7a21e24e3160f7034f2d23fe1d7718ffe31ee28a5757792312b48e63807',
  },
  {
    id: 'flemish-enforcement-framework-decree-2023',
    title:
      'Flemish framework decree of 14 July 2023 on enforcing Flemish regulation (Kaderdecreet Vlaamse Handhaving), consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/decreet/2023/07/14/2023044829/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '75117e5f78e18cd79c1e0546c0ca3778b58eb4a9fffffed7dda73dff95a3cf8e',
  },
  {
    id: 'eu-regulation-715-2007',
    title:
      'Regulation (EC) No 715/2007 on type approval for emissions of light vehicles (Euro 5 and 6), consolidated Dutch text',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02007R0715-20200901',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '156ef359d79435705d3085e70ead17f43f21d0534ff89eb63852bccb5f15ef1a',
  },
  {
    id: 'eu-regulation-595-2009',
    title:
      'Regulation (EC) No 595/2009 on type approval for emissions of heavy-duty vehicles (Euro VI), consolidated Dutch text',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:32009R0595',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b6319f10a660ed0c088fdc8ffd259ca462b4e78ca00b082c7b6c24901f880817',
  },
  {
    id: 'holiday-royal-decree-2023-02-08',
    title:
      'Royal decree of 8 February 2023 amending the royal decree of 30 March 1967 on annual holidays of employees',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2023/02/08/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6a5c058041acb3b54ebd2c1201e4b84b74983e0466cc6590486a0327b3a8ac08',
  },
  {
    id: 'holiday-royal-decree-2023-09-28',
    title:
      'Royal decree of 28 September 2023 amending arts. 46, 48 and 49 of the royal decree of 30 March 1967 on annual holidays of employees',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2023/09/28/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '512e2bae84d11c46ca448cab94d42b34c5c2f4f99ddbd8ec6d8cba3e374c6faf',
  },
  {
    id: 'exceptional-vehicles-royal-decree-2010',
    title: 'Royal decree of 2 June 2010 on the movement of exceptional vehicles, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2010/06/02/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '651e296292150998622457dfdf6e25c4308c38615e46c8d58e6a1d2e25489a54',
  },
  {
    id: 'brussels-lez-postponement-ordinance-2024-10-17',
    title:
      'Brussels ordinance of 17 October 2024 moving the next Brussels LEZ stage to 1 January 2027',
    url: 'https://www.ejustice.just.fgov.be/eli/ordonnantie/2024/10/17/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd065abcae519197d9e5ff7b7802de65b1f6d14269576dbee4992c223d401b115',
  },
  {
    id: 'brussels-lez-ordinance-2025-03-21',
    title:
      'Brussels ordinance of 21 March 2025 allowing certain vehicles in the Brussels LEZ until 31 December 2026 (annulled by Constitutional Court ruling 174/2025)',
    url: 'https://www.ejustice.just.fgov.be/eli/ordonnantie/2025/03/21/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'SUPERSEDED',
    ext: 'html',
    sha256: '2e29c20ab6852eee969a9f95fa15f2b6848a2ac8ad47fba94ce3daf72537d39e',
  },
  {
    id: 'pc124-rest-days-royal-decree-2022-05-18',
    title:
      'Royal decree of 18 May 2022 fixing the rest days granted as working-time reduction to PC 124 workers',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2022/05/18/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c609a56eebd677212c70873ab3102875c345df4efad2e78f6967c4408c3c7b5a',
  },
  {
    id: 'pc124-rest-days-royal-decree-2025-12-19',
    title:
      'Royal decree of 19 December 2025 amending the royal decree of 18 May 2022 on PC 124 rest days (2026 dates)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/12/19/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bc3fac16abbc590e9e223df34234e90739afddd98016065890d701f0059a33b9',
  },
  {
    id: 'pc124-rest-days-royal-decree-2026-10-04',
    title: 'Royal decree of 4 October 2026 fixing the PC 124 rest days for 2027 and 2028',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/10/04/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd78841559e653285ce420d21cbb02240f8c6393e346f4b47746fbf248c309864',
  },
  {
    id: 'pc124-rest-days-cao-binding-2023-01-08',
    title:
      'Royal decree of 8 January 2023 making binding the PC 124 CAO of 10 February 2022 on working-time reduction (rest days), Official Gazette of 30 March 2023',
    url: 'https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&numac_search=2022034349&pd_search=2023-03-30&lg_txt=N&caller=list&page=1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e95fa2babc1ae192604a0cb9e3e48683f6571e53b9f4e2d95f880d66d2fc30c1',
  },
  {
    id: 'pc124-rest-days-cao-binding-2026-03-05',
    title:
      'Royal decree of 5 March 2026 making binding the PC 124 CAO of 28 October 2025 amending the CAO of 10 February 2022 on working-time reduction (rest days 2026), Official Gazette of 17 March 2026',
    url: 'https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&numac_search=2026200374&pd_search=2026-03-17&lg_txt=N&caller=list&page=1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5d0770eceb94b5177b8555345d19d9a4db9d28659b0c52c42ef4ebf1bf3d8229',
  },
  {
    id: 'constitutional-court-2015-116',
    title:
      'Constitutional Court ruling 116/2015 of 17 September 2015 annulling art. 70, § 4 of the Act of 26 December 2013 on the unified status (structurally shortened notice periods), effects kept until 31 December 2017',
    url: 'https://nl.const-court.be/public/n/2015/2015-116n.pdf',
    how: 'fetch',
    authority: 'CASE_LAW',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '6b001c25a111f9da0d82eaf4ae6e9f26261abc3e9dc7af3fba6a48c69708a1d2',
  },
  {
    id: 'constitutional-court-2025-115',
    title:
      'Constitutional Court ruling 115/2025 of 11 September 2025 suspending the Brussels ordinance of 21 March 2025 on the LEZ',
    url: 'https://nl.const-court.be/public/n/2025/2025-115n.pdf',
    how: 'fetch',
    authority: 'CASE_LAW',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '89e4e987799133f049721b7a7005012ba87a71c7499b044c31c28a272d25dbae',
  },
  {
    id: 'constitutional-court-2025-174',
    title:
      'Constitutional Court ruling 174/2025 of 11 December 2025 annulling the Brussels ordinance of 21 March 2025 on the LEZ',
    url: 'https://nl.const-court.be/public/n/2025/2025-174n.pdf',
    how: 'fetch',
    authority: 'CASE_LAW',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '6d4b952ffc668d3c988fc5fe28363b410acfc8f41e7ef8622951399e73d8ce89',
  },
  {
    id: 'constitutional-court-special-act-1989-01-06',
    title:
      'Special Act of 6 January 1989 on the Constitutional Court, consolidated (Justel, Dutch)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1989/01/06/1989021001/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '0ecc516483e82ce2a26a0249cfc2b70543e5c7ce25a3acbd00098d8fa0678c8c',
  },
  {
    id: 'flemish-lez-annex-gazette-2017-05-09',
    title:
      'Belgian Official Gazette of 9 May 2017, first edition, whole issue (mostly other texts, chiefly the royal decree of 18 April 2017 on the award of public contracts in the classic sectors and its report to the King); at PDF pages 166 to 172 (printed pages 55502 to 55508) the annex to the Flemish government decree of 31 March 2017 amending art. 2 of the decree of 26 February 2016 on low-emission zones, printed sideways in an embedded font that yields no usable text; read it in the transcription `flemish-lez-annex-gazette-2017-05-09-transcription`',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2017/05/09_1.pdf',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '2788a896316a0dfb1416a0db083ada8cf61c15adf5080d52a10419cc19b2fc53',
  },
  {
    id: 'walloon-lez-decree-2019-fr',
    title:
      'Walloon decree of 17 January 2019 on air pollution from vehicle traffic (low-emission zones), French, consolidated to 16 September 2024',
    url: 'https://www.ejustice.just.fgov.be/eli/decret/2019/01/17/2019200758/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ca98d62d640974555db113cc6e12cb57e98faafe6ceabda0518d5691a6046986',
  },
  {
    id: 'walloon-lez-decree-2024-04-29',
    title:
      'Walloon decree of 29 April 2024 repealing arts. 2, 3 and 17 and amending art. 4 of the decree of 17 January 2019 (end of the region-wide low-emission zone), French',
    url: 'https://www.ejustice.just.fgov.be/eli/decret/2024/04/29/2024204584/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'acd0e1be71c447e502383eda0c17a646908624659c71d2664430ed8340e80a40',
  },
  {
    id: 'ghent-lez-regulation-2026',
    title:
      'Ghent municipal regulation on the low-emission zone, as amended by the council on 17 December 2025, valid from 1 January 2026',
    url: 'https://apidg.gent.be/supporting/dss-public/v1/sharedfiles/c3f17cde-01da-4ddf-97fa-47d20907250c',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '9bdd2c43da4dd821f30c8c2d11ece796f5090ccaf8bef434a30dd5e281b0e32d',
  },
  {
    id: 'ghent-lez-annex-1-area',
    title: 'Ghent LEZ regulation annex 1: the zone area (map)',
    url: 'https://apidg.gent.be/supporting/dss-public/v1/sharedfiles/36d345c7-0de4-473f-8392-9c02e0f11179',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'b480b8af90ff72047e9be7a5bc45d9f4c08a32ab41f328645b3d6cb3dd051750',
  },
  {
    id: 'ghent-lez-annex-2-evidence',
    title: 'Ghent LEZ regulation annex 2: non-exhaustive list of supporting documents',
    url: 'https://apidg.gent.be/supporting/dss-public/v1/sharedfiles/eb6ae2e9-19a6-47b9-8fe4-92a79902f295',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'a39f4b3309cdaa146d337146af49916170e60bedfd76ef1395e980358b477bee',
  },
  {
    id: 'antwerp-lez-regulation-2023-12-18',
    title:
      'Antwerp municipal regulation on the low-emission zone, coordinated text as amended by the council on 18 December 2023 (decision 2023_GR_00845), the latest change to the regulation itself',
    url: 'https://ebesluit.antwerpen.be/zittingen/22.1025.4387.5877/agendapunten/23.1208.7445.9803',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '42ca882e13c811d7b9d0753d6f5bb6a954b888f53f4b3f7560af1d306f8ec06f',
  },
  {
    id: 'holiday-office-days-per-week',
    title:
      'National Office for Annual Holidays: calculation of holiday days, maximum 24 days in a six-day week or four weeks of holiday in any regime, with the days-per-week table',
    url: 'https://www.onva-rjv.fgov.be/nl/arbeiders/vakantieduur/berekening-vakantiedagen',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6ac5ace57dbdfb4e936a63354c8d73961f59f301d7ca5d4298362f2881502d21',
  },
  {
    id: 'flemish-lez-government-decree-2025-11-28',
    title:
      'Flemish government decree of 28 November 2025 amending the decree of 26 February 2016 on low-emission zones, access rules (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1041547/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '50ba0600b5fb4532ad2e3047e03be855219c18169eabbb253126d4b59ef7c404',
  },
  {
    id: 'securex-construction-calendar-2027',
    title:
      'Securex news on the construction calendar 2027 (unofficial): building holiday dates are recommendations of the social partners, binding only once in the work rules, plus the 2027 replacement days',
    url: 'https://www.securex.be/nl/lex4you/werkgever/nieuws/bouwkalender-2027-is-bekend',
    how: 'browser',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    sha256: 'a2f5a8404b8a9a45aa0e3727de336b40ef0d0fc1d2fbd45fbb383f841243f659',
  },
  {
    id: 'accident-declaration-royal-decree-2003',
    title:
      'Royal decree of 12 March 2003 on the manner and period of declaring an accident at work, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2003/03/12/2003022292/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b1a64dc5afb9335955591f642a9119e5c2383f8a47fe5d1ebb6eb31784afa3f3',
  },
  {
    id: 'unemployment-royal-decree-1991',
    title:
      'Royal decree of 25 November 1991 on unemployment rules, consolidated (temporary unemployment, notices by construction employers)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1991/11/25/1991013192/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6e06067d1ea41d00f58e705d775a8c8729f28fc4b3c7b1a08c8b382cb5ee6f01',
  },
  {
    id: 'contractor-recognition-royal-decree-1991',
    title:
      'Royal decree of 26 September 1991 implementing the Act of 20 March 1991 on the recognition of contractors, consolidated (classes and amounts)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1991/09/26/1991914350/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '65b34f43a4f5ba81a69b063751ac008c73f71ddcfbc3be809bb6c68ca12350b1',
  },
  {
    id: 'breyne-royal-decree-1971',
    title:
      'Royal decree of 21 October 1971 implementing the Breyne Act of 9 July 1971, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1971/10/21/1971102106/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '9aa6d3838c429792d332828c3a2b88e0a36d40bbf75a8159c5bf56f0e3a0d551',
  },
  {
    id: 'e-invoicing-public-procurement-royal-decree-2022',
    title:
      'Royal decree of 9 March 2022 on the e-invoicing obligation of economic operators in public procurement, consolidated (3000 euro threshold)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2022/03/09/2022020506/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '44f7b4c95b36e04dfb8f8abaeecb7bd8a7e39163b7e52399a49ebaf57060f338',
  },
  {
    id: 'flemish-foreign-workers-government-decree-2018',
    title:
      'Flemish government decree of 7 December 2018 implementing the Act of 30 April 1999 on the employment of foreign workers (Codex Vlaanderen open data), incl. chapter 11/1 on the due-diligence duty',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1030031/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'd66c5ad560558905db7e1eb00bf87e96fc94367b7ae06b8e33586e7df8a6472c',
  },
  {
    id: 'flemish-klip-government-decree-2009',
    title:
      'Flemish government decree of 20 March 2009 implementing the KLIP decree of 14 March 2008, registration rules (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1017863/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'c0250e067d4f441ca4dadb26ba06cef78aa18104ae79ac52aabbad68ef8bd3d0',
  },
  {
    id: 'flemish-gipod-government-decree-2016',
    title:
      'Flemish government decree of 9 December 2016 implementing the GIPOD decree of 4 April 2014 (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1027794/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '4c24587d0440ca9241f7a795b4b2057ebaf77973b08327ddeb0adb071c2b3c49',
  },
  {
    id: 'flemish-housing-code-government-decree-2021',
    title:
      'Besluit Vlaamse Codex Wonen van 2021, government decree of 11 September 2020 (Codex Vlaanderen open data), incl. Mijn VerbouwPremie in art. 5.186 onwards',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1033919/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '01d9554889bca15a26aac8f86c3900fd3ae304d146dd132df6383b6b23d1d32f',
  },
  {
    id: 'flemish-housing-codex-decree-2020-07-17',
    title:
      'Vlaamse Codex Wonen van 2021, decree on Flemish housing policy codified on 17 July 2020 (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1033810/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'a3643875e10cbe56d973c420885d2429673f37b10875a6eda0eb36cf8e830a96',
  },

  {
    id: 'brussels-renovation-premiums-annex-1-2023',
    title:
      'Belgian Official Gazette of 20 January 2023, edition 2, with the Brussels ministerial decree of 19 December 2022 replacing annex I (eligible works) of the ministerial decree of 31 March 2022, page 124 onwards',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2023/01/20_2.pdf',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'd4957402410658c54e46036b13272fecccf0e3e10407b6f148ac1b6d825fa4b9',
  },
  {
    id: 'bad-weather-wages-royal-decree-1981',
    title:
      'Royal decree of 16 December 1981 on the wages of construction workers for working hours lost to bad weather, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1981/12/16/1982000051/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c',
  },
  {
    id: 'pc124-basic-safety-cao-binding-2023-02-17',
    title:
      'Royal decree of 17 February 2023 making binding the PC 124 CAO of 12 May 2022 on basic safety training, Official Gazette of 24 April 2023',
    url: 'https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&numac_search=2023200455&pd_search=2023-04-24&lg_txt=N&caller=list&page=1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '564143a6d4b26700ee790a84c46ecd68de022f4a2af9d1d16cc88ec61c6ef2f8',
  },
  {
    id: 'pc124-basic-safety-cao-binding-2024-02-21',
    title:
      'Royal decree of 21 February 2024 making binding the PC 124 CAO of 14 September 2023 amending the basic safety training CAO, Official Gazette of 6 March 2024',
    url: 'https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&numac_search=2024200697&pd_search=2024-03-06&lg_txt=N&caller=list&page=1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4b98f16bc9b29fff35f41aa9c0fddf462283aa3ddf965204153a8263130682b5',
  },
  {
    id: 'pc124-safety-cao-binding-2026-09-03',
    title:
      'Royal decree of 3 September 2026 making binding the PC 124 CAO of 19 March 2026 amending the basic safety training CAO, Official Gazette of 28 September 2026',
    url: 'https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&numac_search=2026202192&pd_search=2026-09-28&lg_txt=N&caller=list&page=1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '087771c8ff6ee0ccce0c88aaccbb480ce2f203dcd69e126d32dfd10ff5771b31',
  },
  {
    id: 'pc124-wage-scales-cao-binding-2026-09-15',
    title:
      'Royal decree of 15 September 2026 making binding the PC 124 CAO of 19 March 2026 amending the wage scales CAO of 12 June 2014, Official Gazette of 7 October 2026',
    url: 'https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&numac_search=2026202196&pd_search=2026-10-07&lg_txt=N&caller=list&page=1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4ac75f5cb4c106d565aabb8e068d9ac28aec45f2fffa9766a77938cd8984e025',
  },
  {
    id: 'pc124-time-credit-cao-binding-2026-09-15',
    title:
      'Royal decree of 15 September 2026 making binding the PC 124 CAO of 5 February 2026 on time credit with a reason (199119/CO/124), Official Gazette of 7 October 2026',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-10-07&numac=2026202182',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4b36780c332c2baba5b53510d95b04d37c43ba6ab541c9e69070cdf0bf27b1dd',
  },
  {
    id: 'pc124-invalid-workers-holiday-pay-cao-binding-2026-09-15',
    title:
      'Royal decree of 15 September 2026 making binding the PC 124 CAO of 5 February 2026 on holiday pay for certain invalid construction workers (199121/CO/124), Official Gazette of 7 October 2026',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-10-07&numac=2026202191',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6fa5cb6f875e990a7c9f0e1e0a11138bb20ec8881fd9f66168930178bd9836cd',
  },
  {
    id: 'pc200-royal-decree-1974',
    title:
      'Royal decree of 4 November 1974 setting up the auxiliary joint committee for white-collar workers (PC 200), consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1974/11/04/1974110440/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7ad5d5719da1f27608d1ef6cc9db16fae94aa0a2a66dd59c229626a9422c3c78',
  },
  {
    id: 'fedris-accident-form-standard',
    title:
      'Fedris accident at work declaration form, private sector, standard version of 1 July 2022 (form, not law)',
    url: 'https://www.fedris.be/sites/default/files/media/documents/Aangifteformulier%20arbeidsongevallen%20privesector%20%28Standaard%20-%2001-07-2022%29.pdf',
    how: 'fetch',
    authority: 'FORM',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '03f719bb9e384eeae1afbd8042919d5d9901951f814eaac2c1f8fb86298ae2ba',
  },
  {
    id: 'fedris-accident-form-a4',
    title:
      'Fedris accident at work declaration form, private sector, readable 4xA4 version (form, not law)',
    url: 'https://www.fedris.be/sites/default/files/media/documents/Aangifte%20AO%20NL%204xA4.pdf',
    how: 'fetch',
    authority: 'FORM',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '9965f71e077384c14fc91dc3570b507fa82be2598d5a14c2e1139374d464b15a',
  },
  {
    id: 'labour-act-2026-05-18',
    title:
      'Act of 18 May 2026 on miscellaneous labour provisions, arts. 19 to 21 amending the Act of 6 April 1960 and the royal decree of 30 May 1960',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2026/05/18/2026201467/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '0ce6e433680781543e3b2572df924956d0786eef7401280037275ebeaeb90303',
  },
  {
    id: 'construction-works-royal-decree-1960-05-30',
    title:
      'Royal decree of 30 May 1960 implementing the Act of 6 April 1960 on the execution of construction works, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1960/05/30/1960053001/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7108fd94784d4cd08839826327aea660304539cf1677856a06ecb64874281eb8',
  },
  {
    id: 'pc124-working-day-limits-royal-decree-2002',
    title:
      'Royal decree of 17 January 2002 making binding the PC 124 CAO of 18 September 1997 extending the start and end limits of the working day in construction',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2002/01/17/2002012029/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'afbd1c5c2351730bdbb89e25c12c018fd2b4124dd0504d83705d68876b152a15',
  },
  {
    id: 'flemish-foreign-workers-amendment-2024-04-26',
    title:
      'Flemish government decree of 26 April 2024 amending the decree of 7 December 2018 on foreign workers, data to be supplied by subcontractors (inserts arts. 79/1 and 79/2) (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1039762/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'f0668d4c492707c287cb71409a3895435d8cd95ebc3f6415e1d8ab62b838d0ae',
  },
  {
    id: 'flemish-foreign-workers-amendment-2024-12-20',
    title:
      'Flemish government decree of 20 December 2024 amending art. 2 of the decree of 26 April 2024 (data to be supplied by subcontractors): replaces "2025" by "2026", so arts. 6 and 8, 2° of the decree of 27 October 2023 and the decree of 26 April 2024 enter into force on 1 January 2026; in force 31 December 2024 (Gazette 10 January 2025, p. 1524, numac 2025000043) (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1040532/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '68a778f7b05522f9fdeae701f692aca1aac11aa1206be9686007642efc115f51',
  },
  {
    id: 'flemish-foreign-workers-amendment-2024-04-26-gazette',
    title:
      'Belgian Official Gazette of 4 June 2024, first edition, with the Flemish government decree of 26 April 2024 on data to be supplied by subcontractors as first published (excerpt: PDF pages 33 to 36, pp. 70069 to 70072, Dutch and French)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2024/06/04_1.pdf#Page33',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '3bb2fe0dc4f9bfd9d3b8316abf53c3cd7da64d30931f04a3913ab2da09ee8dd7',
    excerptOf: {
      originalSha256: '55a3957cda0c364da38142be6d0cca4bb3efe392995a7feb113d717d90a5daba',
      pages: '33-36',
    },
  },
  {
    id: 'fod-waso-codex-well-being-page',
    title:
      'FOD WASO page on the Codex on well-being at work, with links to the ministry consolidated books and titles (guidance, not law)',
    url: 'https://werk.belgie.be/nl/themas/welzijn-op-het-werk/algemene-beginselen/codex-over-het-welzijn-op-het-werk',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c5ab1cf09d6e77b391e50ec40840a879ec106dcce2dfd03e32b915e403e61c2f',
  },
  {
    id: 'fod-waso-codex-book-x-title-3-young-workers',
    title:
      'Codex on well-being at work, book X title 3 on young workers, FOD WASO consolidated version to the royal decree of 12 May 2024 (ministry consolidation, not the authentic text)',
    url: 'https://werk.belgie.be/sites/default/files/content/documents/Welzijn%20op%20het%20werk/Regelgeving/Codex%20boek%20X%20titel%203%20Jongeren%20op%20het%20werk.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '4ced82c4ce93d85eec9598bb58fe19aae55d8490bb101848e1257dfeb95670af',
  },
  {
    id: 'limosa-trainees-act-2013-11-11',
    title:
      'Act of 11 November 2013 amending chapter 8 of title IV of the Programme Act (I) of 27 December 2006 and the Social Penal Code (Limosa, trainees)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2013/11/11/2013206405/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e86babb7a22e2430b5ab3124ff0acbcab70667c1572fb610369fc99547966807',
  },
  {
    id: 'sunday-work-distribution-royal-decree-1987-12-03',
    title: 'Royal decree of 3 December 1987 on Sunday work in the distribution sector',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1987/12/03/1987012937/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '94d0c6ba4c8f362b52b83bbacadbb1b86035ac954ed643f4114e1600bc133b50',
  },
  {
    id: 'sunday-work-education-boarding-royal-decree-1979-11-09',
    title:
      'Royal decree of 9 November 1979 on Sunday rest and working time in education and boarding homes, French text',
    url: 'https://www.ejustice.just.fgov.be/eli/arrete/1979/11/09/1979110917/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3025a2a4b33386d1c95613f824c059a92d457e958d2b16c3efe596d554a83c7b',
  },
  {
    id: 'fod-waso-codex-book-x-title-5-maternity-protection',
    title:
      'Codex on well-being at work, book X title 5 on maternity protection, FOD WASO consolidated version to the royal decree of 12 May 2024 (ministry consolidation, not the authentic text)',
    url: 'https://werk.belgie.be/sites/default/files/content/documents/Welzijn%20op%20het%20werk/Regelgeving/Codex%20boek%20X%20titel%205%20Moederschapsbescherming.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '9151594d7dc25a89ef497c16d609401b2595771d119584635c00c83a60c48b5a',
  },
  {
    id: 'nar-cao-46-night-work-coordinated',
    title:
      'National collective agreement No. 46 of 23 March 1990 on shift work with night work and other night work, coordinated version with Nos. 46 sexies and 46 septies (NAR)',
    url: 'https://cnt-nar.be/sites/default/files/documents/nl/Cao%20nr.%2046%20%28Geco%C3%B6rdineerde%20versie%29.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '6c7144020dca25a3f7c22e88e89a70154db801e08f147e360dfc92456b55ccae',
  },
  {
    id: 'nar-cao-46-binding-gazette-1990-06-13',
    title:
      'Belgian Official Gazette of 13 June 1990, first edition, with the royal decree of 10 May 1990 making national collective agreement No. 46 binding (text-only OCR transcription of PDF pages 9 to 15, pp. 12065 to 12071; the original is a scanned image without a text layer)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/1990/06/13_1.pdf#Page9',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: 'accec97b86626807bf31b47fa2297716aec81b86cd6ee6beb1e7676b242023c6',
    excerptOf: {
      originalSha256: '51064345612dd7badee65d6325b63d68f2ef78a860b7d636c3a1480c732a6dbe',
      pages: '9-15',
    },
  },
  {
    id: 'nar-cao-table-2026-04',
    title:
      'NAR table of the national collective agreements with their registration and binding royal decrees, April 2026 (list, not law)',
    url: 'https://cnt-nar.be/sites/default/files/documents/nl/Tabel%20cao%27s%20-%20april%202026.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'f3131bbdf718f19d6974b7ca6871dd26682ae31fd259d288182ca4fa3fd7199b',
  },
  {
    id: 'pc124-cao-2023-06-26-training-premium',
    title: 'PC 124 collective agreement of 26 June 2023 on the training premium (181720/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-011892.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '5f4581356d66cd7d8eaf9ed8efe953ac1eabfb2cb2dd4e5653a91c95651f8b39',
  },
  {
    id: 'pc124-training-financing-cao-binding-2024-01-08',
    title:
      'Royal decree of 8 January 2024 (headed 8 January 2023 in the Gazette) making binding the PC 124 agreement of 26 June 2023 on financing the sector training schemes (181690/CO/124), with the agreement annexed; Gazette 26 January 2024',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2024-01-26&numac=2023206417',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ba4f647f1d8ac2cc31f82c63fcd471fb259cf27c11d6d04cc447e9a80ee67911',
  },
  {
    id: 'pc124-training-premium-cao-binding-2023-12-14',
    title:
      'Royal decree of 14 December 2023 making binding the PC 124 agreement of 26 June 2023 on the training premium (181720/CO/124), with the agreement annexed; Gazette 4 January 2024',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2024-01-04&numac=2023206028',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '0ad25cbe21fcc08309f3e81063f6f385c064d9059bf10920f821eadd02b05eb7',
  },
  {
    id: 'pc124-ready-mixed-work-regimes-cao-binding-2008-05-18',
    title:
      'Royal decree of 18 May 2008 making binding the PC 124 agreement on new work regimes in ready-mixed concrete firms (80435/CO/124; the decree dates it 26 June 2006, the agreement 22 June 2006), as published in the Belgian Official Gazette of 3 July 2008, fourth edition (excerpt: PDF pages 34 to 37)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2008/07/03_4.pdf#Page34',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'cf01b67e8e51c7f3f378198437c301fa94d7996f0246eb0057c1d1bf814fca65',
    excerptOf: {
      originalSha256: '0e823c74843670442698aa6a8538f4163c07085b6239ca793fda6db9c5813bef',
      pages: '34-37',
    },
  },
  {
    id: 'pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13',
    title:
      'Royal decree of 13 June 2010 making binding the PC 124 agreement of 8 October 2009 amending agreement 80435 on ready-mixed concrete work regimes (96323/CO/124), as published in the Belgian Official Gazette of 20 August 2010, third edition (excerpt: PDF pages 36 to 38)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2010/08/20_3.pdf#Page36',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'c30ef38871a6696cbcfb12a85fa1e126db1ed11e60272d95b49c7d9d3687333a',
    excerptOf: {
      originalSha256: 'da3676d5201861aa68cb0b5d95c68358615721be7a1a097dff5f1de688c20a76',
      pages: '36-38',
    },
  },
  {
    id: 'pc124-seniority-bonus-cao-binding-2010-04-28',
    title:
      'Royal decree of 28 April 2010 making binding the PC 124 agreement of 14 May 2009 on the seniority bonus (93291/CO/124), as published in the Belgian Official Gazette of 16 June 2010 (excerpt: PDF pages 44 and 45)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2010/06/16_1.pdf#Page44',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'db1c105c5413413137c86d93afd0184a1f49e2edddcffe209c3ceb8c9f9b7c42',
    excerptOf: {
      originalSha256: '22bfa9044aba40e0f620eed9bf303d2353672ed8d2deedc0e6fd33a989b2df43',
      pages: '44-45',
    },
  },
  {
    id: 'pc124-worker-categories-cao-binding-2015-04-10',
    title:
      'Royal decree of 10 April 2015 making binding the PC 124 agreement of 12 June 2014 on worker categories (123570/CO/124), as published in the Belgian Official Gazette of 29 April 2015 (excerpt: PDF pages 28 to 33)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2015/04/29_1.pdf#Page28',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'a88a5472a73252b56714843162f191e2cae0ed5b151fb302b795abb8b55641ca',
    excerptOf: {
      originalSha256: 'c6ffa37fa804e27b7af027a4f97675825c86f43ba89d14bd32fd6125d7cbda4c',
      pages: '28-33',
    },
  },
  {
    id: 'pc124-worker-categories-amendment-cao-binding-2020-06-22',
    title:
      'Royal decree of 22 June 2020 making binding the PC 124 agreement of 9 January 2020 amending agreement 123570 on worker categories (157427/CO/124), as published in the Belgian Official Gazette of 3 August 2020 (excerpt: PDF pages 58 and 59)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2020/08/03_1.pdf#Page58',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '823b197a459c08cb4d75611aab430345bb813b60bf0687df7c397c068c02f7f3',
    excerptOf: {
      originalSha256: '2ec424dd24236fbdc7fb625ce1d9c8427f4a91507d3a1a2487f483bb823d342c',
      pages: '58-59',
    },
  },
  {
    id: 'pc124-worker-categories-amendment-cao-binding-2022-10-14',
    title:
      'Royal decree of 14 October 2022 making binding the PC 124 agreement of 20 January 2022 amending agreement 123570 on worker categories (172483/CO/124), as published in the Belgian Official Gazette of 22 December 2022 (excerpt: PDF pages 116 and 117)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2022/12/22_1.pdf#Page116',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '6fc7b0cd5276723c84eddb64463cf00b8730f9b50ba29858eef66b448617b91c',
    excerptOf: {
      originalSha256: 'b11254010d292456d5a2c103dc986e789b42583f4ce5a30d43b13e3a7a2d96e2',
      pages: '116-117',
    },
  },
  {
    id: 'nar-cao-109-binding-royal-decree-2014',
    title:
      'Royal decree of 9 March 2014 making binding national collective agreement No. 109 of 12 February 2014 on the reasons for dismissal, as published in the Belgian Official Gazette of 20 March 2014, second edition (excerpt: PDF pages 41 to 47)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2014/03/20_2.pdf#Page41',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '682acfe7b95c8a2e4557a50087dda660e4f1e8afae2fd27406eb73c103f9f05a',
    excerptOf: {
      originalSha256: 'b0b5d2e9b99b62f125dd43129f0ea67bbd9fa2dc16b73e813187b7111f189341',
      pages: '41-47',
    },
  },
  {
    id: 'unified-status-act-2013-12-26',
    title:
      'Act of 26 December 2013 on the unified status of workers and employees (notice periods, waiting day, accompanying measures), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2013/12/26/2013012289/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2e923110eda67bc9637b6dac5f0629e0af78e3882ac058acc4527d7f71d26678',
  },
  {
    id: 'notice-periods-act-2026-06-03',
    title:
      'Act of 3 June 2026 amending art. 37/2 of the Employment Contracts Act on notice periods for up to six months of seniority, in force 1 August 2026, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2026/06/03/2026201577/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '172b4fa955c375a9c027d02ea5f676d4a66b30c72182448897e69f606478d1da',
  },
  {
    id: 'social-maribel-royal-decree-2002-07-18',
    title:
      'Royal decree of 18 July 2002 on measures to promote employment in the non-profit sector (social maribel), Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2002/07/18/2002022549/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '773e5ec7ab9bf3fb72a57f88ec0eb06fa00774b40ddbada345f49e50bb385eef',
  },
  {
    id: 'programme-act-2004-12-27',
    title:
      'Programme Act of 27 December 2004, Justel consolidated text, with the hiring-linked reductions',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2004/12/27/2004021170/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4db3a9e69be1337de449df4592088f8ce94a60309cffd71f1fdf82771fdb28cb',
  },
  {
    id: 'various-labour-provisions-act-2018-01-15',
    title: 'Act of 15 January 2018 on various labour provisions, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2018/01/15/2018200516/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '709aff5070c6c04a19a99808fd38a4ca85b2c6058f3361de703b7afd61d4d923',
  },
  {
    id: 'brussels-economic-migration-ordinance-2024-02-01',
    title: 'Brussels ordinance of 1 February 2024 on economic migration, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/ordonnantie/2024/02/01/2024001045/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b5b9610c41e84bd492e24f36ca2fb35897ad3cee2ae452802ae7b04c6ebc7c33',
  },
  {
    id: 'attendance-register-royal-decree-1994-06-17',
    title: 'Royal decree of 17 June 1994 on keeping an attendance register, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1994/06/17/1994012463/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '407a1ebb13b2759171a7fc65f589e77da14711fdfde24f78cf4f0c1a1ba2533e',
  },
  {
    id: 'final-pay-statement-royal-decree-1966-09-27',
    title:
      'Royal decree of 27 September 1966 on the data of the statement handed over at each final payment of wages in the private sector, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1966/09/27/1966092704/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a8c5355be9cc20460058ea2dc7f1f6b04e504455d5dbbd27afb19b792076e886',
  },
  {
    id: 'cash-wage-payment-royal-decree-2015-12-26',
    title:
      'Royal decree of 26 December 2015 on establishing and publishing a sectoral implicit agreement or practice on paying wages in cash, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2015/12/26/2015205796/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '940650cc618e5781b95d19f3a74ee47dc37397370d35a206c2612ef637e355c0',
  },
  {
    id: 'scriptural-wage-payment-royal-decree-1986-03-05',
    title:
      'Royal decree of 5 March 1986 on paying wages in scriptural money and the transfer or attachment of the account balance, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1986/03/05/1986012085/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '35b7266e859852420b3bb6b9f89170971eb1d6e453601e758fcbd6ad50129d62',
  },
  {
    id: 'mobility-greening-act-2021-11-25',
    title:
      'Act of 25 November 2021 on the fiscal and social greening of mobility, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2021/11/25/2021033910/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f1d234e09edd413a56ff82ef666af80a11e3398d43f231d12e0cf382880f9499',
  },
  {
    id: 'annual-holidays-art-18-amendment-act-2026-02-11',
    title:
      'Act of 11 February 2026 amending art. 18, section 3, second paragraph, of the annual holidays laws coordinated on 28 June 1971, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2026/02/11/2026001422/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b44496998003cc070751ec21a9347385ca53f72fe12281bffdd99f4e2eacf64b',
  },
  {
    id: 'social-security-act-1969-fr',
    title:
      'Loi du 27 juin 1969 revisant l arrete-loi du 28 decembre 1944 concernant la securite sociale des travailleurs, Justel, French',
    url: 'https://www.ejustice.just.fgov.be/eli/loi/1969/06/27/1969062710/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '9e288f8505a6b8c31cc9399468791e4c9f52d1e45e30b1170d97e7f6a655883c',
  },
  {
    id: 'unemployment-ministerial-decree-1991-11-26-fr',
    title:
      'Arrete ministeriel du 26 novembre 1991 portant les modalites d application de la reglementation du chomage, Justel, French',
    url: 'https://www.ejustice.just.fgov.be/eli/arrete/1991/11/26/1992013272/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e4873f75bfcb558b446e5ee133750c26b38a1bbf5eee166eeb9ecae0136ad764',
  },
  {
    id: 'programme-act-2025-07-18-erratum',
    title:
      'Programme Act of 18 July 2025, correction published in the Belgian Official Gazette of 29 August 2025',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2025-08-29&numac=2025202568',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '636b36a0f8366265ac3ac99de702f66376ad8c8fd84d058e51054e4cfbae8abc',
  },
  {
    id: 'legal-interest-rate-tax-notice-2025-07-01',
    title:
      'Notice on the interest rate for calendar year 2026 under art. 2, section 2/1, second paragraph, of the Act of 5 May 1865, Belgian Official Gazette of 1 July 2025',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2025-07-01&numac=2025004733',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '0c7804f39694205ef68250ddc909b419dd4a4530382c44f8e2e58f679eb76203',
  },
  {
    id: 'pc124-cao-2014-06-12-board-lodging',
    title:
      'PC 124 collective agreement of 12 June 2014 on various working conditions incl. board and lodging (123026/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2014-008248.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '58dbb06ebb1f5d7555bf42bed9cfbd5bfb5357244667310d3367799a27ae13ad',
  },
  {
    id: 'pc124-travel-cao-binding-2015-04-10',
    title:
      'Royal decree of 10 April 2015 making binding the PC 124 agreement of 12 June 2014 on travel costs, as published in the Belgian Official Gazette of 6 May 2015',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2015/05/06_2.pdf#Page48',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '72959300bfb81bbe769dae884f3a07e042effca52713441a4cd4575a57480329',
    excerptOf: {
      originalSha256: 'b1279001d7d1eb095b6d471e8d74be9e2a484851a80332c112f403eb9185e267',
      pages: '48-57',
    },
  },
  {
    id: 'working-time-part-time-overtime-royal-decree-1990-06-25',
    title:
      'Royal decree of 25 June 1990 equating some work of part-time workers with overtime, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1990/06/25/1990012488/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '55334d40ee79d8b0801af6ec35ac5fc55e0201e37e528abd07eb9c6a38fa4b7e',
  },
  {
    id: 'itc-annex-iii-student-work-royal-decree-2025-05-17',
    title:
      'Royal decree of 17 May 2025 amending annex III to the royal decree implementing the CIT 92 on student work, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/05/17/2025003991/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8e6972076bd7b24c251661b166bc0f535fa0655a40b9b7d9388aa9de725098fb',
  },
  {
    id: 'jobsdeal-act-2019-03-23',
    title:
      'Act of 23 March 2019 amending the CIT 92 as to the tax provisions of the job deal, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2019/03/23/2019011564/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c03f68d3fd22598737339d731bcc144858ad749dc98db35035f6cdcf6691e7af',
  },
  {
    id: 'social-agreement-act-2021-12-12',
    title:
      'Act of 12 December 2021 implementing the social agreement of the interprofessional negotiations 2021-2022, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2021/12/12/2021034488/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '80dc4145e56ea68b696a041250be9e493130b64abf2aea4aed43fba0c047d79d',
  },
  {
    id: 'various-fiscal-provisions-act-2023-07-31',
    title: 'Act of 31 July 2023 on various fiscal provisions, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2023/07/31/2023044178/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3935a7119c4eb55ffe2f1adbd4af07b16a48cdea0208f4229dd4bc3f24ae6ca4',
  },
  {
    id: 'income-tax-ratifying-act-2025-12-11',
    title: 'Act of 11 December 2025 ratifying royal decrees on income taxes, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2025/12/11/2025009427/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f5fc4322c6d60aa936b56f5e9d403f9fd98ca7fa5f13da0a65ab8b21c4ea55e4',
  },
  {
    id: 'research-risk-groups-royal-decree-2013-02-19-art-189-4',
    title:
      'Royal decree of 19 February 2013 implementing art. 189, fourth paragraph of the Act of 27 December 2006, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2013/02/19/2013200746/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '095c0b5a1ab1a765cbe6ad832e47cf0bd34329c04895ec876eb49fede47d2626',
  },
  {
    id: 'research-risk-groups-royal-decree-2013-02-19-art-189-2',
    title:
      'Royal decree of 19 February 2013 implementing art. 189, second paragraph of the Act of 27 December 2006, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2013/02/19/2013200932/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f7811036f3f055bf9eb6368079bc4622079b1f81274d63d718e9c11452ca4442',
  },
  {
    id: 'decree-law-1944-12-28-social-security-workers-fr',
    title: 'Decree-law of 28 December 1944 on the social security of workers, Justel (French)',
    url: 'https://www.ejustice.just.fgov.be/cgi_loi/article.pl?language=nl&numac_search=1944122850',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a1f165849791739f643708dd8203e91a187eaf4937215a6ae8811c0170554589',
  },
  {
    id: 'legal-interest-rate-tax-notice-2026-07-02',
    title:
      'FOD Finance notice of 2 July 2026: interest rate for calendar year 2027 under art. 2, par. 2/1 of the Act of 5 May 1865',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-07-02&numac=2026004926',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e940839d9b1f9d43c9524377345da1ff0c05e778f93b8abade20a93194c59797',
  },
  {
    id: 'council-of-state-advice-79084-checkinatwork-2026-04-15',
    title:
      'Council of State advice 79.084/16 of 15 April 2026 on the draft royal decree amending the royal decree of 11 February 2014 (Checkinatwork)',
    url: 'http://www.raadvst-consetat.be/dbx/adviezen/79084.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'd1fa20a17af826c465236c213b622efa0750c52715bfe6d11cbc168880736e35',
  },
  {
    id: 'chamber-doc-56-1378-001-programme-act-bill',
    title: 'Chamber dossier 56K1378: bill of the programme act (document 001)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1378/56K1378001.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '2e40852b69f8cd1faf0b91100ace71667e1f24a6175f00c1171b094e4c97600b',
  },
  {
    id: 'chamber-doc-56-1378-003-amendment-social-affairs',
    title: 'Chamber dossier 56K1378: amendment in the Social Affairs committee (document 003)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1378/56K1378003.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '375f912a97f7afea02f0ca1d539843da16c6d7bb6c1a14f4d3a8b381a2f61603',
  },
  {
    id: 'chamber-doc-56-1378-017-amendment-social-affairs',
    title: 'Chamber dossier 56K1378: amendment in the Social Affairs committee (document 017)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1378/56K1378017.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'a962c6879a831b88425597b928d20053a4991ec59882c89c8392404c2f10987b',
  },
  {
    id: 'chamber-doc-56-1378-019-amendments-social-affairs',
    title: 'Chamber dossier 56K1378: amendments in the Social Affairs committee (document 019)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1378/56K1378019.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '0b52034aa3e8ce8bb887f3521be4afe7ee136918974b5c3e42b36585d597b6bf',
  },
  {
    id: 'chamber-doc-56-1378-039-supplementary-report-social-affairs',
    title:
      'Chamber dossier 56K1378: supplementary report of the Social Affairs committee, arts. 56 to 88 (document 039)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1378/56K1378039.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '7f119691c2ac5b7babd94ab189cd14ebdf04101827172aee4ff5f942ade953f0',
  },
  {
    id: 'chamber-doc-56-1526-001-flexi-job-bill',
    title: 'Chamber dossier 56K1526: bill (document 001)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1526/56K1526001.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'e4e3b4f2eaf4a9d63f253f7fc53acb48a0a00de8a5cd7ad72fd78653ae0de79e',
  },
  {
    id: 'chamber-doc-56-1526-002-flexi-job-amendments',
    title: 'Chamber dossier 56K1526: amendments (document 002)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1526/56K1526002.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '0e064f9ce3ca0f24b4fd64aa976e4a4134ad3ed4af79ce06607b5c0d5ca0337f',
  },
  {
    id: 'chamber-doc-56-1526-003-flexi-job-report',
    title: 'Chamber dossier 56K1526: committee report (document 003)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1526/56K1526003.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'da489b47347ccd65ca6b78dc10c865a4023d6572a287bbf35d1c90bdf112df9d',
  },
  {
    id: 'chamber-doc-56-1526-004-flexi-job-text-adopted',
    title: 'Chamber dossier 56K1526: text adopted by the committee (document 004)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1526/56K1526004.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '74b3f75aab61201f3dc6831e11a56f53a6f5a0381c91738c2ceceb5f7b46e349',
  },
  {
    id: 'chamber-doc-56-1526-005-flexi-job-amendments',
    title: 'Chamber dossier 56K1526: amendments (document 005)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1526/56K1526005.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '769426c26c29df93613e816e1ff9a573162420f3cc372365374e4de7309e013a',
  },
  {
    id: 'chamber-doc-56-1526-006-flexi-job-second-report',
    title: 'Chamber dossier 56K1526: second committee report (document 006)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1526/56K1526006.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'f8a7921bc0c7ee52922e1cb584c40512fdd0c5bf93788f6881018c905848bb0d',
  },
  {
    id: 'chamber-doc-56-1526-007-flexi-job-text-adopted',
    title: 'Chamber dossier 56K1526: text adopted in second reading (document 007)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1526/56K1526007.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '843a0f146cca0a3416540ecf199c4468ddf299f59b85be2561f1491caecd501b',
  },
  {
    id: 'chamber-doc-56-1373-001-social-penal-code-bill',
    title: 'Chamber dossier 56K1373: bill amending the Social Penal Code (document 001)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1373/56K1373001.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'b83ae143da2d0987adeee2d0c5f6e75a2ee9fe176be07cf384863f0e9c0a7cfe',
  },
  {
    id: 'chamber-doc-56-1373-002-social-penal-code-report',
    title: 'Chamber dossier 56K1373: committee report (document 002)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1373/56K1373002.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'de86189513cf8fdec43c7b55c8ffdd309079c15ebb70ec8d2026920e91906a1b',
  },
  {
    id: 'chamber-doc-56-1373-003-social-penal-code-text-adopted',
    title: 'Chamber dossier 56K1373: text adopted by the committee (document 003)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1373/56K1373003.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '58bce7d6e000ff4a25f16ce66bbdabe7d7d8ef9ac547baf714e72737c9f70bb6',
  },
  {
    id: 'chamber-doc-56-1373-004-social-penal-code-text-plenary',
    title: 'Chamber dossier 56K1373: text adopted in plenary (document 004)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1373/56K1373004.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '196cae90e8772e2cc0d86aa12b004146bb9e5423ae918b37b55c0acc1bb465ca',
  },
  {
    id: 'rva-infosheet-e14-c4-unemployment-certificate',
    title: 'RVA employer leaflet E14: the C4 unemployment certificate form',
    url: 'https://www.rva.be/werkgevers/volledige-werkloosheid/het-formulier-c4-werkloosheidsbewijs',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a190f41deb7de116e76cda8705416e62a208ac6a2d18c213de2cefaa5dfacf12',
  },
  {
    id: 'rva-infosheet-t66-temporary-unemployment-benefit-amount',
    title: 'RVA worker leaflet T66: amount of the temporary-unemployment benefit',
    url: 'https://www.rva.be/burgers/tijdelijke-werkloosheid/hoeveel-bedraagt-uw-uitkering-bij-tijdelijke-werkloosheid',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '32927fcac0e18598a1b8e298a7494034efd6bef41520bd879109f0cb83d57eb8',
  },
  {
    id: 'rva-infosheet-e21-construction-economic-causes',
    title:
      'RVA employer leaflet E21: construction sector, temporary unemployment for economic reasons (blue-collar workers)',
    url: 'https://www.rva.be/werkgevers/tijdelijke-werkloosheid/tijdelijke-werkloosheid---bouwsector',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '36725d15eb0aca7d4cd465134150f137b728e77025e6274e8e17aca3ea5c5971',
  },
  {
    id: 'nar-cao-108-3-temporary-agency-work-2022',
    title:
      'National Labour Council agreement no. 108/3 of 29 November 2022 amending agreement no. 108',
    url: 'https://cnt-nar.be/sites/default/files/documents/nl/cao-108-3_0.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '80f337e4fb73c83fe3e6a02c0c703cb4c7ff0993c5da2935653c524c0fab1174',
  },
  {
    id: 'nar-cao-103-ter-time-credit-2016',
    title:
      'National Labour Council agreement no. 103 ter of 20 December 2016 amending agreement no. 103',
    url: 'https://cnt-nar.be/sites/default/files/documents/nl/cao-103-ter-%2820.12.2016%29_1.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '618703409843f8cb3aad77aa4d65253ef916fea7477945637a51ab78628dcf14',
  },
  {
    id: 'nar-cao-103-4-time-credit-2018',
    title:
      'National Labour Council agreement no. 103/4 of 29 January 2018 amending agreement no. 103',
    url: 'https://cnt-nar.be/sites/default/files/documents/nl/cao-103-04-%2829-01-2018%29_0.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'a30659508b064e18c343c9cbdad3d714c8863e0d5edc3863cd62c68b0141584f',
  },
  {
    id: 'nar-cao-103-5-time-credit-2020',
    title:
      'National Labour Council agreement no. 103/5 of 7 October 2020 amending agreement no. 103',
    url: 'https://cnt-nar.be/sites/default/files/documents/nl/cao-103-05-%2807-10-2020%29.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '0e628c0b6fe560c76316cef3383f09e7793b4b5ab58b75ca8795f106c4a8edc5',
  },
  {
    id: 'nar-cao-103-6-time-credit-2022',
    title:
      'National Labour Council agreement no. 103/6 of 27 September 2022 amending agreement no. 103',
    url: 'https://cnt-nar.be/sites/default/files/documents/nl/cao-103-6_2_0.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '4e95b31096afcbc492b69a8f2efdecd32bd6a900778a85e34c9263d734d49336',
  },
  {
    id: 'nar-cao-103-7-time-credit-2025',
    title:
      'National Labour Council agreement no. 103/7 of 21 October 2025 amending agreement no. 103',
    url: 'https://cnt-nar.be/sites/default/files/documents/nl/cao-103-7_2_0.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'ff9e202d928a715caae26b61ebb4a85112faccfe6a8ef45e34746a0216fa11d9',
  },
  {
    id: 'constructiv-annual-report-2025-growth-jobs',
    title: 'Constructiv annual report 2025, page on growth jobs (BIB) and dual learning',
    url: 'https://constructiv.be/media/ib1dede5/cons_jvs_2025_nl_web.pdf',
    how: 'browser',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'a5301a69c6480246a5759a39f8ff664ad86deb83081b7dbe36ea2b4c5cd6cb28',
    excerptOf: {
      originalSha256: 'bde3f5557076caf5a07fc130bd23861b3ea28d502608839beeb019289fc60726',
      pages: '32',
    },
  },
  {
    id: 'constructiv-annual-report-2025-key-figures',
    title: 'Constructiv annual report 2025, page 4 key figures',
    url: 'https://constructiv.be/media/ib1dede5/cons_jvs_2025_nl_web.pdf',
    how: 'browser',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '94eabb6638697a69bdb15a7a3ff05bbd6211d25fe90a3fee52ecbef657221b31',
    excerptOf: {
      originalSha256: 'bde3f5557076caf5a07fc130bd23861b3ea28d502608839beeb019289fc60726',
      pages: '4',
    },
  },
  {
    id: 'constructiv-growth-job-evaluation-form-nl',
    title: 'Constructiv growth job (BIB) evaluation-interview form, Dutch',
    url: 'https://constructiv.be/media/v2bhqvcx/bib-etc-document-functioneringsgesprek_nl.pdf',
    how: 'browser',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'a666621c2dacaa39fc91151b56a2277e79e44fd23ea48b7fb2944512ec68d661',
    excerptOf: {
      originalSha256: '1f3b5616b92915a7a7aeee205481066255a52ceceb12d5fdfeba0bfe00363dc5',
      pages: '1-2',
    },
  },
  {
    id: 'constructiv-growth-job-evaluation-form-fr',
    title: 'Constructiv growth job (ETC) evaluation-interview form, French',
    url: 'https://constructiv.be/media/xkzdihq2/bib-etc-document-entretien-de-fonctionnement_fr.pdf',
    how: 'browser',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '1221ee866d526a36a9225db4666dddca9ee2069c746712f544f35fc529f5d2eb',
    excerptOf: {
      originalSha256: '3e9c052c73d0d6f7afb9045a7dda3936df9406a5792d2494397318b374ea170d',
      pages: '1-2',
    },
  },
  {
    id: 'flemish-industrial-emissions-decree-2026-10-01',
    title:
      'Flemish government decree of 1 October 2026 amending various environmental decrees to transpose Directive (EU) 2024/1785 on industrial emissions, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/10/01/2026008277/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f930a0e89f286c2435ad67828b375137569c5ac5f058222d1bf2e87732bacb86',
  },
  {
    id: 'flemish-air-quality-decree-2026-10-01',
    title:
      'Flemish government decree of 1 October 2026 amending VLAREM II and other decrees to implement European rules on air quality, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/10/01/2026008291/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '858513ba4003988290a4206dd54a214e57818ba7515e2e818a4e8ed43723ed0f',
  },
  {
    id: 'pc124-cao-binding-2015-04-10-working-conditions-123026',
    title:
      'Royal decree of 10 April 2015 making binding the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124), Gazette of 29 April 2015',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2015/04/29_1.pdf#Page25',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'f0e1a3a019458ede634aa8d926957c694cb9b307f437f98e00a6c581d78293d0',
    excerptOf: {
      originalSha256: 'c6ffa37fa804e27b7af027a4f97675825c86f43ba89d14bd32fd6125d7cbda4c',
      pages: '25-28',
    },
  },
  {
    id: 'pc124-cao-binding-2020-03-06-worker-categories-155214',
    title:
      'Royal decree of 6 March 2020 making binding the PC 124 agreement of 30 September 2019 amending the worker-categories agreement (155214/CO/124), Gazette of 13 May 2020',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2020/05/13_1.pdf#Page89',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '598d89a78f8225fff18af06de86842857aac290af3289f8d7585d82dadbbbc08',
    excerptOf: {
      originalSha256: '92d21e58f0993d9a22f3c83880ea211e374cd05792377ec2719e2eade9c8479f',
      pages: '89-90',
    },
  },
  {
    id: 'pc124-cao-binding-2008-05-18-fixed-term-replacement-85650',
    title:
      'Royal decree of 18 May 2008 making binding the PC 124 agreement of 13 September 2007 on fixed-term and replacement contracts (85650/CO/124), Gazette of 3 July 2008',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2008/07/03_4.pdf#Page39',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '8f0ef5c8b7889107467ee4642c3ac3e4cf25c4f6ba22ea25b92a894c167b3cf5',
    excerptOf: {
      originalSha256: '0e823c74843670442698aa6a8538f4163c07085b6239ca793fda6db9c5813bef',
      pages: '39-39',
    },
  },
  {
    id: 'pc124-notice-periods-royal-decree-2012-12-10',
    title:
      'Royal decree of 10 December 2012 fixing the notice periods of PC 124 workers under art. 65/1 of the Act of 3 July 1978, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2012/12/10/2012206733/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c4eb9f985b1cc19fe34542c0503d92182198bac962edab65090a212b72249c6b',
  },
  {
    id: 'pc124-notice-periods-royal-decree-2013-06-02',
    title:
      'Royal decree of 2 June 2013 repealing art. 3 of the royal decree of 13 January 1982 on PC 124 notice periods, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2013/06/02/2013203010/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '242627bb7794f00c5f0accff33b2323605f7f97cec480dae0b5fe19c936a8028',
  },
  {
    id: 'light-work-royal-decree-2026-04-19',
    title:
      'Royal decree of 19 April 2026 defining light work under art. 7.15 of the Labour Act of 16 March 1971, Justel',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/04/19/2026201020/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3fbb04f54594aa3fbd2c6290227b727d11536de911e18c5dd8d14b19db271bf5',
  },
  {
    id: 'kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2',
    title:
      'Royal decree of 19 May 2022 amending the exemption from paying over withholding tax in the KB/WIB 92 (art. 95 2, annexes IIIbis and IIIter)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2022/05/19/2022020919/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'cfcc04646bc79ca548fd70567e65cbfefff22db7ac25e9aaecee40370c35887a',
  },
  {
    id: 'kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor',
    title:
      'Royal decree of 20 November 2026 amending the KB/WIB 92 on the exemption from paying over withholding tax and the correction factor of art. 275 0/2 ITC',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/11/20/2026008789/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4762f12c379885d5661dd1e66dd6ea188dcc8f7a24b8b78534e5a9cde0fade84',
  },
  {
    id: 'kb-wib-92-amendment-royal-decree-2018-07-19-art-95-2',
    title:
      'Royal decree of 19 July 2018 amending the KB/WIB 92 on the exemption from paying over withholding tax under arts. 275 1, 275 3 and 275 7 ITC',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2018/07/19/2018013080/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'be6341b20ee822b2ff2f7b49392495fd6a0d6afa7cd5962909d93f960e2de699',
  },
  {
    id: 'itc-royal-decree-annex-iiiter-historical',
    title: 'Annex IIIter of the KB/WIB 92, all historical versions, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/54438d25-4398-4cca-9a3f-3d341c2d1ba7',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'a1ced51b1a4bc9b3bc543f14dac61a21b5b27590e47447eb78dd637422338800',
  },
  {
    id: 'itc-royal-decree-annex-iiibis-historical',
    title: 'Annex IIIbis of the KB/WIB 92, all historical versions, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/15ca28aa-d3b8-47d5-a322-05c60d9bcc06',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'e27a1621fd9da8779bff285deb35fecd3505ace9c5069ba1ab1ff0ecb5d0328f',
  },
  {
    id: 'itc-royal-decree-art-95-2-income-2026',
    title:
      'Art. 95 2 KB/WIB 92 (exemptions from paying over withholding tax), version for income 2026, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/fde1204d-54fd-4ac8-a208-85082e030774',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '7f4216bbd72b7e5b7dd153fc09aa3b1f6d88d30ed27db7dc6bab29a0827248d5',
  },
  {
    id: 'kb-wib-92-amendment-royal-decree-2007-06-08',
    title:
      'Royal decree of 8 June 2007 amending the KB/WIB 92 on the withholding-tax return (art. 95 2, annexes IIIbis and IIIter), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2007/06/08/2007003317/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '1d7bc7678baf9fcad3e902030062e8ee1fe67f9b026c7b02d4180803c0082bad',
  },
  {
    id: 'various-tax-provisions-act-2021-06-27',
    title:
      'Act of 27 June 2021 on various tax provisions and amending the anti-money-laundering Act of 18 September 2017, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2021/06/27/2021021157/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'dd05c9c2c4ecd4e36b8edc0e41b652cf0bd52052ff87224c4fb6fb1f14ac0803',
  },
  {
    id: 'various-tax-provisions-act-2019-05-02-gazette',
    title:
      'Act of 2 May 2019 on various tax provisions 2019-I as published in the Belgian Official Gazette of 15 May 2019 (numac 2019012436, p. 46579), Gazette text',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2019-05-15&numac=2019012436',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c7b84653f33ab0cae4f5a8d2ab7bf91dbbf68090ad6084ec75e6f3cd53645fe2',
  },
  {
    id: 'income-tax-code-art-154bis-historical',
    title:
      'Income Tax Code 1992, art. 154bis (tax reduction for overtime with overtime pay), all historical versions, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/815331cf-7401-4fc4-9fd7-a4e84f7fe89b',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'e1d288181c2efe1f9203dd0cf2a3f26c6ed5c8a4b01c5b08d2dbf154cb5d1060',
  },
  {
    id: 'income-tax-code-art-275-3-historical',
    title:
      'Income Tax Code 1992, art. 275 3 (withholding exemption for research staff), all historical versions, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/d53fd85a-67e3-45b3-a6e8-64de0b4fa5ed',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'e74a138ef45bc16edb355d09072e4621eb7ca29a0a9fb9e547dbf045c546a073',
  },
  {
    id: 'income-tax-code-art-275-9-1-historical',
    title:
      'Income Tax Code 1992, art. 275 9/1 (natural-disaster exemption from paying over withholding tax), historical versions, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/d4440e1b-260d-4f09-a0ce-dce099a40c56',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '72ae71690be03898fa129aabbf25b200849714e0a56b9989fdf34a0eb339929b',
  },
  {
    id: 'income-tax-code-art-275-9-1-income-2026',
    title:
      'Income Tax Code 1992, art. 275 9/1 (natural-disaster exemption from paying over withholding tax), version for income 2026, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/38491324-840c-4448-8c16-4289be9b58af',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '6c2ea8cbec2f50579a6a7c8f9cfeff320a30b31e492fe26f5ac080ade07ff887',
  },
  {
    id: 'flemish-energy-climate-amending-decree-2026-05-29',
    title:
      'Flemish government decree of 29 May 2026 amending various provisions on energy and climate (Energiebesluit amendments)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-07-10&numac=2026005059',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '94f1095305cf3205a94d228de506f6a17b29da9e556799f6eb742bf866a8e45c',
  },
  {
    id: 'flemish-environment-technical-amending-decree-2026-10-16',
    title:
      'Flemish government decree of 16 October 2026 on technical and legal-technical changes to decrees in the Environment policy area (incl. VLAREBO)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-11-26&numac=2026008436',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8116c7de8d0bc6f71ce7c1b3c91f00b5ccc51cca805234c4d0710c9b6b66f5fd',
  },
  {
    id: 'brussels-fiscaliteit-rename-decree-2026-09-17',
    title:
      'Brussels government decree of 17 September 2026 replacing the names of the Brussels Fiscality department (touches the low-emission zone decree of 25 January 2018)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-11-30&numac=2026007333',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '836eadd8ee3c6d6270bc9ee7eb583228cf224eea166f4eb751ecbb8494f43286',
  },
  {
    id: 'diverse-provisions-act-2006-12-27-i',
    title: 'Act of 27 December 2006 containing various provisions (I), Justel consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2006/12/27/2006021363/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '36ad5bace2d3e0a1edc4590b6aedeb4f7157e3124f3bff786592effc1b593cae',
  },
  {
    id: 'risk-groups-royal-decree-2013-11-26-art-191-3',
    title:
      'Royal decree of 26 November 2013 implementing art. 191 par. 3 of the Act of 27 December 2006 (risk-group projects for under-26s)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2013/11/26/2013206367/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2004a9fc63e65e5e5c9e7ad0de33fc4af30513102e291fabd65a03c26f0ef658',
  },
  {
    id: 'chamber-doc-56-1378-024-report-social-affairs-arts-116-129',
    title:
      'Chamber dossier 56K1378: committee report on arts. 116 to 129, check-out at work (document 024)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1378/56K1378024.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '518455ad8e3786f20e456346fa7100f63461ab3d08182a15137d3a8cb502f8f7',
  },
  {
    id: 'social-penal-code-act-2024-05-15-implementing-decrees-list',
    title:
      'Justel list of the implementing decrees of the Act of 15 May 2024 amending the social criminal law (numac 2024202958)',
    url: 'https://www.ejustice.just.fgov.be/cgi_loi/article.pl?language=nl&arrexec=1&lg_txt=n&type=&sort=&numac_search=2024202958&cn_search=2024051519&caller=eli&&view_numac=2024051519nl',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'html',
    sha256: 'acf2d9b4ea175996ec9bdb6b42fc86285bce7285aff64e16666b3103f1e1dc6b',
  },
  {
    id: 'rsz-checkinatwork-rest-openapi-1-4-1',
    title:
      'RSZ Check in and out at work: OpenAPI description of the presenceRegistration REST webservice 1.4.1',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/yaml/services-rest-presenceregistration-1.4.1-backend-openapi.zip',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'zip',
    sha256: '0578980c6756b2fdd33304cbbc5bcaa385d3cc6c92b9ea94192256ca188d9765',
  },
  {
    id: 'rsz-checkinatwork-rest-user-guide-1-4',
    title:
      'RSZ Check in and out at work: user guide of the REST webservice presenceRegistration, version 1.4',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/handleiding_ciao-rest_nl_1.4.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '799a532c9378a5a4f47ea618c589260d59bdae2e948df210a0f78c54db04a734',
  },
  {
    id: 'rsz-checkinatwork-employer-management-guide',
    title: 'RSZ Check in and out at work: CIaO Management user guide for employers',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/handleiding_ciao_management_nl.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '5b65fca07d7aa9e97e164bab0c7ddd01b5e1af0d8ec5141679a5603be3ba4bb2',
  },
  {
    id: 'rsz-checkinatwork-faq-2025-10-15',
    title: 'RSZ Check in and out at work: frequently asked questions, updated 15 October 2025',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/faq_ciao_nl.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '27c66c598b0dc3ece5d3685a5605af07710b61cd60ade83147ad282a2f333422',
  },
  {
    id: 'rsz-checkinatwork-procedures-v5',
    title:
      'RSZ Check in and out at work: procedures for technical failure, negligence and mistake, version 5.0',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/procedures_nl.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '46dc7d61edcbc16afbf52cb5169f32c6d65bf9f1f06e1673e969eb5efda54816',
  },
  {
    id: 'rsz-checkinatwork-webservice-page',
    title: 'RSZ page: Check in and out at work via the REST webservice',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/introduction/webservice.htm',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'eb74d0eebe5780958f9a9abfce3374c77fa9f2c477d6302b59965c844246e284',
  },
  {
    id: 'federal-user-regulations-social-security-2026-09-23',
    title:
      'Federal user regulations for access to the information system of the federal government and the social security institutions by undertakings and their mandataries (23 September 2026)',
    url: 'https://www.socialsecurity.be/site_nl/general/rules/rules_employer_N.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '82e4b8a0f5a9907e29cf95a98c59a1f1a55007593e249984ddfeb277e2f38120',
  },
  {
    id: 'rsz-withholding-billretainment-webservice-page',
    title: 'RSZ page: withholding duty via the BillRetainment REST webservice',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ae112224fbc091d7cb46234f67840f06567b7a4d3a0eca06e43971371c93211b',
  },
  {
    id: 'rsz-withholding-billretainment-rest-openapi-v2',
    title: 'RSZ BillRetainment REST webservice: OpenAPI description version 2.1',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/30bis/documents/yaml/billretainment_v2.zip',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'zip',
    sha256: '18210e158d1acf9d1405b5c875c75345ea9201f5a5d18e961761f05f7c3ee4bf',
  },
  {
    id: 'rsz-withholding-contractors-clients-notice',
    title:
      'RSZ notice to contractors and clients: obligations for certain works (withholding duty)',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/30bis/documents/pdf/Bericht_aan_de_aannemers_en_opdrachtgevers_N.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'c6974ba49bb7e8d23a7d4d15524abc27a30a7460a96b483ac14fc28437d69f45',
  },
  {
    id: 'pc124-training-cao-2021-binding-royal-decree-2022-10-07',
    title:
      'Royal decree of 7 October 2022 making binding the PC 124 agreement of 16 December 2021 on training (170940/CO/124), and its amending agreement of 12 May 2022 (174205/CO/124), with both annexed; Gazette 30 January 2023',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2023-01-30&numac=2022205126',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '0d195f7886967e61d8bf1fd452b47132a55620f6b4351349479d3dd03138ce22',
  },
  {
    id: 'pc124-risk-groups-binding-royal-decree-2022-05-01',
    title:
      'Royal decree of 1 May 2022 making binding the PC 124 agreement of 16 December 2021 on risk groups (169183/CO/124), with the agreement annexed; Gazette 20 September 2022',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2022-09-20&numac=2022202102',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4f12360a4c97fa2dec926f1d90e88479d6f6ce4e5ce561edae60d97c0d9d52ed',
  },
  {
    id: 'pc124-dredging-binding-royal-decree-2014-02-21',
    title:
      'Royal decree of 21 February 2014 making binding the PC 124 agreement of 13 June 2013 on specific provisions for workers in dredging undertakings (116029/CO/124), with the agreement annexed; Gazette 5 August 2014',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2014-08-05&numac=2014012000',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8468c5239c89e44e58eba208a1c6afdc634c4bb3de308c62c906655da0866068',
  },
  {
    id: 'pc124-frost-allowance-binding-royal-decree-2024-01-25',
    title:
      'Royal decree of 25 January 2024 making binding the PC 124 agreement of 26 June 2023 on the special frost allowance (181716/CO/124), with the agreement annexed; Gazette 15 February 2024',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2024-02-15&numac=2024200094',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '241f2b37a7e973b8b1ef2139707021c8b2c06f3979653f4b1f4cae86b188a339',
  },
  {
    id: 'pc200-pension-binding-royal-decree-2024-09-26',
    title:
      'Royal decree of 26 September 2024 making binding the PC 200 agreement of 20 February 2024 amending the construction white-collar supplementary pension agreement of 8 December 2022 (186314/CO/200), with the agreement annexed; Gazette 31 October 2024',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2024-10-31&numac=2024204705',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3df0633b477a2160140eb97304a3281365447659262e1bd9b22e0d1068af9a2f',
  },
  {
    id: 'pc200-pension-binding-royal-decree-2025-08-29',
    title:
      'Royal decree of 29 August 2025 making binding the PC 200 agreement of 13 March 2025 on the construction white-collar supplementary pension (192922/CO/200), with the agreement annexed; Gazette 2 October 2025',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2025-10-02&numac=2025005287',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8fdf75e5beddc5814dea6d4053aa2d61560269748d65a8d806a354b9a3a9aab8',
  },
  {
    id: 'pc200-pension-binding-royal-decree-2026-03-01',
    title:
      'Royal decree of 1 March 2026 making binding the PC 200 agreement of 11 September 2025 amending the construction white-collar pension agreement of 13 March 2025 (195635/CO/200), with the agreement annexed; Gazette 13 March 2026',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-03-13&numac=2025203576',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e7df2a642bc763bfdc23e25a1ae7f12a4aae7e1924d0458d4bbfa0b5ed627798',
  },
  {
    id: 'pc124-rest-days-royal-decree-2022-05-18-gazette',
    title:
      'Royal decree of 18 May 2022 fixing the rest days in construction (PC 124), text as first published in the Gazette of 13 June 2022, numac 2022202768',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2022-06-13&numac=2022202768',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ab2225ccde590aa0cde7bf329049fcf511c4792b3a85961a50a6321d4add3e9f',
  },
  {
    id: 'rva-first-day-notice-royal-decree-2014-02-03',
    title:
      'Royal decree of 3 February 2014 amending the unemployment rules, art. 3 amending art. 1ter of the royal decree of 14 November 2011 on the notice to the RVA; text as published in the Gazette of 13 March 2014',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2014-03-13&numac=2014200559',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '71a1df76981d518596407226f5e077e1db095fae1d1f64550828588ccf50464c',
  },
  {
    id: 'asbestos-fund-royal-decree-2007-05-11',
    title:
      'Royal decree of 11 May 2007 implementing chapter VI of title IV of the Programme Act (I) of 27 December 2006 establishing the Asbestos Fund, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2007/05/11/2007022862/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '10ad04dac0df22a643903b67312e081aeb7dbcbd35508199254f363e44832256',
  },
  {
    id: 'programme-act-2006-errata-2007-01-24',
    title:
      'Errata to the Programme Act (I) of 27 December 2006, Gazette 24 January 2007 (arts. 13, 29, 30, 38 and the parliamentary note)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2007-01-24&numac=2007200103',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2323a53918845d4646baf7a7159b5f93d1f0724121005e82de3b63606a6b3fae',
  },
  {
    id: 'programme-act-2006-errata-2007-02-23',
    title:
      'Errata to the Programme Act (I) of 27 December 2006, Gazette 23 February 2007, p. 8822 (art. 150)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2007-02-23&numac=2007022162',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5b44ec82c77896b6a95c3cf2887179d3fd22f1f754f60558fefac027c53da011',
  },
  {
    id: 'programme-act-2006-12-27-fr',
    title: 'Loi-programme (I) du 27 décembre 2006, Justel consolidated text in French',
    url: 'https://www.ejustice.just.fgov.be/eli/loi/2006/12/27/2006021362/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4050e307e6ebfc96ad712caef5ef8ea208aec95a873ac4701c7b9310e06b1569',
  },
  {
    id: 'construction-labour-relations-royal-decree-2013-06-07',
    title:
      'Royal decree of 7 June 2013 under art. 337/2, § 3 of the Programme Act (I) of 27 December 2006 setting the criteria for the nature of the labour relationship in certain immovable works; text as published in the Gazette of 25 June 2013',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2013-06-25&numac=2013203501',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ccf89bf10e268680971c9a2dbdc846781686f3a49aaa10bad507408f1210868b',
  },
  {
    id: 'posting-act-royal-decree-2002-03-29',
    title:
      'Royal decree of 29 March 2002 on the simplified social documents for undertakings posting workers to Belgium and naming the construction activities of art. 6, § 2 of the Posting Act of 5 March 2002, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2002/03/29/2002012514/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ec0ef72348ac97d75121d154cd4a948f506532b1b6caa478076e25b66d1fcdf4',
  },
  {
    id: 'posting-act-royal-decree-2007-04-01',
    title:
      'Royal decree of 1 April 2007 with various implementing measures on the posting of workers to Belgium, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2007/04/01/2007012139/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5fc4f4d6bc394456fe0e6281161a6bc67e56c9ab674389e89b1916255a64f04d',
  },
  {
    id: 'posting-act-royal-decree-2020-07-15',
    title:
      'Royal decree of 15 July 2020 with various measures on the posting of workers, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2020/07/15/2020203057/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f647c427d1d1f6af8896c051a9395159e8d5f92a740a03fff74394403a03353a',
  },
  {
    id: 'overtime-relief-royal-decree-2007-06-03',
    title:
      'Royal decree of 3 June 2007 implementing arts. 154bis, third paragraph, and 275^1, fourth paragraph, of the Income Tax Code 1992 (overtime relief), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2007/06/03/2007003204/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2d7dd1b5330886a241f6e19051f9df3d031bac7a83b6e440222e3cdb156cf7b4',
  },
  {
    id: 'social-security-principles-act-1981',
    title:
      'Act of 29 June 1981 establishing the general principles of social security for employees, Justel consolidated text (art. 23bis, departure holiday pay)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1981/06/29/1981001048/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a0cf7eec36c0708902083f0affd3dd6501b255c9686c5d988ecbb522464f3ac4',
  },
  {
    id: 'astrid-act-1998',
    title:
      'Act of 8 June 1998 on the radio communications of the emergency and security services (ASTRID), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1998/06/08/1998000389/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd129bd3a6c5a4818db58f65804fbd5c362cc81ec294723dbae908b22682175bd',
  },
  {
    id: 'nar-cao-98-binding-royal-decree-2009-06-28',
    title:
      'Royal decree of 28 June 2009 making binding National Labour Council agreement no. 98 of 20 February 2009 on eco-cheques; text as published in the Gazette of 13 July 2009',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2009-07-13&numac=2009202707',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '912ca99d3c75c73603b26333854e0cc0bc4ed21c6dd8fe2990dd2f9974d4baf9',
  },
  {
    id: 'flemish-foreign-workers-amendment-2025-11-28',
    title:
      'Flemish government decree of 28 November 2025 amending the decree of 7 December 2018 on foreign workers (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1041572/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '2d4c07ff1da629f954b60e49274fd056a16bd5502d7ad77770b7ecaeb37c9afe',
  },
  {
    id: 'flemish-foreign-workers-amendment-2026-09-04',
    title:
      'Flemish government decree of 4 September 2026 amending arts. 79/1 and 79/3 of the decree of 7 December 2018 on foreign workers (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1042375/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '50b5cc2066aaeb724aa5310174f01e68a3b4fb5bac20ab7a569dc4b385d68c4d',
  },
  {
    id: 'flemish-chain-liability-page',
    title:
      'Flemish government page on chain liability for illegal employment: documents to request, reminder, report to the Flemish Social Inspection via the reporting desk (guidance, not law)',
    url: 'https://www.vlaanderen.be/werken/in-vlaanderen-komen-werken/ketenaansprakelijkheid-bij-illegale-tewerkstelling',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5f26b31bf961a39fda165566f5a3096f840d70bbb81a73261c89e5f4b22f3711',
  },
  {
    id: 'pipelines-works-royal-decree-1988',
    title:
      'Royal decree of 21 September 1988 on consultation and information duties for works near transport installations for gaseous and other products by pipeline, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1988/09/21/1988011271/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5f0c06c7cdb5febdfa87aa74d4dce3f69956bb093c4486d131075e1da3f1f8a3',
  },
  {
    id: 'road-code-1975',
    title:
      'Royal decree of 1 December 1975, general regulation on road traffic (Road Code), consolidated, incl. art. 78.1.1 on signalling permits for works',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1975/12/01/1975120109/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    effectiveTo: '2027-05-31',
    ext: 'html',
    sha256: '3bb0999a8e13804dda68098bd360c74eba6751924b5f9ff2ce0db8f1d6d9a21d',
  },
  {
    id: 'road-works-signalling-ministerial-decree-1999',
    title:
      'Ministerial decree of 7 May 1999 on signalling works and obstacles on the public road, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1999/05/07/1999014134/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3647b4b08a1b6cc422d790a02ef18998294a70a1b9cab656bfe6cfa687dfe78c',
  },
  {
    id: 'mvp-technical-ministerial-decree-2022',
    title:
      'Flemish ministerial decree of 28 June 2022 on the rules and technical requirements for works under art. 5.189, par. 2 of the Besluit Vlaamse Codex Wonen van 2021, Mijn VerbouwPremie (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1037222/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '56ee681ec58175c619899311146847e83375ed4829bd5e6a12f5950d042ec51c',
  },
  {
    id: 'mvp-technical-ministerial-decree-2026',
    title:
      'Flemish ministerial decree of 25 February 2026 on the rules and technical requirements of the Energiebesluit and art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021, Mijn VerbouwPremie (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1041800/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436',
  },
  {
    id: 'adaptation-premium-ministerial-decree-2019',
    title:
      'Flemish ministerial decree of 26 February 2019 on the conditions of the adaptation premium, arts. 5.196 to 5.207 of the Besluit Vlaamse Codex Wonen van 2021 (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1030359/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'd12c08219b56046011ac75a4283de5df75ace73db321dfa0dadb09081a531bec',
  },
  {
    id: 'constructiv-statutes-cao-2016',
    title:
      'PC 124 CAO of 30 June 2016 (134501/CO/124) amending and coordinating the statutes of the subsistence fund for construction workers, Constructiv',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2016-009904.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550',
  },
  {
    id: 'constructiv-statutes-cao-2026',
    title:
      'PC 124 CAO of 19 March 2026 (199672/CO/124) amending the statutes of the subsistence fund Constructiv',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-004232.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'bb5e345144c29d9e91dff244d6359dbf521fb60509804e83b610eac8a62df801',
  },
  {
    id: 'pc124-working-day-limits-cao-1997-gazette',
    title:
      'Official Gazette of 29 March 2002 with the royal decree of 17 January 2002 and, as annex, the PC 124 CAO of 18 September 1997 (46986/CO/124) on the start and end limits of the working day',
    url: 'https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&numac_search=2002012029&pd_search=2002-03-29&lg_txt=N&caller=list&page=1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c2fecccf6ecfccc6b6cf09d8421c8b20869d0bb4eaf1e07cac10b67d2abd5822',
  },
  {
    id: 'pipelines-act-1965',
    title:
      'Act of 12 April 1965 on the transport of gaseous and other products by pipeline, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1965/04/12/1965041214/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b922647356125d397f0178d878453cec63c76a85f88eff447df5e73f5feec8e8',
  },
  {
    id: 'flemish-foreign-workers-amendment-2025-10-24',
    title:
      'Flemish government decree of 24 October 2025 amending the agency work code of conduct and the decree of 7 December 2018 on foreign workers (amends art. 79/1, replaces art. 79/2, adds art. 79/3) (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1041514/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '2680b201fc38c557b782b0f07c9905f3160642af2bbc6f427b464cbceaaab85b',
  },
  {
    id: 'public-road-code-royal-decree-2024',
    title: 'Royal decree of 3 June 2024 on the Code of the public road (federal), consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/06/03/2024005817/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'FUTURE_EFFECTIVE',
    effectiveFrom: '2027-06-01',
    ext: 'html',
    sha256: '49f298bf26f394ed66bd80a698198b7b30a5695fc9cfdf41f375ecb82125e9ce',
  },
  {
    id: 'brussels-public-road-code-2024',
    title:
      'Brussels government decree of 29 August 2024 on the Brussels Code of the public road, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/08/29/2024009236/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'FUTURE_EFFECTIVE',
    effectiveFrom: '2027-06-01',
    ext: 'html',
    sha256: '064b1486f8276b9c28c36acf7506c2e92a9d2a9c41c314427044d1eb02e8afc7',
  },
  {
    id: 'walloon-worksite-signalling-decree-2020',
    title:
      'Walloon government decree of 16 December 2020 on signalling works, containers and obstacles on the public road, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2020/12/16/2021040366/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7ea9704f392d8a1f4e7cbe8f5e8c17f7df0a484ce3e017d182fdc82a2040ae71',
  },
  {
    id: 'presence-registration-act-2013-12-08',
    title:
      'Act of 8 December 2013 amending art. 30bis of the Act of 27 June 1969 and inserting the presence registration (arts. 31bis to 31octies) in the Act of 4 August 1996',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2013/12/08/2013012282/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '16af5bc9785fe0429514606a3279cb95a7756fb80593e658bc7a3ede55a54c8e',
  },
  {
    id: 'accident-royal-decree-2024-04-24',
    title:
      'Royal decree of 24 April 2024 amending various provisions on accidents at work and occupational diseases',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/04/24/2024202239/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '54ebc0243203da798aa3714320c21b9af64eedd245a6693eed2efbbc037307f0',
  },
  {
    id: 'chamber-doc-53-3053-001',
    title:
      'Chamber of Representatives, DOC 53 3053/001 of 8 October 2013, bill and explanatory memorandum of the Act of 8 December 2013',
    url: 'https://www.dekamer.be/FLWB/PDF/53/3053/53K3053001.pdf',
    how: 'fetch',
    authority: 'PARLIAMENTARY',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'd3e12bf0341223e30710c4262b63bce20a8db03a716bf1ff5e23d00a18fe2718',
  },
  {
    id: 'chamber-doc-51-2773-001',
    title:
      'Chamber of Representatives, DOC 51 2773/001, bill for the Programme Act (I) (part I) with explanatory memorandum, 372 pages; the bill of the Programme Act (I) of 27 December 2006',
    url: 'https://www.lachambre.be/FLWB/PDF/51/2773/51K2773001.pdf',
    how: 'fetch',
    authority: 'PARLIAMENTARY',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '16aa706634f6a8344c24d099581b0908c8aefe6b034f065985921319c9098092',
  },
  {
    id: 'chamber-doc-51-2773-005',
    title:
      'Chamber of Representatives, DOC 51 2773/005 of 5 December 2006, amendments to the Programme Act (I) bill tabled in the social affairs committee; government amendment no. 7 replaces the Asbestos Fund financing article',
    url: 'https://www.lachambre.be/FLWB/PDF/51/2773/51K2773005.pdf',
    how: 'fetch',
    authority: 'PARLIAMENTARY',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'dc60b1bbf65fa857c0a8bd930aba7d5f584e3dfc09cefad381d51e2f991e8073',
  },
  {
    id: 'chamber-doc-51-2773-031',
    title:
      'Chamber of Representatives, DOC 51 2773/031 of 20 December 2006, Programme Act (I) bill, text adopted in plenary and sent to the Senate',
    url: 'https://www.lachambre.be/FLWB/PDF/51/2773/51K2773031.pdf',
    how: 'fetch',
    authority: 'PARLIAMENTARY',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'b5ce7321405745087bbe2a5427652cab19b0c347890ff7df1b6e8b6c76ba5a7f',
  },
  {
    id: 'chamber-doc-54-2369-001',
    title:
      'Chamber of Representatives, DOC 54 2369/001 of 13 March 2017, bill on the financing of the Asbestos Fund with explanatory memorandum; became the Act of 25 May 2017',
    url: 'https://www.dekamer.be/FLWB/pdf/54/2369/54K2369001.pdf',
    how: 'fetch',
    authority: 'PARLIAMENTARY',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'de4c08a82fc0f71f4e569d91c35c14695a48ba6f1e7ae5aea61aedb7b99bb39d',
  },
  {
    id: 'electrical-installations-royal-decree-2019',
    title:
      'Royal decree of 8 September 2019 establishing Book 1 (low and very low voltage), Book 2 (high voltage) and Book 3 (transmission and distribution) of the electrical installations rules (AREI/RGIE), consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2019/09/08/2019014633/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'fb5635a8c5b69589357265e6742da709e5e7c4daa35e81bbfa98c3a96d946a71',
  },
  {
    id: 'fire-safety-royal-decree-1994',
    title:
      'Royal decree of 7 July 1994 setting the basic fire and explosion prevention standards for new buildings, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1994/07/07/1995000380/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'defd619b3f25f76ced77647f2f67b333294f7fc4f82b8643c4413b4ef87ab8cf',
  },
  {
    id: 'construction-liability-insurance-act-2019',
    title:
      'Act of 9 May 2019 on the compulsory professional liability insurance of architects, surveyors, safety and health coordinators and other construction service providers, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2019/05/09/2019013002/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829',
  },
  {
    id: 'brussels-waste-ordinance-2012',
    title: 'Brussels ordinance of 14 June 2012 on waste, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/ordonnantie/2012/06/14/2012031319/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8ec39a948fc85142d19e0aa7c97954afba8ef933ea2c1586dc160f01d11e2d78',
  },
  {
    id: 'brussels-brudalex-2016',
    title:
      'Brussels government decree of 1 December 2016 on waste management (Brudalex), consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2016/12/01/2016031801/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '97fb31bc2e4b339538a9da09dad38ef595919033f2d1118596e4fac25ad7e463',
  },
  {
    id: 'brussels-soil-ordinance-2009',
    title:
      'Brussels ordinance of 5 March 2009 on the management and remediation of polluted soils, consolidated (Justel, Dutch)',
    url: 'https://www.ejustice.just.fgov.be/eli/ordonnantie/2009/03/05/2009031120/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '1b6b0dcf576241491a868912bcb04b51cc40dbe87af8b5858f583700c55faea9',
  },
  {
    id: 'eu-waste-shipment-regulation-1013-2006',
    title:
      'Regulation (EC) No 1013/2006 on shipments of waste, as published in the Official Journal (Dutch), with annex I B (movement document)',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32006R1013',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'SUPERSEDED',
    effectiveTo: '2026-05-21',
    ext: 'eurlex-text',
    sha256: '99add782e33c9493167443640e60120851edebc0b93552f3d213ee62af89a272',
  },
  {
    id: 'eu-waste-shipment-regulation-2024-1157',
    title:
      'Regulation (EU) 2024/1157 on shipments of waste, amending Regulations (EU) No 1257/2013 and (EU) 2020/1056 and repealing Regulation (EC) No 1013/2006, as published in the Official Journal (Dutch)',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32024R1157',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'eurlex-text',
    sha256: '7d8c3e6e6ee2f5667f69e5795e078474f64d09a136f8c1cd63564b34d938bc92',
  },
  {
    id: 'walloon-soil-decree-2018',
    title: 'Walloon decree of 1 March 2018 on soil management and remediation, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/decreet/2018/03/01/2018070014/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4c4608723e6c8daadc40bd2d3d3a6792824bc4eb929c7d5f3e1fa8232d0782f6',
  },
  {
    id: 'walloon-soil-traceability-decree-2018',
    title:
      'Walloon government decree of 5 July 2018 on the management and traceability of excavated soil (Walterre), consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2018/07/05/2018014221/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bd8c307f677b191409df3da736289f3dd1d1cf14f382411a49075a0f8e1d3bbf',
  },
  {
    id: 'walloon-peb-decree-2013',
    title:
      'Walloon decree of 28 November 2013 on the energy performance of buildings (PEB), consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/decreet/2013/11/28/2013207272/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e0e4eb091cda2c7dc776e257c73f6b9350dde5ee1e40885e09142833e9049bd8',
  },
  {
    id: 'walloon-heritage-code-2023',
    title:
      'Walloon Heritage Code (CoPat) of 28 September 2023, decretal part, consolidated; replaces the code of 26 April 2018',
    url: 'https://www.ejustice.just.fgov.be/cgi_loi/article.pl?language=nl&lg_txt=n&type=&sort=&numac_search=&cn_search=2023092829&caller=eli&&view_numac=2023092829nl',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '797ea42a86d6b0d08b021ae8e46ec75fb0c611bfeaefa101a4704a724a4dd4a6',
  },
  {
    id: 'tachograph-royal-decree-2016',
    title:
      'Royal decree of 17 October 2016 on the tachograph and driving and rest times, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2016/10/17/2016014165/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bfb704c89456dfc30f4277e3326f6de1d78deb35b6623d4e253b67f683f80425',
  },
  {
    id: 'dangerous-goods-royal-decree-2009',
    title:
      'Royal decree of 28 June 2009 on the transport of dangerous goods by road or rail, except explosive and radioactive substances, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2009/06/28/2009014168/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5060502071d74e4c5d29d6c93c941d3610270c8551f9657e5fe97282ad863eab',
  },
  {
    id: 'electrical-installations-book-1-v05-2024',
    title:
      'AREI/RGIE Book 1, low and very low voltage installations, FOD Economie publication version 05 of 28 October 2024 (unofficial copy hosted by Volta)',
    url: 'https://volta-org.be/media/lizdradw/arei-bijlage-boek-1-installaties-op-laagspanning-en-op-zeer-lage-spanning-2025.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SUPERSEDED',
    ext: 'pdf',
    sha256: '72933ca9557b40a2883dfdd3e4ce82cd95b5883025815ccc64dee2222184983f',
  },
  {
    id: 'electrical-installations-amendment-royal-decree-2025',
    title:
      'Royal decree of 6 October 2025 amending parts of Books 1 and 2 of the electrical installations rules (AREI/RGIE)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/10/06/2025007676/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '095f83055ac86cc329d13d439a2608df9b615e32d12397cca5cd3989ed257670',
  },
  {
    id: 'synergrid-g6-02-gas-non-conformity-2005',
    title:
      'Synergrid G6/02, version 04/2005, procedure for the tightness check when a gas meter is opened manually or a non-conformity is found on the gas installation of the end user (network operator rule, not law)',
    url: 'https://www.synergrid.be/images/downloads/g6-02-nl-procedure-niet-conformiteit-gasinstallatie-eindafnemer-v200504.pdf',
    how: 'browser',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'b1ec24daa17e308952b707eba66c49de5e27ff4e6fb1b84efe482b80bddef6ca',
  },
  {
    id: 'electrical-installations-book-1-v07-2026',
    title:
      'AREI/RGIE Book 1, low and very low voltage installations, FOD Economie publication version 07 of 15 September 2026',
    url: 'https://economie.fgov.be/sites/default/files/Files/Publications/files/AREI-Bijlage-Boek-1-installaties-op-laagspanning-en-op-zeer-lage-spanning-2026.pdf',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '339f4869bb0b7d4ac424fcc5ea15f27c5d78fbf619091547111265670c28c335',
  },
  {
    id: 'sts-71-1-cavity-wall-insulation-2025-10',
    title:
      'STS 71-1 Na-isolatie van spouwmuren door in situ vullen van een luchtspouw met een nominale breedte van ten minste 50 mm (cavity-wall insulation), version October 2025, FOD Economie (technical specification, not law)',
    url: 'https://economie.fgov.be/sites/default/files/Files/Publications/files/STS/STS-71-1-Na-isolatie-van-spouwmuren.pdf',
    how: 'browser',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '8b0036858941571c4313896014e5d68b92fb8aab8dfa7fa04fd4062a3784736e',
  },
  {
    id: 'fluvius-gas-connection-guide-low-pressure-2019',
    title:
      'Fluvius connection guide for high-capacity gas installations on the low-pressure network with outdoor meter, version 20 May 2019 (network operator rule, not law)',
    url: 'https://www.fluvius.be/sites/fluvius/files/2019-12/fluvius-aansluitgids-gas-hoog-vermogen-aansluiting-lagedruk-buitenopstelling-1.pdf',
    how: 'browser',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '240aa24b47c09e164047be18ac6a7c1c55b307d4ac298f58f8a41317514ec8e4',
  },
  {
    id: 'fluvius-gas-connection-guide-medium-pressure-2021',
    title:
      'Fluvius connection guide for high and very high capacity gas installations on the medium-pressure network, version 14 January 2021 (network operator rule, not law)',
    url: 'https://www.fluvius.be/sites/fluvius/files/2021-01/aansluitgids-gas-hoog-en-zeer-hoog-vermogen-aansluiting-middendruk-buitenopstelling.pdf',
    how: 'browser',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'b632e0141a947b43f6185e7240bca557a0b4328e66bc5338ec384d63539b864b',
  },
  {
    id: 'eu-construction-products-regulation-2024-3110',
    title: 'Regulation (EU) 2024/3110, construction products, Dutch text as published',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:32024R3110',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17',
  },
  {
    id: 'eu-construction-products-regulation-305-2011',
    title:
      'Regulation (EU) No 305/2011, construction products, Dutch consolidated text of 29 May 2026',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02011R0305-20260529',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '631c7d034dc9a7a9682d151818f1a502a451dbde5329e8efbc352a71095a1e97',
  },
  {
    id: 'eu-reach-regulation-1907-2006',
    title: 'Regulation (EC) No 1907/2006 (REACH), Dutch consolidated text of 22 June 2026',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02006R1907-20260622',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093',
  },
  {
    id: 'eu-f-gas-regulation-2024-573',
    title:
      'Regulation (EU) 2024/573, fluorinated greenhouse gases, Dutch consolidated text of 20 February 2024',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02024R0573-20240220',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964',
  },
  {
    id: 'eu-driving-times-regulation-561-2006',
    title:
      'Regulation (EC) No 561/2006, driving times and rest periods, Dutch consolidated text of 31 December 2024',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02006R0561-20241231',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'fbbee85dffc1dea6aa651b3fb0e16d706f5d8da7b4cb6bd2c96d657ec0e3deeb',
  },
  {
    id: 'eu-tachograph-regulation-165-2014',
    title: 'Regulation (EU) No 165/2014, tachographs, Dutch consolidated text of 31 December 2024',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02014R0165-20241231',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '71abad364a26314f4ac37157a26be2278f94e38317faff4046e3ccfa84065f3b',
  },
  {
    id: 'eu-machinery-regulation-2023-1230',
    title: 'Regulation (EU) 2023/1230, machinery, Dutch consolidated text of 27 July 2026',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02023R1230-20260727',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '9863999deb477eb3c809fced86d99d1065fc6ca8387dfb51daef6ad468bbbf4d',
  },
  {
    id: 'eu-machinery-directive-2006-42',
    title: 'Directive 2006/42/EC, machinery, Dutch consolidated text of 30 May 2026',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02006L0042-20260530',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '45e812774879de2a23aaf3948981b737c0910e7fbe3a7ab1acef92872a782690',
  },
  {
    id: 'eu-ai-act-regulation-2024-1689',
    title: 'Regulation (EU) 2024/1689 (AI Act), Dutch consolidated text of 27 July 2026',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02024R1689-20260727',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f59650c113891edf41ae7073eae4e689780be4b71f90ac5e75a28656132492a0',
  },
  {
    id: 'eu-cyber-resilience-act-2024-2847',
    title:
      'Regulation (EU) 2024/2847 (Cyber Resilience Act), Dutch consolidated text of 20 November 2024',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02024R2847-20241120',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '03c920d82dad1394b519cf57a01005f70723dd5dca1a936f38dc21bed83e7d51',
  },
  {
    id: 'flemish-soil-decree-2006',
    title:
      'Flemish decree of 27 October 2006 on soil remediation and soil protection (Soil Decree), Codex Vlaanderen open data',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1015384/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc',
  },
  {
    id: 'flemish-vlarebo-2007',
    title:
      'Flemish government decree of 14 December 2007 establishing VLAREBO, Codex Vlaanderen open data',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1016744/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad',
  },
  {
    id: 'flemish-heritage-decree-2013',
    title: 'Flemish decree of 12 July 2013 on immovable heritage, Codex Vlaanderen open data',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1023317/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '794a9a95bc7fca22fd1d866acda8e8471def3e27a2454be1c5aec0f2ec1acc71',
  },
  {
    id: 'flemish-heritage-government-decree-2014',
    title:
      'Flemish government decree of 16 May 2014 executing the Immovable Heritage Decree, Codex Vlaanderen open data',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1024695/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1',
  },
  {
    id: 'eu-clp-regulation-1272-2008',
    title:
      'Regulation (EC) No 1272/2008 (CLP), Dutch consolidated text of 1 July 2026, converted to plain text (the HTML is 27 MB, mostly embedded pictograms)',
    url: 'https://publications.europa.eu/resource/cellar/e5781283-7bbe-11f1-bf5e-01aa75ed71a1.0020.03/DOC_1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'eurlex-text',
    sha256: '7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d',
  },
  {
    id: 'flemish-vlarem-ii-1995',
    title:
      'Flemish government decree of 1 June 1995 on general and sectoral environmental provisions (VLAREM II), Codex Vlaanderen open data, converted to plain text (the JSON is 19 MB)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1003794/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c',
  },
  {
    id: 'flemish-vlarem-chemical-waste-gas-decree-2025-09-12',
    title:
      'Flemish government decree of 12 September 2025 amending VLAREM II and VLAREM III title III for the BAT conclusions on waste gas treatment in the chemical sector (numac 2025008482)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/09/12/2025008482/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '294ea5af7ff5a2a87904e07d84c8bc8b6f7b1a59bf75cd4fb97ba974c720ea8d',
  },
  {
    id: 'flemish-central-heating-maintenance-decree-2006-12-08',
    title:
      'Flemish government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for buildings or domestic hot water (Gazette 27 April 2007, numac 2007035507), Codex consolidated text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1015740/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '33a9bae6faa56b1849f9e22376fcc80569bfab628b9372e97cfc6711f38b7ab3',
  },
  {
    id: 'flemish-central-heating-annex-iii-forms-gazette-2019-09-26',
    title:
      'Belgian Official Gazette of 26 September 2019, first edition: art. 221 of the Flemish government decree of 3 May 2019 amending various environment and agriculture decrees, replacing the models of annex III (cleaning certificate, combustion certificate, inspection report) of the central heating decree of 8 December 2006 (excerpt: PDF pages 192 to 196, pp. 88846 to 88850; the forms are tables whose text layer does not extract)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2019/09/26_1.pdf#page=192',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'bca0258682194bad274e8a90b1572c4e90d0bafb69483751b0718962edda365d',
    excerptOf: {
      originalSha256: 'e005f6113bddb1c20415511c9c9c22bc80227715f621148042cfed2a8080939d',
      pages: '192-196',
    },
  },
  {
    id: 'flemish-environment-agriculture-amendment-decree-2019-05-03',
    title:
      'Flemish government decree of 3 May 2019 amending various decrees on environment and agriculture (Gazette 26 September 2019, numac 2019014243), Justel text; art. 221 replaces the models of annex III of the central heating decree of 8 December 2006',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2019/05/03/2019014243/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bd0074df3945c0593f1bef80265bce6aef78f662cba3536235e556c365a163bf',
  },
  {
    id: 'flemish-vlarem-ii-1995-codex-2026-12-10',
    title:
      'VLAREM II (Flemish government decree of 1 June 1995 on general and sectoral provisions on environmental hygiene), Codex consolidated text as published on 10 December 2026, with the article versions from 11 and 12 December 2026 (a second dated copy; flemish-vlarem-ii-1995 keeps the copy the existing propositions cite)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1003794/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '2a6640cd00db94ed1ca52ad4db5d3aae7f64e6c1b4a87d458e95bece23e185e3',
  },
  {
    id: 'flemish-vlarem-ii-1995-codex-2026-12-13',
    title:
      'VLAREM II (Flemish government decree of 1 June 1995 on general and sectoral provisions on environmental hygiene), Codex consolidated text, versions in force on 13 December 2026 (a third dated copy; flemish-vlarem-ii-1995 keeps the copy the existing propositions cite)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1003794/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '7745d8da68af8f8bd71384c638e52c70af1e6f569464b6db31161e032259ceb5',
  },
  {
    id: 'flemish-vlarel-2010',
    title:
      'Flemish government decree of 19 November 2010 establishing the Flemish regulation on environmental recognitions (VLAREL, Gazette 1 February 2011, numac 2011035078), Codex consolidated text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1019973/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: 'a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f',
  },
  {
    id: 'flemish-environmental-enforcement-government-decree-2025-05-23',
    title:
      'Flemish government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Gazette 28 July 2025, numac 2025005435), Codex consolidated text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1041019/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '243711fd0d4249eca37cbc0b92cd8afdc6ceb13cf16da4cbf45776c67178a87b',
  },
  {
    id: 'flemish-dabm-decree-1995',
    title:
      'Flemish decree of 5 April 1995 containing general provisions on environmental policy (DABM, Gazette 3 June 1995, numac 1995035716), Codex consolidated text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1002838/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: 'a2208b6263bf1be44a2d42d64e6ab494da806be93749e5c7f7855600190428eb',
  },
  {
    id: 'flemish-dabm-amendment-decree-2026-07-10',
    title:
      'Flemish decree of 10 July 2026 amending the decree of 5 April 1995 (DABM) and the decree of 25 April 2014 on the environmental permit, transposing Directive (EU) 2024/1785',
    url: 'https://www.ejustice.just.fgov.be/eli/decreet/2026/07/10/2026006084/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '71ef950fe5944597fb5fc427ea245bc718aa00d5ba0501303580bbbcc5a6b6eb',
  },
  {
    id: 'social-documents-simplification-act-1951-01-26-gazette-excerpt',
    title:
      'Act of 26 January 1951 on the simplification of the documents that social legislation requires to be kept (Gazette excerpt)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/1951/01/31_1.pdf',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'a10f7ab1671baf1669100854f8ac3f7023d8ea358881b430ed8dc4f12c32e1e2',
    excerptOf: {
      originalSha256: 'a80bdff99c2fedd7acba92f953364e3be4b007c2ad76400d468c1683c28f1a18',
      pages: '14-15',
    },
  },
  {
    id: 'flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01',
    title:
      'Flemish government decree of 1 October 2026 amending VLAREM II and three other decrees to implement EU air-quality rules (Gazette 1 December 2026, numac 2026008291); its amendments to VLAREM II take effect from 11 December 2026, Codex text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1042471/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '2e85b545ac33a24b4d6c681ba9a01021047b8abdcf256e86823bb11d1c76594c',
  },
  {
    id: 'flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01',
    title:
      'Flemish government decree of 1 October 2026 amending various environmental decrees to transpose Directive (EU) 2024/1785 on industrial emissions and landfill (Gazette 20 November 2026, numac 2026008277), Codex text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1042467/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '2337a0927b6b183890e4d0abc972b219704770941667dc8a80ec20bc1f5373d0',
  },
  {
    id: 'flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12',
    title:
      'Flemish government decree of 12 September 2025 amending VLAREM II and VLAREM III for the BAT conclusions on waste-gas treatment in the chemical sector (Gazette 25 November 2025, numac 2025008482), Codex text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1041456/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '8875086c53ebab3d19f199d4e91bb51c57ada3be63f6cbfeac1a8a4f5f995c7e',
  },
  {
    id: 'vat-royal-decree-3',
    title:
      'Royal decree no. 3 of 10 December 1969 on VAT deductions, full text with arts. 6, 9 and 10 (art. 6 as in force from 20 February 2026), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/8aeb3334-8b47-40d9-9c7c-161e1bc1926b',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb',
  },
  {
    id: 'vat-code-art-48',
    title: 'VAT Code, art. 48 (revision of deductions), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/c6328e66-dd56-4eb1-b365-eeb022566d3d',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '9f73b35ce63c112db32c7a9ed41539b3558272c31e731f1030cb32d10cb3fceb',
  },
  {
    id: 'vat-code-art-49',
    title: 'VAT Code, art. 49 (royal decrees on deduction and revision), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/41093c82-a933-4a88-a6d4-c9cc3d382691',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '8bbd7643e072a5e2108ca31f75c892e4ddd2247fae0f0e6d7bc1ca73f713e477',
  },
  {
    id: 'pc124-agency-work-cao-2014-12-04',
    title:
      'PC 124 collective agreement of 4 December 2014 on the conditions and arrangements for agency work in construction (125614/CO/124), made binding by royal decree of 26 October 2015',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2014-012628.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '1b7a8aceaa9cf089e6fe5e2acecacc0efd98f660ee1262f62182c55148e27941',
  },
  {
    id: 'pc124-training-employment-cao-2021-12-16',
    title:
      "PC 124 collective agreement of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124), valid until 31 December 2022, made binding by royal decree of 7 October 2022 (Gazette 30 January 2023) per FOD WASO's agreement search, read 8 December 2026",
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2021-015187.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'SUPERSEDED',
    effectiveTo: '2022-12-31',
    ext: 'pdf',
    sha256: 'eb4572ada4759af84ea181d046ed1099ceb5fa734e5e04dcf036fb34e6a93969',
  },
  {
    id: 'brussels-lez-amendment-2026-09-17',
    title:
      'Brussels government decree of 17 September 2026 replacing the designations of Brussels Fiscality; arts. 29 and 30 amend arts. 1 and 7 of the LEZ decree of 25 January 2018',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/09/17/2026007333/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2b902014cf923ddf3e1bebc02f61dde770ae975e9d5faa28dc1685643fb18882',
  },
  {
    id: 'antwerp-lez-price-regulation-2026-2027',
    title:
      'Antwerp low-emission zone price regulation 2026-2027, approved by the council on 15 December 2025 (2025_GR_01030)',
    url: 'https://www.antwerpen.be/assets-proxy/7bfa7759-3801-4c4f-b473-23f49776a216',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '8e0adf639b7b62517d4757a601331dde96a92f82017aa8093719e3107a51e98c',
  },
  {
    id: 'ghent-lez-price-regulation-2025-12-17',
    title:
      'Ghent low-emission zone price regulation, coordinated text as amended by the council on 17 December 2025, in force 1 January 2026',
    url: 'https://apidg.gent.be/supporting/dss-public/v1/sharedfiles/3a2d603f-f5ac-4a97-9162-cbce13511e18',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'c45b921a08cddf71bff5a2aa0b5d7c4575a049d67650cb858887b823c10cfe2a',
  },
  {
    id: 'limosa-rsz-instructions-introduction',
    title: 'RSZ administrative instructions 2026/4, Limosa, general',
    url: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/obligations/obligations_nsso/limosa/introduction.html',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6ddd16e1e6d6622fcc61a26aa2169d049c32a1f5bdb278e1ec2bfc6abe63f4c6',
  },
  {
    id: 'limosa-rsz-instructions-declaration',
    title: 'RSZ administrative instructions 2026/4, Limosa, the declaration',
    url: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/obligations/obligations_nsso/limosa/declaration.html',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '95888824695cf2f53e2ef1ea8bd986e9d99976d189d19d0f14c5fad89d13c63e',
  },
  {
    id: 'limosa-rsz-instructions-belgian-client',
    title: 'RSZ administrative instructions 2026/4, Limosa, obligations of the Belgian client',
    url: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/obligations/obligations_nsso/limosa/belgianuserobligations.html',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5e1cea596228cfe51a56cdc8a5759f00ac388fade61b5a1c565c6a8a9f997ceb',
  },
  {
    id: 'limosa-rsz-instructions-exceptions',
    title: 'RSZ administrative instructions 2026/4, Limosa, exceptions',
    url: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/obligations/obligations_nsso/limosa/exceptions.html',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '607ce0ef0bcf0cf67bdf30f3fe0d8d6261da949b18108027ad737e72209f5e7d',
  },
  {
    id: 'limosa-rsvz-construction',
    title: 'RSVZ page on the Limosa declaration for self-employed people in construction',
    url: 'https://www.rsvz-inasti.fgov.be/nl/limosa-melding-bouwsector',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f4d56557cfdb3cab5c0297d04207c05340a8df8e4c73d8a59814939ab7628baf',
  },
  {
    id: 'rva-infoblad-t79-construction',
    title:
      'RVA information sheet T79 on temporary unemployment in construction, update of 16 June 2026',
    url: 'https://www.onem.be/burgers/tijdelijke-werkloosheid/aan-welke-regeling-bent-u-onderworpen-als-u-tijdelijk-werkloos-wordt-in-de-bouwsector',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a1109f126ff13c39475bf7d5389807f480bcf430130583a47fb5951aec9458d5',
  },
  {
    id: 'rva-infoblad-e29-construction-bad-weather',
    title:
      'RVA information sheet E29 on temporary unemployment for bad weather in construction, update of 16 June 2026',
    url: 'https://www.onem.be/werkgevers/tijdelijke-werkloosheid/tijdelijke-werkloosheid---bouwsector---slecht-weer',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '69736276a9df80a5be686cc240df96921a44b21351af9cf2d311723853927ed2',
  },
  {
    id: 'rva-infoblad-e21-construction-economic',
    title:
      'RVA information sheet E21 on temporary unemployment for economic reasons in construction, update of 18 March 2025',
    url: 'https://www.onem.be/werkgevers/tijdelijke-werkloosheid/tijdelijke-werkloosheid---bouwsector',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '23d57823be74b63700322bec99299854c908ee0e8170541bf1ee9d5fb318d3bf',
  },
  {
    id: 'rva-infoblad-t71-control-card',
    title: 'RVA information sheet T71 on the electronic control card eC3.2, update of 1 July 2026',
    url: 'https://www.onem.be/burgers/tijdelijke-werkloosheid/de-elektronische-controlekaart-ec3.2',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b5663c7ca581925c7dc3afc54962e07ff6423b72f219e26fbdc84067e168cddb',
  },
  {
    id: 'rva-infoblad-e74-control-card-employer',
    title:
      'RVA information sheet E74 on the electronic control card eC3.2 for employers, update of 1 July 2026',
    url: 'https://www.onem.be/werkgevers/tijdelijke-werkloosheid/tijdelijke-werkloosheid---de-elektronische-controlekaart-ec3.2',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f1335b98694f4b9f368ec8be2255475ee96099ad99d0633491de22912d01951e',
  },
  {
    id: 'rva-communications-royal-decree-2011',
    title:
      'Royal decree of 14 November 2011 implementing arts. 49, 50 and 51 of the Act of 3 July 1978 as regards communications to the RVA, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2011/11/14/2011205647/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3bb1b331b68dea4a3ae9d4624ef11f53720a77235e1481b92a3d6c0640e13b61',
  },
  {
    id: 'pc124-economic-unemployment-royal-decree-2010',
    title:
      'Royal decree of 30 July 2010 on temporary unemployment for economic reasons of workers in the PC 124 construction sector, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2010/07/30/2010203718/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '81b58ca72bb6b9c3ca300996c5d42fa57f08fb63ecb7946c4c2230d8ae4643c8',
  },
  {
    id: 'absences-resumption-royal-decree-1999',
    title:
      'Royal decree of 3 May 1999 listing absences treated as a resumption of full-time work, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1999/05/03/1999012339/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5fb774c7c48c1e03ffdbf2505acf989af3d8e52b49c50aa78ca4b9ea097d17b4',
  },
  {
    id: 'pc124-economic-unemployment-conditions-royal-decree-1999',
    title:
      'Royal decree of 3 May 1999 on the conditions for economic unemployment in the PC 124 construction sector, temporary, expired on 1 June 2000 (history only)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1999/05/03/1999012342/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'SUPERSEDED',
    effectiveFrom: '1999-06-01',
    effectiveTo: '2000-05-31',
    ext: 'html',
    sha256: '688d30c7cd3ed3868395a060742cb33b841d8a1feb7b2998fe2fca440558e0a0',
  },
  {
    id: 'unemployment-ministerial-decree-1991',
    title:
      'Ministerial decree of 26 November 1991 laying down the implementing rules of the unemployment rules, including the control card, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1991/11/26/1992013272/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122',
  },
  {
    id: 'privacy-act-2018',
    title:
      'Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2018/07/30/2018040581/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8d78c188cfab49accb7a800d35ea83b49b6d5ebb485603e92e9f26adc442f322',
  },
  {
    id: 'national-register-act-1983',
    title: 'Act of 8 August 1983 organising a National Register of natural persons, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1983/08/08/1984021127/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '876f6ccc8af19e80eda1c6d06bfe1189bee9fede3be6d2159dacbf36385879aa',
  },
  {
    id: 'act-2025-12-18-various-tax',
    title:
      'Act of 18 December 2025 containing various provisions (retention back to seven years: arts. 91, 92, 96, 97 and 101), as published',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2025/12/18/2025009647/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f',
  },
  {
    id: 'arei-amendment-royal-decree-2026-07-20',
    title:
      'Royal decree of 20 July 2026 amending the royal decree of 8 September 2019 on electrical installations (AREI, Book 3 chapter 7.1)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/07/20/2026005788/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '0ff9feb49eb75c471dbd103d302d4e59c35243629368d6266817e6174fe3fa62',
  },
  {
    id: 'arei-amendment-royal-decree-2026-07-20-gazette',
    title:
      'Royal decree of 20 July 2026 amending Book 3 chapter 7.1 of the electrical installations rules (AREI), Dutch and French, as published in the Belgian Official Gazette of 10 August 2026 with the tables that Justel leaves out (excerpt: PDF pages 13 to 26 of a copy of the issue hosted by Unia)',
    url: 'https://www.unia.be/files/Publicatie-BS-SWP-Dts-10.08.26-p.174.pdf#page=13',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'SECONDARY_SOURCE',
    excerptOf: {
      originalSha256: '4d8aeaa01b7ce9b1541662acbcfb9d5243fa2d86b1c4424949b964404a0044d6',
      pages: '13-26',
    },
    ext: 'pdf',
    sha256: '4097dbe280f487a4a7c5535ed40e7bc191ef2776c8b0af949ff34e455de8fe8c',
  },
  {
    id: 'arei-amendment-royal-decree-2026-08-13',
    title:
      'Royal decree of 13 August 2026 amending the royal decree of 8 September 2019 on electrical installations (AREI, Book 1 parts 4 and 6)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/08/13/2026006432/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '448afc5abdd6b524c0132ce0c241adb1961776913db8570d1bff32bfeda9c2af',
  },
  {
    id: 'gas-safety-royal-decree-1971',
    title:
      'Royal decree of 28 June 1971 on safety measures for the distribution of gas through pipes, consolidated to 16 July 2026: all articles shown repealed by a Flemish government decree of 29 May 2026 from 26 July 2026',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1971/06/28/1971062803/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7bb802df263082c7985b203fd58e81c28b78907ad3a05d40f6d1999dcd91120d',
  },
  {
    id: 'e-invoicing-royal-decree-2025-07-08',
    title:
      'Royal decree of 8 July 2025 amending royal decrees nos. 1, 8 and 44 on structured electronic invoicing (Peppol BIS over Peppol, royal decree no. 1, art. 13ter; fine for lacking the means)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/07/08/2025005169/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd8232483ab8910f9db367b4cb71afe91f7149aea9b2edbe7af2101366a79b130',
  },
  {
    id: 'pc124-public-holidays-replacement-binding-2026-09-07',
    title:
      'Royal decree of 7 September 2026 making binding the PC 124 decision of 2 July 2026 on replacing public holidays in 2027-2028 (annex with the dates not in the copy)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/09/07/2026202043/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5e1ee005be3d16b787a515c8119a8253df6d5a3c665b7cc337c8958a964ce7aa',
  },
  {
    id: 'brussels-lez-decree-2018-consolidated-2026-11',
    title:
      'Brussels government decree of 25 January 2018 on the low-emission zone, later copy, still consolidated to 9 July 2026 (lists the decree of 17 September 2026 without working it in)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2018/01/25/2018030279/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'dd566fbdbf6d393a0998ce9aafb996005cd044c03428aefefdaef56f46d42dba',
  },
  {
    id: 'pc124-agency-work-binding-2015-10-26',
    title:
      'Royal decree of 26 October 2015 making binding the PC 124 agreement of 4 December 2014 on agency work in construction',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2015-11-24&numac=2015204214',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3489cac67ed7e17fd3bbfd997a5a94ed6d71d92159806ccf90c5fbc0829d025a',
  },
  {
    id: 'cao-deposit-notice-2022-08-05',
    title:
      'Gazette notice of 5 August 2022 on deposited collective agreements (Act of 5 December 1968, art. 25), includes PC 124 agreements of 12 May 2022',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2022-08-05&numac=2022204504',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '58c7612759042baf84dba5cebae04f6452b96518c7b22e58a15d2fb68836edba',
  },
  {
    id: 'cao-deposit-notice-2023-12-15',
    title:
      'Gazette notice of 15 December 2023 on deposited collective agreements (Act of 5 December 1968, art. 25), includes the PC 124 agreement of 14 September 2023',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2023-12-15&numac=2023205951',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c499593c2986f703f94f175e5ccbc38b05997362628f17eb6ad49cfc6879e484',
  },
  {
    id: 'cao-deposit-notice-2026-04-23',
    title:
      'Gazette notice of 23 April 2026 on deposited collective agreements (Act of 5 December 1968, art. 25), includes PC 124 agreements of 19 March 2026',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-04-23&numac=2026201144',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '40bfb53339ccc423d130853b0f6404714603611f81864653e299e838337b4990',
  },
  {
    id: 'cao-deposit-notice-2026-08-17',
    title:
      'Gazette notice of 17 August 2026 on deposited collective agreements (Act of 5 December 1968, art. 25), includes PC 124 agreements of 2 July 2026',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-08-17&numac=2026202088',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'da639d09f1c9a10abb976cea87e5c225528da42c875719f4730be466d6220327',
  },
  {
    id: 'pc124-cao-2023-06-26-training-employment',
    title:
      'PC 124 collective agreement of 26 June 2023 on the organisation of training and employment schemes (181689/CO/124), first 2023 to 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026, except the open-ended individual training right (arts. 17 and 18); binding royal decree of 12 August 2024 not in the copy',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-011883.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '6efd83702ffddf84169be63ba7bcacec3cc5a72a23b91f737848cac46aefaed0',
  },
  {
    id: 'pc124-cao-2014-12-04-constructiv-information',
    title:
      'PC 124 collective agreement of 4 December 2014 on the duty to inform Constructiv (125599/CO/124), with the copy of the declaration of works on site (art. 4); binding royal decree of 2 July 2015 not in the copy',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2014-012630.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '01d349ac8e2071a1b11f69c9f00f41c25840b7d4943d51bcec6663dfb6902b33',
  },
  {
    id: 'nar-cao-164-bicycle',
    title:
      'National Labour Council collective agreement no. 164 of 24 January 2023 on the employer contribution to cycling between home and work',
    url: 'https://cnt-nar.be/sites/default/files/documents/nl/cao-164.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '2b3f225b9399c3dba2fe4e9869fda527c98b4a451ef8b1136436c50d07c0f19a',
  },
  {
    id: 'nar-cao-46-night-work',
    title:
      'National Labour Council collective agreement no. 46 of 23 March 1990 on accompanying measures for shift work with night performances and other forms of work with night performances, as amended by agreements nos. 46 sexies and 46 septies of 1995, coordinated text of 17 December 2019; superseded by the coordinated text of 30 May 2023 (`nar-cao-46-night-work-coordinated`), which adds the indexation coefficients of agreements nos. 46/25 (2021) and 46/26 (2022); the binding royal decree is `nar-cao-46-binding-gazette-1990-06-13`',
    url: 'https://cnt-nar.be/sites/default/files/documents/CAO-COORD/cao-046.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'SUPERSEDED',
    ext: 'pdf',
    sha256: '21a35e1dad7ff536468c15475f07d57a78e4b72e528c6a9126cea5526e15228a',
  },
  {
    id: 'chamber-doc-56-0743-009',
    title:
      'Chamber document DOC 56 0743/009 of 10 July 2026, the Book 7 bill as adopted in second reading by the Justice committee (parliamentary document, not law)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/0743/56K0743009.pdf',
    how: 'fetch',
    authority: 'PARLIAMENTARY',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '6377b5743d795f78d84563b42ea09ebf7e53f7c2bc97f08c3cec8d2b54b760ea',
  },
  {
    id: 'dpa-dpia-list-2019',
    title:
      'Data Protection Authority decision 01/2019 of 16 January 2019 with the list of processing that requires a DPIA (authority decision, binding for listed processing under GDPR art. 35(4))',
    url: 'https://www.dataprotectionauthority.be/publications/beslissing-nr.-01-2019-van-16-januari-2019.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'e66a530513dc138e28dfdb83b53fc295bbf3a1a7900481cead810904b4da9af0',
  },
  {
    id: 'rsz-client-report-about',
    title:
      'RSZ page on the reporting duty of clients for posted workers and self-employed people in risk sectors, citing no article (guidance, not law)',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/meldingsplicht/about.htm',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b01c5b15a7fe48801a74852ac394209b7cc01cd4b0c1c9c2377f49ead4530a9a',
  },
  {
    id: 'rsz-client-report-who',
    title:
      'RSZ page on whom the client must report, including self-employed people in risk sectors (guidance, not law)',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/meldingsplicht/wie_melden.htm',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5778a1c93f5836c9f2b6010541b72526385d7927605d6d38c94ebef3dadfe096',
  },
  {
    id: 'vsi-reporting-desk',
    title:
      'Flemish Social Inspection reporting desk for breaches of Flemish work and social economy measures, a general complaint form (web page, not law)',
    url: 'https://www.vlaanderen.be/departement-wewis-werk-sociale-economie/meldpunt-van-de-vlaamse-sociale-inspectie-voor-inbreuken-in-het-kader-van-werk-en-sociale-economie/meldpunt-voor-inbreuken-op-de-toepassing-of-uitvoering-van-vlaamse-maatregelen-in-het-kader-van-werk-sociale-economie',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8655e4a32762886beeb27293a91af8fdc46768e3a3014722356e62f165f2c222',
  },
  {
    id: 'pc124-wage-scales-cao-binding-2015-04-10',
    title:
      'Royal decree of 10 April 2015 making binding the PC 124 agreement of 12 June 2014 on sectoral wage scales',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2015-05-06&numac=2015012048',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2045d6f89dc0678c3b254adb3ffe5b73e57efdb2d03bb2caace2a4d2baccc869',
  },
  {
    id: 'pc124-wage-scales-cao-binding-2016-12-12',
    title:
      'Royal decree of 12 December 2016 making binding the PC 124 agreement of 10 December 2015 amending the wage-scale agreement of 12 June 2014',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2017-01-25&numac=2016012213',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2c381f1df190af45c99ea0c5b167bad529e9697954393d8d99dbba3769364b96',
  },
  {
    id: 'pc124-wage-scales-cao-binding-2018-01-31',
    title:
      'Royal decree of 31 January 2018 making binding the PC 124 agreement of 29 June 2017 amending the wage-scale agreement of 12 June 2014',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2018-02-23&numac=2017031848',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '735312d8888970a69e330814073f95876662ade7003b726003e4dd05f0e9eae4',
  },
  {
    id: 'pc124-wage-scales-cao-binding-2019-12-03',
    title:
      'Royal decree of 3 December 2019 making binding the PC 124 agreement of 9 July 2019 amending the wage-scale agreement of 12 June 2014',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2019-12-19&numac=2019014943',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '0b62d31c31b32d166daf9389f39193c926decc0bdb12848b5f16d0fb9f6bce48',
  },
  {
    id: 'pc124-wage-scales-cao-binding-2022-06-26',
    title:
      'Royal decree of 26 June 2022 making binding the PC 124 agreement of 1 December 2021 amending the wage-scale agreement of 12 June 2014',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2022-11-23&numac=2022041493',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5505c5da43463e5e2ad01e82dc25778220edbc68257731857ccabf9270fff009',
  },
  {
    id: 'pc124-wage-scales-cao-binding-2024-01-08',
    title:
      'Royal decree of 8 January 2024 making binding the PC 124 agreement of 26 June 2023 amending the wage-scale agreement of 12 June 2014',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2024-01-29&numac=2023206655',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7e385d48c2c23f1e7450aa86304fa6e0b1ff71a577efa9e10c18dc6e69ad90f1',
  },
  {
    id: 'pc124-conditions-cao-2011-binding-2012-09-20-a',
    title:
      'Royal decree of 20 September 2012 making binding the PC 124 agreement of 13 October 2011 on working conditions',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2012-10-11&numac=2012012040',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '63bc29bc8b5cfdb44a47a3eb307779ad1e0b002791d21ba3c1b490d3dc088d24',
  },
  {
    id: 'pc124-conditions-cao-2011-binding-2012-09-20-b',
    title:
      'Royal decree of 20 September 2012 making binding the PC 124 agreement of 13 October 2011 on working conditions for 2009-2010 (expired 31 December 2010; not the 2011 agreement in force)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2012-10-16&numac=2012012039',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'SUPERSEDED',
    effectiveFrom: '2009-01-01',
    effectiveTo: '2010-12-31',
    ext: 'html',
    sha256: '28c3335d1b9277d628893e6ea8e2a96423078656bb74ea134ba3f2043ebc7407',
  },
  {
    id: 'pc124-travel-cao-2019-binding-2020-09-06',
    title:
      'Royal decree of 6 September 2020 making binding the PC 124 agreement of 30 September 2019 on travel cost allowances',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2020-10-07&numac=2020042670',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '344cdc957b19f9814aeeab96bea9d505d968318695cbcd70b172cf65c39ab7ce',
  },
  {
    id: 'vcro-codex',
    title:
      'Vlaamse Codex Ruimtelijke Ordening of 15 May 2009 (VCRO), Codex Vlaanderen consolidated text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1018245/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'ef1c1d246bbc742ccc7fc1802badf01ec60f92899287f8c6da1ce385842d87ad',
  },
  {
    id: 'flemish-enforcement-framework-decree-2023-codex',
    title: 'Kaderdecreet Vlaamse Handhaving of 14 July 2023, Codex Vlaanderen consolidated text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1038742/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '014894f16f31b55916b7d62a13583b363dc24d380a63a81a6bda8f42f9d103b9',
  },
  {
    id: 'flemish-enforcement-second-implementation-decree-2026',
    title:
      'Flemish decree of 5 June 2026 amending various decrees for the second general implementation of the Kaderdecreet Vlaamse Handhaving',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1042078/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '0ae68595297a6fa1dffd3d73503339af7b7668e5eccaf899d02e7ffa5330176f',
  },
  {
    id: 'klip-delegation-decree-2014',
    title:
      'Flemish government decree of 6 June 2014 on delegation for approving IMKL and PMKL and entry into force of the KLIP amendment of 17 January 2014',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1024635/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '5cb980562b07b2413b865b681b75499572abacfe87ccaef60b8568208244c493',
  },
  {
    id: 'klip-fee-decree-2017',
    title: 'Flemish government decree of 8 September 2017 on the fee for a KLIP plan request',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1028673/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'b24141dcf5df2264dad7c3b3df1bac88e2546c225ffd5b8297a6f9957a5a1e92',
  },
  {
    id: 'klip-imkl-ministerial-decree-2025',
    title: 'Ministerial decree of 7 November 2025 approving version 3.0 of IMKL and PMKL',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1041541/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '7cdb5f03cbd4bd74dd55dea5b3113f2bee8f9993ee86fccc169fc159cf90c3d6',
  },
  {
    id: 'klip-gigabit-decree-2026',
    title:
      'Flemish decree of 3 July 2026 implementing Regulation (EU) 2024/1309 (gigabit infrastructure), amending the KLIP decree',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1042183/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '2421ed0364c620a0cdbcc31dd1ff2568629aa899f220a8032c7817b00bf18cbc',
  },
  {
    id: 'flemish-traffic-regulation-2024',
    title:
      'Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation, in force 1 June 2027, Codex Vlaanderen',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1040219/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'FUTURE_EFFECTIVE',
    effectiveFrom: '2027-06-01',
    ext: 'json',
    sha256: '114b3ee90b2c58fee5ef43f1943240b07067f8d89b52340b26f65c68fde373b7',
  },
  {
    id: 'walloon-public-road-code-decree-2025',
    title:
      'Walloon government decree of 17 July 2025 on the regionalised rules of the code of the public road, in force 1 June 2027, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/07/17/2025006266/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'FUTURE_EFFECTIVE',
    effectiveFrom: '2027-06-01',
    ext: 'html',
    sha256: '102d8a69fab43935fe004b7ce7b81b7b9010da5bc8fe197c6f984eb1e9b55c6a',
  },
  {
    id: 'walloon-exceptional-vehicles-decree-2024',
    title:
      'Walloon government decree of 21 March 2024 on exceptional vehicles and transport authorisations, in force 1 March 2024, repealing most of the 2010 royal decree in Wallonia only, Wallex',
    url: 'https://wallex.wallonie.be/contents/acts/106/106334.html',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bfac8600d32eac6369465a047e575c293add7801e64e85010b62a9c37ed9c8fe',
  },
  {
    id: 'walloon-premiums-amendment-decree-2026-09-24',
    title:
      'Walloon government decree of 24 September 2026 repairing the transitional rules of the premium decree of 31 March 2025, with effect from 14 February 2025 (not the new premium regime)',
    url: 'https://wallex.wallonie.be/eli/arrete/2026/09/24/2026007080',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '1c027335b20057d1d679a2b9b9e52df2100b5f9bb85f02c3dd6ccacb2d0add1c',
  },
  {
    id: 'walloon-premiums-ministerial-decree-2026-09-24',
    title:
      'Walloon ministerial decree of 24 September 2026 amending the ministerial premium decree of 31 March 2025, with effect from 14 February 2025',
    url: 'https://wallex.wallonie.be/eli/arrete/2026/09/24/2026007079',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '143241920d92ffcc3276b8adc39d622f2c8630d0a18246abc40addf4f01c0bb3',
  },
  {
    id: 'ghent-infrastructure-works-regulation-2021',
    title:
      'Ghent regulation on infrastructure and utility works (NINF), approved by the council on 25 January 2021',
    url: 'https://apidg.gent.be/supporting/dss-public/v1/sharedfiles/ec1bd626-5057-4700-9c1f-4ced820542e7',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '907f63f1875181e793c466da00a364bd9b739b8ace63bda0682ba6cb7bc321d2',
  },
  {
    id: 'ghent-public-road-occupation-police-regulation',
    title:
      'Ghent police regulation on private occupation of the public road (chapter 6), as amended up to 20 December 2021',
    url: 'https://apidg.gent.be/supporting/dss-public/v1/sharedfiles/7943bc08-1059-4569-8459-c958e6f959d4',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'ff8505b68e1d4700450494f0a87005e1bc03c875a0dd7db5b1e90f2eb94e0063',
  },
  {
    id: 'ghent-parking-annual-permit-regulation-2018',
    title:
      'Ghent regulation of 19 November 2018 on annual authorisations to reserve parking places for containers and removal lifts',
    url: 'https://apidg.gent.be/supporting/dss-public/v1/sharedfiles/ad694056-f1a7-4346-ad45-5567f317dfec',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'a7c88563c72cdc4f00bcfe51721d86a07d94928e33404202c260fcee0f470766',
  },
  {
    id: 'ores-gas-meter-location-g02',
    title:
      'ORES sheet G-02 on preparing the indoor gas meter location, version 06 of 30 July 2021 (not law)',
    url: 'https://media.ores.be/ores-cms/ct3g2drw/g-02-fr.pdf',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '74cee3a4b91233240e86358ad7a0770135aff46b975ac5aa99069d5e8c14fa8c',
  },
  {
    id: 'ores-gas-meter-room-g04',
    title:
      'ORES sheet G-04 on preparing a technical room for 10 or more gas meters, version 07 of November 2021 (not law)',
    url: 'https://media.ores.be/ores-cms/togaejao/g-04-fr.pdf',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '63b4f71ded30fb7e64ec5d0519b2268712a3a93572aec12e279b9efc043f4874',
  },
  {
    id: 'ores-gas-connection-regulation-2014',
    title:
      'ORES gas connection regulation below 250 m3 per hour, approved by CWaPE on 24 April 2014 with erratum of 16 May 2014 (operator conditions, not law)',
    url: 'https://media.ores.be/ores-cms/jxdngylp/r%C3%A8glement-de-raccordement-gaz-basse-pression-24042014-erratum-16052014.pdf',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '6dceb5d87eb5e1a57986a80ae5d7bdd26891434d61b58eb199d0bd858edd557b',
  },
  {
    id: 'sibelga-gas-technical-regulation-proposal-2024',
    title:
      'Sibelga proposal of 2024 to amend the Brussels gas distribution technical regulation, published by Brugel (proposal, not the text in force; no installer rules)',
    url: 'https://odoo-brubox.acsone.eu/publication/document/notype/2024/fr/Reglement-technique-Gaz.pdf',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'RELATED_DOCUMENT_FOUND',
    ext: 'pdf',
    sha256: 'dac9a24576589702985e545097a34d6a9a05aec975e5b64bd283f0023a877d06',
  },
  {
    id: 'eu-regulation-2017-1151',
    title:
      'Regulation (EU) 2017/1151 on light vehicle emissions type approval (Euro 6b to 6e-bis-FCM), consolidated Dutch text of 13 August 2026',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:02017R1151-20260813',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '449acb234d66de5e6954e56eba87bed5d24d14118685513c7bbf3a790fca6586',
  },
  {
    id: 'normal-wage-bad-weather-royal-decree-1999-05-03',
    title:
      'Royal decree of 3 May 1999 determining the normal wage for art. 50, last paragraph, of the Employment Contracts Act (bad weather)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1999/05/03/1999012344/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b544e1c6aaef146267d7200022002300be5ada4358d273c6521b477db5eaad6b',
  },
  {
    id: 'pc124-economic-unemployment-notice-royal-decree-2011-03-13',
    title:
      'Royal decree of 13 March 2011 obliging PC 124 employers to notify the RVA of the first day of an art. 51 suspension, original Gazette text (repealed from 1 October 2012)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2011-03-28&numac=2011200610',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'SUPERSEDED',
    ext: 'html',
    sha256: '9e873e07b3e8d5d759a960de589e8f3ba5ae31675a6cbf8efc6bb16d43a4de96',
  },
  {
    id: 'gas-safety-royal-decree-1971-archived',
    title:
      'Royal decree of 28 June 1971 on safety measures for the distribution of gas through pipes, Justel archived version 001 (text before the Flemish repeal of 2026)',
    url: 'https://www.ejustice.just.fgov.be/cgi_loi/article.pl?language=nl&arch=001&lg_txt=n&type=&sort=&numac_search=1971062803&cn_search=1971062830&caller=eli&&view_numac=1971062830nl',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '32143480cce50135a2155727ffc1124eff472b2e985a4e0a38fc3480dfbdca96',
  },
  {
    id: 'flemish-natural-gas-distribution-safety-decree-2026-05-29',
    title:
      'Flemish government decree of 29 May 2026 on safety measures for natural gas distribution installations and works near them, in force 26 July 2026',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/05/29/2026005281/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c9692fa8392962bddc1b25c6e2217867bb6b40c3938a3feef67053d15abb6b53',
  },
  {
    id: 'vat-royal-decree-1-art-5',
    title: 'VAT royal decree no. 1, art. 5, what an invoice must state, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/6caaf396-a760-4faa-8046-bb6940e67b91',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'b5fc15cc27c766cc9daea9f97bd2851c92b2f4c441166f8f30f447fce42f8d48',
  },
  {
    id: 'vat-royal-decree-44-annex-section-2-rubric-1',
    title:
      'VAT royal decree no. 44, annex, section 2, rubric I, fines for invoices (points A, B and C), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/7c905590-ec02-43a4-bdf0-8400033a43e9',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '39e796049dfa3b918e5cb57cc970fd5f88c39eeaf711248dae3d3af55f248853',
  },
  {
    id: 'vat-royal-decree-8-art-1',
    title:
      'VAT royal decree no. 8, art. 1, rounding of VAT, with the paragraph for structured electronic invoices, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/3c0f78ce-b3cb-45dd-a402-ddf0f21ac2a5',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '5a6f0df34a1faaa68fb7b564c9f029bd9eaa4e6fffa0b868eba710b504c5194c',
  },
  {
    id: 'vat-royal-decree-2025-12-17',
    title:
      'Royal decree of 17 December 2025 amending VAT royal decrees nos. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 and 59',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/12/17/2025009888/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '84a7a2415e449d50a6e6f20f241c1b895b1ae617258fc4355fdd87e2f6806f32',
  },
  {
    id: 'vat-circular-2026-c-65',
    title:
      'Circular 2026/C/65 on the royal decree of 17 December 2025 amending VAT royal decrees (not law)',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/31214cc6-26d3-4c84-b617-f9e4664c82ea',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '4443bee6de1edf32df24da6cbec5789e9fbb33df9020c78f660e8ba3a5ce4230',
  },
  {
    id: 'nar-cao-81-online-communication-monitoring',
    title:
      'National Labour Council collective agreement no. 81 of 26 April 2002 on monitoring electronic online communication data, coordinated text',
    url: 'https://cnt-nar.be/sites/default/files/documents/CAO-COORD/cao-081.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '12f78b1def1d03ba11c20c262b4617b2b182cbd8228aa79bcc912c35d07a55ad',
  },
  {
    id: 'nar-cao-109-dismissal-reasons',
    title:
      'National Labour Council collective agreement no. 109 of 12 February 2014 on the reasons for dismissal, coordinated text',
    url: 'https://cnt-nar.be/sites/default/files/documents/CAO-COORD/cao-109.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'efe86e6e54d9baa2240445da081946a5d5e10343dd7106873681df6a5e2f5db2',
  },
  {
    id: 'nar-cao-98-eco-cheques-coordinated',
    title:
      'National Labour Council collective agreement no. 98 of 20 February 2009 on eco-cheques, coordinated text up to no. 98/11 of 15 July 2025 (does not include no. 98/12 of 24 February 2026)',
    url: 'https://cnt-nar.be/sites/default/files/documents/nl/Cao%20nr.%2098%20%28Geco%C3%B6rdineerde%20versie%29.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'c1f3e7723e7e80dc937b9e7468fc66db7f6e8a013320dd5b9d7f5932ca520a42',
  },
  {
    id: 'crb-advice-2009-251-overtime',
    title:
      "Central Economic Council (CRB/CCE) advice no. 1.671, doc. CRB 2009-251 DEF, on the tax relief for overtime; footnote 3 names the royal decree of 3 June 2007 and arts. 63/19 and 95/1 of the royal decree implementing the Income Tax Code; an advisory body's advice, not law",
    url: 'https://ccecrb.fgov.be/dpics/fichiers/nl/doc09-251.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '755cd79eb91aeef69dea62677ece1edf2c77dc90ee318521a55b1f2481188bd5',
  },
  {
    id: 'labour-relations-commission-annual-report-2023',
    title:
      "Administrative Commission for the regulation of the labour relationship, annual report 2023, Dutch (excerpt: PDF pages 45 and 46, its reproduction of the royal decree of 7 June 2013 implementing art. 337/2, § 3 of the Programme Act (I) of 27 December 2006 for certain immovable works); the rest of the report, which reproduces appointment decrees naming the Commission's members, is not kept (ADR 0055); a reproduction, not the Gazette text",
    url: 'https://commissiearbeidsrelaties.belgium.be/docs/rapport-2023-nl.pdf',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '8d116aafbec19d2bbab34a093985ca89bd0c83616c26e141568499a5705c3407',
    excerptOf: {
      originalSha256: '1e87bd29730bfe3cf27f216b2f86d1574e9bca2b49ef03b851a93d80cc67b65e',
      pages: '45-46',
    },
  },
  {
    id: 'nar-cao-68-camera-surveillance',
    title:
      'National Labour Council collective agreement no. 68 of 16 June 1998 on camera surveillance at the workplace, coordinated text',
    url: 'https://cnt-nar.be/sites/default/files/documents/CAO-COORD/cao-068.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'fc91e6246d0ae7c656a9fdb4683792a3d4e110dec2b805ea4cd98af428016a9e',
  },
  {
    id: 'crossroads-bank-act-1990',
    title:
      'Act of 15 January 1990 on the Crossroads Bank for Social Security, Justel consolidated text (art. 8: national register and BIS numbers)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1990/01/15/1990022014/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '1455511700a7970f48596cac48cc82b9cdd816289dacb924184e63fc37b6b253',
  },
  {
    id: 'pc124-public-holidays-replacement-2027-2028-gazette',
    title:
      'Royal decree of 7 September 2026 making binding the PC 124 decision of 2 July 2026 on replacing public holidays in 2027-2028, Gazette text with the annex',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-09-14&numac=2026202043',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'fd13caed849f7f646c6c1fad44180a7f3987d71e79729a172ac7f920ab332df7',
  },
  {
    id: 'pc124-deposit-notice-2026-04-01',
    title:
      'Gazette notice of 1 April 2026 on deposited collective agreements, incl. PC 124 travel agreement 198496 (notice, not law in itself)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-04-01&numac=2026200879',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '971325367c733e0212cfa26f91719f9650ee479a0fa32346a0f16e9c925e5e22',
  },
  {
    id: 'pc124-extension-cao-2025-07-03-binding-2026-01-11',
    title:
      'Royal decree of 11 January 2026 making binding the PC 124 agreement of 3 July 2025 extending agreements of the 2023-2024 sector deal to end 2025, incl. training agreement 181689',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-01-23&numac=2025202474',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '101f0a452e1fd7354e086ef59932fc476b5b7d244ac4dea7ea35b348e9d04723',
  },
  {
    id: 'pc124-extension-cao-2025-12-11-binding-2026-03-30',
    title:
      'Royal decree of 30 March 2026 making binding the PC 124 agreement of 11 December 2025 extending agreements of the 2023-2024 sector deal to 31 March 2026, incl. training agreement 181689',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-04-20&numac=2026200825',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'af8c17d369ce9a0bbf9697e3fabc85f593794c4b134a2e954007b6f992d3f9eb',
  },
  {
    id: 'pc124-training-extension-cao-2026-02-05-binding-2026-08-27',
    title:
      'Royal decree of 27 August 2026 making binding the PC 124 agreement of 5 February 2026 amending and extending the training and employment agreements to 31 December 2026',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-09-21&numac=2026201855',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3e53597a502caa627de9ba6a4e763945bdd237f76057f24909e2020b3bf1edbd',
  },
  {
    id: 'wellbeing-codex-simplification-royal-decree-2024-05-12',
    title:
      'Royal decree of 12 May 2024 on administrative simplification and updating of various provisions of the well-being at work Codex',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/05/12/2024202318/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bdc5af3880e3d3412415e78a6f9eae0fe0f4d6bfcdce9aae00352a0cdd0c7e28',
  },
  {
    id: 'night-work-royal-decree-1998-04-16',
    title:
      'Royal decree of 16 April 1998 executing the Night Work Act of 17 February 1997 (Labour Act art. 38, paragraphs 3 and 4)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1998/04/16/1998012225/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '664efc96e4d3c1aa58d2f4790a030eab19528d21d3782be06c7a0e9bb2b4fbf1',
  },
  {
    id: 'flemish-social-supervision-amendment-decree-2023-10-27',
    title:
      'Flemish decree of 27 October 2023 amending the Foreign Workers Act of 30 April 1999, the social law supervision decree of 30 April 2004 and other decrees',
    url: 'https://www.ejustice.just.fgov.be/eli/decreet/2023/10/27/2023047351/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2fa760e1b1d3c1cd3e244bd98d24ee6b2c32d4681bdd5571a4d5f5cb9e14211b',
  },
  {
    id: 'walloon-road-supervision-signalling-decree-2007-12-19',
    title:
      'Walloon decree of 19 December 2007 on approval supervision of supplementary road regulations, with art. 10 on signalling obstructions and works, Dutch translation',
    url: 'https://www.ejustice.just.fgov.be/eli/decreet/2007/12/19/2008200085/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c9f060677c8dc97f3eaba756bb8abd23ace6198f7dc83099c3a61a9dfcbd311a',
  },
  {
    id: 'walloon-road-safety-fines-decree-2019-04-04',
    title:
      'Walloon decree of 4 April 2019 on administrative fines for road safety, Dutch translation',
    url: 'https://www.ejustice.just.fgov.be/eli/decreet/2019/04/04/2019203621/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f26d9759e782b405c727a810c81f524b54a332accc433f01a9bc79dd9b8df608',
  },
  {
    id: 'flemish-notification-acts-decree-2010-07-16',
    title:
      'Flemish government decree of 16 July 2010 on acts subject to notification under the Flemish Spatial Planning Code',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2010/07/16/2010035576/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4d3fe1ebea66823568c07efdf2d1af1fe3a1b996a360f6eecdd9b7e0527143b9',
  },
  {
    id: 'flemish-permit-free-acts-decree-2010-07-16',
    title:
      'Flemish government decree of 16 July 2010 on urban planning acts that need no environmental permit',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2010/07/16/2010035645/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6a35a78aaa9341d0ed053abfaf21d83cd851478e198a675b40a67f480a9db688',
  },
  {
    id: 'flemish-single-desk-premiums-decree-2022-02-04',
    title:
      'Flemish government decree of 4 February 2022 setting up a single desk for certain housing and energy premiums',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2022/02/04/2022020665/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '45e5fcbea196fb32ebf81778849327194cc624bbb96465dd22c3c6557c9ada0b',
  },
  {
    id: 'flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26',
    title:
      'Flemish ministerial decree of 26 June 2025 on detailed rules and technical requirements of Energy Decree arts. 6.4.1/1 to 6.4.1/5/1, Gazette text',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2025-06-30&numac=2025004902',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'SUPERSEDED',
    effectiveFrom: '2025-07-01',
    effectiveTo: '2026-02-28',
    ext: 'html',
    sha256: 'c4f09bd43101f68448dd6bb3b3647fabfb3453dbbf7eaa5c22a42ec651413eef',
  },
  {
    id: 'pc124-cao-2014-06-12-worker-categories',
    title: 'PC 124 collective agreement of 12 June 2014 on worker categories',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2014-008253.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'ae1b5c72407e9764c715ef6fe0dbcd22a87a844a045e3a28b308795af77d21ae',
  },
  {
    id: 'pc124-cao-2019-09-30-worker-categories-amendment',
    title:
      'PC 124 collective agreement of 30 September 2019 amending the agreement of 12 June 2014 on worker categories',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2019-013517.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '16b5d592e546c625a97f6f203dad92075b81c9bdb8a3ac910d0a79387fef1951',
  },
  {
    id: 'pc124-cao-2007-09-13-fixed-term-replacement-contracts',
    title:
      'PC 124 agreement of 13 September 2007 on fixed-term and replacement contracts (85650/CO/124), deposited text; binding royal decree of 18 May 2008 (Gazette 3 July 2008) per the FOD WASO search, not in the copy',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2007-004205.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '1a38192adbf346de39340e63775912dbf916f45aa163f983b010f15d07046e8f',
  },
  {
    id: 'pc124-cao-2020-01-09-worker-categories-amendment',
    title:
      'PC 124 agreement of 9 January 2020 amending the agreement of 12 June 2014 on worker categories (157427/CO/124), deposited text; binding royal decree of 22 June 2020 per the FOD WASO search, not in the copy',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2020-000367.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'b9cb15395ff7e3079c10cb7157cbfdc7052c74d2edddf1af90a1382c2d32d513',
  },
  {
    id: 'pc124-cao-2022-01-20-worker-categories-amendment',
    title:
      'PC 124 agreement of 20 January 2022 amending the agreement of 12 June 2014 on worker categories (172483/CO/124), deposited text; binding royal decree of 14 October 2022 per the FOD WASO search, not in the copy',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2022-001006.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'ece5b458602a352fdbba8a21d5df1f6c53daaaabd5a7abc517bf9109b4b34b65',
  },
  {
    id: 'pc124-cao-2014-06-12-travel-costs',
    title:
      'PC 124 collective agreement of 12 June 2014 on the contribution to travel costs (123377/CO/124), replaced from 1 December 2019 by the agreement of 30 September 2019 (history only)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2014-008254.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'SUPERSEDED',
    ext: 'pdf',
    sha256: 'bff929dd2ea594ebdf6264f221c665565f08b92f57b5ad31f9978f9fa74f2a68',
  },
  {
    id: 'pc124-cao-2014-06-12-working-time-organisation',
    title:
      'PC 124 collective agreement of 12 June 2014 modernising labour law and amending agreements on working-time organisation',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2014-008251.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'd41a5f620ac91d267487a59ff53eb8682034182e8d8cf758b7bb03256ff75c51',
  },
  {
    id: 'pc124-cao-2014-06-12-wage-supplements',
    title:
      'PC 124 collective agreement of 12 June 2014 on wage supplements (123049/CO/124): special and unhealthy works, shift work and work outside normal day hours; in force 1 July 2014, replacing chapters 10, 12 and 13 of the 2011 conditions agreement (art. 8), deposited text',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2014-008250.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'b47a1759633f5867fef72524168c8c2c477a93012f07944e56ce25968e2aa550',
  },
  {
    id: 'pc124-wage-supplements-cao-binding-2015-04-10',
    title:
      'Royal decree of 10 April 2015 making binding the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), as published in the Belgian Official Gazette of 6 May 2015, second edition, pp. 24699 to 24703, numac 2015200998 (excerpt: PDF pages 35 to 39)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2015/05/06_2.pdf#Page35',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '9af05ca8863ffb8a9d5c87dd47455e8e3f894d3dbc41d49217a751df7939465f',
    excerptOf: {
      originalSha256: 'b1279001d7d1eb095b6d471e8d74be9e2a484851a80332c112f403eb9185e267',
      pages: '35-39',
    },
  },
  {
    id: 'pc124-cao-2023-06-26-working-time-organisation',
    title:
      'PC 124 collective agreement of 26 June 2023 amending agreements on working-time organisation',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-011889.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'f1c249e2604b10a84b2b43a38c0c4c4ccbb23239ebc1b899b98749da3f5765d6',
  },
  {
    id: 'pc124-cao-2019-09-30-overtime',
    title:
      'PC 124 collective agreement of 30 September 2019 executing Labour Act art. 26bis (overtime) for certain companies',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2019-013516.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '45038105b6210464ea1d384ee1b49318ddf8306831196d7cf0e960d4ea744a37',
  },
  {
    id: 'walloon-planning-code-codt-2016-fr',
    title: 'Walloon Code of Territorial Development (CoDT), decree part, French consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/decret/2016/07/20/2016A05561/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '62afdb54aca89726409cf3976fc3e6392816b4bd110270a3a991a27934dc70c4',
  },
  {
    id: 'walloon-planning-code-codt-regulatory-part-fr',
    title:
      'Walloon Code of Territorial Development (CoDT), regulatory part of 22 December 2016, French consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/decret/2016/12/22/2017A70033/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8c6f2ea0f74bcc89e977884746588b9a204ca20c448fdb906013a623fe099179',
  },
  {
    id: 'brussels-cobat-194-2-notice-decree-2011-09-08',
    title:
      'Brussels government decree of 8 September 2011 on the display and the warning required for authorised planning works (COBAT art. 194/2), French text',
    url: 'https://www.ejustice.just.fgov.be/eli/arrete/2011/09/08/2011031454/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ce3156dd2d1c9c1601b9dddff9bf6c5603d12548d9fd6310da222d9b040ea801',
  },
  {
    id: 'brussels-road-works-implementing-decree-2019-04-04',
    title:
      'Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road, French text',
    url: 'https://www.ejustice.just.fgov.be/eli/arrete/2019/04/04/2019011867/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70',
  },
  {
    id: 'brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list',
    title:
      'Justel list of the implementing decrees of the Brussels government decree of 4 April 2019 executing the road-works ordinance (numac 2019011867), French',
    url: 'https://www.ejustice.just.fgov.be/cgi_loi/article.pl?language=fr&arrexec=1&lg_txt=f&type=&sort=&numac_search=2019011867&cn_search=2019040434&caller=eli&&view_numac=2019040434fr',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'html',
    sha256: '13e31bc53ac7f9d6c1a8356210011796b9129c0eca7c84a883d80904699f9ae7',
  },
  {
    id: 'limosa-client-report-before-you-start',
    title:
      'Social security portal, duty to report (meldingsplicht): before you start, the data a Limosa declaration asks (not law)',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/meldingsplicht/beginnen.htm',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '18c14930c48ec0a2f52b1a231122dab14a55cc1bb4323e3778487326fe0ba33c',
  },
  {
    id: 'limosa-client-report-if-not-reported',
    title:
      'Social security portal, duty to report (meldingsplicht): if you do not report (not law)',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/meldingsplicht/geen_melding.htm',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'cd03d486bf033d0cbb660c0b91fa518318234b4a4e06e4388ac556b1b0620d07',
  },
  {
    id: 'mobility-allowance-ceiling-royal-decree-2024-05-18',
    title:
      'Royal decree of 18 May 2024 amending art. 19, paragraph 2, 4, c of the royal decree of 28 November 1969 (mobility allowance ceiling 0.1929 euro per km)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/05/18/2024202713/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '81519dbbf1ffdabeac6f8a19e961b9c5629699a627d1ac497c717644f368b578',
  },
  {
    id: 'walloon-premiums-government-decree-2025-03-31',
    title:
      'Walloon government decree of 31 March 2025 amending the decree of 29 June 2023 on energy-saving and renovation premiums, French consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/arrete/2025/03/31/2025002927/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd1c852b829ab069c9e06f592f160265b1aa55c572d186969bf40b0fbc478e5c8',
  },
  {
    id: 'walloon-premiums-ministerial-decree-2025-03-31',
    title:
      'Walloon ministerial decree of 31 March 2025 amending the ministerial decree of 29 June 2023 on energy-saving and renovation premiums, repealed from 30 September 2026, French consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/arrete/2025/03/31/2025002928/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '65a1e7533df0583152764d058164a47ad6265192a30ea642ce63a251612a8bbe',
  },
  {
    id: 'walloon-premiums-ministerial-decree-2026-11-10',
    title:
      'Walloon ministerial decree of 10 November 2026 amending art. 36 of the ministerial decree of 31 March 2025 on premiums, French text',
    url: 'https://www.ejustice.just.fgov.be/eli/arrete/2026/11/10/2026008538/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a1efabe40f00048436aa646be18da1ac3ef8cee0066b92ff9dc4f9299b3eb9c1',
  },
  {
    id: 'ghent-works-execution-police-regulation',
    title:
      'Ghent police regulation on the execution of works, approved 3 December 1991, amended up to 27 June 2023',
    url: 'https://apidg.gent.be/supporting/dss-public/v1/sharedfiles/7c72eb55-202b-4e66-8c2f-1bcc8894be44',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'a2c35f94b341bacef109086097685a1b5ee12fd22e89bb0e805d7e33ebf0785e',
  },
  {
    id: 'ghent-public-domain-works-tax-2026',
    title:
      'Ghent tax on occupying the public domain for works, valid 1 February to 31 December 2026',
    url: 'https://apidg.gent.be/supporting/dss-public/v1/sharedfiles/3a43185e-ac97-4d73-8b0e-eb1509c70776',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    effectiveFrom: '2026-02-01',
    effectiveTo: '2026-12-31',
    ext: 'pdf',
    sha256: '0d5378771a7a5591c81479e50deda3a4742c55ec45a9057276f1ec5952e1885a',
  },
  {
    id: 'ghent-public-domain-works-tax-2027-2031',
    title:
      'Ghent tax on occupying public space for works, moves or deliveries, assessment years 2027 to 2031',
    url: 'https://apidg.gent.be/supporting/dss-public/v1/sharedfiles/05ef2dc7-e48d-41d7-94e6-e2dcefc595cb',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'FUTURE_EFFECTIVE',
    effectiveFrom: '2027-01-01',
    ext: 'pdf',
    sha256: '63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3',
  },
  {
    id: 'ghent-utility-works-retribution',
    title:
      'Ghent retribution on utility works on the municipal public domain, amended up to 17 December 2025',
    url: 'https://apidg.gent.be/supporting/dss-public/v1/sharedfiles/e319bc7e-c92c-4482-b500-5ccbfca78ce4',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '5fb585a40363a535872a459814d38a08b69488be22baeea767cb70f494abc545',
  },
  {
    id: 'ghent-public-space-occupation-general-conditions',
    title:
      'Ghent general conditions for occupying public space, version of September 2025 (not law)',
    url: 'https://apidg.gent.be/supporting/dss-public/v1/sharedfiles/a7a13947-65b2-4def-b171-97d335f39289',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006',
  },
  {
    id: 'eu-regulation-582-2011',
    title:
      'Regulation (EU) No 582/2011 implementing Regulation (EC) No 595/2009 on emissions from heavy-duty vehicles (Euro VI), consolidated Dutch text of 12 March 2026',
    url: 'https://publications.europa.eu/resource/cellar/75db73b0-5393-11f1-b3e2-01aa75ed71a1.0017.02/DOC_1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'de9b026b5c481239548fb157fa70a92c5a8f35d95be57f126186e1841b49de22',
  },
  {
    id: 'eu-regulation-2020-683',
    title:
      'Regulation (EU) 2020/683 on administrative requirements for type approval of motor vehicles, consolidated Dutch text of 29 November 2026',
    url: 'https://publications.europa.eu/resource/cellar/937b8ef9-eda9-11f1-a9c0-01aa75ed71a1.0013.02/DOC_1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c2dd7bead605f398e4ed124516a70fb62b45d0729f6758820a739371a2ec8989',
  },
  {
    id: 'pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps',
    title:
      'PC 124 collective agreement of 12 September 2013 on fidelity stamps and bad-weather stamps',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2013-009510.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'e1bfac9cab4219345dbd80f78de839e6bea3517a352d8dde96fbc223c9a6bc20',
  },
  {
    id: 'pc124-cao-2026-02-05-special-frost-allowance',
    title:
      'PC 124 collective agreement of 5 February 2026 on the special supplementary frost allowance paid by Constructiv',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-002575.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '94ba6a7a68ae1ba4235b3e7535833d4bbd88b02ffe336ecd3a7dc04f9be84a1b',
  },
  {
    id: 'pc124-cao-2026-02-05-supplementary-unemployment-allowances',
    title:
      'PC 124 collective agreement of 5 February 2026 on supplementary unemployment allowances, frost allowance and construction allowance',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-002581.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '39dc60facc097517032ae519023f786922e961217794573fd1715ddced501f3f',
  },
  {
    id: 'flemish-gipod-klip-amendment-decree-2026-01-30',
    title:
      'Flemish government decree of 30 January 2026 amending the GIPOD and KLIP implementing decrees',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/01/30/2026000794/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5552fed53410a808e89089c57c401910619f228e3342ab6fab2513f56f9388f3',
  },
  {
    id: 'walloon-gas-distribution-technical-regulation-2007',
    title:
      'Walloon government decree of 12 July 2007 on the technical regulation for gas distribution networks and access to them (R.T.GAZ), Wallex text (French)',
    url: 'https://wallex.wallonie.be/eli/arrete/2007/07/12/2007202552',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2872b7e47ff77f22d864c8893a843d4ee2c817fa85e50eff5eb0948a81ab4cdb',
  },
  {
    id: 'flemish-traffic-regulation-government-decree-2024-07-19',
    title:
      'Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/07/19/2024008489/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'FUTURE_EFFECTIVE',
    effectiveFrom: '2027-06-01',
    ext: 'html',
    sha256: '2edd9dd46aead4554b0f15c27fc7eef13d36b2964ca2d4d0b869e63164403d45',
  },
  {
    id: 'public-road-code-amendment-royal-decree-2026-06-30',
    title:
      'Royal decree of 30 June 2026 amending the royal decree of 3 June 2024 on the Code of the public road and annexes',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/06/30/2026004490/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e192f24df3e572675851389f286d85864a340599a788da6d7959c3f48d4138cf',
  },
  {
    id: 'walloon-exceptional-vehicles-decree-2024-03-21',
    title:
      'Walloon government decree of 21 March 2024 on the movement of exceptional vehicles and the conditions for exceptional transport permits, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/03/21/2024007525/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '9fd7dd8057e9d97ad07d81d15d6355072a06b106443a2dd545ab4ef21ed6417f',
  },
  {
    id: 'brussels-exceptional-vehicles-amendment-decree-2019-10-03',
    title:
      'Brussels government decree of 3 October 2019 amending art. 32bis of the royal decree of 15 March 1968 and the royal decree of 2 June 2010 on exceptional vehicles',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2019/10/03/2019042183/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e92cf727f330a1d51d23c293401792b93a87eacf878b843339eca09eb2fd7f3a',
  },
  {
    id: 'walloon-site-coordination-exemptions-decree-2015-07-16',
    title:
      'Walloon government decree of 16 July 2015 approving the technical regulation of 20 March 2015 of the site coordination commission on exemptions under arts. 10, 12 and 19 of the decree of 30 April 2009 on sites on, under or above roads or waterways (road-works coordination, not safety coordination)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2015/07/16/2015203920/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '9a4b5faf5c8135e11a39a1c6ff9c0d10619300f7840cbfa9afc585a31f717df7',
  },
  {
    id: 'mvp-contractor-certificate-asbestos-roof-removal',
    title:
      'Mijn VerbouwPremie contractor certificate (attest van de aannemer) for asbestos removal from a roof, form MVP-03-150926 (official form, not law)',
    url: 'https://assets.vlaanderen.be/image/upload/v1792567924/repositories-prd/Attest_asbestverwijdering_2025_p7hc6m.pdf',
    how: 'fetch',
    authority: 'FORM',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '29ac4230649f92378577ca821f3ef3acd1c72f3d735215b179906a544c0d0705',
  },
  {
    id: 'mvp-contractor-certificate-roof-insulation',
    title:
      'Mijn VerbouwPremie contractor certificate (attest van de aannemer) for roof or attic insulation, form MVP-03-010326 (official form, not law)',
    url: 'https://assets.vlaanderen.be/image/upload/v1792568344/repositories-prd/Attest__dak_2026_Invulbaar_ccjcfy.pdf',
    how: 'fetch',
    authority: 'FORM',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '74c1cb306f75db21bfbd67549d51743ecdce2b80a9b5ac67d0a7755ffe8f954d',
  },
  {
    id: 'mvp-contractor-certificate-outer-wall-insulation',
    title:
      'Mijn VerbouwPremie contractor certificate (attest van de aannemer) for outer wall insulation, form MVP-03-010326 (official form, not law)',
    url: 'https://assets.vlaanderen.be/image/upload/v1792568164/repositories-prd/Attest_buitenmuurisolatie_juli_2025_klgntd.pdf',
    how: 'fetch',
    authority: 'FORM',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b',
  },
  {
    id: 'mvp-contractor-certificate-floor-insulation',
    title:
      'Mijn VerbouwPremie contractor certificate (attest van de aannemer) for cellar or floor insulation, form MVP-01-220523 (official form, not law)',
    url: 'https://assets.vlaanderen.be/image/upload/v1792568584/repositories-prd/Attest__vloerisolatie_2026_Invulbaar_phjjdu.pdf',
    how: 'fetch',
    authority: 'FORM',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'b3605bb9655cc05f7aa080c3f56519b2beb9a89a3a09f02cc32f0f24e3d2992b',
  },
  {
    id: 'mvp-contractor-certificate-windows-doors',
    title:
      'Mijn VerbouwPremie contractor certificate (attest van de aannemer) for windows and doors, form MVP-03-010326 (official form, not law)',
    url: 'https://assets.vlaanderen.be/image/upload/v1792568464/repositories-prd/Attest__ramen-deuren_2026_Invulbaar_hq50rk.pdf',
    how: 'fetch',
    authority: 'FORM',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'd181dcc041a615385d0c73854e0f6efa9bafa79ccfcd9ecf1f8dd82a67b05f45',
  },
  {
    id: 'mvp-contractor-certificate-heat-pump-boiler',
    title:
      'Mijn VerbouwPremie contractor certificate (attest van de aannemer) for a heat pump boiler, form MVP-03-260301 (official form, not law)',
    url: 'https://assets.vlaanderen.be/image/upload/v1772528163/Attest_warmtepompboiler_bn4bu8.pdf',
    how: 'fetch',
    authority: 'FORM',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '9b5996365a1cd328855d151a7d8d1a2d8ff4ee55c87021258f9d915da05106f0',
  },
  {
    id: 'mvp-contractor-certificate-heat-pump-residential',
    title:
      'Mijn VerbouwPremie contractor certificate (attest van de aannemer) for a heat pump in a residential building, form MVP-03-260501 (official form, not law)',
    url: 'https://assets.vlaanderen.be/image/upload/v1792568707/repositories-prd/Attest_warmtepomp_woongebouw_08_2025_k4xzwg.pdf',
    how: 'fetch',
    authority: 'FORM',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef',
  },
  {
    id: 'mvp-contractor-certificate-heat-pump-non-residential',
    title:
      'Mijn VerbouwPremie contractor certificate (attest van de aannemer) for a heat pump in a non-residential building, form MVP-01-220630 (official form, not law)',
    url: 'https://assets.vlaanderen.be/image/upload/v1757931612/repositories-prd/Attest_warmtepomp_niet-woongebouw_08_2025_cedt2k.pdf',
    how: 'fetch',
    authority: 'FORM',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'dc16bc17e75b1c2724b65ef9d9912aaf0c229e75e1b90bceeff059a2454f5b0f',
  },
  {
    id: 'mvp-contractor-certificate-solar-water-heater',
    title:
      'Mijn VerbouwPremie contractor certificate (attest van de aannemer) for a solar water heater, form MVP-01-221219 (official form, not law)',
    url: 'https://assets.vlaanderen.be/image/upload/v1671528126/Attest_zonneboiler_II_q2et4n.pdf',
    how: 'fetch',
    authority: 'FORM',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '38594bc98f0067c224f4643eb678a6a38b2221d11611cabb788c39a0b49ae2c8',
  },
  {
    id: 'mvp-contractor-information-sheet',
    title: 'Mijn VerbouwPremie information sheet for contractors (guidance, not law)',
    url: 'https://assets.vlaanderen.be/image/upload/v1780304523/SSK17_aannemers-informatiedocument_veyorf.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '96b5ee5d2631e49507f359486a979dae5e4012c301f4448eeb6d30e84c6ed9b0',
  },
  {
    id: 'civil-code-book-5-obligations-2022',
    title: 'Civil Code Book 5 (obligations), act of 28 April 2022, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2022/04/28/2022A32058/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b162b6dab5bfec088dd04872eebf8f99bd7ad661c0ed01cdb2fdae5c2f9aa7a1',
  },
  {
    id: 'civil-code-book-6-extracontractual-liability-2024',
    title: 'Civil Code Book 6 (extracontractual liability), act of 7 February 2024',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2024/02/07/2024001600/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '39d1cce04e23481bb3ed1f5b094ef4c343ff2cb0c2112d98dac2169b27318bde',
  },
  {
    id: 'civil-code-book-8-evidence-2019',
    title: 'Civil Code Book 8 (evidence), act of 13 April 2019, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2019/04/13/2019A12168/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6f9408e9a8f913f36342805f0339aeccbc460418a1958f6c422f9755c51d7d2c',
  },
  {
    id: 'fps-economy-index-i-2021-price-revision-guide',
    title:
      'FPS Economy guide on applying the Mercuriale Index I 2021 in a price revision formula (guidance, not law)',
    url: 'https://economie.fgov.be/sites/default/files/Files/Entreprises/Mercuriale-Hoe-de-index-I-2021-toepassen-in-een-prijsherzieningsformule.pdf',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '03b9b6fa6091cb8ae9476e03c78210267779fe20ff80e2e2292800d90e3a0303',
  },
  {
    id: 'fps-employment-labour-inspection-offices',
    title:
      'FPS Employment contact page for the labour inspection (Toezicht op de Sociale Wetten), with the regional directorates and addresses (not law)',
    url: 'https://werk.belgie.be/nl/contact/arbeidsinspectie',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2ec4756f69d8a853c21324f2116f393b839e5b6140dd8983e959adb4447e4078',
  },
  {
    id: 'gazette-1999-05-21-works-signalling-annexes',
    title:
      'Official Gazette of 21 May 1999, with the ministerial decree of 7 May 1999 on signalling works and obstacles on the public road and its annexes (pp. 17823 to 17830)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/1999/05/21_1.pdf',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'eaaf5ffff2eb3e0864d2acf80ec4080957dd1f973c9d9ec72ef97cf39b12cbac',
  },
  {
    id: 'road-traffic-act-1968',
    title: 'Road Traffic Act of 16 March 1968, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1968/03/16/1968031601/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '902a38b97a59e9751f69c7df6692ff85438e7356ff868a0b76a1e4fb48794525',
  },
  {
    id: 'programme-act-1989-12-22',
    title: 'Programme Act of 22 December 1989, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1989/12/22/1989021231/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ccb3b4b759804a411d14ef6e225f638aa0c65331cb5a90180703aa1e764f5072',
  },
  {
    id: 'gas-safety-act-1970',
    title:
      'Act of 24 December 1970 on safety measures for gas distribution installations, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1970/12/24/1970122402/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4156f713e24c8f224d1bf569aec8d1cc99ec9c00428c4784d782d4c3b1e15a4e',
  },
  {
    id: 'vat-royal-decree-1-1992',
    title: 'VAT royal decree no. 1 of 29 December 1992, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1992/12/29/1992003823/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd267135958110ccdce60ce8586404a88c221cb15c97d7902dfa4ec49aa8e8474',
  },
  {
    id: 'pc124-notice-repeal-royal-decree-2012-09-20',
    title:
      'Royal decree of 20 September 2012 implementing title 4, chapter 2 of the Programme Act of 22 June 2012 (art. 6 repeals the royal decree of 13 March 2011)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2012/09/20/2012204986/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '180494aff88b6139c3af2f5071563fa759bc7f9e11221a9c2ecfd0d77ef8ec2c',
  },
  {
    id: 'walloon-road-supervision-signalling-decree-2007-12-19-fr',
    title:
      'Walloon decree of 19 December 2007 on Walloon approval supervision of supplementary road traffic regulations, French consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/decret/2007/12/19/2008200085/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8a010e3e9a0fbe9ddc216588a4d2f432f8cab88144e76a92b3a794fd8254de89',
  },
  {
    id: 'walloon-road-safety-fines-decree-2019-04-04-fr',
    title:
      'Walloon decree of 4 April 2019 on administrative fines for road safety, French consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/decret/2019/04/04/2019203621/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '9b1c39ae5d3880f9aabb16793d7b21a966e87815440906362de832ba7c10fae6',
  },
  {
    id: 'walloon-public-road-code-decree-2025-fr',
    title: 'Walloon government decree of 17 July 2025 (public road code), French consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/arrete/2025/07/17/2025006266/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'FUTURE_EFFECTIVE',
    effectiveFrom: '2027-06-01',
    ext: 'html',
    sha256: '36401f62953863d532cf8b424caf5b36a814905576e178da1354322f0f4f089e',
  },
  {
    id: 'eu-regulation-595-2009-consolidated-2020-09-01',
    title: 'Regulation (EC) No 595/2009, consolidated version of 1 September 2020',
    url: 'http://publications.europa.eu/resource/celex/02009R0595-20200901',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '25c6fa847c29fb4949c35024c4b6b8fbead03a1f6aabdb8758c6662726eff01b',
  },
  {
    id: 'eu-regulation-2025-1706',
    title: 'Commission Implementing Regulation (EU) 2025/1706',
    url: 'http://publications.europa.eu/resource/celex/32025R1706',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '52ae4264729040a390d02e5a32f2f7e089ac8663d4acf4d7cb0a952e5f415d1f',
  },
  {
    id: 'pc124-stamps-cao-binding-2019-06-23',
    title:
      'Royal decree of 23 June 2019 making binding the PC 124 agreement of 14 February 2019 amending the loyalty and bad-weather stamps agreement of 12 September 2013',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2019-07-11&numac=2019202458',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f17e54affe5c23848f02f409e00a7428a2701e5eaa37e5dfee60864e0d29fd06',
  },
  {
    id: 'pc124-stamps-cao-binding-2014-04-28',
    title:
      'Royal decree of 28 April 2014 making binding the PC 124 agreement of 12 September 2013 on loyalty and bad-weather stamps',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2014-08-19&numac=2014201989',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '29e31abb8c91a1ea1e3ffbeea666b9f53e820e74796716d5cf6e058d270856c8',
  },
  {
    id: 'pc124-frost-allowance-cao-binding-2026-10-22',
    title:
      'Royal decree of 22 October 2026 making binding the PC 124 agreement of 5 February 2026 on a special supplementary frost allowance paid by Constructiv',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-11-12&numac=2026202561',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '45252b1c98c7eeab519fa2987ef7d8775af1142fbc2042996270e99211993114',
  },
  {
    id: 'pc124-supplementary-unemployment-cao-binding-2026-10-22',
    title:
      'Royal decree of 22 October 2026 making binding the PC 124 agreement of 5 February 2026 on supplementary unemployment allowances and the legal allowance',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-11-12&numac=2026202557',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd20a33ec7df8c64ff7e1e91b90cbc96fff6ece6f9aed82f9335ded53ac4abb22',
  },
  {
    id: 'pc124-travel-cao-binding-2024-09-01',
    title:
      'Royal decree of 1 September 2024 making binding the PC 124 agreement of 26 June 2023 amending the travel agreement of 30 September 2019',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2025-01-07&numac=2024007948',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c996313322e6bf0326d4d9fca85d63527723baa06d85c9acb842324ba348bd31',
  },
  {
    id: 'pc124-cao-2005-12-22-working-time',
    title:
      'PC 124 agreement of 22 December 2005 on the organisation of working time (78810/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2006-000538.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '97e57cbd61426c84efc3403e7b8261936546312dc404e19fdbfb31c365c72dae',
  },
  {
    id: 'pc124-cao-2009-10-08-working-time-amendment',
    title:
      'PC 124 agreement of 8 October 2009 amending the agreement of 22 December 2005 on the organisation of working time (96322/CO/124): replaces art. 54 (Saturday work in the building-materials trade), in force 1 October 2009; binding royal decree of 13 June 2010 archived separately as pc124-working-time-cao-binding-2010-06-13',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2009-009271.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'fae5d16ea280e625335bc91667ace22e5282d45619f972bf8ce03272893e54b4',
  },
  {
    id: 'pc124-cao-2023-06-26-risk-groups',
    title:
      'PC 124 agreement of 26 June 2023 on lasting integration, reintegration and training of risk groups (181718/CO/124), including the construction growth jobs (ingroeibanen bouw) of chapter 5; first 1 January 2023 to 31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025 and 25 September 2025; binding royal decree of 25 January 2024 archived separately as pc124-risk-groups-cao-binding-2024-01-25',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-011894.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'a17b77a91c0bd31612cf8640d2690d9be109302687258b24b5419bb79c4e1913',
  },
  {
    id: 'pc124-cao-2025-09-25-risk-groups-extension',
    title:
      'PC 124 agreement of 25 September 2025 extending the risk-groups agreement of 26 June 2023 (181718/CO/124) to 31 December 2026 (195667/CO/124); binding royal decree of 23 January 2026 archived separately as pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2025-012933.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'a55ad9b4e3df8a12b76efac377fcb75f6023618fb2d715092dc08f418092f2e8',
  },
  {
    id: 'pc124-working-time-cao-binding-2010-06-13',
    title:
      'Royal decree of 13 June 2010 making binding the PC 124 agreement of 8 October 2009 (96322/CO/124) amending art. 54 of the working-time organisation agreement of 22 December 2005, with the agreement annexed; Gazette 20 August 2010',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2010-08-20&numac=2010202987',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '06428bc360c402b8e22cc555ae65bfe303ed56594a88b2003d6dbc12ddcbc4fd',
  },
  {
    id: 'pc124-risk-groups-cao-binding-2024-01-25',
    title:
      'Royal decree of 25 January 2024 making binding the PC 124 agreement of 26 June 2023 on lasting integration, reintegration and training of risk groups (181718/CO/124), with the agreement annexed; Gazette 13 February 2024',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2024-02-13&numac=2024200058',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bc56b6d544ca594740df4d0d01405d765bf3b126f863121e4f91c3c3f419673e',
  },
  {
    id: 'pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23',
    title:
      'Royal decree of 23 January 2026 making binding the PC 124 agreement of 25 September 2025 (195667/CO/124) extending the risk-groups agreement of 26 June 2023 (181718/CO/124) to 31 December 2026, with the agreement annexed; Gazette 16 February 2026',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-02-16&numac=2025203531',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ebf7345c94a1c24eccf47438882fd398d8ad31dc496c7515c939e85098956c6b',
  },
  {
    id: 'pc124-cao-2025-07-03-extension',
    title:
      'PC 124 agreement of 3 July 2025 extending to the end of 2025 certain agreements concluded under the sectoral agreement 2023-2024 (194542/CO/124); art. 9 replaces only art. 34, first paragraph, of the risk-groups agreement 181718/CO/124; binding royal decree of 11 January 2026 archived separately',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2025-011176.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'bf9c4b0809ba1b11123bdf25c5d3834b2d6d7e460dbc3cada373a750e16c84bf',
  },
  {
    id: 'pc124-cao-2026-02-05-employment-training-extension',
    title:
      'PC 124 agreement of 5 February 2026 amending and extending to 31 December 2026 the agreements on employment, training and sectoral outplacement (198497/CO/124), including 181689/CO/124; does not cover the risk-groups agreement 181718/CO/124; binding royal decree of 27 August 2026 archived separately',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-002591.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '2c8a13e311fa4728a9ed2815336e407cffd4e541820815c818a05a2e26690fa7',
  },
  {
    id: 'pc124-cao-2023-06-26-application-procedures',
    title:
      'PC 124 agreement of 26 June 2023 on the application procedures for the training and employment schemes for workers (181722/CO/124), executing art. 35 of 181689/CO/124; first 1 January 2023 to 31 December 2024, extended to 31 December 2026 by 198497/CO/124; binding royal decree of 24 January 2024 (Gazette 12 February 2024) per the FPS Employment register, not archived',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-011890.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '1924dc0c788d554222de646e6a89e039b16f4c9edffb2cd2312705983f0eb27d',
  },
  {
    id: 'constructiv-bib-growth-jobs-page',
    title:
      'Constructiv web page on construction growth jobs (BouwIngroeiBanen, BIB), Dutch; advertises EUR 1,000 support per hired worker without a contract-date limit; guidance, not a legal text; page last modified 2 June 2025',
    url: 'https://constructiv.be/opleiding/instroomtrajecten-en-bijhorende-premies/bouwingroeibanen-bib/',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8dde461aed0434c91b1e028090b77a2bc94714151526ba7b09afad14b4b9ac14',
  },
  {
    id: 'pc124-risk-groups-project-2022-2023-interim-report',
    title:
      'PC 124 interim report to the FPS Employment on the supplementary risk-groups project 2022-2023 (period 1 April to 31 December 2022), written by the sector and published by the FPS, Dutch (excerpt: PDF pages 1 and 2, the growth-job conditions and the EUR 1,000 premium procedure); a report, not a legal text',
    url: 'https://werk.belgie.be/sites/default/files/content/documents/Werkgelegenheid%20en%20arbeidsmarkt/Bijkomende%20projecten%20risicogroepen/BPR%202022-2023/PC124_BijkomendProjectRisicogroepen_TussentijdsVerslag_2022_2023.pdf',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'fad2693d28eefd92e56707e29737470cafa9a088a9489d522889cb14841f3805',
    excerptOf: {
      originalSha256: 'de704963834292aa959abdb5a2c03a57d55d2a05dc9c3c84eba2419251ce272a',
      pages: '1-2',
    },
  },
  {
    id: 'pc124-risk-groups-project-2024-2025-summary',
    title:
      'FPS Employment summary sheet of the PC 124 supplementary project for young people (under 26) from risk groups, 1 January 2024 to 31 December 2025, Dutch (excerpt: PDF pages 1 and 2, the whole sheet without file metadata); project description, not a legal text',
    url: 'https://werk.belgie.be/sites/default/files/content/documents/Werkgelegenheid%20en%20arbeidsmarkt/Bijkomende%20projecten%20risicogroepen/BPR%202024-2025/124%20240207%20BPR%201_1_2024-31_12_2025%20(NL).pdf',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '186c53d6b659c365096850a54428e3c0fbd4e67c1049adc7de70f8a2524d6986',
    excerptOf: {
      originalSha256: '1a0d3b68ddce2f51b3fe7771b1563c04f64514cd1da41176b03ec5ff3e10c11e',
      pages: '1-2',
    },
  },
  {
    id: 'pc124-risk-groups-project-2024-2025-interim-report',
    title:
      'PC 124 interim report to the FPS Employment on the supplementary risk-groups project 2024-2025 (period 1 January to 31 July 2024), written by the sector and published by the FPS, Dutch (excerpt: PDF pages 1 and 2, the growth-job conditions and the premium procedure); a report, not a legal text',
    url: 'https://werk.belgie.be/sites/default/files/content/documents/Werkgelegenheid%20en%20arbeidsmarkt/Bijkomende%20projecten%20risicogroepen/BPR%202024-2025/241015%20BPR%20124%201_1_2024-31_12_2025%20(NL).pdf',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '98f019734d9688589c5bc391a64b404febdd39cfa089874489da926d22ed819c',
    excerptOf: {
      originalSha256: 'a8a7e60c480ff625afe41c55263ff71746bcdce484cec9ec230d40aae084fa36',
      pages: '1-2',
    },
  },
  {
    id: 'pc124-cao-2008-11-27-availability-time',
    title:
      'PC 124 agreement of 27 November 2008 on the use of planned availability time (91407/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2008-007186.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'f02f7de439df7abe4d4a80261bc729e48d3e7a84e35e494a1fe17002ba3c1694',
  },
  {
    id: 'pc124-cao-2014-09-11-student-saturday-work',
    title: 'PC 124 agreement of 11 September 2014 on Saturday work by students (123592/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2014-010304.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '87f6bde821c6c67fed01e6b33cf749dfe3b7256b0b18b931f096149f101444d7',
  },
  {
    id: 'pc124-cao-2001-07-05-fbz-contribution',
    title:
      'PC 124 agreement of 5 July 2001 setting the employer contribution to the subsistence security fund (58062/CO/124)',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2001-002438.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'ff59fd966bcad232bfd3cfe1e35d18f6644f0efd55a0c2d564f2856629cbc344',
  },
  {
    id: 'nar-cao-68-binding-royal-decree-1998',
    title:
      'Royal decree of 20 September 1998 making binding National Labour Council agreement no. 68 on camera surveillance at work',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=1998-10-02&numac=1998012677',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a38f39bbf165f833857b511533faefacc29724aa6f4861a6de87c732ecf77d11',
  },
  {
    id: 'nar-cao-81-binding-royal-decree-2002',
    title:
      'Royal decree of 12 June 2002 making binding National Labour Council agreement no. 81 on monitoring electronic online communication data',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2002-06-29&numac=2002012699',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a6fb44bc5305c314e8e9ca55c72ef6e7f7003727eea774798f4c35ce7b23e5dc',
  },
  {
    id: 'gazette-2025-04-29-codt-r-iv-1-1',
    title:
      'Official Gazette of 29 April 2025, with the Walloon government decree of 10 April 2025 replacing CoDT art. R.IV.1-1 (from p. 45482)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2025/04/29_1.pdf',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'fed08797bf63b2667f85ffed3c828e9c35fc703df7f89aae4c3fba767236cb66',
  },
  {
    id: 'walloon-codt-r-iv-1-1-nomenclature-wallex-2025',
    title:
      'Walloon CoDT regulatory part, annex to art. R.IV.1-1 (nomenclature of exempt, limited-impact and architect-free works), Wallex consolidated version applicable from 1 May 2025, French',
    url: 'https://wallex.wallonie.be/files/medias/10/Annexe_article_R.IV.1-1.pdf',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'ca46acd205dde75f100fa089709a04264888d68c30a2d477dc6d1675d75b3517',
  },
  {
    id: 'walloon-premiums-ministerial-decree-2019-05-27',
    title:
      'Walloon ministerial decree of 27 May 2019 implementing the Walloon government decree of 4 April 2019 on audit, energy-saving and renovation premiums, consolidated',
    url: 'https://wallex.wallonie.be/eli/arrete/2019/05/27/2019203883',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '320ed2ba1c770bae9d0baa807dc02bbd9cd126bffdb3188f1943461ef0a1c48a',
  },
  {
    id: 'walloon-premiums-government-decree-2022-05-12',
    title:
      'Walloon government decree of 12 May 2022 on aid for energy-saving and renovation investments, consolidated',
    url: 'https://wallex.wallonie.be/eli/arrete/2022/05/12/2022033185',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'SUPERSEDED',
    ext: 'html',
    sha256: 'c9d4e4dd88e0cfa9181a36a8c1dd60b16ceaebb001854a256d896f3e6aed02e7',
  },
  {
    id: 'flemish-exceptional-transport-road-protection-decree-2013',
    title:
      'Flemish government decree of 20 December 2013 on protecting road infrastructure during exceptional transport, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2013/12/20/2014200384/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4817eaa3ab3ffd499be8b8e79b4390de220a1f1cb9cab242f3d62f83a4068c7b',
  },
  {
    id: 'flemish-exceptional-transport-road-protection-decree-2013-fr',
    title:
      'Flemish government decree of 20 December 2013 on protecting road infrastructure during exceptional transport, consolidated French translation',
    url: 'https://www.ejustice.just.fgov.be/eli/arrete/2013/12/20/2014200384/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '255f3c34b1236476698a054a7c32f74922dd4572c6956b56932f2ee2633fef38',
  },
  {
    id: 'flemish-energy-premiums-ministerial-decree-2022-05-20',
    title:
      'Flemish ministerial decree of 20 May 2022 on rules and technical requirements for energy premiums, Gazette text',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2022-06-08&numac=2022032229',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bcfc65fa37d117d21593f603b3159cabfbecec6cd7a11779864adfff3e11a521',
  },
  {
    id: 'flemish-energy-premiums-ministerial-decree-2022-05-20-last-version',
    title:
      'Flemish ministerial decree of 20 May 2022 on rules and technical requirements for energy premiums, Justel archived version 3 (text as amended in 2022 and 2024, before its repeal on 1 July 2025)',
    url: 'https://www.ejustice.just.fgov.be/cgi_loi/article.pl?language=nl&arch=003&lg_txt=nl&type=&sort=&numac_search=2022032229&cn_search=2022052009&caller=eli&&view_numac=2022052009nl',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'SUPERSEDED',
    effectiveFrom: '2022-07-01',
    effectiveTo: '2025-06-30',
    ext: 'html',
    sha256: 'ebda88fcfd0615e448b80530b068bf641b902379490c0b601969a694655f3fcd',
  },

  {
    id: 'flemish-energy-premiums-amendment-ministerial-decree-2022-06-29',
    title:
      'Flemish ministerial decree of 29 June 2022 amending the ministerial decrees of 20 and 23 May 2022 on energy premiums (hybrid heat pumps)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2022/06/29/2022015167/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '1ac80faf9713e797fb43f16fee02733aaacd5a2723763735aae372204724bbb5',
  },
  {
    id: 'flemish-energy-premiums-amendment-ministerial-decree-2024-04-15',
    title:
      'Flemish ministerial decree of 15 April 2024 amending the ministerial decree of 20 May 2022 on energy premiums',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/04/15/2024003863/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '57af1f125b288b23c0c5944376955cdc947b1e62b702bfd1745d2494e429a754',
  },
  {
    id: 'mobility-allowance-ceiling-royal-decree-2020-03-26',
    title:
      'Royal decree of 26 March 2020 raising the mobility-allowance ceiling in art. 19 of the royal decree of 28 November 1969',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2020/03/26/2020201745/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3c43f3dc6ab5558d6f944d1838638552a1643b1863e69dfa3bd4f267298ef2b3',
  },
  {
    id: 'bad-weather-wages-amendment-royal-decree-1999-05-03',
    title:
      'Royal decree of 3 May 1999 amending the royal decree of 16 December 1981 on bad-weather wages in construction',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1999/05/03/1999012343/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '77911f1a4e87226fa94540960ca9c94f70b4ac833d1e408a1c176b89efa7ffeb',
  },
  {
    id: 'joint-liability-construction-royal-decree-2013-08-17',
    title:
      'Royal decree of 17 August 2013 implementing arts. 35/1 and 35/3 of the Wage Protection Act for construction',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2013/08/17/2013204386/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6a0d5c79561d378bae1c87a358a01871a1746ba6ed3620f72b5062af4035228a',
  },
  {
    id: 'normal-wage-economic-unemployment-royal-decree-1999-05-03',
    title:
      'Royal decree of 3 May 1999 setting the normal wage for art. 51, par. 7, third and fourth paragraphs of the Employment Contracts Act',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1999/05/03/1999012341/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '701c9bf5a4f14df007382bc79ed3d436ffbca6bc4f12187538a9b5fb9441c538',
  },
  {
    id: 'rsz-checkinatwork-who-registers',
    title: 'RSZ, Checkinatwork: who registers presence (not law)',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/general/who.htm',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '90db7a39644ed7fceb7978830b4f02e19b2939b47ffef1428bf1b030c92d8bc8',
  },
  {
    id: 'peppol-bis-billing-3',
    title: 'Peppol BIS Billing 3.0 specification, version 3.0.22 (not law)',
    url: 'https://docs.peppol.eu/poacc/billing/3.0/bis/',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '379a4682ebd3480cf5760088814ff0228cde5067541dcd7421ac0ea7160bc8bd',
  },
  {
    id: 'fps-employment-basic-safety-training-faq',
    title:
      'FOD WASO questions and answers on the royal decree on basic safety training, version of 2 June 2026 (not law)',
    url: 'https://werk.belgie.be/sites/default/files/content/documents/Welzijn%20op%20het%20werk/Thema%20files/FAQ_BVO_NL.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'RELATED_DOCUMENT_FOUND',
    ext: 'pdf',
    sha256: 'de55766292f6404d4868eb2ac07cda171491d8ecda317e40852d0204d8feed6d',
  },
  {
    id: 'inasti-withholding-fr',
    title: 'INASTI, withholding in the social status of the self-employed, French page (not law)',
    url: 'https://www.rsvz-inasti.fgov.be/fr/obligation-de-retenue-dans-le-statut-social-des-travailleurs-independants',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '643833d3e5d38634b073541adb0468d5cf6d775eec3c4a252ce46386e493b317',
  },
  {
    id: 'rsvz-withholding-press-release-2026-09-28',
    title: 'RSVZ press release of 28 September 2026 on the withholding on invoices (not law)',
    url: 'https://news.belgium.be/nl/node/45295/pdf',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '64249bc70969f8e8e626e07830d3594a5431b941873f9fed05ea8b89f5c8219f',
  },
  {
    id: 'dpa-advice-2024-05-programme-act-withholding',
    title:
      'Data Protection Authority advice 05/2024 of 19 January 2024 on the draft Programme Act, title 5 self-employed, withholding duty (not law)',
    url: 'https://gegevensbeschermingsautoriteit.be/publications/advies-nr.-05-2024.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '8e133c61edadd3f490759d7a84c5889172b1705afe08176f24c01546c4cea076',
  },
  {
    id: 'bouwunie-building-holiday-2027',
    title: 'Bouwunie, building holiday 2027 by region (not law)',
    url: 'https://www.bouwunie.be/sites/default/files/2026-10/Bouwvakantie%202027.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '98b173335444a7886661563c693a71fd4b32a9e8a00f9faa6bfb798b660b39ad',
  },
  {
    id: 'bouwunie-rest-days-2027-2028',
    title: 'Bouwunie, PC 124 rest days and replaced public holidays 2027 and 2028 (not law)',
    url: 'https://www.bouwunie.be/sites/default/files/2026-07/rustdagen_en_vervanging_feestdagen_2027_en_2028_2.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '3ff656b356ffd5e5d9ad6742f88ddb98601131b0004b95826d71fda3a8b9753c',
  },
  {
    id: 'walloon-renopack-reduction-decree-2026-09-24',
    title:
      'Walloon government decree of 24 September 2026 on the reduction of the amount to repay for Renopack beneficiaries',
    url: 'https://wallex.wallonie.be/eli/arrete/2026/09/24/2026007096',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e56374d2619d721482f190e090bdfe1c3fe8af07221a5a689ad17fbe28c50f0e',
  },
  {
    id: 'walloon-swcs-general-credit-rules-2026-10-08',
    title:
      'Walloon government decree of 8 October 2026 approving the general credit rules of the SWCS and the social credit offices',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=fr&caller=summary&pub_date=2026-11-04&numac=2026007793',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b5ed38ee2ca3e0975450ca1f7a200a3b1ab1bc5c3c59ae5527683ca184507482',
  },
  {
    id: 'walloon-swcs-specific-credit-rules-2026-10-08',
    title:
      'Walloon ministerial decree of 8 October 2026 approving the specific credit rules of the SWCS and the social credit offices',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=fr&caller=summary&pub_date=2026-11-04&numac=2026008018',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6bffdaf14c56fbac398d430d5bbe92016d5a6fc87bec7dc213012e0af5c8feba',
  },
  {
    id: 'walloon-flw-general-credit-rules-2026-10-08',
    title:
      'Walloon government decree of 8 October 2026 approving the general rules for fund B2 credits of the Fonds du Logement des familles nombreuses de Wallonie',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=fr&caller=summary&pub_date=2026-11-04&numac=2026008017',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6d662625c5f9946002208294af118ef580f8f01d3779536ad5770fb52b99990b',
  },
  {
    id: 'walloon-flw-specific-credit-rules-2026-10-08',
    title:
      'Walloon ministerial decree of 8 October 2026 approving the specific rules for fund B2 credits of the Fonds du Logement des familles nombreuses de Wallonie',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=fr&caller=summary&pub_date=2026-11-04&numac=2026008019',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b1a4fe8cc9e4606344e125b8d22c2d0b30fb4223eb1b2aa81f60412c0a6506ca',
  },
  {
    id: 'wallonie-renovation-regime-news-2026',
    title:
      'Wallonie.be news, the new renovation support regime takes effect on 1 October (not law)',
    url: 'https://wallonie.be/fr/actualites/renovation-energetique-les-grandes-lignes-du-futur-regime-de-soutien-sont-connues',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '06e27d6446aaeee4ecb5a6d0ce583da47f2d77111a007a8c1417a97129672fb8',
  },
  {
    id: 'walloon-government-decisions-2026-09-24',
    title: 'Walloon government, decisions of 24 September 2026 (not law)',
    url: 'https://wallonie.be/fr/acteurs-et-institutions/wallonie/gouvernement-de-wallonie/communiques-presse/2026-09-25',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd1bf499a45871daa1481a2c7cba4bbca2ebe7c4451bd5c9f63c638ed48714b95',
  },
  {
    id: 'walloon-housing-minister-renovation-regime-press-release',
    title:
      'Walloon housing minister, press release on the renovation regime from 1 October 2026 (not law)',
    url: 'https://neven.wallonie.be/home/communiques-de-presse/presses/soutien-r%C3%A9novation-un-nouveau-regime-entrera-en-vigueur-au-1er-octobre-2026.html',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bd0b39d5a0c6ebb54095fc8934a6679cb7ce9aa763d78dfc1d2dd21982a3a4eb',
  },
  {
    id: 'swcs-renovation-regime-news-2026-09-30',
    title: 'SWCS, new renovation aid regime: who is concerned, 30 September 2026 (not law)',
    url: 'https://www.swcs.be/actualites/reforme-des-aides-a-la-renovation-ce-qui-change',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ffb74485f40bbf3674a0f1d53cced9df5da3ebf7b93e9c917f47cb10b18dd675',
  },
  {
    id: 'embuild-antwerpen-rsvz-withholding-2026-10-30',
    title:
      'Embuild Antwerpen, withholding for social debts extended to self-employed contractors from 30 October 2026 (not law)',
    url: 'https://embuildantwerpen.be/uitbreiding-van-de-inhoudingsplicht-voor-sociale-schulden-naar-zelfstandige-aannemers-en-onderaannemers-vanaf-30-oktober-2026/',
    how: 'browser',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    // Archive with the third-party Google Maps API key redacted before hashing.
    ext: 'html',
    sha256: 'd63042a534823ba57e2a3bc83ea6608294257bb9e1d9b7c8aee989b875e097fc',
  },
  {
    id: 'rva-temporary-unemployment-wage-ceiling-t66',
    title:
      'RVA leaflet T66, amount of the temporary unemployment allowance, with the wage ceiling indexed on 1 September 2026 (not law)',
    url: 'https://www.onem.be/citoyens/chomage-temporaire/a-combien-seleve-votre-allocation-en-cas-de-chomage-temporaire-',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '371c9db0a0c329b3980b925188e884b9cca381b65e64b6eacaa55a720d0cc6e0',
  },
  {
    id: 'rva-construction-economic-unemployment-fr',
    title:
      'RVA employer page, temporary unemployment in construction for economic reasons, manual workers (not law)',
    url: 'https://www.onem.be/employeurs/chomage-temporaire/chomage-temporaire---secteur-de-la-construction---manque-de-travail-pour-causes-economiques-pour-ouvriers',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8a29acb398a804510e53cc5999c71f75489fba299243d57f114ede5b57abe99d',
  },
  {
    id: 'socialsecurity-temporary-unemployment-application-about',
    title:
      'Social security portal, about the temporary unemployment application for employers (not law)',
    url: 'https://www.socialsecurity.be/site_fr/employer/applics/ctw/general/about_chomage.htm',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3fbd65c461123d6f26e05531fe52cbe2e4a4886934130a458f473fe340fe3889',
  },
  {
    id: 'rva-temporary-unemployment-application-manual',
    title:
      'RVA manual, entering temporary unemployment notices on the social security portal (not law)',
    url: 'https://www.socialsecurity.be/site_fr/employer/applics/ctw/documents/pdf/manuel_ct_onem.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '93c04235d7076eac819a68b27e71a63b4aa51b07cf691f0b84a192cce4c65f49',
  },
  {
    id: 'fedris-accident-declaration-procedure-private-sector',
    title:
      'Fedris, declaring an accident at work in the private sector, procedure for employers (not law)',
    url: 'https://www.fedris.be/nl/themas/aanvraag-en-procedure-ao/aangifte-arbeidsongeval-privesector',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'cbfa70ac18ed1f927f4dd2e6b455ba891b5bd8787882413f5f3a889019da704f',
  },
  {
    id: 'fedris-accident-declaration-fields-and-codes',
    title: 'Fedris, fields and codes of the accident declaration form (not law)',
    url: 'https://www.fedris.be/nl/rubrieken-en-codes-van-het-aangifteformulier',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a0a21ab2508e92bfeaf148f7266d2b3bb4e0ed656aa6ef3ad1572b1f11ad6a5c',
  },
  {
    id: 'fedris-asr-leaves-social-security-portal',
    title: 'Fedris news, the ASR accident declaration leaves the social security portal (not law)',
    url: 'https://www.fedris.be/nl/news/asr-arbeidsongevallen-verdwijnt-van-het-portaal-sociale-zekerheid',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a98f55fdf54c4452e6e5105c1f37cfbe1459f802b4477a6d0c7b1dab31f74f73',
  },
  {
    id: 'fps-employment-internal-prevention-service-models',
    title:
      'FOD WASO, internal service for prevention and protection, with links to the accident record model I.6-1 (not law)',
    url: 'https://werk.belgie.be/nl/themas/welzijn-op-het-werk/organisatorische-structuren/interne-dienst-voor-preventie-en-bescherming?id=567',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd02f54c5a7b581fd9f7fcde33df1d113820c4008dcebe4bd37ed4f0c8a845012',
  },
  {
    id: 'fps-employment-accident-codes',
    title: 'FOD WASO, code tables for the accident record (tables A and following) (not law)',
    url: 'https://werk.belgie.be/sites/default/files/content/Arbeidsongevallen%20-%20codes.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '3ae29dfea975dbaf8ac9ebacd2796a8b5e8322c51ca7853f92ec19be4f121000',
  },
  {
    id: 'fps-employment-accident-record-model-i-6-1',
    title:
      'FOD WASO, model I.6-1 accident record (arbeidsongevallensteekkaart), Dutch DOCX form without the person names in its file properties (not law)',
    url: 'https://werk.belgie.be/sites/default/files/content/documents/Welzijn%20op%20het%20werk/Procedures%20en%20formulieren/01_Model_I.6-1_Arbeidsongevallensteekkaart.docx',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'docx',
    sha256: '825f9b96000deba03c2452cab38fa50bd94474a7e7b9c90dd3bf9a4265dcbf4b',
    excerptOf: {
      originalSha256: '5e14ee31b5e50ebde854ff88cd46054ce9da93f739ae7eed96056b568eb1b885',
      pages: 'all',
    },
  },
  {
    id: 'fps-employment-codex-simplification-news',
    title:
      'FOD WASO news, administrative simplification and update of Codex provisions, including the accident models (not law)',
    url: 'https://werk.belgie.be/nl/news/administratieve-vereenvoudiging-en-actualisering-van-diverse-bepalingen-van-de-codex-over-het',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3aa4aa357c83ae715d1ec8a6ea6157129ccdfbff27fde8cd466df87bc7ef4eb0',
  },
  {
    id: 'brugel-decision-80-2018-technical-regulations',
    title:
      'Brugel decision 80 of 5 December 2018 approving the electricity and gas technical regulations proposed by Sibelga',
    url: 'https://brugel.brussels/publication/document/decisions/2018/fr/DECISION-80-APPROBATION-REGLEMENTS-TECHNIQUES.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '89ec6a193f51d2ae9d1345cdec0fedb6500f1577fe49631a939fb879013d9e0e',
  },
  {
    id: 'brugel-decision-136-2020-technical-regulations',
    title:
      'Brugel decision 136 of 17 June 2020 approving amendments to the electricity and gas technical regulations proposed by Sibelga',
    url: 'https://brugel.brussels/publication/document/decisions/2020/fr/Decision-136-approbation-propositions-reglements-techniques-electricte-gaz-SIBELGA.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'c5fa33104bbb19aa566d12de6a7a07bdd3a6917d62b83dc8c8bace18fe512bf8',
  },
  {
    id: 'brugel-decision-260-2024-gas-technical-regulation-gazette',
    title:
      'Brugel decision 260 of 21 February 2024 approving the Brussels gas distribution technical regulation, Gazette text',
    url: 'https://www.sibelga.be/asset/file/6354cf5c-ab07-11ef-b2b4-005056970ffd',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'fc00614068ad76d2155f284219c0dd87cccfa0065919600c3b65714e8140a049',
  },
  {
    id: 'brugel-decision-302-2024-sibelga-gas-connection-contract',
    title:
      'Brugel decision 302 of 18 December 2024 on the model gas connection contract of Sibelga',
    url: 'https://brugel.brussels/publication/document/decisions/2024/fr/DECISION-302-CONTRAT-RACCORDEMENT-GAZ-SIBELGA.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '9ac0ed59c421a2fee46eb978c2f6d3d1fbd3ca5cb70cee54f624ed41d2c4720a',
  },
  {
    id: 'cwape-regulations-and-contracts-register',
    title:
      'CWaPE, register of approved connection regulations and contracts of the Walloon network operators (not law)',
    url: 'https://www.cwape.be/node/161',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4480336350d7b032dae2c9d689d37e6be42948c94ca49007efd22a71aa1fa49d',
  },
  {
    id: 'cwape-gas-connection-regulation-2015-250m3',
    title:
      'Walloon gas connection regulation for a capacity of 250 m3 per hour or more, of 26 March 2015 (operator conditions, not law)',
    url: 'https://www.cwape.be/docs/?doc=2353',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '4a7b8d7d4e260da25904ca7e248d8de6af519d766c81beabe4b772113127c32b',
  },
  {
    id: 'walloon-site-coordination-exemptions-decree-2015-07-16-fr',
    title:
      'Walloon government decree of 16 July 2015 approving the technical regulation of 20 March 2015 of the site coordination commission on exemptions, Wallex French text with the regulation',
    url: 'https://wallex.wallonie.be/eli/arrete/2015/07/16/2015203920/2015/09/12',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b58c88782c24353c579a2abbb8ca15459e9d6c02dd35ac97ca2631d315297b3b',
  },
  {
    id: 'walloon-site-coordination-rules-decree-2015-07-16-fr',
    title:
      'Walloon government decree of 16 July 2015 approving the technical regulation of 20 March 2015 of the site coordination commission on arts. 8, 11, 14 to 17, 23 and 29 of the decree of 30 April 2009, Wallex French text with the regulation',
    url: 'https://wallex.wallonie.be/eli/arrete/2015/07/16/2015203921',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4f0d16b4b36eb8018519b7b777897567c96fdffc76658435d3e1b1358b73b070',
  },
  {
    id: 'walloon-site-coordination-rules-decree-2015-07-16-gazette',
    title:
      'Walloon government decree of 16 July 2015 (numac 2015203921), Gazette publication of 2 September 2015, copy from PoWalCo',
    url: 'https://www.powalco.be/wp-content/uploads/2022/09/Powalco-AGW-2015203921-20150902-RT-Art-8-11-14-15-16-17-23-29.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'e0182f57ca03f03194af310a764c31bf785e4085cfd023cf46bcf4a447629ed4',
  },
  {
    id: 'flemish-chain-liability-tolerance-period-ends',
    title:
      'Flemish department of work, the tolerance period for chain liability for illegal employment ends (not law)',
    url: 'https://www.vlaanderen.be/departement-wewis-werk-sociale-economie/gedoogperiode-ketenaansprakelijkheid-bij-illegale-tewerkstelling-loopt-af',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8b4d698a9ab9c4b7f7a205315627482e7b10a7111cc7ab4ba21404c953391514',
  },
  {
    id: 'pc200-cao-2024-02-20-construction-white-collar-pension',
    title:
      "PC 200 collective agreement of 20 February 2024 on the sector pension for white-collar staff in construction activity (186314/CO/200); applies to 31 December 2025, the white-collar sector pension being replaced from 1 January 2026 by 192922/CO/200; binding royal decree of 26 September 2024 (Gazette 31 October 2024) per FOD WASO's agreement search, read 8 December 2026, not in the copy",
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/200/200-2024-002231.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'SUPERSEDED',
    effectiveTo: '2025-12-31',
    ext: 'pdf',
    sha256: '0212cb1936a405e213673ae1a76dd78c402b8e6b2d397075b66c62c22608eb4b',
  },
  {
    id: 'pc124-cao-2013-06-13-dredging-conditions',
    title:
      "PC 124 agreement of 13 June 2013 on the wage and working conditions of workers in dredging undertakings (116029/CO/124), deposited text; open-ended, in force 1 August 2013 (art. 23), replaces 113954/CO/124; binding royal decree of 21 February 2014 (Gazette 5 August 2014) per FOD WASO's agreement search, read 8 December 2026, not in the copy",
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2013-007326.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    effectiveFrom: '2013-08-01',
    ext: 'pdf',
    sha256: 'c31da7a4f3d8336d428a73fc715885b4a8c850c3cff3333c9becdd62e95bb098',
  },
  {
    id: 'pc124-cao-2021-12-16-risk-groups',
    title:
      "PC 124 agreement of 16 December 2021 on risk groups (169183/CO/124), deposited text; 1 January 2021 to 31 December 2022 (art. 34); binding royal decree of 1 May 2022 (Gazette 20 September 2022) per FOD WASO's agreement search, read 8 December 2026, not in the copy",
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2021-015183.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'SUPERSEDED',
    effectiveFrom: '2021-01-01',
    effectiveTo: '2022-12-31',
    ext: 'pdf',
    sha256: 'dc4750d835dd9b0c15408ac3ca5f9b902985244f5e40d4f6ee335e51935f1132',
  },
  {
    id: 'pc124-cao-2023-06-26-special-frost-allowance',
    title:
      "PC 124 agreement of 26 June 2023 on a special frost allowance (181716/CO/124), deposited text; 1 October 2023 to 30 September 2025; winters 2022-2023 and 2023-2024 (art. 2), EUR 5.35 a day (art. 3), paid in June 2024 and June 2025 (art. 4); binding royal decree of 25 January 2024 (Gazette 15 February 2024) per FOD WASO's agreement search, read 8 December 2026, not in the copy",
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-011896.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'SUPERSEDED',
    effectiveFrom: '2023-10-01',
    effectiveTo: '2025-09-30',
    ext: 'pdf',
    sha256: 'd7a4c3cddd586e38b41a8f63855981d03f090d91d876f7c27441f2785c82d84c',
  },
  {
    id: 'pc200-cao-2022-12-08-construction-white-collar-pension',
    title:
      "PC 200 agreement of 8 December 2022 on the sector pension for white-collar staff in construction activity, with the pension rules (177842/CO/200), deposited text; in force 8 December 2022, applies from 1 January 2023; replaced from 1 January 2026 by 192922/CO/200 (art. 12, § 1 of that agreement); binding royal decree of 28 June 2023 (Gazette 10 July 2023) per FOD WASO's agreement search, read 8 December 2026, not in the copy",
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/200/200-2023-000044.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'SUPERSEDED',
    effectiveFrom: '2023-01-01',
    effectiveTo: '2025-12-31',
    ext: 'pdf',
    sha256: 'b278db3f7ad5d0c124d64394b7d4f31051d97ee3ff4baf118babd2da1aa0a781',
  },
  {
    id: 'pc200-cao-2022-12-08-construction-pension-organiser',
    title:
      "PC 200 agreement of 8 December 2022 naming the construction pension fund as organiser of the white-collar sector pension (177843/CO/200), deposited text with an erratum first; binding royal decree of 28 June 2023 (Gazette 7 August 2023) per FOD WASO's agreement search, read 8 December 2026, not in the copy",
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/200/200-2023-000047.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'c72103d0c61f7917ee40ba624aeab22e6bcfa926bfa2208914ca437b6cb155c6',
  },
  {
    id: 'pc200-cao-2023-09-14-construction-white-collar-pension',
    title:
      "PC 200 agreement of 14 September 2023 amending the white-collar sector pension agreement of 8 December 2022 (182603/CO/200), deposited text; in force 1 January 2023; replaced from 1 January 2026 by 192922/CO/200; binding royal decree of 21 February 2024 (Gazette 6 March 2024) per FOD WASO's agreement search, read 8 December 2026, not in the copy",
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/200/200-2023-013030.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'SUPERSEDED',
    effectiveFrom: '2023-01-01',
    effectiveTo: '2025-12-31',
    ext: 'pdf',
    sha256: 'c3aef1bfe2871ee29c8f9d3c89a57d53d386804789ed5cc8cc567035db2f13d2',
  },
  {
    id: 'pc200-cao-2025-03-13-construction-white-collar-pension',
    title:
      "PC 200 agreement of 13 March 2025 on the sector pension for white-collar staff in construction activity (192922/CO/200), deposited text; in force 1 January 2026, replaces 177842/CO/200 and 182603/CO/200 (art. 12, § 1); replaced from 1 January 2027 by 202739/CO/200; binding royal decree of 29 August 2025 (Gazette 2 October 2025) per FOD WASO's agreement search, read 8 December 2026, not in the copy",
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/200/200-2025-002697.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    effectiveFrom: '2026-01-01',
    effectiveTo: '2026-12-31',
    ext: 'pdf',
    sha256: 'bf182809f97efc3bf3edfff83b3e47e80dde1476a41b457d66b747aae6df2c59',
  },
  {
    id: 'pc200-cao-2025-09-11-construction-white-collar-pension',
    title:
      "PC 200 agreement of 11 September 2025 amending the white-collar sector pension agreement of 13 March 2025 (195635/CO/200), deposited text; adds DmfA pay code 15 to the reference salary from 1 January 2026 (arts. 2 and 3); binding royal decree of 1 March 2026 (Gazette 13 March 2026) per FOD WASO's agreement search, read 8 December 2026, not in the copy",
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/200/200-2025-012623.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    effectiveFrom: '2026-01-01',
    ext: 'pdf',
    sha256: '98ccde035769851d82437d92fc5cac0a95dabcd13c71ddecaf5a0247f8f3dbe7',
  },
  {
    id: 'pc200-cao-2026-10-08-construction-white-collar-pension',
    title:
      "PC 200 agreement of 8 October 2026 on the sector pension for white-collar staff in construction activity (202739/CO/200), deposited text; in force 1 January 2027, replaces 192922/CO/200 (art. 12, § 1); binding royal decree requested, none per FOD WASO's agreement search, read 8 December 2026",
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/200/200-2026-016044.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'FUTURE_EFFECTIVE',
    effectiveFrom: '2027-01-01',
    ext: 'pdf',
    sha256: 'e0baf63e424a821acf65013450f2d27ebef6550c44c98a3419d96401fde9ec86',
  },
  {
    id: 'fps-employment-competent-joint-committee',
    title: 'FOD WASO, how the competent joint committee is determined (not law)',
    url: 'https://werk.belgie.be/nl/themas/paritaire-comites-en-collectieve-arbeidsovereenkomsten-caos/paritaire-comites/bepaling-van',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '1a0ec9d7a0b40067f9c5eb7e5e082d8fdaf38aca8da56c0e3bf2d39dfc40e3a5',
  },
  {
    id: 'brussels-lez-annex-1-gazette-2022',
    title:
      'Brussels low-emission zone, annex 1 with the registration-date tables, Gazette pages 55414 to 55417 of 11 July 2022',
    url: 'https://www.codedelaroute.be/media/file/f74e96d3f6d254fb4e7f815b348c1f99f1f61eb4.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '9754271236d35730664d242d3d13885b5697e5e4532b0541579cf29cbde0966c',
  },
  {
    id: 'brussels-roadworks-delegation-ministerial-decree-2019-04-04',
    title:
      'Brussels ministerial decree of 4 April 2019 delegating powers for arts. 84 to 86 of the ordinance of 3 May 2018 on works on the public road, French text',
    url: 'https://www.ejustice.just.fgov.be/eli/arrete/2019/04/04/2021041400/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa',
  },
  {
    id: 'enterprise-number-royal-decree-2003-06-24',
    title:
      'Royal decree of 24 June 2003 on the composition, assignment and transfer of enterprise and establishment-unit numbers, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2003/06/24/2003011352/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '104d711954d9599ec645bfe90d7fedd1957c4ec23994b70e4b88a42b53c31be6',
  },
  {
    id: 'vat-royal-decrees-fisconet-collection-2026-02',
    title:
      'FisconetPlus collection of the VAT royal decrees updated to 14 February 2026, incl. royal decree no. 41 on proportional fines, copy hosted by CCI Namur',
    url: 'https://www.ccnamur.be/Files/ar.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '823f6b958ee8af8037cf33e870e8f5aa94c6afc9b0b02721ae85718b6d433472',
  },
  {
    id: 'div-vehicle-crossroads-bank-business-glossary',
    title:
      'DIV, Crossroads Bank for Vehicles business glossary v1.5 of 23 December 2025, incl. the Euro standard field V.9 (not law)',
    url: 'https://datafiles.mobilit.belgium.be/DIV/BGlossary/KruispuntbankVoertuigen_BusinessGlossary_NL.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '5730e310b14692a50297bef3f9665fb98b8aa9ab3c7c7aef169f7872050ae5e5',
  },
  {
    id: 'fps-employment-posting-sheet-pc124-en',
    title:
      'FOD WASO posting information sheet for joint committee 124, last changed 13 October 2026 (not law)',
    url: 'https://employment.belgium.be/sites/default/files/content/documents/International/Limosa%20fiches%20EN/Posting124.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '3cb1a18853271e7c8eb3dca7ebb9bfe5e18c764a129c9542bbe2c857886b0072',
  },
  {
    id: 'fps-employment-posting-sheet-pc124-fr',
    title: 'FOD WASO posting information sheet for joint committee 124, French version (not law)',
    url: 'https://emploi.belgique.be/sites/default/files/content/documents/International/Fiches%20Limosa/D%C3%A9tachement124.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '34ba2e7dbe43143cf1e8c8b64b0189344709892017bf2d92b7bd9a7436b55da1',
  },
  {
    id: 'fps-employment-posting-sheet-pc124-nl',
    title:
      'FOD WASO posting information sheet for joint committee 124, Dutch version, last changed 13 October 2026 (not law)',
    url: 'https://werk.belgie.be/sites/default/files/content/documents/Internationaal/Limosafiches/Detachering124.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '0897cd0d1e54745b0cefb45c1b55591b1a0489f0197637b73b021b850b4cd61c',
    excerptOf: {
      originalSha256: '2967e597060b5e18b5fb0e8e1b8d8ac40c1b55fce09ed8110ab59d18c5fc8e29',
      pages: '1-36',
    },
  },
  {
    id: 'constructiv-basic-safety-training-faq',
    title:
      'Constructiv FAQ on basic safety training, with the trainings recognised as equivalent by its management committee (not law)',
    url: 'https://constructiv.be/fr/bien-etre/faq-bien-etre/faq-formation-de-base-en-securite/',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '1c333f775ad2b2c479d2fcfc9aa71bc741f4bcb43a057bd398464600f19f6bea',
  },
  {
    id: 'brussels-roadworks-decree-2019-gazette-annexes',
    title:
      'Brussels government decree of 4 April 2019 executing the road-works ordinance, with its annexes 1 to 6, and the Brussels decree of 28 March 2019 on alternative-fuels infrastructure, as published in the Belgian Official Gazette of 29 April 2019 (excerpt: PDF pages 220 to 266, printed pages 41244 to 41290)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2019/04/29_1.pdf#Page220',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '1b481d95aac55c16b2d2b83f2c62bfb46cd37394df5c47a32a058f4ed7a885f4',
    excerptOf: {
      originalSha256: 'b7257ce8cfc334ec6168da6ca7b3066460437f117d0db94cb5cfb417208f8150',
      pages: '220-266',
    },
  },
  {
    id: 'federal-grid-code-royal-decree-2019-04-22-gazette',
    title:
      'Royal decree of 22 April 2019 establishing a technical regulation for the management of the electricity transmission grid and access to it (federal grid code), as published in the Belgian Official Gazette of 29 April 2019, first edition (excerpt: PDF pages 16 to 151, printed pages 41040 to 41175)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2019/04/29_1.pdf#Page16',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'e5507234d40fb5e57f7c55f4fc6c5e3683f8187b012dbdbfbd8b80d7341aea42',
    excerptOf: {
      originalSha256: 'b7257ce8cfc334ec6168da6ca7b3066460437f117d0db94cb5cfb417208f8150',
      pages: '16-151',
    },
  },
  {
    id: 'asbestos-codex-amendment-royal-decree-2025-12-19',
    title:
      'Royal decree of 19 December 2025 amending the Codex on well-being at work with regard to asbestos',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/12/19/2025009525/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '16469ed4c72dbd3d99f6ce59b566ecd591094608830937a43bcf49bb072c30d2',
  },
  {
    id: 'various-fiscal-provisions-act-2024-05-12',
    title: 'Act of 12 May 2024 on various fiscal provisions',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2024/05/12/2024004641/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '655c83bdd4fe592281fdd9e14b43fd6a2b53c911bf9789b4af74de96b4dc3285',
  },
  {
    id: 'withholding-exemption-amendment-royal-decree-2024-12-20',
    title:
      'Royal decree of 20 December 2024 amending the KB/WIB 92 on the exemptions from paying over payroll withholding tax',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/12/20/2024011886/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'edaa8b9c42ef15834a99cb90184aaa07cf7f5a60bd1390287f77b83948732215',
  },
  {
    id: 'architect-profession-act-1939-02-20',
    title: 'Act of 20 February 1939 on the protection of the title and profession of architect',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1939/02/20/1939022050/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3832ebf4c18f049ee302c7f1c001127f2b7e51ae7a958cc8b90980adae606a73',
  },
  {
    id: 'circular-2020-c-38-withholding-exemption-construction-teams',
    title:
      'Circular 2020/C/38 on the exemption from paying over payroll withholding tax for undertakings doing immovable works in team work on site, FisconetPlus (not law)',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/6856b9ad-2eea-4ad4-a239-90d28f1d6503',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'c31805797d80c51f4a5f47f9521115918c250b72b12ef33908011d86d6f7d7ab',
  },
  {
    id: 'circular-2018-c-73-withholding-exemption-construction-shift-work',
    title:
      'Circular 2018/C/73 on the exemption from paying over payroll withholding tax for shift work, specific measure for immovable works, FisconetPlus (not law)',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/ee644b32-91c3-4d6d-bfd1-4ca0923125c4',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '21d4787f8015116fa4b470cc5657745f43e069e1ff6a99501837128a32c56e38',
  },
  {
    id: 'walloon-environmental-permit-decree-1999',
    title: 'Walloon decree of 11 March 1999 on environmental permits, Wallex consolidation',
    url: 'https://wallex.wallonie.be/eli/loi-decret/1999/03/11/1999027439',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '15bb7a02e532e0c8ad7706abe37af1a3e7047c6412b9f51bf001c5de5191ed2b',
  },
  {
    id: 'walloon-construction-waste-storage-2004',
    title:
      'Walloon government decree of 27 May 2004 on temporary storage of waste on construction or demolition sites, unofficial coordination including 2009 and 2017 amendments',
    url: 'https://environnement.wallonie.be/files/eDocs%20Environnement/legis/pe/peintegr011.htm',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'SECONDARY_SOURCE',
    ext: 'html',
    sha256: '886a5845a62ed26a4877e1bf8f6fb85ed45eb8657d0fce8ddaeff518a7f4ff11',
  },
  {
    id: 'walloon-waste-circularity-decree-2023',
    title:
      'Walloon decree of 9 March 2023 on waste, circularity and public cleanliness, Wallex version of 1 January 2026',
    url: 'https://wallex.wallonie.be/eli/loi-decret/2023/03/09/2023044053/2026/01/01',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e224c39414ca1be0f4991cf3bf20f130e7b324fcf59f917c6ade5bac9e867dfb',
  },
  {
    id: 'flemish-rainwater-decree-2023',
    title:
      'Flemish government decree of 10 February 2023 on rainwater, Codex consolidation applicable on 7 December 2026',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=true&id=1038166',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c9b2685c07804f4f0a04c41dcb3782c9c9b29e55c5dc5eb90617d749cbdd91f0',
  },
  {
    id: 'flemish-energy-ministerial-decision',
    title:
      'Flemish ministerial decree of 28 December 2018 on energy performance, certificates, contractor and installer certification and renovation; consolidated articles, linked annex files not acquired',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1030173',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36',
  },
  {
    id: 'flemish-accessibility-decree-2009',
    title:
      'Flemish government decree of 5 June 2009 on accessibility, Codex consolidation applicable on 7 December 2026',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=true&id=1018282',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6c5bf5bd655d18ab61db65a828ce1c3d2cb6f891632aeafcb6787acff31ae060',
  },
  {
    id: 'flemish-accessibility-amendment-decree-2011-02-18',
    title:
      'Flemish government decree of 18 February 2011 amending various provisions of the Flemish government decree of 5 June 2009 on the regional urban-planning regulation on accessibility (Codex Vlaanderen open data, with its report to the government)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1020108/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '981651254847c41624c8da23eff8538ff4f796c44881c35304e654aa5cbaaac0',
  },
  {
    id: 'flemish-rainwater-guidance',
    title: 'Vlaanderen, Flemish rainwater regulation guidance (text-only snapshot, not law)',
    url: 'https://www.vlaanderen.be/inter/toolbox-toegankelijke-steden-en-gemeenten/ruimtelijke-ordening-en-omgeving/de-vlaamse-hemelwaterverordening',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    sha256: 'a5e1483596c1d6697e4a3c8111bcafb110925dce14f26ec15d6f6c017ebcd0d1',
  },
  {
    id: 'flemish-residential-renovation-obligation',
    title: 'Vlaanderen, residential renovation obligations (text-only snapshot, not law)',
    url: 'https://www.vlaanderen.be/bouwen-wonen-en-energie/kopen-en-verkopen/een-huis-of-appartement-kopen/renovatieverplichting-voor-residentiele-gebouwen',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    sha256: '49aa405d457ae94413a40f5a959456608bf5f8a341ee4759234c17184374998b',
  },
  {
    id: 'flemish-nonresidential-renovation-obligation',
    title: 'Vlaanderen, non-residential renovation obligations (text-only snapshot, not law)',
    url: 'https://www.vlaanderen.be/bouwen-wonen-en-energie/niet-residentiele-gebouwen/verplichtingen-voor-niet-residentiele-gebouwen/renovatieverplichting-voor-niet-residentiele-gebouwen',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    sha256: '0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0',
  },
  {
    id: 'flemish-nonresidential-energy-guidance',
    title:
      'Vlaanderen, energy performance requirements for non-residential buildings (text-only snapshot, not law)',
    url: 'https://www.vlaanderen.be/epc-pedia/info-type-d/wat-is-het-epc-nr/regelgeving-voor-niet-residentiele-gebouwen',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    sha256: 'fff81793bac4c06199f9ae054882b5888e59787fbcd2a2b04aec3e87241d217c',
  },
  {
    id: 'rsz-first-recruitment-reduction',
    title:
      'RSZ DmfA instructions 2026/4, first-recruitment reduction (text-only snapshot, not law)',
    url: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/deductions/structuralreduction_targetgroupreductions/firstengagments.html',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    sha256: '3d2333d50f810789b57fffb0eeddc19c401ca6e0fde9ec67650a6e541dffd93c',
  },
  {
    id: 'rsz-first-recruitment-reduction-2026-12-08',
    title:
      'RSZ DmfA instructions 2026/4, first-recruitment reduction, whole web page with the tables, saved 8 December 2026 (same wording as the text-only snapshot `rsz-first-recruitment-reduction`, which stays for the passages that cite it) (not law)',
    url: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/deductions/structuralreduction_targetgroupreductions/firstengagments.html',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'eaf71880c5c3762950e764691fb7ba9a098128aa834d2f1a4b2f8bd4a6f0a678',
  },
  {
    id: 'rsz-structural-reduction',
    title: 'RSZ DmfA instructions 2026/4, structural reduction (text-only snapshot, not law)',
    url: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/deductions/structuralreduction_targetgroupreductions/structuralreduction.html',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    sha256: '3dcf5a405bc46c09a3d6a0eb9b528ba9eb39f38553e3a996ffc16eafb0619d8d',
  },
  {
    id: 'rsz-target-group-reductions',
    title: 'RSZ DmfA instructions 2026/4, introduction to reductions (text-only snapshot, not law)',
    url: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/deductions/structuralreduction_targetgroupreductions/introduction',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    sha256: 'e84e36fb27cbaf6e6caff14705f3f59462ea5f93a26027b783d3a828aba63356',
  },
  {
    id: 'fps-asbestos-amendment-guidance',
    title:
      'FOD WASO, asbestos regulation amendment, 30 December 2025 (text-only snapshot, not the decree)',
    url: 'https://werk.belgie.be/nl/news/aanpassing-van-de-asbestregelgeving',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    sha256: '9fa6f3a2b35e0314ac9dfa878d762756a6b822575baaa2e83c6aa280a569342a',
  },
  {
    id: 'fps-asbestos-faq',
    title: 'FOD WASO, questions and answers on asbestos (text-only snapshot, not law)',
    url: 'https://werk.belgie.be/nl/themas/welzijn-op-het-werk/chemische-kankerverwekkende-mutagene-en-reprotoxische-agentia-en-11',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    sha256: '439b0f271d82f8cfbf90a7a1cb3b693a667ce6367f1ce83e6c71c2ed3e7cb498',
  },
  {
    id: 'fps-welfare-forms-2026',
    title:
      'FOD WASO, updated welfare models and forms, 31 March 2026 (text-only index; linked forms not acquired)',
    url: 'https://werk.belgie.be/nl/news/welzijn-op-het-werk-nieuwe-en-aangepaste-modellen-en-formulieren-beschikbaar-op-de-website',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    sha256: '565d59a08be746468187a5ea3a327177c3556ccf89a94c8b1fcefe6d54b2338b',
  },
  {
    id: 'programme-act-2026-erratum-gazette-2026-06-19',
    title:
      'Erratum to the Programme Act of 30 May 2026, as published in the Belgian Official Gazette of 19 June 2026, first edition (p. 32763; excerpt: PDF page 105)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2026/06/19_1.pdf#Page105',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '299be4c2defa70c295d1e5cdd0f0850aca7f0efe3d2f75820250faf0da747640',
    excerptOf: {
      originalSha256: '38d4df24bca1a213ebc24f6fdc2114f2013d87363b03413e539ff95458cf5cc8',
      pages: '105',
    },
  },
  {
    id: 'flexi-job-act-2015-11-16',
    title: 'Act of 16 November 2015 on various social provisions, chapter 2 on flexi-jobs',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2015/11/16/2015205102/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd8f45c9008f0d9de5d3d916ed3467c5236636e0a961f7e56be6f2f7de305a9d5',
  },
  {
    id: 'flexi-job-scope-royal-decree-2026-08-30',
    title:
      'Royal decree of 30 August 2026 executing art. 2 of the Act of 16 November 2015 on the scope of flexi-jobs',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/08/30/2026006522/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '384e0c39be41145b1283ed419b7475272f764b6c1b97a5bc740d888b1fe3bec4',
  },
  {
    id: 'flexi-job-scope-amendment-royal-decree-2026-11-29',
    title:
      'Royal decree of 29 November 2026 amending the royal decree of 30 August 2026 on the scope of flexi-jobs',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/11/29/2026008929/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6090ddb401a5392a4b9bfbbb2faa327ed36eb4f2b216b9df773eb27ee3f9dc45',
  },
  {
    id: 'pc124-cao-2026-03-19-meal-vouchers',
    title:
      'PC 124 collective agreement of 19 March 2026 on meal vouchers and the end of the sector eco vouchers',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-004230.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '3e1442dfc22e0a858d9633169863af4b34865d068dda684cbc09f0b01e225077',
  },
  {
    id: 'pc124-cao-2026-07-02-meal-vouchers',
    title:
      'PC 124 collective agreement of 2 July 2026 executing the agreement of 19 March 2026 on meal vouchers',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-013541.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'b4c0cad4ecb9c9edfbcddd88b619a674e767f6c3ae67dd7854d2bbbb33ce85a2',
  },
  {
    id: 'pc124-cao-2026-07-16-flexi-jobs',
    title: 'PC 124 collective agreement of 16 July 2026 on flexi-jobs',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-013831.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '41157be2447cd0c2bbd6090d992925ec2b764692e10d4d5b06bc3b812758885a',
  },
  {
    id: 'pc124-cao-2026-10-15-flexi-jobs',
    title:
      'PC 124 collective agreement of 15 October 2026 on flexi-jobs, replacing the agreement of 16 July 2026',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-015875.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '492dcd54a43e024e5b4b5e8418a64a4807fae47a2857f2ba903abb45241dffd8',
  },
  {
    id: 'pc124-public-holidays-replacement-decision-2026-07-02',
    title:
      'PC 124 decision of 2 July 2026 on replacing public holidays in 2027-2028, Justel record',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/07/02/2026A02043/justel',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3cdaee6e7122225d4fc9e40893e5af4ac476346129c3209e5b9bb40c09aa2f1a',
  },
  {
    id: 'rsvz-index-royal-decree-2025-11-25',
    title:
      'Royal decree of 25 November 2025 on the effect of the consumer price index on collecting self-employed contributions for 2026',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/11/25/2025203558/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'cda962de8a445255f6ede8e5b57ea169988df5991f33ebf661884fb5eac86950',
  },
  {
    id: 'checkinatwork-amendment-royal-decree-2026-09-16',
    title:
      'Royal decree of 16 September 2026 amending the royal decree of 11 February 2014 on the electronic registration of presence on temporary or mobile sites',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/09/16/2026201998/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'FUTURE_EFFECTIVE',
    effectiveFrom: '2027-01-01',
    ext: 'html',
    sha256: 'e80c0ef0262570f626686be1bd681734a2102d9bd47d7404c6ed3c59e127b29b',
  },
  {
    id: 'personal-income-tax-reform-act-2026-07-15',
    title: 'Act of 15 July 2026 reforming personal income tax',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2026/07/15/2026005724/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '90f5feb3ca4bb7f8ff9b7523924c8fae130e60065be9b74af63d3a01b8d3b630',
  },
  {
    id: 'withholding-rules-royal-decree-2026-07-24',
    title: 'Royal decree of 24 July 2026 amending the rules for applying payroll withholding tax',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/07/24/2026005690/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'adaeae73bf1f37cf9daa7272574f27eddbd3262b9112d119116045b719545446',
  },
  {
    id: 'overtime-withholding-royal-decree-2026-07-22',
    title:
      'Royal decree of 22 July 2026 amending the RD/CIT 92 on the withholding exemption for overtime and seasonal fruit and vegetable workers (art. 275^13 CIT 92)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/07/22/2026005926/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'fe6a5bbd7efb98d71f5b6846e190b43ed34962d44a1749d9547aa08bc686cbb2',
  },
  {
    id: 'various-fiscal-provisions-act-2022-12-21',
    title: 'Act of 21 December 2022 with various fiscal provisions',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2022/12/21/2022043130/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '86b3733accffb37da4a7748a075bc7b3636e17d6725c9d5f99a9bb04485cb32a',
  },
  {
    id: 'flexi-job-amendment-act-2026-06-28',
    title: 'Act of 28 June 2026 with various provisions on flexi-jobs',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2026/06/28/2026005019/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bd5021db4fe51336253044f0cd9acd6ddce423c56fdda748b253e426bbbd12ad',
  },
  {
    id: 'various-fiscal-provisions-act-2026-02-10',
    title:
      'Act of 10 February 2026 with various fiscal provisions (art. 35 amends art. 54 of the recovery code)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2026/02/10/2026001286/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5aa080be6cdb28392a4e7d1f0dcdda25f4d5f54a95dfd3d1b8bc80976e739034',
  },
  {
    id: 'constitutional-court-2026-074',
    title:
      'Constitutional Court judgment 74/2026 of 18 June 2026 on consecutive shifts in art. 275^5 CIT 92',
    url: 'https://nl.const-court.be/public/n/2026/2026-074n.pdf',
    how: 'fetch',
    authority: 'CASE_LAW',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '358bc95d244c55b39f7c938af0d4847ac32a4adcda595e42893ba352e6c1e67d',
  },
  {
    id: 'fod-waso-part-time-monitoring',
    title: 'FOD WASO, monitoring the hours of part-time workers (not law)',
    url: 'https://werk.belgie.be/nl/themas/arbeidsreglementering/deeltijdse-arbeid/toezicht-op-de-prestaties-van-de-deeltijdse',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6134a8cc4293a6cb84f4e697f2dddab6b44ea5479569c79bbb2f510a799c3edf',
  },
  {
    id: 'check-inhoudingsplicht-service',
    title:
      'Check inhoudingsplicht, the online check of FOD Financien and RSZ whether an invoice must be withheld for a contractor (not law)',
    url: 'https://checkinhoudingsplicht.be/',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '0c764a0b6642e1cc0e2902f41833a6fc818bf71b87bb7f88dace17391ea05393',
  },
  {
    id: 'gazette-1990-03-16-part-time-control-decree',
    title:
      'Royal decree of 8 March 1990 on the control of deviations from the normal schedule of part-time workers, with its annexed model of the control document, as published in the Belgian Official Gazette of 16 March 1990 (excerpt: PDF pages 14 to 16, Gazette pages 4842 to 4844)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/1990/03/16_1.pdf#Page14',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '451add98df42d43ec138b93c3bf76b6e52e13036e118079fe69aa5a420786f95',
    excerptOf: {
      originalSha256: '0210ac3e72fab9f13a5d7602edd2a7bd7c59f7382b89efa718328d638bae3a0d',
      pages: '14-16',
    },
  },
  {
    id: 'securex-part-time-control-document-form',
    title:
      'Securex, form for the control document of deviations from a part-time schedule (not law)',
    url: 'https://www.securex.be/getattachment/abac6d81-0c9f-44e9-8ef3-21a06deb424d/902N011_LR.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '5983d2ac8db2a500e1749bdd380a1d8ad434ebaa31cea43e295ed0a04f9ab121',
  },
  {
    id: 'circular-2026-c-88-overtime-voluntary-horeca',
    title:
      'Circular 2026/C/88 on the tax exemption of voluntary overtime and overtime in the hospitality sector, FisconetPlus (not law)',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/06f9b7f6-05c4-4f66-a7d4-8d673c13d25c',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'cf3278ad2f0170482799b85fa575926ed5bf1f1d7fb6899e0bfac556c4d54680',
  },
  {
    id: 'income-tax-code-art-154bis-income-2025',
    title:
      'Income Tax Code 1992, art. 154bis (tax reduction for overtime with overtime pay), version for income 2025, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/ee028bb0-487d-4930-bf89-c7d72182609e',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '5650099328412c6ee9838b2dcf1069379fa7deaec44361662062df119d17d0b3',
  },
  {
    id: 'income-tax-code-art-154bis-income-2026',
    title:
      'Income Tax Code 1992, art. 154bis (tax reduction for overtime with overtime pay), version for income 2026, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/8b0d4c68-3b33-48f4-8d49-ae89cdfc7ea5',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '87b8f434829b34b07943e9f2063fa184f44c56b0644c245d1f3b8ef06816318f',
  },
  {
    id: 'income-tax-code-art-154bis-income-2027',
    title:
      'Income Tax Code 1992, art. 154bis (tax reduction for overtime with overtime pay), version for income 2027, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/0d66a2e6-eeb2-4c67-ae3b-74909a15ba41',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'FUTURE_EFFECTIVE',
    effectiveFrom: '2027-01-01',
    ext: 'fisconet',
    sha256: 'b12e1cbfed96414d21972011915172feb6001ca66810998f0400f9b6ee477f7f',
  },
  {
    id: 'fisconet-automatic-indexation-aj-2027',
    title:
      'FOD Financien notice on the automatic indexation of income taxes, income 2026, assessment year 2027 (art. 178 WIB 92 coefficients and indexed amounts, including the flexi-job exemption and the team-work hourly wage), FisconetPlus, updated to the Act of 15 July 2026',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/e3a471be-e270-4962-9fbf-67ce0d7571f0',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '24e4199cbe985aa4874a119d7d3dac53bd0109406209af3530399baafbd92fb5',
  },
  {
    id: 'fisconet-automatic-indexation-aj-2026',
    title:
      'FOD Financien notice on the automatic indexation of income taxes, income 2025, assessment year 2026 (art. 178 WIB 92 coefficients and indexed amounts), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/f0253daa-a6d4-4c16-a02b-f663da7f1f81',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'ce1df74c59ac79059b40b56b6e9bc13e107e761435771ea44723519a5763becf',
  },
  {
    id: 'recovery-code-art-14',
    title:
      'Code of amicable and forced recovery of tax and non-tax claims (WMGI), art. 14 (interest), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/c6506c58-2ab6-4b74-b56f-ae021483f981',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '150f99f5645359aa252ad2c77fb874a09b12dfd3913a3c4361dac7217fe81daa',
  },
  {
    id: 'recovery-code-art-21',
    title:
      'Code of amicable and forced recovery of tax and non-tax claims (WMGI), art. 21 (seizure limits), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/50fd46b4-9e24-4591-a20f-145d416ef618',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'c0c52a3774dc8c4772960dd691f551da3b8d94f73ccef3fa9353a6a45a1f711c',
  },
  {
    id: 'economic-growth-social-cohesion-act-2018-03-26',
    title: 'Act of 26 March 2018 on strengthening economic growth and social cohesion, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2018/03/26/2018011490/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'edbd6fb55bc6c3128d8fe88e855a64d31372bc965cb89a9ddca6fc74b7a253c5',
  },
  {
    id: 'various-tax-provisions-act-2019-04-28',
    title:
      'Act of 28 April 2019 on various tax provisions and amending art. 1, § 1ter, of the Act of 5 April 1955, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2019/04/28/2019041029/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5c2c41b35328c0b2eedc609573e12826034db84591f9070dd7df01a74f9a11e5',
  },
  {
    id: 'various-tax-provisions-act-2019-05-02',
    title: 'Act of 2 May 2019 on various tax provisions 2019-I, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2019/05/02/2019012436/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '47450d1d9c5dce5988ce730877eac542cc7012d78e1241f91c60d16afe3bedbe',
  },
  {
    id: 'agency-agreement-team-work-royal-decree-2024-09-16',
    title:
      'Royal decree of 16 September 2024 setting how recognised temporary work agencies prove the agreement for the art. 275/5 WIB 92 team-work withholding exemption, and correcting art. 95/2 KB/WIB 92, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/09/16/2024008783/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ab2d13c303cd238a3efe5bd0a0f1b465db4c7c50a08ec6f8db54e1daaee28624',
  },
  {
    id: 'criminal-code-book-1-introduction-act-2024-02-29',
    title:
      'Act of 29 February 2024 introducing Book I of the Criminal Code (with its commencement), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2024/02/29/2024002052/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ada2157afe2f40942a7cf2a6718ce40fa5dbc8ded41328d9496122c57fb1aa29',
  },
  {
    id: 'criminal-code-book-2-introduction-act-2024-02-29',
    title:
      'Act of 29 February 2024 introducing Book II of the Criminal Code (with its commencement), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2024/02/29/2024002088/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '996f8ffcbbbb2e6903995110156dfc1d0b365a990cb624fff8e3c175273814bc',
  },
  {
    id: 'income-tax-code-art-31-income-2026',
    title: 'Art. 31 WIB 92 (remuneration of employees), version for income 2026, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/ea32d2c1-75e8-4b00-bec5-92c8b54608eb',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '9a8aae3c675ac7d9070067c3aefe310c70bc9431b16565c88d1b7ea235481d56',
  },
  {
    id: 'recovery-code-art-13',
    title:
      'Code of amicable and forced recovery of tax and non-tax claims (WMGI), art. 13 (payment demand), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/be33d1b4-278b-4933-ae07-d9488008a95c',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '6fe5d0eafda2a7649d57e366e8d8e1ad8b46dbc47ede04db839d7c319c5f60d6',
  },
  {
    id: 'income-tax-code-art-289ter-1-income-2026',
    title: 'Art. 289ter/1 WIB 92 (fiscal work bonus), version for income 2026, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/5403364d-120e-4c43-8945-ac770f1228f6',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '740a4a152765161313cebf4d070ee6d605b909c14ec1b4504b3d75cf2ab1144c',
  },
  {
    id: 'income-tax-code-art-289ter-1-income-2027',
    title: 'Art. 289ter/1 WIB 92 (fiscal work bonus), version for income 2027, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/a0f80cdc-2e3c-4d92-84f8-fe1a0949263d',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'e22d27bf98412d5b35901177dfdf0d7e0758e27d473cd87fa6e1f1f998c8f1e6',
  },
  {
    id: 'vat-circular-2025-c-44',
    title:
      'VAT circular 2025/C/44 of 10 July 2025 on a tolerance for VAT on supplies under the demolition and reconstruction scheme from 1 July 2025, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/bdd08a9c-40d3-44c8-868e-5c65d30ef506',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '5590ac0a6cef78caf0d24b2773e1812af9a57ec7673d26ec490e81c6f7187e8c',
  },
  {
    id: 'interest-act-1865-05-05',
    title:
      'Act of 5 May 1865 on loans with interest (art. 2, § 3: the legal interest rate in tax matters), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/da7e0caf-3428-43aa-ab80-30410a15beca',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '33316120fe81c882ef7af1c9a3ae41088b032a8c90ac73d5cc3b54414eea1e9c',
  },
  {
    id: 'legal-interest-rate-notice-2026-01-30',
    title: 'Notice of 30 January 2026 on the legal interest rate for 2026, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/38e5d908-8ee1-4bd5-a65d-dd30fa8e6b5e',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '0fd15e666ded41540ee39e11a99426c22457116af0ddb1b84808210ee3367a9d',
  },

  {
    id: 'criminal-code-harmonisation-act-2026-03-30-ii',
    title:
      'Act of 30 March 2026 harmonising the statutory provisions of Justice with the Criminal Code of 29 February 2024 II, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2026/03/30/2026002492/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '909496c93337aae110aba5424aaeb94ac41edfb21f47fff825954dae7ca00873',
  },

  {
    id: 'itc-royal-decree-art-95-2-income-2027',
    title:
      'Art. 95² KB/WIB 92 (two withholding-tax returns for exemptions from paying over), version for income 2027, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/971ed762-6728-4a00-a8d3-5d96fa8257f9',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'edf7d03c2c539b59870762dc0092834122b157d4dd69ebd3085444703e3b47b1',
  },
  {
    id: 'itc-royal-decree-art-95-2-historical',
    title:
      'Art. 95² KB/WIB 92 (two withholding-tax returns for exemptions from paying over), historical versions, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/b46956b6-0ebb-4ff0-9567-81efed0c4614',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'af7c01cc7bd8dc67fec740b0b27235aafc3e01aec5190a4c2f501a706e0b9ae7',
  },
  {
    id: 'itc-royal-decree-annex-iiiter-income-2026',
    title:
      'Annex IIIter KB/WIB 92 (proof modalities for exemptions from paying over withholding tax), version for income 2026, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/efe4ab09-414c-44f0-b048-d2639846dfca',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'd82877eb788148e956689127cfe3b368b3ff4c13ab59ed1eddaf75a304b92d86',
  },
  {
    id: 'itc-royal-decree-annex-iiiter-income-2027',
    title:
      'Annex IIIter KB/WIB 92 (proof modalities for exemptions from paying over withholding tax), version for income 2027, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/9bb12a94-0009-455d-b55a-4913b02b5e2d',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'd82877eb788148e956689127cfe3b368b3ff4c13ab59ed1eddaf75a304b92d86',
  },
  {
    id: 'income-tax-royal-decrees-amendment-2020-12-20',
    title:
      'Royal decree of 20 December 2020 amending various royal decrees on income taxes (art. 12: art. 95/2 KB/WIB 92 construction team work from 2018; art. 14: code 57 in annex IIIbis), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2020/12/20/2020044549/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a96b3eb4d59f3f4afd5777a518cd2b2ac73d6d1d04e576792e4f66c7468ae63f',
  },
  {
    id: 'chamber-doc-56-1526-008-flexi-job-plenary-amendment',
    title: 'Chamber dossier 56K1526: amendments tabled in plenary, 18 June 2026 (document 008)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1526/56K1526008.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '2c96aa5dd8f31649a15b280c5c4f41877b1427838367cfed1a263d84b1d8ea38',
  },
  {
    id: 'chamber-doc-56-1526-009-flexi-job-text-plenary',
    title: 'Chamber dossier 56K1526: text adopted by the plenary, 18 June 2026 (document 009)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1526/56K1526009.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'f284bc0d6b37712541bce8b35aaedfc9e6f7c67d9f7113d43bc8003f5ea13ebb',
  },
  {
    id: 'chamber-doc-56-1378-028-programme-act',
    title: 'Chamber dossier 56K1378: text adopted by the committees, 24 March 2026 (document 028)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1378/56K1378028.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '5bf07b6d9ec88d26dbc4d65fcacd81cf0f1706157b5747549740bba6fe04e368',
  },
  {
    id: 'chamber-doc-56-1378-037-programme-act',
    title:
      'Chamber dossier 56K1378: articles adopted by the plenary under art. 95, third paragraph, of the Rules, 13 May 2026 (document 037)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1378/56K1378037.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'eb8d0a778a605fd055bb008482a54db93f89aac904f8bc428d2091a07f7c9446',
  },
  {
    id: 'chamber-doc-56-1378-042-programme-act',
    title: 'Chamber dossier 56K1378: text adopted by the plenary, 28 May 2026 (document 042)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1378/56K1378042.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'ad970ff16566355d367db3e25bc3d255cb8e9bab1dde2a5e7f2b2ca366bc5bdb',
  },
  {
    id: 'flexi-job-amendment-act-2026-06-28-fr',
    title:
      'Loi du 28 juin 2026 modifiant la réglementation des flexi-jobs, texte Justel en français',
    url: 'https://www.ejustice.just.fgov.be/eli/loi/2026/06/28/2026005019/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b851bcd17d1c29d293e4e035ee046658190cd2914aec8f346564fa1a0aaa3915',
  },
  {
    id: 'council-of-state-advice-74803-programme-act-2023',
    title:
      'Council of State advice 74.803/1-2-3-4 of 10 November 2023 on the preliminary draft Programme Act (2023)',
    url: 'https://www.raadvst-consetat.be/dbx/adviezen/74803.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'd8ccb7c755c9c38a20c98a2117cb0cd1ebfa55474a982f43ef9facd76db46e02',
  },
  {
    id: 'rsz-withholding-billretainment-test-scenarios-v2-1',
    title: 'RSZ BillRetainment webservice v2.1: test scenarios for the simulation environment',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/30bis/documents/pdf/testscenario_billRetainment_v2.1_sim_N.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '1ac09c7c10494668e101573ba4d7ae8e92359c96a83daf70de6e0af968322530',
  },
  {
    id: 'news-flexi-job-scope-2026-06-22',
    title:
      'Council of Ministers of 20 June 2026, draft royal decree on the scope of flexi-jobs, news.belgium.be (not law)',
    url: 'https://news.belgium.be/nl/node/44283/pdf',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'e7f9343da32ce479ba851c69c29828567f4ce6786c699479d964ccca9ead89a3',
  },
  {
    id: 'news-pc121-flexi-exclusion-2026-10-02',
    title:
      'Council of Ministers, draft royal decree excluding joint committee 121 (cleaning) from flexi-jobs, news.belgium.be, 2 October 2026 (not law)',
    url: 'https://news.belgium.be/nl/uitsluiting-paritair-comite-voor-de-schoonmaak-uit-het-toepassingsgebied-van-de-flexi-jobs',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e2d2206ebd9e9b42e60bd9a02cac6f58c36d07018beb85e2760ded08e730df30',
  },
  {
    id: 'rsz-dmfa-check-in-at-work',
    title: 'RSZ, DmfA instructions, obligations towards RSZ, Checkinatwork (not law)',
    url: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/obligations/obligations_nsso/check_in_at_work.html',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'aee7283c6f5b66670ee36aefd7b75833a5336beda28b9d8833275a78707a1429',
  },
  {
    id: 'liantis-checkinatwork-postponement-2026-09-11',
    title:
      'Liantis, postponement of the extended presence registration for works in immovable property (not law)',
    url: 'https://www.liantis.be/nl/nieuws/uitstel-uitbreiding-verplichte-aanwezigheidsregistratie-bij-werken-onroerende-staat',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'html',
    sha256: '04fdfcd8f74411e5784e799027b9bea5c7803e3d3a2fd41fac19ee7bec3f0bd7',
  },
  {
    id: 'liantis-rsvz-withholding',
    title: 'Liantis, withholding for social debts at RSVZ (not law)',
    url: 'https://www.liantis.be/nl/inhoudingsplicht-voor-sociale-schulden-bij-het-rsvz',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'html',
    sha256: '5a8b0c8ed229fd0e7bd923d9dcc887c898c850303ae3419881a296f2b7179748',
  },
  {
    id: 'oeccbb-inasti-withholding-2026-10-26',
    title:
      'OECCBB blog, INASTI withholding, art. 15/1 of royal decree no. 38 applicable on 30 October 2026, French (not law)',
    url: 'https://blog.oeccbb.be/fr/article/obligation-de-retenue-inasti-larticle-151-de-lar-n-38-applicable-au-30-octobre-2026/32770',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'html',
    sha256: '45be30dd6abe744e5c52aae9af78eeaa5e81119352eac6c7cbf6871f6fe70417',
  },
  {
    id: 'programme-act-2025-07-18',
    title: 'Programme Act of 18 July 2025',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2025/07/18/2025005578/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '285f1f74b665807e81ffec4a26c47557ad2ef6c3aadf671bd2cbcede71c33810',
  },
  {
    id: 'overtime-annex-iii-royal-decree-2025-08-18',
    title: 'Royal decree of 18 August 2025 amending annex III of the RD/CIT 92 on overtime',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/08/18/2025005810/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5cf243c9213dc12fcc8867a65e64da13cd01bc59f883924a28fc489214d0a971',
  },
  {
    id: 'withholding-tax-royal-decree-2024-12-12',
    title:
      'Royal decree of 12 December 2024 amending the RD/CIT 92 on professional withholding tax',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/12/12/2024011273/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '74de916870c027b3120010ccd8b2e1811f745c0a6f4d14accc10059894fd564a',
  },
  {
    id: 'belcotax-on-web-preopening-brochure-2026-11-03',
    title:
      'FOD Financien, Belcotax-on-web pre-opening brochure, version 2.0 of 3 November 2026 (not law)',
    url: 'https://financien.belgium.be/sites/default/files/downloads/161-brochure-preopening-belcotax-on-web-20261103.pdf',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '92a8176d036c854577d5426491f08b7c4facf729957cf2e914c69bf2da625312',
  },
  {
    id: 'news-rsvz-withholding-2026-09-28',
    title:
      'news.belgium.be, RSVZ guides companies before the invoice withholding starts, 28 September 2026 (not law)',
    url: 'https://news.belgium.be/nl/inhoudingsplicht-op-facturen-het-rsvz-begeleidt-de-ondernemingen-voor-de-regeling-ingaat',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '23fd20c0207c1cff51543687f9b66bf68aec537dec9af197b67aca95ba3118a9',
  },
  {
    id: 'news-construction-check-out-2026-02-14',
    title:
      'news.belgium.be, electronic registration when leaving a construction site, 14 February 2026 (not law)',
    url: 'https://news.belgium.be/nl/verplichting-inzake-elektronische-registratie-bij-het-verlaten-van-een-bouwplaats',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b47cadac8e569e4225a7706928e4482cf8f2cb9de53f0c48b87660ffc0485418',
  },
  {
    id: 'beswic-check-out-at-work-2026-10-09',
    title:
      'Beswic (FOD WASO), Check Out at Work implementing decree published, 9 October 2026 (not law)',
    url: 'https://beswic.be/nl/nieuws-en-evenementen/check-out-work-uitvoeringsbesluit-verschenen',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3e0d46ff8c319c4551c81d5fad7c156aa52b70ad9e882b19ebb9a8d37b689818',
  },
  {
    id: 'hrpbw-advice-281-check-out-construction',
    title:
      'High Council for Prevention and Protection at Work, advice 281 of 2 June 2026 on the draft check-out royal decree (not law)',
    url: 'https://werk.belgie.be/sites/default/files/content/documents/Welzijn%20op%20het%20werk/Adviezen%20Hoge%20Raad/Adv281_D299_Checkout_Bouw.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'c3c8ba1b86b2772b88dac5eb2086218b23a0d62adaf01ef775329ca270a23d09',
  },
  {
    id: 'nar-advice-2465-attendance-registration',
    title:
      'National Labour Council, advice 2.465 of 21 October 2025 on attendance registration for works in immovable property (not law)',
    url: 'https://cnt-nar.be/sites/default/files/documents/nl/advies-2465.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '7e2f88f747051ae8a9c4305a39c23df7db767a4020584c117fecd97b1462d956',
  },
  {
    id: 'rsz-ciao-leaflet-construction',
    title:
      'RSZ, Check in and out at work leaflet for works in immovable property and ready-mixed concrete (not law)',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/ciao_leaflet_nl.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '2b890c0beb810890211bc0912b0b53c422f8809e7ad3cab9b75c635c93db5f23',
  },
  {
    id: 'chamber-dossier-56k1378-programme-act-2026',
    title: 'Chamber of Representatives, dossier 56K1378, Programme Act of 30 May 2026 (not law)',
    url: 'https://www.dekamer.be/FLWB/html/56/N/56K1378.html',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'html',
    sha256: 'aa84355798a5a146beed37786b855c4564b559715fb31ff7974c9707047080e9',
  },
  {
    id: 'chamber-dossier-56k1526-flexi-jobs-act-2026',
    title:
      'Chamber of Representatives, dossier 56K1526, Act of 28 June 2026 on flexi-jobs (not law)',
    url: 'https://www.dekamer.be/flwb/html/56/N/56K1526.html',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'html',
    sha256: 'b9d9575e96bf3134da9e0cdb9777a7d83795e1ceee231bebd4d744659caa07cd',
  },
  {
    id: 'chamber-dossier-56k1243-income-tax-reform-2026',
    title:
      'Chamber of Representatives, dossier 56K1243, personal income tax reform Act of 15 July 2026 (not law)',
    url: 'https://www.dekamer.be/flwb/html/56/N/56K1243.html',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'html',
    sha256: '53862a69e4ba9b42cbc67d9ae36639d7ea19856ace837bdf8a8dfa1b8656d9f9',
  },
  {
    id: 'rsz-ciao-employer-page',
    title: 'RSZ, Check in and out at work, employer page (not law)',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/index.htm',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd549d931c9183ef1454d1a33123ffeaf8079cdedf36851c1d678383dcdd69283',
  },
  {
    id: 'rsz-ciao-who',
    title: 'RSZ, Check in and out at work, who uses the online service (not law)',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/general/who.htm',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8fa165604a80d66cd2a6a30d686f729a64e047c8ce77892175d184c323a605df',
  },
  {
    id: 'rsz-catena-chain-declaration-faq',
    title: 'RSZ, chain declaration (Catena) FAQ (not law)',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/ddt/general/faq.htm',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bb243c4d3100f85507e4c3b65460aac81ccc07b7f1d8ce895a81d837a7edfaba',
  },
  {
    id: 'fin-overtime-immovable-works-page',
    title:
      'FOD Financien, overtime for works in immovable property, withholding tax exemption page (not law)',
    url: 'https://financien.belgium.be/nl/ondernemingen/personeel_en_loon/bedrijfsvoorheffing/vrijstellingen/overwerk-werken-onroerende-staat',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b993c8a30e1d1b617b0e4bdbbe0a7c7a65be9f89170cfde9138cf516a73b245d',
  },
  {
    id: 'fod-waso-part-time-variable-schedules',
    title: 'FOD WASO, part-time work with variable schedules (not law)',
    url: 'https://werk.belgie.be/nl/themas/arbeidsreglementering/deeltijdse-arbeid/deeltijdse-arbeid-variabele-werkroosters',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6916e53fc4c63589fd33a725ee079df8edf58c443fea39494532bca59a2653da',
  },
  {
    id: 'fod-waso-part-time-fixed-schedules',
    title: 'FOD WASO, part-time work with fixed schedules (not law)',
    url: 'https://werk.belgie.be/nl/themas/arbeidsreglementering/deeltijdse-arbeid/deeltijdse-arbeid-vaste-werkroosters',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3ed5e8a8c42b15fab66b75b745ee1da3e73e0cb91522810580dac5bb1401ebc2',
  },
  {
    id: 'fod-waso-part-time-extra-hours-premium',
    title: 'FOD WASO, part-time work, additional hours and overtime premium (not law)',
    url: 'https://werk.belgie.be/nl/themas/arbeidsreglementering/deeltijdse-arbeid/deeltijdse-arbeid-bijkomende-uren-en-overloon',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ddf95c122fbedb8d51b7169c72d431f1e0dbeb21060ec544255d1a7254c47ca3',
  },
  {
    id: 'rva-legal-bases',
    title: 'RVA, legal bases of the RVA (not law)',
    url: 'https://www.rva.be/documentatie/wettelijke-basissen-rva',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '51b7b573558a3873e7554e9d8e101f95a7f6242b601deda071527a0a77609427',
  },
  {
    id: 'rva-temporary-unemployment-annual-holiday-closure',
    title: 'RVA, temporary unemployment for closure during the annual holiday (not law)',
    url: 'https://www.rva.be/werkgevers/tijdelijke-werkloosheid/tijdelijke-werkloosheid---sluiting-ingevolge-jaarlijkse-vakantie',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '818460da976304b0a7c2df286ea4e5583e27d504191eecc6583c5b8659bded2c',
  },
  {
    id: 'fod-waso-working-time-and-reduction',
    title: 'FOD WASO, working time and reduction of working time (not law)',
    url: 'https://werk.belgie.be/nl/themas/arbeidsreglementering/arbeidsduur-en-rusttijden/arbeidsduur-en-vermindering-van-arbeidsduur',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'eddfa79b54faea4a9516c07963ca3d22e8783297520f9d36f43a78baf940e624',
  },
  {
    id: 'fod-waso-posting-minimum-paid-holiday',
    title:
      'FOD WASO, posting to Belgium, working conditions to respect, minimum paid annual holiday (not law)',
    url: 'https://werk.belgie.be/nl/themas/internationaal/detachering/na-te-leven-arbeidsvoorwaarden-geval-van-detachering-naar-4',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f6e28b9d401b19fb2912d5c4ab74d5f290aafbd3177a7860dbb69766ff3f2c6d',
  },
  {
    id: 'fod-waso-eco-cheques',
    title:
      'FOD WASO, eco-cheques (EUR 10 a cheque, EUR 250 a year; amendments up to agreement no. 98/12 of 24 February 2026) (not law)',
    url: 'https://werk.belgie.be/nl/themas/verloning/ecocheques',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'fe41bc7797bbc1cdb407bcc96262a87066a4fe2cbbffc2995d943de82154fa7e',
  },
  {
    id: 'fod-waso-posting-working-conditions',
    title:
      'FOD WASO, working conditions to respect when posting workers to Belgium; the eight-day exemption applies only to work outside the construction sector; cites no royal decree (not law)',
    url: 'https://werk.belgie.be/nl/themas/internationaal/detachering/na-te-leven-arbeidsvoorwaarden-geval-van-detachering-naar-belgie',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '05cc0b2126fee9e86266458e4425c589d499fc0a7c87e1bd25c581f6444c5ad5',
  },
  {
    id: 'rsz-dmfa-working-time-codification',
    title: 'RSZ, DmfA instructions, codification of working time (not law)',
    url: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/fill_in_dmfa/dmfa_fillinrules/servicedatadeclaration/workingtimecodification.html',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '0e3998b92a112e9a247487eae1a3f82f820aae8f8fed4907aa37c961a8ba7a30',
  },
  {
    id: 'rsz-dmfa-declaration-method-worker-services',
    title: 'RSZ, DmfA instructions, how to declare worker services (not law)',
    url: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/fill_in_dmfa/dmfa_fillinrules/servicedatadeclaration/declarationmethod_workerservices.html',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '9db42fb048fcd3120741953ec983027da8b750c58300eecde8349124ace09199',
  },
  {
    id: 'rsz-checkinatwork-citizen-page',
    title: 'RSZ, Checkinatwork, citizen page (not law)',
    url: 'https://www.socialsecurity.be/citizen/nl/static/applics/checkinatwork/index.htm',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ad6ecd6a7709d10bc65aeb402872ea712db2b615e0f9119a27d2b96ee28db5bd',
  },
  {
    id: 'workinginbelgium-check-in-and-out-at-work',
    title: 'Working in Belgium, Check In and Out at Work (not law)',
    url: 'https://workinginbelgium.fgov.be/nl/checkinandoutatwork.html',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '192fb56922692b91ef4190d163872a14297db72bb99ab8b1041a7c1035cc51db',
  },
  {
    id: 'part-time-deviation-control-royal-decree-1990-03-08',
    title:
      'Royal decree of 8 March 1990 implementing the Programme Act of 22 December 1989 on the control of deviations from the normal schedule of part-time workers, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1990/03/08/1990012105/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '04664a6455a8ce8337075ee87682ab5e010374ceb1c9220aa897a5f844d3644a',
  },
  {
    id: 'rsz-checkinatwork-portal',
    title:
      'RSZ, Checkinatwork portal page with the notice that check in and out for works in immovable property starts on 1 April 2027 (not law)',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/index.htm',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '02f190d403ca9a68fb8c722f79599d10db2fcfd2eae31a6267765321f77b386c',
  },
  {
    id: 'rsz-dmfa-flexi-scope',
    title: 'RSZ, DmfA instructions, flexi-jobs, scope (not law)',
    url: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/socialsecuritycontributions/calculationbase/flexi/scope.html',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'dd0b99e779eab1574842e67fbe0ae14b8d82e8208fb29ea8bf5d98e25c1782d0',
  },
  {
    id: 'fod-waso-flexi-job-contract',
    title: 'FOD WASO, the flexi-job employment contract (not law)',
    url: 'https://werk.belgie.be/nl/themas/arbeidsovereenkomsten/bijzondere-arbeidsovereenkomsten/flexi-jobarbeidsovereenkomst',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b2ba0705c41902bd2ad815abded6cc3b0c56fb836af792ad5a163cce4b28ec09',
  },
  {
    id: 'belcotax-on-web-brochure-income-2026',
    title: 'FOD Financien, Belcotax-on-web brochure, income 2026 (not law)',
    url: 'https://financien.belgium.be/sites/default/files/downloads/161-brochure-belcotax-on-web-2026-nl.pdf',
    how: 'browser',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'be2170e4155eec7b39bb90064dbaf09b8dedd6173ec5cb4fee85fa24a930a367',
  },
  {
    id: 'circular-2024-c-6-overtime',
    title:
      'Circular 2024/C/6 on the tax reduction and withholding exemption for overtime, temporary increase of the number of tax-favoured overtime hours, FisconetPlus (not law)',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/c03c9147-b592-4580-8131-667995dd00d3',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'ed0d4d55de51015e54d00d2312dde8cf47515da6da293bddf0998dd74f978ea7',
  },
  {
    id: 'circular-2025-c-53-overtime',
    title:
      'Circular 2025/C/53 on the tax reduction and withholding exemption for overtime, extension of the temporary increase, FisconetPlus (not law)',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/0cee02a9-0fd3-4b90-bd61-d4d2b6c84a71',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '31df72354ee37979783f9598fa62020b525253e34103e677f9051d1bc006d1a5',
  },
  {
    id: 'circular-2026-c-40-overtime-road-rail-works',
    title:
      'Circular 2026/C/40 on the number of tax-favoured overtime hours for road and railway works, FisconetPlus (not law)',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/6e079065-69fb-4791-abae-e796dfd828b7',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '972c55af279d12d7daf5200e38826afa3e171f9cb6dc8dcfdc9ad1a2dee84dfe',
  },
  {
    id: 'liantis-flexi-job-sector-exclusions',
    title: 'Liantis, waiting for new sectors that exclude flexi-jobs (not law)',
    url: 'https://www.liantis.be/nl/nieuws/wachten-op-nieuwe-sectoren-die-flexi-jobs-uitsluiten',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'html',
    sha256: 'e7370d55222777ff69caeb50f8d5eecd414b732e5eff444d9aeda2cbab011e9e',
  },
  {
    id: 'securex-withholding-construction-cleaning-faq',
    title: 'Securex, FAQ on withholding on invoices in construction and cleaning (not law)',
    url: 'https://www.securex.be/nl/lex4you/zelfstandige/rechten-plichten/hoofdberoep/plichten/obligation-de-retenue-dans-le-secteur-du-nettoyage-et-de-la-construction/verplichting-tot-inhouding-op-factuur-sector-bouw-en-schoonmaak-faq',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'html',
    sha256: 'eba1903df7a70fbd91f3b0974aeb640d6b93461cfc3df4885c0f4df8ad54b0ed',
  },
  {
    id: 'dlpa-withholding-self-employed-2026-10-01',
    title:
      'DLPA, withholding extended to the social status of the self-employed from 1 October 2026 (not law)',
    url: 'https://www.dlpa.be/nl/nieuws/publicaties/uitbreiding-inhoudingsplicht-naar-sociaal-statuut-van-zelfstandigen-vanaf-1-oktober-2026',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'html',
    sha256: 'adb8c6f8d5a5cf79cdd8102626a3b3621ae4268bc20f8cea0ea8707e87c6ff90',
  },
  {
    id: 'income-tax-code-art-275-1-income-2026',
    title:
      'Income Tax Code 1992, art. 275^1 (overtime withholding exemption), version for income 2026, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/c5822a05-5df4-4616-bb3b-d5982e6a79fb',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'f807ea0d802d738b78c7fc8b009195499ce61c4063883afbaa50891e40f10749',
  },
  {
    id: 'income-tax-code-art-275-1-income-2027',
    title:
      'Income Tax Code 1992, art. 275^1 (overtime withholding exemption), version for income 2027, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/5ca83d3f-5331-401c-aaa1-444df5ccd9ca',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'FUTURE_EFFECTIVE',
    effectiveFrom: '2027-01-01',
    ext: 'fisconet',
    sha256: '21fabee24d85a78542ad8318c9e9edd85a3d7511cfd190aa07e4e3440eff6485',
  },
  {
    id: 'income-tax-code-art-275-1-historical',
    title:
      "Income Tax Code 1992, art. 275^1 (overtime withholding exemption), FisconetPlus's historical versions, including the version before the Act of 15 July 2026 (130 hours, 180 for pay up to 31 December 2025, 180 for immovable works with a registration system), FisconetPlus",
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/93bc5343-9485-49f8-b4a3-3ab8968c2652',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'c2dd1f8bb83afda8d57b217541974d71dc8cefaedf94e5e52ae732bf1a065e49',
  },
  {
    id: 'itc-royal-decree-annex-iii-income-2025',
    title:
      'Royal decree implementing the Income Tax Code 1992 (KB/WIB 92), annex III (withholding-tax scales and rules, incl. rule 45.2 on overtime), version for income paid from 1 January 2025, FisconetPlus text',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/2502b5fe-c33a-41e3-ae55-efde64bd4b89',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'cf1c44b7363ae84f71e42abfa58148aa50ab0052c4ba0d554c5d9455438e2098',
  },
  {
    id: 'itc-royal-decree-annex-iii-income-2026',
    title:
      'Royal decree implementing the Income Tax Code 1992 (KB/WIB 92), annex III (withholding-tax scales and rules, incl. rule 45.2 on overtime), version for income paid from 1 January 2026, FisconetPlus text',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/7749a105-960f-4635-a817-1a20c15cc0fa',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '49c11c0cccd8bcdd531e4f8802f170853c451a184200abd4182c62d029e50fe2',
  },
  {
    id: 'itc-royal-decree-annex-iiibis-income-2026',
    title:
      'Royal decree implementing the Income Tax Code 1992 (KB/WIB 92), annex IIIbis (codes of the second withholding-tax return, incl. the overtime codes and their special rules), version for income 2026, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/2780361c-469b-440b-8954-9487996d0c92',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'b7f92b519b609130d1d866ac6419b7f6852c748ab2bd5eebce4d94b870c72a97',
  },
  {
    id: 'fisconet-notice-fiche-281-10-income-2025',
    title:
      'FOD Financien notice to employers on fiche 281.10 (wages), income 2025, version 1 of 23 January 2026, incl. box 18 a) on overtime for immovable works with a registration system (not law), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/3a0c51e3-6a1c-4eb9-a305-81a2580a6bee',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'aa873703938ef4f8c49fdfc02be5ac31a7ad7306a230f8b88f0684cbd4d06bbb',
  },
  {
    id: 'income-tax-code-art-275-5-income-2026',
    title:
      'Income Tax Code 1992, art. 275^5 (withholding exemption for shift, night and construction team work), version for income 2026, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/deefddd7-f0dd-4775-a9fb-ddccb4267ac4',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'f624083b76544ea44bf935d7e4ac6dfbd75a6f07adc0aa20de56f726791cbea5',
  },
  {
    id: 'income-tax-code-art-275-5-income-2027',
    title:
      'Income Tax Code 1992, art. 275^5 (withholding exemption for shift, night and construction team work), version for income 2027, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/a9a2499a-9867-4f84-b83c-bf2cab3feef0',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'FUTURE_EFFECTIVE',
    effectiveFrom: '2027-01-01',
    ext: 'fisconet',
    sha256: 'ae8b0fa909ae54773ed894170ba56cdf3fcf03d2b8112c594a27290c6e6f0455',
  },
  {
    id: 'circular-2021-c-99-one-third-norm',
    title:
      'Circular 2021/C/99 on the calculation of the one-third norm for the payroll withholding exemptions, incl. team work on immovable works, FisconetPlus (not law)',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/cacdb287-975e-45fa-be37-dbc5bbe11ffb',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '4077c849461802375910be45d8646ef6bc74db75a0b5b5bdd25618d7f1c9e32a',
  },
  {
    id: 'fisconet-faq-shift-night-work-one-third-norm',
    title: 'FAQ on night and shift work, calculation of the one-third norm, FisconetPlus (not law)',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/fcb7a60e-7bd0-4db6-a808-7cba5ba2c68c',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '3c7ffa61a000a0379ebcafc49afaf4815de617532600dd8f0055b77fe7222cc6',
  },
  {
    id: 'fisconet-commentary-art-275-5-cit92',
    title:
      'Administrative commentary on art. 275^5 CIT 92 with the list of circulars on the shift-work withholding exemptions, FisconetPlus (not law)',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/356b2fec-d470-4d1d-8f8c-7bfe4fdd7b54',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '1c35c273cba41c8b7cf6137d9db8d6a1ea4992fcb6b1461f110a8b23ff92a08a',
  },
  {
    id: 'public-procurement-award-royal-decree-2017-04-18',
    title:
      'Royal decree of 18 April 2017 on the award of public contracts in the classic sectors, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2017/04/18/2017020322/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'dedd04856ab41cfd5463b2e794ceb1792140e6566bd33e60c8f6d62b1535be1d',
  },
  {
    id: 'flemish-architect-exemption-decree-2003-05-23',
    title:
      'Flemish government decree of 23 May 2003 setting the works exempt from the cooperation of an architect, Codex Vlaanderen consolidated text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1011469/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '7dc6a5a62c62963ab5046dc47be5239563e27d5584ee99a3b5cdd7773b774233',
  },
  {
    id: 'brussels-permit-architect-exemption-decree-2008-11-13',
    title:
      'Brussels government decree of 13 November 2008 setting the works exempt from an urban planning permit, from certain advice or from the cooperation of an architect, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2008/11/13/2008031599/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a93b1084735e6f427b4a6858e3ee81fe791b5052f022b12cec48b7a2ed33d29b',
  },
  {
    id: 'product-liability-directive-2024-2853',
    title:
      'Directive (EU) 2024/2853 of 23 October 2024 on liability for defective products and repealing Council Directive 85/374/EEC, EUR-Lex, Dutch',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:32024L2853',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'eurlex-text',
    sha256: 'a44df5ff760839272698c5ca54c63dc20a037c054433727350f689420624ebe8',
  },
  {
    id: 'product-liability-directive-85-374',
    title:
      'Council Directive 85/374/EEC of 25 July 1985 on liability for defective products, as adopted (later amended by Directive 1999/34/EC), EUR-Lex, Dutch',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:31985L0374',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'SUPERSEDED',
    effectiveTo: '2026-12-08',
    ext: 'eurlex-text',
    sha256: '1e236ba3e8a020a5d74c26c38c290017926ef64914f21cd2a187e35d2337690f',
  },
  {
    id: 'product-liability-directive-85-374-consolidated-1999',
    title:
      'Council Directive 85/374/EEC on liability for defective products, consolidated with Directive 1999/34/EC (04.06.1999), EUR-Lex, Dutch',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/PDF/?uri=CELEX:01985L0374-19990604',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'SUPERSEDED',
    effectiveTo: '2026-12-08',
    ext: 'pdf',
    sha256: '4d82a1cc26cc0db43fc571c684e762df32c0b34f246ea1dac8eeb0b480ae7e7a',
  },
  {
    id: 'product-liability-act-1991-02-25',
    title:
      'Act of 25 February 1991 on liability for defective products, Justel page (repealed from 1 January 2025 by the Act of 7 February 2024, Civil Code Book 6; title and amendment list only)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1991/02/25/1991009354/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'SUPERSEDED',
    effectiveTo: '2024-12-31',
    ext: 'html',
    sha256: '0baf3149fb3d6c9ac75ceb98c79723fd43844521af63422d0d6befc7a8673f67',
  },
  {
    id: 'deposit-consignment-office-royal-decree-150-1935-03-18',
    title:
      'Royal decree no. 150 of 18 March 1935 coordinating the laws on the organisation and working of the Deposit and Consignment Office, Justel page (repealed from 1 January 2019 by the Act of 11 July 2018; title and amendment list only)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1935/03/18/1935031850/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'SUPERSEDED',
    effectiveTo: '2018-12-31',
    ext: 'html',
    sha256: 'eca18d2f9de0ea30b93805a9ce431b4ac2c71a13462d080ccb42d43b86bb9d21',
  },
  {
    id: 'deposit-consignment-office-act-2018-07-11',
    title: 'Act of 11 July 2018 on the Deposit and Consignment Office, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2018/07/11/2018040362/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd74f8af8f4b2c32ba291e0dd4755067c89a6321d861150c2d15cd23d22557737',
  },
  {
    id: 'fps-economy-price-revision-indices-page-2026-12-09',
    title:
      'FPS Economy page on price revision indices in construction (Mercuriale Index I-2021, K1, K2, public works indices, wages and social charges S and s), as on 9 December 2026 (guidance, not law)',
    url: 'https://economie.fgov.be/nl/themas/ondernemingen/specifieke-sectoren/bouw/prijsherzieningsindexen',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '857f10bf9f78df9574763b570da23337d3d6486de997cda60867934592bfd84b',
  },
  {
    id: 'fps-economy-wage-social-charges-s-values-2026',
    title:
      'FPS Economy summary of circular no. 544.901: construction wages, social charges and the values S and s for price revision from 1 October to 31 December 2026 (guidance, not law)',
    url: 'https://economie.fgov.be/sites/default/files/Files/Entreprises/prijzen-bouw-waarden-S-s.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '8617b5fce3addd14625c057ebea8a78b8f6ccc005294f85ff23290579c3f85c6',
  },
  {
    id: 'civil-code-book-1-general-provisions-2022',
    title:
      'Civil Code Book 1 (general provisions), act of 28 April 2022, Justel consolidated text (art. 1.5: when a notification reaches its addressee)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2022/04/28/2022A32057/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a057ad49bf076d001988137b3b1fadfe70a78423d13d4fde0601ff6080711231',
  },
  {
    id: 'civil-code-book-1-act-2022-04-28',
    title:
      'Act of 28 April 2022 introducing Book 1 "General provisions" into the Civil Code, Justel text of the act (art. 3 transitional provisions, art. 5 commencement)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2022/04/28/2022032057/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '697c5ee5ebf5cc5e1ab70bb0190928b97476bb4ffe80c9065f0555ab88bd7452',
  },
  {
    id: 'civil-code-book-5-act-2022-04-28',
    title:
      'Act of 28 April 2022 introducing Book 5 "Obligations" into the Civil Code, Justel text of the act (amending provisions, art. 64 transitional provisions, art. 65 commencement)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2022/04/28/2022032058/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '1a14b80956132fcabb9015948b22211a52b379bf8c248d240aa8fd299b5e0ff7',
  },
  {
    id: 'architect-exemption-royal-decree-1971-12-16',
    title:
      'Royal decree of 16 December 1971 setting the works and acts exempt from the cooperation of an architect, from the building permit or from the binding advice of the delegated official, Justel page (title and amendment list only; repealed for Brussels by the decree of 29 June 1992 and for Flanders by the decree of 23 May 2003)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1971/12/16/1971121601/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '32fdc153e886d3287e346f1c02df4b367d9ac86a6bd2a07f812686c1c91bbe8a',
  },
  {
    id: 'flemish-permit-function-changes-decree-2000-04-14',
    title:
      'Flemish government decree of 14 April 2000 setting the function changes that require a permit, Codex Vlaanderen consolidated text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1007267/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '08f9ce986657bdecf5505bcca75e56a8e5479be656ccb7f7310fc6df2184f7d6',
  },
  {
    id: 'contractor-joint-security-royal-decree-1926-03-11',
    title:
      "Royal decree of 11 March 1926 on contractors' securities, joint and several guarantee, Justel page (repealed from 29 March 2002 by the royal decree of 14 March 2002; title and amendment list only)",
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1926/03/11/1926031150/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'SUPERSEDED',
    effectiveTo: '2002-03-28',
    ext: 'html',
    sha256: '6e2d419b2c0083278293c97f908037fe6f8b2c68318b3bc78082f970f6590e19',
  },
  {
    id: 'contractor-joint-security-royal-decree-2002-03-14',
    title:
      'Royal decree of 14 March 2002 on joint securities for public works, supply and service contracts, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2002/03/14/2002003170/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e38eace78e2578378672ac68f57ebcf2ae23b5dd84031a1caa51a2bac50187bb',
  },
  {
    id: 'deposit-consignment-office-global-security-ministerial-decree-1937-01-23',
    title:
      'Ministerial decree of 23 January 1937 on the global security lodged with the Deposit and Consignment Office, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1937/01/23/1937012350/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ce0be5033dfd4df54457aa62b9175fb4742bed39e28b4b933727620ed83a8557',
  },
  {
    id: 'deposit-consignment-office-royal-decree-2020-05-04',
    title:
      'Royal decree of 4 May 2020 on the Deposit and Consignment Office, in particular consignments in foreign currencies, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2020/05/04/2020041102/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ab0c22854676fe59366fdecad91615bfe946cbdb4bbec078483a5f44f122ca5c',
  },
  {
    id: 'eu-clp-amending-regulation-2024-2865',
    title: 'Regulation (EU) 2024/2865 amending CLP, Dutch Official Journal original',
    url: 'https://publications.europa.eu/resource/cellar/3de01583-a6e2-11ef-85f0-01aa75ed71a1.0017.03/DOC_1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '513bce29ffe262bc7c4b1f865d92de6d43f8479166fddb07eee3fc10cc8efe20',
  },
  {
    id: 'eu-clp-application-dates-regulation-2025-2439',
    title:
      'Regulation (EU) 2025/2439 amending CLP application dates, Dutch Official Journal original',
    url: 'https://publications.europa.eu/resource/cellar/1fba871a-cfea-11f0-8da2-01aa75ed71a1.0017.03/DOC_1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '20c47bd42c9e8aeb3e67ee94fd257f27025699752661dad99667579a019a445b',
  },
  {
    id: 'brussels-noise-measurement-decree-2002-11-21',
    title:
      'Brussels government decree of 21 November 2002 setting the method and conditions of noise measurements, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2002/11/21/2002031591/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '52712c2b45ef2d1ddfe34f1adc21d12b6632824b9cf572f3801b6d9d40f87b8a',
  },
  {
    id: 'brussels-noise-measurement-decree-2022-12-01',
    title:
      'Brussels government decree of 1 December 2022 setting the method and conditions of noise measurements, Justel text (figures not reproduced)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2022/12/01/2022034553/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '24a11da694e056e292288e02cff93fded2914c7edece8c20d100627d1916ad14',
  },
  {
    id: 'brussels-noise-measurement-commencement-decree-2023-09-14',
    title:
      'Brussels government decree of 14 September 2023 putting arts. 9, 11, 12, 14, 15, 17 and 18 of the noise measurement decree of 1 December 2022 into force, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2023/09/14/2023045404/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ed6a44ad4f30e9f385021b5f857aeba2a7af2153906b5083815a85a932ba921b',
  },
  {
    id: 'brussels-noise-measurement-decree-2022-12-01-art-14-gazette',
    title:
      'Brussels government decree of 1 December 2022 on noise measurements, arts. 13 to 15 with the art. 14 correction table and Figure 1, as published in the Belgian Official Gazette of 20 January 2023, second edition (excerpt: PDF page 122, printed page 8554)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2023/01/20_2.pdf#Page122',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'd4957402410658c54e46036b13272fecccf0e3e10407b6f148ac1b6d825fa4b9',
      pages: '122',
    },
    ext: 'pdf',
    sha256: 'c9d9586eae112fc0e95c94e1bc7822165034f55318354e0eb47fbe9478d25fe6',
  },
  {
    id: 'withholding-registration-royal-decree-2012-08-03',
    title:
      'Royal decree of 3 August 2012 implementing art. 21 of the Act of 7 November 2011 and amending the royal decree of 27 December 2007 on arts. 400 to 406 CIT 92 and art. 30bis of the Act of 27 June 1969, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2012/08/03/2012003237/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '01d6cf031a16b789733e657a72d4985bcffd9c38e3329fe9dda2b11517c8bcdf',
  },
  {
    id: 'social-affairs-various-provisions-act-2018-12-21',
    title: 'Act of 21 December 2018 on various provisions on social affairs, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2018/12/21/2018206244/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '07c2fe1a813a2b923068cf9de403fd3b4c7c5b96906fbafcc36c2b57cd016316',
  },
  {
    id: 'various-provisions-act-2007-12-21-i',
    title: 'Act of 21 December 2007 on various provisions (I), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2007/12/21/2007021149/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '0250112d7a32a86eb42b6c4f1141aa68edeaf4f454c702390f6ca1aea6d5b662',
  },
  {
    id: 'vat-revisions-royal-decree-2019-05-12',
    title:
      'Royal decree of 12 May 2019 amending royal decrees nos. 3 and 14 on VAT as regards revisions, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2019/05/12/2019012606/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8a99da9011ab67147f92751614f46b7b22d44dfc9381b74878d1142168d475aa',
  },
  {
    id: 'vat-import-royal-decree-7-amendment-2015-06-29',
    title:
      'Royal decree of 29 June 2015 amending royal decree no. 7 of 29 December 1992 on the import of goods for VAT, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2015/06/29/2015003199/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '875dbd573bd5d2b9f10a260b2944e3956198843df8dc240cb95b752c315f3b52',
  },
  {
    id: 'surveyors-experts-act-2023-03-27',
    title:
      'Act of 27 March 2023 protecting the profession and title of surveyor-expert and setting up an Order of surveyors-experts, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2023/03/27/2023041904/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3bd819cbbfcec9711b089d58b78242092a63955378ab69df34d17a217ad6b670',
  },
  {
    id: 'surveyors-experts-commencement-royal-decree-2024-04-25',
    title:
      'Royal decree of 25 April 2024 setting the entry into force of the surveyors-experts Act of 27 March 2023 and of the repeal of the two Acts of 11 May 2003, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/04/25/2024005013/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '872ad445f082148ec9c216ba1ec0ab7541ced0dbac1bb3ba7436cf44254cfc39',
  },
  {
    id: 'covid-special-powers-royal-decree-37-2020-06-24',
    title:
      'Special powers decree no. 37 of 24 June 2020 implementing arts. 2 and 5 of the Act of 27 March 2020 to support workers (COVID-19), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2020/06/24/2020041992/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4b220eb98497c9e4fde8b8a2d29a6086af57785debd6611e731e41ff346c3c62',
  },
  {
    id: 'covid-special-powers-confirmation-act-2020-12-24',
    title:
      'Act of 24 December 2020 confirming the royal decrees made under the Act of 27 March 2020 on COVID-19 measures (II), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2020/12/24/2021200012/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'aa9dcb4bb41540956aa075a7095132cb48dfa96d61e9372c74ca5d7cfe93dd51',
  },
  {
    id: 'eu-directive-2024-869',
    title:
      'Directive (EU) 2024/869 amending Directives 2004/37/EC and 98/24/EC on limit values for lead and diisocyanates, Dutch Official Journal original',
    url: 'https://publications.europa.eu/resource/cellar/c1b2d956-e597-11ee-8b2b-01aa75ed71a1.0018.03/DOC_1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '9108a6ddaf5945c9ad535a4cc02dc05f0081ef89edd159accf34d4c563eb238a',
  },
  {
    id: 'eu-asbestos-directive-2023-2668',
    title:
      'Directive (EU) 2023/2668 amending Directive 2009/148/EC on the protection of workers from asbestos at work, Dutch Official Journal original',
    url: 'https://publications.europa.eu/resource/cellar/bacbeacf-8f22-11ee-8aa6-01aa75ed71a1.0018.03/DOC_1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'fbc681f53a664902a42c28cef9f14ad8779019e0da5c1f1c9dc72577ce05817a',
  },
  {
    id: 'eu-building-energy-directive-2024-1275',
    title:
      'Directive (EU) 2024/1275 on the energy performance of buildings (recast), Dutch Official Journal original',
    url: 'https://publications.europa.eu/resource/cellar/2b15980c-0cd4-11ef-a251-01aa75ed71a1.0017.03/DOC_1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd36f19c53e8c11f1203d81bd8decd519648722b7400866520ae3a3981ae644f7',
  },
  {
    id: 'eu-ecodesign-regulation-2024-1781',
    title:
      'Regulation (EU) 2024/1781 establishing a framework for ecodesign requirements for sustainable products, Dutch Official Journal original',
    url: 'https://publications.europa.eu/resource/cellar/66b9f8da-34ea-11ef-b441-01aa75ed71a1.0017.03/DOC_1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c796039ef14f156f618ec18cf1971c167e77787b392d79e09cb0d2a21b584545',
  },
  {
    id: 'public-procurement-remedies-act-2013',
    title:
      'Act of 17 June 2013 on reasons, information and remedies in public procurement and certain works, supply and service contracts and concessions, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2013/06/17/2013203640/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '655d0afa73622ce74cffe82d2a23648e25a03fc3fe95b2a1c5119609ef11c009',
  },
  {
    id: 'work-transparency-directive-transposition-act-2022-10-07',
    title:
      'Act of 7 October 2022 partly transposing Directive (EU) 2019/1152 on transparent and predictable working conditions, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2022/10/07/2022206298/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '70eeb4d322b9251f22b4cfbfc5ee4664edd33475ab1392cd57ad1418ada4c588',
  },
  {
    id: 'minors-savings-capacity-act-1958-04-30',
    title:
      'Act of 30 April 1958 on the legal capacity of minors for certain savings operations, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1958/04/30/1958043004/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4a74e1dbca714c7498993a37b0e6272505c1633c0aab3a08184e01cdf02a016e',
  },
  {
    id: 'national-labour-council-act-1952-05-29',
    title: 'Act of 29 May 1952 setting up the National Labour Council, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1952/05/29/1952052902/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3a953bc35e92273268f68a601041abd55eb69333a9a9b94893891bfd7baf1dc6',
  },
  {
    id: 'various-provisions-act-2009-12-30',
    title: 'Act of 30 December 2009 on various provisions, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2009/12/30/2009021138/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7aa75672539502609eee8d1506ff98cbe587c3f3d621bc700f00221700014677',
  },
  {
    id: 'vat-code-amendment-act-1992-12-28-arts-56-58-gazette',
    title:
      'Act of 28 December 1992 amending the VAT Code and the Registration Code, arts. 56 to 58 (VAT Code arts. 51bis, 52 and 53), as published in the Belgian Official Gazette of 31 December 1992 (excerpt: PDF pages 48 to 50)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/1992/12/31_1.pdf#Page48',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '6da8a2c227507512c801b116002b0ef6d7f343d1788ff0dc441677268fa37ee9',
      pages: '48-50',
    },
    ext: 'pdf',
    sha256: '4d3cea38eafb6cc7414062a6248f8f6c58f35ea07167e66ed1d2f531da462c94',
  },
  {
    id: 'vat-code-amendment-act-1992-12-28-art-101-gazette',
    title:
      'Act of 28 December 1992 amending the VAT Code and the Registration Code, arts. 100 and 101 (entry into force on 1 January 1993), as published in the Belgian Official Gazette of 31 December 1992 (excerpt: PDF page 72)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/1992/12/31_1.pdf#Page72',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '6da8a2c227507512c801b116002b0ef6d7f343d1788ff0dc441677268fa37ee9',
      pages: '72',
    },
    ext: 'pdf',
    sha256: 'aa58e27650a77c53e6bd7cdd0158f89dd2b032912920bd99e561b06cb0991aea',
  },
  {
    id: 'eu-fgas-implementing-regulation-2024-2174',
    title: 'Commission Implementing Regulation (EU) 2024/2174, Dutch Official Journal original',
    url: 'https://publications.europa.eu/resource/cellar/8abd3b9d-698c-11ef-a8ba-01aa75ed71a1.0018.03/DOC_1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '082395c40e19c8d013f114793aeb8f3ad8697208d3c7436be928cc33200f425e',
  },
  {
    id: 'eu-fgas-label-format-polish-correction-2025-1870',
    title:
      'Commission Implementing Regulation (EU) 2025/1870, Dutch Official Journal original, Polish-language correction',
    url: 'https://publications.europa.eu/resource/cellar/437bad95-91cc-11f0-97c8-01aa75ed71a1.0018.03/DOC_1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '83fd19fd34125cfa5064e183f298b517beefbce692b55480a9a3307f7a89cc02',
  },
  {
    id: 'flemish-heritage-subsidy-amendment-2026-04-03',
    title:
      'Flemish Government decree of 3 April 2026 on heritage subsidies and premiums, Justel Dutch text, NUMAC 2026003125',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/04/03/2026003125/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '610224c21fbb513ebe7662e59455203ff552c0bf469aa441818e845182514e5c',
  },
  {
    id: 'flemish-heritage-enforcement-amendment-2025-12-12',
    title:
      'Flemish Government decree of 12 December 2025 on heritage enforcement, Justel Dutch text including annex, NUMAC 2026000561',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/12/12/2026000561/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5537621c31010708299b4f5cfd9116f2908b53b5da8838c0f1da9c711aba0947',
  },
  {
    id: 'flemish-heritage-local-policy-amendment-2022-09-02',
    title:
      'Flemish Government decree of 2 September 2022 on local heritage policy, Codex Dutch consolidation applicable 16 December 2026, NUMAC 2022033522',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1037457',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'dc9e234297d66e1b4ed4968db401b4810c035be92675faeba6c836ef03b39629',
  },
  {
    id: 'be-2016206136-gazette-article',
    title:
      'Act of 1 December 2016 amending the royal decree of 5 November 2002 introducing immediate employment declaration, NUMAC 2016206136',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?caller=summary&language=nl&numac=2016206136&pub_date=16-12-16',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e632d2cfbd8b39899dafeec53745db7511c4f6b7f51f6f155837ec44edc3abe7',
  },
  {
    id: 'child-labour-royal-decree-1993-03-11',
    title:
      'Royal decree of 11 March 1993 concerning child labour, NUMAC 1993012160, Dutch Justel consolidation through 15 June 1999',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1993/03/11/1993012160/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd871906d2a1ba310b6e4d5435ec215d09ec871615a75ddeb1e4473a3f0ea9677',
  },
  {
    id: 'be-2013207188-original',
    title:
      'Royal decree of 21 December 2013 amending the royal decree of 27 December 2007, NUMAC 2013207188, original Dutch Gazette article',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?caller=summary&language=nl&numac=2013207188&pub_date=2013-12-27',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '02860f46cbe74793811869e2c3fc920b84f9a88fabf200a127d4e98ed863a5f0',
  },
  {
    id: 'be-2017011332-gazette-article',
    title:
      'Flemish decree of 17 February 2017 amending the Energiedecreet concerning energy performance of buildings, NUMAC 2017011332',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2017-03-30&numac=2017011332',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '98bb75491d46686a4ac153401b55776aea3487e948832076565299d4c66747eb',
  },
  {
    id: 'eu-32026d0284-nl-original',
    title:
      'Commission Implementing Decision (EU) 2026/284 of 6 February 2026 amending Implementing Decision (EU) 2019/451 on harmonised construction product standards',
    url: 'https://publications.europa.eu/resource/celex/32026D0284?language=nld',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '58a1400629e1ca3abc6810723423f2ba087e92ea81afaa36b9a27a6c0e1402da',
  },
  {
    id: 'eu-32009l0104-nl-original',
    title:
      'Directive 2009/104/EC of 16 September 2009 on minimum safety and health requirements for the use of work equipment by workers at work',
    url: 'https://publications.europa.eu/resource/celex/32009L0104?language=nld',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b571634c2ff88dcf03f54d2a62402c1bcb50c8d51e7ce9f459988962832d4215',
  },
  {
    id: 'eu-32016r0425-nl-original',
    title:
      'Regulation (EU) 2016/425 of 9 March 2016 on personal protective equipment and repealing Directive 89/686/EEC',
    url: 'https://publications.europa.eu/resource/celex/32016R0425?language=nld',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'da39c267bec34067eb52e725b3ddfed81dbe851b1ab1c310dcbb9fdf52e1bc3c',
  },
  {
    id: 'eu-32019d0451-nl-original',
    title:
      'Commission Implementing Decision (EU) 2019/451 of 19 March 2019 on harmonised standards for construction products under Regulation (EU) No 305/2011',
    url: 'https://publications.europa.eu/resource/celex/32019D0451?language=nld',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c283b228bc3040abbc50b3c8f8269d20412968a8eb69b5b22f2edc37c8f9a2fd',
  },
  {
    id: 'eu-32026r0557-nl-original',
    title:
      'Commission Delegated Regulation (EU) 2026/557 of 16 March 2026 on fire-resistance performance classes of construction products',
    url: 'https://publications.europa.eu/resource/celex/32026R0557?language=nld',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6ac9fd02dab1885c2da2ac64a91aec4822830339298ca2d8425eac2d1aafac85',
  },
  {
    id: 'eu-32026r1310-nl-original',
    title:
      'Commission Delegated Regulation (EU) 2026/1310 of 11 June 2026 on assessment and verification systems for construction product families and categories',
    url: 'https://publications.europa.eu/resource/celex/32026R1310?language=nld',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6121206b7c4f1fd54e85a2e0cd5df52f8ca982db93411327803be3b24257585b',
  },
  {
    id: 'eu-32026r0331-nl-original',
    title:
      'Commission Delegated Regulation (EU) 2026/331 of 13 February 2026 on reaction-to-fire performance classes of construction products',
    url: 'https://publications.europa.eu/resource/celex/32026R0331?language=nld',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '89f04c7bd63f08a323ebb94c4a30295d08ea84ce0254afa8f45616f064906a12',
  },
  {
    id: 'be-1999012464-gazette-article',
    title:
      'Royal decree of 31 May 1999 amending the royal decree of 11 March 1993 concerning child labour, NUMAC 1999012464',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=99-06-15&numac=1999012464',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a8ca7e7d5f3b61cb9565e0474a9b2ecad93b85a7b36dc4a9dade76a25666aa1b',
  },
  {
    id: 'be-2023047706-gazette-article',
    title:
      'Flemish decree of 10 November 2023 amending the Energiedecreet concerning network management, energy efficiency and environmentally friendly energy production, NUMAC 2023047706',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2023-12-07&numac=2023047706',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '92a8dc605e9cc2fc3e5113011f6f8638b40ccfa2a9edac8abcadbd088454fb7c',
  },
  {
    id: 'be-2006022715-gazette-article',
    title:
      'Royal decree of 1 July 2006 implementing articles 9ter and 9quater of the royal decree of 5 November 2002 introducing immediate employment declaration, NUMAC 2006022715',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?caller=summary&language=nl&numac=2006022715&pub_date=06-07-28',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '78029206da98d6a048430ac440906914c37f34206986cdae2afe8e8974aa96cc',
  },
  {
    id: 'be-2013206335-gazette-article',
    title:
      'Act of 11 November 2013 introducing a new social and fiscal scheme for occasional workers in the hotel and catering sector, NUMAC 2013206335',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?caller=summary&language=nl&numac=2013206335&pub_date=13-11-27',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c92f2a83eb46a5680a969141b11dbe752558f0380f372ddcc1289e8142873ae4',
  },
  {
    id: 'be-2007022691-gazette-article',
    title:
      'Royal decree of 30 April 2007 amending the Dimona decree of 5 November 2002, NUMAC 2007022691, Gazette 5 June 2007',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=fr&caller=summary&pub_date=07-06-05&numac=2007022691',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7ef48f31e353b84be9b0171d62dcca89b20927be777a311bfc132cbf9a56b160',
  },
  {
    id: 'eu-32009l0148-nl-original',
    title:
      'Directive 2009/148/EC of 30 November 2009 on protection of workers from exposure to asbestos at work, Dutch original Official Journal L 330, 16 December 2009, pp.28–36',
    url: 'https://publications.europa.eu/resource/celex/32009L0148?language=nld',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '08605d8ed99a6d43320c50d11ae9c300ed84424e1c64e7dc0bd14944512c968e',
  },
  {
    id: 'constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03',
    title:
      'Royal decree of 3 December 2026 making generally binding the PC 124 collective agreement of 19 March 2026 amending the Constructiv statutes (199672/CO/124), Belgian Official Gazette 18 December 2026, NUMAC 2026202652',
    url: 'https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&lg_txt=n&numac_search=2026202652&sum_date=2026-12-18',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '908578207747c5c6f319d72b400ad36bfa5c6dc7cecd9ea692d1daa94d5f9719',
  },
  {
    id: 'paid-sportsperson-employment-act-1978-02-24',
    title:
      'Act of 24 February 1978 on employment contracts for paid sportspersons, NUMAC 1978022402',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1978/02/24/1978022402/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f2cec07fe5d1f21e9d08e8c976f133281b7ab91ef02d0565d096cfc45614e995',
  },
  {
    id: 'paid-sportsperson-minimum-age-royal-decree-2001-07-18',
    title:
      'Royal decree of 18 July 2001 setting minimum age for paid sportsperson contracts in specified disciplines, NUMAC 2001012658',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2001/07/18/2001012658/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6e9fc6eae27ef79955c840c74da335263543900787b80429f1e16acba0c86b5a',
  },
  {
    id: 'paid-sportsperson-minimum-age-amendment-royal-decree-2018-05-25',
    title:
      'Royal decree of 25 May 2018 amending the minimum-age decree of 18 July 2001, NUMAC 2018202713',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2018/05/25/2018202713/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'eaca4daaee715a09144472b4145b3db8357d821a22d0d479f2ff26204ab87e48',
  },
  {
    id: 'brussels-public-road-works-ordinance-2018-recopy-2026-12',
    title:
      'Brussels ordinance of 3 May 2018 on works on the public road, Justel consolidated text, new copy with readable characters',
    url: 'https://www.ejustice.just.fgov.be/eli/ordonnantie/2018/05/03/2018012008/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '657295a9e1d5de45098b424a45f44bb19abad58a5150e83a6731b9d9e59de52f',
    recopyOf: 'brussels-public-road-works-ordinance-2018',
  },
  {
    id: 'foreign-workers-act-1999-recopy-2026-12',
    title:
      'Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (repealed in part by the regions), new copy with readable characters',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1999/04/30/1999012338/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c88a3e040e8863e102087e0d56563563ecec7ff79833053d07345cdf8d5ab8c5',
    recopyOf: 'foreign-workers-act-1999',
  },
  {
    id: 'dimona-royal-decree-2002-recopy-2026-12',
    title:
      'Royal decree of 5 November 2002 introducing the immediate declaration of employment (Dimona), new copy with readable characters',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2002/11/05/2002022901/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ecb08bfe92e9d057c290bf70f3b274e8a02e91fe2f345aff6df1c4c3052cb6cf',
    recopyOf: 'dimona-royal-decree-2002',
  },
  {
    id: 'brussels-renovation-premiums-decree-2022-recopy-2026-12',
    title:
      'Brussels government decree of 31 March 2022 on premiums for improving the housing environment (RENOLUTION premiums), Justel consolidated text, new copy with readable characters',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2022/03/31/2022031617/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6134a3b08282de49130cb0e9e3c1b0c71591f3feb870646d7a3936cb4f9b08f3',
    recopyOf: 'brussels-renovation-premiums-decree-2022',
  },
  {
    id: 'brussels-renovation-premiums-ministerial-decree-2022-recopy-2026-12',
    title:
      'Ministerial decree of 31 March 2022 implementing the Brussels decree on premiums for improving the housing environment, Justel consolidated text (articles only; the annex with works and amounts is not in the Justel text), new copy with readable characters',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2022/03/31/2022032301/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '0f69f80ba31be51ecbaeec8c793a2e4a9982e3d2d13bf1692e34135ee5d89ac0',
    recopyOf: 'brussels-renovation-premiums-ministerial-decree-2022',
  },
  {
    id: 'temporary-work-act-1987-recopy-2026-12',
    title:
      'Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users, new copy with readable characters',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1987/07/24/1987012597/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8775b53bc31cbf315cebf626a54907b56c1e0fdb762360ed701593c7cef72f61',
    recopyOf: 'temporary-work-act-1987',
  },
  {
    id: 'electrical-installations-book-3-2025-nl',
    title:
      'AREI/RGIE Book 3, installations for transmission and distribution of electrical energy, FOD Economie publication version 05 of 28 October 2024 (Dutch; text before the royal decree of 20 July 2026 changed chapter 7.1 from 1 October 2026)',
    url: 'https://economie.fgov.be/sites/default/files/Files/Publications/files/AREI-Bijlage-Boek-3-installaties-voor-transmissie-en-distributie-van-elektrische-energie-2025.pdf',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '5da9ae88167fe3001b5931d3ad3311ed52eb145162ef40655632686ccecf71b9',
  },
  {
    id: 'brugel-electricity-technical-regulation-2026-nl',
    title:
      'Brussels electricity distribution technical regulation, coordinated version at 1 April 2026 with the changes of Brugel decisions 305 and 380 marked, published by Brugel, Dutch',
    url: 'https://brugel.brussels/publication/document/notype/2026/nl/Technisch-reglement-elektriciteitsdistributienet-2026.pdf',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'ce2e7392097e8b4618e3b35700a31a8024ccb016d34ee0e6155614805c564d89',
  },
  {
    id: 'be-2024009613-gazette-article',
    title:
      'Royal decree of 3 October 2024 amending Books 1, 2 and 3 of the electrical installations rules (AREI/RGIE), NUMAC 2024009613, original Dutch Gazette page: arts. 1 to 62 without the annex (new chapter 7.1 of Book 1)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2024-10-28&numac=2024009613',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7699547b0aa2c5827b4d189782357e5f6ad1819977ff93ab6f937ac792cb5770',
  },
  {
    id: 'be-2020030794-gazette-article',
    title:
      'Erratum of 28 April 2020 to the royal decree of 8 September 2019 on Books 1, 2 and 3 of the electrical installations rules (AREI/RGIE), NUMAC 2020030794, Dutch Gazette page: two references removed from the Book 3 concordance',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2020-04-28&numac=2020030794',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ce7b2acb1be12ee81ded3cd1513d0fd1f1abf29ed0d8ca656c770bb4f5a73610',
  },
  {
    id: 'be-2022015445-justel-nl',
    title:
      'Royal decree of 10 July 2022 inserting chapter 7.22 in Book 1 and amending Books 1 and 3 of the electrical installations rules (AREI/RGIE), NUMAC 2022015445, Dutch Justel copy: arts. 1 to 5 and annex, without figures 7.17 to 7.20',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2022/07/10/2022015445/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '1e454c8bdea420fca1dade185047c3d645cef6a18d1fca72bf663a846b326deb',
  },
  {
    id: 'flemish-energy-amending-decree-2021-12-17-codex',
    title:
      'Flemish decree of 17 December 2021 amending the Energiedecreet of 8 May 2009, Codex document 1036627: arts. 1 to 24 as shown on 24 December 2026; quantities missing in point 2.7.9 of art. 23; art. 24 in its version of 8 January 2023',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1036627',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'dee294dd7ff6ebcaed23ba8bb5e897cf3ce4e0e10248b71c9c8c5f30cf02a499',
  },
  {
    id: 'limosa-royal-decree-2007-03-20-gazette-extract',
    title:
      'Royal decree of 20 March 2007 executing chapter 8 of title IV of the Programme Act (I) of 27 December 2006 (Limosa prior notice), original wording, French and Dutch, with the report to the King, NUMAC 2007022443, as published in the Belgian Official Gazette of 28 March 2007 (excerpt: PDF pages 1 to 12 of a copy hosted by the social security portal)',
    url: 'https://www.socialsecurity.be/site_nl/employer/applics/meldingsplicht/documents/pdf/ar_28032007.pdf#page=1',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'SECONDARY_SOURCE',
    excerptOf: {
      originalSha256: '5ce3bd11292173bff0c26635e4f4b04552325e578e46c735ecb2a150f0c83cc6',
      pages: '1-12',
    },
    ext: 'pdf',
    sha256: '2f4e99da00951b847be8e53a348d110cc6fe4fb19a7fd3ba2710b946e57f6983',
  },
  {
    id: 'eu-32026r1168-nl-original',
    title:
      'Commission Regulation (EU) 2026/1168 of 1 June 2026 amending Annex XVII to Regulation (EC) No 1907/2006 (REACH) as regards synthetic polymer microparticles, Dutch Official Journal text, CELEX 32026R1168',
    url: 'https://publications.europa.eu/resource/celex/32026R1168?language=nld',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '9b93656d400758cb2b1269b86907fa1bfd70fd91e2a3b2d561819b27d1b791d7',
  },
  {
    id: 'fire-safety-amendment-royal-decree-2003-04-04',
    title:
      'Royal decree of 4 April 2003 amending the royal decree of 7 July 1994 on basic fire and explosion prevention standards for new buildings, NUMAC 2003000308, Gazette of 5 May 2003, Justel file 2003-04-04/58',
    url: 'https://www.ejustice.just.fgov.be/cgi_loi/change_lg.pl?language=nl&la=N&cn=2003040458&table_name=wet',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '43e502a12f04ce155ff51b84d46a6c6a6066c6320169619e03f13aacb061e048',
  },
  {
    id: 'fire-safety-amendment-royal-decree-2022-05-20',
    title:
      'Royal decree of 20 May 2022 amending the royal decree of 7 July 1994 on basic fire and explosion prevention standards for buildings, NUMAC 2022032282, Gazette of 23 June 2022: arts. 1 to 55 without annexes 1 to 3 and without the images',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2022/05/20/2022032282/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4f6b1702b30aa1943e523de6dd3bd4256fc79bd451e995b4f9975ee1f7cfdc9f',
  },
  {
    id: 'flemish-energy-chp-green-power-amendment-2020-07-10',
    title:
      'Flemish Government decree of 10 July 2020 amending the Energiebesluit on support for renewable energy and combined heat and power, Gazette of 21 August 2020, Codex document 1033604, NUMAC 2020042746',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1033604',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '392921d5702483f37763afb3ab7f0c294fd2831e7d909c391d56b1c400154113',
  },
  {
    id: 'flemish-energy-negative-prices-amendment-2026-09-11',
    title:
      'Flemish Government decree of 11 September 2026 amending the Energiebesluit on certificates during periods with negative electricity prices, Gazette of 7 October 2026, Codex document 1042400, NUMAC 2026007266',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1042400',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd138d41d37382c74da9674a7e66d67a50f557501c066e88e204ecfa15b903a3f',
  },
  {
    id: 'flemish-energy-performance-ministerial-amendment-2022-07-18',
    title:
      'Flemish ministerial decree of 18 July 2022 amending the ministerial decree of 28 December 2018 on energy performance rules, certificates and certification of contractors, for the certificate for non-residential buildings, Codex document 1037289: arts. 1 to 8 and annexes 1 and 2 as shown on 24 December 2026',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1037289',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '313ce90afffcdff4c090fa3fd036123c5a3579b36a52a31c463db3e3954ed3c5',
  },
  {
    id: 'flemish-heritage-actor-subsidies-amendment-2026-10-16',
    title:
      'Flemish Government decree of 16 October 2026 amending the Onroerenderfgoedbesluit of 16 May 2014 on subsidies to actors, Codex document 1042485: arts. 1 to 7 as shown on 24 December 2026',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1042485',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '90383df1c9fbc47f0ffdd6b7e7918407216ec7a4695b6ee5955f4c79a5b5b735',
  },
  {
    id: 'flemish-heritage-amendment-2024-01-26',
    title:
      'Flemish Government decree of 26 January 2024 amending the Onroerenderfgoedbesluit of 16 May 2014 on the recognition sign, the Onroerenderfgoedprijs and the new or secondary use of parish churches, Codex document 1039451: arts. 1 to 11 as shown on 24 December 2026',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1039451',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ee2eff93ea5d820b573a476c6a55bcd7f674567ba2c801d3239013f0d2e2f210',
  },
  {
    id: 'flemish-heritage-permits-premiums-amendment-2020-12-11',
    title:
      'Flemish Government decree of 11 December 2020 amending the Onroerenderfgoedbesluit of 16 May 2014 on application procedures for permits, management agreements, heritage premiums, research premiums and multi-year premium agreements, Codex document 1033946: arts. 1 to 77 as shown on 24 December 2026',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1033946',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4ceb39cc68f1059ad69063cc745d572c78a02fa10f853b763cd75108a0cd56b3',
  },
  {
    id: 'flemish-housing-code-decree-amendment-2026-09-04',
    title:
      'Flemish Government decree of 4 September 2026 amending the Besluit Vlaamse Codex Wonen van 2021 on energy renovation of social rental housing, infrastructure subsidies and subsidies for caravan sites, Codex document 1042370: arts. 1 to 22 as shown on 24 December 2026',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1042370',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a08a8b8b7695785308da6ed9f17518aa5dae19dcb518f4c6387ff3d1180fc90e',
  },
  {
    id: 'flemish-materials-decree-amendment-2026-11-13',
    title:
      'Flemish decree of 13 November 2026 amending the decree of 5 April 1995 on environmental policy and the Materials Decree (EU implementation and asbestos), Gazette of 14 December 2026, Codex document 1042530, NUMAC 2026009091',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1042530',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c13c44004175a40ebbe6f5792a1519c42cf32747e41bb37ef6cf5423e4e0e456',
  },
  {
    id: 'flemish-permit-annexes-ministerial-amendment-2025-11-21',
    title:
      'Flemish ministerial decree of 21 November 2025 amending annexes 1, 2, 3, 6, 7, 19 and 20 of the Omgevingsvergunningsbesluit of 27 November 2015 after the modernisation of environmental impact assessment, Codex document 1041517: arts. 1 to 9 and annexes 1 to 6 as shown on 24 December 2026; tick boxes mostly missing in the forms',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1041517',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b70ae8cbce8a9665782c21276e0c2457d643f2a2e1f34d8e028adac8bbba80c8',
  },
  {
    id: 'flemish-vlarem-amendment-2022-06-24',
    title:
      'Flemish Government decree of 24 June 2022 amending VLAREM II, VLAREL and other environmental decrees, Codex document 1037597: report and arts. 1 to 91 as shown on 24 December 2026; annex 1 missing',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1037597',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7588e0ba5fa2ff5d5a58365e645e3c4189c7a8c1e9f0c24ced8da2aac86b1877',
  },
  {
    id: 'flemish-vlarema-amendment-2021-07-02',
    title:
      'Flemish Government decree of 2 July 2021 amending the environmental enforcement decree of 12 December 2008 and VLAREMA of 17 February 2012, Codex document 1035970: report and arts. 1 to 88 as shown on 24 December 2026; text of annexes 1 to 6 missing',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1035970',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ce3389dbd8e02aab4fdab614be1ea4431e5069b7d5f12535caf787e3c63e67ff',
  },
  {
    id: 'procurement-accessibility-amendment-royal-decree-2026-12-09',
    title:
      'Royal decree of 9 December 2026 amending the royal decrees of 18 April 2017 and 18 June 2017 on the award of public contracts in the classic and special sectors, as regards accessibility requirements, NUMAC 2026009496, Gazette of 18 December 2026, Codex document 1042601',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1042601',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '907ba580dff30d6228b6fd9369648f6e58a7a54baa384989f480d8ebbd7d6f09',
  },
  {
    id: 'procurement-execution-amendment-royal-decree-2023-09-04',
    title:
      'Royal decree of 4 September 2023 amending the royal decree of 14 January 2013 on the general execution rules of public contracts (performance bond) and the royal decree of 9 March 2022 on electronic invoicing, NUMAC 2023045155, Gazette of 21 September 2023, Codex document 1038848',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1038848',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '426cab8c36909c17cb216d0cbe50164e0e2dc44e3b35fc16b2078167e6688479',
  },
  {
    id: 'wage-seizure-amounts-royal-decree-2026-12-09',
    title:
      'Royal decree of 9 December 2026 implementing art. 1409, section 2, of the Judicial Code (amounts protected from seizure), NUMAC 2026009383, Gazette of 17 December 2026, with the notice on the amounts for dependent children',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-12-17&numac=2026009383',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b0e537671bb055de98c4cf007182ebb08da295a1ffabffe5899d0fb228c55cf4',
  },
  {
    id: 'flemish-energy-climate-various-provisions-2025-12-12',
    title:
      'Flemish Government decree of 12 December 2025 on various provisions on energy and climate, Gazette of 29 December 2025, Codex document 1041615, NUMAC 2025009778',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1041615',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6f1dedd32998682e49b4c0d5895cce7843d943bbb465ed3bd376732bb61dc01a',
  },
  {
    id: 'flemish-energy-decree-2010-codex-2027-01-07',
    title:
      'Flemish Government decree of 19 November 2010 on energy policy (Energiebesluit), version valid on 7 January 2027 as shown on 24 December 2026, Codex document 1019755, NUMAC 2010035890; several technical annexes and all formula images missing',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1019755&datum=2027-01-07',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '97562245d6d7e4fb799e6b209411572a46f5499e0eee0edaf2dc71cdf5c26aa7',
  },
  {
    id: 'flemish-environment-various-provisions-decree-2026-06-26',
    title:
      'Flemish decree of 26 June 2026 on various provisions on environment, nature, spatial planning and agriculture, Gazette of 10 August 2026, Codex document 1042268, NUMAC 2026005973',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1042268',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'aa47692cf15a5d56f9a7ed9264d587ab70babc6446f7231d632a47d5b49b0b24',
  },
  {
    id: 'flemish-materials-decree-2011-codex-2026-12-24',
    title:
      'Flemish decree of 23 December 2011 on sustainable management of material cycles and waste (Materials Decree), version valid on 24 December 2026, Codex document 1021295, NUMAC 2012035118',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1021295&datum=2026-12-24',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7a434fcc4d3b783d0548d8f72646bc6c9de4c78d1bdad568dcef939bbba3a752',
  },
  {
    id: 'flemish-soil-decree-2006-codex-2027-01-01',
    title:
      'Flemish decree of 27 October 2006 on soil remediation and soil protection (Soil Decree), version valid on 1 January 2027 as shown on 24 December 2026, Codex document 1015384, NUMAC 2006037062',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1015384&datum=2027-01-01',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ef96b332e6d973e920156cb388a95cef9809289ae65fea1f40c0305f94869fe2',
  },
  {
    id: 'recovery-act-social-provisions-1985-01-22',
    title:
      'Recovery Act of 22 January 1985 on social provisions (Herstelwet houdende sociale bepalingen), Gazette of 24 January 1985, consolidated Codex version of 24 December 2026, Codex document 1012108, NUMAC 1985021271',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1012108',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '23a7c9fdc26d3f9132b4077659c66bb58b3d1051ec4b0bceed1ab7c59b693da7',
  },
  {
    id: 'royal-decree-1974-04-18-recopy-2026-12',
    title:
      'Royal decree of 18 April 1974 executing the Act of 4 January 1974 on public holidays (art. 1: the ten holidays), new copy with readable characters',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1974/04/18/1974041801/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2558cf8476e0f90a74a0e55433a0134021b7842e9a88e16061d3e3f51a3971b6',
    recopyOf: 'royal-decree-1974-04-18',
  },
  {
    id: 'royal-decree-2025-01-07-recopy-2026-12',
    title:
      'Royal decree of 7 January 2025: sections 2 to 4 of chapter 11 and art. 178 of the Act of 15 May 2024 in force on 1 January 2025, new copy with readable characters',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/01/07/2024206073/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '96dfd42772e413ab73462fd61bafec87420215df829d5719601f78e288dc6a33',
    recopyOf: 'royal-decree-2025-01-07',
  },
  {
    id: 'subsistence-funds-act-1958-01-07',
    title:
      'Act of 7 January 1958 on subsistence funds, NUMAC 1958010703, Dutch Justel consolidated text: arts. 1 to 25, updated to 10 November 2022',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1958/01/07/1958010703/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '789308e62ddcc8e464c4f56cad7f618a6c7e02d5983e9e07888216f1303ef536',
  },
  {
    id: 'flemish-language-decree-1973-07-19',
    title:
      'Flemish decree of 19 July 1973 on the use of languages between employers and employees and in company documents required by law, Codex document 1000236, annotated: arts. 1 to 16',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?id=1000236&geannoteerd=true&print=false',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '1ab038afe28f51967d3880bb4f9d60a347e0f0c40e0f358f15cc9d083718ac21',
  },
  {
    id: 'ovam-vlarem-i-annex1-2015-05-31',
    title:
      'VLAREM I, annex 1: list of installations considered a nuisance, unofficial EMIS consolidation of 31 May 2015 published by OVAM, historical',
    url: 'https://ovam.vlaanderen.be/documents/177281/310282/Bijlage%2B1%2Bvan%2BVLAREM_versie%2B31mei2015.pdf/006cc23d-b3a3-a794-c0aa-a41b4b3b3a5c?download=true',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '56b2b8898157177d87d8f991ecfb2930fc365768f60eace550061f203546f1a8',
  },
  {
    id: 'flemish-expropriation-decree-2017-codex',
    title:
      'Flemish Expropriation Decree of 24 February 2017, NUMAC 2017040219, Codex document 1028180, not annotated: arts. 1 to 125',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1028180',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '758ece2ed276adaf253b754fe592577fc395ff56fd5cfda5d26f7ba1dbccb456',
  },
  {
    id: 'be-2025004846-gazette-article',
    title:
      'Brussels ministerial decree of 18 June 2025 delegating powers and signatures under arts. 84 to 86 of the ordinance of 3 May 2018 on works on the public road, NUMAC 2025004846, Gazette text',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2025-07-01&numac=2025004846',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075',
  },
  {
    id: 'be-2024011752-gazette-article',
    title:
      'Flemish Government decree of 6 December 2024 amending VLAREBO, the decree of 12 December 2008 on title XVI of the decree of 5 April 1995, and VLAREL, NUMAC 2024011752, Gazette text',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2025-01-13&numac=2024011752',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f58c4c90c0d2662f10b8e5e69de02fb0504d0504f9ca942b59150fab2ccc1aa8',
  },
  {
    id: 'brussels-planning-code-cobat-2004-recopy-2026-12',
    title:
      'Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, Justel consolidated text, new copy with readable characters',
    url: 'https://www.ejustice.just.fgov.be/eli/ordonnantie/2004/04/09/2004A31182/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bb50f23a0706d3a07651971bbcb1d0b7a3967b8473395dba05d260aac688ba7d',
    recopyOf: 'brussels-planning-code-cobat-2004',
  },
  {
    id: 'breyne-act-1971-recopy-2026-12',
    title:
      'Act of 9 July 1971 on house building and the sale of dwellings to be built or under construction (Breyne Act), Justel consolidated text, new copy with readable characters',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1971/07/09/1971070904/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4ef78c9ae5dfc66e6e98cf50336c49ec829e285962455d012be1996bbc1dfa9d',
    recopyOf: 'breyne-act-1971',
  },
  {
    id: 'economic-law-code-2013-recopy-2026-12',
    title:
      'Code of Economic Law of 28 February 2013, Justel consolidated text, new copy with readable characters, without the annex to book XIV and four images',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2013/02/28/2013A11134/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6844be59ba3f345f350f409604ddee0bd827b25046963be128ccca1990f21cc1',
    recopyOf: 'economic-law-code-2013',
  },
  {
    id: 'royal-decree-2023-04-07-recopy-2026-12',
    title:
      'Royal decree of 7 April 2023 on basic safety training for temporary or mobile construction sites, Justel text, new copy with readable characters',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2023/04/07/2023201732/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2f4e2c7f1a12624803609a5849b369b0f793da084910afe389d6ce9e25d67a72',
    recopyOf: 'royal-decree-2023-04-07',
  },
  {
    id: 'be-2011035991-gazette-article',
    title:
      'Flemish decree of 18 November 2011 amending the Energy Decree of 8 May 2009 (energy performance of buildings), NUMAC 2011035991, original Dutch Gazette page: arts. 1 to 30, without the formula image in point 2.1.3 of the annex',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2011-12-15&numac=2011035991',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '733504de11f98c1203e66325cd2b83ced6c3f32b848bfa2796ef0542c270d218',
  },
  {
    id: 'be-2025203331-gazette-article',
    title:
      'Notice adapting on 1 January 2026 the wage amounts of the Employment Contracts Act of 3 July 1978 (art. 131), NUMAC 2025203331, original Dutch Gazette page',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2025-11-13&numac=2025203331',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '6208fcdcbbcb4076e76e25bdbba370311bcddbb98ee35dbfe4c41d18f14ff93e',
  },
  {
    id: 'common-internal-prevention-service-royal-decree-2024-03-26',
    title:
      'Royal decree of 26 March 2024 amending the Codex on well-being at work as regards the common internal service for prevention and protection at work (book II, title 2), NUMAC 2024201646, Gazette of 2 May 2024',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/03/26/2024201646/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a4ee3c0b4c64a6aa882f07a9f24da08438b8c7f07d881aa8771b4b5a3282181b',
  },
  {
    id: 'incapacity-act-2023-03-20',
    title:
      'Act of 20 March 2023 amending the Employment Contracts Act of 3 July 1978 to limit the duration of successive fixed-term and replacement contracts (art. 11quater), NUMAC 2023202193, Justel file 2023-03-20/08, Gazette of 28 April 2023',
    url: 'https://www.ejustice.just.fgov.be/cgi_loi/change_lg.pl?language=nl&la=N&cn=2023032008&table_name=wet',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'cf95628fd16fede26075b1cc8fcbfc2acfbf05a221ad447cd8e75b75914f619d',
  },
  {
    id: 'procurement-execution-amendment-royal-decree-2017-06-22',
    title:
      'Royal decree of 22 June 2017 amending the royal decree of 14 January 2013 on the general rules for the execution of public contracts and setting the start date of the act of 16 February 2017, NUMAC 2017012261, Gazette of 27 June 2017; annex 1 (list of services) missing',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2017/06/22/2017012261/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '0990842d2434828c4247c58e1e892b5012d3882ab5a1cf2190f39f590fdfd2bc',
  },
  {
    id: 'incapacity-return-to-work-act-2025-12-19',
    title:
      'Act of 19 December 2025 implementing a strengthened return-to-work policy in case of incapacity for work, NUMAC 2025009870, Gazette of 30 December 2025, consolidated with the acts of 22 February 2026 and 30 November 2026',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2025/12/19/2025009870/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'dade0606fe7cb415c3d987ea950ced8fcb6c323b721169102096ac83b6855d00',
  },
  {
    id: 'employment-contracts-act-1978-recopy-2026-12',
    title:
      'Act of 3 July 1978 on employment contracts, Justel consolidated text (art. 50: bad weather), new copy with readable characters',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1978/07/03/1978070303/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5c40d83c78129db6ec87e469f5fdd5385e8c3f1f860142e6deafebe4bb48f18b',
    recopyOf: 'employment-contracts-act-1978',
  },
  {
    id: 'wellbeing-at-work-code-2017-recopy-2026-12',
    title:
      'Codex on well-being at work of 28 April 2017 (Books I to X, incl. Book V title 2 temporary or mobile construction sites), Justel consolidated text, new copy with readable characters, without the images of 60 places, mostly annexes',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2017/04/28/2017A10461/justel',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5cab9546a923aa5b04fb31bfa8ae7e4e71fec6fa17741f3168c92b4935f484bf',
    recopyOf: 'wellbeing-at-work-code-2017',
  },
  {
    id: 'be-2001031386-faolex-fr',
    title:
      'Brussels ordinance of 19 July 2001 on the organisation of the electricity market in the Brussels-Capital Region, French Justel consolidation up to 18 February 2025, secondary copy from FAOLEX, without the contents of annexes 2 to 6',
    url: 'https://faolex.fao.org/docs/pdf/bel150932.pdf',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '16fe4ccf19707a7ba677242dddcfd4157c8fafb8cfc93fd95156711ef0b046fd',
  },
  {
    id: 'flemish-energy-efficiency-renovation-loan-amendment-2026-12-11',
    title:
      'Flemish Government decree of 11 December 2026 amending the Energiebesluit of 19 November 2010 on energy efficiency and the renovation loan, Codex document 1042611, NUMAC 2026009742, Gazette of 28 December 2026: arts. 1 to 47',
    url: 'https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1042611',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f512acd8adf361c95c4531ea6ca9f2d9e3cd6e005dbbcf88ad1f23f3afb2e226',
  },
  // Sources without a copy: see "Sources without a copy" in docs/legal-sources.md.
  {
    id: 'temporary-unemployment-control-card-royal-decree-2024-07-09',
    title:
      'Royal decree of 9 July 2024 amending arts. 71, 71ter, 137, 138bis and 154 of the royal decree of 25 November 1991 on unemployment (compulsory electronic control card for temporarily unemployed workers), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/07/09/2024203552/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '9c8e2476361130158afd7b8f4873def25de72e73e21b06ff5e896141a6d09f85',
  },
  {
    id: 'temporary-unemployment-control-card-ministerial-decree-2024-07-09',
    title:
      'Ministerial decree of 9 July 2024 repealing arts. 83 to 86bis of the ministerial decree of 26 November 1991 (compulsory electronic control card for temporarily unemployed workers), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/07/09/2024203551/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'afea31b5f76e7e6145ce9902bae48ab0e4e05e94ce133bc6083261a41c8e922e',
  },
  {
    id: 'programme-act-i-2002-12-24',
    title:
      'Programme Act (I) of 24 December 2002 (title IV, chapter 7: harmonised reductions of social-security contributions), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2002/12/24/2002021488/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4f92f248a338d722fce41295caf5b7838ab6f5be59ef68059744e749d7e112c3',
  },
  {
    id: 'contribution-reductions-royal-decree-2003-05-16',
    title:
      'Royal decree of 16 May 2003 implementing title IV, chapter 7 of the Programme Act (I) of 24 December 2002 on harmonised and simplified reductions of social-security contributions, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2003/05/16/2003012302/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '30cd7fb39ed2475f135a100acd0b200f4af9f633d360f62db2ebd8f42dd68b49',
  },
  {
    id: 'various-provisions-act-i-2008-12-22',
    title: 'Act of 22 December 2008 on various provisions (I), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2008/12/22/2008021119/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '16b3710406ed3aa7ed5319a674701451ceac1b7d19cc750d687c275a5ba7ce6d',
  },
  {
    id: 'programme-act-2026-05-30-justel',
    title: 'Programme Act of 30 May 2026, whole Justel text (arts. 132 and following included)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2026/05/30/2026003986/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3e4502a6891edf56c6fe046e69185e075169e8dfa37a80f2ef561cb474b8244c',
  },
  {
    id: 'withholding-scales-annex-iii-income-2026',
    title:
      'Annex III to the royal decree implementing the Income Tax Code 1992 (withholding tax scales), income 2026, coordinated version, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/b14d7617-e298-4210-ab8f-dbb3bced2922',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'f692c04bfaa1f0c0b467b8e8a8a6ce35318dfe8ffeb413e33bf6f36fae2f4221',
  },
  {
    id: 'social-penal-code-aggravation-act-2025-12-19',
    title:
      'Act of 19 December 2025 raising the surcharges and the fine for a Social Penal Code infringement with an aggravating factor, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2025/12/19/2025009854/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f2137715442320acaa071410bcb8f01643bcc4b9e0f86d43b0c8f44ecdf8c8a5',
  },
  {
    id: 'social-criminal-law-amendment-act-2026-03-16-gazette-nl',
    title:
      'Act of 16 March 2026 amending the Act of 5 March 1952 on criminal surcharges, the Social Penal Code and various provisions of social criminal law, Official Gazette of 1 April 2026, p. 19627, Dutch',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-04-01&numac=2026002190',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c8234a14b457fb85e5f96cbeb9a765a2b1ba386478533756c86d77ca326f6bfb',
  },
  {
    id: 'social-criminal-law-amendment-act-2026-03-16-gazette-fr',
    title:
      'Act of 16 March 2026 amending the Act of 5 March 1952 on criminal surcharges, the Social Penal Code and various provisions of social criminal law, Official Gazette of 1 April 2026, p. 19627, French',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=fr&caller=summary&pub_date=2026-04-01&numac=2026002190',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e0a8e871ca9db4781c679e5d37bbc1a4435f472ecade9a0f4a22dacaf719584c',
  },
  {
    id: 'voluntary-overtime-social-penal-code-act-2026-05-18',
    title:
      'Act of 18 May 2026 amending the rules on voluntary overtime and the Social Penal Code, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2026/05/18/2026201466/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'dfa20c710d079ca292390f578f9d558504bad4e1e76bae40ba1cd9c795c05739',
  },
  {
    id: 'association-work-act-2020-12-24',
    title: 'Act of 24 December 2020 on association work, consolidated (art. 51)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2020/12/24/2020205617/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a76d1a8b9e4042b58eb91b4f1f2e3da1c17fd089ab0ca08fab53e5b05fc617c1',
  },
  {
    id: 'social-criminal-law-act-2010-06-02',
    title: 'Act of 2 June 2010 containing provisions of social criminal law, consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2010/06/02/2010009590/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'fa8f1fb15eda5b1451616e9331d8f51d75ac0b6a9f7e5241b27d21619dffcc31',
  },
  {
    id: 'employment-rate-outplacement-act-2001-09-05',
    title:
      'Act of 5 September 2001 improving the employment rate of workers (outplacement), consolidated',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2001/09/05/2001012802/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7b4b3b57d6accc8a52da96eda40bbda80088b8a9a517458daa57d5604da2b6e6',
  },
  {
    id: 'criminal-code-harmonisation-act-ii-2026-03-30',
    title:
      'Act of 30 March 2026 harmonising the Justice legislation in force with the Criminal Code of 29 February 2024 II, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2026/03/30/2026002492/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '909496c93337aae110aba5424aaeb94ac41edfb21f47fff825954dae7ca00873',
  },
  {
    id: 'criminal-code-harmonisation-act-i-2026-03-03',
    title:
      'Act of 3 March 2026 harmonising the Justice legislation in force with the Criminal Code of 29 February 2024 (I), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2026/03/03/2026001612/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ac14421bbfa717d04f61d9bc77790002e47e1fb7470d6ef7e8ecf775450031bf',
  },
  {
    id: 'special-act-institutional-reform-1980-08-08',
    title:
      'Special Act of 8 August 1980 on institutional reform, Justel consolidated text (art. 6, § 1, IX)',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1980/08/08/1980080801/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '66234c75f267d54160af07d88269af9e0117eb27b7faa297ea892ad29e1f5ffc',
  },
  {
    id: 'constitutional-court-2026-096',
    title:
      'Constitutional Court judgment 96/2026 of 10 September 2026 on art. 212, § 1 of the Programme Act of 18 July 2025',
    url: 'https://nl.const-court.be/public/n/2026/2026-096n.pdf',
    how: 'fetch',
    authority: 'CASE_LAW',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'ef89af8e583c499328cb4748916511a427faa74d5f6dbc7fb93163015e4a4493',
  },
  {
    id: 'social-documents-royal-decree-5-1978-justel-2026-12-09',
    title:
      'Royal decree no. 5 of 23 October 1978 on keeping social documents, Justel consolidated page as retrieved on 9 December 2026',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1978/10/23/1978102310/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ebc64b7c59328c07396a5207ec404f6debdcf4ad3834e2e458e458036e421496',
  },
  {
    id: 'social-documents-royal-decree-1980-justel-2026-12-09',
    title:
      'Royal decree of 8 August 1980 on keeping social documents, Justel consolidated page as retrieved on 9 December 2026',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1980/08/08/1980080803/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '89e075dbda2a8a0065b68cca1114f6e74a265a60fcd011d1912d114b4c76b349',
  },
  {
    id: 'employment-competitiveness-act-1996-07-26',
    title:
      'Act of 26 July 1996 promoting employment and safeguarding competitiveness, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1996/07/26/1996021236/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e44ed96b3e2c134f85384c2e479bd0437f6cd8aa298f5b305ab9bd1b269a889c',
  },
  {
    id: 'income-tax-code-art-36-income-2026',
    title:
      'Income Tax Code 1992 art. 36 (benefits in kind, company car), income 2026, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/66085df6-72d9-475b-815f-55fa49562fd3',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'ec25dad576fcafe5823883e5fadfb08dd67a3bf0f66db726f0d6ce4be6b7cd1e',
  },
  {
    id: 'income-tax-code-art-36-income-2027',
    title:
      'Income Tax Code 1992 art. 36 (benefits in kind, company car), income 2027, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/353a06de-75bb-4f63-b0aa-e9d98eed266b',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '08aaef743f6bfec0f3d75f725a0c34e83da5e77bf1becbcc904f998426eddc4f',
  },
  {
    id: 'income-tax-code-art-198bis-income-2026',
    title:
      'Income Tax Code 1992 art. 198bis (deductibility of company car costs), income 2026, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/8b7adf79-6533-41f7-931a-469766d48795',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'd1262a8004d0ecc9eac1ac2a4705a7f22cc7569317e9c8979e9988cea7526536',
  },
  {
    id: 'income-tax-code-art-550-income-2026',
    title:
      'Income Tax Code 1992 art. 550 (transitional rules for company car costs), income 2026, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/bb467bcb-9593-4125-8d32-4ca6e9cef4f0',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '89d2f47ab01a5f96258a0e5e1764fc7895991eb7c98b0b804ec19e3fc50ece23',
  },
  {
    id: 'national-register-discrepancies-royal-decree-2008-03-19',
    title:
      'Royal decree of 19 March 2008 on the procedure for reporting differences found between the data of the National Register and the registers of art. 2 of the Act of 8 August 1983, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2008/03/19/2008000307/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a126b3cec7b7076d9dd59d7b687cd78c0ab29d37b39f4434c94ab9487c5c2055',
  },
  {
    id: 'performance-statement-royal-decree-1984-01-18',
    title:
      'Royal decree of 18 January 1984 on informing workers of the state of their hours when working time is organised under arts. 20, § 2, 20bis and 26bis of the Labour Act (implementing art. 9quater of the Wage Protection Act), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1984/01/18/1984012042/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'cf8ed66b8865ef07b02173cf9e6efb4e32da81001231e74981caa3a0e5650b07',
  },
  {
    id: 'pay-statement-data-royal-decree-2009-09-20',
    title:
      'Royal decree of 20 September 2009 setting certain data the pay statement must contain at each final wage payment, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2009/09/20/2009203990/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'cf249ddd94c37ab10b26f51021ce332757b4da7c4d3ec999d2c4ca581b253600',
  },
  {
    id: 'health-insurance-royal-decree-1996-07-03',
    title:
      'Royal decree of 3 July 1996 implementing the Act on compulsory health care and benefits insurance coordinated on 14 July 1994 (art. 223bis: birth-leave benefit), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1996/07/03/1996022344/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8fb440cce58753ff7a289c9e3711b3abd6c97039649eb7fded4af391e0043e6a',
  },
  {
    id: 'nar-cao-108-temporary-work-coordinated',
    title:
      'National Labour Council collective agreement no. 108 of 16 July 2013 on temporary work and agency work, as amended by no. 108/2 of 24 July 2018, coordinated text',
    url: 'https://cnt-nar.be/sites/default/files/documents/CAO-COORD/cao-108.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'ab047b14f30a5e71c36a22e4a1a6708b6b77651a19ebdcf6b597e6410a6fae77',
  },
  {
    id: 'nar-cao-103-time-credit-coordinated',
    title:
      'National Labour Council collective agreement no. 103 of 27 June 2012 on time credit, career reduction and landing jobs, as amended by no. 103bis of 27 April 2015, coordinated text',
    url: 'https://cnt-nar.be/sites/default/files/documents/CAO-COORD/cao-103.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'a135438bc6ac9ab4a50093358357dd1d6292559043c5861fe98e514da7141fa0',
  },
  {
    id: 'pc322-construction-agency-work-cao-2001-12-10',
    title:
      'PC 322 collective agreement of 10 December 2001 on agency work in the construction sector (60752/CO/322), scanned PDF without a text layer',
    url: 'https://public-search.werk.belgie.be/website-download-service/joint-work-convention/322/322-2001-005359.pdf',
    how: 'fetch',
    authority: 'CAO',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'c340c7e6aea28edee77f6bf68c3520f19f2b65b1fb25b0dc97669c6fcccf4f91',
  },
  {
    id: 'chamber-doc-56-1094-001',
    title:
      'Chamber of Representatives document 56K1094/001: bill raising the surcharges and the fine for Social Penal Code infringements with an aggravating factor, with its explanatory memorandum (not law)',
    url: 'https://www.dekamer.be/FLWB/PDF/56/1094/56K1094001.pdf',
    how: 'fetch',
    authority: 'PARLIAMENTARY',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'd7b1c467d24bafd1a254b8d0250b17868b9fdf4eac093c65b2aac2370bc20511',
  },
  {
    id: 'rva-temporary-unemployment-strike-lockout',
    title:
      'RVA employer page: temporary unemployment because of a strike or lock-out (social action), communication to the RVA (not law)',
    url: 'https://www.rva.be/werkgevers/tijdelijke-werkloosheid/tijdelijke-werkloosheid---staking-en-lock-out',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '143b70692ece6cdfe1b21ede781f495487a047d047c1e432dc8c419ee4a00d08',
  },
  {
    id: 'rva-temporary-unemployment-electronic-communication',
    title:
      'RVA employer page: electronic communication of temporary unemployment to the RVA (not law)',
    url: 'https://www.rva.be/werkgevers/tijdelijke-werkloosheid/tijdelijke-werkloosheid---elektronische-mededeling-van-de-tijdelijke-werkloosheid-aan-de-rva',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '86cf098ced1bbd53d44e75eb8e4c6c57052a3c58a0939e799241d1ba3292fe0b',
  },
  {
    id: 'rva-temporary-unemployment-amounts',
    title: 'RVA table of gross temporary-unemployment benefit amounts (not law)',
    url: 'https://www.rva.be/documentatie/bedragen/tijdelijke-werkloosheid',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2ee23823e79dbf4d7ec1ff98f3e5b376817d0604b7d76d7ea868bf50408858ff',
  },
  {
    id: 'fod-waso-employment-contracts-amounts-2026-01-01',
    title:
      'FOD WASO news: adjustment on 1 January 2026 of the wage amounts set by the Act of 3 July 1978, including the art. 29 threshold (not law)',
    url: 'https://werk.belgie.be/nl/news/aanpassing-op-1-januari-2026-van-de-loonbedragen-bepaald-bij-de-wet-van-3-juli-1978',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5e787630726cd3660f8dc171e808dc144b310181a84fe64687c20ffc4f64fc3f',
  },
  {
    id: 'fod-waso-employment-contracts-amounts-2027-01-01',
    title:
      'FOD WASO news: adjustment on 1 January 2027 of the wage amounts set by the Act of 3 July 1978, including the art. 29 threshold (not law)',
    url: 'https://werk.belgie.be/nl/news/aanpassing-op-1-januari-2027-van-de-loonbedragen-bepaald-bij-de-wet-van-3-juli-1978',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    effectiveFrom: '2027-01-01',
    ext: 'html',
    sha256: 'd8f2f039635a3b6f4f1cedc8acf70256fbf720c559352fda1eb16d8d0d317931',
  },
  {
    id: 'rsz-dmfa-remuneration-codes',
    title: 'RSZ administrative instructions, filling in the DmfA, remuneration codes (not law)',
    url: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/fill_in_dmfa/dmfa_fillinrules/salarydata/remunerationcode.html',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '08bf2db86cd85595582509a843d6b2c15a3e40f9a442c5e51d6cda7ce9be4aa2',
  },
  {
    id: 'rsz-restructuring-reduction',
    title: 'RSZ administrative instructions, target-group reduction for restructuring (not law)',
    url: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/deductions/structuralreduction_targetgroupreductions/restructuring.html',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bc8206fb5f1d06f942a9fef789b25b53af86fd25760174eaf3da76883837eef9',
  },
  {
    id: 'rsvz-withholding-start-2026-10-30',
    title:
      'The text that starts the RSVZ withholding on 30 October 2026 and introduces it in phases by the size of the debt',
    url: 'https://www.rsvz-inasti.fgov.be/nl/inhoudingsplicht-het-sociaal-statuut-van-de-zelfstandigen',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'EXISTENCE_UNCONFIRMED',
    recheckAfter: '2027-01-06',
    find: "only RSVZ's page states the start and the phases; no saved text sets them (art. 15/1 of royal decree no. 38 is in force from 1 July 2024). On 8 December 2026 Justel's list of implementing decrees of royal decree no. 38 (to 27 November 2026) and of the Programme Act of 22 December 2023 held none that sets the start",
  },
  {
    id: 'pc124-building-holiday-2027',
    title: 'A PC 124 decision fixing the collective building holiday dates for 2027',
    how: 'browser',
    authority: 'CAO',
    status: 'EXISTENCE_UNCONFIRMED',
    recheckAfter: '2027-01-06',
    find: 'the FOD WASO collective agreement search for joint committee 124; an unofficial page (securex-construction-calendar-2027) says the dates are only recommendations of the social partners',
  },
  {
    id: 'en-16931-1-2017',
    title:
      'EN 16931-1:2017+A1:2019 (with AC:2020), Electronic invoicing, Part 1: semantic data model of the core elements of an electronic invoice (not law)',
    url: 'https://app.nbn.be/data/r/platform/frontend/detail?p40_detail_id=91994&p40_id=172487&p40_language_code=en',
    how: 'browser',
    authority: 'TECHNICAL_SPEC',
    status: 'NOT_PUBLICLY_AVAILABLE',
    effectiveTo: '2026-03-18',
    find: 'NBN copy licensed to one user: it may not be reproduced or published, so the repository keeps no copy; access sponsored by the European Commission. NBN marks it withdrawn on 18 March 2026; the Commission says it stays compliant during the migration period',
  },
  {
    id: 'en-16931-1-2026',
    title: 'EN 16931-1:2026, Electronic invoicing, Part 1: semantic data model (not law)',
    url: 'https://app.nbn.be/data/r/platform/frontend/detail?p40_id=3501411&p_lang=en',
    how: 'browser',
    authority: 'TECHNICAL_SPEC',
    status: 'NOT_PUBLICLY_AVAILABLE',
    effectiveFrom: '2026-03-18',
    find: 'sold by NBN (EUR 205.00 on 9 December 2026, no sponsored access shown); amendment prA1 in preparation',
  },
  {
    id: 'cen-ts-16931-2-2017',
    title:
      'CEN/TS 16931-2:2017, Electronic invoicing, Part 2: list of syntaxes that comply with EN 16931-1 (not law)',
    url: 'https://app.nbn.be/data/r/platform/frontend/detail?p40_detail_id=82593&p40_id=217496&p40_language_code=en',
    how: 'browser',
    authority: 'TECHNICAL_SPEC',
    status: 'NOT_PUBLICLY_AVAILABLE',
    effectiveFrom: '2017-06-30',
    find: 'NBN copy licensed to one user, read on 9 December 2026: it may not be reproduced or published, so the repository keeps no copy; derivative use is allowed. Facts recorded in docs/legal-knowledge/standards/cen-ts-16931-2-2017.json',
  },
  {
    id: 'belgian-product-liability-transposition-2024-2853',
    title:
      'The Belgian act transposing Directive (EU) 2024/2853 on liability for defective products (transposition deadline 9 December 2026), presumably amending Civil Code Book 6, arts. 6.41 to 6.53',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'EXISTENCE_UNCONFIRMED',
    recheckAfter: '2027-01-06',
    find: 'Justel, the amendment list of the Act of 7 February 2024 (Civil Code Book 6, numac 2024001600); the Official Gazette from 9 December 2026 on; EUR-Lex national transposition measures for CELEX 32024L2853, which showed scripts a bot check on 9 December 2026',
  },
  {
    id: 'flemish-sewage-plant-discharge-decree-2014',
    title:
      'Flemish government decree of 21 February 2014 on discharging industrial wastewater onto a public sewage treatment plant (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1023994/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '9bbefcc4da5ccf9124cebf798961284afb66ccd6f70c77fcabfe276461126c43',
  },
  {
    id: 'flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03',
    title:
      'VLAREM II annex 1 (classification list), rubrics 1 to 2.3.4.1, version from 3 November 2026, one Codex Vlaanderen article version with its table',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingArtikelVersie/1553161',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '988ce636c537e4d2d5dd9065a40a85efeadbfc4b13317898ed4511da024d47fd',
  },
  {
    id: 'flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03',
    title:
      'VLAREM II annex 1 (classification list), rubrics 16 to 18.7, version from 3 November 2026, one Codex Vlaanderen article version with its table',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingArtikelVersie/1553166',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'ab7cd3214d31e49b01b3612830750301497b9631804fc228bd7064e7ee9ad154',
  },
  {
    id: 'flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03',
    title:
      'VLAREM II annex 1 (classification list), rubrics 2.3.4.2 to 3.7, version from 3 November 2026, one Codex Vlaanderen article version with its table',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingArtikelVersie/1553162',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '5cbc5a7e5bee32c2d504e5284f6ea469c39f781f32949f499944866f0be4a024',
  },
  {
    id: 'flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03',
    title:
      'VLAREM II annex 1 (classification list), rubrics 30 to 36.4, version from 3 November 2026, one Codex Vlaanderen article version with its table',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingArtikelVersie/1553169',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'f0e772d5cffcca17f983d25be74b2db848da477811a795824e514ea5b8569fc6',
  },
  {
    id: 'flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03',
    title:
      'VLAREM II annex 1 (classification list), rubrics 4 to 7.14, version from 3 November 2026, one Codex Vlaanderen article version with its table',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingArtikelVersie/1553163',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '3bd4be08bd436cc75457cc8a5cac19c5e3528a300598f0ea45f4d4d79f5826de',
  },
  {
    id: 'flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03',
    title:
      'VLAREM II annex 1 (classification list), rubrics 57 to 63, version from 3 November 2026, one Codex Vlaanderen article version with its tables',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingArtikelVersie/1553172',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '1a8f075d2bb912ebce8687e2823570d3809128d0644bcae86c1ef35d91aa6d66',
  },
  {
    id: 'flemish-vlarem-ii-annex-4-5-4-2014-10-04',
    title:
      'VLAREM II annex 4.5.4 (noise guide values for classified installations), version from 4 October 2014, one Codex Vlaanderen article version with its table',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingArtikelVersie/1255925',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'eaaf6f52faa71f4ca535ea83c6ec310b69eab84e3f0d46866e4527158f33377d',
  },
  {
    id: 'flemish-vlarem-ii-annex-5-17-1-2015-06-01',
    title:
      'VLAREM II annex 5.17.1 (separation distances for stores of dangerous products), version from 1 June 2015, one Codex Vlaanderen article version with its tables',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingArtikelVersie/1255941',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '5dbc34b4f04a72cffdb5d713439f7e780f8cb4d6d3f8a6635eb15f4ac2c4f6de',
  },
  {
    id: 'flemish-vlarem-ii-annex-5-6-1-2015-06-01',
    title:
      'VLAREM II annex 5.6.1 (separation distances for above-ground storage of flammable liquids), version from 1 June 2015, one Codex Vlaanderen article version with its table',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingArtikelVersie/1255933',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '243763c9094c6cea98e26202bd4c1331418f6874616195849fd697f301981a0c',
  },
  {
    id: 'flemish-water-catchment-activities-decree-1985',
    title:
      'Flemish Executive decree of 27 March 1985 regulating activities within water-catchment areas and protection zones (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1007914/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '4b95f943e540c02b68e8e840a0b41f107bb1e7c0a24c23720e2662f206ef75ae',
  },
  {
    id: 'flemish-water-catchment-delineation-decree-1985',
    title:
      'Flemish government decree of 27 March 1985 on the delineation of water-catchment areas and protection zones (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1002781/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'e903fa9187ca1002a0ddc83fb2a4836568790169c5320b92b94430df33ab099a',
  },
  {
    id: 'propane-butane-stores-royal-decree-1968',
    title:
      'Royal decree of 21 October 1968 on stores of liquefied commercial propane, commercial butane or their mixtures in fixed unrefrigerated tanks, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1968/10/21/1968102103/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '893a6c1eba1b289f947d055ba74ba67063b377f518772d162dec544e6075afb4',
  },
  {
    id: 'public-procurement-placement-special-royal-decree-2017',
    title:
      'Royal decree of 18 June 2017 on the award of public contracts in the special sectors, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2017/06/18/2017203313/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '9f4e18dcb3f2866fc9fdeb5281eac89b8eacc577b5d82db7d85c6ffccfb7f8fc',
  },
  {
    id: 'regulation-1182-71-time-limits',
    title:
      'Regulation (EEC, Euratom) No 1182/71 of the Council of 3 June 1971 determining the rules applicable to periods, dates and time limits, EUR-Lex, Dutch',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:31971R1182',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'eurlex-text',
    sha256: '6abdb3b5ad99c3d6a63eb5f39e1912f1e8c30716590386006ddf4583cfcb4750',
  },
  {
    id: 'brugel-decision-259-2024-electricity-technical-regulation',
    title:
      'Brugel decision 259 of 21 February 2024 approving the new technical regulation for the management of the Brussels electricity distribution grid and access to it (decision only, without the regulation text)',
    url: 'https://brugel.brussels/publication/document/decisions/2024/fr/DECISION-259-RT-ELECTRICITE-GRD.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'a2171bd1df67e7dcc787dc0f5671501ca4d794a8fe2df9fda6c38da8ed4b2f6a',
  },
  {
    id: 'brussels-electricity-technical-regulation-2024-gazette',
    title:
      'Brugel decision 259 of 21 February 2024 approving the technical regulation for the management of and access to the Brussels electricity distribution network, with the regulation, as published in the Belgian Official Gazette of 18 March 2024 (excerpt: PDF pages 58 to 409, printed pages 32422 to 32773)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2024/03/18_1.pdf#page=58',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '138ba8909a090b7c22728fe79e89806781c739554a1385295a9e0d6edf5f096d',
    excerptOf: {
      originalSha256: 'd96a972162458d1416cb71e6d0db452272f4865859cb847dc37188df4f1ae8b9',
      pages: '58-409',
    },
  },
  {
    id: 'brussels-electricity-technical-regulation-coordinated-2026-04-01',
    title:
      'Brussels electricity distribution technical regulation, coordinated version at 1 April 2026 with the changes of Brugel decisions 305 and 380 marked, Sibelga (unofficial coordination)',
    url: 'https://www.sibelga.be/asset/file/78ad96bc-e591-11ef-9dff-005056970ffd',
    how: 'browser',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '601fef7adcaeda7ec42be5875fe61d6a390196f73ad70b4605f73d94fd7a9efc',
    excerptOf: {
      originalSha256: '501973c61ce69e005f8e6bfe1ef530a568b061b7389f816a7356770e5079763c',
      pages: '1-194',
    },
  },
  {
    id: 'brugel-decision-260-2024-gas-technical-regulation',
    title:
      'Brugel decision 260 of 21 February 2024 approving the proposed amendment of certain provisions of the technical regulation for the Brussels gas distribution grid (decision only, without the regulation text)',
    url: 'https://brugel.brussels/publication/document/decisions/2024/fr/DECISION-260-RT-GAZ-GRD.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '51745e952e42b6de7ccce0677902190fecfef776faad907179b2f0bfa7f04665',
  },
  {
    id: 'brugel-decision-305-2024-electricity-technical-regulation-amendment',
    title:
      'Brugel decision 305 of 18 December 2024 on an amendment of the technical regulation for the Brussels electricity distribution grid (decision only, without the regulation text)',
    url: 'https://brugel.brussels/publication/document/decisions/2024/fr/DECISION-305-RT-Electricit%C3%A9.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '527f167f026d640f180a0ae5cbb9d6e1d63205e7bf9ca8598062d5495dd3576c',
  },
  {
    id: 'brugel-decision-380-2026-electricity-technical-regulation-amendment',
    title:
      'Brugel decision 380 of 26 February 2026 on an amendment of the technical regulation for the Brussels electricity distribution grid',
    url: 'https://brugel.brussels/publication/document/decisions/2026/fr/DECISION-380-MODIFICATION-RT-ELECTRICITE.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'e51326a0eca7efcb1302cadbe1dc225746f14dd69e1c8acb1cae113be453d545',
  },
  {
    id: 'brugel-decision-414-2026-gas-technical-regulation',
    title:
      'Brugel decision 414 of 20 October 2026 approving the proposed amendment of the technical regulation for the Brussels gas distribution grid, with the text of the amended regulation and its annexes; the amendments enter into force on 1 January 2027',
    url: 'https://brugel.brussels/publication/document/decisions/2026/fr/DECISION-414-APPROBATION-RT-GAZ.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'FUTURE_EFFECTIVE',
    effectiveFrom: '2027-01-01',
    ext: 'pdf',
    sha256: 'c4c5b6fff553b770165bcc9604470ac2c8b59ca4b961224fd50173e6a454889c',
  },
  {
    id: 'brussels-air-climate-energy-code-2013-fr',
    title:
      'Brussels ordinance of 2 May 2013 laying down the air, climate and energy code (COBRACE), consolidated, French',
    url: 'https://www.ejustice.just.fgov.be/eli/ordonnance/2013/05/02/2013031357/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '1c6c7e513b8a00c7853b766e84d03d830a060179d5e1e59eb70f2458f2f6a21a',
  },
  {
    id: 'flemish-vlarem-ii-art-1-1-2-2026-12-11',
    title:
      'VLAREM II art. 1.1.2 (definitions), version of 11 December 2026, one Codex Vlaanderen article version',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingArtikelVersie/1553446',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    effectiveFrom: '2026-12-11',
    effectiveTo: '2026-12-11',
    ext: 'json',
    sha256: 'aba42d1b1c19b1c185b6d8a49b3f4c93b778e4799cfd8c8d6742d8bf2a4abcea',
  },
  {
    id: 'flemish-vlarem-ii-art-1-1-2-2026-12-12',
    title:
      'VLAREM II art. 1.1.2 (definitions), version from 12 December 2026, one Codex Vlaanderen article version',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingArtikelVersie/1533300',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    effectiveFrom: '2026-12-12',
    ext: 'json',
    sha256: 'a3684942084ca9f5879154a968075dad0494ae2bd07b3a3aa6dda87dc374727a',
  },
  {
    id: 'flemish-vlarema-art-4-3-2-2027-01-01',
    title:
      'VLAREMA art. 4.3.2 (separate offering of business-waste streams), version from 1 January 2027, one Codex Vlaanderen article version',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingArtikelVersie/1512906',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'FUTURE_EFFECTIVE',
    effectiveFrom: '2027-01-01',
    ext: 'json',
    sha256: '55b1e3c5e225763a13203c287293ec4dddad38c8b889f323ace800d8e246b4ff',
  },
  {
    id: 'eu-fgas-certification-implementing-regulation-2015-2067',
    title:
      'Commission Implementing Regulation (EU) 2015/2067 establishing minimum requirements and the conditions for mutual recognition for the certification of natural persons and companies working on stationary refrigeration, air conditioning and heat pump equipment and refrigeration units of refrigerated trucks and trailers containing fluorinated greenhouse gases, as published in the Official Journal (Dutch)',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32015R2067',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'SUPERSEDED',
    ext: 'eurlex-text',
    sha256: '6b3b26198de02fe49ce000aa388ae7c2ee17275cae5b209f2a3f08dc696a30aa',
  },
  {
    id: 'eu-fgas-certification-implementing-regulation-2024-2215',
    title:
      'Commission Implementing Regulation (EU) 2024/2215 establishing, pursuant to Regulation (EU) 2024/573, minimum requirements for certification of natural persons and undertakings for stationary refrigeration, air conditioning and heat pump equipment and other equipment containing fluorinated greenhouse gases or their alternatives, and repealing Implementing Regulation (EU) 2015/2067, as published in the Official Journal (Dutch)',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32024R2215',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'eurlex-text',
    sha256: '0eede0e3909826714cc529ceee12944288d8142020b32a5bc4d92a9f6c6f2591',
  },
  {
    id: 'flemish-unnavigable-watercourses-act-1967-12-28',
    title:
      'Act of 28 December 1967 on unnavigable watercourses, Flemish consolidated version (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1008791/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '8fe7bd30128eb0eb74b6ede986e344bfbe832c9939ee6f250810961633d4c1c1',
  },
  {
    id: 'dangerous-mixtures-royal-decree-1993-01-11',
    title:
      'Royal decree of 11 January 1993 on the classification, packaging and labelling of dangerous preparations (since 2010 "mixtures") for placing on the market or use, Justel consolidated text (updated to 3 April 2014), repealed from 1 June 2015',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1993/01/11/1993025052/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'SUPERSEDED',
    effectiveFrom: '1993-05-17',
    effectiveTo: '2015-05-31',
    ext: 'html',
    sha256: 'c7b3780715e6bda794baf58b0c49afa162ca5f6a7f0cea8ad76240e32050b677',
  },
  {
    id: 'reach-clp-implementation-royal-decree-2010-02-11',
    title:
      'Royal decree of 11 February 2010 amending the royal decrees of 24 May 1982 and 11 January 1993 and repealing the royal decrees of 25 February 1996, 5 October 1998 and 18 June 2003, implementing Regulations (EC) No 1907/2006 and No 1272/2008 in Belgian law, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2010/02/11/2010024059/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd75386111cfa9032f2831a0ebf1c4442c68e4b735d65a5910fc7aebc90dcbabc',
  },
  {
    id: 'order-of-architects-act-1963-06-26',
    title: 'Act of 26 June 1963 establishing an Order of Architects, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/1963/06/26/1963062602/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'eadc85bd58efe9519233131330160023732acc2d996c270b9ae25b5790413edd',
  },
  {
    id: 'flemish-supplementary-traffic-regulations-decree-2008-05-16',
    title:
      'Flemish decree of 16 May 2008 on supplementary road traffic regulations and the placing and cost of traffic signs (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1016816/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '3277cd857cf944da50042933e6560092c134ce75cfb3f766858ee81d1edfdc92',
  },
  {
    id: 'vehicle-registration-ministerial-decree-2001-07-23',
    title:
      'Ministerial decree of 23 July 2001 on the registration of vehicles, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2001/07/23/2001014154/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '8c124ea16939ec1d13e050808acfa8bb20e0aefd21265f96607174521337cb34',
  },
  {
    id: 'flemish-notification-acts-amendment-decree-2026-02-06',
    title:
      'Flemish government decree of 6 February 2026 amending the decree of 16 July 2010 on acts subject to notification under the Flemish Spatial Planning Code (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1041787/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '7dbea71df5fc3c6d9987daf6f5624ddaac1e92b3739d2e7f2e2e0eb500bc4985',
  },
  {
    id: 'flemish-permit-free-acts-amendment-decree-2026-02-06',
    title:
      'Flemish government decree of 6 February 2026 amending the decree of 16 July 2010 on urban planning acts that need no environmental permit and the decree of 7 May 2021 implementing the Act of 28 December 1967 on unnavigable watercourses (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1041786/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '86cf19c1ed7fa768c58cc8d316e7cb3e8dc0239739dc610dcdcf6be86087c657',
  },
  {
    id: 'flemish-municipal-permit-acts-list-decree-2026-02-06',
    title:
      'Flemish government decree of 6 February 2026 setting the limitative list of acts municipalities may make subject to a permit, art. 4.2.5 of the Flemish Spatial Planning Code (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1041788/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'b660c8885b7fe0fab488461290240717f52214cff86782f4d201a613a6d2988a',
  },
  {
    id: 'flemish-renovation-obligation-circular-omg-veka-2022-1',
    title:
      'Circular OMG/VEKA 2022/1 of 23 December 2022 on the scope of the renovation obligation for residential and non-residential buildings (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1037853/VolledigDocument',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '10be3f3d18c2fd2030ddcb1e102a6459ac88a7e87713c603ce41406cae9c06ae',
  },
  {
    id: 'income-tax-code-art-21-income-2026',
    title:
      'Income Tax Code 1992 art. 21 (income from movable property that is exempt), income 2026, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/ac5b4955-e02d-4ae5-aa34-7eb078540755',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '38f94e110bed81149fdb85ebfb79a712a76d7b81e9a7d1a00211a79c64ed6993',
  },
  {
    id: 'income-tax-code-art-21-income-2027',
    title:
      'Income Tax Code 1992 art. 21 (income from movable property that is exempt), income 2027, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/0619a58a-4dfe-448a-92ec-af84bb320412',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'cc944dc850fd466f0d10d94b979e70044791e63b652617c034154ee2c91b3bb0',
  },
  {
    id: 'kb-wib-92-art-2bis-income-2026',
    title:
      "Royal decree executing the Income Tax Code 1992 (KB/WIB 92), art. 2bis (yearly document for start-up loans), income 2026 (FisconetPlus's page for income 2027 was byte-identical), FisconetPlus",
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/32d91161-7f2f-4671-b314-99d9348799e1',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '0e5c3677dbdbe7f650516dec18179499c08e09f89c85edf8b646fc4bb0d4659b',
  },
  {
    id: 'plant-protection-sustainable-use-royal-decree-2013-03-19',
    title:
      'Royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (phytolicence), Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2013/03/19/2013024124/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161',
  },
  {
    id: 'brussels-pesticides-ordinance-2013-06-20',
    title:
      'Brussels ordinance of 20 June 2013 on a use of pesticides compatible with the sustainable development of the Brussels-Capital Region, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/ordonnantie/2013/06/20/2013031469/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f',
  },
  {
    id: 'brussels-pesticides-ordinance-2013-implementing-decrees-list',
    title:
      'Justel list of the implementing decrees of the Brussels ordinance of 20 June 2013 on a use of pesticides compatible with sustainable development (numac 2013031469)',
    url: 'https://www.ejustice.just.fgov.be/cgi_loi/article.pl?language=nl&arrexec=1&lg_txt=n&type=&sort=&numac_search=2013031469&cn_search=2013062002&caller=eli&&view_numac=2013062002nl',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'html',
    sha256: 'ff1b68943181189f8284b594d0e4c7d14db8fd1dda619cebff1edfbab7fcb053',
  },
  {
    id: 'brussels-plant-protection-low-risk-decree-2024-06-06',
    title:
      'Brussels government decree of 6 June 2024 regulating the use of plant protection products other than low-risk ones, adding conditions of use to the derogations of art. 9 of the ordinance of 20 June 2013 and amending the decree of 16 July 2015, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/06/06/2024006081/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4488f5549bb6663dacfe97afff04761325003f12d5926f7d6d77d52bbd384659',
  },
  {
    id: 'brussels-phytolicence-training-decree-2017-03-31',
    title:
      'Brussels government decree of 31 March 2017 on the basic examination, initial training and continuing training for the phytolicence, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2017/03/31/2017011564/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7aefafd78a51f7c08fdc6587316edffe953f004e4f39daf3ba52317037939d8a',
  },
  {
    id: 'flemish-permit-free-acts-decree-2010-07-16-codex',
    title:
      'Flemish government decree of 16 July 2010 on urban planning acts that need no environmental permit (vrijstellingsbesluit), with article versions (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1019375/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'ce0e2a7423767d22f1927775adf3f322bb637f7ffa9b8fad08c44ee2161f3d8a',
  },
  {
    id: 'flemish-permit-free-acts-amendment-decree-2016-07-15',
    title:
      'Flemish government decree of 15 July 2016 amending the decree of 16 July 2010 on acts that need no urban planning permit and other decrees (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1027414/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'b81f5c79d02ed4bab1050559bcaf18f0bd2a59e18c64dbcd4fdeb6927c077cc8',
  },
  {
    id: 'flemish-permit-free-acts-architect-amendment-decree-2026-07-10',
    title:
      'Flemish government decree of 10 July 2026 amending the decree of 1 July 1997 on vacant and neglected business premises and the Flemish Tax Code decree of 20 December 2013 (repeal of the clean-up subsidy), and amending the permit-free acts decree of 16 July 2010 (architect condition for stability works, arts. 14 and 15) (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1042291/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'e72f2002172483d6d7ac46c8543ae968b8ce7519dfde9c8768e2da16189bdcb7',
  },
  {
    id: 'flemish-lez-amendment-decree-2019-09-06',
    title:
      'Flemish government decree of 6 September 2019 amending various provisions of the decree of 26 February 2016 on low-emission zones (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1032307/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'cf7cfd93a7e69c78492f13abd0902c4bbe463f9967caae0ea2fd33192f756314',
  },
  {
    id: 'flemish-lez-amendment-decree-2023-09-22',
    title:
      'Flemish government decree of 22 September 2023 amending the decree of 26 February 2016 on low-emission zones (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1038882/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '64966675792e24fc14e184a953217345590d7330658d3ba505601d48c8d86366',
  },
  {
    id: 'flemish-lez-amendment-decree-2024-04-26',
    title:
      'Flemish government decree of 26 April 2024 amending the decree of 26 February 2016 on low-emission zones (Codex Vlaanderen open data)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1039727/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '1d34ce055e95838cb2f21af6b95e4a7fc7a3b47cbd7f415a53b3095fee9fe6d4',
  },
  {
    id: 'dpa-advice-2026-24-programme-act-social-fraud-attendance',
    title:
      'Data Protection Authority advice 24/2026 of 23 February 2026 on the draft Programme Act, title 6 social fraud, attendance registration (not law)',
    url: 'https://www.autoriteprotectiondonnees.be/publications/avis-n0-24-2026.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: '928e01d815b55cfeeb41cb06046d99699613a65f79c6fdd9770126d74953a554',
  },
  {
    id: 'dpa-advice-2026-142-construction-attendance-royal-decree',
    title:
      'Data Protection Authority advice 142/2026 of 1 July 2026 on the draft royal decree amending the royal decree of 11 February 2014 on electronic attendance registration on temporary or mobile sites (not law)',
    url: 'https://www.autoriteprotectiondonnees.be/publications/avis-n0-142-2026.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'ed4e876a7c344132ccdd4e72e275028c0154e8231cf3829d5ea1b0bfac9ec7a6',
  },
  {
    id: 'fps-employment-labour-law-modernisation-2026-06-01-news',
    title:
      'FOD WASO news, modernisation of labour law from 1 June 2026: the two Acts of 18 May 2026 (voluntary overtime, work rules and other measures) (not law)',
    url: 'https://werk.belgie.be/nl/news/modernisering-van-het-arbeidsrecht-vanaf-1-juni-2026-nieuwe-maatregelen-die-uitvoering-geven',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'd626a6e07ba20f4e97368b864a28d735ae3dd0ced27b64f7a5df6d85ef7c81f5',
  },
  {
    id: 'income-tax-code-art-275-5-historical',
    title:
      'Income Tax Code 1992, art. 275^5 (withholding exemption for shift, night and construction team work), historical versions, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/e4feeac7-f4d7-4d8f-9293-07923e286755',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '1f536598d8a65463c74eec5ceb7d900b06039a506b991976a26140f13e93328b',
  },
  {
    id: 'income-tax-code-art-275-5-income-2020',
    title:
      'Income Tax Code 1992, art. 275^5 (withholding exemption for shift, night and construction team work), version for income 2020, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/0326ef5d-17a7-4b0d-99fa-3d96baeeb0e5',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'd324448fe6a65a9c5c2843806e4bc1926bc86a166b4f8fae5d4371b7a3f7fad8',
  },
  {
    id: 'income-tax-code-art-275-5-income-2021',
    title:
      'Income Tax Code 1992, art. 275^5 (withholding exemption for shift, night and construction team work), version for income 2021, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/eb7540a6-ee23-4b24-99a2-374c4761d6ce',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '4304f0d989e8363c37e28519f45fde45b820ac9f409e9580cf272c2fe9c045df',
  },
  {
    id: 'income-tax-code-art-275-5-income-2022',
    title:
      'Income Tax Code 1992, art. 275^5 (withholding exemption for shift, night and construction team work), version for income 2022, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/9031c83a-a844-47ab-8450-feb240340f59',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'd8c0e5541a860bffadf0f5e2997a88ce3231e64ff9cbb7d330e2484c6b8a8068',
  },
  {
    id: 'income-tax-code-art-275-5-income-2025',
    title:
      'Income Tax Code 1992, art. 275^5 (withholding exemption for shift, night and construction team work), version for income 2025, FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/62594124-fdb2-4f9c-88d8-5a15bca513cf',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '1b8c8ba1f8313ebf1081d16297fc5201f462955e74ca3d7b56dcdce7a58db293',
  },
  {
    id: 'tax-financial-provisions-act-2022-11-20',
    title: 'Act of 20 November 2022 on various tax and financial provisions, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2022/11/20/2022034191/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '20c0433c5e64ab4794cec4d6e49c463e8ca8fc045b1f1aaf728ef7f6bcb3c173',
  },
  {
    id: 'flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03',
    title:
      'VLAREM II annex 1 (classification list), rubrics 10 to 15.6, version from 3 November 2026, one Codex Vlaanderen article version with its table',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingArtikelVersie/1553165',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '973eeb4146f1e2a3b2e7ecb4b0f16ef0ab0d9a2b2ca384d20eedba871f8fd59e',
  },
  {
    id: 'flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03',
    title:
      'VLAREM II annex 1 (classification list), rubrics 21 to 29.5.10, version from 3 November 2026, one Codex Vlaanderen article version with its table',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingArtikelVersie/1553168',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: 'd42301b3c4702e97d334e02dda9a44e05a7eb50ee02c5f85af7544f52b7e534b',
  },
  {
    id: 'flemish-notification-acts-amendment-decree-2026-02-06-justel',
    title:
      'Flemish government decree of 6 February 2026 amending the Flemish government decree of 16 July 2010 on acts subject to notification under the Flemish Spatial Planning Code, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/02/06/2026001334/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a27e0ccf4d04f678ce71caeac11739dcdebd129711ccf3d6120abd1b4c813750',
  },
  {
    id: 'flemish-permit-free-acts-amendment-decree-2026-02-06-justel',
    title:
      'Flemish government decree of 6 February 2026 amending the Flemish government decree of 16 July 2010 on urban planning acts that need no environmental permit and the decree of 7 May 2021 on unnavigable watercourses, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/02/06/2026001335/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '84d05a4bfe4ec5d614c66402409d86aef804f254f33299d5018cee3e80c16433',
  },
  {
    id: 'flemish-sewer-code-ministerial-decree-2012-08-20',
    title:
      'Flemish ministerial decree of 20 August 2012 establishing the code of good practice for the design and construction of sewer systems, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2012/08/20/2012205032/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3552a6669a771060b22e4011f07331a16d8e42ceca1e9e79af0523b907b13d05',
  },
  {
    id: 'ciw-sewer-systems-code-of-good-practice-2012',
    title:
      'Coördinatiecommissie Integraal Waterbeleid, code of good practice for the design, construction and maintenance of sewer systems, combined PDF of August 2012 (guidance published by the authority, not the Gazette text)',
    url: 'https://www.integraalwaterbeleid.be/nl/publicaties/code-goede-praktijk-rioleringssystemen/Code%20Van%20Goede%20Praktijk%20Rioleringssystemen.pdf/@@download/file/Code%20Van%20Goede%20Praktijk%20Rioleringssystemen.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'c8968f757424ee13d9909d090f61369afd3a9d9441a79abfb741b37fdef5a6d1',
  },
  {
    id: 'ciw-sewer-code-part-3-source-measures-2024-12-18',
    title:
      'Coördinatiecommissie Integraal Waterbeleid, code of good practice for the design, construction and maintenance of sewer systems, technical explanation part 3, source measures, version of 18 December 2024 (guidance, not law)',
    url: 'https://www.integraalwaterbeleid.be/nl/publicaties/code-goede-praktijk-rioleringssystemen/CGP_deel3_bronmaatregelen_actualisatie20142.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '2743b231f0d3aa4761df68fcb6c93d168b553647f61529769fcd2727a29867a1',
  },
  {
    id: 'ciw-sewer-code-part-6-sizing-2016-12',
    title:
      'Coördinatiecommissie Integraal Waterbeleid, code of good practice for the design, construction and maintenance of sewer systems, technical explanation part 6, sizing of rainwater and combined sewers, version of December 2016 (guidance, not law)',
    url: 'https://www.integraalwaterbeleid.be/nl/publicaties/code-goede-praktijk-rioleringssystemen/CGP_rioleringen_uitgebreid_deel6.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '212038871e2986c567bbf58672e8381cbd67523303cf6efece919ce20423bc1a',
  },
  {
    id: 'ciw-sewer-code-part-10-inspection-2021-06-18',
    title:
      'Coördinatiecommissie Integraal Waterbeleid, code of good practice for the design, construction and maintenance of sewer systems, technical explanation part 10, standards and minimum conditions for sewer inspection, version of 18 June 2021 (guidance, not law)',
    url: 'https://www.integraalwaterbeleid.be/nl/publicaties/code-goede-praktijk-rioleringssystemen/deel-10-standaarden-en-minimum-voorwaarden-met-betrekking-tot-inspectie',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '0de4c7c7d20bf6b99fc76fb6f523d681cb31f1283b7445001493ff0a288b2632',
  },
  {
    id: 'ciw-sewer-code-part-10-annex-1-condition-classes-2021-06-18',
    title:
      'Coördinatiecommissie Integraal Waterbeleid, code of good practice for the design, construction and maintenance of sewer systems, technical explanation part 10, annex 1, classification of the structural condition class (EN 13508-2), version of 18 June 2021 (guidance, not law)',
    url: 'https://www.integraalwaterbeleid.be/nl/publicaties/code-goede-praktijk-rioleringssystemen/deel-10-standaarden-en-minimum-voorwaarden-m-b-t-inspectie-classificatie-structurele-toestandsklasse',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '6dee14300c89db971740bf74750b11ade60cf7a5b6609b24a91e5c6cd9900905',
  },
  {
    id: 'vvsg-code-infrastructure-utility-works-municipal-roads-2016-10-18',
    title:
      'VVSG, Code voor infrastructuur- en nutswerken langs gemeentewegen (code for infrastructure and utility works along municipal roads, Code Nuts), version of 18 October 2016 (agreement framework, not law)',
    url: 'https://www.vvsg.be/media/1701/download',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '9ae59271db3f5fa8e3d55424992dff613efe02603ef0c8965a9998f25858dd35',
  },
  {
    id: 'awv-worksite-signalling-category-1-non-motorways-2015',
    title:
      'Agentschap Wegen en Verkeer, worksite signalling schemes, works of the 1st category on roads other than motorways with a speed limit above 90 km/h, 2015 (guidance, not law)',
    url: 'https://wegenenverkeer.be/sites/default/files/uploads/documenten/MOW-AWV-2015-8-cat.%201%20niet-autosnelwegen.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '70d6cd68ccce360be79916b7771fe5f91a6d0ce650c90218aaab6dd762f45771',
  },
  {
    id: 'awv-worksite-signalling-category-5-motorways-2015',
    title:
      'Agentschap Wegen en Verkeer, worksite signalling schemes, works of the 5th category on motorways, 2015 (guidance, not law)',
    url: 'https://wegenenverkeer.be/sites/default/files/uploads/documenten/MOW-AWV-2015-8-cat.%205%20autosnelwegen.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '63705a974a7112f144e158c2d62ea356ce3b492d7a7f86afb7cbbcc6a948b910',
  },
  {
    id: 'awv-worksite-signalling-category-5-non-motorways-2015',
    title:
      'Agentschap Wegen en Verkeer, worksite signalling schemes, works of the 5th category on roads other than motorways with a speed limit above 90 km/h, 2015 (guidance, not law)',
    url: 'https://wegenenverkeer.be/sites/default/files/uploads/documenten/MOW-AWV-2015-8-cat.%205%20niet-autosnelwegen.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'fa54161db8ccdc56cef0ef99b9ef083eaaf61b5f2bd682d46f001a448bc214c2',
  },
  {
    id: 'awv-worksite-signalling-category-6-non-motorways-2015',
    title:
      'Agentschap Wegen en Verkeer, worksite signalling schemes, works of the 6th category on roads other than motorways with a speed limit above 90 km/h, 2015 (guidance, not law)',
    url: 'https://wegenenverkeer.be/sites/default/files/uploads/documenten/MOW-AWV-2015-8-cat.%206%20niet-autosnelwegen.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '006181f2eceefeb91cd7ea115d1b684cc9f77279c967a70e1b3efe1accd617c2',
  },
  {
    id: 'awv-worksite-signalling-categories-1-to-4-non-motorways-2007',
    title:
      'Agentschap Wegen en Verkeer, worksite signalling on roads other than motorways, works of the 1st to 4th category, speed limit up to 90 km/h, 2007 (guidance, not law)',
    url: 'https://wegenenverkeer.be/sites/default/files/uploads/documenten/Werfsignalisatie%20op%20niet-autosnelwegen.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'fd2f37c01082e6525699f3af4c4abc0ca6f6b94042fc742b052f46b24a5a4799',
  },
  {
    id: 'awv-worksite-signalling-training-proof-criteria-2019-10-11',
    title:
      'Agentschap Wegen en Verkeer, criteria for the proof of training in worksite signalling (Standard specification 250 v4.1, section 10-4.1.3), version of 11 October 2019 (guidance, not law)',
    url: 'https://wegenenverkeer.be/sites/default/files/uploads/documenten/criteria%20bewijs%20van%20opleiding.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '7a17481188b101bd7054476721dc52f2788e4a186901f36f9f173bf4ff3f202a',
  },
  {
    id: 'sb250-v5-0-chapter-17-sewers',
    title:
      'Standaardbestek 250 voor de wegenbouw (Standard specification 250 for road works), version 5.0, chapter 17, sewers and drainage of water (technical specification, not law)',
    url: 'https://assets.vlaanderen.be/image/upload/v1751966713/repositories-prd/SB250-Hoofdstuk17-versie5.0_elcuid.pdf',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'dd3504d83b9a9c578f9306a4d2d8331620ecfaa45ae4bb9c431efc2dd58b15dc',
  },
  {
    id: 'sb250-v5-0-chapter-20-signalling',
    title:
      'Standaardbestek 250 voor de wegenbouw (Standard specification 250 for road works), version 5.0, chapter 20, signalling (technical specification, not law)',
    url: 'https://assets.vlaanderen.be/image/upload/v1751971986/repositories-prd/SB250-Hoofdstuk20-versie5.0_edekrq.pdf',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '6f6464f63b8eaedede3c5589ec0de23014a38c53f1e06288516e6d3313787f3a',
  },
  {
    id: 'sb250-v5-0-chapter-22-maintenance-and-repair',
    title:
      'Standaardbestek 250 voor de wegenbouw (Standard specification 250 for road works), version 5.0, chapter 22, maintenance and repair works (technical specification, not law)',
    url: 'https://assets.vlaanderen.be/image/upload/v1751973427/repositories-prd/SB250-Hoofdstuk22-versie5.0_bnrjs5.pdf',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'ef7f7dd55a191de884a1af63f7cf97dd4292205996676e0879df0a536f670677',
  },
  {
    id: 'recycled-granulates-unit-regulation-ministerial-decree-2011-07-25',
    title:
      'Flemish ministerial decree of 25 July 2011 approving the unit regulation for recycled granulates (OVAM eenheidsreglement), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2011/07/25/2011035674/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7b097b9114799af9c94699f761c1ef48118629fcce37a2724195b534cec7db15',
  },
  {
    id: 'recycled-granulates-unit-regulation-amendment-ministerial-decree-2018-04-19',
    title:
      'Flemish ministerial decree of 19 April 2018 amending the annex to the ministerial decree of 25 July 2011 approving the unit regulation for recycled granulates, Gazette text (8 May 2018, numac 2018012013)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2018-05-08&numac=2018012013',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '89d486f43826014c9574d2d340a04f4de887520f3103c77edd8d632e6d54d1e0',
  },
  {
    id: 'recycled-granulates-unit-regulation-2018-gazette',
    title:
      'Flemish ministerial decree of 19 April 2018 replacing the annex (the unit regulation for recycled granulates) to the ministerial decree of 25 July 2011, with the annex, as published in the Belgian Official Gazette of 8 May 2018, first edition (excerpt: PDF pages 122 to 211, printed pages 38620 to 38709)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2018/05/08_1.pdf#page=122',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'af0f5792babe1c51e3b98e37eeacbaf7de355e705736dcb7dbdb664021ab092b',
    excerptOf: {
      originalSha256: 'd9a3721f8577c32972607125f5145a74a887c04fd075981b7f155eedebb4b893',
      pages: '122-211',
    },
  },
  {
    id: 'recycled-granulates-unit-regulation-amendment-ministerial-decree-2018-07-03',
    title:
      'Flemish ministerial decree of 3 July 2018 amending the annex to the ministerial decree of 25 July 2011 approving the unit regulation for recycled granulates as regards the test value for physical contamination, Gazette text (8 August 2018, numac 2018013199)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2018-08-08&numac=2018013199',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '1b4fa6e2ccdb0cb3bcb3086f9f7dac269bafff63f8e373f20cb9861580912269',
  },
  {
    id: 'recycled-granulates-unit-regulation-amendment-ministerial-decree-2019-12-19',
    title:
      'Flemish ministerial decree of 19 December 2019 amending the ministerial decree of 25 July 2011 approving the unit regulation for recycled granulates and the ministerial decree of 3 July 2018, Gazette text (28 January 2020, numac 2020020032)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2020-01-28&numac=2020020032',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7819ac02bef1bffc356b226903ea1852445f9a4b7ea7957e71af1927670feff4',
  },
  {
    id: 'recycled-granulates-unit-regulation-amendment-ministerial-decree-2021-12-14',
    title:
      'Flemish ministerial decree of 14 December 2021 amending art. 7.6.1.1 of the annex to the ministerial decree of 25 July 2011 approving the unit regulation for recycled granulates as regards the test value for physical contamination, Gazette text (27 January 2022, numac 2021034465)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2022-01-27&numac=2021034465',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7d49358ab0bc068d2a30471c4f1a1ecac3ac6def7abfb2e63e18f8cf98409cff',
  },
  {
    id: 'recycled-granulates-unit-regulation-amendment-ministerial-decree-2022-12-02',
    title:
      'Flemish ministerial decree of 2 December 2022 amending art. 7.6.1.1 of the annex to the ministerial decree of 25 July 2011 approving the unit regulation for recycled granulates as regards the test value for physical contamination, Gazette text (1 February 2023, numac 2022034757)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2023-02-01&numac=2022034757',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3223ee6a9981638b411db775c3c905897c85fe4f09c2e57e67e597f29a52ed68',
  },
  {
    id: 'recycled-granulates-unit-regulation-amendment-ministerial-decree-2024-07-05',
    title:
      'Flemish ministerial decree of 5 July 2024 amending the ministerial decree of 25 July 2011 approving the unit regulation for recycled granulates, Gazette text (9 December 2024, numac 2024011086)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2024-12-09&numac=2024011086',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'cda77ca5ef25553bb0b2337fab22743a405c491ee940bb45b7517db58b533657',
  },
  {
    id: 'road-signs-dimensions-ministerial-decree-1976-10-11',
    title:
      'Ministerial decree of 11 October 1976 setting the minimum dimensions and the special placement conditions of road signs, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1976/10/11/1976101105/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '0e553316644fc85783afe5656a90cdcbf732c3f7d3308c2f8c71846113006ccc',
  },
  {
    id: 'flemish-road-signs-dimensions-amendment-ministerial-decree-2021-04-09',
    title:
      'Flemish ministerial decree of 9 April 2021 amending various provisions of the ministerial decree of 11 October 1976 on the minimum dimensions and special placement conditions of road signs (numac 2021031392, Gazette 21 May 2021, in force 31 May 2021), Codex text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1035572/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: 'ecd8e011ad029ae378dd764c7de84e1003d356c1e0ce7a16f2224f1b20fae848',
  },
  {
    id: 'road-discs-ministerial-decree-1975-12-01',
    title:
      'Ministerial decree of 1 December 1975 setting the characteristics of certain discs, markings and plates prescribed by the road traffic regulation (parking disc), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/1975/12/01/1975120125/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '5db9360c11d644262b06b57728fbd785ee2fcaec290197633b5977a8fcfadf6c',
  },
  {
    id: 'road-discs-ministerial-decree-2002-05-14-parking-disc-gazette',
    title:
      'Ministerial decree of 14 May 2002 amending the ministerial decree of 1 December 1975 (parking disc, new annex 1), as published in the Belgian Official Gazette of 31 May 2002, first edition (excerpt: PDF pages 24 and 25)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2002/05/31_1.pdf#Page24',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    effectiveFrom: '2003-01-01',
    excerptOf: {
      originalSha256: '5fe285f2bf320da4f52b7ec5236b5c411b2ff1bbd2dfe08c01f49be3237f7d30',
      pages: '24-25',
    },
    ext: 'pdf',
    sha256: 'e9e1f6ca18d6269468bcdc66fbb32481d5b2b654e7f0d60af76e447cbc9f5814',
  },
  {
    id: 'fluvius-gas-connection-regulation-2020',
    title:
      'Fluvius connection regulation for the low-pressure or medium-pressure natural gas distribution network, version 2020 (network operator rule, not law)',
    url: 'https://www.fluvius.be/sites/fluvius/files/2020-04/aansluitingsreglement_aardgas_lagedruk_of_middendruk_v2020_0.pdf',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '60b12af1a2e8249bc8f98d3bdad2a16bca85136367eb65bc4085c182e086c53d',
  },
  {
    id: 'walloon-premiums-ministerial-decree-2026-09-24-2023-amendment',
    title:
      'Walloon ministerial decree of 24 September 2026 amending the ministerial decree of 29 June 2023 on the premiums for an audit, works follow-up reports and energy-saving and renovation investments in a dwelling',
    url: 'https://wallex.wallonie.be/eli/arrete/2026/09/24/2026007081',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '87f183591758d2979165c5025f5030cd2b71f0fb0301ab936f8b9ebe8eb794fe',
  },
  {
    id: 'walloon-audit-work-packages-ministerial-decree-2026-09-24',
    title:
      'Walloon ministerial decree of 24 September 2026 amending the ministerial decree of 29 June 2023 on the ranking principles of the work packages in a dwelling audit',
    url: 'https://wallex.wallonie.be/eli/arrete/2026/09/24/2026007082',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c028d876d3274a3fbf4b2c874ae1e3ab93fa048009ea719d819ee9a5ca61c231',
  },
  {
    id: 'vat-code-art-19',
    title:
      'VAT Code art. 19 (use for own purposes and works in immovable property treated as services), FisconetPlus',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/d7c5424a-2a45-4db1-9491-fd7086f913c3',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: '8cc09e4f8d943827b4f829d9cb932bbb3e069a390f7d29235057a3c117de7001',
  },
  {
    id: 'vat-circular-2019-c-19-work-in-immovable-property',
    title:
      'FOD Financien circular 2019/C/19 on treating a work in immovable property as a service for consideration under art. 19, par. 2, of the VAT Code (guidance, not law)',
    url: 'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/864c1d00-7d05-4a5b-a18c-604363d36787',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'fisconet',
    sha256: 'd9580991e26e8246cf793cb8bbfc628786a8fcee5a289c7166d019ca81addda1',
  },
  {
    id: 'flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19',
    title:
      'Flemish decree of 19 June 2026 amending the foreign workers Act of 30 April 1999, the social inspection decree of 30 April 2004 and related decrees, Gazette text (9 July 2026, numac 2026005170)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-07-09&numac=2026005170',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'fa699ea81703c804049122b65ae68c5de19f344e2cc8801f45509f8531fb3286',
  },
  {
    id: 'deposit-consignment-office-interest-royal-decree-2026-01-23',
    title:
      'Royal decree of 23 January 2026 amending the royal decree of 4 May 2020 on the Deposit and Consignment Office, zero interest on dormant assets and assets of untraceable holders, Gazette text (30 January 2026, numac 2026000527)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2026-01-30&numac=2026000527',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'f850569174ef46d32370c1376bc7243485c1b8b125f039a49b052978a45376f6',
  },
  {
    id: 'recycled-granulates-unit-regulation-amendment-ministerial-decree-2015-04-09',
    title:
      'Flemish ministerial decree of 9 April 2015 amending the annex to the ministerial decree of 25 July 2011 approving the unit regulation for recycled granulates, Gazette text (11 May 2015, numac 2015035557)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2015-05-11&numac=2015035557',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'c005175c123f13a31adfd332b819e1dc012476d8ec88bd871251b07b58a50b4a',
  },
  {
    id: 'pc124-application-procedures-binding-royal-decree-2024-01-24',
    title:
      'Royal decree of 24 January 2024 making binding the PC 124 agreement of 26 June 2023 on organising the application procedures of the training and employment schemes for workers (181722/CO/124), with the agreement annexed; Gazette 12 February 2024',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2024-02-12&numac=2024200098',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '0c65c2efc828495bc7ea76f284ef1e04e369757c7ebd0c0a5ad617eda4afae23',
  },
  {
    id: 'pc200-pension-binding-royal-decree-2023-06-28',
    title:
      'Royal decree of 28 June 2023 making binding the PC 200 agreement of 8 December 2022 introducing the construction white-collar sector supplementary pension (177842/CO/200), with the agreement annexed; Gazette 10 July 2023',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2023-07-10&numac=2023010220',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2c07ad47ffd7b11fb828ee00f0aa9e674c79cb8644ab83dd2dd13b8a64742aed',
  },
  {
    id: 'pc200-pension-organiser-binding-royal-decree-2023-06-28',
    title:
      'Royal decree of 28 June 2023 making binding the PC 200 agreement of 8 December 2022 naming the construction pension fund (fbzp-fsep Constructiv) as organiser of the construction white-collar sector pension (177843/CO/200), with the agreement annexed; Gazette 7 August 2023',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2023-08-07&numac=2023202854',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a6d5082a66c59c0b3e0f66bfa2d84db0ed50703e707435a1959ccc79ee17c537',
  },
  {
    id: 'pc200-pension-binding-royal-decree-2024-02-21',
    title:
      'Royal decree of 21 February 2024 making binding the PC 200 agreement of 14 September 2023 amending the construction white-collar pension agreement of 8 December 2022 (182603/CO/200), with the agreement annexed; Gazette 6 March 2024',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2024-03-06&numac=2024200715',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '214611592f42a6daca5b4208fbe9698bd5df1362ffd7448ba6970b4c48955521',
  },
  {
    id: 'interprofessional-agreement-2023-2024-act-2023-07-31',
    title:
      'Act of 31 July 2023 implementing the framework agreement of the interprofessional negotiations for 2023-2024, Gazette text (5 September 2023, numac 2023044881)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2023-09-05&numac=2023044881',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b87864a2f3cd8430ed20bb3cb758fa1b0e470d6c5e7e94e93403659c53a8aac7',
  },
  {
    id: 'programme-act-2013-12-26-part-1',
    title:
      'Programme Act (I) of 26 December 2013, Gazette text (31 December 2013, numac 2013021136)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2013-12-31&numac=2013021136',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '9db20a8c986ccff9ac90087f81bec9ed49d8348670f9b7dec6b25bfef22b162d',
  },
  {
    id: 'pc124-staffing-cao-2014-06-12-binding-2015-04-10',
    title:
      'Royal decree of 10 April 2015 making binding the PC 124 agreement of 12 June 2014 on making staff available (ter beschikking stellen van personeel), with the agreement annexed; Gazette 6 May 2015 (numac 2015012060)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2015-05-06&numac=2015012060',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4a237394b2d4595e73396a96c2b45c2df018540560716d9ef07f1a1c4e18a8df',
  },
  {
    id: 'pc124-fbz-accident-illness-benefits-cao-2014-06-12-binding-2015-04-10',
    title:
      'Royal decree of 10 April 2015 making binding the PC 124 agreement of 12 June 2014 on the benefits of the Constructiv subsistence fund (fbz-fse) for serious or fatal work accidents, occupational disease, ordinary illness or accident, with the agreement annexed; Gazette 6 May 2015 (numac 2015200988)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2015-05-06&numac=2015200988',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '3d7c787790898a0cf0ba6373796eeb78f5c0e19b91420310d5da3cb416858002',
  },
  {
    id: 'pc124-employment-training-amendment-cao-2014-06-12-binding-2015-04-10',
    title:
      'Royal decree of 10 April 2015 making binding the PC 124 agreement of 12 June 2014 amending certain agreements on employment and training, with the agreement annexed; Gazette 6 May 2015 (numac 2015200876)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2015-05-06&numac=2015200876',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ca22a77b746e8f0b70803df785e2712db3555ab3cc29bd33e0ce0cbe0ecb5c2f',
  },
  {
    id: 'pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10',
    title:
      'Royal decree of 10 April 2015 making binding the PC 124 agreement of 12 June 2014 on wage supplements (loontoeslagen), with the agreement annexed; Gazette 6 May 2015 (numac 2015200998)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2015-05-06&numac=2015200998',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'a8c4c84239e52e77fe8d21454e99c02898925dc0a368aeab7ad738889ac5c4a3',
  },
  {
    id: 'pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10',
    title:
      'Royal decree of 10 April 2015 making binding the PC 124 agreement of 12 June 2014 modernising labour law and amending agreements on working-time organisation, with the agreement annexed; Gazette 6 May 2015 (numac 2015012066)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2015-05-06&numac=2015012066',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bb2c0c0b02b2bd189f0f2f6caf5b76ebdb610a45d303ffbc1af329c37c6e848c',
  },
  {
    id: 'pc124-travel-costs-cao-2014-06-12-binding-2015-04-10',
    title:
      'Royal decree of 10 April 2015 making binding the PC 124 agreement of 12 June 2014 on the contribution to travel costs, with the agreement annexed; Gazette 6 May 2015 (numac 2015012046)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2015-05-06&numac=2015012046',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '2918cf2f0203f71db673680f723c64a365b1b77ab513ac78285c4c16dc7ae978',
  },
  {
    id: 'pc124-working-time-reduction-cao-2014-07-03-binding-2015-04-10',
    title:
      'Royal decree of 10 April 2015 making binding the PC 124 agreement of 3 July 2014 on working-time reduction (arbeidsduurvermindering), with the agreement annexed; Gazette 6 May 2015 (numac 2015201026)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2015-05-06&numac=2015201026',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '77e6716b15e6a604137d6e8bad7c47131f7209d4db68cccf43003a6f45cf3d47',
  },
  {
    id: 'pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06',
    title:
      'Royal decree of 6 March 2020 making binding the PC 124 agreement of 30 September 2019 executing art. 26bis of the Labour Act of 16 March 1971 for certain construction companies, with the agreement annexed; Gazette 1 April 2020 (numac 2020200819)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2020-04-01&numac=2020200819',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '86beed4da9415cbdc6b10a6252256125979009a996d9d5cfcf5df3cc29120b7c',
  },
  {
    id: 'pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10',
    title:
      'Royal decree of 10 April 2015 making binding the PC 124 agreement of 11 September 2014 on student work on Saturday in construction companies, with the agreement annexed; Gazette 8 May 2015 (numac 2015201148)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2015-05-08&numac=2015201148',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4a341cdb76cd36d088976a8093772d186f33cae177a5ce75e606268a84b5e803',
  },
  {
    id: 'pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25',
    title:
      'Royal decree of 25 December 2023 making binding the PC 124 agreement of 26 June 2023 amending several agreements on working-time organisation in construction companies, with the agreement annexed; Gazette 23 January 2024 (numac 2023206413)',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=2024-01-23&numac=2023206413',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7dd3385bfaa0f2dbb763c94ee2411bbb6fd4252f5bf94580b5297084fd0cdc80',
  },
  {
    id: 'flemish-bbw-2025-part-0-contract-and-site',
    title:
      'Flemish Bouwtechnisch Bestek Woningbouw 2025 (BBW 2025.0), part 0, contract and site (Aanneming werf), model technical specification for social housing set by the ministerial decree of 12 February 2026',
    url: 'https://assets.vlaanderen.be/raw/upload/v1773912483/repositories-prd/BBW_2025_Deel_0_Aanneming_werf_emvqwf.docx',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'docx',
    sha256: 'a19a9ba1251f0f214023756bd48c3e6847d9a07fe7b346f0f614dd87ce7352c3',
    excerptOf: {
      originalSha256: '1fe8f7143908f47a96982493f2f3a61554c3a0f506729450491edc41dfc99ed2',
      pages: 'all',
    },
  },
  {
    id: 'flemish-bbw-2025-part-1-substructure',
    title:
      'Flemish Bouwtechnisch Bestek Woningbouw 2025 (BBW 2025.0), part 1, substructure (Onderbouw), model technical specification for social housing set by the ministerial decree of 12 February 2026',
    url: 'https://assets.vlaanderen.be/raw/upload/v1773911942/repositories-prd/BBW_2025_Deel_1_Onderbouw_x7cwha.docx',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'docx',
    sha256: '39ab1fcf718211360a304ea7184df40e7bad384b287f2ba8dcdf087def57cb91',
    excerptOf: {
      originalSha256: '88da2da5aeb75273e91388a2b5110d91c693d8699d4cfbb7f1025984984dbaef',
      pages: 'all',
    },
  },
  {
    id: 'flemish-bbw-2025-part-2-superstructure',
    title:
      'Flemish Bouwtechnisch Bestek Woningbouw 2025 (BBW 2025.0), part 2, superstructure (Bovenbouw), model technical specification for social housing set by the ministerial decree of 12 February 2026',
    url: 'https://assets.vlaanderen.be/raw/upload/v1773912004/repositories-prd/BBW_2025_Deel_2_Bovenbouw_xxwtfu.docx',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'docx',
    sha256: 'dc0c377b46289e8f7720e4b9f182a12e681fff0b86d99bb48dd57ed0af0b8a1c',
    excerptOf: {
      originalSha256: 'a1d6242fbd32b49aeefa279310eb275cab1a4b7607d3e1f8b073c22886152108',
      pages: 'all',
    },
  },
  {
    id: 'flemish-bbw-2025-part-3-roofing',
    title:
      'Flemish Bouwtechnisch Bestek Woningbouw 2025 (BBW 2025.0), part 3, roofing (Dakwerken), model technical specification for social housing set by the ministerial decree of 12 February 2026',
    url: 'https://assets.vlaanderen.be/raw/upload/v1773912065/repositories-prd/BBW_2025_Deel_3_Dakwerken_xlezfn.docx',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'docx',
    sha256: 'e014d0bf05bcfe72c6ba209cbb5ce351f64a20ec90fcef94a55a2ffc7915c5c5',
    excerptOf: {
      originalSha256: '4ac0d6257b64e3235a9e6a1d2e7bbb08dbdb6ec666784a6b50f8be0ea59dfaad',
      pages: 'all',
    },
  },
  {
    id: 'flemish-bbw-2025-part-4-facade-closure',
    title:
      'Flemish Bouwtechnisch Bestek Woningbouw 2025 (BBW 2025.0), part 4, facade closure (Gevelsluiting), model technical specification for social housing set by the ministerial decree of 12 February 2026',
    url: 'https://assets.vlaanderen.be/raw/upload/v1773912066/repositories-prd/BBW_2025_Deel_4_Gevelsluiting_wvigue.docx',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'docx',
    sha256: 'e52beca0a9ea152e144fb13d4d003367e684b7b49678b6eeccc4aecabf646ca6',
    excerptOf: {
      originalSha256: 'e3e51e5f7757aa54005850b953b36c72d0e6c579b132124cf7e47daf1c912315',
      pages: 'all',
    },
  },
  {
    id: 'flemish-bbw-2025-part-5-interior-finishing',
    title:
      'Flemish Bouwtechnisch Bestek Woningbouw 2025 (BBW 2025.0), part 5, interior finishing (Binnenafwerking), model technical specification for social housing set by the ministerial decree of 12 February 2026',
    url: 'https://assets.vlaanderen.be/raw/upload/v1773912126/repositories-prd/BBW_2025_Deel_5_Binnenafwerking_atmbnj.docx',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'docx',
    sha256: '2f8b71403aecd6cd619bc3d9cb51f627a117083e60c7c148da783cefd21a5337',
    excerptOf: {
      originalSha256: 'a3620ba2b75d283ae0c66d43f12674be6d84453e71f974c6b9200e60ce4e354a',
      pages: 'all',
    },
  },
  {
    id: 'flemish-bbw-2025-part-6-building-services-fluids',
    title:
      'Flemish Bouwtechnisch Bestek Woningbouw 2025 (BBW 2025.0), part 6, building services, fluids (Technieken fluida), model technical specification for social housing set by the ministerial decree of 12 February 2026',
    url: 'https://assets.vlaanderen.be/raw/upload/v1773912129/repositories-prd/BBW_2025_Deel_6_Technieken_fluida_svg0dp.docx',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'docx',
    sha256: '47e48df17c041b00207876f03a8091bdd1e8beb7f0bdeaed060bd7e5b4e7a7d4',
    excerptOf: {
      originalSha256: '151e6234ec957617d44a652032a96dd6c0d085890821a520824b61626ae1b065',
      pages: 'all',
    },
  },
  {
    id: 'flemish-bbw-2025-part-7-building-services-electrical',
    title:
      'Flemish Bouwtechnisch Bestek Woningbouw 2025 (BBW 2025.0), part 7, building services, electrical (Technieken elektriciteit), model technical specification for social housing set by the ministerial decree of 12 February 2026',
    url: 'https://assets.vlaanderen.be/raw/upload/v1773912190/repositories-prd/BBW_2025_Deel_7_Technieken_elektriciteit_fimshd.docx',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'docx',
    sha256: '93d07d730ebb2835951315283a48907a126238a2502a40d404dc6c0f481e6d38',
    excerptOf: {
      originalSha256: '441c64392cab67face4376ba52cf9ccc85e8266598e8a38edfc8f261f9927d15',
      pages: 'all',
    },
  },
  {
    id: 'flemish-bbw-2025-part-8-painting',
    title:
      'Flemish Bouwtechnisch Bestek Woningbouw 2025 (BBW 2025.0), part 8, painting (Schilderwerken), model technical specification for social housing set by the ministerial decree of 12 February 2026',
    url: 'https://assets.vlaanderen.be/raw/upload/v1773912192/repositories-prd/BBW_2025_Deel_8_Schilderwerken_ug4fsw.docx',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'docx',
    sha256: '419420565f8984f7686cd5c1a1631a039b37f06ae3bc2d4add25a48d92050a22',
    excerptOf: {
      originalSha256: 'be0a4cc87c66b3e092a61379413069c6600bb6d2476b80fdb75f43623b42ddaf',
      pages: 'all',
    },
  },
  {
    id: 'flemish-bbw-2025-part-9-external-works',
    title:
      'Flemish Bouwtechnisch Bestek Woningbouw 2025 (BBW 2025.0), part 9, external works (Omgevingswerken), model technical specification for social housing set by the ministerial decree of 12 February 2026',
    url: 'https://assets.vlaanderen.be/raw/upload/v1773912242/repositories-prd/BBW_2025_Deel-9_Omgevingswerken_phweyk.docx',
    how: 'fetch',
    authority: 'TECHNICAL_SPEC',
    status: 'VERIFIED',
    ext: 'docx',
    sha256: '71d05abd09de560a548f814bc47c537d08d37285a27bc1b454b7f2c2e49add83',
    excerptOf: {
      originalSha256: '2f5c0c05460c46c50124294d6709cb62dfb8e5797e12aac4b11d23e0979ec46d',
      pages: 'all',
    },
  },
  {
    id: 'flemish-environment-technical-update-decree-2011-12-23',
    title:
      'Flemish government decree of 23 December 2011 amending VLAREM I and VLAREM II to bring them up to date with the evolution of technology (Gazette 21 March 2012, numac 2012035294), Codex text; art. 197 repeals VLAREM II section 6.2.1 (arts. 6.2.1.1 to 6.2.1.4)',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1021368/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: 'e7f68d998da0765a5378f6fffc2c0d73552966a639e4441e124a9d70cd1afcbc',
  },
  {
    id: 'flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03',
    title:
      'VLAREM II annex 1 (classification list), rubrics 46 to 56.2, version from 3 November 2026 to 25 September 2027, one Codex Vlaanderen article version with its table',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingArtikelVersie/1553171',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    effectiveFrom: '2026-11-03',
    effectiveTo: '2027-09-25',
    ext: 'json',
    sha256: 'c3b13b986381d673371c4328efeace20561d813e593c7530adde4fa54c98bde0',
  },
  {
    id: 'flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26',
    title:
      'VLAREM II annex 1 (classification list), rubrics 46 to 56.2, version from 26 September 2027, one Codex Vlaanderen article version with its table',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingArtikelVersie/1517813',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'FUTURE_EFFECTIVE',
    effectiveFrom: '2027-09-26',
    ext: 'json',
    sha256: 'd2ce204830db6c30b638ba103436b8a9201d4a8b958864c1bb125f3665033a9b',
  },
  {
    id: 'council-of-state-judgment-52260-1995-03-16',
    title:
      "Council of State, judgment no. 52.260 of 16 March 1995 (case A. 50.268/VII-11.806) annulling the Flemish government decree of 7 January 1992 on VLAREM II (excerpt: PDF pages 5 to 7, the reasoning on the first ground, the operative part and the composition of the chamber; pages 1 to 4, which name the parties' lawyers, are not kept)",
    url: 'https://www.raadvst-consetat.be/arr.php?nr=52260',
    how: 'browser',
    authority: 'CASE_LAW',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '7eb1951f4625e36c2224d77cfca2073a3d2a7319581ffdab74ac2422526f0fef',
    excerptOf: {
      originalSha256: '3b5e80a5069db338d7d9b8eec2868045853e22a4b00d842d4f809b3c2ee84cac',
      pages: '5-7',
    },
  },
  {
    id: 'flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10',
    title:
      'VLAREM II annex 4.1.12 (form for notifying an incident, "Melding van een voorval"), annex 5 to the Flemish government decree of 7 June 2013, as published in the Belgian Official Gazette of 10 September 2013, first edition (excerpt: PDF pages 186 to 190, printed pages 63662 to 63666; the form is printed as images)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2013/09/10_1.pdf#page=186',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '6c0118305fd20b0e0386a0b11d1b9fb006aff0fb458bdfbad0ddeca388983533',
    excerptOf: {
      originalSha256: '22e9b6ca9e3012863c852ddf0cf07e2b72009c2c1dbd87c2d4eb17321302fcea',
      pages: '186-190',
    },
  },
  {
    id: 'flemish-vlarem-ii-annex-4-1-12-gazette-2013-09-10-transcription',
    title:
      'VLAREM II annex 4.1.12 (form for notifying an incident), Belgian Official Gazette of 10 September 2013, first edition (text-only transcription by hand of PDF pages 186 to 190, printed pages 63662 to 63666; the original form is images without a text layer)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2013/09/10_1.pdf#page=186',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '4690f0c95949cc7bf6b631eeb000b8bf02578ac687a151f2872ebaf4bf368b8f',
    excerptOf: {
      originalSha256: '22e9b6ca9e3012863c852ddf0cf07e2b72009c2c1dbd87c2d4eb17321302fcea',
      pages: '186-190',
    },
  },
  {
    id: 'flemish-vlarem-ii-annex-5-53-1-gazette-2009-01-27-part-1',
    title:
      'VLAREM II annex 5.53.1 (code of good practice for drilling, operating and closing groundwater wells), annex 5 to the Flemish government decree of 19 September 2008, as published in the Belgian Official Gazette of 27 January 2009, first edition, third part (excerpt: PDF pages 108 to 120, printed pages 4724 to 4736; scanned images without a text layer)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2009/01/27_1_3.pdf#page=108',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '55985a0e8e8c6cacf97d835fefddeae15ce04c2c9571a5fbef58c156b56869d1',
    excerptOf: {
      originalSha256: '38e21deadd558c6b8a6f66c2d7cd7688063eaa5e4b0d94b7738c36886d156d3d',
      pages: '108-120',
    },
  },
  {
    id: 'flemish-vlarem-ii-annex-5-53-1-gazette-2009-01-27-part-2',
    title:
      'VLAREM II annex 5.53.1 (code of good practice for drilling, operating and closing groundwater wells), continued, Belgian Official Gazette of 27 January 2009, first edition, fourth part (excerpt: PDF pages 1 to 42, printed pages 4737 to 4778, the whole part; scanned images without a text layer)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2009/01/27_1_4.pdf',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'c92ae7cb13ecbb02491afcef30aa60fa3fac137f2faaecb7cb239f7fb8ce7865',
    excerptOf: {
      originalSha256: '08f30b4c05c703b70679f5df646b88517a97c412f446fd42d84a87f9dfe71f57',
      pages: '1-42',
    },
  },
  {
    id: 'flemish-integral-water-policy-decree-2018-codified',
    title:
      'Flemish decree of 18 July 2003 on integral water policy, coordinated on 15 June 2018 (codified decree, ratified by the decree of 30 November 2018, Gazette 18 December 2018, numac 201815130, in force 1 January 2019), Codex text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1030008/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '76e52dc62ff41050b554d537b6277b8e9291a1d29ef796b6159426599924a70b',
  },
  {
    id: 'omg-veka-2022-1-renovation-obligation-scope-circular',
    title:
      'Circular OMG/VEKA 2022/1 of 23 December 2022 on the scope of the renovation obligation for residential and non-residential buildings (not law)',
    url: 'https://assets.vlaanderen.be/image/upload/v1654787887/VEKA_-_omzendbrief_over_fusie-opslorping-overdracht_zyhftd.pdf',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '6a494c9051bdf04f096a656b56f04af8de75d77b1ce07244c8a1f791578b8ea3',
  },
  {
    id: 'ciw-rainwater-regulation-2023-technical-background-v1-3',
    title:
      'CIW technical background document to the Flemish regional urban planning regulation on rainwater of 2023, version 1.3 of 7 April 2026 (not law)',
    url: 'https://www.integraalwaterbeleid.be/nl/publicaties/documenten/technisch-document-gsv-2023_v1-3_def.pdf',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'pdf',
    sha256: 'ecc9a0bd18e88f1cbeb11ea8f93c0ceb5d8cfd64b7c5f3f17409ad67c8ac2241',
    excerptOf: {
      originalSha256: '7e2a2b3d528b3da3181ed7c99a180dcc811d078ff32fd802c5fa19977247b808',
      pages: '1-76',
    },
  },
  {
    id: 'klip-amendment-decree-2014-01-17',
    title:
      'Flemish decree of 17 January 2014 amending the KLIP decree of 14 March 2008 as regards the handling of a plan request (Gazette 10 February 2014), Codex Vlaanderen open data',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1023797/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'json',
    sha256: '38b5851ed93f8e682a193bc7cdff541c418febd1143985928135653542f9605f',
  },
  {
    id: 'klip-gigabit-decree-2026-justel',
    title:
      'Flemish decree of 3 July 2026 amending various regulations to implement Regulation (EU) 2024/1309 (gigabit infrastructure), amending the KLIP and GIPOD decrees (Gazette 13 July 2026, numac 2026005305), Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/decreet/2026/07/03/2026005305/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'ea52b9e9c3bb0b75974a2edc7d997ae723eb6fd47ad5eaf9bdccc4bd62bd0d36',
  },
  {
    id: 'eu-gigabit-infrastructure-act-2024-1309',
    title:
      'Regulation (EU) 2024/1309 of the European Parliament and of the Council of 29 April 2024 on measures to reduce the cost of deploying gigabit electronic communications networks (Gigabit Infrastructure Act), as published in the Official Journal (Dutch)',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32024R1309',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'eurlex-text',
    sha256: '5cbb59a6817a92ee648c2b23649ed482873ccb83d8b48c0ca1b83f2d903a005d',
  },
  {
    id: 'eu-space-heater-energy-labelling-regulation-811-2013',
    title:
      'Commission Delegated Regulation (EU) No 811/2013 supplementing Directive 2010/30/EU with regard to the energy labelling of space heaters, combination heaters, packages of space heater, temperature control and solar device and packages of combination heater, temperature control and solar device, as published in the Official Journal (Dutch)',
    url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32013R0811',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'eurlex-text',
    sha256: 'bdf48f3ac81f3ac1756006f8a36cbaa13f4a6ea65ed7b72f57fc0e06c9a24ede',
  },
  {
    id: 'council-of-state-judgment-266069-2026-03-18',
    title:
      'Council of State judgment no. 266.069 of 18 March 2026 (Flemish Region v. Belgian State) on the annulment of art. 8, par. 2 of the royal decree of 3 June 2024 on the Code of the public road',
    url: 'https://www.raadvst-consetat.be/arr.php?nr=266069',
    how: 'fetch',
    authority: 'CASE_LAW',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: '16db413bbbb4956cc03ce271435f6399a34c634ea3e2cbbf3c2258f5ccd43d97',
  },
  {
    id: 'pipelines-act-1965-implementing-decrees-list',
    title:
      'Justel list of the 185 implementing decrees of the Act of 12 April 1965 on the transport of gaseous and other products by pipeline',
    url: 'https://www.ejustice.just.fgov.be/cgi_loi/article.pl?language=nl&arrexec=1&lg_txt=n&type=&sort=&numac_search=1965041214&cn_search=1965041230&caller=eli&&view_numac=1965041230nl',
    how: 'fetch',
    authority: 'SECONDARY',
    status: 'SECONDARY_SOURCE',
    ext: 'html',
    sha256: 'd737029bb2f9de110e7992ed0b6ad7f3e3de92d1f4ce440446f375147ba701e6',
  },
  {
    id: 'flemish-epb-ministerial-decree-2024-10-29-gazette',
    title:
      'Flemish ministerial decree of 29 October 2024 amending the ministerial decree of 28 December 2018 on energy performance (art. 9 replaces annex 18/4 from 1 July 2025), as published in the Belgian Official Gazette of 8 November 2024, first edition (excerpt: PDF pages 2 to 8, printed pages 125724 to 125730)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2024/11/08_1.pdf#Page2',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'adb02720697a50350f29963ceaeefb91962e94d8ee7d53902b14085d6627a362',
      pages: '2-8',
    },
    ext: 'pdf',
    sha256: '206b840a3e9624211fb76f9df315549c65ce65209f473747fc660e3ac895e165',
  },
  {
    id: 'flemish-epb-annex-18-4-ventilation-gazette',
    title:
      'Annex 18/4 (inspection protocol for the energy performance certificate, valid from 1 July 2025) to the Flemish ministerial decree of 28 December 2018, part IX: ventilation, as published in the Belgian Official Gazette of 8 November 2024, first edition (excerpt: PDF pages 393 to 412, printed pages 126115 to 126134)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2024/11/08_1.pdf#Page393',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: 'adb02720697a50350f29963ceaeefb91962e94d8ee7d53902b14085d6627a362',
      pages: '393-412',
    },
    ext: 'pdf',
    sha256: '0526a8a8eccc00496a0f991813cd08c50cadbdb58fd0ed2896965af8a28679a3',
  },
  {
    id: 'ghent-public-peace-safety-police-regulation-2026',
    title:
      'Ghent police regulation on public peace and safety, approved by the council on 29 September 2026 (published 1 October 2026)',
    url: 'https://apidg.gent.be/supporting/dss-public/v1/sharedfiles/d7a128a4-4b99-4f53-83e9-94a3f3867dd2',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'pdf',
    sha256: 'f8a6e3c10cfe393033d94bc8ad255914abc2de84ddf3e296730d353397cd6031',
  },
  {
    id: 'ghent-public-domain-works-tax-page',
    title:
      'City of Ghent regulation page for the tax on occupying the public domain for works, listing each version with its validity period (city web page, not law)',
    url: 'https://stad.gent/nl/reglementen/belasting-op-de-inname-van-het-openbaar-domein-voor-het-uitvoeren-van-werken',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4ad58b5ce52420b1d5ef5e9261b6931bc55f32a1abf9109155060dcfd1f978d3',
  },
  {
    id: 'ghent-lez-page-verapaz',
    title:
      'City of Ghent low-emission zone page, stating that the small ring road moved after the Verapaz bridge opened in July 2025 (city web page, not law)',
    url: 'https://stad.gent/nl/mobiliteit-openbare-werken/lage-emissiezone',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '1812e4549a50f6432f638bd04e545ac01c7f4c26b2b145dd5578483c26ba6cd0',
  },
  {
    id: 'ghent-lez-boundaries-page',
    title:
      'City of Ghent page describing where the low-emission zone lies, including the exception for the area around the Verapaz bridge (city web page, not law)',
    url: 'https://stad.gent/nl/mobiliteit-openbare-werken/lage-emissiezone/waar-ligt-de-lage-emissiezone-precies',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bcbe1f36951db28b8e2c381d003818d8c15c6b3ac71ac4dbdc2053863bb6fac7',
  },
  {
    id: 'mvp-guidance-roof',
    title:
      "Mijn VerbouwPremie page for dak on vlaanderen.be: works that qualify, conditions (the 'normen en eisen' the contractor certificates refer to) and amounts (guidance, not law)",
    url: 'https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-dak',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'b8b7a8fe8674f2aaec7636f4f73a6827f691aad82487895c767229f92f928b8c',
  },
  {
    id: 'mvp-guidance-outer-wall',
    title:
      "Mijn VerbouwPremie page for buitenmuur on vlaanderen.be: works that qualify, conditions (the 'normen en eisen' the contractor certificates refer to) and amounts (guidance, not law)",
    url: 'https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-buitenmuur',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e90eae52b2629fc49e89cd90920e5a11267507383b18c9f6f72ecbcae8c0143c',
  },
  {
    id: 'mvp-guidance-floor',
    title:
      "Mijn VerbouwPremie page for vloer on vlaanderen.be: works that qualify, conditions (the 'normen en eisen' the contractor certificates refer to) and amounts (guidance, not law)",
    url: 'https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-vloer',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '10d2efd439baa02749e697b3bcbc8b054f9f7a98a00242a2b85bac3c2c6e6b34',
  },
  {
    id: 'mvp-guidance-windows-doors',
    title:
      "Mijn VerbouwPremie page for ramen en deuren on vlaanderen.be: works that qualify, conditions (the 'normen en eisen' the contractor certificates refer to) and amounts (guidance, not law)",
    url: 'https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-ramen-en-deuren',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e35a9009769dca9939873adbe7f3b1a6d690ecbe3b4a36c1a68ce120b556b619',
  },
  {
    id: 'mvp-guidance-heat-pump',
    title:
      "Mijn VerbouwPremie page for warmtepomp on vlaanderen.be: works that qualify, conditions (the 'normen en eisen' the contractor certificates refer to) and amounts (guidance, not law)",
    url: 'https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-warmtepomp',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '840fbfe8fcc41bf6598ee81beb3733b38d4657c00146e65073452fb38ede7f26',
  },
  {
    id: 'mvp-guidance-heat-pump-boiler',
    title:
      "Mijn VerbouwPremie page for warmtepompboiler on vlaanderen.be: works that qualify, conditions (the 'normen en eisen' the contractor certificates refer to) and amounts (guidance, not law)",
    url: 'https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-warmtepompboiler',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e90ffd740a14b189b4c36fea40b88103974f60a7dada038ecaf2107088819e09',
  },
  {
    id: 'walloon-heritage-code-2023-fr',
    title:
      'Walloon Heritage Code (Code wallon du patrimoine) of 28 September 2023, decretal part, consolidated, French (authentic text)',
    url: 'https://www.ejustice.just.fgov.be/cgi_loi/article.pl?language=fr&lg_txt=f&type=&sort=&numac_search=&cn_search=2023092829&caller=eli&&view_numac=2023092829fr',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'bd0e7b38fb0f8ebc7f4b1e7258eb4cbb3baafdb15023f1e69d17175d99ef64e2',
  },
  {
    id: 'flemish-vlarem-ii-explosives-amendment-decree-2026-09-11',
    title:
      'Flemish government decree of 11 September 2026 amending VLAREM II as regards explosives (Gazette 2 October 2026, numac 2026007109, in force 3 November 2026), Codex text; the last amendment of VLAREM II annex 1 before the industrial emissions decree of 1 October 2026',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1042380/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: 'a5a092932a6f5538a2147aa221efbfffc2a0bd0fd4f2bf8c177feb8a68a12de8',
  },
  {
    id: 'flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06',
    title:
      'Flemish government decree of 6 September 2024 amending VLAREM II as regards plastic pellets, fuels and flammable liquids, the storage of dangerous products and private fuel-oil tanks (Gazette 30 October 2024, numac 2024009829, in force 1 January 2025), Codex text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1040313/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '847cc12b26638a75379aebd776f8f4bd7b8d22852e436c78c5baa3d9d268b8e7',
  },
  {
    id: 'flemish-vlarem-ii-water-amendment-decree-2024-06-21',
    title:
      'Flemish government decree of 21 June 2024 amending VLAREM II, VLAREL and the environmental permit decree of 27 November 2015 as regards water rules (Gazette 26 September 2024, numac 2024008551), Codex text; behind the VLAREM II versions from 8 April 2025 of arts. 5.53.6.1.1, 5.53.6.1.3 and 6.2.2.1.2, although Codex dates its art. 47 on art. 6.2.2.1.2 from 26 September 2025',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1040221/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '3a26cbb67a603734c12a75a034b4f2f49f4e09a5bf658936e91b84dca777bde5',
  },
  {
    id: 'flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30',
    title:
      'Flemish ministerial decree of 30 September 2024 setting the start of the articles named in art. 65 of the Flemish government decree of 21 June 2024 on water rules (among them arts. 24 and 47) on 8 April 2025, Justel text',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/09/30/2024009566/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '74b178232b90b0c1c03ab8fef2dd96b3105cf7677ab20380e5fbd5ba9480e34f',
  },
  {
    id: 'flemish-dewatering-areas-ministerial-decree-2025-05-19',
    title:
      'Flemish ministerial decree of 19 May 2025 designating the areas named in art. 5.53.6.1/2.2 of VLAREM II, under art. 63 of the Flemish government decree of 21 June 2024, Justel text (map annex not reproduced)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2025/05/19/2025004194/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'fffce2f03e4b2eb54b49a4d9dd73b5454127f50467e986f7415ea3c03289f503',
  },
  {
    id: 'flemish-dewatering-areas-ministerial-decree-2025-05-19-map-gazette',
    title:
      'Flemish ministerial decree of 19 May 2025 designating the areas of VLAREM II art. 5.53.6.1/2.2, end of the decree and its map annex, as published in the Belgian Official Gazette of 3 June 2025, first edition (excerpt: PDF pages 46 and 47)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2025/06/03_1.pdf#Page46',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    excerptOf: {
      originalSha256: '0b5b4d1ef5fa6d8386033b5f32dc140364591b25b530faf42c2639f8dee3c36f',
      pages: '46-47',
    },
    ext: 'pdf',
    sha256: 'b043eab89958791de0fbccc55c6673a095d1e00bf1a1543d8237c4f78a8b9bee',
  },
  {
    id: 'flemish-vlarem-dust-amendment-decree-2013-01-18',
    title:
      'Flemish government decree of 18 January 2013 amending art. 1 and annex 4 of VLAREM I and provisions of VLAREM II (Gazette 9 April 2013, numac 2013035274, Codex start date 19 April 2013), Codex text; art. 6 inserts VLAREM II section 4.4.7 (arts. 4.4.7.1.1 to 4.4.7.2.10) and art. 21 annex 4.4.7.1 on dust',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1022857/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: 'dcf5d7c9b84191e9df738794204eb34cdf2dfb7da7bb0c7e1bebbab4f84f5742',
  },
  {
    id: 'flemish-environment-eu-directives-amendment-decree-2013-06-07',
    title:
      'Flemish government decree of 7 June 2013 amending various environmental decrees to transpose European directives and other amendments (Gazette 10 September 2013, numac 2013035649, Codex start date 20 September 2013), Codex text; art. 203 inserts VLAREM II annex 4.1.12',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1023228/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '4f1c463c635c21d1e8af967ec664ab71cc7bb4ce341ce09dd3de4bcea9f2435a',
  },
  {
    id: 'flemish-environment-clp-technical-update-decree-2014-05-16',
    title:
      'Flemish government decree of 16 May 2014 amending various environmental decrees to adapt them to the evolution of technology and to the CLP Regulation (Gazette 24 September 2014, numac 2014036521), Codex text; behind the VLAREM II versions from 4 October 2014 and 1 June 2015',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1024591/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '10cd346c72af0d3371f5d781ccb26d05672204a218f995519c358b684651d3e1',
  },
  {
    id: 'flemish-vlarem-ii-annex-5-6-1-clp-decree-2014-05-16-gazette',
    title:
      'Flemish government decree of 16 May 2014 (CLP adaptation), annex 4: VLAREM II annex 5.6.1, separation distances for the above-ground storage of flammable liquids, as published in the Belgian Official Gazette of 24 September 2014, first edition, part 6 (excerpt: PDF pages 47 and 48, printed pages 75302 and 75303, scanned without a text layer)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2014/09/24_1_6.pdf#Page47',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    effectiveFrom: '2015-06-01',
    excerptOf: {
      originalSha256: '9dcb070ff2c87046dbaf3ff394d9851208b2441ea25a9b17e174a0199bc2e8ad',
      pages: '47-48',
    },
    ext: 'pdf',
    sha256: '74cdacf177dcadd838f2d563dffe60308d60dfab719f8970ad5a2bb3bdad535e',
  },
  {
    id: 'flemish-vlarem-ii-annex-5-17-1-clp-decree-2014-05-16-gazette',
    title:
      'Flemish government decree of 16 May 2014 (CLP adaptation), annex 8: VLAREM II annex 5.17.1, separation distances for the storage of dangerous products, as published in the Belgian Official Gazette of 24 September 2014, first edition, part 6 (excerpt: PDF pages 67 to 76, printed pages 75322 to 75331, scanned without a text layer)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2014/09/24_1_6.pdf#Page67',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    effectiveFrom: '2015-06-01',
    excerptOf: {
      originalSha256: '9dcb070ff2c87046dbaf3ff394d9851208b2441ea25a9b17e174a0199bc2e8ad',
      pages: '67-76',
    },
    ext: 'pdf',
    sha256: '3f08b13e178b6fdf06fdd93edee7514969430a7771b609f3ae175a64eba8143f',
  },
  {
    id: 'flemish-environment-amendment-decree-2016-03-18',
    title:
      'Flemish government decree of 18 March 2016 amending various environmental decrees (Gazette 26 August 2016, numac 2016036115, Codex start date 5 September 2016), Codex text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1027169/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: 'e510e88bbce9d6f5ccd37ff77aae3b0f556f87d781006b6290ddaf5550e3c896',
  },
  {
    id: 'flemish-water-codification-implementing-amendment-decree-2019-04-26',
    title:
      'Flemish government decree of 26 April 2019 amending various implementing decrees after the coordination and codification of the integral water policy decree (Gazette 19 July 2019, numac 2019030695, in force 1 January 2019), Codex text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1031924/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '3546332a48108a1db58d3012e66c0ca7b5c12a8861fd23b33c442817dac90158',
  },
  {
    id: 'flemish-environment-agriculture-amendment-decree-2019-05-03-codex',
    title:
      'Flemish government decree of 3 May 2019 amending various environmental and agricultural decrees (Gazette 26 September 2019, numac 2019014243, in force 1 October 2019), Codex text; art. 193 amends the form of VLAREM II annex 4.1.12',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1032290/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '425af9587b8fc3499aee70c087ae161f3c58496163ea4e04e4e429baad387d77',
  },
  {
    id: 'flemish-vlarem-corrections-amendment-decree-2009-04-24',
    title:
      'Flemish government decree of 24 April 2009 amending VLAREM I and VLAREM II for corrections and to implement the decree of 12 December 2008 (Gazette 15 July 2009, numac 2009035652, Codex start date 25 July 2009), Codex text; arts. 36 to 48 amend VLAREM II annex 5.53.1',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1018132/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '0ef7ec044679a3db4bf4543e93d8c968e97c601521d6fc00a84c350823fc8829',
  },
  {
    id: 'flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10',
    title:
      'Flemish government decree of 10 February 2017 amending various decrees on the entry into force of the environmental permit (Gazette 23 February 2017, numac 2017010859, in force 23 February 2017), Codex text',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1027943/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '1ff823fa7a48ecc117c8eafdad146499006c02a0c300e9413792e70cb0be5164',
  },
  {
    id: 'flemish-vlarema-amendment-decree-2026-06-05',
    title:
      'Flemish government decree of 5 June 2026 amending VLAREMA and the environmental enforcement decree of 23 May 2025 (Gazette 13 July 2026, numac 2026005268, Codex start date 23 July 2026), Codex text; behind the VLAREMA versions from 23 July 2026 of arts. 4.5.2 and 6.1.1.2',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1042176/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: '4811ab94f18239c13799b4e1b6ec349e6e2fc6cc8f997afda1fdb15074fb8227',
  },
  {
    id: 'flemish-materials-regulation-amendment-decree-2024-06-07',
    title:
      'Flemish government decree of 7 June 2024 amending the rules on the sustainable management of material cycles and waste (Gazette 8 August 2024, numac 2024007418), Codex text; art. 6 replaces VLAREMA art. 4.3.2, of which § 1, 30° to 32° apply from 1 January 2027 under art. 35',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1040038/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: 'd265b970c9094952caa0376d84743cc3b9621c5d7c0cc0f435f28f15f6af3af2',
  },
  {
    id: 'flemish-programme-decree-2026-budget-2025-12-19',
    title:
      'Flemish programme decree of 19 December 2025 accompanying the 2026 budget (Gazette 30 December 2025, numac 2025009813), Codex text; arts. 86 and 87 amend art. 46 of the Materials Decree from 1 January 2026',
    url: 'https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1041619/VolledigDocument',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'codex-text',
    sha256: 'd872c0777692a47b437a34d896eff269421bea3e0a5186b78670adb918f48d13',
  },
  {
    id: 'covid-temporary-support-measures-act-2021-12-23',
    title:
      'Act of 23 December 2021 on temporary support measures following the COVID-19 pandemic, Justel consolidated text',
    url: 'https://www.ejustice.just.fgov.be/eli/wet/2021/12/23/2021206128/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'cc857dc21ef2a3f91de8b256f71ea528f7b32ba8572e0340594e2d781b994420',
  },
  {
    id: 'flemish-housing-technical-specification-ministerial-decree-2026-02-12',
    title:
      'Flemish ministerial decree of 12 February 2026 establishing the Bouwtechnisch Bestek Woningbouw for building operations under art. 4.2, sixth paragraph, of the Besluit Vlaamse Codex Wonen van 2021 (the Flemish government housing decree), Justel text (the annex itself is only in the Gazette of 25 February 2026, which is not archived)',
    url: 'https://www.ejustice.just.fgov.be/eli/besluit/2026/02/12/2026001306/justel',
    how: 'fetch',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '7ac4c85bcf6e5cf2600619264af4e77605bd12adbcb6d042aee6956e0e8a509b',
  },
  {
    id: 'flemish-lez-annex-gazette-2017-05-09-transcription',
    title:
      'Annex to the Flemish government decree of 31 March 2017 amending art. 2 of the decree of 26 February 2016 on low-emission zones (overview of the European emission standards of art. 2, § 6), Dutch text, Belgian Official Gazette of 9 May 2017, printed pages 55502 to 55508 (transcription of PDF pages 166 to 172 read from the page images; not byte-identical, check the image before relying on a figure)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2017/05/09_1.pdf#Page166',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '04c672739cc4a50d5bd12464065ad178d52fcd79e15096f27191eacc7ed7312a',
    excerptOf: {
      originalSha256: '2788a896316a0dfb1416a0db083ada8cf61c15adf5080d52a10419cc19b2fc53',
      pages: '166-172',
    },
  },
  {
    id: 'brussels-roadworks-decree-2019-annexes-ocr',
    title:
      'Annexes 1 to 6 of the Brussels government decree of 4 April 2019 executing the road-works ordinance, Belgian Official Gazette of 29 April 2019, printed pages 41263 to 41290 (text-only OCR transcription of PDF pages 239 to 266 of the issue, not proofread; the original text layer is garbled)',
    url: 'https://www.ejustice.just.fgov.be/mopdf/2019/04/29_1.pdf#Page239',
    how: 'browser',
    authority: 'LEGISLATION',
    status: 'VERIFIED',
    sha256: '7fcd0094847a48d55535b99e41d3debc497af36d1489bdd674b684aefc09f4ed',
    excerptOf: {
      originalSha256: 'b7257ce8cfc334ec6168da6ca7b3066460437f117d0db94cb5cfb417208f8150',
      pages: '239-266',
    },
  },
  {
    id: 'brussels-renolution-premiums-guidance-2026-12-nl',
    title:
      'Brussels-Capital Region page on premiums, taxes and financing for renovation (be.brussels, Dutch), read on 25 December 2026: no government decision on RENOLUTION premiums for 2025 or 2026 and no application possible for final invoices dated 2025 or 2026 (guidance, not law)',
    url: 'https://be.brussels/nl/huisvesting/bouwen-en-verbouwen/premies-belastingen-en-financiering-van-renovaties',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: 'e8116783ece43dd780794b13dc16b848871255d37a342352d812e544fbb23679',
  },
  {
    id: 'brussels-renolution-premiums-guidance-2026-12-fr',
    title:
      'Brussels-Capital Region page on premiums, taxes and financing for renovation (be.brussels, French), read on 25 December 2026: no government decision on RENOLUTION premiums for 2025 or 2026 and no application possible for final invoices dated 2025 or 2026 (guidance, not law)',
    url: 'https://be.brussels/fr/logement/construction-et-renovation/primes-fiscalite-et-financement-la-renovation',
    how: 'fetch',
    authority: 'INSTRUCTION',
    status: 'VERIFIED',
    ext: 'html',
    sha256: '4c9d0f3a3275448799c3d07d43680b2207123c260dbc85371ea60e627ee94b44',
  },
];

const folder = join(repoRoot, 'legal-sources');

function sha256(bytes: Uint8Array): string {
  return createHash('sha256').update(bytes).digest('hex');
}

function localCopy(id: string): string | undefined {
  if (!existsSync(folder)) return undefined;
  const name = readdirSync(folder).find((file) => file.replace(/\.[^.]+$/, '') === id);
  return name === undefined ? undefined : join(folder, name);
}

/** Today as `YYYY-MM-DD`; `LEGAL_SOURCES_TODAY` sets another day, to check what a later day shows. */
function today(): string {
  return process.env['LEGAL_SOURCES_TODAY'] ?? new Date().toISOString().slice(0, 10);
}

/** A source searches skip: it waits for publication or evidence and is not due again yet. */
function skipped(source: LegalSource, day: string): boolean {
  return (
    WAITING.has(source.status) && source.recheckAfter !== undefined && source.recheckAfter > day
  );
}

/** Machine-readable archive metadata for the offline legal knowledge index. */
function manifest(): void {
  console.log(
    JSON.stringify(
      SOURCES.map((source) => {
        const copy = localCopy(source.id);
        return {
          ...source,
          file: copy === undefined ? undefined : source.id + extname(copy),
        };
      }),
    ),
  );
}

function list(): void {
  const day = today();
  const waiting: LegalSource[] = [];
  for (const source of SOURCES) {
    if (skipped(source, day)) {
      waiting.push(source);
      continue;
    }
    const copy = localCopy(source.id) === undefined ? '' : '  (local copy)';
    const due = WAITING.has(source.status) ? `  recheck due since ${source.recheckAfter}` : '';
    console.log(`${source.id}  [${source.how}] ${source.authority} ${source.status}${copy}${due}`);
    console.log(`  ${source.title}`);
    if (source.url !== undefined) console.log(`  ${source.url}`);
    if (source.pendingEvent !== undefined) console.log(`  waiting for: ${source.pendingEvent}`);
    if (source.find !== undefined) console.log(`  look for: ${source.find}`);
  }
  if (waiting.length > 0) {
    console.log(`\nNot searched again before their recheck date (${waiting.length}):`);
    for (const source of waiting) {
      console.log(`${source.id}  ${source.status}, recheck after ${source.recheckAfter}`);
    }
  }
}

/** Whether the bytes are a ZIP archive, as an `.xlsx` spreadsheet also is. */
function isZip(bytes: Uint8Array): boolean {
  return Buffer.from(bytes.subarray(0, 4)).equals(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
}

/** The media type a server must name for a source's `ext`. */
function expectedType(ext: string): string {
  if (ext === 'fisconet' || ext === 'codex-text') return 'json';
  if (ext === 'eurlex-text') return 'html';
  if (ext === 'xlsx') return 'spreadsheetml.sheet';
  if (ext === 'docx') return 'wordprocessingml.document';
  return ext;
}

/** Whether the bytes are a PDF file. */
function isPdf(bytes: Uint8Array): boolean {
  return Buffer.from(bytes.subarray(0, 5)).equals(Buffer.from('%PDF-'));
}

/**
 * The document from a FisconetPlus answer, `data.content.content` in base64: an article's or
 * circular's HTML, or for some annexes a PDF file, which is saved as `.pdf`.
 */
function fisconetHtml(json: Uint8Array): Uint8Array | null {
  const body = JSON.parse(new TextDecoder().decode(json)) as {
    data?: { content?: { content?: unknown } };
  };
  const encoded = body.data?.content?.content;
  return typeof encoded === 'string' ? new Uint8Array(Buffer.from(encoded, 'base64')) : null;
}

const ENTITIES: Readonly<Record<string, string>> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  ndash: '–',
  mdash: '—',
  laquo: '«',
  raquo: '»',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  hellip: '…',
  deg: '°',
  middot: '·',
  bull: '•',
  ge: '≥',
  le: '≤',
  times: '×',
  euro: '€',
  sect: '§',
  shy: '',
};

function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (match, name: string) => {
    if (name.startsWith('#x') || name.startsWith('#X'))
      return String.fromCodePoint(Number.parseInt(name.slice(2), 16));
    if (name.startsWith('#')) return String.fromCodePoint(Number.parseInt(name.slice(1), 10));
    return ENTITIES[name.toLowerCase()] ?? match;
  });
}

const BLOCK_TAGS = new Set([
  'p',
  'div',
  'br',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'li',
  'ul',
  'ol',
  'dl',
  'dt',
  'dd',
  'section',
  'article',
  'hr',
  'blockquote',
]);

/**
 * Plain text of an (X)HTML legal text: no styling, scripts or images (an image becomes
 * `[image: alt]` or `[image]`). Each table row becomes one line with its cells joined by
 * ` | `; a table nested in a cell, as EUR-Lex uses for numbered points, is flattened into
 * that cell. The result is deterministic for the same input, so its hash can be recorded.
 */
function htmlToText(html: string): string {
  const source = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<head\b[\s\S]*?<\/head>/gi, '')
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
  // One frame per open table; `cell` is null outside a cell.
  interface Frame {
    lines: string[];
    row: string[] | null;
    cell: string | null;
  }
  const out: string[] = [''];
  const stack: Frame[] = [];
  const append = (text: string): void => {
    const frame = stack.at(-1);
    if (frame === undefined) out[out.length - 1] = (out.at(-1) ?? '') + text;
    else if (frame.cell !== null) frame.cell += text;
    // Text between cells or rows is layout whitespace; it is dropped.
  };
  const breakLine = (): void => {
    const frame = stack.at(-1);
    if (frame === undefined) out.push('');
    else if (frame.cell !== null) frame.cell += ' ';
  };
  const closeCell = (frame: Frame): void => {
    if (frame.cell === null) return;
    frame.row ??= [];
    frame.row.push(frame.cell.replace(/\s+/g, ' ').trim());
    frame.cell = null;
  };
  const closeRow = (frame: Frame): void => {
    closeCell(frame);
    if (frame.row !== null) {
      const line = frame.row.join(' | ').replace(/( \| )+$/, '');
      if (line.replace(/[\s|]/g, '') !== '') frame.lines.push(line);
      frame.row = null;
    }
  };
  const tag = /<(\/?)([a-z][a-z0-9]*)\b([^>]*)>|([^<]+)|</gi;
  for (const match of source.matchAll(tag)) {
    const [, closing, rawName, attributes, text] = match;
    if (text !== undefined) {
      append(decodeEntities(text).replace(/\s+/g, ' '));
      continue;
    }
    if (rawName === undefined) {
      append('<');
      continue;
    }
    const name = rawName.toLowerCase();
    const frame = stack.at(-1);
    if (name === 'table') {
      if (closing === '') stack.push({ lines: [], row: null, cell: null });
      else if (frame !== undefined) {
        closeRow(frame);
        stack.pop();
        const parent = stack.at(-1);
        if (parent === undefined) out.push(...frame.lines, '');
        else if (parent.cell !== null) parent.cell += ` ${frame.lines.join(' ')} `;
      }
    } else if (name === 'tr' && frame !== undefined) {
      closeRow(frame);
      if (closing === '') frame.row = [];
    } else if ((name === 'td' || name === 'th') && frame !== undefined) {
      closeCell(frame);
      if (closing === '') frame.cell = '';
    } else if (name === 'img' && closing === '') {
      const alt = /\balt\s*=\s*"([^"]*)"/i.exec(attributes ?? '')?.[1]?.trim();
      append(alt === undefined || alt === '' ? ' [image] ' : ` [image: ${decodeEntities(alt)}] `);
    } else if (BLOCK_TAGS.has(name)) {
      breakLine();
    }
  }
  while (stack.length > 0) {
    const frame = stack.pop() as Frame;
    closeRow(frame);
    out.push(...frame.lines);
  }
  // EUR-Lex lays out a numbered point as a marker block beside a text block: join a line
  // that is only a marker ("a)", "1.", "(iv)", "—") to the next line with text.
  const marker = /^(\(?[0-9]{1,3}[a-z]?[).°]|\(?[a-z]{1,5}\)|[–—•-])$/i;
  const lines = out.map((line) => line.replace(/[ \t]+/g, ' ').trim());
  const joined: string[] = [];
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i] as string;
    if (marker.test(line)) {
      let next = i + 1;
      while (next < lines.length && lines[next] === '') next += 1;
      if (next < lines.length && !marker.test(lines[next] as string)) {
        joined.push(`${line} ${lines[next] as string}`);
        i = next;
        continue;
      }
    }
    joined.push(line);
  }
  return (
    joined
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim() + '\n'
  );
}

interface CodexItem {
  readonly Titel?: string | null;
  readonly Items?: readonly CodexItem[] | null;
}
interface CodexArticleFields {
  readonly Tekst?: string | null;
  readonly ArtikelNummer?: string | null;
  readonly ArtikelType?: string | null;
  readonly StartDatum?: string | null;
  readonly EindDatum?: string | null;
}

/**
 * An article version as Codex lists it: wrapped in `ArtikelVersie` among the versions in
 * force, bare among the future versions.
 */
interface CodexArticleVersion extends CodexArticleFields {
  readonly ArtikelVersie?: CodexArticleFields | null;
}

/**
 * Plain text of a Codex Vlaanderen `VolledigDocument` answer: heading, table of contents,
 * then each article version in force with its dates, and the future versions after it.
 */
function codexText(json: Uint8Array): string {
  const body = JSON.parse(new TextDecoder().decode(json)) as {
    Document?: {
      WetgevingDocumentType?: string;
      Datum?: string;
      Opschrift?: string;
      Numac?: number;
      BSDatum?: string;
    };
    Inhoudstafel?: { Items?: readonly CodexItem[] | null };
    Inhoud?: {
      ArtikelVersies?: readonly CodexArticleVersion[] | null;
      ToekomstigeArtikelVersies?: readonly CodexArticleVersion[] | null;
    };
  };
  const day = (value: string | null | undefined): string => value?.slice(0, 10) ?? '';
  const document = body.Document ?? {};
  const parts: string[] = [
    `${document.WetgevingDocumentType ?? ''} van ${day(document.Datum)} ${document.Opschrift ?? ''}`.trim(),
    `Numac ${document.Numac ?? ''}, Belgisch Staatsblad ${day(document.BSDatum)}`,
    '',
    'INHOUDSTAFEL',
  ];
  const contents = (items: readonly CodexItem[] | null | undefined, depth: number): void => {
    for (const item of items ?? []) {
      if (item.Titel) parts.push(`${'  '.repeat(depth)}${item.Titel.replace(/\s+/g, ' ').trim()}`);
      contents(item.Items, depth + 1);
    }
  };
  contents(body.Inhoudstafel?.Items, 0);
  const articles = (
    heading: string,
    versions: readonly CodexArticleVersion[] | null | undefined,
  ): void => {
    if (!versions || versions.length === 0) return;
    parts.push('', heading);
    for (const item of versions) {
      const version = item.ArtikelVersie ?? (item.ArtikelNummer === undefined ? null : item);
      if (!version) continue;
      const end = day(version.EindDatum);
      parts.push(
        '',
        `${version.ArtikelType ?? 'Art.'} ${version.ArtikelNummer ?? ''} (vanaf ${day(version.StartDatum)}${end === '' ? '' : ` tot ${end}`})`,
        htmlToText(version.Tekst ?? '').trimEnd(),
      );
    }
  };
  articles('ARTIKELEN', body.Inhoud?.ArtikelVersies);
  articles('TOEKOMSTIGE ARTIKELVERSIES', body.Inhoud?.ToekomstigeArtikelVersies);
  return parts.join('\n') + '\n';
}

/** A downloaded answer: its status, media type and body. */
interface Download {
  readonly status: number;
  readonly type: string;
  readonly bytes: Uint8Array;
  /** The publisher refused the script with a bot check instead of the document. */
  readonly challenged: boolean;
}

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Whether an answer is a bot check or CAPTCHA page rather than the document: EUR-Lex's
 * firewall answers with `x-amzn-waf-action` and an empty body, and Justel and the Gazette
 * with a CAPTCHA page that holds no article.
 */
function isChallenge(headers: Headers, bytes: Uint8Array, type: string): boolean {
  if (headers.get('x-amzn-waf-action') !== null) return true;
  if (bytes.length === 0) return true;
  if (/pdf|json|zip|spreadsheetml/.test(type)) return false;
  const text = Buffer.from(bytes).toString('latin1');
  if (/cf-chl-|challenge-platform|<title[^>]*>[^<]*(?:access denied|just a moment)/i.test(text))
    return true;
  return looksLikeCaptcha(text);
}

/**
 * A CAPTCHA page holds the word and no article. The site key a page carries in its script
 * settings for a form further down (vlaanderen.be's `MTCAPTCHA_SITE_KEY`) is not a check.
 * Nor is a reCAPTCHA script that the page keeps switched off (`type="text/plain"`) until the
 * visitor accepts cookies, as be.brussels does for its contact form, with the same settings and
 * the form's error label repeated in the page data. Any other mention still counts.
 */
function looksLikeCaptcha(text: string): boolean {
  let rest = text.replace(/\b\w*CAPTCHA_SITE_KEY\b/gi, '');
  const switchedOff = /<script id="recaptcha"(?=[^>]*\stype="text\/plain")[^>]*>/gi;
  if (switchedOff.test(rest)) {
    rest = rest
      .replace(switchedOff, '')
      .replace(
        /\\"id\\":\\"recaptcha\\",\\"data-src\\":\\"https:\/\/www\.google\.com\/recaptcha\/api\.js\?render=[\w-]+\\"/g,
        '',
      )
      .replace(/\\"recaptcha\\":\{\\"message\\"/g, '');
  }
  return /captcha/i.test(rest) && !/\bArt(?:\.|ikel|icle)\s*1\b/.test(rest);
}

/**
 * GET (or POST, with `body`) one address. Waits and tries again, at most four times, when the
 * publisher is busy (429 or 5xx, as Justel answers a quick series of requests) or the
 * connection fails. Redirects are followed by hand, at most five, and must stay on https;
 * the Publications Office redirects to plain http on its own host, which is upgraded.
 */
async function download(
  url: string,
  headers: Record<string, string> = {},
  body?: string,
): Promise<Download> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    try {
      let address = new URL(url);
      for (let redirects = 0; ; redirects += 1) {
        const response = await fetch(address, {
          method: body === undefined ? 'GET' : 'POST',
          headers:
            body === undefined ? headers : { ...headers, 'content-type': 'application/json' },
          body,
          redirect: 'manual',
          signal: AbortSignal.timeout(180_000),
        });
        const location = response.headers.get('location');
        if (response.status >= 300 && response.status < 400 && location !== null) {
          await response.body?.cancel();
          if (redirects >= 5) throw new Error(`too many redirects from ${url}`);
          const next = new URL(location, address);
          if (next.protocol === 'http:' && next.hostname === 'publications.europa.eu')
            next.protocol = 'https:';
          if (next.protocol !== 'https:') throw new Error(`redirect away from https: ${next.href}`);
          address = next;
          continue;
        }
        const type = response.headers.get('content-type') ?? '';
        const bytes = new Uint8Array(await response.arrayBuffer());
        if ((response.status === 429 || response.status >= 500) && attempt < 4) {
          await sleep(5_000 * attempt);
          break;
        }
        return {
          status: response.status,
          type,
          bytes,
          challenged: response.ok && isChallenge(response.headers, bytes, type),
        };
      }
    } catch (error) {
      lastError = error;
      if (attempt < 4) await sleep(5_000 * attempt);
    }
  }
  throw lastError instanceof Error ? lastError : new Error(`no answer from ${url}`);
}

/**
 * For an EUR-Lex address with `uri=CELEX:…`, the same document from the Publications
 * Office's repository, which serves the text EUR-Lex shows (consolidated versions too) without
 * EUR-Lex's bot check. The language comes from the EUR-Lex path, such as `/legal-content/NL/`.
 */
function publicationsOffice(url: string): { url: string; headers: Record<string, string> } | null {
  const address = new URL(url);
  if (address.hostname.replace(/^www\./, '') !== 'eur-lex.europa.eu') return null;
  const celex = /CELEX:([0-9A-Z()/-]+)/i.exec(decodeURIComponent(address.search))?.[1];
  if (celex === undefined) return null;
  const language = /\/legal-content\/([A-Z]{2})\//i.exec(address.pathname)?.[1] ?? 'NL';
  return {
    // The repository answers 404 to a bare "(01)" suffix; it wants the brackets encoded.
    url: `https://publications.europa.eu/resource/celex/${encodeURIComponent(celex).replace(/[()]/g, (c) => (c === '(' ? '%28' : '%29'))}`,
    headers: {
      accept: 'application/xhtml+xml, text/html;q=0.9',
      'accept-language': language.toLowerCase(),
    },
  };
}

async function fetchAll(ids: readonly string[]): Promise<number> {
  mkdirSync(folder, { recursive: true });
  let problems = 0;
  const fetchable = (s: LegalSource): s is LegalSource & { readonly url: string } =>
    s.how === 'fetch' && s.url !== undefined && WITH_COPY.has(s.status);
  const unknown = ids.filter((id) => !SOURCES.some((s) => s.id === id && fetchable(s)));
  if (unknown.length > 0) {
    console.error(`not fetchable sources: ${unknown.join(', ')}`);
    return unknown.length;
  }
  for (const source of SOURCES.filter(fetchable).filter(
    (s) => ids.length === 0 || ids.includes(s.id),
  )) {
    let answer: Download;
    let via = '';
    try {
      answer = await download(source.url);
      const mirror = answer.challenged ? publicationsOffice(source.url) : null;
      if (mirror !== null) {
        answer = await download(mirror.url, mirror.headers);
        via = ' (EUR-Lex refused the script; from the Publications Office)';
      }
    } catch (error) {
      console.error(
        `${source.id}: not downloaded, ${error instanceof Error ? error.message : String(error)}`,
      );
      problems += 1;
      continue;
    }
    const type = answer.type;
    let bytes: Uint8Array = answer.bytes;
    let ext: string = source.ext ?? 'pdf';
    const expected = expectedType(ext);
    if (answer.challenged) {
      console.error(
        `${source.id}: the publisher answered with a bot check or CAPTCHA page; not saved. Open the address in a browser and use add`,
      );
      problems += 1;
      continue;
    }
    if (answer.status < 200 || answer.status >= 300 || !type.includes(expected)) {
      console.error(`${source.id}: expected ${expected}, got ${answer.status} ${type}; not saved`);
      problems += 1;
      continue;
    }
    if ((ext === 'xlsx' || ext === 'docx' || ext === 'zip') && !isZip(bytes)) {
      console.error(`${source.id}: expected a ZIP-based ${ext} file; not saved`);
      problems += 1;
      continue;
    }
    if (ext === 'fisconet') {
      const html = fisconetHtml(bytes);
      if (html === null) {
        console.error(`${source.id}: no document in the FisconetPlus answer; not saved`);
        problems += 1;
        continue;
      }
      bytes = html;
      ext = isPdf(bytes) ? 'pdf' : 'html';
    } else if (ext === 'eurlex-text' || ext === 'codex-text') {
      const text =
        ext === 'codex-text' ? codexText(bytes) : htmlToText(new TextDecoder().decode(bytes));
      bytes = new TextEncoder().encode(text);
      ext = 'txt';
    }
    writeFileSync(join(folder, `${source.id}.${ext}`), bytes);
    const hash = sha256(bytes);
    const state =
      source.sha256 === undefined
        ? 'no hash recorded'
        : hash === source.sha256
          ? 'unchanged'
          : 'CHANGED since recorded';
    if (state.startsWith('CHANGED')) problems += 1;
    console.log(`${source.id}: saved${via}, ${state}, sha256 ${hash}`);
  }
  return problems;
}

/** One text in Justel's list of the texts of a day. */
interface JustelEntry {
  readonly numac: string;
  readonly title: string;
  readonly published: string;
  readonly publisher: string;
  readonly url: string;
}

/**
 * The texts Justel lists for one kind and date, from its ELI page, such as
 * `https://www.ejustice.just.fgov.be/eli/besluit/2022/10/07`. Each row of that page holds the
 * title, then the publication date and publisher, then the ELI links; the title belongs to the
 * links after it, not before.
 */
function justelEntries(html: string): JustelEntry[] {
  const entries: JustelEntry[] = [];
  for (const row of html.split(/<tr>\s*<A name=\d+>/i).slice(1)) {
    const link =
      /href=\s*"?(https?:\/\/www\.ejustice\.just\.fgov\.be\/eli\/[a-z]+\/\d{4}\/\d\d\/\d\d\/(\d{10})\/justel)/i.exec(
        row,
      );
    const href = link?.[1];
    const numac = link?.[2];
    if (href === undefined || numac === undefined) continue;
    const text = (pattern: RegExp): string =>
      decodeEntities((pattern.exec(row)?.[1] ?? '').replace(/<[^>]+>/g, ' '))
        .replace(/\s+/g, ' ')
        .trim();
    entries.push({
      numac,
      title: text(/size=2>\s*(?!<B>)([^]*?)<br>\s*<br>/i),
      published: text(/(?:Gepubliceerd op|Publi[ée] le) :([^]*?)<\/font>/i),
      publisher: text(/(?:Bron|Source) :([^]*?)<\/font>/i),
      url: href.replace(/^http:/, 'https:'),
    });
  }
  return entries;
}

/**
 * The texts in the Belgian Official Gazette of one publication day, from its table of contents
 * (`cgi/summary.pl?sum_date=…`). Each item holds the publisher, the title and the numac. This
 * finds texts Justel does not consolidate, such as royal decrees making a collective agreement
 * binding; the address given is the one the Gazette serves the text at.
 */
function gazetteEntries(html: string, day: string): JustelEntry[] {
  const entries: JustelEntry[] = [];
  for (const item of html.split(/<div class="list-item">/i).slice(1)) {
    const numac = /numac_search=(\d{10})/.exec(item)?.[1];
    if (numac === undefined) continue;
    const text = (pattern: RegExp): string =>
      decodeEntities((pattern.exec(item)?.[1] ?? '').replace(/<[^>]+>/g, ' '))
        .replace(/\s+/g, ' ')
        .trim();
    entries.push({
      numac,
      title: text(/class="list-item--title">([^]*?)<\/a>/i),
      published: day,
      publisher: text(/class="list-item--subtitle">([^]*?)<\/p>/i),
      url: `https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&caller=summary&pub_date=${day}&numac=${numac}`,
    });
  }
  return entries;
}

/** The FisconetPlus search the public site runs, by words and optionally by document type. */
const FISCONET_TYPES: Readonly<Record<string, string>> = {
  circular: '184c188f-aa63-4b4a-b703-3a5f07a08869',
  legislation: 'ba081907-ca3d-4fe6-a16d-d1fc1c9599ba',
  comment: 'c2d03ba9-fd69-4359-93dd-7e2eb73515b2',
  'parliamentary-question': '8e6de482-93c4-4428-a988-070824aa81cb',
};

/** Prints the entries whose title holds every word, ignoring case. */
function show(entries: readonly JustelEntry[], words: readonly string[]): number {
  const wanted = words.map((word) => word.toLowerCase());
  const kept = entries.filter((entry) =>
    wanted.every((word) => entry.title.toLowerCase().includes(word)),
  );
  for (const entry of kept) {
    console.log(`${entry.numac}  published ${entry.published}  ${entry.publisher}`);
    console.log(`  ${entry.title}`);
    console.log(`  ${entry.url}`);
  }
  if (kept.length === 0) console.log(`nothing listed (${entries.length} texts that day)`);
  return 0;
}

/**
 * Finds the address of a text to record as a `fetch` source:
 * `lookup justel <kind> <YYYY-MM-DD> [word...]` lists what Justel holds of that kind (wet,
 * besluit, decreet, ordonnantie, ...) dated that day, keeping titles with every word;
 * `lookup gazette <YYYY-MM-DD> [word...]` lists what the Official Gazette published that day;
 * `lookup fisconet [--circular|--legislation|--comment|--parliamentary-question] <word...>`
 * runs FisconetPlus's search. Neither needs a browser.
 */
async function lookup(args: readonly string[]): Promise<number> {
  const [where, ...rest] = args;
  if (where === 'gazette') {
    const [date, ...words] = rest;
    if (date === undefined || !validDate(date)) {
      console.error(
        'Usage: node scripts/legal-sources.ts lookup gazette <publication YYYY-MM-DD> [word...]',
      );
      return 2;
    }
    // A day can have several editions; the page shows one and links to the others.
    const entries: JustelEntry[] = [];
    const editions: string[] = [''];
    for (let index = 0; index < editions.length; index += 1) {
      const edition = editions[index] ?? '';
      const answer = await download(
        `https://www.ejustice.just.fgov.be/cgi/summary.pl?language=nl&sum_date=${date}${edition === '' ? '' : `&s_editie=${edition}`}`,
      );
      if (answer.challenged || answer.status !== 200) {
        console.error(
          `The Gazette answered ${answer.status}${answer.challenged ? ' with a CAPTCHA page' : ''}`,
        );
        return 1;
      }
      const html = Buffer.from(answer.bytes).toString('latin1');
      for (const entry of gazetteEntries(html, date))
        if (!entries.some((known) => known.numac === entry.numac)) entries.push(entry);
      // The page shown first is one of the numbered editions; reading it again adds nothing.
      for (const [, other] of html.matchAll(/sum_date=[\d-]+&s_editie=(\d+)/g))
        if (other !== undefined && !editions.includes(other)) editions.push(other);
    }
    return show(entries, words);
  }
  if (where === 'justel') {
    const [kind, date, ...words] = rest;
    if (kind === undefined || !/^[a-z]+$/.test(kind) || date === undefined || !validDate(date)) {
      console.error(
        'Usage: node scripts/legal-sources.ts lookup justel <kind> <YYYY-MM-DD> [word...]',
      );
      return 2;
    }
    const answer = await download(
      `https://www.ejustice.just.fgov.be/eli/${kind}/${date.replaceAll('-', '/')}`,
    );
    if (answer.challenged || answer.status !== 200) {
      console.error(
        `Justel answered ${answer.status}${answer.challenged ? ' with a CAPTCHA page' : ''}`,
      );
      return 1;
    }
    return show(justelEntries(Buffer.from(answer.bytes).toString('latin1')), words);
  }
  if (where === 'fisconet') {
    const typeFlag = rest.find((word) => word.startsWith('--'));
    const type = typeFlag === undefined ? undefined : FISCONET_TYPES[typeFlag.slice(2)];
    const words = rest.filter((word) => !word.startsWith('--'));
    if (words.length === 0 || (typeFlag !== undefined && type === undefined)) {
      console.error(
        `Usage: node scripts/legal-sources.ts lookup fisconet [--${Object.keys(FISCONET_TYPES).join('|--')}] <word...>`,
      );
      return 2;
    }
    // The search now and then answers 400 to a query it accepts a moment later.
    const search = (): Promise<Download> =>
      download(
        'https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/search',
        { accept: 'application/json' },
        JSON.stringify({
          searchCriteria: {
            language: 'nl',
            taxonomies: [],
            documentTypes: type === undefined ? [] : [type],
            keywords: [],
            orderBy: 'RELEVANCE',
            searchTerms: words.join(' '),
          },
          paginationParameters: { currentPageNumber: 0, pageSize: 15 },
        }),
      );
    let answer = await search();
    for (let attempt = 1; answer.status === 400 && attempt < 3; attempt += 1) {
      await sleep(3_000);
      answer = await search();
    }
    if (answer.status !== 200 || !answer.type.includes('json')) {
      console.error(`FisconetPlus answered ${answer.status} ${answer.type}`);
      return 1;
    }
    const body = JSON.parse(new TextDecoder().decode(answer.bytes)) as {
      data?: {
        pageProperties?: { total?: number };
        pageContents?: { guid?: string; title?: string; documentDate?: string }[];
      };
    };
    const results = body.data?.pageContents ?? [];
    console.log(`${body.data?.pageProperties?.total ?? 0} found, best ${results.length}:`);
    for (const result of results) {
      console.log(`${result.documentDate ?? '?'}  ${result.title ?? ''}`);
      console.log(
        `  https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/${result.guid ?? ''}  (ext: 'fisconet')`,
      );
    }
    return 0;
  }
  console.error(
    'Usage: node scripts/legal-sources.ts lookup justel <kind> <YYYY-MM-DD> [word...] | lookup gazette <YYYY-MM-DD> [word...] | lookup fisconet [--type] <word...>',
  );
  return 2;
}

/** A monitoring run never replaces an accepted copy, even when the publisher changes it. */
async function monitor(output: string): Promise<void> {
  const day = today();
  mkdirSync(output, { recursive: true });
  const regulatory = readFileSync(join(repoRoot, 'docs', 'regulations-details.md'), 'utf8');
  const sections = regulatory.split(/^#{1,6} /m);
  const maxBytes = 16 * 1024 * 1024;
  const secretPattern =
    /AIza[0-9A-Za-z_-]{35}|(?:AKIA|ASIA)[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{60,}|-----BEGIN (?:[A-Z]+ )?PRIVATE KEY/i;
  const challengePattern =
    /cf-chl-|challenge-platform|<title[^>]*>[^<]*(?:access denied|just a moment|captcha|404)/i;
  type Observation = Record<string, unknown> & { outcome: string };
  async function check(source: LegalSource): Promise<Observation> {
    const references = sections
      .filter((section) => section.includes(source.id))
      .map((section) => section.split('\n')[0] ?? '')
      .filter((heading) => /REG-/i.test(heading));
    const base = {
      id: source.id,
      authority: source.authority,
      status: source.status,
      previousSha256: source.sha256,
      recheckAfter: source.recheckAfter,
      effectiveFrom: source.effectiveFrom,
      effectiveTo: source.effectiveTo,
      potentialRegulatoryReferences: references,
    };
    if (skipped(source, day)) return { ...base, outcome: 'WAITING' };
    if (WAITING.has(source.status)) return { ...base, outcome: 'RECHECK_DUE' };
    if (source.status === 'SUPERSEDED') return { ...base, outcome: 'HISTORICAL' };
    if (source.how !== 'fetch' || source.url === undefined || !WITH_COPY.has(source.status))
      return { ...base, outcome: 'MANUAL_REVIEW' };
    try {
      const original = new URL(source.url);
      if (original.protocol !== 'https:' || original.username || original.password)
        return { ...base, outcome: 'MANUAL_REVIEW', reason: 'unsafe source URL' };
      if (
        original.hostname === 'www.ejustice.just.fgov.be' ||
        original.hostname === 'ejustice.just.fgov.be'
      )
        return { ...base, outcome: 'MANUAL_REVIEW', reason: 'Gazette or Justel browser access' };
      const host = original.hostname.replace(/^www\./, '');
      const signal = AbortSignal.timeout(30_000);
      let url = original;
      let response: Response | undefined;
      for (let redirects = 0; redirects < 5; redirects += 1) {
        response = await fetch(url, { redirect: 'manual', signal });
        if (response.status < 300 || response.status >= 400) break;
        const location = response.headers.get('location');
        await response.body?.cancel();
        response = undefined;
        if (location === null) break;
        url = new URL(location, url);
        if (
          url.protocol !== 'https:' ||
          url.hostname.replace(/^www\./, '') !== host ||
          url.username ||
          url.password
        )
          return { ...base, outcome: 'MANUAL_REVIEW', reason: 'publisher redirect' };
      }
      if (!response?.ok || response.body === null)
        return { ...base, outcome: 'NOT_DOWNLOADED', httpStatus: response?.status };
      let ext: string = source.ext ?? 'pdf';
      const expected = expectedType(ext);
      if (!(response.headers.get('content-type') ?? '').includes(expected)) {
        await response.body.cancel();
        return { ...base, outcome: 'REJECTED', reason: 'unexpected media type' };
      }
      const chunks: Uint8Array[] = [];
      let size = 0;
      const reader = response.body.getReader();
      for (;;) {
        const part = await reader.read();
        if (part.done) break;
        const chunk: unknown = part.value;
        if (!(chunk instanceof Uint8Array)) {
          await reader.cancel();
          return { ...base, outcome: 'REJECTED', reason: 'unexpected response chunk' };
        }
        size += chunk.length;
        if (size > maxBytes) {
          await reader.cancel();
          return { ...base, outcome: 'MANUAL_REVIEW', reason: 'size limit' };
        }
        chunks.push(chunk);
      }
      let bytes: Uint8Array = new Uint8Array(Buffer.concat(chunks));
      const binary = ext === 'pdf' || ext === 'xlsx' || ext === 'docx' || ext === 'zip';
      if (ext === 'pdf' && !isPdf(bytes))
        return { ...base, outcome: 'REJECTED', reason: 'not a PDF' };
      if ((ext === 'xlsx' || ext === 'docx' || ext === 'zip') && !isZip(bytes))
        return { ...base, outcome: 'REJECTED', reason: 'not a ZIP file' };
      if (!binary) {
        const raw = new TextDecoder().decode(bytes);
        if (challengePattern.test(raw) || secretPattern.test(raw))
          return {
            ...base,
            outcome: 'MANUAL_REVIEW',
            reason: 'possible challenge or embedded credential',
          };
      }
      if (ext === 'fisconet') {
        const html = fisconetHtml(bytes);
        if (html === null) return { ...base, outcome: 'REJECTED', reason: 'no Fisconet document' };
        bytes = html;
        ext = isPdf(bytes) ? 'pdf' : 'html';
      } else if (ext === 'eurlex-text' || ext === 'codex-text') {
        const content =
          ext === 'codex-text' ? codexText(bytes) : htmlToText(new TextDecoder().decode(bytes));
        bytes = new TextEncoder().encode(content);
        ext = 'txt';
      }
      if (bytes.length < 100 || (!binary && secretPattern.test(new TextDecoder().decode(bytes))))
        return {
          ...base,
          outcome: 'MANUAL_REVIEW',
          reason: 'short response or possible credential',
        };
      const hash = sha256(bytes);
      if (hash === source.sha256) return { ...base, outcome: 'UNCHANGED', sha256: hash };
      const file = `${source.id}.${hash}.${ext}`;
      writeFileSync(join(output, file), bytes);
      return { ...base, outcome: 'CHANGED_UNREVIEWED', sha256: hash, bytes: bytes.length, file };
    } catch (error) {
      return {
        ...base,
        outcome: 'NOT_DOWNLOADED',
        reason: error instanceof Error ? error.name : 'unknown error',
      };
    }
  }
  const results: Observation[] = [];
  for (let index = 0; index < SOURCES.length; index += 4) {
    results.push(...(await Promise.all(SOURCES.slice(index, index + 4).map(check))));
  }
  const counts: Record<string, number> = {};
  for (const result of results) {
    const outcome = result.outcome;
    counts[outcome] = (counts[outcome] ?? 0) + 1;
  }
  writeFileSync(
    join(output, 'registered-source-report.json'),
    JSON.stringify({ checkedAt: new Date().toISOString(), counts, results }, null, 2) + '\n',
  );
  console.log(JSON.stringify(counts));
}

function add(id: string | undefined, file: string | undefined): number {
  const source = SOURCES.find((s) => s.id === id);
  if (source === undefined || file === undefined || !existsSync(file)) {
    console.error(
      'Usage: node scripts/legal-sources.ts add <id> <file>  (ids: node scripts/legal-sources.ts list)',
    );
    return 2;
  }
  if (!WITH_COPY.has(source.status)) {
    console.error(
      `${source.id} is ${source.status}: record the status the copy has (such as VERIFIED) before adding it`,
    );
    return 1;
  }
  const bytes = readFileSync(file);
  const text = bytes.toString('latin1');
  if (looksLikeCaptcha(text)) {
    console.error(
      `${file} looks like a CAPTCHA page, not the text; open the address in a browser and save the page itself`,
    );
    return 1;
  }
  mkdirSync(folder, { recursive: true });
  const target = join(folder, `${source.id}${extname(file).toLowerCase() || '.html'}`);
  copyFileSync(file, target);
  console.log(`${source.id}: copied to ${target}`);
  console.log(
    `sha256 ${sha256(bytes)}  record it with the retrieval date in docs/legal-sources.md`,
  );
  return 0;
}

const DATE = /^\d{4}-\d{2}-\d{2}$/;

function validDate(value: string): boolean {
  if (!DATE.test(value)) return false;
  const day = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(day.getTime()) && day.toISOString().startsWith(value);
}

/** Problems with a source's authority, status and dates; none means the entry is complete. */
function fieldProblems(source: LegalSource, day: string): string[] {
  const problems: string[] = [];
  if (!(AUTHORITIES as readonly string[]).includes(source.authority)) {
    problems.push(`unknown authority ${source.authority}`);
  }
  if (!(STATUSES as readonly string[]).includes(source.status)) {
    problems.push(`unknown status ${source.status}`);
    return problems;
  }
  for (const field of ['effectiveFrom', 'effectiveTo', 'recheckAfter'] as const) {
    const value = source[field];
    if (value !== undefined && !validDate(value))
      problems.push(`${field} ${value} is not YYYY-MM-DD`);
  }
  if (
    source.effectiveFrom !== undefined &&
    source.effectiveTo !== undefined &&
    source.effectiveFrom > source.effectiveTo
  ) {
    problems.push('effectiveFrom is after effectiveTo');
  }
  if (WITH_COPY.has(source.status)) {
    if (source.sha256 === undefined) problems.push(`${source.status} needs the sha256 of a copy`);
    if (source.url === undefined) problems.push(`${source.status} needs the copy's address`);
  } else if (source.sha256 !== undefined) {
    problems.push(`${source.status} has no copy, so no sha256`);
  }
  if (WAITING.has(source.status) && source.recheckAfter === undefined) {
    problems.push(`${source.status} needs recheckAfter`);
  }
  if (source.status === 'PENDING_PUBLICATION' && source.pendingEvent === undefined) {
    problems.push('PENDING_PUBLICATION needs pendingEvent');
  }
  if (source.status === 'FUTURE_EFFECTIVE') {
    if (source.effectiveFrom === undefined) problems.push('FUTURE_EFFECTIVE needs effectiveFrom');
    else if (source.effectiveFrom <= day) {
      problems.push(`applies since ${source.effectiveFrom}: no longer FUTURE_EFFECTIVE`);
    }
  }
  return problems;
}

interface DocRow {
  readonly authority: string;
  readonly status: string;
}

/** The authority and status each source's row in docs/legal-sources.md shows, by id. */
function docRows(problems: string[]): Map<string, DocRow[]> {
  const rows = new Map<string, DocRow[]>();
  const page = readFileSync(join(repoRoot, 'docs', 'legal-sources.md'), 'utf8');
  let columns: string[] | undefined;
  for (const line of page.split('\n')) {
    if (!line.startsWith('|')) {
      columns = undefined;
      continue;
    }
    const cells = line
      .split('|')
      .slice(1, -1)
      .map((cell) => cell.trim());
    if (cells[0] === 'File id') {
      columns = cells;
      continue;
    }
    const id = /^`([a-z0-9-]+)`$/.exec(cells[0] ?? '')?.[1];
    if (columns === undefined || id === undefined) continue;
    const authority = cells[columns.indexOf('Authority')];
    const status = cells[columns.indexOf('Status')];
    if (authority === undefined || status === undefined) {
      problems.push(
        `docs/legal-sources.md: the table with ${id} has no Authority or Status column`,
      );
      continue;
    }
    rows.set(id, [...(rows.get(id) ?? []), { authority, status }]);
  }
  return rows;
}

function verify(): number {
  const day = today();
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const source of SOURCES) {
    if (seen.has(source.id)) problems.push(`${source.id}: listed twice`);
    seen.add(source.id);
    for (const problem of fieldProblems(source, day)) problems.push(`${source.id}: ${problem}`);
  }
  for (const source of SOURCES) {
    if (source.recopyOf === undefined) continue;
    const original = SOURCES.find((s) => s.id === source.recopyOf);
    if (original === undefined || original.url !== source.url || original.recopyOf !== undefined)
      problems.push(`${source.id}: recopyOf must name an original copy of the same address`);
    if (SOURCES.filter((s) => s.recopyOf === source.recopyOf).length > 1)
      problems.push(`${source.id}: ${source.recopyOf} has more than one new copy`);
  }
  const rows = docRows(problems);
  for (const source of SOURCES) {
    const found = rows.get(source.id) ?? [];
    const expected = `${source.authority} ${source.status}`;
    if (found.length !== 1) {
      problems.push(
        `${source.id}: ${found.length} rows in docs/legal-sources.md, expected one with ${expected}`,
      );
    } else if (found[0] !== undefined) {
      const shown = `${found[0].authority} ${found[0].status}`;
      if (shown !== expected) {
        problems.push(`${source.id}: docs/legal-sources.md shows ${shown}, the list ${expected}`);
      }
    }
  }
  for (const id of rows.keys()) {
    if (!seen.has(id)) problems.push(`${id}: in docs/legal-sources.md but not in the list`);
  }
  for (const source of SOURCES) {
    const copy = localCopy(source.id);
    if (copy === undefined) {
      if (WITH_COPY.has(source.status)) problems.push(`${source.id}: no local copy`);
      continue;
    }
    if (!WITH_COPY.has(source.status)) {
      problems.push(`${source.id}: a local copy exists, but ${source.status} has none`);
      continue;
    }
    const hash = sha256(readFileSync(copy));
    if (hash !== source.sha256)
      problems.push(`${source.id}: local copy differs from the recorded hash`);
    else console.log(`${source.id}: matches, sha256 ${hash}`);
  }
  const waiting = SOURCES.filter((s) => skipped(s, day)).length;
  const due = SOURCES.filter((s) => WAITING.has(s.status) && !skipped(s, day));
  for (const source of due) {
    console.log(`${source.id}: ${source.status}, recheck due since ${source.recheckAfter}`);
  }
  console.log(
    `${SOURCES.length} sources; ${waiting} waiting for their recheck date, ${due.length} due for a recheck`,
  );
  for (const problem of problems) console.error(problem);
  return problems.length;
}

const [command, ...rest] = process.argv.slice(2);
if (command === 'list') list();
else if (command === 'manifest') manifest();
else if (command === 'fetch') process.exitCode = (await fetchAll(rest)) === 0 ? 0 : 1;
else if (command === 'monitor' && rest[0] !== undefined) await monitor(rest[0]);
else if (command === 'add') process.exitCode = add(rest[0], rest[1]);
else if (command === 'lookup') process.exitCode = await lookup(rest);
else if (command === 'verify') process.exitCode = verify() === 0 ? 0 : 1;
else {
  console.error(
    'Usage: node scripts/legal-sources.ts list | manifest | fetch [id...] | lookup justel|gazette|fisconet ... | monitor <review-directory> | add <id> <file> | verify',
  );
  process.exitCode = 2;
}
