# Domain 5 — three-batch 160-question import

Completed locally on 2026-12-20. Added the three requested sources to the Current (`next-bank`) question bank. Domain 5 now contains **200 questions**; Current contains **850** across all five domains. No commit, push or deployment was performed.

| Source under `ISC2 Update 2026/Domain 5/` | Added | IDs | Easy | Easy–Medium | Medium |
| --- | ---: | --- | ---: | ---: | ---: |
| `ISC2_CC_Domain5_Practice_50.md` | 50 | 1574–1623 | 0 | 28 | 22 |
| `ISC2_CC_Domain5_Easy_60.md` | 60 | 1624–1683 | 46 | 14 | 0 |
| `ISC2_CC_Domain5_Practice_V3_50.md` | 50 | 1684–1733 | 31 | 14 | 5 |
| Total | **160** | | **77** | **56** | **27** |

Difficulty labels follow the source rather than the filenames. These are author estimates, not calibrated learner difficulty measurements.

## Order and preservation

The sequential opening is **Easy 3 → other 1 → Easy 2 → other 1**. The remaining 72 Easy items are spread across the remaining 121 other items, leaving at most two other questions between Easy items. The Easy queues alternate source batches while both have items. The other queues cycle between the original bank and each new batch while available. The original 40 questions retain their relative order, full records and raw record bytes.

This changes the published order used by sequential Practice and Study. Random continues to use the existing shuffle. Exam continues to select 125 unique questions. No runtime code, other question bank, Legacy bank, shared Vocabulary data or original Markdown source was changed by this import. Vocabulary tables inside the new question records are included as supplied; the separate `Domain5_Vocabulary_300.md` is outside this task.

## Content review

Reviewed all 160 EN/TH stems, options and answer keys. All source keys were confirmed, and all option orders retained. Added **640 English option reasons**, including explanations of incorrect choices; retained the source Thai reasons, vocabulary tables and memory tips. All new items have structured bilingual explanations for EN, TH and EN+TH. No exact normalized English or Thai question-stem duplicates were found across the final 850 items. Similar concepts remain intentionally represented by different questions.

Three new V3 questions received wording clarifications in both languages; their options and keys are unchanged:

| V3 source question | ID | Clarification |
| --- | ---: | --- |
| 13 | 1696 | Ask for a **device**, because the answer is a hardware security module. |
| 22 | 1705 | Replacing algorithms without a **complete** application redesign; agility does not promise zero application changes. |
| 39 | 1722 | User may query the record but lacks permission to see unmasked sensitive fields. This distinguishes query-result masking from access authorization. |

The six changed EN/TH fields have original text, revised text and reasons recorded in [coverage JSON](domain5-import160-coverage.json). Every imported record also has source path, heading, line range, source hash, difficulty and key-review metadata. Practice 50 objective mappings are editorial mappings; these supplemental practice questions do not establish official exam coverage.

The review checked these distinctions against primary references:

- Sanitization explanations retain method prerequisites and verification; cryptographic erase is not a promise that merely deleting any key always sanitizes every medium. [NIST SP 800-88 Rev. 2](https://csrc.nist.gov/pubs/sp/800/88/r2/final).
- CVSS describes vulnerability severity; a CVE identifier names a cataloged vulnerability. Neither alone establishes organization-specific risk or proof of exploitation. [FIRST CVSS FAQ](https://www.first.org/cvss/v4.0/faq), [CVE related efforts](https://www.cve.org/about/relatedefforts).
- Dynamic masking changes the sensitive values exposed in query results while underlying stored data can remain unchanged. [Microsoft dynamic data masking documentation](https://learn.microsoft.com/en-us/azure/azure-sql/database/dynamic-data-masking-overview?view=azuresql).
- The supplied preparation/detection/containment/eradication/recovery terminology is a traditional teaching model. It is not presented as the phase structure of the current CSF-aligned NIST publication. [NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final).

English explanations also distinguish hash comparison from provenance, scan findings from confirmed compromise, signature authenticity from confidentiality, and enforced MFA gateways from bypassable access paths. Review is model-assisted desk review; independent qualified human acceptance is not claimed.

## Verification

| Check | Result |
| --- | --- |
| `node --test tools/verify-domain5-import160.mjs` | **7/7 passed**: source fidelity, original-bank reconstruction, prior metadata preservation, mixing, all reasons in both renderers, key distinctions, protected files and real session selection. |
| `node tools/verify-domain5-import160-browser.mjs` | **82 checks passed**, 54 view/viewport/theme/language combinations, **480 full new-question cards** and 480 explanation/language cases. No application errors. |
| Chrome viewports/themes | 390×844, 1440×900, 1920×1080; light/dark; Practice, Study and Exam Review; EN/TH/EN+TH. Mobile bilingual screenshot visually inspected. |
| `node tools/verify-production-output.mjs` | **270 required files verified against exact source bytes** in the local build. |

Local evidence: `artifacts/qa/domain5-import160/browser-results.json` and screenshots in that directory. Re-run the browser wrapper for fresh evidence. The importer is guarded against running twice or against an unexpected baseline.
