# Objective 4.1 — Understand Network Security: Transformation Record

Owner: Agent 01. Date: 2026-12-06. Status: **Ready for human acceptance** (pending the owner's review; not rolled out, not committed).

## Scope and protection

- Edited: only the `obj-4-1` slice of `content/isc2-cc-2026/reading-edit/domain-4.md` (from `<section … id="obj-4-1">` up to, not including, `<section … id="obj-4-2">`). The prefix (lead paragraph) and the suffix (Objectives 4.2, 4.3 and the Domain 4 Review) are byte-identical. The splice tool checks this on every write (`prefix preserved=true; suffix preserved=true`).
- Generator: `tools/generate-domain-4-obj-4-1-content.mjs` and `tools/obj-4-1/{kit,topics-1-3,topics-4-5,topics-6-7,topics-8-10}.mjs`.
- Splice and parity: `tools/generate-domain-4-obj-4-1.mjs`.
  - `--write` refuses unless the live slice is the original or the last generated slice.
  - `--check` gives byte parity.
- QA: `tools/qa-domain-4-obj-4-1.mjs`.
- Baseline:
  - `artifacts/reading-edit/domain-4/obj-4-1/before/original-slice.md` (exact pre-transformation slice)
  - `domain-4.pre-4-1.md` (whole file before the splice)
  - `before-*.png` (original rendering, light 1440/390)
- Not touched:
  - `content/isc2-cc-2026/reading/domain-4.md` and the original images and attributions. The fiber photo `assets/images/reading/fiber-optic-connectors.jpg` and its credit "ภาพ: Poil / Wikimedia Commons / CC BY-SA 3.0" are reused unchanged.
  - Domains 1, 2, 3 and 5, Objectives 4.2 and 4.3, and the Domain 4 Review.
  - Slides, vocabulary, flashcards, the standalone quiz, question banks and progress schemas.
  - The shared quiz and simulator engines, `js/ui/screen-reading-edit.js`, the parser and renderer, and global CSS/JS.
  - Skills and guides.
  - `domain-3-closeout-audit.md` (Agent 03).
- Topic IDs and titles: all ten `topic-4-1-*` IDs and h3 titles are unchanged. The contract verifier reports 28 unique navigation anchors and verified original-source hashes.

## Interaction capability assessment

Live widgets in Reading Notes (Edit) mount only through `mountInteractiveWidgets()` in `js/ui/screen-reading-edit.js`, which is protected. No 4.1 interaction can be live without changing that shared file. Every interaction is therefore static and labelled as such in its eyebrow, with honest "how to use" wording. None claims to compute anything.

| Block (`data-re-interactive`) | Topic | Label | What it really is |
|---|---|---|---|
| `d41-domain-explorer` | 4.1.1 | STATIC CASE SET | 4 precomputed frame cases (known unicast, unknown-unicast flood, broadcast, VLAN) with expected outcomes |
| `d41-encap-explorer` | 4.1.2 | STATIC WALKTHROUGH | Ordered sender/receiver steps |
| `d41-mapping-explorer` | 4.1.3 | STATIC COMPARISON | Protocol → OSI/TCP-IP placement list |
| `d41-subnet-calc` | 4.1.4 | PRECOMPUTED TABLE | /24, /25, /26, /8, /30, /31, /32 results with worked /26 steps and an invalid-input disclosure |
| `d41-loss-sim` | 4.1.6 | STATIC CASE SET | Loss of unit 1/3/5 under TCP vs UDP |
| `d41-port-ref` | 4.1.7 | REFERENCE NOTE | Use the browser's find (Ctrl+F). No search box is provided |
| `d41-ids-ips-sim` | 4.1.8 | STATIC CASE SET | Normal, detected, false negative, false positive |
| `d41-seg-explorer` | 4.1.10 | STATIC CASE SET | Flat vs segmented lateral-movement outcomes |

### Deferred live interactions (follow-up, needs shared capability)

Each needs a widget registered in `mountInteractiveWidgets()` (a protected shared file), so a coordinated, separately authorised task is required. Proposed follow-ups, none implemented:

1. Live subnet calculator: any IPv4/prefix gives network, broadcast, first/last host, count, with validation.
2. Interactive encapsulation stepper: step through headers being added and removed.
3. Packet-loss toggle: choose the lost unit and protocol.
4. Searchable/filterable port reference.
5. IDS/IPS scenario toggler.
6. Collision/broadcast domain explorer: click a host and highlight its domains.

## Coverage ledger (source unit → destination)

Method: every unit of `before/original-slice.md` was mapped to its new location.

An automated check confirmed that all 132 bold-term units of the original appear in the new slice. Fifteen needed manual confirmation because their formatting changed (e.g. "Layer 7: Application" now lives in the OSI stack rows; the TCP/UDP example's step 3 kept its "Speed & Low Latency" heading text). All 15 port rows (20/21 … 3389) are present.

The labels **R** (required, from the source), **S** (supplementary, labelled as such in the page) and **N** (new teaching scaffold) appear in the second column.

| Topic | Source units | Destination in new slice |
|---|---|---|
| 4.1.1 | R: Computer network definition; LAN, WAN, WLAN, PAN (incl. ~10 m); MAN as given; Intranet, Extranet, Internet; collision vs broadcast domain; hub/switch/router/VLAN effect | Definition paragraph; `d41-scope` diagram plus scope rows; access lanes `d41-access` plus rows; four domain panels `d41-dom-*` with counts; domain explorer; quiz `d4-411-check` |
| | N: full-duplex aside, worked counts | Aside after the domain panels |
| 4.1.2 | R: 7 layers with function, PDU, devices and protocol examples; TLS and RPC examples; copper vs fiber including the fiber photo; encapsulation and decapsulation | OSI stack rows `d41-osi-l7…l1`; TLS/RPC aside; copper/fiber side-by-side plus original figure; `d41-encap` plus walkthrough; quiz `d4-412-check` |
| | S: L7→L1 mnemonic | Marked as a memory aid |
| 4.1.3 | R: OSI ↔ TCP/IP mapping table (5 columns: layers, PDU, protocols, devices/controls); ARP placement | `d41-osi-tcpip` (OSI left, TCP/IP right, connecting lines); 5-column table rendered as dimension cards; ARP note; "why both models" rows; mapping explorer; quiz `d4-413-check` |
| 4.1.4 | R: IPv4 32-bit dotted decimal; CIDR /24 example and host math; classes A–E; private ranges (RFC 1918), loopback, APIPA; NAT and PAT; the original tip callout | `d41-ipv4-bits`; CIDR text plus KaTeX formulas; precomputed subnet table; `d41-classes` plus class rows; compact range table; `d41-nat` plus PAT translation table; callout preserved with clarification; quiz `d4-414-check` |
| 4.1.5 | R: 128-bit addressing, hex notation and compression; IPsec; no broadcast (multicast, anycast); SLAAC; Dual-Stack, Tunneling, NAT64 | `d41-ipv6-bits`; compression and feature rows; IPv4-vs-IPv6 table; `d41-slaac` sequence; transition panels `d41-ds`, `d41-tunnel`, `d41-nat64`; quiz `d4-415-check` |
| | S: DHCPv6 note; IID privacy (RFC 7217/8981); 6to4/Teredo status | Asides |
| 4.1.6 | R: TCP properties (connection-oriented, reliable, flow/congestion control); UDP properties; 3-way handshake; comparison table (6 rows); banking vs live-meeting example (3 steps) | Side-by-side `d41-seq-tcp` / `d41-seq-udp`; TCP/UDP cards; `d41-loss` plus loss cases; table with Ordering and Retransmission rows added; example box preserved with clarifications; quiz `d4-416-check` |
| 4.1.7 | R: port definition (16-bit); multiplexing; well-known, registered and dynamic ranges; the 15-row service table with secure/insecure evaluation | `d41-mux`; 5-tuple note; `d41-port-ranges` plus range rows; service table split into Web, Remote, File, Email, DNS/DHCP and Management groups, keeping every original row; secure-alternatives rows; quiz `d4-417-check` |
| | S: SMTP 587/465 | Marked supplementary |
| 4.1.8 | R: Hub, Switch, Router with risks (sniffing, MAC flooding, ARP spoofing); packet-filter, stateful and NGFW firewalls; IDS vs IPS; SQLi example; forward vs reverse proxy | `d41-devices` topology plus device rows; MAC-flooding/broadcast aside; firewall visibility table plus rows; `d41-ids` / `d41-ips` plus case set; SQLi example preserved; `d41-proxy` plus rows; quiz `d4-418-check` |
| | S: Bridge, Access Point | Marked supplementary |
| 4.1.9 | R: 802.11 standards and 2.4/5 GHz trade-offs; WEP→WPA→WPA2→WPA3; Personal vs Enterprise; MAC-filter/hidden-SSID warning callout; Bluetooth threats (bluejacking, bluesnarfing, bluebugging) plus defenses; Remote-Access and Site-to-Site VPN; AH vs ESP; coffee-shop example | Part 1 `d41-bands` plus band rows; Part 2 protocol cards plus rows plus Personal/Enterprise side-by-side plus warning callout preserved; Part 3 Bluetooth table plus defenses; Part 4 `d41-vpn`, VPN rows, AH/ESP table, transport/tunnel aside, example preserved with correction; quiz `d4-419-check` |
| 4.1.10 | R: DDoS, MITM, spoofing and other threats (CIA mapping); flat vs segmented; OT/ICS differences and limits; Purdue (already optional in source); ICS communication; IoT risks and best protection | `d41-ddos` / `d41-mitm`; threat grid with CIA and defenses; `d41-seg-flat` / `d41-seg-split` plus explorer; OT/ICS rows; `d41-purdue` (supplementary) plus level rows; IT vs OT table; ICS note; IoT rows plus `d41-iot` plus protection rows; quiz `d4-4110-check` |
| Synthesis | N | Six cross-topic questions `d4-41-synthesis` |

Nothing from the source was removed without a correction note. The only replaced elements are the three shared semantic diagrams:

- `osiVsTcpIpModel` → `d41-osi-tcpip`
- `tcpHandshakeVsUdp` → `d41-seq-tcp` / `d41-seq-udp`
- `idsVsIpsInspectionFlow` → `d41-ids` / `d41-ips`

The new SVGs carry the same meaning, with more detail.

## Academic correction ledger

Type: **C** = correction (the source states something wrong or overstated); **K** = clarification (the source is correct but incomplete, and a learner could draw a wrong conclusion). Each "Original" cell paraphrases the source wording in `before/original-slice.md`. Points the source already got right (e.g. "NAT is not encryption/not a security system", "IID need not use the MAC", "TCP reliability does not confirm the app transaction", "only SNMPv3 supports encryption") are preserved, not listed as corrections.

| # | Topic | Type | Original (paraphrased) | Revised | Reference |
|---|---|---|---|---|---|
| 1 | 4.1.1 | K | Each switch port is its own collision domain | Adds that full-duplex links have no collisions at all; per-port collision domains matter for half-duplex | IEEE 802.3 (full-duplex operation) |
| 2 | 4.1.1 | K | "Only a Router or VLAN" separates broadcast domains | Any L3 device (router, L3 switch) or VLAN; diagrams show both | IEEE 802.1Q |
| 3 | 4.1.1 | K | PAN "about 10 m" | Kept, marked as typical; range varies by device class | Bluetooth SIG core spec |
| 4 | 4.1.2 | K | L6 standards list "TLS/SSL" | SSL is deprecated; TLS mapping to an OSI layer is approximate | RFC 7568, RFC 8446 |
| 5 | 4.1.2 | C | Fiber is "100%" immune to EMI/RFI and cannot be wiretapped | Highly resistant to EMI/RFI; harder to tap, not impossible | Caption wording; physical-layer practice |
| 6 | 4.1.4 | K | Class A 1.0.0.0–126.x with a 127/8 note | Adds that 0/8 is also reserved | RFC 6890 |
| 7 | 4.1.4 | C | Class E 240.0.0.0–255.255.255.255 "experimental" | 255.255.255.255 is the limited broadcast; the rest of 240/4 is reserved | RFC 919, RFC 6890 |
| 8 | 4.1.4 | K | "Class A/B/C Private" labels on RFC 1918 blocks | Kept, with a note that they are CIDR blocks, not classful networks | RFC 1918 |
| 9 | 4.1.4 | K | /24 = 254 hosts (network and broadcast subtracted) | General formula, valid to /30; /31 has 2 usable addresses on point-to-point links; /32 is a single host | RFC 3021 |
| 10 | 4.1.4 | K | Example addresses mix private and arbitrary public IPs | New public examples use the documentation ranges (192.0.2/24, 198.51.100/24, 203.0.113/24) | RFC 5737 |
| 11 | 4.1.5 | K | Anycast goes to "the nearest" device | Nearest by routing metric, not geography | RFC 4291 |
| 12 | 4.1.5 | C | Dual-Stack is "the most recommended approach" (absolute) | Commonly preferred during transition | RFC 4213 |
| 13 | 4.1.5 | C | 6to4 and Teredo presented as current tunneling options | 6to4 anycast deprecated; Teredo is an interim last-resort mechanism | RFC 7526, RFC 4380 |
| 14 | 4.1.6 | C | TCP ensures 100% data integrity even if one byte is lost | Retransmits until received or until the connection times out if the path stays down; guarantees byte delivery between the two endpoints only | RFC 9293 |
| 15 | 4.1.6 | K | UDP has no reliability | Applications or protocols on UDP (e.g. QUIC) may add their own | RFC 9000 |
| 16 | 4.1.7 | K | Socket = IP + port identifies the communication | A connection is identified by the 5-tuple (protocol, src/dst IP, src/dst port) | RFC 9293 |
| 17 | 4.1.7 | K | Dynamic ports 49,152–65,535 | The IANA range; OS defaults differ | RFC 6335 |
| 18 | 4.1.7 | K | FTP 20/21 plaintext | Adds that port 20 is active-mode data; passive mode negotiates ports | RFC 959, RFC 2428 |
| 19 | 4.1.7 | K | FTPS = 990 | 990 is implicit FTPS; explicit FTPS uses 21 with AUTH TLS | RFC 4217 |
| 20 | 4.1.7 | K | SMTP 25 server-to-server | Adds submission 587 (STARTTLS) and 465 (implicit TLS), marked supplementary | RFC 6409, RFC 8314 |
| 21 | 4.1.7 | C | POP3 110 / IMAP 143 "Insecure" (absolute) | Plaintext unless upgraded with STARTTLS; 995/993 are implicit TLS | RFC 2595, RFC 8314 |
| 22 | 4.1.7 | K | HTTPS 443/TCP | Adds that HTTP/3 runs over QUIC over UDP | RFC 9114, RFC 9000 |
| 23 | 4.1.7 | C | DNS uses TCP "for zone transfer" | TCP support is required; also used for truncated or large responses | RFC 7766 |
| 24 | 4.1.7 | K | RDP 3389/TCP | TCP 3389 default; some modes (e.g. RDP Shortpath) also use UDP | Microsoft Learn (RDP Shortpath) |
| 25 | 4.1.8 | C | MAC flooding makes the switch "act like a hub" | Unknown-unicast frames flood within the VLAN; an analogy, not a real hub | IEEE 802.1D learning/forwarding |
| 26 | 4.1.8 | K | Router separates broadcast domains | Adds that directed-broadcast forwarding must be off by default and that DHCP relay exists | RFC 2644, RFC 2131 |
| 27 | 4.1.8 | C | NGFW "can decrypt SSL/TLS to detect malware" (unconditional) | Only when TLS inspection is configured (certificates, policy, privacy limits) | Vendor-neutral wording |
| 28 | 4.1.8 | K | IPS blocks in-line (SQLi example) | Blocking actions depend on product and policy ("some products") | Worded conditionally |
| 29 | 4.1.9 | K | 2.4 GHz channels 1, 6, 11 are the only non-overlapping ones | Common in 20 MHz plans; channel availability varies by regulator | IEEE 802.11; national regulators |
| 30 | 4.1.9 | K | WPA3 cipher described generically | WPA3-Enterprise optional 192-bit mode uses GCMP-256 (see D3) | Wi-Fi Alliance (not fetched; see D3) |
| 31 | 4.1.9 | C | Bluetooth = IEEE 802.15.1 (as current) | 802.15.1 is historical; Bluetooth SIG maintains the specification | IEEE 802.15.1 status |
| 32 | 4.1.9 | C | ESP provides both confidentiality and integrity | Confidentiality is optional (integrity-only ESP is allowed); AH also protects parts of the outer IP header | RFC 4303, RFC 4302 |
| 33 | 4.1.9 | C | Coffee-shop VPN "End-to-End" encryption with AES-256 | Encryption covers laptop → VPN gateway only; traffic after the gateway needs its own protection (e.g. TLS) | RFC 4301 |
| 34 | 4.1.10 | K | DDoS via botnet under Botmaster/C2 | Botnets are common, but reflection/amplification can also produce DDoS | CISA DDoS guidance |
| 35 | 4.1.10 | K | Put IoT/OT into a VLAN or segment | VLANs need enforced inter-segment filtering to be a control | NIST SP 800-82r3 |
| 36 | 4.1.10 | K | IoT lacks a firmware update window | Adds compensating controls (segmentation, monitoring) where patching is impossible | NIST IR 8259 |

**Reference verification status.** These were checked against pages fetched in this session (RFC Editor / Microsoft Learn): RFC 7526 and RFC 4380 (6to4/Teredo), RFC 3021, RFC 8314, RFC 9114/9000, RDP Shortpath, RFC 7766, RFC 6890/5737, RFC 4302/4303, RFC 4862/7217/8981, RFC 6335, RFC 9293/768, RFC 3849/5952 and RFC 2644. The others are standard citations that were not fetched in this session. WPA3 (row 30) is explicitly unverified (D3).

## Decisions requiring user verification

- **D1** — No bus, star or ring physical topologies were added. The source has none, despite "Topologies" in the title.
- **D2** — Supplementary additions, each labelled in the page:
  - L7→L1 mnemonic
  - Bridge and AP
  - SMTP 587/465
  - DHCPv6 and IID notes
  - Purdue (kept as supplementary, as the source already did)
- **D3** — WPA3 wording ("SAE"; "GCMP-256 in the optional 192-bit mode") is phrased conservatively, but it is not verified from a fetched Wi-Fi Alliance document. Please confirm.
- **D4** — RDP UDP wording uses only "some modes, such as RDP Shortpath, use UDP". The UDP 3389 claim was not verified, so it is not stated.
- **D5** — Teredo is called an "interim last-resort mechanism" (RFC 4380 wording). Windows deprecation status was not verified, so it is not stated.
- **D6** — All example IPs use the RFC 5737 / RFC 3849 documentation ranges.
- **D7** — The 5-column OSI/TCP-IP table is rendered as dimension cards instead of a scrolling table, for mobile legibility.

## Layout and visual system

- Topic separation: `topicRule` uses a top border with `clamp(--space-xl, …, --space-2xl)` margin and `clamp(--space-md, …, --space-lg)` padding. The first topic has margin only. Subsection headings use `part()` with a 2xl top margin. The reading column (~768px) and shared typography are unchanged.
- Icons: inline Lucide paths (no library added), with one meaning per icon. They are `aria-hidden="true" focusable="false"`; the QA checks alignment (≤4px) and size (≥16px).
- SVG legibility:
  - At 390px the content column is 330px wide. `svg()` in `kit.mjs` applies a font-size floor of `12 × viewBoxWidth / 330`, so text in a 360-wide diagram renders at ≥12px.
  - Diagrams whose labels then crossed borders were re-laid out: devices, proxy, mux, NAT, VPN, IoT, scope, access lanes, encapsulation, MITM.
  - Every SVG has `role="img"` and a Thai `aria-label` describing the content.
- Tables:
  - ≤3–4 column tables become raw HTML tables with `overflow-wrap:anywhere`, so they fit at 390 without scrolling.
  - Wider prose tables become dimension cards, avoiding the shared 9rem header floor of markdown tables.
- KaTeX:
  - Display formulas are shortened (`Total = 2^{32−p}`, `Usable = 2^{32−p} − 2`), with the prefix condition explained in text so they fit at 390.
  - No `$` appears in raw HTML lines.
- Quiz:
  - Uses the Shared Educational Quiz contract: 11 quiz blocks, 26 questions.
  - Answer positions are A6 B6 C7 D7.
  - Thai option labels contain Thai text and give no hints. Glosses that revealed answers (e.g. host counts next to prefixes) were removed.

## Verification results (2026-12-06, after independent-review fixes)

**Headless Chrome QA** — `node tools/qa-domain-4-obj-4-1.mjs`:
- States: 10 topics × light/dark × 1920 / 1440 / 1440 sidebar-closed / 1280 / 1024 / 768 / 640 / 390 = 160.
- Per-state checks: no page or element overflow, no escaped markup, no text under 12 px, SVG rendered font ≥ 12 px with no clipping or text overlap, `role="img"` plus `aria-label` on every SVG, icon size, alignment and aria-hidden.
- Interaction checks:
  - 20 disclosures toggle with Enter and show a visible focus ring.
  - 11 quizzes (26 questions) pass the sequence: shared mount → Thai toggle → wrong then right → first-attempt score → review incorrect → reset.
  - 8 static blocks have meaningful content.
- Navigation: reload restores position for all 10 topics, anchors are unique, the objective footer nav is present, 0 console errors.

**Repo vs dist runs.**
- Source run: 159/160 after the fixes. The single failure, the port-reference block falling under the content threshold after its rename, was fixed. Topics 4.1.1 and 4.1.7 were then re-run and pass.
- Dist run: `--dist` after `node tools/build-production.mjs` (252 files; one OneDrive EPERM, passed on retry). **PASS, all 160 states.** `dist/content/isc2-cc-2026/reading-edit/domain-4.md` is byte-identical to the source.

**Other verifiers, all PASS:**
- `verify-reading-edit-contract.mjs --domain=4`: 28 unique anchors, original source hashes verified.
- `verify-reading-edit-browser.mjs --dist --domain=4`.
- `--dist --objective-navigation`: 23 objectives / 128 topics / 44 transitions.
- `node --test tools/reading-edit-loader.test.mjs`: 3/3.
- Objective 4.3 regression (`qa-domain-4-obj-4-3.mjs --dist --quick`).

**Emulated checks** (emulation only; not a Windows High Contrast session or real browser zoom):
- Forced colours: `forced-colors: active` via CDP, checked on the device topology and a quiz.
- 200% zoom at 1280: equivalent to the 640 CSS-px state, which is in the matrix.

**Not performed:** operating-system screen-reader testing (NVDA, Narrator, VoiceOver) and Windows High Contrast themes.

**Screenshots:**
- `artifacts/reading-edit/domain-4/obj-4-1/after/`: 160 full-topic images plus `qa-metrics*.json`.
- `before/`: 20 images of the original content (light, 1440 and 390), rendered from `domain-4.pre-4-1.md` by an in-memory file substitution. The live file was not swapped.

**Protected scope:**
- The prefix and the 4.2/4.3/review suffix of `domain-4.md` are byte-identical to `before/domain-4.pre-4-1.md`.
- No shared JS, CSS, parser, quiz engine, skill, guide or other-domain file was modified.

## File manifest

**Changed:**
- `content/isc2-cc-2026/reading-edit/domain-4.md` (4.1 slice only)
- `docs/plans/isc2-cc-2026/reading-edit/implementation-tracker.md` (10 topic-4-1 rows and the Domain 4 summary cell)
- `docs/plans/isc2-cc-2026/reading-edit/domain-4-coverage.md` (scope line plus Objective 4.1 section)

**New:**
- `objective-4-1-transformation.md`
- `objective-4-1-independent-review.md`
- `tools/generate-domain-4-obj-4-1.mjs`
- `tools/generate-domain-4-obj-4-1-content.mjs`
- `tools/obj-4-1/{kit,topics-1-3,topics-4-5,topics-6-7,topics-8-10}.mjs`
- `tools/qa-domain-4-obj-4-1.mjs`
- `artifacts/reading-edit/domain-4/obj-4-1/{before,after}/`

## Known limitations

- All interactions are static (shared-renderer constraint). See "Deferred live interactions".
- WPA3, RDP and Teredo wording rests on decisions D3–D5.
- Source coverage was checked against the Reading Note. The separate `ISC2 Update 2026/Domain 4/` files were not re-mapped line by line for 4.1.
