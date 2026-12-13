// Add only the user-supplied Easy cohort and move whole records into the approved opening.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';

export const sourcePath='ISC2 Update 2026/Domain 4/ISC2_CC_Domain4_Easy_29.md';
const bankPath='data/certs/isc2/cc/versions/next-bank/questions/domain-4.js';
const metadataPath='data/certs/isc2/cc/versions/next-bank/question-metadata.json';
const letters='ABCD';
const definitions={
  'DNS':'DNS resolves domain names to records, including IP address records.',
  'NTP':'NTP synchronizes device clocks.',
  'DHCP':'DHCP automatically assigns IP addresses and other network configuration.',
  'SNMP':'SNMP monitors and manages network devices, including reading interface counters.',
  'HTTP':'Plain HTTP carries web data without built-in TLS protection.',
  'SFTP':'SFTP transfers files securely over SSH.',
  'Telnet':'Telnet provides remote terminal access without built-in encryption.',
  'FTP':'Basic FTP transfers files without built-in encryption.',
  'Public Cloud':'A public cloud is provisioned for open use by the general public.',
  'Private Cloud':'A private cloud is provisioned for exclusive use by a single organization.',
  'Community Cloud':'A community cloud is reserved for organizations with shared concerns, such as compliance needs.',
  'Hybrid Cloud':'A hybrid cloud connects distinct cloud infrastructures to support data or application portability.',
  'IPS':'An IPS detects intrusions and can actively block offending traffic.',
  'NAT':'NAT translates IP addresses rather than providing intrusion detection or access authentication.',
  'VPN':'A VPN provides a private connection over a network; a remote-access VPN can provide an encrypted tunnel.',
  'IDS':'An IDS detects suspicious activity and generates alerts rather than acting as an inline blocking control.',
  'TLS':'TLS encrypts and protects data in transit between communicating endpoints.',
  'VLAN':'A VLAN logically separates a switched LAN into distinct broadcast domains.',
  'Syslog':'Syslog carries system event messages to logging systems.',
  'ARP':'ARP resolves an IPv4 address to a link-layer address on a local network.',
  'Repeater':'A repeater regenerates signals to extend transmission distance.',
  'Hub':'A hub repeats incoming signals to other ports without selecting a destination by MAC address.',
  'Router':'A router forwards IP packets between different networks.',
  'Layer 2 Switch':'A Layer 2 switch forwards Ethernet frames using destination MAC addresses.',
  'UDP':'UDP sends datagrams without built-in guarantees of delivery, ordering, or retransmission.',
  'IP':'IP addresses and forwards packets across networks without guaranteeing delivery.',
  'TCP':'TCP provides a reliable, ordered byte stream with retransmission of lost data.',
  'Stateless Firewall':'A stateless firewall evaluates packets against rules without tracking connection state.',
  'Stateful Firewall':'A stateful firewall tracks connections and recognizes traffic belonging to an established connection.',
  'DMZ':'A DMZ is a separate network zone commonly used for publicly accessible services.',
  'MAC Filtering':'MAC filtering restricts access by device address; it does not provide strong wireless encryption or prevent address spoofing.',
  'WPA3':'WPA3 is a modern Wi-Fi security standard for compatible devices.',
  'WEP':'WEP is an obsolete wireless protection scheme with known weaknesses.',
  'Open Wi-Fi':'Open Wi-Fi does not use WPA protection; merely being open does not provide secure authentication.',
  'PaaS':'PaaS lets customers deploy applications while the provider manages the operating system and runtime.',
  'SaaS':'SaaS provides a ready-to-use application managed by the provider.',
  'IaaS':'IaaS provides infrastructure such as virtual machines while the customer manages guest operating systems.',
  'Broad Network Access':'Broad network access makes cloud services accessible over networks using varied client devices.',
  'Measured Service':'Measured service meters and reports resource usage, supporting usage-based billing.',
  'Resource Pooling':'Resource pooling shares provider resources among multiple consumers.',
  'Rapid Elasticity':'Rapid elasticity expands or releases resources quickly as demand changes.',
  'Zero Trust':'Zero Trust grants no implicit trust solely from network location and evaluates access to resources.',
  'Implicit Trust':'Implicit trust assumes a user or device is trustworthy, for example because it is on an internal network.',
  'Single Point of Failure':'A single point of failure is one component whose failure can stop a system.',
  'Defense in Depth':'Defense in depth combines multiple layers of protective controls.',
  'Mitigation':'Mitigation reduces risk or impact and may leave the underlying vulnerability unresolved.',
  'Risk Acceptance':'Risk acceptance is an authorized decision to retain a risk.',
  'Remediation':'Remediation fixes a vulnerability or its underlying cause.',
  'Failover':'Failover switches service to a backup system when the primary system fails.',
  'Segmentation':'Segmentation divides networks into parts to control communication between them.',
  'Encryption':'Encryption protects data against unauthorized reading.',
  'Load Balancing':'Load balancing distributes work across systems rather than specifically describing takeover after failure.',
  'Hide SSID':'Hiding an SSID suppresses its usual broadcast but does not secure the camera login credentials.',
  'Increase Bandwidth':'Increasing bandwidth raises network capacity rather than fixing weak login credentials.',
  'Change Default Password':'Changing a factory-set password to a strong unique password directly reduces unauthorized login risk.',
  'Enable NTP':'Enabling NTP synchronizes time rather than changing insecure login credentials.'
};
const correctReasons=[
  'The computers need automatic address assignment. DHCP supplies IP addresses and related network settings.',
  'The requirement explicitly says file transfer over SSH, which identifies SFTP.',
  'Exclusive use by one organization defines a private cloud, regardless of whether it is on or off premises.',
  'The requirement is detection and alerting without blocking traffic. An IDS fits this role.',
  'VLANs logically separate guest and employee LAN traffic on a managed switch. Policies such as ACLs or firewall rules are still needed to control permitted communication between VLANs.',
  'DNS resolves the website name to an IP address record that the client can use.',
  'NTP synchronizes the server clocks so their event timestamps can be compared.',
  'SNMP supports querying management information such as interface counters on routers.',
  'Syslog commonly forwards device event messages to a central logging server.',
  'A router forwards IP packets between different networks.',
  'A Layer 2 switch uses MAC address information to forward Ethernet frames within a LAN.',
  'TCP provides ordered delivery and retransmits lost data, meeting the file download requirements.',
  'UDP is suitable when low delay is preferred and some loss is tolerable, because it does not require built-in retransmission or ordered delivery. Application design still determines actual latency and recovery.',
  'HTTPS uses TLS to encrypt and protect communication between the browser and web server.',
  'A stateful firewall keeps connection state, allowing it to recognize reply packets associated with existing connections.',
  'A DMZ separates a public-facing web server from internal network zones. Firewall policy controls traffic between these zones.',
  'A remote-access VPN can provide the encrypted tunnel required to reach the corporate network.',
  'Among the listed options, WPA3 is the modern Wi-Fi security standard for supported devices; WEP is obsolete and the other options do not provide equivalent wireless protection.',
  'The developer deploys application code while the provider manages the OS and runtime. This is Platform as a Service (PaaS).',
  'The company rents virtual machines but manages their guest operating systems. This is Infrastructure as a Service (IaaS).',
  'Employees use a provider-managed email application rather than managing its runtime or operating system. This is Software as a Service (SaaS).',
  'A cloud reserved for several hospitals with shared compliance concerns is a community cloud.',
  'Adding capacity when demand grows and releasing it afterward demonstrates rapid elasticity.',
  'Metering each customer\'s storage use for billing demonstrates measured service.',
  'Internal network location does not automatically grant access. Verifying identity and authorization before resource access reflects Zero Trust.',
  'Using firewall, endpoint protection, and access controls together creates multiple defensive layers, illustrating defense in depth.',
  'Restricting access reduces exposure while the vulnerability remains unpatched. This is mitigation through a temporary compensating measure, rather than remediation of the flaw.',
  'When the backup server takes over from a failed primary, the process is failover.',
  'Replacing the known factory-set password with a strong unique password directly addresses the unauthorized login risk described.'
];

export function buildEasyQuestions(source=fs.readFileSync(sourcePath,'utf8')) {
  const blocks=[...source.matchAll(/^## (D4-EASY-\d{3})\r?\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)];
  assert.equal(blocks.length,29);
  const hash=createHash('sha256').update(source).digest('hex');
  const metadata=[];
  const questions=blocks.map((block,i)=>{
    const body=block[2];
    const field=name=>{const line=body.split(/\r?\n/).find(l=>l.startsWith(`**${name}:** `));assert.ok(line,name);return line.slice(`**${name}:** `.length).trim();};
    assert.equal(block[1],`D4-EASY-${String(i+1).padStart(3,'0')}`);
    assert.equal(field('Difficulty'),'Easy');
    const opts=[...body.split('**Options:**')[1].split('**Correct Answer:**')[0].matchAll(/^- ([A-D])\. (.+?) — (.+)\r?$/gm)];
    const reasons=[...body.split('**Explanation:**')[1].split('**Keywords:**')[0].matchAll(/^- ([A-D])\. (ถูก|ผิด) — (.+)\r?$/gm)];
    assert.equal(opts.length,4);assert.equal(reasons.length,4);
    const correct=letters.indexOf(field('Correct Answer'));assert.ok(correct>=0);
    const perOption=opts.map((o,j)=>{
      assert.equal(o[1],letters[j]);assert.equal(reasons[j][1],letters[j]);assert.equal(reasons[j][2],j===correct?'ถูก':'ผิด');
      assert.ok(definitions[o[2]],o[2]);assert.ok(reasons[j][3].startsWith(o[2]+': '));
      return {en:j===correct?correctReasons[i]:`${definitions[o[2]]} This does not meet the specific requirement in the question.`,th:reasons[j][3]};
    });
    const q={id:1316+i,dom:4,difficulty:'easy',question:field('Question'),options:opts.map(o=>o[2]),correct_idx:correct,
      explanation:perOption.map((r,j)=>`${letters[j]}. ${j===correct?'Correct':'Incorrect'}: ${r.en}`).join('\n'),short_explanation_en:perOption[correct].en,
      question_th:field('Question TH'),options_th:opts.map(o=>`${o[2]} — ${o[3]}`),
      explanation_th:perOption.map((r,j)=>`${letters[j]}. ${j===correct?'ถูก':'ผิด'}: ${r.th}`).join('\n'),
      explanation_detail:{correct:perOption[correct],incorrect:perOption.flatMap((r,j)=>j===correct?[]:[{letter:letters[j],text_en:r.en,text_th:r.th}]),exam_tip:{en:definitions[opts[correct][2]],th:field('Memory Tip')}},
      keywords:field('Keywords')};
    const line=source.slice(0,block.index).split('\n').length;
    const objective=[3,19,20,21,22,23,24].includes(i+1)?'4.3':[5,16,25,26,28].includes(i+1)?'4.2':'4.1';
    metadata.push({id:q.id,domain:4,objective,target:q.question,source:{path:sourcePath,line,heading:block[1],question:block[1]},source_start:line,
      source_end:line+block[0].trimEnd().split('\n').length-1,source_sha256:hash,topic:field('Topic'),difficulty_estimate:'easy',supporting_claim:q.short_explanation_en,
      provenance:'User-supplied original bilingual practice question. Source stems, option names and Thai descriptions, answer keys, Thai per-option reasons and memory tips retained. English explanations added. Raw source unchanged.',
      review_status:'Model-assisted source/key consistency and bilingual technical desk review; qualified independent human acceptance not claimed.'});
    return q;
  });
  return {questions,metadata};
}

function publish(){
  const {questions:added,metadata:addedMetadata}=buildEasyQuestions();
  const text=fs.readFileSync(bankPath,'utf8');const start=text.indexOf('['),end=text.lastIndexOf(']');
  const oldBlocks=[...text.slice(start+1,end).matchAll(/^  \{\r?\n[\s\S]*?^  \}(?=,?\r?$)/gm)].map(m=>({raw:m[0],q:JSON.parse(m[0])}));
  assert.equal(oldBlocks.length,171,'Unexpected baseline or already imported; refusing to overwrite.');
  const newBlocks=added.map(q=>({q,raw:JSON.stringify(q,null,2).split('\n').map(l=>'  '+l).join('\n')}));
  const allCurrent=[];
  for(let d=1;d<=5;d++){const raw=fs.readFileSync(`data/certs/isc2/cc/versions/next-bank/questions/domain-${d}.js`,'utf8');allCurrent.push(...JSON.parse(raw.slice(raw.indexOf('['),raw.lastIndexOf(']')+1)));}
  assert.ok(added.every(q=>!allCurrent.some(a=>a.id===q.id)),'ID collision');
  const normalize=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  for(const field of ['question','question_th']){
    const stems=new Set(allCurrent.map(q=>normalize(q[field])));
    for(const q of added){assert.ok(!stems.has(normalize(q[field])),`Duplicate ${field}: ${q.id}`);stems.add(normalize(q[field]));}
  }
  const ordered=[];let ei=0,oi=0,group=0;
  while(ei<newBlocks.length){const count=group++%2===0?3:2;ordered.push(...newBlocks.slice(ei,ei+count));ei=Math.min(ei+count,newBlocks.length);ordered.push(oldBlocks[oi++]);}
  ordered.push(...oldBlocks.slice(oi));
  assert.equal(ordered.length,200);
  const byId=qs=>[...qs].sort((a,b)=>a.id-b.id);
  assert.deepEqual(byId(ordered.map(r=>r.q)),byId([...oldBlocks.map(r=>r.q),...added]));
  const output=text.slice(0,start+1)+'\n'+ordered.map(r=>r.raw).join(',\n')+'\n'+text.slice(end);
  const header=output.replace('171 original practice questions: 41 existing plus 130 user-supplied V2 items.','200 practice questions: 171 existing plus 29 user-supplied Easy items.');
  const mt=fs.readFileSync(metadataPath,'utf8');const meta=JSON.parse(mt);
  assert.ok(meta.every(m=>!added.some(q=>q.id===m.id)));
  const me=mt.lastIndexOf(']');const metadataOutput=mt.slice(0,me).trimEnd()+',\n'+JSON.stringify(addedMetadata,null,2).slice(2,-2)+'\n'+mt.slice(me);
  assert.deepEqual(JSON.parse(metadataOutput).slice(0,meta.length),meta);
  fs.writeFileSync(bankPath,header);fs.writeFileSync(metadataPath,metadataOutput);
  console.log('Domain 4: 171 existing + 29 Easy = 200; Current total 461. Opening: Easy 3 / existing 1 / Easy 2 / existing 1, final short group. Original raw records preserved.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)publish();
