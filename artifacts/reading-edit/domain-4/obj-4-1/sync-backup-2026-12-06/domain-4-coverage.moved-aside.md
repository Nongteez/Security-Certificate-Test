# Domain 4 Reading Note (Edit) — Source Coverage Ledger

Owner: Agent 01. Scope recorded: **Objective 4.3** (`obj-4-3`, six topics) and **Objective 4.1** (`obj-4-1`, ten topics; section at the end). Objective 4.2 and the Domain 4 Review are not transformed, so this ledger has no entries for them.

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
