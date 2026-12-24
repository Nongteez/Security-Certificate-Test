// Handcrafted English per-option explanations and exam tips for ISC2_CC_Domain2_Scenario_V3_50.md (IDs 1784-1833)
export const v3Explanations = [
  // Q1 (Ans: D)
  {
    reasons: [
      'Assuming attacks stayed constant is also unsupported without verifying the actual reports.',
      'Confirming an 80% rise in attacks mistakes higher reporting volume for proven attack growth.',
      'Excluding all new reports discards potentially real incident telemetry.',
      'Separating total reporting volume from validated attack counts and investigating accounts for the easier reporting button.'
    ],
    tip: 'Easier reporting can raise report counts without proving attacks increased—separate reports from validated incidents.'
  },
  // Q2 (Ans: A)
  {
    reasons: [
      'Isolating affected hosts is containment under Respond, and restoring clean services belongs to Recover.',
      'Detect and Protect do not describe incident containment and post-incident service restoration.',
      'Identify and Govern focus on understanding risk and oversight rather than incident containment and restoration.',
      'Recover and Respond reverse the chronological order asked in the question.'
    ],
    tip: 'Match NIST CSF functions in the exact order requested ("respectively").'
  },
  // Q3 (Ans: C)
  {
    reasons: [
      '$10,000 incorrectly divides by the annual frequency instead of multiplying.',
      '$200,000 multiplies asset value by frequency while omitting the 20% exposure factor.',
      'ALE = AV × EF × ARO = $100,000 × 0.20 × 2 = $40,000 per year.',
      '$20,000 is the Single Loss Expectancy (SLE) for one incident rather than the annual loss expectancy.'
    ],
    tip: 'Calculate ALE = Asset Value × Exposure Factor × Annualized Rate of Occurrence.'
  },
  // Q4 (Ans: D)
  {
    reasons: [
      'Total security spending tracks budget input, not whether access reviews remove inappropriate permissions.',
      'Employee headcount does not measure control effectiveness.',
      'Counting review meetings measures activity rather than whether the control achieved its protective outcome.',
      'Tracking the percentage of inappropriate permissions removed on time directly measures control effectiveness (KCI).'
    ],
    tip: 'A strong KCI measures whether a control actually achieves its intended protective effect.'
  },
  // Q5 (Ans: D)
  {
    reasons: [
      'A KRI monitors changing risk exposure rather than project schedule performance.',
      'A KCI measures the effectiveness of a specific security control rather than general project completion.',
      'RPO defines acceptable data loss in disaster recovery, unrelated to project deadlines.',
      'A KPI tracks operational performance against defined targets such as completing projects on schedule.'
    ],
    tip: 'Performance against operational targets or deadlines is a KPI.'
  },
  // Q6 (Ans: A)
  {
    reasons: [
      'Verifying out-of-band through an independently trusted contact and enforcing dual approval protects against voice cloning and impersonation.',
      'Paying a smaller amount first still transfers funds without verifying authorization.',
      'Skipping dual approval because of urgency violates policy and falls for social engineering pressure.',
      'Replying to the incoming message relies on a channel the attacker may control.'
    ],
    tip: 'Perceived executive authority or urgency never overrides verification and dual-approval policy.'
  },
  // Q7 (Ans: B)
  {
    reasons: [
      'A longer password still allows cross-site takeover if it is reused across accounts.',
      'Using distinct passwords for every account prevents credentials leaked from one site from unlocking another.',
      'Changing usernames while reusing the same password still leaves reused credentials vulnerable.',
      'Rotating the same shared password monthly still maintains password reuse across accounts.'
    ],
    tip: 'Unique passwords per account directly stop password-reuse attacks.'
  },
  // Q8 (Ans: B)
  {
    reasons: [
      'RTO was met because the 4-hour recovery stayed within the 5-hour objective.',
      'Data loss was 2 hours, which exceeds the 1-hour RPO, while 4-hour recovery met the 5-hour RTO; only RPO failed.',
      'RPO failed because 2 hours of data loss exceeds the 1-hour limit.',
      'RTO passed because actual recovery (4 hours) was faster than the 5-hour target.'
    ],
    tip: 'Compare actual recovery time against RTO and actual data loss against RPO independently.'
  },
  // Q9 (Ans: D)
  {
    reasons: [
      'ISO/IEC 27002 provides control implementation guidance and is not a certifiable ISMS standard.',
      'ISO 31000 provides general risk management guidance rather than ISMS certification.',
      'ISO 22301 addresses business continuity management systems rather than ISMS.',
      'ISO/IEC 27001 specifies the certifiable requirements for an Information Security Management System (ISMS).'
    ],
    tip: 'ISMS certification corresponds to ISO/IEC 27001.'
  },
  // Q10 (Ans: C)
  {
    reasons: [
      'Recounting attendance does not address why employees still fall for phishing.',
      'Stopping simulations removes visibility into whether user behavior improves.',
      'Delivering targeted follow-up training and measuring subsequent behavior addresses the observed gap.',
      'Completion rates alone do not prove an awareness program is effective when click/entry rates remain high.'
    ],
    tip: 'Training completion is not effectiveness—follow up with targeted training and measure behavior.'
  },
  // Q11 (Ans: D)
  {
    reasons: [
      '30 minutes is the time from incident start (08:00) to detection (08:30).',
      '150 minutes is the time from detection (08:30) to full service restoration (11:00).',
      '75 minutes is the time from incident start (08:00) to containment (09:15).',
      'Under the organization\'s stated definition (detection to containment), 09:15 minus 08:30 equals 45 minutes.'
    ],
    tip: 'Always calculate strictly from the start and end events defined in the question.'
  },
  // Q12 (Ans: C)
  {
    reasons: [
      'A DRP focuses on restoring IT systems and data rather than keeping business operations running during an outage.',
      'An IRP addresses detecting, containing, and managing cybersecurity incidents.',
      'A Business Continuity Plan (BCP) enables critical business functions like order processing to continue during a disruption.',
      'A vulnerability management plan addresses identifying and remediating technical weaknesses.'
    ],
    tip: 'Keeping business operations running during a disruption is the role of BCP.'
  },
  // Q13 (Ans: C)
  {
    reasons: [
      'Backing up code more often still leaves model weights and configuration untested.',
      'Removing model version records hurts traceability, auditing, and rollback capability.',
      'End-to-end recovery testing including model artifacts and configuration verifies the AI service can actually be restored.',
      'Successful backup logs do not guarantee a working restore of all required AI components.'
    ],
    tip: 'AI recovery tests must validate end-to-end restoration of code, model artifacts, and configuration.'
  },
  // Q14 (Ans: B)
  {
    reasons: [
      'Base64 is reversible encoding, not cryptographic password hashing.',
      'Adding a unique random salt with a dedicated password hashing algorithm ensures identical passwords hash differently and defeats precomputed tables.',
      'Unsalted fast hashes make precomputed tables and rapid offline guessing much easier.',
      'A single shared salt lets an attacker build one precomputed table against every account.'
    ],
    tip: 'Pair a proper password hashing algorithm with a unique random salt per credential.'
  },
  // Q15 (Ans: C)
  {
    reasons: [
      'Data poisoning involves deliberately corrupting training data, which is not indicated here.',
      'Model theft involves unauthorized extraction of model parameters or functionality.',
      'Hallucination occurs when a generative AI produces plausible-sounding but fabricated or inaccurate information such as invented references.',
      'Data drift refers to statistical shifts in input data over time rather than inventing citations.'
    ],
    tip: 'Fabricated, confident-sounding AI outputs like fake references are hallucinations.'
  },
  // Q16 (Ans: B)
  {
    reasons: [
      'Avoidance would stop using the supplier or service altogether.',
      'Mitigation applies controls—such as a compensating control—to reduce the likelihood or impact of a risk.',
      'Transfer shifts financial consequences to a third party rather than lowering likelihood directly.',
      'Acceptance leaves the risk untreated without implementing a new reducing control.'
    ],
    tip: 'Implementing a control to lower likelihood or impact is risk mitigation.'
  },
  // Q17 (Ans: D)
  {
    reasons: [
      'Ignoring missed fraudulent transactions allows ongoing financial and security losses.',
      'Retraining immediately on unverified data can corrupt the model further.',
      'Deleting transaction logs destroys essential audit and forensic evidence.',
      'Activating manual review for affected decisions maintains safe operations while the team investigates the root cause.'
    ],
    tip: 'Activate safe fallback procedures immediately when automated AI controls degrade.'
  },
  // Q18 (Ans: A)
  {
    reasons: [
      'A Key Risk Indicator (KRI) warns of increasing risk exposure, such as overdue critical vulnerabilities.',
      'MTTD measures average incident detection speed, not vulnerability backlog exposure.',
      'A KPI focuses on goal performance rather than serving primarily as a risk warning signal.',
      'RTO is a system recovery time target unrelated to vulnerability remediation backlogs.'
    ],
    tip: 'Metrics designed to warn of rising exposure are Key Risk Indicators (KRIs).'
  },
  // Q19 (Ans: B)
  {
    reasons: [
      'Historical disaster counts reflect past external events, not current backup readiness.',
      'Overdue critical restore tests act as a leading indicator warning that recovery capability may degrade before an outage.',
      'Hours lost last year is a lagging indicator of past disruption.',
      'Last year\'s recovery cost is a lagging financial outcome.'
    ],
    tip: 'Leading indicators surface readiness gaps before an actual outage occurs.'
  },
  // Q20 (Ans: D)
  {
    reasons: [
      'Treating raw click counts (40 and 32) directly as percentages ignores the different sample sizes.',
      '8% to 20% reverses the chronological direction of the change.',
      'Using 200 as the denominator for both quarters miscalculates the second quarter\'s rate.',
      'Calculating each quarter against its own denominator gives 40/200 (20%) falling to 32/400 (8%).'
    ],
    tip: 'Always normalize each period using its own denominator before comparing rates.'
  },
  // Q21 (Ans: C)
  {
    reasons: [
      'Smishing is phishing delivered via SMS messages, not physical door entry.',
      'Shoulder surfing involves observing sensitive information over someone\'s shoulder.',
      'Tailgating occurs when an unauthorized person follows an authorized individual through a secured door without badging in.',
      'Pretexting uses a fabricated scenario to extract information or access, which is not described here.'
    ],
    tip: 'Following someone through a restricted physical door without badging is tailgating.'
  },
  // Q22 (Ans: A)
  {
    reasons: [
      'Detection time runs from intrusion start (09:00) to detection (09:20), which is 20 minutes.',
      '35 minutes is the elapsed time from intrusion start (09:00) to host isolation (09:35).',
      '55 minutes does not match any single phase interval in the scenario.',
      '15 minutes is the containment time from detection (09:20) to isolation (09:35).'
    ],
    tip: 'Detection time ends when the incident is detected—do not include post-detection containment.'
  },
  // Q23 (Ans: C)
  {
    reasons: [
      'Mitigation lowers risk while continuing the activity, rather than discontinuing the service.',
      'Acceptance retains the risk and keeps operating.',
      'Avoidance eliminates the risk by discontinuing the service or activity.',
      'Transfer shifts financial impact to another party rather than stopping the service.'
    ],
    tip: 'Discontinuing an unacceptable risky service is risk avoidance.'
  },
  // Q24 (Ans: B)
  {
    reasons: [
      'A network diagram shows technical architecture, not risk ownership or remediation due dates.',
      'A risk register records identified risks, assigned risk owners, treatment plans, and due dates.',
      'An incident alert queue manages active security alerts rather than long-term risk tracking.',
      'A password vault stores credentials rather than governance risk records.'
    ],
    tip: 'Track risk owners, treatment plans, and due dates in the risk register.'
  },
  // Q25 (Ans: B)
  {
    reasons: [
      'A higher budget tracks spending rather than employee behavior.',
      'Shorter reporting time directly demonstrates faster, safer action by employees.',
      'More slides measure training material volume, not behavior change.',
      'More invitations measure event outreach rather than actual user actions.'
    ],
    tip: 'Behavioral metrics measure what employees actually do, such as reporting suspicious emails faster.'
  },
  // Q26 (Ans: A)
  {
    reasons: [
      'Conducting a Business Impact Analysis (BIA) first identifies critical processes and downtime tolerances so the right recovery strategy can be chosen.',
      'Buying a hot site before identifying requirements may overspend or misalign with priorities.',
      'Running a full interruption test before defining recovery plans creates unnecessary operational risk.',
      'Picking the cheapest cold site without a BIA may fail to meet business downtime limits.'
    ],
    tip: 'Run a BIA before selecting recovery sites or technical strategies.'
  },
  // Q27 (Ans: A)
  {
    reasons: [
      'An executive risk report summarizes business exposure, investment impact, and funding priorities for board decision-making.',
      'Raw firewall logs are overly granular technical records unsuitable for board investment choices.',
      'Live packet captures support technical troubleshooting, not strategic budgeting.',
      'Daily analyst task lists track operational workload rather than enterprise risk exposure.'
    ],
    tip: 'Board-level audiences need concise executive reports focused on business impact and funding decisions.'
  },
  // Q28 (Ans: C)
  {
    reasons: [
      'COBIT addresses enterprise IT governance rather than OS-specific hardening settings.',
      'ISO 31000 provides general risk management principles rather than technical OS configurations.',
      'CIS Benchmarks provide detailed, technology-specific secure configuration recommendations for operating systems and software.',
      'ISO 22301 governs business continuity management rather than OS hardening.'
    ],
    tip: 'Technology-specific system hardening guidance points to CIS Benchmarks.'
  },
  // Q29 (Ans: B)
  {
    reasons: [
      'Avoidance stops the risky business activity entirely.',
      'Transfer shares or shifts specified financial losses to an insurer through a policy.',
      'Acceptance means retaining the financial impact internally.',
      'Mitigation implements controls to reduce attack probability or technical impact.'
    ],
    tip: 'Insurance transfers financial exposure—it does not eliminate the underlying threat.'
  },
  // Q30 (Ans: B)
  {
    reasons: [
      'Respond begins when teams take action to contain or handle a detected incident, which has not started yet.',
      'Detect covers monitoring and identifying anomalous events such as unusual authentication activity.',
      'Protect implements safeguards to prevent or limit impact rather than flagging active anomalies.',
      'Govern sets strategy, policy, and oversight rather than operating monitoring alerts.'
    ],
    tip: 'Monitoring tools flagging anomalous activity fall under NIST CSF Detect.'
  },
  // Q31 (Ans: A)
  {
    reasons: [
      'Agreeing on common start and end events ensures both teams measure the same thing before comparing.',
      'Setting the same target does not fix inconsistent metric definitions.',
      'Combining averages mixes incompatible measurements into a meaningless number.',
      'Changing staffing does not align how MTTR is defined.'
    ],
    tip: 'Align metric definitions (start/end events) before comparing teams or setting targets.'
  },
  // Q32 (Ans: D)
  {
    reasons: [
      'MTD governs total allowable downtime regardless of whether data loss stays within RPO.',
      'Transaction validation time (WRT) occurs before business resumes and counts toward total disruption.',
      'Looking only at the 4-hour RTO ignores the 3-hour work recovery time needed before operations restart.',
      'Total downtime is 4 hours (RTO) + 3 hours (WRT) = 7 hours, which exceeds the 6-hour MTD and requires improvement.'
    ],
    tip: 'Ensure RTO + Work Recovery Time (WRT) stays within Maximum Tolerable Downtime (MTD).'
  },
  // Q33 (Ans: C)
  {
    reasons: [
      'ISO 22301 focuses on business continuity management rather than enterprise IT governance.',
      'CIS Benchmarks provide technical configuration settings rather than board-level IT governance.',
      'COBIT aligns enterprise IT governance and management with business objectives and oversight.',
      'ISO/IEC 27002 provides security control guidance rather than overall enterprise IT governance.'
    ],
    tip: 'Aligning enterprise IT governance with business goals points to COBIT.'
  },
  // Q34 (Ans: B)
  {
    reasons: [
      'Tailgating is physical entry behind an authorized person, not SMS phishing.',
      'Smishing is social engineering delivered via SMS text messages.',
      'Vishing uses voice telephone calls rather than text messages.',
      'Baiting relies on luring victims with an attractive offer or media rather than identifying the SMS channel.'
    ],
    tip: 'Look for the channel keyword: SMS text message = smishing.'
  },
  // Q35 (Ans: D)
  {
    reasons: [
      'A policy states high-level requirements and management intent, not step-by-step offboarding actions.',
      'A standard defines mandatory technical or compliance rules rather than task-by-task instructions.',
      'A guideline offers discretionary advice rather than exact mandatory steps.',
      'A procedure lays out exact step-by-step instructions for tasks like disabling a departing user\'s account.'
    ],
    tip: 'Exact step-by-step operational instructions belong in a procedure.'
  },
  // Q36 (Ans: B)
  {
    reasons: [
      'More network bandwidth does not protect against a building fire or replicated deletions.',
      'Tested, versioned backups stored at a separate location protect against both site disasters and accidental deletions.',
      'Another synchronous replica in the same room still fails in a fire and immediately replicates deletions.',
      'Keeping only the latest off-site replica protects against a local fire, but accidental deletions can still overwrite it.'
    ],
    tip: 'Replication is not a substitute for off-site, tested, versioned backups.'
  },
  // Q37 (Ans: A)
  {
    reasons: [
      'Origin-bound FIDO2/WebAuthn ties cryptographic authentication to the real domain, blocking credential replay on fake login pages.',
      'Rotating passwords weekly does not stop attackers from capturing active credentials on a phishing site.',
      'Longer SMS codes can still be entered by tricked users onto a fake login page.',
      'Stronger password complexity does not prevent users from typing passwords into phishing pages.'
    ],
    tip: 'Phishing-resistant MFA (FIDO2/WebAuthn) binds to the legitimate site origin; SMS OTP does not.'
  },
  // Q38 (Ans: D)
  {
    reasons: [
      'Total infected devices ignores that one branch has ten times more devices than the other.',
      'The number of analysts does not measure infection prevalence.',
      'Total device count alone shows size, not infection rate.',
      'Percentage of infected devices normalizes for branch size (10% versus 2%) for a valid prevalence comparison.'
    ],
    tip: 'Compare percentages/rates rather than raw counts whenever population sizes differ.'
  },
  // Q39 (Ans: A)
  {
    reasons: [
      'A live operational dashboard displays current alerts for real-time shift monitoring.',
      'An annual audit report covers past compliance findings, not live shift alerts.',
      'A risk acceptance form records formal risk approval rather than SOC telemetry.',
      'A quarterly scorecard tracks periodic performance against goals, not active shift alerts.'
    ],
    tip: 'Live shift monitoring of current alerts requires an operational dashboard.'
  },
  // Q40 (Ans: C)
  {
    reasons: [
      'Meeting attendance measures participation rather than whether terminated accounts are actually disabled.',
      'Counting reminders measures administrative effort rather than control results.',
      'Measuring the percentage of terminated accounts disabled within policy time directly verifies control effectiveness.',
      'Counting submitted review forms shows paperwork completion, not effective account revocation.'
    ],
    tip: 'True control effectiveness is proven by outcome evidence (disabled accounts), not form completion.'
  },
  // Q41 (Ans: D)
  {
    reasons: [
      'Creating more local copies increases fragmentation and version conflicts.',
      'Verbal confirmations lack reliable, auditable compliance evidence.',
      'Deleting historical evidence destroys audit trails and governance accountability.',
      'A shared, controlled evidence repository with clear ownership prevents conflicting versions and supports consistent governance.'
    ],
    tip: 'Effective GRC relies on authoritative, controlled evidence with clear ownership.'
  },
  // Q42 (Ans: C)
  {
    reasons: [
      'Completing an audit identifies findings; it does not remediate or close the risk.',
      'Extending a deadline without formal approval bypasses governance accountability.',
      'Following up with the risk owner, escalating per policy, and updating status enforces governance accountability.',
      'Deleting the issue from the risk register hides unresolved high risk.'
    ],
    tip: 'Overdue high-risk items must be followed up, escalated per policy, and accurately tracked.'
  },
  // Q43 (Ans: A)
  {
    reasons: [
      'Recalculating both periods with the same device scope ensures any reported change reflects real performance rather than a scope shift.',
      'Removing the earlier report erases baseline history instead of fixing the comparison.',
      'Lowering the target does not resolve the inconsistent scope.',
      'Reporting the rise as improvement ignores that excluding offline laptops artificially inflated the rate.'
    ],
    tip: 'Whenever measurement scope changes, normalize both periods to the same baseline before claiming improvement.'
  },
  // Q44 (Ans: B)
  {
    reasons: [
      '10 minutes is only the minimum detection time, not the mean.',
      'MTTD = (10 + 20 + 30) / 3 = 60 / 3 = 20 minutes.',
      '30 minutes is the maximum detection time, not the average.',
      '60 minutes is the total sum of all three incidents rather than the mean.'
    ],
    tip: 'Mean Time to Detect (MTTD) is the sum of detection times divided by the number of incidents.'
  },
  // Q45 (Ans: B)
  {
    reasons: [
      'An incident evidence archive preserves forensic artifacts rather than comparing monthly patch metrics to a target.',
      'A monthly scorecard clearly compares periodic performance results against defined targets like 95% patching.',
      'A live alert feed focuses on immediate operational events rather than monthly target comparisons.',
      'An asset inventory lists organizational assets rather than patching performance.'
    ],
    tip: 'Comparing periodic results against a numeric target calls for a scorecard.'
  },
  // Q46 (Ans: A)
  {
    reasons: [
      'Creating an inventory of business applications and their dependencies falls under NIST CSF Identify.',
      'Detect focuses on discovering anomalous events and potential attacks.',
      'Recover covers restoring systems and operations after an incident.',
      'Respond covers managing and containing detected incidents.'
    ],
    tip: 'Asset inventories and dependency mapping belong to NIST CSF Identify.'
  },
  // Q47 (Ans: D)
  {
    reasons: [
      'Whaling specifically targets senior executives, whereas this scenario targets a specific engineer.',
      'Vishing uses voice calls, while this attack uses email.',
      'Generic phishing is sent broadly without tailoring to a specific person and project.',
      'Spear phishing customizes fraudulent emails using details about a specific individual or role.'
    ],
    tip: 'Tailoring an email to a specific person and project is spear phishing.'
  },
  // Q48 (Ans: C)
  {
    reasons: [
      'Detect covers identifying anomalies and security incidents.',
      'Protect focuses on implementing safeguards rather than assigning executive governance roles.',
      'Govern (NIST CSF 2.0) encompasses establishing cybersecurity roles, accountability, and risk policies.',
      'Recover focuses on restoring operations after an incident.'
    ],
    tip: 'Assigning leadership accountability and approving policy belongs to NIST CSF 2.0 Govern.'
  },
  // Q49 (Ans: A)
  {
    reasons: [
      'Recording the post-control residual risk and requesting the required owner approval follows governance policy.',
      'Removing the control would undo the risk reduction.',
      'Recording only inherent risk omits the reduced post-control risk level.',
      'Closing the record immediately violates the policy requiring owner approval.'
    ],
    tip: 'Even when residual risk is low, document it and obtain any policy-required owner approval.'
  },
  // Q50 (Ans: A)
  {
    reasons: [
      'Performing a restore test directly proves that backed-up files can be recovered intact.',
      'Increasing backup frequency creates more copies without proving any copy can be restored.',
      'Reviewing the backup schedule checks timing only, not file recoverability.',
      'Checking storage capacity confirms space availability, not backup integrity.'
    ],
    tip: 'Backup completion logs do not prove recoverability—run a restore test.'
  }
];
