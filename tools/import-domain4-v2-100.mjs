// Historical first import of the user-supplied Domain 4 V2 bank.
// The 130-item editorially reviewed release is reproduced with publish-domain4-v2-reviewed.mjs.
// This importer deliberately refuses to overwrite existing V2 records.
// Source wording, options, key and Thai reasoning are retained; English reasons are added below.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

// Each row contains A/B/C/D reasons in source option order.
const englishReasons = `
1|TLS keys protect secure sessions, not gateway selection.|MAC aging controls switch table entries, not the host default route.|NTP intervals affect clock synchronization, not routing.|The default gateway identifies the router used to reach remote networks; replace the obsolete address.
2|Hybrid cloud combines distinct cloud infrastructures; shared requirements alone do not establish this.|Public cloud is available for general public use.|Community cloud serves organizations with shared concerns such as compliance requirements.|Private cloud is reserved for one organization rather than several independent hospitals.
3|The TCP/IP Internet layer handles IP addressing and routing, corresponding to OSI Network functions.|Application handles application services rather than IP routing.|Link handles delivery over the local network link.|Transport handles end-to-end transport protocols such as TCP and UDP.
4|Two departments in one exclusive cloud do not establish a hybrid composition.|Public cloud is available to the general public, unlike the exclusive cloud described.|Community cloud serves a community of organizations, not simply departments of one company.|Private cloud can serve multiple departments while remaining exclusive to one organization.
5|NTP stratum describes time-source hierarchy, not gateway assignment.|DHCP options distribute network settings, including the default gateway; check the supplied values.|Syslog severity classifies event messages, not client network configuration.|TLS ciphers protect sessions rather than distribute gateway settings.
6|SFTP transfers files and NTP synchronizes time; this does not match the required order.|NTP synchronizes clocks, so it does not meet the first requirement.|Syslog sends event messages and SFTP securely transfers the nightly archive.|SNMP monitors or manages devices and DNS resolves names, rather than providing this pairing.
7|Disabling tests removes evidence without fixing the permitted flows.|Bandwidth does not determine whether access policy is enforced.|A controller screenshot shows intended configuration rather than actual forwarding behavior.|Verify that data-plane devices implement the controller policy and actually reject prohibited flows.
8|Moving data without review does not establish compliant access controls.|Check dataset permissions and audit evidence for the customer-controlled workload; provider certification alone is insufficient.|Provider certification does not demonstrate that customer dataset permissions are correct.|Training speed does not establish compliance or protect dataset access.
9|DNS naming does not create a route between VLANs.|Cross-VLAN communication needs Layer 3 routing with appropriate access rules.|Additional MAC entries do not provide inter-VLAN routing.|A faster port does not remove logical network boundaries.
10|Billing reports do not demonstrate operating-system patching.|A hypervisor patch report does not demonstrate guest OS remediation.|Physical access evidence does not verify guest OS fixes.|Verify guest OS remediation separately; IaaS hypervisor maintenance does not patch the customer's guest OS.
11|A shared administrator account broadens access without preserving individual workload policy.|Identity-based policy can follow each workload when it moves between physical hosts.|DNS aliases do not enforce workload access rules.|Rules tied only to a fixed physical port may not follow a migrated workload.
12|The cloud is reserved for one company, rather than a community of organizations.|An off-premises location alone does not establish hybrid cloud.|Vendor ownership does not imply general public availability.|Exclusive use by one organization defines private cloud; ownership and location can vary.
13|An established VPN session does not prove continued endpoint compliance.|Reevaluate device posture and suspend resource access when the required protection stops.|Waiting until the next login leaves a currently noncompliant device authorized.|Internal location does not automatically justify access under Zero Trust.
14|Disabling connection tracking does not limit access to the approved service.|Restrict outbound access to the required destination and port to apply least privilege.|Allowing all outbound traffic exceeds the application requirement.|Opening inbound HTTPS does not implement the required outbound restriction.
15|Just Works pairing provides limited protection against active man-in-the-middle attacks because it lacks strong peer authentication.|Just Works does not guarantee the identity of the intended peer.|Bluetooth still uses radio communication with this pairing method.|Just Works can support encryption; encryption and authenticated pairing are separate properties.
16|TCP port numbers belong to the Transport layer, OSI Layer 4.|Application describes application services rather than TCP port fields.|Network supplies IP addressing and routing information.|Data Link supplies local-link framing and MAC addressing.
17|Another tool using the same compromised account retains the shared dependency.|Disabling alerts reduces detection rather than administrative coupling.|A longer password does not separate privileges once the shared account is compromised.|Separate least-privilege credentials reduce the shared administrative failure path.
18|SNMP traps alone do not secure the existing Syslog message transport.|Syslog over TLS protects sensitive log messages in transit.|Plain FTP does not protect confidentiality and is not a secure Syslog transport.|NTP peers synchronize clocks rather than protect log content.
19|Remove the obsolete pairing to revoke the accessory's previously established trust.|Disabling discoverability alone does not revoke an existing pairing.|Increasing radio power does not revoke authorization.|Renaming the accessory does not remove its pairing credentials.
20|SNMPv2c community strings do not provide encrypted management traffic.|NTP provides time synchronization rather than encrypted SNMP management.|SNMPv3 authPriv provides both authentication and privacy through encryption.|Plain Syslog does not provide encrypted SNMP management.
21|DNS aliases do not expose encrypted payloads to the sensor.|Disabling encryption everywhere introduces unnecessary confidentiality risks.|Use appropriate endpoint or application telemetry to obtain visibility where the data can be inspected.|Lack of payload visibility does not demonstrate absence of threats.
22|Public cloud describes service availability, not public readability of all customer data; private records can remain access-controlled.|Private customer records alone do not establish a hybrid composition.|Restricted data access does not make a generally available cloud infrastructure private.|Private records alone do not create a community cloud.
23|An alert increase during a rollout is insufficient to declare every host compromised.|Validate the rollout activity and carefully tune the baseline to reduce false positives while retaining detection.|Ignoring future anomalies removes useful warning signals.|Disabling all alerts sacrifices detection rather than distinguishing legitimate change.
24|Restrict the customer workload's network paths so AI training cannot reach unrelated production systems.|Provider GPU host security does not prove correct customer subnet isolation.|File encryption does not restrict network paths to production systems.|More GPU capacity does not enforce segmentation.
25|Encrypting filenames alone leaves file contents and control exchanges insufficiently protected.|FTPS uses TLS, whereas SSH keys are associated with SSH-based protocols such as SFTP.|Plain FTP fallback would violate the encryption requirement.|Explicit FTPS needs TLS protection on both control and data channels to protect commands and file contents.
26|Rapid elasticity describes capacity adjustment rather than access from different client types.|Broad network access provides cloud capabilities through standard mechanisms usable by different client devices.|Resource pooling describes shared provider resources rather than client access methods.|Measured service describes monitoring and reporting consumption.
27|MAC filtering does not remediate a firmware vulnerability.|A longer WPA3 password does not fix vulnerable access-point firmware.|Apply a verified firmware update to address the known flaw and verify operation.|Changing the SSID does not correct firmware code.
28|Independent approval separates changing firewall rules from authorizing the same change.|Shared accounts weaken accountability and do not separate approval duties.|Broader privileges increase the conflict rather than separate duties.|Removing logs reduces evidence and accountability.
29|A region change alone does not prove secure application settings.|Compute capacity does not demonstrate configuration controls.|A provider report cannot substantiate controls outside its stated scope.|Collect evidence for customer-controlled settings separately from provider infrastructure assurance.
30|An installer success message alone does not verify remediation or safe controller behavior.|Skipping operational checks leaves safety and effectiveness unverified.|Verify that the patch resolves the flaw and that the controller operates safely after the approved shutdown.|Removing monitoring reduces visibility into post-patch problems.
31|Communication between subnets requires correct gateways and routing; check these before unrelated services.|NTP synchronizes time rather than provides inter-subnet forwarding.|DNS caching alone does not establish a route between hosts.|Frame size can affect traffic but does not establish the required gateway and routing configuration.
32|An ACL at the routing boundary can restrict guest access to the server while retaining required routes.|Changing a route metric alone does not define which guests may access the server.|Removing cached names does not enforce network authorization.|Switch capacity does not restrict access between routed networks.
33|Independent power paths reduce the common power failure dependency between redundant servers.|A hostname change does not change the power dependency.|Another server on the same supply remains exposed to the same failure.|Disk capacity does not provide independent power.
34|SSH provides secure interactive remote administration of the Linux server.|SFTP alone supplies file transfer rather than the requested interactive administration.|FTPS secures file transfer rather than interactive shell access.|An SNMP trap sends an event notification rather than an administrative shell.
35|A three-interface firewall can implement a DMZ; verify zone rules and assess the shared firewall's resilience.|One firewall may remain a single point of failure despite having multiple zones.|Merging the zones removes the intended separation.|A DMZ does not universally require two firewalls; architecture and risk determine the design.
36|Broad network access describes access mechanisms rather than independent provisioning.|On-demand self-service lets a consumer provision capabilities without provider staff interaction.|Measured service concerns usage measurement and reporting.|Resource pooling concerns shared resource allocation across consumers.
37|Link speed does not enforce isolation between VLANs.|Restrict inter-VLAN access to the necessary flows; VLAN separation alone is insufficient when routing allows everything.|A second switch does not correct permissive routing policy by itself.|Renaming a VLAN does not enforce access restrictions.
38|Authentication alone does not justify database access for every host.|Perimeter NAT does not enforce workload-specific database permissions.|Replicas improve capacity or availability rather than narrow access.|Default-deny policy with explicit workload exceptions limits database access to business requirements.
39|A VPN tunnel alone does not scope which APIs the service account may use.|A shared administrative token grants excessive and poorly attributable access.|Limit the service account to the required API to apply least privilege.|Internal APIs should not be automatically trusted or universally accessible.
40|Hiding a hostname does not enforce access controls.|Permit only the required HR application flows rather than all HR workstations.|A larger subnet does not narrow access to the payroll server.|Allowing the entire HR network exceeds the stated application requirement.
41|Renaming the IDS does not add blocking capability.|Passive capture observes traffic without inline blocking.|Consider an inline IPS with tested rules when active blocking is required.|DNS caching does not enable intrusion prevention.
42|Reusing the same credential preserves the shared compromise path.|Separate administrative credentials and privileges to reduce common failure across controls.|Disabling monitoring removes a defense rather than improves independence.|Firewall speed does not separate administrative trust.
43|Denying valid replies would break the authorized outbound connection.|Permanently opening all ephemeral ports is broader than necessary.|Allow replies that match the state of the internally initiated HTTPS connection.|Source port 443 alone does not prove a packet belongs to an authorized session.
44|SSH-based SFTP normally uses TCP, not UDP, on port 22.|Explicit FTPS uses TLS rather than the required SSH transport.|Permit authorized SFTP over TCP 22 to support the required SSH-based file transfer.|Plain FTP on TCP 21 does not meet the SSH requirement.
45|IP alone does not ensure reliable, ordered delivery of every byte.|DNS resolves names rather than guarantees file delivery.|TCP provides reliable, ordered byte-stream delivery needed before restoration.|UDP alone does not guarantee delivery or ordering.
46|Changing the source port does not correct certificate identity.|Reject the hostname mismatch and investigate whether the connection reaches the intended authenticated service.|Ignoring the mismatch defeats an important server-identity check.|Increasing a TCP timeout does not fix certificate identity.
47|Backup encryption does not restrict scanning between live internal hosts.|Public DNS records do not control internal lateral traffic.|Internet bandwidth does not restrict internal connections.|Restrict internal flows to reduce lateral movement from the compromised workstation.
48|A third cloud sharing the same identity service retains the dependency.|Additional application servers do not restore a failed identity dependency.|Faster failover does not solve an identity failure common to both clouds.|Improve identity-service resilience and test recovery across the cloud failover design.
49|Application authorization must check whether each user may access the requested records.|Firewall throughput does not determine record-level permissions.|Another HTTPS port rule does not enforce application authorization.|NAT translates addresses rather than authorizes access to records.
50|Verify the listening process and its business need; a port number is a clue rather than proof of service identity or approval.|A DNS change does not identify or authorize the listening process.|An unexpected listening port alone does not confirm malware.|A familiar port number does not establish that a service is approved.
51|DNS caching does not explain disagreement about when TLS begins.|Clock drift does not explain this TLS negotiation sequence.|Implicit FTPS starts TLS immediately, whereas explicit FTPS upgrades with AUTH TLS; align client and server modes.|SFTP uses SSH rather than the described FTPS negotiation.
52|Disabling certificate checks does not make SFTP compatible with FTPS.|Use an FTPS client compatible with the server's implicit TLS mode.|A password change does not resolve incompatible protocols.|TCP window size does not reconcile SSH-based SFTP with TLS-based FTPS.
53|Application authorization must restrict each customer to records they are permitted to read.|DNS resolves service names rather than record permissions.|TLS protects transport but does not decide which records a user may access.|TCP reliability does not enforce application access rights.
54|Correct the bucket's access policy to prevent unauthorized anonymous reads.|Physical locks do not correct a cloud bucket's anonymous access policy.|Rotating a key alone does not revoke permitted anonymous reads.|Storage capacity does not restrict access.
55|NTP does not define FTPS file-data connections.|FTPS uses separate control and data channels; verify rules for the negotiated data connections.|Implicit FTPS control uses TCP; opening UDP 990 does not fix its data path.|Changing DNS does not fix blocked negotiated data connections after successful login.
56|Permanent administrator access exceeds the user's role.|Internal network location does not grant authorization.|Deny the resource request when the employee lacks the required role permissions.|Successful MFA authenticates the user but does not grant every resource permission.
57|TLS protects sessions rather than separates Layer 2 broadcast domains.|DNS aliases name systems rather than create broadcast boundaries.|Separate VLANs create distinct Layer 2 broadcast domains on shared physical switching infrastructure.|PAT translates addresses and ports rather than separates switch broadcast domains.
58|Measured service concerns usage accounting rather than shared allocation.|On-demand self-service concerns consumer provisioning without provider interaction.|Broad network access concerns standard access methods.|Resource pooling dynamically allocates shared provider resources among multiple consumers.
59|A source port alone does not establish authorized connection state.|A source port does not authenticate the sender.|A permanent exception would bypass the intended connection policy.|Under the stated default-deny policy, reject traffic that lacks an allowed rule or valid tracked state.
60|A channel change does not strengthen authentication.|Stronger radio signals do not improve credential security.|Use strong WPA2 or WPA3 authentication; hiding an SSID does not substitute for access security.|Hiding the SSID again does not address weak authentication.
61|NTP synchronizes time rather than collects interface counters.|SNMP polling retrieves management counters such as interface utilization.|SFTP transfers files rather than queries live device counters.|Syslog forwards event messages rather than polling utilization counters.
62|The scenario says the network path works; the reported failure concerns the TCP connection.|TCP connection establishment and port information belong to the Transport layer.|Data Link handles local frames rather than TCP connection establishment.|Presentation functions do not establish a TCP transport connection.
63|Review the business need and approve only a narrowly scoped exception to default deny.|Unreviewed temporary permission bypasses the approval requirement.|Removing default deny unnecessarily broadens access.|Allowing an entire subnet is broader than a specific service requirement.
64|Channel width changes radio performance rather than access authentication.|Wi-Fi 6 capability does not automatically correct weak credentials.|Improve the authentication configuration; radio generation alone does not establish secure access.|Hiding an SSID does not strengthen weak credentials.
65|Session functions do not supply local Ethernet destination addressing.|Correct IP addresses do not resolve a wrong local MAC address.|Transport port and reliability functions do not select the local frame destination.|MAC addressing and local frame delivery belong to the Data Link layer.
66|Disabling encryption weakens protection without verifying the peer.|Accepting without comparison defeats the numeric-comparison check.|Verify that both devices display the same code before accepting pairing.|Switching to Just Works removes the numeric verification rather than uses it.
67|More log retention does not add detection of previously unknown patterns.|Complement signature matching with anomaly detection to identify suspicious deviations requiring investigation.|Missing a signature match does not prove traffic is safe.|Removing all signatures discards useful known-pattern detection.
68|A mitigation does not mean the vulnerable software has been fixed.|Removing restrictions restores exposure during the patch delay.|Ignoring the maintenance plan leaves permanent remediation untracked.|Record the compensating mitigation and track safe permanent remediation through the maintenance window.
69|Using two public providers does not establish a restricted community cloud.|Public-provider use does not establish exclusive private-cloud infrastructure.|Multiple providers alone do not establish a hybrid composition with portability integration.|This is multi-cloud use; distinct providers without the stated integration are not necessarily hybrid cloud.
70|Static one-to-one NAT alone does not multiplex many simultaneous clients onto one address.|VLANs divide broadcast domains rather than distinguish shared-address transport connections.|PAT uses translated port mappings to distinguish connections sharing a public IPv4 address.|DNS resolves names rather than multiplexes client connections.
71|Community cloud describes who shares the cloud rather than who manages its OS.|IaaS gives the customer control of guest operating systems, including installation and patching.|SaaS provides a managed application rather than customer control of its OS.|PaaS manages the underlying platform rather than allowing the described custom OS administration.
72|More MAC entries do not prevent copying an approved address.|A hidden network name does not authenticate a connecting device.|Use strong authentication beyond MAC filtering because MAC addresses can be spoofed.|Changing the radio channel does not stop MAC spoofing.
73|Application startup alone does not demonstrate database availability.|Disabling failover does not restore the missing dependency.|Validate database recovery and dependent services so the complete application can operate in the second region.|Additional front ends do not recover the unavailable database.
74|Broad network access describes how clients connect rather than consumption reporting.|Resource pooling describes shared allocation rather than usage measurement.|Rapid elasticity describes changing capacity rather than reporting consumption.|Measured service monitors and reports resource consumption such as storage and compute usage.
75|IPv4 NAT does not enforce IPv6 policy.|More IPv4 logging does not block the unwanted IPv6 traffic.|DNS TTL does not control network access.|Apply and test equivalent restrictions for IPv6 to close the dual-stack policy gap.
76|The ISP does not administer application user roles.|Provider hardware staff do not assign the customer's user privileges.|A data-center guard does not manage SaaS application permissions.|The customer administrator must correct customer-controlled user permissions and apply least privilege.
77|Rapid elasticity expands and contracts capacity in response to demand.|Resource pooling concerns shared resource allocation rather than the described demand response.|Broad network access concerns standard client access mechanisms.|Measured service concerns usage monitoring rather than automatic scaling.
78|An invoice does not verify successful recovery under load.|The existence of standby resources does not prove they can take over.|Backup retention alone does not validate failover behavior.|Test failover and recovery under representative load to verify operational readiness.
79|Absence of a known signature does not justify dismissing an anomaly.|An unusual pattern alone does not confirm compromise.|Disabling baseline monitoring removes useful behavioral visibility.|Investigate the anomaly and gather evidence before deciding whether it is malicious.
80|More address translations do not correct the permissive access policy.|A subnet label does not enforce restrictions.|DNS TTL does not enforce inbound authorization.|Restrict the firewall policy; address translation alone does not provide the required access enforcement.
81|TCP replies use TCP rather than requiring UDP.|A stateless firewall evaluates packets independently and does not automatically recognize return traffic as established state.|DNS does not determine the TCP reply-state behavior described.|TLS does not hide the routing IP headers from this firewall.
82|VLAN names do not restore host-agent enforcement.|Dashboard policy alone does not prove that the host agent enforces it.|Verify actual enforcement and isolate affected workloads if necessary while correcting the failed control.|CPU allocation does not demonstrate enforcement of workload rules.
83|A hardware vendor does not maintain the customer's application code.|A provider OS team maintains its platform scope rather than the customer's code.|The customer application team remains responsible for its own application code in PaaS.|A network carrier does not correct customer application logic.
84|Reduce exposure with compensating restrictions and plan remediation that preserves physical safety.|An immediate restart may create the physical safety risk stated in the scenario.|Waiting without controls leaves avoidable exposure.|Closing the finding does not remove the vulnerability.
85|Messages already arrive; collection capacity does not correct clock drift.|Synchronize systems with an approved NTP source to correct inconsistent event timestamps.|Copying logs with SFTP does not synchronize their source clocks.|More SNMP polling does not adjust server time.
86|PaaS provides a managed runtime platform on which the customer deploys code.|An unmanaged IaaS VM leaves runtime and OS administration to the customer.|SaaS email is a ready-to-use application rather than a platform for deploying the developer's code.|Private cloud describes deployment scope rather than managed runtime capabilities.
87|Add internal monitoring to observe east-west traffic between internal servers.|External DNS does not add visibility to internal server traffic.|More gateway logging cannot reveal flows that never traverse the gateway.|Changing the public IP does not change internal monitoring coverage.
88|DHCP distributes network settings rather than directly resolves queried names.|DNS resolves hostnames; working direct-IP connections point to checking name resolution.|NTP synchronizes clocks rather than resolves names.|SNMP monitors or manages devices rather than resolves hostnames.
89|Permanent unrestricted access exceeds the two-hour maintenance requirement.|Direct public controller exposure creates unnecessary risk.|A shared administrator password weakens accountability and does not limit the access window.|Provide time-limited monitored maintenance access to reduce exposure while supporting the authorized task.
90|A perimeter firewall alone may not inspect traffic between workloads inside the same VLAN.|Allowing the whole VLAN grants unnecessary database access.|Workload-specific rules restrict database access to the individual workload that needs it.|Blocking internet access alone does not restrict internal east-west database traffic.
91|Hybrid cloud connects distinct cloud infrastructures while supporting application or data portability.|The scenario includes a public cloud as well as a private cloud.|The scenario describes linked deployment infrastructures rather than a shared organizational community.|SaaS is a service model rather than this deployment composition.
92|A public database subnet unnecessarily increases exposure.|Place the web service in a DMZ and allow only required flows to the protected database.|DNS filtering alone does not enforce the database network path.|Unrestricted DMZ-to-internal access expands opportunities for lateral movement.
93|IP routing forwards packets between subnets and should be checked for the failed remote path.|MAC learning supports local frame forwarding, which is already working.|Data encoding does not choose IP routes.|Session management does not forward IP packets across subnets.
94|Hybrid cloud describes a deployment composition rather than a ready-to-use email application.|SaaS delivers the ready-to-use application the employees need.|IaaS supplies infrastructure requiring additional application administration.|PaaS supplies a development/runtime platform rather than the requested finished application.
95|Retransmission improves delivery reliability rather than confidentiality.|Flow control regulates sending rate rather than encrypts content.|Sequence numbers support ordered delivery rather than hide payloads.|Encryption in transit supplies the missing confidentiality; TCP alone does not encrypt the file.
96|TLS over TCP retains TCP's reliable ordered delivery and potential waiting for retransmissions.|TCP retransmission and ordering can delay delivery when stale readings have little value.|UDP suits independent time-sensitive readings when occasional loss is acceptable and transport retransmission is not required.|SFTP is a secure file-transfer protocol rather than a transport for these independent live readings.
97|A longer encryption key does not remove read permission from an authorized developer.|Provider uptime does not establish appropriate dataset permissions.|Restrict dataset access by role to correct excessive authorization despite encrypted storage.|Compute capacity does not correct data access rights.
98|Public DNS does not determine the switch's local forwarding port.|TCP retransmission does not select the switch port for a destination MAC.|Cloud billing does not explain local Ethernet forwarding.|Check the MAC address table because the switch uses it to map destination MAC addresses to local ports.
99|Verified digital signatures support evidence of source authenticity and integrity for the stored log.|More NTP servers may improve time resilience but do not authenticate log content.|Additional copies can also be altered and do not themselves prove source authenticity.|Matching DNS records do not prove the stored log's content or origin.
100|Deployment models describe who uses the cloud, while service models describe what capability is delivered; SaaS can run in a community cloud.|SaaS does not replace or eliminate the deployment model.|SaaS is not restricted to public-cloud deployment.|Shared clouds are not restricted to IaaS; service and deployment models are different dimensions.
`.trim().split('\n').map(line => {
  const [number, ...reasons] = line.split('|');
  assert.equal(reasons.length, 4, `English reasons for ${number}`);
  return { number: Number(number), reasons };
});

const sourcePath = 'ISC2 Update 2026/Domain 4/ISC2_CC_Domain4_V2_100.md';
const source = fs.readFileSync(sourcePath, 'utf8');
const hash = createHash('sha256').update(source).digest('hex');
const matches = [...source.matchAll(/^## (D4-V2-\d{3})\r?\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)];
assert.equal(matches.length, 100);
assert.equal(englishReasons.length, 100);
const field = (block, name) => block.match(new RegExp(`\\*\\*${name}:\\*\\* (.+)`))[1].trim();
const metadataPath = 'data/certs/isc2/cc/versions/next-bank/question-metadata.json';
const metadataOriginal = fs.readFileSync(metadataPath, 'utf8');
const metadata = JSON.parse(metadataOriginal);
assert.ok(!metadata.some(m => m.id >= 1134), 'Import already applied or IDs in use');
const topics = {
  'AI': '4.3', 'Availability': '4.2', 'Cloud characteristics': '4.3',
  'Cloud deployment': '4.3', 'Cloud service': '4.3', 'Defense in depth': '4.2',
  'Detection': '4.1', 'File transfer': '4.1', 'Firewall': '4.1',
  'IP NAT PAT': '4.1', 'Microsegmentation': '4.2', 'OSI': '4.1',
  'OT': '4.1', 'Protocols': '4.1', 'Routing': '4.1', 'Segmentation': '4.2',
  'TCP UDP TLS': '4.1', 'Wireless': '4.1', 'Zero Trust': '4.2'
};
const added = matches.map((match, i) => {
  const [raw, sourceId, b] = match;
  const id = 1134 + i;
  assert.equal(englishReasons[i].number, i + 1);
  const en = englishReasons[i].reasons;
  const correct_idx = 'ABCD'.indexOf(field(b, 'Correct Answer'));
  const explanation_th = field(b, 'Explanation TH');
  const thMatches = [...explanation_th.matchAll(/([A-D])\. (ถูก|ผิด) — (.*?)(?=; [A-D]\. |$)/g)];
  assert.equal(thMatches.length, 4, sourceId);
  const th = thMatches.map((m, idx) => {
    assert.equal(m[1], 'ABCD'[idx]);
    assert.equal(m[2] === 'ถูก', idx === correct_idx);
    return m[3];
  });
  const topic = b.match(/^- Topic: (.+)/m)[1].trim();
  const start = source.slice(0, match.index).split('\n').length;
  const options = [...b.matchAll(/^- [A-D]\. (.+)/gm)].map(m => m[1].trim());
  const options_th = [...b.matchAll(/^  - TH: (.+)/gm)].map(m => m[1].trim());
  assert.equal(options.length, 4, sourceId);
  assert.equal(options_th.length, 4, sourceId);
  assert.ok(topics[topic], topic);
  // AI training subnet isolation specifically maps to segmented architecture.
  const objective = i === 23 ? '4.2' : topics[topic];
  metadata.push({ id, domain: 4, objective, target: field(b, 'Question EN'),
    source: { path: sourcePath, line: start, heading: sourceId, question: sourceId },
    source_start: start, source_end: start + raw.trimEnd().split('\n').length - 1,
    source_sha256: hash, topic, difficulty_estimate: b.match(/^- Difficulty: (.+)/m)[1].trim(),
    keywords: field(b, 'Keywords'), memory_tip_th: field(b, 'Memory Tip'),
    supporting_claim: en[correct_idx],
    provenance: 'User-supplied original practice question. Both stems, option order, answer key and Thai explanations preserved. English option rationales added during import.',
    review_status: 'Source fidelity and bilingual rendering checked; independent academic and Thai language review not claimed.' });
  return { id, dom: 4, question: field(b, 'Question EN'), options, correct_idx,
    explanation: en.map((r, idx) => `${'ABCD'[idx]}. ${idx === correct_idx ? 'Correct' : 'Incorrect'}: ${r}`).join('\n'),
    short_explanation_en: en[correct_idx], question_th: field(b, 'Question TH'), options_th, explanation_th,
    explanation_detail: { correct: { en: en[correct_idx], th: th[correct_idx] },
      incorrect: en.flatMap((reason, idx) => idx === correct_idx ? [] : [{ letter: 'ABCD'[idx], text_en: reason, text_th: th[idx] }]) }
  };
});
const bankPath = 'data/certs/isc2/cc/versions/next-bank/questions/domain-4.js';
const original = fs.readFileSync(bankPath, 'utf8');
assert.match(original, /\r?\n\];\r?\n/);
const records = JSON.stringify(added, null, 2).slice(2, -2);
const updated = original.replace(/\r?\n\];/, `,\n${records}\n];`)
  .replace('Original bilingual practice questions: 33 (Q670-Q702).', 'Original bilingual practice questions plus reviewed expansions and 100 user-supplied V2 items: 141 total.')
  .replace(' * These are not actual ISC2 examination questions.', ' * V2 source: ISC2 Update 2026/Domain 4/ISC2_CC_Domain4_V2_100.md (Q1134-Q1233).\n * These are not actual ISC2 examination questions.');
fs.writeFileSync(bankPath, updated);
fs.writeFileSync(metadataPath, metadataOriginal.replace(/\r?\n\];?\s*$/, `,\n${JSON.stringify(metadata.filter(m => m.id >= 1134), null, 2).slice(2, -2)}\n]\n`));
console.log(`Imported ${added.length} bilingual Domain 4 V2 items (1134-1233).`);
