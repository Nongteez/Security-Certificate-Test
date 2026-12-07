# Domain 4 Takeover Audit — Reading Note (Edit)

- **Date:** 2026-12-07
- **Auditor:** Agent 01 (takeover). This is a read-only audit with no production content changes. It is a self-audit, not an independent review.
- **Scope:** `content/isc2-cc-2026/reading-edit/domain-4.md` (`#obj-4-1`, `#obj-4-2`, `#obj-4-3`, `#domain-4-review`), the Domain 4 docs, the shared reader and widget code, and the complete `ISC2 Update 2026/Domain 4/` sources.
- **Severity scale:**
  - **P0:** blocker.
  - **P1:** significant. Fix before human acceptance.
  - **P2:** minor. Fix during refinement.
  - **P3:** optional.
- **Evidence tags:**
  - **[V]** Verified in this audit by command output, rendered measurement or screenshot.
  - **[D]** Taken from another agent's document and not re-verified here.
  - **[A]** An assumption or inference that still needs confirmation.
- **New evidence captures:** `artifacts/reading-edit/domain-4/takeover-audit/` holds 5 PNGs, captured from the source tree rather than `dist/`.

---

## 1. Repo / merge status

| Item | Status | Evidence |
|---|---|---|
| Branch | `main` == `origin/main` @ `34878411` ("D4 rdn"). A re-fetch found no new commits. | [V] `git log`, `git status` |
| Merge state | No merge or rebase in progress. No conflict markers in text files. | [V] |
| Uncommitted, tracked | `content/isc2-cc-2026/reading-edit/domain-4.md`, `domain-4-coverage.md`, `implementation-tracker.md` (all three are mine and section-merged). `domain-3-closeout-audit.md` belongs to Agent 03 and must be left alone. | [V] |
| Untracked | 4.1 and 4.3 transformation and review docs, the generators and QA tools (`tools/obj-4-1/`, `tools/generate-domain-4-obj-4-*.mjs`, `tools/qa-domain-4-obj-4-*.mjs`), and `artifacts/reading-edit/domain-4/obj-4-1/` and `obj-4-3/` | [V] |
| Post-merge verification (previous session) | All passed: build (259 files), dist parity, contract checks D1–D5, browser checks `--dist --domain=4/5`, objective navigation (23/128), 4.1 QA (160 states), 4.3 QA (96 states), the Domain 5 verifiers, and persistence (20/20). Unit tests are 24/25: the one failure (`verify-site-discovery.test.mjs`, "compact multi-certification footer") also failed before the merge. | [V] (previous session's logs) |

**F-01 · P1 · Risk of losing work.** All of Objectives 4.1 and 4.3 exists only in the working tree, on a OneDrive-synced folder. That is about 646 KB of lesson markup plus the generators, QA tools and evidence. None of it is committed. **[V]** Committing needs explicit authorization (see Decision D2).

## 2. Verified Domain 4 status

| Unit | Content in `domain-4.md` | Docs | Reported status | Audit verification |
|---|---|---|---|---|
| 4.1 (10 topics) | 384 KB, 10 topics, 11 quizzes, 26 questions, 8 static `re-interactive` blocks | transformation + independent review (15 findings, all resolved) | Ready for human acceptance | [V] Content present, QA passed after the merge |
| 4.2 (7 topics) | 79 KB, 7 topics, 1 quiz (10 questions), 8 **live** widgets (`reading-network-arch-widgets.js`) | transformation, independent review (3 passes), design compliance | "Remediation complete, pending human **re-**acceptance" (an earlier version was rejected by the human owner) | [V] Content present and widgets mounted. [D] Academic content was not re-reviewed |
| 4.3 (6 topics) | 262 KB, 6 topics, 7 quizzes, 24 questions, 6 static `re-interactive` blocks | transformation + independent review | Ready for human acceptance | [V] |
| Summary & Review | 37 KB, 4 review anchors, 1 quiz (12 questions), 7 live widgets (`reading-domain4-review.js`) | transformation + independent review (2 passes) | Ready for human acceptance | [V] Content present. [D] Academic content was not re-reviewed |

**F-02 · Decision · The brief's premise is out of date.** The takeover brief describes 4.2 as "not started" and the Review as "to be prepared". Upstream (commits `605c322f` and `34878411`) has already **implemented both**, with independent-review passes and a "Ready for human acceptance" status. **[V]** So the work for 4.2 and the Review is verification and acceptance, not new authoring (sections 12–13).

## 3. Objective-by-objective inventory

Each anchor, quiz and widget below was verified [V] with a script that counts each objective's section.

- **4.1** `obj-4-1`
  - Topics: `topic-4-1-fundamentals-topologies`, `osi-model`, `tcp-ip-mapping`, `ipv4-cidr-nat`, `ipv6-architecture`, `tcp-vs-udp`, `ports-multiplexing`, `network-devices`, `wireless-security`, `network-threats-iot`.
  - Quizzes: `d4-411-check` … `d4-4110-check` and `d4-41-synthesis`. Answer key balance: A6 B6 C7 D7.
  - Static blocks: `d41-domain-explorer`, `encap-explorer`, `mapping-explorer`, `subnet-calc`, `loss-sim`, `port-ref`, `ids-ips-sim`, `seg-explorer`. Each one carries an honest label such as "STATIC CASE SET", "PRECOMPUTED TABLE" or "not a live simulator" (ไม่ใช่ตัวจำลองสด).
  - Other: 19 figcaptions, 46 `<details>`, 14 tables.
- **4.2** `obj-4-2`
  - Topics: 7 (`topic-4-2-*`).
  - Quiz: `d42-network-arch-check`.
  - Live widgets: `na-segmentation-lab`, `na-firewall-policy`, `na-dmz-compare`, `na-dmz-traffic-lab`, `na-vlan-lab`, `na-microseg-lab`, `na-defense-depth`, `na-zero-trust-lab`.
  - Intro: a scoped `.re-na-intro` block and a scoped heading scale.
- **4.3** `obj-4-3`
  - Topics: 6.
  - Quizzes: `d4-431-check` … `d4-436-check` and `d4-43-synthesis`.
  - Static blocks: `d4-elasticity-sim`, `d4-faas-event-sim`, `d4-responsibility-explorer`, `d4-cloud-classifier`, `d4-bursting-sim`, `d4-sg-nacl-sim`.
- **Review** `domain-4-review`
  - Quiz: `d4-summary-review-check`.
  - Live widgets: `d4r-distinctions-explorer`, `d4r-cloud-responsibility`, `d4r-aws-traffic-lab`, `d4r-traps-explorer`, `d4r-keyword-matrix`, `d4r-case-arch`, `d4r-case-cloud`.
- Every `data-re-interactive` id is unique. The 14 `d41-*` and `d4-*` ids have **no JavaScript mount**, so they are static by design. **[V]**

## 4. Source coverage gaps

**Method.** I extracted the terms and headings of `D4 Example.md` §2 (4.1) and §4 (4.3) and searched for each one in the matching objective, in the rest of Domain 4, and in the original Reading Note. I also counted occurrences across all 8 source files. **[V]**

- **Ledgers already in place:**
  - The 4.1 ledger (`objective-4-1-transformation.md`) maps all 132 bold terms and all 15 port rows from the original Reading Note.
  - The 4.3 ledger maps the original Reading Note in the same way.
  - Neither ledger maps the **ISC2 supplementary ([เสริม]) material** item by item. The brief asks for that, so it is still open.
- **4.1: ISC2 supplementary items missing from both the original Reading Note and the Edit [V]:**
  - WPS
  - NTP
  - LDAP / LDAPS
  - SMTPS
  - DNS record types (CNAME, MX, TXT, PTR)
  - DNSSEC
  - DHCP DORA
  - bandwidth / throughput / jitter
  - rogue AP
  - DNS cache poisoning
  - All of these appear only in `D4 Example.md` / `D4 surm.md`, which mark them [เสริม]. None appears in the official transcript `DOMAIN 4.txt` or in `Domain 4.md`.
- **4.3: ISC2 supplementary items missing [V]:**
  - Type 1 / Type 2 hypervisors and containers (`D4 Example.md` §4.2). Virtualization itself is covered: 14 mentions of "hypervisor".
  - Cloud security controls (§4.6): KMS/HSM, key management, encryption at rest and in transit, data classification.
  - Cloud threats (§4.7): misconfiguration, excessive permissions, compromised credentials and API keys, insecure APIs, unpatched workloads, exfiltration, shadow IT, vendor outage.
  - Availability and DR (§4.8): failover, redundancy, RTO and RPO. Availability Zones and Regions are partly covered in the 4.3.6 NAT Gateway text.
- **Topologies:** bus, star and mesh appear in **0 of 8** ISC2 source files. Only the original Reading Note's heading mentions "Topologies". **[V]** This confirms 4.1 Decision D1: topology types are not added.
- **Placement:** the source lists Embedded / ICS / IoT under Objective 4.2 ([จากสไลด์]). Both the Reading Note and the Edit teach them in 4.1.10, and 4.2.1 covers IoT segmentation. Coverage is complete; only the location differs. **[V]**

**F-03 · P2.** The supplementary ISC2 items above are not mapped. They are not academic errors, because the source marks them as extensions. Include them or formally exclude them under **Decision D5**.

## 5. Academic issues

| ID | Sev | Location | Finding | Evidence |
|---|---|---|---|---|
| F-04 | P2 | 4.3.5 comparison table, "Primary Goal" row | Multi-cloud is said to reduce vendor lock-in without qualification. The Review (row 25–27 of its ledger) qualifies this: multi-cloud adds complexity and does not eliminate lock-in. The two lessons are inconsistent. | [V] `takeover-audit/topic-4-3-hybrid-vs-multicloud-light-1280.png` |
| F-05 | P2 | 4.3.5 Hybrid prose | Describes the private cloud as being "in the company's own data center". The Review applies the NIST SP 800-145 nuance that on-premises does not automatically mean private cloud. Align the wording. | [V] same screenshot |
| F-06 | P3 | 4.1.9 WPA generations table | The "current" row reads "AES (GCMP-256 in 192-bit mode) / SAE or 802.1X". The 192-bit (GCMP-256) mode applies only to **WPA3-Enterprise**, so say so inline. The 4.1 ledger still lists D3 as "unverified": check it against the Wi-Fi Alliance specification and close it. | [V] text. [A] Spec detail recalled from standard knowledge |
| F-07 | P3 | 4.3.6 NAT Gateway | The zonal and regional NAT Gateway modes come from the 4.3 ledger's AWS references. AWS changes these features often, so re-check the current AWS documentation when the topic is next edited. | [D] |
| — | OK | RDP (TCP 3389, UDP variants such as Shortpath), Teredo (RFC 4380 "last resort") and 6to4 (RFC 7526), fiber image, `/31` (RFC 3021) and `/32` exceptions (the source's own caveat in `D4 Example.md` L142), NAT/PAT, SG stateful vs NACL stateless with ephemeral 1024–65535, NACL default vs custom behaviour, Azure NSG caveat | Accurate and inline | [V] text search |
| — | OK | Topologies omitted | Supported by the source scope | [V] §4 |

No P0 academic issues were found in 4.1 or 4.3. The academic content of 4.2 and the Review was **not** re-reviewed in this audit. **[D]** Their docs report 25/25 and 30/30 academic checks.

## 6. Educational explanation weaknesses

- **F-08 · P2 · 4.3 hybrid shown twice.**
  - Two hybrid-cloud figures exist: one in 4.3.4 (deployment models) and one in 4.3.5, the hybrid vs multi-cloud figure.
  - They use different examples but teach the same idea twice. **[V]** (12 SVG labels in 4.3 inventoried.)
  - Recommendation: keep the 4.3.5 side-by-side comparison. Reduce 4.3.4's hybrid entry to a short prose definition with a forward reference.
- **F-09 · P3 · Duplicated practice with different fidelity.**
  - 4.3 has a static SG/NACL case set and a static responsibility explorer.
  - The Review has **live** versions of both: `d4r-aws-traffic-lab` and `d4r-cloud-responsibility`.
  - So learners meet the static version first and the live one later.
  - See §14 for reuse options.
- **F-10 · P3 · Uneven knowledge-check rhythm.**
  - 4.1 has a quiz per topic plus a synthesis quiz (11).
  - 4.3 has a quiz per topic plus a synthesis quiz (7).
  - 4.2 has one 10-question quiz at the end.
  - Both patterns are valid, but Domain 4 should pick one.
- **F-11 · P3 · 4.1.1 heading scope.**
  - The visible title is "Network Fundamentals & Topologies". The topic, correctly, does not teach topology types.
  - The anchor `topic-4-1-fundamentals-topologies` must stay.
  - The visible title, or a one-line scope note, could change (Decision D6).

## 7. Visual / responsive issues

These were measured in headless Chrome against the source tree at 1280 and 390, light theme. **[V]**

| ID | Sev | Finding | Measurement |
|---|---|---|---|
| F-12 | P2 | **Heading scale differs across Domain 4.** 4.1 and 4.3 H3 = 18px (shared default). 4.2 and Review H3 = 20px (scoped override). The tabs of one domain read as two different designs. | `h3` computed: 4.1 and 4.3 `18px`, 4.2 and Review `20px` |
| F-13 | P2 | **Topic separation is slightly over the desktop target.** At 1280, topic H3s have a 44px margin plus 24px padding (68px total), against a target of 48–64px. 4.2 uses the same values. Mobile (390): 32 + 16 = 48px, within the 32–48 target. | computed `marginTop` / `paddingTop` |
| F-14 | P2 | **Intro icon centred beside multi-line text at 390** in 4.1 and 4.3. This comes from the shared `.reading-intro-label` (`display:flex; align-items:center`, `css/reading-edit.css` ≈L683). 4.2 replaced it with a scoped `.re-na-intro`. | `takeover-audit/obj-4-1-light-390.png`, `alignItems:"center"` |
| F-15 | P2 | **Small, dense captions.** Figcaptions and sim notes are 13px (35 in 4.1, 15 in 4.3), against a 16px body. They are legible (≥12px) but tiring to read, especially the two-line caption under the hybrid/multi-cloud figure. 4.2 uses 13.5px. | computed font sizes |
| F-16 | P3 | **4.3.2 service-model rows:** consistent icon/label alignment at 1280. The first row of each model has no top hairline while later rows do. I did **not** reproduce the reported "row misalignment" at 1280. Widths 390 and 768 were not re-captured here. | `takeover-audit/topic-4-3-service-models-light-1280.png` |
| F-17 | P3 | **Page weight.** 4.1 is 384 KB of markup and 4.3 is 262 KB (inline SVG and inline styles), against 79 KB for 4.2. The shared harness passes, but the size makes edits and review costly. | section byte counts |

## 8. Existing review findings and status

| Unit | Review doc | Result reported | Open items |
|---|---|---|---|
| 4.1 | `objective-4-1-independent-review.md` | 15 findings, all resolved | None open. F-06 and F-12–F-15 are new in this audit. |
| 4.2 | `objective-4-2-independent-review.md` | Pass 1 BLOCKED (1 P0, 5 P1). Pass 2 READY. Human rejection, then a Pass 3 re-review: PASS WITH MINOR NOTES, 4 P2s closed. | Human re-acceptance pending. [D] |
| 4.3 | `objective-4-3-independent-review.md` | All findings resolved | F-04, F-05, F-08, F-18 are new in this audit. |
| Review | `domain-4-summary-review-independent-review.md` | Pass 1 NEEDS REVISION (4 P1, 5 P2). Pass 2 READY (0/0/0). | It was authored while 4.1 and 4.3 were still baseline copies. That is the cause of F-04 and F-05. [V] (its transformation doc says so) |

## 9. Simulator capability limitations

These were verified in code. **[V]**

- **Lesson markup cannot run code.** The parser allowlists tags, rejects `on*=` handlers and strips `<script>`, `<style>` and `<foreignObject>`. Any live behaviour must come from a JavaScript module that is imported in `js/ui/screen-reading-edit.js` (`mountInteractiveWidgets`, ≈L818) and registered in `tools/production-runtime.mjs`. Both files belong to the shared-infrastructure owner (MASTER-AUTHORING-GUIDE §8).
- **The current pattern is one module per objective, with hard-coded host ids:**
  - `reading-network-arch-widgets.js` (4.2, 1,380 lines)
  - `reading-domain4-review.js` (Review, 1,777 lines)
  - `reading-ir-widgets.js` (D5)
  - `reading-asset-widgets.js` (D5)
  - `reading-soc-priority.js`
  - `reading-domain5-review*.js`
- **Helpers are duplicated across those modules:**
  - `esc()` ×4
  - `captureFocusSelector` / `withFocusRestored` ×2
  - `arrowHead` ×2
  - icon renderers ×3
- **F-18 · P1 · Honesty of labels in 4.3.** Four 4.3 blocks are static but are labelled as simulations:
  - `SYNTHETIC TEACHING SIMULATION · RAPID ELASTICITY` (`domain-4.md` ≈L2372)
  - `SYNTHETIC TEACHING SIMULATION · CLOUD BURSTING` (≈L2792)
  - `SYNTHETIC TRAFFIC SIMULATION · STATEFUL VS. STATELESS` (≈L3049)
  - `SYNTHETIC EVENT DEMO · FUNCTION AS A SERVICE`

  None has a "not a live simulator" disclosure, while 5 such disclosures exist in 4.1 and 0 in 4.3. This breaks the rule "Do not describe static tables, disclosures, or precomputed cases as live simulators". **[V]**
- **F-19 · P2 · Architecture drift.** 4.2 and the Review are each an independent widget engine for a single objective. The takeover brief now prohibits that pattern. This happened before the takeover, so this audit does not change it, but future work should not add a third Domain 4 module.

## 10. Recommended 4.1 refinements

All of these are content-only, inside Domain 4 ownership, unless marked otherwise. Each is scheduled in a phase in §15.

1. F-06: qualify "GCMP-256 / 192-bit" as WPA3-Enterprise only, and close ledger item D3 with a reference.
2. F-14: replace the intro label with a block intro. **Needs D4**, because the fix is either scoped CSS in the shared `css/reading-edit.css` or a fix to the shared `.reading-intro-label`.
3. F-12 / F-13: align the heading scale and topic spacing with 4.2 and the Review, at 20px H3 and 48–64px separation. **Needs D4.**
4. F-15: raise captions and sim notes to 14px and shorten two-line captions. This needs the kit's `figcaption` style, which is inline in my generator, so no shared CSS is needed.
5. F-11: decide the 4.1.1 visible title or scope note (D6).
6. F-03: add the ISC2 supplementary items as a short "เสริม" block where they fit, if D5 approves. Candidates:
   - DNS record types and DNSSEC → 4.1.7
   - DORA → 4.1.4
   - WPS and rogue AP → 4.1.9
   - DNS poisoning → 4.1.10
   - NTP and LDAP(S) → the 4.1.7 port table, with new port rows clearly marked as supplementary
7. After the shared engine exists (D3): convert `d41-subnet-calc` (true computation), `d41-loss-sim`, `d41-ids-ips-sim` and `d41-domain-explorer` into live labs, keeping the static content as the no-JavaScript fallback.

## 11. Recommended 4.3 refinements

1. **F-18 (P1, content-only, do first):**
   - Relabel the four static blocks, for example "SYNTHETIC CASE SET · …" or "PRECOMPUTED STAGES · …".
   - Add the standard line "ชุดกรณีแบบเปิดดู ไม่ใช่ตัวจำลองสด" ("a browse-through case set, not a live simulator").
   - Alternatively, make them live through the shared engine (D3, D7).
2. F-08: remove the duplicated hybrid figure. Keep 4.3.5's comparison figure and make 4.3.4's hybrid entry prose plus a link.
3. F-04 / F-05: align the multi-cloud lock-in qualification and the hybrid/on-premises nuance with the Review's NIST SP 800-145 wording.
4. F-15 / F-12 / F-13 / F-14: same visual alignment as 4.1.
5. F-16: add the missing top hairline on the first service-model row, and re-capture 390/768 to close the reported alignment item.
6. F-03: if D5 approves, add a compact "Cloud security controls & common cloud threats" block and an "Availability / DR (AZ, Region, failover, RTO/RPO)" note, both marked [เสริม]. 4.3.6 is the best home.
7. F-07: re-verify the NAT Gateway zonal/regional facts against current AWS documentation.
8. F-09: once D3 is decided, either reuse the Review's live `d4r-aws-traffic-lab` and `d4r-cloud-responsibility` in 4.3, or move them into the shared engine and use them in both places.

**Reuse feasibility [A].** Routes render one objective at a time, and `mountDomain4Review` looks hosts up by id with `querySelector`. So a host with the same id inside `#obj-4-3` would probably mount without any code change. This is not tested. It would also make the 4.3 lesson depend on a module built for the Review.

## 12. Complete preparation plan for 4.2

4.2 is already implemented (F-02). The plan is therefore one of **verification and alignment**, not authoring.

1. **Source mapping check.**
   - `objective-4-2-transformation.md` cites `D4 sum.md` (Part 2, L169–455) and `Domain 4.md` (L64–170).
   - Cross-check it against `D4 Example.md` §3.1–3.14. The ones to check are §3.8 Firewalls/NGFW, §3.9 ACL and East-West / North-South, and §3.10 VPN/TLS/IPsec (also taught in 4.1).
   - Also check §3.11–3.14 Embedded / ICS / IoT (taught in 4.1.10 and 4.2.1).
   - Record overlaps rather than duplicating them.
2. **Independent academic spot-check** of the 25-item correction register, done by `$educational-content-reviewer` in a fresh context. My own reading is not independent.
3. **Domain consistency.** Agree a single Domain 4 heading scale, intro block and caption size (D4), so that 4.1, 4.2 and 4.3 match.
4. **Architecture.** Leave `reading-network-arch-widgets.js` as is until D3. If the shared engine is approved, migrating it is optional and must not change behaviour (§14).
5. **Human re-acceptance** of 4.2 is the gate. Do not edit 4.2 content before then unless the owner asks.

## 13. Summary & Review preparation

1. **Consistency pass.** The Review was written against the baseline 4.1 and 4.3. Reconcile it with the transformed lessons:
   - multi-cloud lock-in (F-04)
   - hybrid nuance (F-05)
   - WPA3 SAE vs Enterprise 192-bit (F-06)
   - SG/NACL ephemeral-port wording, matching 4.3.6's 1024–65535 example
   - the keyword matrix rows that cite 4.1 and 4.3 terms
   - 4.1 and 4.3 should adopt the Review's qualified wording, not the other way round.
2. **Duplicated practice.** Decide which versions stay, given the static 4.3 blocks and the live Review widgets (F-09).
3. **Cross-links.** Each Review section could link back to the topic anchors that teach it. All anchors exist. **[V]**
4. **Gate.** Human acceptance of the Review is pending. Make no changes to `#domain-4-review` before the owner decides (D1).

## 14. Proposed shared simulator enhancement scope (proposal only — not implemented)

**Goal.** One shared, declarative "reading lab" engine that any objective can use through markup and data, replacing the per-objective modules.

- **Engine.** `js/ui/components/reading-lab-engine.js`, owned by shared infrastructure.
- **Common helpers** consolidated into the engine: `esc`, focus capture and restore, arrowheads, icons, Reset, and stale-result invalidation. These are currently duplicated in 4 modules.
- **Four lab types,** which cover every Domain 4 need found in this audit:

  | Lab type | What it does | Domain 4 uses |
  |---|---|---|
  | `stepper` | Choose a case or step and show its outcome | TCP/UDP loss, IDS/IPS, encapsulation, FaaS event |
  | `rule-evaluator` | Ordered first-match rules over a tuple (src, dst, port, direction, state) | firewall policy, SG vs NACL with return traffic, VLAN ACL, Zero Trust conditions |
  | `calculator` | Bounded inputs fed into pure functions | IPv4 subnet (/0–/32 with the /31 and /32 rules), elasticity, bursting |
  | `reachability` | Nodes, edges, toggles and a compromise source, showing what is reachable | segmentation, micro-segmentation, defense in depth, domain explorer |

- **Data.** Lab specs live in data modules per domain, for example `content/isc2-cc-2026/reading-edit/labs/domain-4.labs.js`, following the existing `reading-domain5-review-data.js` split. Markup only carries `data-re-interactive="<lab-id>"`.
- **Progressive enhancement.** The current static content of each block stays as the no-JavaScript fallback, and the engine replaces it on mount. That keeps today's honest static content valid at every stage.
- **Contract and tests.**
  - A small schema validator runs in `verify-reading-edit-contract.mjs`.
  - The engine gets unit tests for each lab type, including subnet edge cases.
  - The Chrome QA matrices are extended.
- **Out of scope until separately authorized:**
  - migrating `na-*`, `d4r-*`, `ir-*` or `ap-*`
  - any change to persistence or progress
  - any scoring
- **Estimated cost [A]:**
  - engine plus 4 lab types: about 900–1,200 lines
  - Domain 4 specs: about 400 lines
  - tests: about 300 lines

## 15. Prioritized roadmap

| Phase | Work | Owner / approval | Severity covered |
|---|---|---|---|
| 0 | Owner reviews this audit and decides D1–D8 | Human | — |
| 1 | Commit the current 4.1 and 4.3 work (selected files only) | Human authorization (D2) | F-01 |
| 2 | 4.3 label honesty: relabel the four blocks and add disclosures | Agent 01, content-only | F-18 |
| 3 | Academic consistency: F-04, F-05, F-06, F-07, plus the D5 inclusions if approved | Agent 01, content-only. Independent reviewer afterwards | F-03–F-07 |
| 4 | Editorial: F-08 hybrid duplication, F-11 title, F-16 hairline, F-10 quiz rhythm (if wanted) | Agent 01, content-only | P2–P3 |
| 5 | Visual alignment of Domain 4: headings, separation, intro, captions | Needs D4 (shared CSS or Domain-4-scoped CSS) | F-12–F-15 |
| 6 | Shared lab engine, then convert the 4.1 and 4.3 static blocks | Shared infrastructure owner + D3 | F-18 (permanent fix), F-19 |
| 7 | 4.2 and Review consistency and spot-checks, then human acceptance of 4.1, 4.2, 4.3 and the Review | Independent reviewer + Human | F-02 |

After each content phase: rebuild, run the contract and browser verifiers, re-run the 4.1 and 4.3 QA matrices, run an independent review, and update the tracker surgically.

## 16. Dependencies and blockers

- **D2 (commit) blocks safe continuation.** Further edits pile onto uncommitted work in a synced folder.
- Phase 5 depends on the owner choosing a shared-CSS path (D4). Shared CSS is protected.
- Phase 6 depends on authorization from the shared-infrastructure owner (D3). Until then, Domain 4 labs stay static and must be labelled honestly.
- The 4.2 and Review steps depend on the owner's acceptance decision (D1), because the takeover brief did not anticipate that they already exist.
- Not a blocker, but known: the failing site-discovery unit test predates the merge, and `domain-3-closeout-audit.md` is uncommitted work belonging to Agent 03.

## 17. Decisions requiring human approval

| # | Decision | Options | Recommendation |
|---|---|---|---|
| D1 | What happens to the existing 4.2 and Review | (a) review and accept them as delivered, (b) give them to the takeover agent for alignment only, (c) rework them | (a) for acceptance, followed by the alignment-only steps in §12–13 |
| D2 | Commit 4.1 and 4.3 | Commit selected files on `main`, or on a branch | Commit on a branch, excluding Agent 03's file |
| D3 | Shared lab engine | Approve the §14 scope, or keep everything static | Approve the engine and Domain 4 specs. Defer migrating existing modules |
| D4 | Domain 4 visual alignment | (a) scope 4.1 and 4.3 rules like `#obj-4-2`, (b) fix the shared `.reading-intro-label` and heading scale for every domain | (a) now, (b) later as a cross-domain change |
| D5 | ISC2 supplementary ([เสริม]) items | Include all, include selected, or exclude formally | Include selected items in short [เสริม] blocks (§10.6, §11.6) |
| D6 | 4.1.1 visible title | Keep it, retitle it (anchor unchanged), or add a scope note | Add a scope note and keep the title |
| D7 | The four static 4.3 "simulation" blocks | Relabel them now, or wait for the engine | Relabel now (Phase 2) |
| D8 | The duplicated hybrid figure | Remove the one in 4.3.4, or keep both | Remove the 4.3.4 figure |

---

**Domain 4 Takeover Audit — Complete / Implementation Plan — Ready for Human Review / Production Content Changes — Not Started**
