# Re-check 1: fixes to the independent review findings

**Reviewer:** independent and read-only. I did not author these fixes.
**Date:** 2026-12-07
**Baseline:** `independent-review.md` in this folder.
**Method:**
- Read the source of `content/isc2-cc-2026/reading-edit/domain-1.md` to `domain-5.md`, `tools/obj-4-1/real-images.mjs`, `css/reading-edit.css` (L4847–4863), the manifest (md and json) and `tools/production-runtime.mjs`.
- Opened the new PIV image.
- Checked live Commons metadata for `File:PIV_card_(5940484419).jpg`.

**Limitation:** I did no live Chrome rendering. The CSS conclusions come from working through the cascade and layout rules by hand.

## Status of the original findings

| ID | Finding | Status | Evidence |
|---|---|---|---|
| P1-1 | Hand reader mislabelled as a fingerprint scanner | **Resolved** | `domain-1.md`: the alt text is now Thai ("เครื่องอ่านรูปทรงมือ (Hand Geometry Reader) … หมุดนำนิ้ว … แป้นกด PIN"), the title is "Hand Geometry Reader (Biometric Access Control)", and the description explains hand-geometry measurement. All three match the photo. The attribution keeps the Commons title, and the manifest (#2 and json `note`) records the title discrepancy. |
| P1-2 | GAO PIV figure carries "Art Explosion, all rights reserved" | **Resolved on the Edit page** | `domain-3.md:247–259` now uses `assets/images/reading/domain-3/piv-card-smart-chip-nist.jpg`. Live Commons: Artist "National Institute of Standards and Technology", description credit "K. Talbott/NIST", licence Public domain, Copyrighted False, original 1116×945. The local copy is 960×813, so "ย่อขนาดภาพ" is correct. The image has no rights notice, and the cardholder photo and name are blurred. The old file is still used by the protected `content/isc2-cc-2026/reading/domain-3.md:140` (see P2-A). |
| P2-1 | PIV caption described gold colour on a greyscale drawing | **Resolved** | The new image is a real photo with a gold contact pad. The caption follows the NIST description (two fingerprint biometrics, a PIV identifier, a PIN that never leaves the card, a cryptographic key) and says "ตามคำอธิบายของ NIST". The implementation-dependence caveat is kept. The alt text is Thai and accurate. |
| P2-2 | Fiber alt text claimed visible ferrules | **Resolved** | The generator (`real-images.mjs:53/55`) and `domain-4.md:213/217` match. The alt text names LC on the left, SC on the right and the white dust caps. The caption says the ferrule is covered by a dust cap. |
| P2-3 | Provenance of the YubiKey and hand reader images | **Tracked as an open human decision** | Manifest md section "Open licensing items" and the json `note` fields record it. This is acceptable as a documented open item, but it still needs human sign-off before rollout. |
| P2-4 | Phishing self-check was defeated by the caption | **Resolved** | `domain-2.md:1720` now reads "สัญญาณเตือน (Red Flags) ที่พบในอีเมลนี้:". It no longer prompts the reader to try first. |
| P3-1 | No licence link on public-domain credits | Open (nit) | The phishing, PIV and TPM credits still give "สาธารณสมบัติ" without a link. |
| P3-2 | CCTV sign wording | **Resolved** | The alt text quotes "Security Cameras in Use", and the caption says "รู้ว่ามีกล้องเฝ้าดูพื้นที่อยู่". |
| P3-3 | PLC "remote" claim and "laptop connected" claim | **Partly resolved** | "ห่างไกล" was removed and the caption now cites the photographer's "Tank Battery". The alt text at `domain-4.md:1452` still says "มีแล็ปท็อป**ต่ออยู่**ด้านหน้า". Suggested wording: "วางอยู่ด้านหน้า". This is a nit. |
| P3-4 | Hard drive "industrial shredder" claim | **Resolved** | `domain-5.md:392` now says "ถูกทำลายทางกายภาพจนจานแม่เหล็กและชิ้นส่วนภายในแตกหัก". |
| P3-5 | `<h5>` figure titles in D1 | Open (nit) | The YubiKey and hand reader figures still use `<h5 class="reading-figure-title">`. The outline is not broken. |
| P3-6 | "Open full-size" links open a new tab without warning | **Resolved** | The links now read "เปิดภาพขนาดเต็มในแท็บใหม่ (Open full-size image in a new tab)". |
| P3-7 | English-only alt text | **Resolved** | The YubiKey, hand reader and PIV alt texts are now Thai with the English terms kept. |
| P3-8 | TPM 1.2 | **Resolved** | The caption now says "(Discrete TPM … TPM 1.2)". |
| P3-9 | Stray HTML file `tpm-chip-motherboard.jpg` | Open (nit) | Still listed in the manifest as a recommended deletion. |

## CLS change (`css/reading-edit.css` L4847–4863)

The rule `.reading-figure .reading-figure-img[style*="--w"]` sets:
- `aspect-ratio: W/H`
- `width: min(100%, Wpx, --fig-max-h × W/H)`
- `height: auto; max-height: none`

Its specificity is 0,3,0, so it overrides the base `.reading-figure-img` (0,1,0). Because the aspect ratio is fixed and the width is capped, the image height is always at most `--fig-max-h`, and no `object-fit` cropping occurs.

How it behaves in each wrapper:
- **Default wrap:** max-height 380 minus 2×20px padding leaves 340px of content. The default `--fig-max-h` is 340, so images fit exactly. Example: the hand reader at 281×425 renders at about 225×340.
- **`.reading-figure-grid`:** used by RJ45/fiber and TPM/HSM. The wrap's max-height is 260 minus 40px padding, leaving 220px, and `--fig-max-h` is 220px, so images fit exactly. This is an improvement: before the change, the image max-height of 340 could overflow the 220px box, and the overflow was clipped.
- **`.re-compare` (D1):** uses the default 340 cap. In a narrow column, the `100%` term takes over and the height drops in proportion. No crop.
- **Screenshot (Wireshark):** the 0,4,0 override sets `width:100%; min-width:720px` and keeps the aspect ratio. The wrap has `max-height:none` and `overflow-x:auto`, so the image scrolls instead of being cropped. Correct.
- **Coverage:** 15 of the 16 figure images carry `--w`/`--h`. The only one without them is the D5 hard drive.

## Remaining items

**P2-A: original Reading page still uses the GAO PIV image (outside Edit scope).**
`content/isc2-cc-2026/reading/domain-3.md:140` and the allowlist entry `tools/production-runtime.mjs:34` still serve `piv-smart-card-features.jpg`, which carries the "Art Explosion, all rights reserved (seal)" notice.
- The manifest records this correctly.
- It needs a human or owner decision on the protected page before production rollout. Options are to swap in the NIST photo there as well, or to accept and document the risk.
- This is not a defect in the Edit pages.

**P2-B: D5 hard-drive figure is probably clipped. This predates the CLS change and is not a regression.**
`domain-5.md:386–388`.
- **Cause:** the figure keeps the inline wrap `aspect-ratio:16/9; max-height:320px`. With the base 20px padding, that leaves about 280px of content height. The image has no `--w`/`--h`, so the base rule applies (`max-height:340px`), and an 800×600 image renders at about 453×340.
- **Effect:** about 60px (border-box) or 20px (content-box) is cut off by `overflow:hidden`, split between top and bottom because the image is centred.
- The CLS change does not cause this. It also does not fix it.
- **Fix:** add `style="--w:800;--h:600"` to the `<img>` and either remove the inline wrap styles (preferred, to match the other figures) or set `--fig-max-h:280px` on that figure. Then confirm in Chrome.

**P2-C: human provenance decision pending for the YubiKey and hand reader images.**
This is carried over from P2-3 and is documented, but not yet decided.

**P3 nits still open:** P3-1 (public-domain licence links), P3-3 (PLC alt "ต่ออยู่"), P3-5 (`h5` titles), P3-9 (stray file).

## Verdict

**PASS WITH NOTES.**
- Both P1 findings are resolved on the Reading Notes (Edit) pages.
- The new NIST PIV image is properly public domain and accurately captioned.
- All the content P2s are fixed.
- The CLS rule is correct and does not crop images in the default, grid, compare or screenshot wrappers.
- Before human acceptance and rollout:
  - Fix the pre-existing hard-drive clipping (P2-B).
  - Record the owner decisions on P2-A and P2-C.

Human acceptance remains mandatory.
