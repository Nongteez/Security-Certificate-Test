# Domain 4: Networking and Cloud Security Concepts — Source-to-Edit Coverage Worksheet

- **Read-Only Academic Sources:** `content/isc2-cc-2026/reading/domain-4.md`, `content/isc2-cc-2026/reading/domain-4-scenarios.js`, `ISC2 Update 2026/Domain 4/` (`D4 sum.md`, `Domain 4.md`, `D4 surm.md`).
- **Editable Destination:** `content/isc2-cc-2026/reading-edit/domain-4.md`
- **Current Scope Completed:** **Objective 4.2 (`4.2.1`–`4.2.7`, 7 topics)** and **Domain 4 Summary & Review (`#domain-4-review`)** — `verified` & `Ready for human acceptance` *(Objectives `4.1` and `4.3` are recorded by Agent 01 in the sections after this one)*.

## Objective 4.2: Understand Network Security Architecture (`obj-4-2`) — Complete Coverage Mapping

| Topic | Source Elements (`reading/domain-4.md`, `D4 sum.md`, `Domain 4.md`) | Key Facts, Scenarios & Academic Corrections Preserved | Edit Destination Anchor | Representation Format | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **4.2.1** Network Segmentation & Blast Radius Reduction | Flat Network, Segmentation definition, Employee/Guest/Server VLAN 10/20/30 policy examples, 4 benefits (Blast Radius, Lateral Movement, Broadcast/Perf, PCI DSS Compliance), IoT/Embedded segmentation (`D4 sum.md §13`) | Preserves all 4 benefits, VLAN 10/20/30 example & IoT Smart Camera isolation; **Corrections:** Reachability ≠ Confirmed Compromise; segmentation limits paths without guaranteeing containment; VLAN names ≠ policy enforcement; broadcast separation ≠ guaranteed overall performance; PCI DSS v4.0/4.0.1 scope reduction conditional & requires validation testing; Segmentation ≠ Encryption | `topic-4-2-segmentation-blast-radius` | Block `.re-na-intro` + bilingual prose + Logical vs. Enforced table + interactive `na-segmentation-lab` (flat stat strip, 6 hosts) + `20px` icon `.re-na-feature-list` Benefits + Exam Callout | `verified` |
| **4.2.2** Firewall Security Zones & Trust Boundaries | 4 Zones (`Untrusted/Outside`, `DMZ`, `Trusted/Inside`, `Restricted/Management`), inter-zone rules, Stateful return traffic, Default Deny | Preserves all 4 zones, examples (Web/Mail/DNS/WAF, OOB Management, AD DC, Financial DB), Default Deny & Stateful return; **Corrections:** Trusted Zone ≠ implicit authorization; trust level ≠ automatic firewall rule; separates New Initiation, Stateful Return, Explicit Reverse Initiation, and Intra-Zone (Same-Zone) traffic; Restricted Data vs. Management often separate zones | `topic-4-2-firewall-zones` | 4 unboxed `.re-na-zone-item` bands (`36px` colored zone icons + `3px` left accent) + interactive `na-firewall-policy` (4-rule Top-Down First-Match, same-zone guard, stale invalidation) + Stateful rules | `verified` |
| **4.2.3** Demilitarized Zone (DMZ) Architecture | DMZ definition, public-facing services (`443`, `WAF`, `25`, `53`), internal assets (`DB`, `AD`, `ERP/HR`, `PCs`), Single vs. Dual FW, Original DMZ Compromise Scenario (`MySQL 3306`, `SMB 445`, SIEM, CSIRT) | Preserves full DMZ compromise scenario & services; **Corrections:** topology ≠ single packet path (HTTPS terminates in DMZ; internal links need explicit FW-02 rules); Three-Homed supports logical interfaces; vendor diversity trades common-mode risk for complexity (not universally required/superior); `action=DENY` log proves single-port enforcement, not total internal safety; residual API `8443` path illustrated | `topic-4-2-dmz-architecture` | `#d42-dmz-overview-svg` + interactive `na-dmz-compare` + 7-dim table + interactive `na-dmz-traffic-lab` (4 scenarios + RFC 5737 synthetic logs) + 7-stage timeline | `verified` |
| **4.2.4** Virtual Local Area Networks (VLANs) & Routing | VLAN L2 definition, IEEE 802.1Q, Trunk Link, Broadcast Domain separation, Inter-VLAN Routing (L3), Original 200-employee VLAN 10/20 financial server scenario (`SSH`/`RDP`/ARP spoofing/NGFW) | Preserves 200-employee VLAN 10/20 financial scenario & all VLAN traits; **Corrections:** full 4-byte 802.1Q breakdown (`TPID 0x8100` 16b, `PCP` 3b, `DEI` 1b, `VID` 12b: `0` priority-tagged, `1–4094` usable, `4095` reserved; not-to-scale note); interface tagging dependence; Missing Inter-VLAN Route ≠ Firewall Policy Denial; Network Reachability ≠ App AuthN/AuthZ; ARP spoofing scoped to L2 Broadcast Domain | `topic-4-2-vlans-routing` | `#d42-8021q-frame-svg` + structured bullets + interactive `na-vlan-lab` (L2 Switch + VLAN 10/20 + L3 Router/FW + Routing/ACL toggles) + 200-employee callout | `verified` |
| **4.2.5** Micro-Segmentation & East-West Traffic Control | North-South vs. East-West traffic, Workload/VM/Container level, SDN, Host-Based Firewalls, NGFWs, 3-Tier rules (`Web → App`, `App → DB`, `Web ✕→ DB`, Peer-to-Peer Isolation) | Preserves all 3-tier rules, Peer-to-Peer isolation & SDN/Host FW/NGFW tools inline in static Markdown; **Corrections:** East-West vs. North-South volume depends on architecture/workload; micro-segmentation effectiveness depends on enforcement & does not remove risk on residual permitted paths | `topic-4-2-microsegmentation` | `#d42-ns-ew-traffic-svg` + inline 3-tier bullets + interactive `na-microseg-lab` (3-tier 6 workloads, Policy ON/OFF, 3 scenarios, opaque badges) | `verified` |
| **4.2.6** Defense in Depth Layered Strategy | Defense in Depth philosophy, 5 control groups (`Perimeter`, `Network`, `Endpoint`, `Application`, `Data`) and all original control examples | Preserves every original example (Edge FW, DDoS Cloudflare/Akamai, Border Routers, IDS/IPS, DMZ, VLAN, Micro-Seg, ACLs, VPN Enclaves, EDR, Host FW, Patching, Hardening, WAF, Input Validation, Secure SDLC, MFA, Encryption At Rest/In Transit, PoLP, Immutable Backups); **Corrections:** 5 complementary (non-sequential) groups, shared dependencies & common-mode failures, zero fake Security Score / percentage | `topic-4-2-defense-in-depth` | Bilingual prose + `.re-na-feature-list` 5-group static summary (`20px` layer icons) + interactive `na-defense-depth` (`18px` inline band icons + 5-toggle failure demo) | `verified` |
| **4.2.7** Zero Trust Architecture (ZTA) in Networking | Castle-and-Moat vs. ZTA, NIST SP 800-207 (`Never Trust, Always Verify`), 4 principles (`No Implicit Trust`, `Verify Explicitly`, `Least Privilege` / JIT / JEA, `Assume Breach`), Office LAN non-compliant device example | Preserves all 4 principles, context signals & Office LAN denial example; **Corrections:** traditional perimeter networks can still implement internal controls; JIT/JEA are supporting approaches (not universal mandates); Control Plane **PDP** (`PE` + `PA`) instructs Data Plane **PEP** (`PA → PEP`, PDP not mandatory inline); per-session / context-change reevaluation (not per-packet full reauthentication); shared 10-question bilingual quiz `d42-network-arch-check` | `topic-4-2-zero-trust` | `#d42-perimeter-vs-zt-svg` + 4 `.re-na-principle-item` Zero Trust Principles (`28px` icons) + interactive `na-zero-trust-lab` + `#d42-zt-pdp-pep-svg` + `<h3>` Knowledge Review + bilingual `d42-network-arch-check` (10 Qs) | `verified` |

## Domain 4 Summary & Review (`#domain-4-review`) — Complete Coverage Mapping

| Section | Source Elements (`reading/domain-4.md`, `domain-4-scenarios.js`, `D4 sum.md`) | Key Facts, Distinctions, Scenarios & Academic Corrections Preserved | Edit Destination Anchor | Representation Format | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **1. Concept Distinctions** | All 12 comparison groups (`Devices`, `TCP/UDP`, `IPv4/IPv6`, `Firewalls`, `IDS/IPS`, `Seg/VLAN/DMZ/Micro`, `Blast/Lateral`, `Perimeter/ZT`, `IaaS/PaaS/SaaS/FaaS`, `OF/IN`, `Hybrid/Multi`, `AWS SG/NACL`) | Preserves all 12 groups + all 30 accuracy clarifications (L2 VLAN broadcast separation, full-duplex collision context, TCP transport vs. app success, UDP/QUIC/DNS UDP+TCP, RFC 5737/3849 IPv4/IPv6 + IPsec/SLAAC/Multicast vs. Anycast, NGFW licensing & TLS inspection prerequisites, IDS/IPS modes, VLAN ≠ enforcement, reachability ≠ compromise, SaaS/FaaS customer duties, Hybrid vs. on-prem, Multi-Cloud lock-in/complexity, AWS SG stateful return vs. unrelated outbound & NACL stateless ephemeral ports) | `topic-4-review-distinctions` | Interactive `d4r-distinctions-explorer` (12 tailored tables/SVGs, Focus + Show All) + `d4r-cloud-responsibility` (4 models × 7 layers) + `d4r-aws-traffic-lab` (5 Stateful/Stateless outcomes) | `verified` |
| **2. Exam Traps** | All 16 source exam traps (`Cloud duties`, `IaaS OS`, `PaaS/SaaS OS`, `Public DMZ`, `Sensitive DB/AD DMZ`, `Segmentation`, `Micro-Seg`, `Switch collision`, `Router broadcast`, `TCP`, `UDP`, `WPA3 SAE`, `Hidden SSID/MAC`, `IDS/IPS`, `Hybrid`, `Multi-Cloud`) | Replaces mechanical keyword rules with Misconception, Correct Understanding, Important Qualification (incl. WPA3-Personal SAE vs. WPA3-Enterprise 802.1X/EAP), and Exam Guidance | `topic-4-review-traps` | Interactive `d4r-traps-explorer` (EN/TH search, Objective filter, restrained accordion rows) | `verified` |
| **3. Keyword-to-Concept Matrix** | All 12 original concepts (`Segmentation`, `DMZ`, `Micro-Segmentation`, `Defense in Depth`, `Zero Trust`, `IaaS Responsibility`, `Customer Data Duty`, `Hybrid Cloud`, `Community Cloud`, `Multi-Cloud`, `WPA3 SAE`, `AWS Security Group`) | Preserves concept, English exam keywords, purpose, Thai explanation & scenario example; adds anti-leak Recall Practice mode (`0` leaked concepts before reveal) | `topic-4-review-quickref` | Interactive `d4r-keyword-matrix` (EN/TH search + Quick Reference / Recall Practice) | `verified` |
| **4. Knowledge Review** | All 12 original Domain 4 review scenarios (`domain-4-scenarios.js` #1–#12) | 12 realistic English exam MCQs (`48` options), `12/12` Thai stems (`hidden`), `48/48` Thai options, balanced `3/3/3/3` key (`B,A,D,C,B,A,C,D,B,C,A,D`), post-answer bilingual rationale & Objective tags | `topic-4-review-scenarios` (`d4-summary-review-check`) | Shared bilingual quiz engine (`reading-review.js`) | `verified` |
| **5. Integrated Practical Analysis** | Supplemental synthesis across Objectives `4.1`–`4.3` | Unscored Case A (`8` combinations of DMZ / Segmentation / Restrictive FW with approved API path & residual risks, zero fake `%` score) + Case B (`5` cloud responsibility scenarios with shared-boundary caveats) | `#domain-4-review` (§5) | Interactive `d4r-case-arch` SVG lab + `d4r-case-cloud` guided investigation | `verified` |
| **6. Final Pre-Exam Summary** | Supplemental concise revision (`D4 sum.md` Part 7 alignment) | Immediately visible 3-group summary (`Obj 4.1`, `Obj 4.2`, `Obj 4.3`) covering all core networking, architecture, and cloud concepts | `#domain-4-review` (§6) | Clean editorial layout with semantic `24px` section icons (no accordions) | `verified` |

## Objectives 4.1 and 4.3 (Agent 01)

- **Objective 4.1 (`4.1.1`–`4.1.10`):** transformed — `Ready for human acceptance`; ledger in "Three-layer ledger — Objective 4.1" below and in `objective-4-1-transformation.md`.
- **Objective 4.3 (`4.3.1`–`4.3.6`):** transformed and refined — `Ready for human acceptance`; ledger in "Three-layer ledger — Objective 4.3" below and in `objective-4-3-transformation.md`.
- The two coverage files were created independently on separate branches and combined during the 2026-12-06 merge; neither side's rows were altered.

---

## Agent 01 ledger — Objectives 4.3 and 4.1

Owner: Agent 01. Scope recorded: **Objective 4.3** (`obj-4-3`, six topics) and **Objective 4.1** (`obj-4-1`, ten topics; section at the end). Objective 4.2 and the Domain 4 Review are recorded by their owning agent in the sections at the top of this file.

Read-only academic sources:

- `content/isc2-cc-2026/reading/domain-4.md` lines 930–1146 (original Reading Note, Objective 4.3; includes the generated diagram `cloudSharedResponsibility` from `js/core/diagram-generator.js`)
- `ISC2 Update 2026/Domain 4/Domain 4.md` lines 170–330 (definitions, characteristics table, service-model provider/customer lists, shared table including FaaS, exam examples, deployment features, use cases, examples and considerations, "Hybrid and Multi-Cloud can coexist")
- `ISC2 Update 2026/Domain 4/DOMAIN 4.txt` (course transcript, cloud section)
- `ISC2 Update 2026/Domain 4/D4 Example.md` (multi-tenancy logical isolation; serverless qualification)

Baseline: `artifacts/reading-edit/domain-4/obj-4-3/before/obj-4-3-source-slice.md` (SHA-256 `93c4f0e2…47b2`). At baseline it was identical to the original Reading Note slice.

Status values: `verified` means the destination exists in the live slice and was checked in the rendered page with `tools/qa-domain-4-obj-4-3.mjs` (source and `--dist`).

## Three-layer ledger — Objective 4.3

### 4.3.1 `topic-4-3-cloud-characteristics`

| Academic source (location) | Educational prose destination | Visual / interactive destination | Status |
|---|---|---|---|
| Cloud = delivery of compute, storage, network and applications over a network, on demand (Domain 4.md §9; transcript) | Opening paragraph + purpose paragraph (why all five are required; virtualised-datacenter counter-example) | — | verified |
| NIST SP 800-145: all five essential characteristics are required (Reading Note L937) | Second paragraph, "ครบทั้ง 5 ประการ" | — | verified |
| On-Demand Self-Service: provision via portal or API without provider staff (Reading Note L942) | Characteristic block with example and "แยกให้ออก" line | Icon `mouse-pointer-click` | verified |
| Broad Network Access: standard mechanisms, many device types (Reading Note L949) | Characteristic block; note that access ≠ secured access | — | verified |
| Resource Pooling: multi-tenancy, logical isolation, location unknown (Reading Note L956; D4 Example) | Characteristic block plus pooling section; **corrected**: location can be chosen at country or region level | `d4-resource-pooling` (tenants, ✕ no cross-tenant path, hypervisor and access control, shared pool, Region note) | verified |
| Rapid Elasticity: scale up/out and down/in, appears unlimited (Reading Note L963) | Characteristic block; **corrected**: automatic "in some cases" | `d4-elasticity-sim` fallback table (1 instance = 100 units; fixed 3; demand 100–1,000) | verified |
| Scale up vs scale out (Reading Note L963; transcript) | Vertical vs horizontal comparison table + Scalability ≠ Elasticity note | `d4-scale-vertical` and `d4-scale-horizontal`, side by side | verified |
| Measured Service: metering, transparent, pay-as-you-go (Reading Note L970) | Characteristic block; **corrected**: monitored, controlled, reported; pay-as-you-go is common but not the only model | — | verified |
| Exam distinctions (Domain 4.md characteristic table) | "แยกคู่ที่ข้อสอบชอบสลับ" table | Quiz `d4-431-check` (2) | verified |

### 4.3.2 `topic-4-3-service-models`

| Academic source (location) | Educational prose destination | Visual / interactive destination | Status |
|---|---|---|---|
| "4 service models" (Reading Note L975) | **Corrected**: NIST defines IaaS, PaaS and SaaS; FaaS is an additional model covered by ISC2 CC 2026 | Dashed FaaS column in the stack | verified |
| IaaS: CSP handles physical, hardware, datacenter and hypervisor; customer handles Guest OS, patches, middleware, apps and data; EC2, Azure VMs, GCE (Reading Note L980–982; Domain 4.md) | IaaS section + rows | Stack column IaaS | verified |
| PaaS: CSP handles hardware, network, OS and runtime; customer handles code, data and settings; Elastic Beanstalk caveat; App Engine, App Service (Reading Note L989–991) | PaaS section + Elastic Beanstalk caveat note | Stack column PaaS (amber runtime cell = customer choices) | verified |
| SaaS: CSP manages everything; customer handles data and user access; M365, Workspace, Salesforce, Dropbox (Reading Note L998–1000) | SaaS section + rows | Stack column SaaS | verified |
| FaaS: event-driven; scale-to-zero depends on service, plan and settings; Lambda, Cloud Functions, Azure Functions (Reading Note L1007–1008; D4 Example) | FaaS section + "Serverless ยังมีเซิร์ฟเวอร์" note | `d4-faas-event-sim` (`d4-faas-flow` Event → Function → Result; trace in details: open = run, close = reset) | verified |
| Model choice (Domain 4.md exam examples) | "ถ้าโจทย์เน้นว่า…" table | Quiz `d4-432-check` (2) | verified |

### 4.3.3 `topic-4-3-shared-responsibility`

| Academic source (location) | Educational prose destination | Visual / interactive destination | Status |
|---|---|---|---|
| Misconception "provider secures everything" (Reading Note L1013) | Red alert note | — | verified |
| Shared responsibility; the line moves with the model (Reading Note L1015) | Paragraph | — | verified |
| Security OF the Cloud: datacenter, hardware, power, core network, hypervisor (Reading Note L1019) | OF column | OF/IN two-column figure | verified |
| Security IN the Cloud: data, firewall settings, user permissions, applications (Reading Note L1026) | IN column | OF/IN two-column figure | verified |
| Data Policy / IAM Policy = customer decisions, not operating Storage/IAM (Reading Note L1030; `cloudSharedResponsibility`) | "Data Policy และ IAM Policy…" section | — | verified |
| 8-layer matrix On-Prem/IaaS/PaaS/SaaS (Reading Note L1036–1045) | Matrix intro | Matrix table (C / P / P†) with FaaS added as a teaching extension; PaaS runtime P† | verified |
| Slides shared table incl. FaaS (Domain 4.md) | "ประเด็นที่ต้องประสานร่วมกัน" comparison cards (the "ตามสไลด์" wording was removed after the final review) + note on what "shared" means | — | verified |
| Tip callout: customer keeps data and IAM decisions in every model (Reading Note L1047–1056) | Callout kept | — | verified |
| Incident ownership examples (Domain 4.md exam examples) | "อ่านโจทย์แบบผู้สอบ" table | Explorer `d4-responsibility-explorer` (5 disclosures); quiz `d4-433-check` (5) | verified |

### 4.3.4 `topic-4-3-deployment-models`

| Academic source (location) | Educational prose destination | Visual / interactive destination | Status |
|---|---|---|---|
| NIST: four deployment models (Reading Note L1060) | Intro paragraph | — | verified |
| Public: open to general public; NIST ownership wording; AWS/Azure/GCP; multi-tenant, cost and flexibility (Reading Note L1065–1066) | Public section; **corrected**: "or large industry group" dropped (final NIST text) | `d4-deploy-public` | verified |
| Private: single organization, on-prem or third-party hosted; control but not automatically more secure; regulated workloads (Reading Note L1073–1074) | Private section + slide examples (VMware, Azure Stack, with current product names) | `d4-deploy-private` | verified |
| Hybrid: NIST two or more distinct infrastructures (private, community or public) with portability; on-prem is not automatically private cloud; cloud bursting (Reading Note L1081–1082) | Hybrid section + bursting-cycle paragraph (monitor → threshold → burst → return → release) + prerequisites list | `d4-deploy-hybrid`; `d4-bursting-sim` fallback (private 500 rps, public 500 rps, demand 100–1,000) | verified |
| Community: shared mission, law, policy or security; hospital and bank examples (Reading Note L1089–1090) | Community section | `d4-deploy-community` | verified |
| Features, use cases, considerations per model (Domain 4.md) | Comparison cards (5 dimensions × 4 models) | Quiz `d4-434-check` (2) | verified |

### 4.3.5 `topic-4-3-hybrid-vs-multicloud`

| Academic source (location) | Educational prose destination | Visual / interactive destination | Status |
|---|---|---|---|
| Exam tests the distinction (Reading Note L1095) | Intro | — | verified |
| Hybrid: different kinds (Private + Public) linked; customer DB private, storefront on AWS (Reading Note L1100) | Rows + side-by-side figure | `d4-hvm-hybrid` (green integration link) | verified |
| Multi-Cloud: multiple public CSPs; lock-in, resilience (Reading Note L1107) | Rows; lock-in/DR note; **corrected** example: compute on AWS, AI on Azure, analytics on Google Cloud (ISC2 Domain 4.md) | `d4-hvm-multi` (no integration required) | verified |
| Comparison table: Core Architecture, Primary Goal, Integration Level, Exam Trigger (Reading Note L1113–1118) | Table kept with all four dimensions | — | verified |
| "Hybrid and Multi-Cloud can coexist" (Domain 4.md) | Classifier note + boundary cases | `d4-cloud-classifier` (9 cases in disclosures, including the boundary cases "none", "private + AWS not linked" and "private + 2 public not linked"); quiz `d4-435-check` (2) | verified |

### 4.3.6 `topic-4-3-cloud-network-controls`

| Academic source (location) | Educational prose destination | Visual / interactive destination | Status |
|---|---|---|---|
| Software-defined network security (Reading Note L1121) | Intro | — | verified |
| VPC/VNet: CIDR, subnets, route tables (Reading Note L1126) | Component rows | `d4-vpc-architecture` (10.0.0.0/16; three /24 subnets; IGW, NAT GW, LB, app, DB, SG, NACL; paths ① ② ③; DB has no default route) | verified |
| Public subnet → IGW; LB and bastion (Reading Note L1133) | Public vs private table + misconceptions note | Same figure, route badges | verified |
| Private subnet: no direct IGW route; DB here; NAT GW (IPv4), NAT instance, egress-only IGW (IPv6) (Reading Note L1134) | Table + NAT options rows: zonal (public subnet, one AZ) and regional (no subnet, multi-AZ) modes verified against the current AWS VPC User Guide on 2026-12-06; transition sentence "public/private is decided by the route table" | Route table evidence (grouped per subnet) | verified |
| Security Group: stateful, on resource/ENI, not guest-OS firewall, allow-only (Reading Note L1141) | SG/NACL/NSG comparison cards; side-by-side walkthrough of one HTTPS connection (SG connection tracking vs NACL per-packet outbound evaluation) | `d4-sg-nacl-nested`; `d4-sg-nacl-sim` (4 prediction disclosures, client:49152 → server:443) | verified |
| NACL: subnet level, stateless, allow and deny, rule-number order; Azure NSG stateful, allow/deny, subnet or NIC (Reading Note L1142) | Comparison cards + NACL inbound/outbound rule tables (`*` final deny, ephemeral 1024–65535) | Same | verified |
| — | Synthesis | Quiz `d4-436-check` (3) and `d4-43-synthesis` (8) | verified |

Final educational refinement (2026-12-06) re-verified every row above against the regenerated slice; additions in that pass are explanatory (purpose, why-choose, bridges, mechanisms) and the NAT gateway mode clarification. Nothing from the source slice was removed. All 24 quiz questions are new, original practice questions.

## Three-layer ledger — Objective 4.1 (Agent 01, 2026-12-06)

Read-only academic sources:

- `content/isc2-cc-2026/reading/domain-4.md`, `obj-4-1` section (identical to the pre-transformation Reading Note (Edit) slice)

Baseline: `artifacts/reading-edit/domain-4/obj-4-1/before/original-slice.md`.

Full unit-by-unit mapping and the academic correction ledger (36 rows) are in `objective-4-1-transformation.md`. Status `verified` means:

- the destination exists in the live slice;
- the term check passed (all 132 bold-term units of the original are present, and all 15 port rows are present);
- the topic passed `tools/qa-domain-4-obj-4-1.mjs`.

| Topic | Academic source units | Educational prose destination | Visual / interactive destination | Status |
|---|---|---|---|---|
| 4.1.1 `topic-4-1-fundamentals-topologies` | Network definition; LAN/WAN/WLAN/PAN/MAN; Intranet/Extranet/Internet; collision vs broadcast domains | Definition, scope rows, access rows, full-duplex aside | `d41-scope`, `d41-access`, `d41-dom-hub/switch/router/vlan`, static `d41-domain-explorer`, quiz `d4-411-check` (2) | verified |
| 4.1.2 `topic-4-1-osi-model` | 7 layers (function, PDU, devices, protocols); TLS/RPC; copper vs fiber with photo and attribution; encapsulation/decapsulation | OSI stack rows, TLS/RPC aside, copper/fiber cards, original figure (revised caption) | `d41-encap`, static `d41-encap-explorer`, quiz `d4-412-check` (2) | verified |
| 4.1.3 `topic-4-1-tcp-ip-mapping` | OSI↔TCP/IP table (5 columns); ARP placement | Dimension cards, ARP note, "why both" rows | `d41-osi-tcpip` (OSI left, TCP/IP right), static `d41-mapping-explorer`, quiz `d4-413-check` (2) | verified |
| 4.1.4 `topic-4-1-ipv4-cidr-nat` | IPv4 format; CIDR and host math; classes; RFC 1918/loopback/APIPA; NAT/PAT; tip callout | CIDR text plus formulas, class rows, range table, NAT rows, callout preserved | `d41-ipv4-bits`, `d41-classes`, `d41-nat` plus PAT table, precomputed `d41-subnet-calc`, quiz `d4-414-check` (2) | verified |
| 4.1.5 `topic-4-1-ipv6-architecture` | 128-bit/hex/compression; IPsec; multicast/anycast; SLAAC; Dual-Stack/Tunneling/NAT64 | Compression and feature rows, IPv4/IPv6 table, IID and DHCPv6 asides, 6to4/Teredo aside | `d41-ipv6-bits`, `d41-slaac`, `d41-ds`/`d41-tunnel`/`d41-nat64`, quiz `d4-415-check` (2) | verified |
| 4.1.6 `topic-4-1-tcp-vs-udp` | TCP and UDP properties; handshake; comparison table; banking vs meeting scenario | Cards, extended table, scenario preserved with clarifications | `d41-seq-tcp`/`d41-seq-udp`, `d41-loss`, static `d41-loss-sim`, quiz `d4-416-check` (2) | verified |
| 4.1.7 `topic-4-1-ports-multiplexing` | Port definition; socket; ranges; 15-row service table | 5-tuple note, range rows, grouped service tables (all rows kept; 587/465 supplementary), secure alternatives | `d41-mux`, `d41-port-ranges`, reference note `d41-port-ref`, quiz `d4-417-check` (2) | verified |
| 4.1.8 `topic-4-1-network-devices` | Hub/Switch/Router and risks; firewall types; IDS vs IPS; SQLi scenario; proxies | Device rows (Bridge/AP supplementary), MAC-flooding aside, firewall table, scenario preserved, proxy rows | `d41-devices`, `d41-ids`/`d41-ips`, static `d41-ids-ips-sim`, `d41-proxy`, quiz `d4-418-check` (2) | verified |
| 4.1.9 `topic-4-1-wireless-security` | 802.11 bands/standards; WEP→WPA3; Personal/Enterprise; myths callout; Bluetooth threats; VPN types; AH/ESP; coffee-shop scenario | Parts 1–4 rows/cards/tables, callout preserved, scenario corrected (gateway, not end-to-end) | `d41-bands`, `d41-vpn`, quiz `d4-419-check` (2) | verified |
| 4.1.10 `topic-4-1-network-threats-iot` | DDoS/MITM and other threats; segmentation; OT/ICS; Purdue (optional); ICS paths; IoT | Threat grid, VLAN note, OT/ICS rows, IT vs OT table, IoT and protection rows | `d41-ddos`/`d41-mitm`, `d41-seg-flat`/`d41-seg-split`, static `d41-seg-explorer`, `d41-purdue` (supplementary), `d41-iot`, quiz `d4-4110-check` (2) | verified |
| — | Synthesis | — | Quiz `d4-41-synthesis` (6) | verified |

## Final quality review & targeted refinement (2026-12-07)

Full record: [domain-4-final-refinement.md](domain-4-final-refinement.md). Evidence: `artifacts/reading-edit/domain-4/final-refinement/` (before/after).

| Source item (D4 Example) | Status | Location |
|---|---|---|
| §2.11 NTP 123, LDAP 389, LDAPS 636, Kerberos 88 | Added (เสริม) | 4.1.7 port tables |
| §2.12 DNS record types, DNS poisoning, DNSSEC, DHCP DORA, rogue DHCP / snooping | Added (เสริม) | 4.1.7 aside |
| §2.10 WPS, Rogue AP | Added (เสริม) | 4.1.9 aside |
| §4.2 Type 1 / Type 2 hypervisor, containers | Added (เสริม) | 4.3.1 aside |
| §4.6 encryption, key management (KMS/HSM), classification, masking / tokenization, private endpoints, logs | Added (เสริม) | 4.3.6 aside |
| §4.7 cloud threats (8) and controls | Added (เสริม) | 4.3.6 card table |
| §4.8 Region, AZ, redundancy, failover, RTO / RPO, restore testing, backup ≠ HA | Added (เสริม) | 4.3.6 aside |

Chrome verification: 4.1 QA 160 states PASS, 4.3 QA 96 states PASS, dist browser D4/D5 PASS, contract, navigation and persistence PASS (final state). Status: Ready for human acceptance.
