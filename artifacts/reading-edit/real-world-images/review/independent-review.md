# Independent Review — Real-World Educational Images (Reading Notes · Edit)

Reviewer: independent, read-only (did not author the change). Date: 2026-12-07.
Scope: 16 figures listed in `docs/plans/isc2-cc-2026/reading-edit/real-world-image-manifest.md` across `content/isc2-cc-2026/reading-edit/domain-1.md` to `domain-5.md`, the D4 generator `tools/obj-4-1/real-images.mjs`, the CSS block "Real-world educational images" in `css/reading-edit.css` (L4781–4845), and the production allowlist in `tools/production-runtime.mjs`.

## Method and evidence

- Every image file was opened and compared with its alt text and caption.
- Licensing: all 16 Commons files were checked through the live Commons API (`prop=imageinfo&iiprop=extmetadata`). That covers more than the requested sample of six and includes Wireshark, PLC, fiber, the hard drive, phishing and TPM.
- Placement: checked against neighbouring headings and every nearby `data-reading-quiz` block.
- Generator parity: distinctive strings from `tools/obj-4-1/real-images.mjs` appear exactly once in `domain-4.md`.
- Allowlist: all 10 new files are in `tools/production-runtime.mjs` `staticPaths`.
- **Limitations:** I ran no live Chrome rendering, theme, zoom or reflow checks and no screen-reader test. The source-only accessibility findings below are marked as such. The working tree also contains many changes unrelated to images, for example quiz options reordered in domain-5 and about 2,900 changed lines in domain-4. I reviewed only the image-related changes.

## Licence verification (live Commons, 2026-12-07)

| # | File | Creator on page | Commons Artist | Licence on page | Commons licence | Modification note | Result |
|---|---|---|---|---|---|---|---|
| 1 | YubiKey_5_NFC.png | FelixLadd | FelixLadd ("Own work") | CC BY-SA 4.0 | CC BY-SA 4.0 | ไม่ได้ดัดแปลง | Match (provenance risk, see P2-3) |
| 2 | Physical_security_access_control_with_a_fingerprint_scanner.jpg | Lgate74 | Lgate74 ("Own work") | CC BY 3.0 | CC BY 3.0 | ไม่ได้ดัดแปลง | Match (content/provenance issue, see P1-1) |
| 3 | Drop_Arm_Optical_Turnstiles.jpg | Fabtron | Fabtron | CC BY-SA 4.0 | CC BY-SA 4.0 | ย่อขนาดภาพ | Match |
| 4 | Vandal_dome-style_security_camera…Target_store.jpg | Myotus | Myotus | CC BY-SA 4.0 | CC BY-SA 4.0 | ย่อขนาดภาพ | Match |
| 5 | PhishingTrustedBank.png | Andrew Levine | Andrew Levine | Public domain | Public domain | ไม่ได้ดัดแปลง | Match |
| 6 | Figure_1_A_PIV_Card…(6210840871).jpg | U.S. GAO (GAO-11-751) | U.S. GAO | Public domain | Public domain | ไม่ได้ดัดแปลง | Metadata matches; **embedded third-party rights notice, see P1-2** |
| 7 | Patch_cable_with_RJ45_connector.jpg | www.heimnetzwerke.net | www.heimnetzwerke.net | CC BY 4.0 | CC BY 4.0 | ครอปเฉพาะหัวต่อและย่อขนาด | Match |
| 8 | Lc-sc-fiber-connectors.jpg | Poil | (empty; uploader Poil~commonswiki) | CC BY-SA 3.0 | CC BY-SA 3.0 | ไม่ได้ดัดแปลง | Match (creator taken from the uploader, as the manifest notes) |
| 9 | Wireshark_Network_Analyzer_Screen.png | Laurachappell | Laurachappell | CC BY-SA 4.0 | CC BY-SA 4.0 | ครอปเฉพาะแถวแพ็กเก็ตและรายการชั้นโปรโตคอล | Match |
| 10 | 19-inch_rackmount_Ethernet_switches_and_patch_panels.jpg | Dsimic | Dsimic | CC BY-SA 4.0 | CC BY-SA 4.0 | ย่อขนาดภาพ | Match |
| 11 | Netgear_ProSafe…FVS336G_front.jpeg | Zuzu | Zuzu | CC BY-SA 3.0 | CC BY-SA 3.0 | ย่อขนาดภาพ | Match |
| 12 | Access_Point_UniFi.jpg | Sabbo91 | Sabbo91 | CC BY-SA 4.0 | CC BY-SA 4.0 | ไม่ได้ดัดแปลง | Match |
| 13 | PLC_Control_Panel.jpg | sirdle | sirdle (Flickr) | CC BY-SA 2.0 | CC BY-SA 2.0 | ย่อขนาดภาพ | Match |
| 14 | Destroyed_Hard_Drive.jpg | IT Liquidators | IT Liquidators | CC BY-SA 3.0 | CC BY-SA 3.0 | ย่อขนาดภาพ | Match. The old "Raysonho / CC0" credit was wrong, and the correction is verified. |
| 15 | TPM_Asus.jpg | FxJ | FxJ | Public domain | Public domain | บีบอัดไฟล์ใหม่ ไม่ได้แก้เนื้อหาภาพ | Match |
| 16 | Luna_SA_Hardware_Security_Module.jpg | HelmSE1 | HelmSE1 | CC BY-SA 3.0 | CC BY-SA 3.0 | ย่อขนาดภาพ | Match |

Page attribution, the manifest and Commons agree for all 16 files. Every figure has a title link to the file page, the creator, the licence with its version, a licence link (except public-domain files, see P3-1) and a modification disclosure. No hotlinks were found: all images are served locally.

## Findings

### P0 — none

### P1 — must fix

**P1-1 · The "biometric fingerprint scanner" is a hand-geometry reader.**
`content/isc2-cc-2026/reading-edit/domain-1.md:327` (alt), `:332` (title "Biometric Access Control Scanner") and `:334` (caption "เครื่องสแกนลายนิ้วมือ…").
- The image shows a hand-geometry terminal in the HandKey style: a keypad, an LCD, and a flat platen with finger-guide pegs where the whole hand is placed. It is not a fingerprint sensor.
- The Commons title and description call it a "fingerprint scanner", but the photograph does not support that.
- The "Something You Are" classification is still correct, so this does not change the exam answer. It is still a direct caption/alt-vs-image mismatch.
- The studio-style product shot (281×425, plain grey background) also makes the "Own work … Macquarie Telecom data center" claim doubtful (see P2-3).
- **Fix:** change the alt text and caption to "Hand geometry reader (เครื่องอ่านรูปทรงมือ)". Keep the Commons file title in the attribution and add a short note that the Commons title says "fingerprint". Record the discrepancy in the manifest. Better: replace the image with a verified photo of a fingerprint reader, or keep it and teach it explicitly as hand geometry.

**P1-2 · The PIV card figure carries a visible "all rights reserved" notice for part of the artwork.**
`content/isc2-cc-2026/reading-edit/domain-3.md:249–255`. Image: `assets/images/reading/piv-smart-card-features.jpg`.
- The image's own footer reads "Source: GAO analysis of FIPS 201 guidance (data); Art Explosion, all rights reserved (seal)".
- The page and manifest label the whole image "สาธารณสมบัติ (Public domain) · ไม่ได้ดัดแปลง". The GAO work is public domain, but the image says the seal artwork overlaid on the card is third-party clip art with all rights reserved. That is exactly the "unclear ownership" case the brief excludes.
- **Fix (preferred):** replace it with a public-domain PIV/CAC image that has no embedded third-party rights notice, such as a DoD or NIST PIV sample.
- **Fix (alternative):** a human decides to keep it. In that case, update the attribution and manifest to "GAO (public domain); seal artwork © Art Explosion, used as published by GAO" and log the risk. Do not crop out the notice.

### P2 — should fix

**P2-1 · The PIV caption describes something the image does not show.**
`domain-3.md:253`. The caption says "แผ่นสัมผัสโลหะสีทองคือไมโครชิป" (the gold metal pad is the chip), but the figure is a greyscale line illustration: the chip is grey and the face is drawn. The alt text says "Smart Card showing … physical security features", which implies a photograph.
**Fix:** say it is a GAO diagram/illustration ("ภาพประกอบจากรายงาน GAO"), refer to the chip as "แผ่นสัมผัส (Contact pad) ของชิป" without the colour, and translate the alt text into Thai with the English terms kept, to match the other figures.

**P2-2 · The fiber alt text claims ferrules are visible, but they are covered by dust caps.**
`domain-4.md:213` (generated from `tools/obj-4-1/real-images.mjs:53`). The white tips in the photo are protective dust caps, so no ceramic ferrule is visible. The caption (`:217`) explains the ferrule correctly.
**Fix:** change the alt text to something like "หัวต่อใยแก้วนำแสงแบบ LC (คู่ซ้าย ขนาดเล็ก) และ SC (คู่ขวา ทรงเหลี่ยม) ปลายสวมฝาครอบกันฝุ่นสีขาว". Optionally add a caption clause such as "ฝาครอบสีขาวที่ปลายคือ Dust cap ปกป้อง Ferrule". Fix it in the generator, then regenerate.

**P2-3 · Provenance risk for two "Own work" product-style images.**
- The YubiKey 5 NFC image (`domain-1.md:313`) looks like a manufacturer product render: a flat white background and a vendor-style isolated object.
- The biometric reader image (`domain-1.md:327`) looks like a manufacturer catalogue photo.
- Both are licensed on Commons by the uploader as "Own work". Commons metadata matches the page, but authorship is not independently established, which risks licence laundering.
- **Fix:** have a human check the Commons file history and talk pages, plus a reverse-image search, before acceptance. Prefer a photo with clear provenance, such as a key photographed in use in a hand or laptop port. Record the decision in the manifest.

**P2-4 · The phishing "spot the red flags" prompt is answered immediately.**
`domain-2.md:1720–1721`. The caption says "ลองหาสัญญาณเตือน (Red Flags) ก่อนอ่านต่อ:" and the very next paragraph lists all five flags, so the reader has no chance to try first.
**Fix:** wrap the five-flag paragraph in `<details class="re-self-check"><summary>ดูสัญญาณเตือน 5 จุด</summary>…</details>`, or drop the "try first" wording.

### P3 — nits

- **P3-1:** Public-domain attributions (`domain-2.md` phishing, `domain-3.md:254` PIV, `domain-5.md` TPM) have no licence link. Link "สาธารณสมบัติ" to the Commons PD template or the file-page licence section, for consistency.
- **P3-2:** The CCTV alt text and caption (`domain-1.md:1647`, caption) say the sign warns of *recording* ("บันทึกภาพ"), but the sign reads "SECURITY CAMERAS IN USE". Use "ป้ายแจ้งว่ามีกล้องวงจรปิดใช้งาน". The teaching point is unchanged.
- **P3-3:** The PLC caption (`domain-4.md:1456`, `real-images.mjs:110`) says the panel serves oil tanks "ในพื้นที่ห่างไกล". Commons says only "collecting information from a tank battery", so "ห่างไกล" is unsupported and can be dropped. The alt text says the laptop is "ต่ออยู่" (connected); "วางอยู่ด้านหน้า" (placed in front) is safer.
- **P3-4:** The hard-drive caption (`domain-5.md:392`, pre-existing text) says "ผ่านเครื่องบดอุตสาหกรรม" (passed through an industrial shredder). Commons says only "physically destroyed". Soften to "ถูกทำลายทางกายภาพจนแตกเป็นชิ้น".
- **P3-5:** Three older figures (YubiKey, biometric, turnstiles; `domain-1.md`) still use `<h5 class="reading-figure-title">` inside the figcaption, which puts them in the heading outline. They sit under h4, so the outline is not broken, but they are inconsistent with the new `<p>` convention. Convert them to `<p>`.
- **P3-6:** The "เปิดภาพขนาดเต็ม" links (`domain-4.md:363`, `:1457`) open a new tab with no warning. Append "(แท็บใหม่)" or drop `target="_blank"`.
- **P3-7:** The older YubiKey, biometric and PIV alt texts are English-only on a Thai page. Translate them to Thai with the English terms kept.
- **P3-8:** The TPM module shown is a TPM 1.2 part (SLB9635). Optionally note "(TPM 1.2 รุ่นเก่า)" so learners do not read it as current Windows 11 TPM 2.0 hardware.
- **P3-9:** `assets/images/reading/tpm-chip-motherboard.jpg` is an HTML file with no references. The manifest already flags it; delete it after human sign-off.

## Placement review

- **No hero images.** Every figure follows its explanatory prose or diagram.
  - D1: CCTV after the overlap SVG in 1.4.3; turnstiles after the facility diagram.
  - D2: phishing after the channel list in 2.3.5.
  - D4: RJ45/fiber after the copper/fiber comparison in 4.1.2; Wireshark after the TCP/IP mapping and ARP note in 4.1.3; rack and firewall within device subsections in 4.1.8; AP after the band figure in 4.1.9; PLC after the OT list in 4.1.10.
  - D5: hard drive after the 5.1.5 assurance figure; TPM/HSM after the comparison table in 5.1.8.
- **No figure sits between a quiz question and its answer.**
- **Quiz proximity:**
  - The fiber caption (EMI immunity, harder to tap) and the HSM caption precede the 4.1.2 and 5.1.8 checks, which test those same points. They only restate content already taught in the body text, so I see no answer leak. It is acceptable.
  - The Wireshark mapping (Ethernet → Link/Network Access … DNS → Application) does not answer the 4.1.3 WAF/HTTP question directly. It is acceptable.

## Accessibility (source inspection)

- Wireshark wrapper (`domain-4.md:356`): `tabindex="0" role="region" aria-label="ภาพหน้าจอ Wireshark เลื่อนซ้ายขวาได้"`, `overflow-x:auto` (CSS L4825) and a `:focus-visible` outline (L4842) are all correct. The image `min-width:720px` means it scrolls only at narrow widths. The alt text is detailed and accurate.
- Alt text is meaningful for all new figures, apart from the issues in P1-1, P2-1, P2-2 and P3-2.
- Link text names the work and the licence, which is good.
- Attribution colour `#64748b` on `#f8fafc` at 0.78rem is about 4.5:1, which is borderline AA. I did not check it in a browser.
- New titles use `<p>`, so the heading outline is unchanged by the new figures.

## Educational value

- **Strong:** Wireshark (shows encapsulation for real), phishing (real red flags), CCTV + sign (deterrent/detective overlap), RJ45 vs LC/SC, firewall WAN/LAN ports (trust boundary), TPM vs HSM form factors, PLC panel (OT reality), hard drive (with the correct "photo ≠ proof" caveat).
- **Adequate but weaker:** the ceiling AP is rescued by the RF-leakage caption, and the rack is saved by its "role by position, not shape" point. Neither is decorative.
- No image was added to a topic where it should not be.

## Verdict

**NEEDS REVISION.** Two P1 items must be resolved before human acceptance:
- **P1-1:** the hand-geometry reader is mislabelled as a fingerprint scanner.
- **P1-2:** the PIV figure has an embedded "Art Explosion, all rights reserved" notice despite its public-domain labelling.

The P2 items (PIV colour/illustration wording, fiber dust caps, provenance check for the two product-style "Own work" images, and the defeated phishing self-check) should be fixed in the same pass. Everything else — licensing metadata, attribution format, modification disclosures, placement, allowlist and the Wireshark accessibility wrapper — is in good shape. Human acceptance remains mandatory.
