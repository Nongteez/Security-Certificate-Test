# All Five Domains — Real-World Educational Image Integration

Date: 2026-12-07 · Scope: Reading Notes (Edit) D1–D5 · Nothing committed, pushed or deployed.

## 1. Status

| Item | Status |
| - | - |
| All Five Domains — Real-World Educational Image Integration | Complete |
| Image Sources and Licensing | Verified for all 16 images in use, with 3 open items needing a human decision (§6) |
| Responsive and Accessibility Checks | Complete (headless Chrome, 390/768/1440 × light/dark) |
| Human Acceptance | Accepted as is by the owner (2026-12-07). The open items in §6 stay as they are |

## 2. Summary

- **124** numbered topics were reviewed: **9** ADD (one is a replacement), **110** KEEP and **5** SKIP. There was no quota; images were added only where a real object or tool view teaches something the text and SVGs do not.
- **16 images** are now in use on the Edit pages: **11 new** (10 new topics plus 1 replacement) and 5 existing images kept and re-verified, with their attribution upgraded to one format.
- New/replacement assets total **784.4 KB**; all images in use total **1410.2 KB**. All are stored locally under `assets/images/reading/domain-N/` and registered in the production allowlist.
- All sources are Wikimedia Commons files, verified through the Commons API (creator, licence, licence URL) and the file page. Unmodified files were confirmed by SHA-1.
  - No AI images, no search-engine sources, no watermarks, and no PII.
  - The Wireshark capture shows only private RFC 1918 addresses.
  - The NIST PIV photo was blurred by NIST itself.

## 3. Images per domain and purpose

| ID | Domain · Topic | Status | Purpose | Asset | Size |
| - | - | - | - | - | - |
| d1-yubikey | D1 · 1.1.4 Authentication factors / MFA | existing | Real hardware security key illustrating "Something You Have" | `assets/images/reading/yubikey-5-nfc-token.png` | 49.2 KB |
| d1-biometric | D1 · 1.1.4 Authentication factors / MFA | existing | Real hand-geometry reader illustrating "Something You Are" | `assets/images/reading/datacenter-biometric-scanner.jpg` | 26.4 KB |
| d1-turnstile | D1 · 1.4.1 Security control categories (physical, Preventive / Detective) | existing | Real optical turnstiles showing a physical preventive control | `assets/images/reading/optical-access-turnstiles.jpg` | 200.5 KB |
| d1-cctv-sign | D1 · 1.4.3 Overlapping control functions (CCTV) | new | Real camera + warning sign showing one physical control serving Deterrent and Detective functions | `assets/images/reading/domain-1/cctv-dome-camera-with-warning-sign.jpg` | 165.2 KB |
| d2-phishing-email | D2 · 2.3.5 Social engineering techniques (channels) | new | Authentic phishing-email sample (fictional bank) for spotting red flags | `assets/images/reading/domain-2/phishing-email-sample-trustedbank.png` | 10.5 KB |
| d3-piv | D3 · 3.1.3 Identity provisioning (smart card credential) | replaced | Real PIV card photo showing the smart-card chip (Something You Have) | `assets/images/reading/domain-3/piv-card-smart-chip-nist.jpg` | 42.4 KB |
| d4-rj45 | D4 · 4.1.2 Physical media: copper vs fiber | new | Real RJ45 connector (8 contacts) to contrast copper twisted-pair with fiber connectors | `assets/images/reading/domain-4/rj45-patch-cable-connector.jpg` | 43.6 KB |
| d4-fiber | D4 · 4.1.2 Physical media: copper vs fiber | existing | Real LC and SC fiber connectors | `assets/images/reading/fiber-optic-connectors.jpg` | 181.0 KB |
| d4-wireshark | D4 · 4.1.3 OSI / TCP-IP models | new | Real Wireshark capture showing one DNS packet decoded layer by layer | `assets/images/reading/domain-4/wireshark-dns-packet-layers.png` | 34.6 KB |
| d4-rack | D4 · 4.1.8 Network devices | new | Real rack with patch panels, switches and router | `assets/images/reading/domain-4/rack-switches-patch-panels-router.jpg` | 111.0 KB |
| d4-firewall | D4 · 4.1.8 Network devices | new | Real firewall appliance front panel with labelled WAN and LAN ports | `assets/images/reading/domain-4/firewall-appliance-wan-lan-ports.jpg` | 38.1 KB |
| d4-ap | D4 · 4.1.9 Wireless networks | new | Real ceiling-mounted enterprise wireless access point | `assets/images/reading/domain-4/ceiling-wireless-access-point.jpg` | 52.6 KB |
| d4-plc | D4 · 4.1.10 IoT / OT | new | Real field PLC control panel (OT) with industrial Ethernet switch | `assets/images/reading/domain-4/ot-plc-control-panel.jpg` | 129.0 KB |
| d5-hdd | D5 · 5.1.4 Media sanitization (Destroy) | existing | Real physically destroyed hard drive | `assets/images/reading/physically-destroyed-hard-drive.jpg` | 168.6 KB |
| d5-tpm | D5 · 5.1.8 TPM vs HSM | new | Real discrete TPM module on a motherboard header | `assets/images/reading/domain-5/tpm-module-on-motherboard.jpg` | 130.6 KB |
| d5-hsm | D5 · 5.1.8 TPM vs HSM | new | Real network-attached HSM appliance (1U) | `assets/images/reading/domain-5/network-hsm-appliance.jpg` | 26.8 KB |

## 4. Placement decisions

Every figure follows the explanation it illustrates, or closes the concept. None is a hero image at the top of a topic, and none sits inside a quiz or between a question and its answer. Captions explain the picture; they never answer a following Knowledge Check.

- **D1 1.4.3:** directly after the `cctv-overlap` diagram, before "เทียบหมวดหมู่กับหน้าที่".
- **D2 2.3.5:** after the B channel list (Email/Vishing/Smishing), before C Pretexting.
- **D3 3.1.3:** same slot as the old GAO figure ("Smart Card เป็น Credential ประเภทหนึ่ง").
- **D4 4.1.2:** the copper/fiber pair replaces the single fiber figure after the copper-vs-fiber side-by-side.
- **D4 4.1.3:** Wireshark goes after the ARP note that follows the OSI↔TCP/IP table, before "ทำไมต้องรู้ทั้งสองแบบจำลอง".
- **D4 4.1.8:** the rack goes after the device rows and MAC-flooding aside, before the Firewall heading. The firewall appliance closes the firewall concept, before IDS vs. IPS.
- **D4 4.1.9:** the access point goes after the 2.4/5 GHz rows, before the standards timeline.
- **D4 4.1.10:** the PLC panel goes after the OT/ICS/PLC/HMI rows, before the Purdue Model.
- **D5 5.1.8:** the TPM/HSM pair closes the comparison (after the summary), before the selection check. Its captions describe form factor, not the quiz scenarios.

**Figure pattern.**
- Each figure is `<figure class="reading-figure is-photo|is-screenshot" data-real-image>` with an image wrap, then a `<figcaption>`.
- Titles are `<p class="reading-figure-title">`, so the heading outline does not change.
- The caption holds the Thai teaching text with English terms, followed by `<p class="reading-attribution">`.
- Pairs use the existing `.reading-figure-grid`.

**Attribution format, the same on every page:**
- ภาพ: [original Commons title → file page] โดย creator (Wikimedia Commons) · [licence + version → licence deed] · modification note.
- Public-domain items say "สาธารณสมบัติ (Public domain)".

## 5. Source / licence manifest

The full manifest has every field: domain, objective, topic, purpose, local path, original title, creator, source URL, licence, licence URL, access date, modifications, dimensions and file size.
- `docs/plans/isc2-cc-2026/reading-edit/real-world-image-manifest.json` (machine-readable)
- `docs/plans/isc2-cc-2026/reading-edit/real-world-image-manifest.md`

| Asset | Creator | Licence | Modification |
| - | - | - | - |
| [File:YubiKey 5 NFC.png](https://commons.wikimedia.org/wiki/File:YubiKey_5_NFC.png) | FelixLadd | CC BY-SA 4.0 | Unmodified (byte-identical to the Commons original) |
| [File:Physical security access control with a fingerprint scanner.jpg](https://commons.wikimedia.org/wiki/File:Physical_security_access_control_with_a_fingerprint_scanner.jpg) | Lgate74 | CC BY 3.0 | Unmodified (byte-identical to the Commons original) |
| [File:Drop Arm Optical Turnstiles.jpg](https://commons.wikimedia.org/wiki/File:Drop_Arm_Optical_Turnstiles.jpg) | Fabtron | CC BY-SA 4.0 | Resized and re-encoded as JPEG; no content change |
| [File:Vandal dome-style security camera next to signage on exterior of Target store.jpg](https://commons.wikimedia.org/wiki/File:Vandal_dome-style_security_camera_next_to_signage_on_exterior_of_Target_store.jpg) | Myotus | CC BY-SA 4.0 | Resized and re-encoded as JPEG; no content change |
| [File:PhishingTrustedBank.png](https://commons.wikimedia.org/wiki/File:PhishingTrustedBank.png) | Andrew Levine | Public domain | Unmodified (byte-identical to the Commons original) |
| [File:PIV card (5940484419).jpg](https://commons.wikimedia.org/wiki/File:PIV_card_(5940484419).jpg) | K. Talbott / National Institute of Standards and Technology | Public domain | Resized and re-encoded as JPEG; no content change |
| [File:Patch cable with RJ45 connector.jpg](https://commons.wikimedia.org/wiki/File:Patch_cable_with_RJ45_connector.jpg) | www.heimnetzwerke.net | CC BY 4.0 | Cropped to the connector and resized |
| [File:Lc-sc-fiber-connectors.jpg](https://commons.wikimedia.org/wiki/File:Lc-sc-fiber-connectors.jpg) | Poil | CC BY-SA 3.0 | Unmodified (byte-identical to the Commons original) |
| [File:Wireshark Network Analyzer Screen.png](https://commons.wikimedia.org/wiki/File:Wireshark_Network_Analyzer_Screen.png) | Laurachappell | CC BY-SA 4.0 | Cropped to the packet-list row and protocol tree; no other change |
| [File:19-inch rackmount Ethernet switches and patch panels.jpg](https://commons.wikimedia.org/wiki/File:19-inch_rackmount_Ethernet_switches_and_patch_panels.jpg) | Dsimic | CC BY-SA 4.0 | Resized and re-encoded as JPEG; no content change |
| [File:Netgear ProSafe Dual WAN VPN Gigabit Firewall FVS336G front.jpeg](https://commons.wikimedia.org/wiki/File:Netgear_ProSafe_Dual_WAN_VPN_Gigabit_Firewall_FVS336G_front.jpeg) | Zuzu | CC BY-SA 3.0 | Resized and re-encoded as JPEG; no content change |
| [File:Access Point UniFi.jpg](https://commons.wikimedia.org/wiki/File:Access_Point_UniFi.jpg) | Sabbo91 | CC BY-SA 4.0 | Unmodified (byte-identical to the Commons original) |
| [File:PLC Control Panel.jpg](https://commons.wikimedia.org/wiki/File:PLC_Control_Panel.jpg) | sirdle | CC BY-SA 2.0 | Resized and re-encoded as JPEG; no content change |
| [File:Destroyed Hard Drive.jpg](https://commons.wikimedia.org/wiki/File:Destroyed_Hard_Drive.jpg) | IT Liquidators | CC BY-SA 3.0 | Resized and re-encoded as JPEG; no content change |
| [File:TPM Asus.jpg](https://commons.wikimedia.org/wiki/File:TPM_Asus.jpg) | FxJ | Public domain | Re-encoded as JPEG at original dimensions; no content change |
| [File:Luna SA Hardware Security Module.jpg](https://commons.wikimedia.org/wiki/File:Luna_SA_Hardware_Security_Module.jpg) | HelmSE1 | CC BY-SA 3.0 | Resized and re-encoded as JPEG; no content change |

## 6. Limitations and unresolved licensing

1. **YubiKey 5 NFC and the hand-geometry reader (existing, D1 1.1.4).** Both are tagged "own work" on Commons but look like manufacturer product shots. The page credits match Commons, but provenance beyond Commons was not established. A human should decide whether to keep, replace or remove them. The hand reader's Commons title says "fingerprint scanner"; the page now labels it correctly.
2. **GAO PIV figure on the protected original page.** `content/isc2-cc-2026/reading/domain-3.md` still uses `piv-smart-card-features.jpg`, which prints "Art Explosion, all rights reserved (seal)". This task may not modify that page; the owner should decide.
3. **Wazuh SIEM screenshot.** Not used: GPLv2 tag, unclear ownership of the screenshot.
4. **Stray file.** `assets/images/reading/tpm-chip-motherboard.jpg` is an HTML document, not an image. It is unreferenced and not shipped; recommend deleting after review.
5. **No suitable licensed image found** for a degausser, mantrap/access vestibule, SCADA HMI or badge reader.
6. **Mobile legibility of the Wireshark crop.** At 390px it scrolls horizontally inside a focusable region (min-width 720px) instead of shrinking illegibly. The caption carries the full layer mapping in text, and a full-size link is provided.
7. **Browser coverage.** Verification used headless Chrome via CDP device emulation. Real Safari/Firefox and screen-reader testing were not performed.

## 7. Accessibility and responsive checks

Run: `imgcheck` (headless Chrome, CDP device-metrics emulation, DPR 1). Every image-bearing objective was rendered at 390/768/1440 px × light/dark. It recorded **96** figure-states over **16** unique images (per domain: D1 4, D2 1, D3 1, D4 7, D5 3). Raw data and screenshots are in `artifacts/reading-edit/real-world-images/browser/`.

- **Loading.** Every image loaded (`complete`, `naturalWidth > 0`). There were no 404s on image requests and no broken images on any page. All are `loading="lazy"` and `decoding="async"`, with explicit `width`/`height` equal to the file dimensions.
- **Aspect ratio and size.** Rendered ratios match the natural ratio. No image is upscaled beyond its natural width.
  - The YubiKey keeps its original 450×300 display hint, at the same ratio.
  - The Wireshark ratio delta of 0.06 comes from its 1px border; it is not distortion.
- **Overflow.** No figure overflowed and there was no page-level horizontal overflow at any width. The only horizontal scroll is the Wireshark region, by design.
- **Links.** Every figure has a source link equal to the manifest source URL and, except for public-domain items, a licence link equal to the manifest licence URL. The creator name is visible. All links are focusable `<a href>` with a visible `:focus-visible` outline.
- **Alt text.** Alt text is descriptive Thai with English terms, describes what the image actually shows, and is checked against the image.
- **Wireshark region.** It has `tabindex="0"`, `role="region"` and an `aria-label`, and shows an outline on focus.
- **Placement.** No figure is inside `[data-reading-quiz]` or `[data-review-question]`.
- **Console.** No console errors or exceptions on any page.
- **Layout shift (CLS).**
  - Problem: an attribution run showed the image figures shifting their own captions on load. The existing rule `.reading-figure-img{width:auto;height:auto}` overrides the HTML size hints, so lazy images had no reserved box.
  - Fix: each image now carries `style="--w;--h"`, and a scoped rule sets `aspect-ratio` and a capped width (`--fig-max-h` 340px, or 220px in grids). This reserves the exact box. The re-check confirmed it does not crop.
  - Result after the fix: max page CLS 0.2035. Remaining shifts come from SPA route rendering and font swap, which existed before this work.
- **Caption typography.** An article-wide `p` font shorthand had inflated the attribution to body size. Caption title, description and attribution now have scoped compact styles: 1rem bold, 0.95rem, and 0.78rem muted.

**Screenshots** (per figure at 390 light, 390 dark, 768 dark, 1440 light and 1440 dark): `artifacts/reading-edit/real-world-images/browser/d<N>_<asset>_<width>_<theme>.png`.

## 8. Build and regression

| Check | Result |
| - | - |
| `build-production.mjs` | PASS. All 11 new assets are present in `dist/assets/images/reading/domain-{1,2,3,4,5}/`; the stray HTML file is not shipped |
| Source = `dist/` (CSS, domain-1…5.md, all new assets) | Equal: `css/reading-edit.css`, `domain-1…5.md` and all 11 new assets are byte-identical in `dist/` |
| `verify-reading-edit-contract.mjs` | PASS |
| `verify-reading-edit-browser.mjs --dist --domain=1…5` | PASS ×5 |
| `verify-reading-navigation.mjs` / `verify-reading-persistence.mjs` (saved progress) | PASS / PASS |
| `verify-reading-notes-domain2/3/5.mjs` | PASS |
| Generator parity 4.1 / 4.3 | PASS / PASS |
| QA 4.1 (160 topic/theme/width states, 20 disclosures, 11 quizzes, 8 simulators, reload) / QA 4.3 | PASS / PASS |
| Unit `node --test tools/*.test.mjs` | 24/25. The footer test fails, as on the baseline before this work |
| Final re-run after the last two fixes (D5 hard-drive wrapper, PLC alt) | Rebuild PASS; image check 96 states 0 problems; dist-equal; contract, browser `--dist` D4/D5, D5 notes, parity 4.1/4.3: PASS |

Diagrams, simulators, tables, quizzes, navigation and saved progress are covered by the verifiers above, and all passed.

## 9. Independent review

A separate read-only reviewer ran `educational-content-reviewer`. Reports are in `artifacts/reading-edit/real-world-images/review/`.

- **Review 1: NEEDS REVISION.**
  - P1-1: the "fingerprint" photo was a hand-geometry reader.
  - P1-2: the GAO PIV figure carried an "all rights reserved" seal notice.
  - P2s: the PIV caption said "gold pad" on a greyscale drawing; the fiber "ferrule" was really dust caps; YubiKey/reader provenance; the phishing caption said "try first" and then listed the answers.
  - Plus P3 nits.
  - All 16 Commons files were checked live: creator and licence match.
- **Fixes:** all P1/P2 content items and most P3s were fixed. The PIV image was replaced by the NIST public-domain photo. The provenance item was recorded for a human decision.
- **Re-check 1: PASS WITH NOTES.**
  - Both P1s and all content P2s are fixed. The CLS rule crops nothing.
  - P2-B (D5 hard-drive figure clipped by its old inline 16:9 wrapper, pre-existing): fixed after the re-check and confirmed in the final browser run.
  - P3 PLC alt "ต่ออยู่" → "วางอยู่": fixed.
  - Still open: P2-A (protected original page) and P2-C (provenance decision), see §6.
  - P3s left as-is: no licence link for public-domain credits, since none exists; `h5` titles on two older figures, which are pre-existing and unchanged; the stray file.

## 10. Changed-file manifest (this task)

- **Content:**
  - `content/isc2-cc-2026/reading-edit/domain-1.md`: CCTV figure; YubiKey/hand-reader/turnstile attribution and alt; ratio vars.
  - `domain-2.md`: phishing figure.
  - `domain-3.md`: PIV figure replaced.
  - `domain-4.md`: generated 4.1 slice.
  - `domain-5.md`: TPM/HSM pair; hard-drive credit fix, wrapper and alt.
- **Generator:**
  - `tools/obj-4-1/real-images.mjs` (new).
  - `tools/obj-4-1/topics-1-3.mjs` and `topics-8-10.mjs`: imports and placements.
- **Styles:** `css/reading-edit.css`, the "Real-world educational images" block: photo/screenshot modifiers, caption typography, link focus, layout-shift reservation.
- **Build allowlist:** `tools/production-runtime.mjs`, 11 new asset paths.
- **Assets (new):**
  - `assets/images/reading/domain-1/cctv-dome-camera-with-warning-sign.jpg`
  - `domain-2/phishing-email-sample-trustedbank.png`
  - `domain-3/piv-card-smart-chip-nist.jpg`
  - `domain-4/{rj45-patch-cable-connector.jpg, wireshark-dns-packet-layers.png, rack-switches-patch-panels-router.jpg, firewall-appliance-wan-lan-ports.jpg, ceiling-wireless-access-point.jpg, ot-plc-control-panel.jpg}`
  - `domain-5/{tpm-module-on-motherboard.jpg, network-hsm-appliance.jpg}`
- **Docs:**
  - this report;
  - `real-world-image-manifest.json` / `.md`;
  - a tracker note in `implementation-tracker.md`.
- **Evidence:** `artifacts/reading-edit/real-world-images/{browser,review}/`.
- **Not touched:** ISC2 sources, the original Reading pages, Learning Slides, Vocabulary, Flashcards, Standalone Quiz, question banks, progress schemas, `domain-3-closeout-audit.md`.

## 11. Topic classification (ADD / KEEP / SKIP)

| Domain | Topic | Decision | Reason |
| - | - | - | - |
| D1 | 1.1.1 Core Security Concepts & Assets | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.1.2 The CIA Triad — Confidentiality, Integrity, Availability | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.1.3 Identification & Authentication (AAA) | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.1.4 Multi-Factor Authentication (MFA) | KEEP (existing images) | YubiKey and hand-geometry reader already illustrate Have / Are. Attribution upgraded; the reader was relabelled from "fingerprint" to hand geometry. |
| D1 | 1.1.5 Authorization & Accounting | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.1.6 Non-repudiation, Privacy & Data Protection | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.1.7 Zero Trust & Defense in Depth | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.2.1 Risk Definition & Core Components | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.2.2 Quantitative Risk Analysis & Formulas | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.2.3 Risk Management Lifecycle | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.2.4 Risk Treatment | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.2.5 Inherent Risk, Residual Risk, Risk Appetite & Tolerance | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.3.1 Security Governance Fundamentals | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.3.2 Laws and Regulations | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.3.3 Security Frameworks | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.3.4 Security Document Hierarchy | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.3.5 Governance, Risk, and Compliance (GRC) | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.4.1 Security Control Categories | KEEP (existing image) | Optical turnstile photo already shows a physical Preventive/Detective control. Attribution upgraded. |
| D1 | 1.4.2 Security Control Types / Functions | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.4.3 Contextual & Overlapping Controls | ADD | CCTV dome camera + "Security Cameras in Use" sign: one physical control with Deterrent and Detective functions, placed after the cctv-overlap diagram. |
| D1 | 1.5.1 Professional Code of Conduct & Authority Boundaries | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.5.2 Due Care vs. Due Diligence | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.5.3 ISC2 Code of Ethics (The 4 Canons) | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D1 | 1.5.4 Concept Distinctions, Scenarios & Quick Review | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.1.1 GRC Foundations | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.1.2 The Purpose of GRC | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.1.3 The Importance of GRC | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.1.4 GRC Frameworks and Standards | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.1.5 Centralized GRC Tools and Platforms | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.1.6 The Risk Register & Risk Tracking | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.2.1 Business Continuity (BC) Foundations | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.2.2 The Business Continuity Plan (BCP) | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.2.3 Business Impact Analysis (BIA) | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.2.4 Disaster Recovery (DR) & IT Scope | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.2.5 BC vs. DR | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.2.6 RTO and RPO Recovery Metrics | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.2.7 DRP, Backup & Recovery Sites | SKIP | Tape library or recovery-site photos would be decorative; the RTO/RPO and site tables carry the concept. |
| D2 | 2.2.8 DR Testing, Exercises & Drills | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.3.1 Security Culture as Shared Responsibility | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.3.2 Security Leadership & Accountability | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.3.3 Security Awareness Programs | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.3.4 Social Engineering & Psychology | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.3.5 Common Social Engineering Techniques | ADD | Authentic public-domain phishing email (fictional bank) with five red flags in the caption, placed after the channel list (B), before Pretexting (C). |
| D2 | 2.3.6 Password Protection & Modern Authentication | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.4.1 Rationale for Security Measurement | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.4.2 Security Metrics Characteristics | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.4.3 Incident Response Metrics | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.4.4 Key Performance (KPI) vs. Risk (KRI) Indicators | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.4.5 Security Dashboards | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.4.6 Security Scorecards | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.4.7 Cybersecurity Reports | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D2 | 2.4.8 The 6-Part Measurement Memory Aid | KEEP | Conceptual or governance topic; existing SVGs, tables and checks carry it, and a photo would be decorative. |
| D3 | 3.1.1 IAM Overview & The JML Lifecycle | KEEP | Process or model topic; existing diagrams and simulators carry it, and a photo would be decorative. |
| D3 | 3.1.2 Roles Definition & Permission Alignment | KEEP | Process or model topic; existing diagrams and simulators carry it, and a photo would be decorative. |
| D3 | 3.1.3 Identity Provisioning | ADD (replacement) | The GAO PIV drawing carried an embedded "all rights reserved" seal notice, so it was replaced by NIST's public-domain PIV card photo with the chip visible and the cardholder details blurred. |
| D3 | 3.1.4 Access Review & 6 Core Audit Findings | KEEP | Process or model topic; existing diagrams and simulators carry it, and a photo would be decorative. |
| D3 | 3.1.5 Deprovisioning | KEEP | Process or model topic; existing diagrams and simulators carry it, and a photo would be decorative. |
| D3 | 3.1.6 IAM Management Frameworks | KEEP | Process or model topic; existing diagrams and simulators carry it, and a photo would be decorative. |
| D3 | 3.1.7 IAM Technology Stack | KEEP | Process or model topic; existing diagrams and simulators carry it, and a photo would be decorative. |
| D3 | 3.1.8 Principle of Least Privilege (PoLP) | KEEP | Process or model topic; existing diagrams and simulators carry it, and a photo would be decorative. |
| D3 | 3.2.1 Logical vs. Physical Access Controls | SKIP | A badge-reader photo would help, but no candidate had a clear licence plus a clear view of the concept. |
| D3 | 3.2.2 Segregation of Duties (SoD) | KEEP | Process or model topic; existing diagrams and simulators carry it, and a photo would be decorative. |
| D3 | 3.2.3 Least Privilege, SoD และ Need-to-Know | KEEP | Process or model topic; existing diagrams and simulators carry it, and a photo would be decorative. |
| D3 | 3.2.4 Discretionary Access Control (DAC) | KEEP | Process or model topic; existing diagrams and simulators carry it, and a photo would be decorative. |
| D3 | 3.2.5 Mandatory Access Control (MAC) | KEEP | Process or model topic; existing diagrams and simulators carry it, and a photo would be decorative. |
| D3 | 3.2.6 Role-Based Access Control (RBAC) | KEEP | Process or model topic; existing diagrams and simulators carry it, and a photo would be decorative. |
| D3 | 3.2.7 Attribute-Based Access Control (ABAC) | KEEP | Process or model topic; existing diagrams and simulators carry it, and a photo would be decorative. |
| D3 | 3.2.8 Access Control Models Comparison | KEEP | Process or model topic; existing diagrams and simulators carry it, and a photo would be decorative. |
| D4 | 4.1.1 Network Fundamentals & Topologies | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D4 | 4.1.2 OSI 7-Layer Reference Model | ADD | Copper RJ45 next to the existing LC/SC fiber photo, in a pair, so the copper-vs-fiber comparison has both media. Fiber attribution upgraded and alt text corrected (dust caps). |
| D4 | 4.1.3 TCP/IP 4-Layer Architecture Mapping | ADD | Cropped real Wireshark capture: one DNS packet decoded Ethernet II → IPv4 → UDP 53 → DNS, mapped to TCP/IP layers in the caption. |
| D4 | 4.1.4 IPv4 Addressing, Subnetting, Classes & NAT | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D4 | 4.1.5 IPv6 Architecture, SLAAC & Dual-Stack | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D4 | 4.1.6 Transport Layer Protocols (TCP vs. UDP) | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D4 | 4.1.7 Network Ports, Multiplexing & Core Services | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D4 | 4.1.8 Network Devices & Security Filtering | ADD | Rack with patch panels, switches and a router, plus a firewall appliance with labelled WAN/LAN ports (trust boundary). |
| D4 | 4.1.9 Wireless Security | ADD | Ceiling-mounted enterprise access point; the caption ties radio coverage beyond walls to the need for encryption/authentication. |
| D4 | 4.1.10 Network Threats, Embedded Systems & IoT Security | ADD | Field PLC control panel with an industrial Ethernet switch; the caption explains why networked PLCs need OT/IT segmentation. A SCADA HMI image was skipped (no licensed candidate). |
| D4 | 4.2.1 Network Segmentation & Blast Radius Reduction | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D4 | 4.2.2 Firewall Security Zones & Trust Boundaries | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D4 | 4.2.3 Demilitarized Zone (DMZ) Architecture | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D4 | 4.2.4 Virtual Local Area Networks (VLANs) & Routing | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D4 | 4.2.5 Micro-Segmentation & East-West Traffic Control | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D4 | 4.2.6 Defense in Depth Layered Strategy | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D4 | 4.2.7 Zero Trust Architecture (ZTA) in Networking | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D4 | 4.3.1 Cloud Computing Foundations & 5 Characteristics | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D4 | 4.3.2 Cloud Service Models (IaaS, PaaS, SaaS, FaaS) | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D4 | 4.3.3 The Shared Responsibility Model | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D4 | 4.3.4 Cloud Deployment Models | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D4 | 4.3.5 Critical Deployment Distinction | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D4 | 4.3.6 Cloud Network Architecture & Security Controls | KEEP | Architecture or protocol concept; existing SVG topology, tables and simulators carry it. |
| D5 | 5.1.1 Data Handling, Governance & Classification | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.1.2 Data Labeling & Metadata Tagging | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.1.3 Data Masking & Obfuscation | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.1.4 Data Sanitization & NIST SP 800-88 | KEEP (existing image) | Destroyed-hard-drive photo kept. Its credit was wrong ("Raysonho / CC0") and is corrected to IT Liquidators, CC BY-SA 3.0. The wrapper was fixed so the image is not clipped. A degausser image was skipped (no suitable licensed candidate). |
| D5 | 5.1.5 Data States & Protection Controls | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.1.6 Cryptography Foundations | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.1.7 Hashing, Integrity & Digital Signatures | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.1.8 Hardware Security | ADD | Discrete TPM 1.2 module on a motherboard header next to a 1U network HSM appliance, illustrating platform vs. service key boundary form factors. |
| D5 | 5.2.1 Logging, Telemetry & Audit Trails | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.2.2 Security Monitoring, SIEM & Telemetry Correlation | SKIP | SOC-room photos are decorative; the only SIEM screenshot found (Wazuh) has an unclear licence basis and needs a human decision. |
| D5 | 5.2.3 Endpoint Detection & Response (EDR) and Antivirus | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.2.4 Data Loss Prevention (DLP) Across Environments | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.2.5 Network Monitoring & Protocol Traps | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.2.6 Alert Triage & Risk Matrix Prioritization | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.2.7 Threat Actors & Motivations | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.2.8 Cyber Threat Intelligence (CTI) & Indicators of Compromise | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.2.9 MITRE ATT&CK Framework | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.3.1 Incident Response Goals & Terminology | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.3.2 Incident Response Plan (IRP) & Roles | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.3.3 The 6-Phase Incident Response Lifecycle | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.3.4 Evidence Handling, Chain of Custody & Forensic Readiness | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.3.5 Incident Response Exercises | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.4.1 Asset Lifecycle Management (ALM) | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.4.2 End of Life (EOL) / End of Support (EOS) Risks & Compensating Controls | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.4.3 Configuration Management, Baselines & Drift | SKIP (licensing) | The Wazuh SCA screenshot would fit baselines, but its ownership/licence basis is not established. |
| D5 | 5.4.4 The 5-Step Patch Management Process | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.4.5 The 7-Step Change Management Process & CAB | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.5.1 Security Assessment Strategies & Teaming | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.5.2 Vulnerability Assessment vs. Penetration Testing | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.5.3 Application Security Testing · SAST vs. DAST | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.5.4 Threat Modeling in Secure System Design & STRIDE | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
| D5 | 5.5.5 Physical Penetration Testing & Facility Controls | SKIP | A mantrap/access-vestibule photo would help, but no candidate had a clear licence and a clear view. |
| D5 | 5.5.6 Social Engineering Testing & Awareness | KEEP | Process, analysis or framework topic; existing SVGs, tables and simulators carry it, and a photo would be decorative. |
