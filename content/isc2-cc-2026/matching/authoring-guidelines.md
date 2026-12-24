# ISC2 CC 2026 Matching Question Bank — Authoring Standard

**Workspace:** `content/isc2-cc-2026/matching/`  
**Compatibility Target:** `data/matching/isc2-cc-2026-samples.js` and `js/core/matching.js`

> **Note:** These are internal editorial and technical authoring guidelines for SEC-CERT-TEST matching items. They are not official ISC2 examination requirements or scoring rules, and they do not prescribe arbitrary difficulty quotas.

---

## 1. Structural Contract

Each matching question set must satisfy all invariants below:

1. **Exact 5×5 one-to-one structure:** Exactly 5 descriptions, 5 answer terms, and 5 unique 1-to-1 mappings. Zero distractor terms.
2. **Unique identifiers:**
   - Question ID: sequential `MATCH-CC26-NNN` (`MATCH-CC26-001` onward), unique across the entire bank.
   - Pair IDs: `<questionId>-term-<slug>` and `<questionId>-target-<slug>`, unique across all questions and never changed once published.
3. **Runtime-compatible core schema:**
   - Question object: `id`, `instruction: { en, th }`, `pairs` (length 5), plus optional metadata (`difficulty`, `domainScope`, `domains`, `objectives`, and bilingual `examTip: { en, th }`).
   - Difficulty metadata tags: `easy`, `easy-medium`, `medium`, `hard` (with historical Batch 01 items preserving `moderate`).
   - Domain scope metadata tags: `single-domain` (all 5 pairs from 1 domain), `cross-domain` (pairs spanning 2–4 domains), and `mixed-domains` (1 pair from each of Domains 1–5).
   - Pair object: `termId`, `targetId`, `term: { en, th }`, `description: { en, th }`, `explanation: { en, th }`, `domain`, `objective`, `topic`, `sources`.
   - `js/core/matching.js` and `js/ui/screen-matching.js` consume the core fields directly and render `examTip` when both `en` and `th` are non-empty.

---

## 2. Concise Question Writing Standard (EN)

Matching questions test recognition, understanding, and differentiation of cybersecurity concepts—not the learner's ability to parse overly long multiple-choice sentences. Difficulty must come from conceptual precision and distinguishing related terms, never from sentence length.

1. **Target 8–20 words per description:** Keep prompts crisp and scannable (typically **8–14 words**). Allow longer descriptions only when academically necessary to preserve an unambiguous distinction.
2. **One clear sentence:** Express a single defining characteristic, purpose, function, or responsibility of the term.
3. **Eliminate fluff and filler openers:** Avoid verbose lead-ins (*"Occurs when an attacker..."*, *"Serves as a centralized log tracking..."*, *"Acts as a forward-looking metric that..."*, *"Establishes a formal process to..."*), redundant qualifiers, and long inline examples.
4. **Never copy multiple-choice options:** Write authentic matching prompts directly from the concept's core function rather than adapting long MCQ answer stems.
5. **Zero term or acronym leakage:** Never include the answer term, its base phrase, or its acronym inside its own description.
6. **Zero grammatical giveaways:** Avoid mismatched articles or person/object phrasing that narrows answers by grammar instead of security knowledge.
7. **Strict 1-to-1 unambiguity:** Check every description against all four other terms in the same question. If any other term could reasonably defend the same description, sharpen the distinguishing function.

### Reference Writing Examples (Style Guidance, Not Rigid Templates)

| Term | Overly Wordy (Avoid) | Preferred Concise Prompt |
| --- | --- | --- |
| **Multi-Factor Authentication (MFA)** | Verifies a user's identity by requiring credentials from at least two distinct categories, such as a password paired with a hardware token. *(22 words)* | Requires two or more different authentication factors to verify identity. *(10 words)* |
| **Intrusion Detection System (IDS)** | Monitors network packets or host activity to identify suspicious behavior and generate alerts without automatically blocking traffic. *(17 words)* | Detects suspicious network or host activity and generates alerts. *(9 words)* |
| **Shared Responsibility Model** | Defines the security boundary between controls managed by a cloud provider and obligations retained by the customer across service tiers. *(20 words)* | Defines security responsibilities between cloud providers and customers. *(8 words)* |
| **Risk Register** | Serves as a centralized log tracking identified organizational risks, likelihood and impact ratings, assigned owners, and treatment status. *(18 words)* | Records identified organizational risks, their likelihood, impact, owners, and treatment status. *(11 words)* |
| **Change Management** | Establishes a formal process to request, evaluate, approve, test, and document system updates so modifications do not cause unexpected outages. *(20 words)* | Controls and documents changes to information systems. *(7 words)* |

---

## 3. Separate Concise Prompts from Detailed Explanations

Shortening matching descriptions must **never** remove important academic knowledge. Keep the prompt concise and preserve rich learning depth in the post-submission `explanation` (and optional `examTip`):

- **Matching Description (`description`):** One crisp, unambiguous sentence stating the core defining function or purpose.
- **Post-Submission Explanation (`explanation`):** Retains full academic depth, including:
  - Detailed definitions and underlying mechanisms.
  - Key conceptual distinctions (e.g., `IDS` vs. `IPS`, `Due Diligence` vs. `Due Care`, `PoLP` vs. `SoD`, `KRI` vs. `KPI`, `MAC` vs. `DAC`/`RBAC`, `Data Masking` vs. `Sanitization`).
  - Concrete practical examples (e.g., password + hardware token vs. password + PIN; last four payment-card digits; cyber insurance).
  - Common misconceptions and exam-relevant guidance.
- **No "Why Other Options Are Incorrect":** All five answer terms are valid answers to their own descriptions.
- **Selective Exam Tips (`examTip`):** Include a concise bilingual `examTip` at the question level when it adds genuine comparative memory value across the five concepts.

---

## 4. Bilingual Standards (EN / TH / EN+TH)

1. **Concise semantic equivalence:** Thai descriptions must mirror the conciseness, clarity, and conceptual precision of the refined English prompts—no padded clauses or extra hints in Thai.
2. **Accurate cybersecurity terminology:** Preserve established risk/security distinctions (for example, translate *risk* as `ความเสี่ยง`, not `ภัยคุกคาม` [*threat*]) and align with `content/isc2-cc-2026/vocabulary/`.
3. **Zero Thai term or acronym leakage:** Never embed the Thai base term or English acronym inside the Thai description.
4. **Natural technical Thai:** Write smooth, idiomatic Thai study prose rather than word-for-word machine translation.

---

## 5. Source Traceability, Duplicate Prevention & Validation

1. Cite verifiable repository sources (`ISC2 Update 2026/`, `content/isc2-cc-2026/reading/`, `data/exam-version-info.js`, or `content/isc2-cc-2026/vocabulary/`) for every pair.
2. Never copy confidential exam items or mechanically reuse MCQ stems verbatim.
3. Cross-check every concept against `data/matching/isc2-cc-2026-samples.js` and all prior batches to ensure zero duplicate terms across the bank.
4. Before integrating any new or revised batch, run:
   - `node --check data/matching/isc2-cc-2026-samples.js`
   - `node content/isc2-cc-2026/matching/validate-bank-100.mjs`
   - `node --test tools/verify-matching-study-ui.mjs tools/verify-matching-results.mjs tools/verify-matching-nav-explanation.mjs tools/verify-matching-storage.mjs`
   - `node tools/verify-matching-counts.mjs`
