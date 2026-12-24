// Handcrafted English per-option explanations and exam tips for ISC2_CC_Domain2_Practice_V2_50.md (IDs 1734-1783)
export const v2Explanations = [
  // Q1 (Ans: C)
  {
    reasons: [
      'A standard defines mandatory criteria or rules, not step-by-step operational instructions.',
      'A guideline offers recommended advice rather than mandatory step-by-step execution instructions.',
      'A procedure specifies the exact step-by-step instructions for carrying out a task such as account removal.',
      'A policy sets high-level management direction and intent rather than detailed task steps.'
    ],
    tip: 'Procedures provide step-by-step instructions on how to perform a task.'
  },
  // Q2 (Ans: B)
  {
    reasons: [
      'ISO 22301 focuses on business continuity management systems rather than ISMS requirements.',
      'ISO/IEC 27001 specifies the formal requirements for establishing, implementing, maintaining, and improving an ISMS.',
      'ISO 31000 provides general risk management guidelines rather than ISMS certification requirements.',
      'ISO/IEC 27002 provides guidance on information security controls rather than certifiable ISMS requirements.'
    ],
    tip: 'ISO/IEC 27001 defines the requirements for an Information Security Management System (ISMS).'
  },
  // Q3 (Ans: B)
  {
    reasons: [
      'Respond covers taking action regarding a detected cybersecurity incident, not maintaining asset inventories.',
      'Identify focuses on understanding organizational assets, systems, and cybersecurity risks, including asset inventories.',
      'Recover covers restoring assets and operations affected by an incident.',
      'Detect covers identifying anomalous events and potential cybersecurity incidents.'
    ],
    tip: 'Knowing what assets you have belongs to the NIST CSF Identify function.'
  },
  // Q4 (Ans: B)
  {
    reasons: [
      'Changing only the target does not fix the mismatched measurement population across months.',
      'Recalculating both periods with a consistent population ensures an apples-to-apples comparison.',
      'Ignoring the population change can lead to misleading trend conclusions.',
      'Comparing raw totals across different populations distorts the comparison.'
    ],
    tip: 'Always check the denominator and population scope before comparing metrics across periods.'
  },
  // Q5 (Ans: D)
  {
    reasons: [
      'Currently exposed services are a forward-looking risk signal rather than a record of past losses.',
      'Planned awareness sessions represent future activities rather than historical loss outcomes.',
      'Upcoming patch deadlines provide advance operational visibility rather than past loss results.',
      'Total confirmed incident losses from last year measure outcomes that have already occurred, making it a lagging indicator.'
    ],
    tip: 'Lagging indicators measure outcomes or losses that have already occurred.'
  },
  // Q6 (Ans: B)
  {
    reasons: [
      'Smishing refers to phishing delivered via SMS text messages, not executive targeting.',
      'Whaling is a targeted phishing attack specifically aimed at senior executives or high-profile leaders.',
      'Vishing refers to phishing conducted over voice calls rather than email targeting executives.',
      'Generic phishing is broad and untargeted rather than focused specifically on senior executives.'
    ],
    tip: 'Whaling is identified by its high-profile target—senior executives.'
  },
  // Q7 (Ans: B)
  {
    reasons: [
      'Inherent risk is the level of risk before security controls are applied.',
      'Residual risk is the risk that remains after controls and risk treatments have been implemented.',
      'Risk appetite describes the amount and type of risk an organization is willing to pursue or retain.',
      'Risk capacity is the maximum amount of risk an organization is able to absorb.'
    ],
    tip: 'Residual risk is the risk left over after controls are applied.'
  },
  // Q8 (Ans: A)
  {
    reasons: [
      'Team A has an unpatched rate of 20/100 (20%), which is higher than Team B\'s 30/300 (10%).',
      'Team B has more unpatched devices in raw count (30), but its rate is lower at 10%.',
      'The two teams have different rates (20% versus 10%), so they are not equal.',
      'Both numerator and denominator are provided for each team, so the rates can be calculated.'
    ],
    tip: 'Compare normalized rates (percentages), not raw counts, when group sizes differ.'
  },
  // Q9 (Ans: D)
  {
    reasons: [
      'Cyber insurance does not directly reduce the likelihood of an attack occurring, so it is not mitigation.',
      'Avoidance stops the risky activity completely, which buying insurance does not do.',
      'Acceptance means retaining the risk without shifting financial exposure to another party.',
      'Transfer shifts defined portions of financial loss exposure to a third party such as an insurer under contract.'
    ],
    tip: 'Cyber insurance is a classic example of risk transfer.'
  },
  // Q10 (Ans: D)
  {
    reasons: [
      'An incident timeline chronicles a specific security incident rather than quarterly performance against targets.',
      'An asset inventory lists organizational assets rather than comparing patching results to targets.',
      'A raw event log records individual technical events without summarizing performance against goals.',
      'A scorecard summarizes periodic performance metrics against approved targets such as quarterly patch goals.'
    ],
    tip: 'Comparing periodic performance against approved targets points to a scorecard.'
  },
  // Q11 (Ans: A)
  {
    reasons: [
      'A risk register is the central record used to track identified risks, assigned owners, treatment plans, and deadlines.',
      'An asset label identifies physical hardware and does not track risk ownership or remediation schedules.',
      'An authentication log records login activity rather than risk governance records.',
      'A packet capture records network traffic for technical investigation, not risk tracking.'
    ],
    tip: 'Risk owners, treatment actions, and due dates belong in the risk register.'
  },
  // Q12 (Ans: C)
  {
    reasons: [
      'Incident evidence is collected during investigations and is not what a NIST CSF Target Profile represents.',
      'Vendor invoices are financial procurement records unrelated to CSF Profiles.',
      'A Target Profile describes the desired cybersecurity outcomes an organization aims to achieve.',
      'Current cybersecurity outcomes are captured in the Current Profile, not the Target Profile.'
    ],
    tip: 'Current Profile shows where you are today; Target Profile shows your desired future state.'
  },
  // Q13 (Ans: C)
  {
    reasons: [
      'A higher training budget measures resource spending, not whether employee behavior improved.',
      'Having more training slides measures content volume rather than behavioral change.',
      'A lower click rate on simulated phishing directly reflects safer employee behavior after training.',
      'Sending more invitations measures outreach activity rather than training effectiveness.'
    ],
    tip: 'Measure real behavior change (like lower phishing clicks), not just attendance or spending.'
  },
  // Q14 (Ans: C)
  {
    reasons: [
      'The number of office locations does not measure service desk response performance.',
      'The number of security policies counts documentation rather than response target achievement.',
      'The percentage of tickets answered within target time directly measures performance against a service goal.',
      'Estimated breach impact relates to risk assessment rather than service desk ticket response.'
    ],
    tip: 'KPIs measure operational performance against an explicit target.'
  },
  // Q15 (Ans: A)
  {
    reasons: [
      'Maximum Tolerable Downtime (MTD) defines the longest period a business process can be disrupted before severe harm occurs.',
      'MTTD measures the average time needed to detect an incident, not business downtime tolerance.',
      'RPO defines the maximum acceptable amount of data loss measured in time, not total downtime.',
      'ARO represents the expected annual frequency of a threat event in risk analysis.'
    ],
    tip: 'Maximum tolerable disruption time is MTD (Maximum Tolerable Downtime).'
  },
  // Q16 (Ans: B)
  {
    reasons: [
      'Recovery took 4 hours, which exceeded the 3-hour RTO, so RTO was not met.',
      'Data loss was 30 minutes (within the 1-hour RPO), while 4-hour recovery missed the 3-hour RTO; only RPO was met.',
      'RPO was met because 30 minutes of data loss is less than the 1-hour limit.',
      'Both targets were not met because actual recovery time exceeded the 3-hour RTO.'
    ],
    tip: 'Evaluate RTO (recovery time) and RPO (data loss) separately against actual results.'
  },
  // Q17 (Ans: A)
  {
    reasons: [
      'The data directly supports only the factual conclusion that reported volume increased after adding the button.',
      'More reports do not prove attacks doubled; easier reporting often increases user submissions.',
      'An increase in user reports does not by itself prove that security controls failed.',
      'More reports clearly do not mean security risk has disappeared.'
    ],
    tip: 'Do not confuse higher reporting volume with proven causation or increased attack frequency.'
  },
  // Q18 (Ans: B)
  {
    reasons: [
      'ITIL focuses on IT service management practices rather than prioritized cybersecurity safeguards.',
      'CIS Controls provide a prioritized set of practical, actionable safeguards to defend against common cyber threats.',
      'ISO 22301 specifies requirements for business continuity management rather than prioritized cyber safeguards.',
      'COBIT focuses on enterprise IT governance and management rather than prioritized technical safeguards.'
    ],
    tip: 'Prioritized, practical cybersecurity safeguards point to CIS Controls.'
  },
  // Q19 (Ans: B)
  {
    reasons: [
      'Salting password hashes strengthens credential storage but does not replace access control mechanisms.',
      'A unique random salt ensures identical passwords produce different hashes, thwarting reuse of precomputed rainbow tables.',
      'Cryptographic hashes are one-way functions and are not meant to be decrypted later.',
      'Salting does not stop targeted online or offline guessing of a single weak password.'
    ],
    tip: 'Unique random salts defend stored password hashes against precomputed rainbow tables.'
  },
  // Q20 (Ans: B)
  {
    reasons: [
      'KPI tracks general operational performance rather than specifically verifying whether a security control works effectively.',
      'KCI (Key Control Indicator) measures how effectively a specific security control, such as privileged access review, is operating.',
      'KRI focuses on changing risk exposure levels rather than control execution effectiveness.',
      'RPO is a recovery objective for acceptable data loss, unrelated to access reviews.'
    ],
    tip: 'Measuring whether a security control operates effectively points to a KCI.'
  },
  // Q21 (Ans: C)
  {
    reasons: [
      'Vishing uses voice phone calls rather than SMS text messages.',
      'Tailgating is a physical intrusion technique where someone follows an authorized person through a door.',
      'Smishing is social engineering conducted specifically through fraudulent SMS text messages.',
      'Baiting lures victims with an enticing offer or physical media rather than specifying the SMS channel.'
    ],
    tip: 'Fraudulent text messages sent over SMS are called smishing.'
  },
  // Q22 (Ans: B)
  {
    reasons: [
      'Identify focuses on understanding assets and cybersecurity risks rather than setting enterprise risk appetite.',
      'Govern (introduced in NIST CSF 2.0) establishes organizational cybersecurity risk management strategy, policy, and risk appetite.',
      'Detect covers identifying possible cybersecurity attacks and compromises.',
      'Recover covers restoring assets and operations after an incident.'
    ],
    tip: 'Setting policy, oversight, and risk appetite belongs to NIST CSF 2.0 Govern.'
  },
  // Q23 (Ans: A)
  {
    reasons: [
      'Dated review records and signed approvals provide verifiable objective evidence that the access review actually took place.',
      'A list of planned controls only shows intention, not that the control was executed.',
      'A future meeting invitation proves only that a meeting was scheduled, not completed.',
      'An unsigned draft policy is incomplete and does not prove a review occurred.'
    ],
    tip: 'Compliance claims require objective, dated evidence of actual execution.'
  },
  // Q24 (Ans: D)
  {
    reasons: [
      'Network diagrams assist architecture understanding but cannot restore a trained AI model or runtime.',
      'User interface screenshots document appearance only and cannot rebuild a functioning AI service.',
      'Audit reports record compliance findings rather than operational system components.',
      'Restoring a trained AI service requires its model artifacts, configuration settings, and required software dependencies.'
    ],
    tip: 'Recovering an AI service requires backing up model artifacts, configurations, and dependencies.'
  },
  // Q25 (Ans: D)
  {
    reasons: [
      'Reviewing purchase invoices confirms spending, not whether backups can be restored.',
      'Checking a backup schedule only shows when jobs are planned to run, not whether data is recoverable.',
      'Counting backup jobs confirms activity volume but does not verify data integrity or recoverability.',
      'Performing a restore test directly validates that backed-up files can actually be recovered and used.'
    ],
    tip: 'Backup job success does not prove recoverability—only a restore test does.'
  },
  // Q26 (Ans: B)
  {
    reasons: [
      '$50,000 is the full Asset Value (AV), not the Single Loss Expectancy for a 20% exposure.',
      'SLE = Asset Value × Exposure Factor = $50,000 × 0.20 = $10,000.',
      '$25,000 corresponds to a 50% exposure factor rather than 20%.',
      '$2,000 does not match $50,000 × 20%.'
    ],
    tip: 'Use SLE = Asset Value (AV) × Exposure Factor (EF).'
  },
  // Q27 (Ans: D)
  {
    reasons: [
      'Removing existing controls would raise risk back toward its inherent level.',
      'Closing the record immediately violates the policy requirement for owner approval.',
      'Delegating risk acceptance to any employee violates governance accountability and assigned authority.',
      'The risk should be documented and submitted to the designated risk owner for formal approval per policy.'
    ],
    tip: 'Being below a numeric threshold does not allow skipping required policy approval.'
  },
  // Q28 (Ans: C)
  {
    reasons: [
      'Identify addresses asset and risk understanding before an incident occurs.',
      'Govern establishes strategy, policy, and oversight rather than hands-on incident containment.',
      'Respond encompasses actions taken to contain and manage a detected incident, such as isolating a compromised host.',
      'Recover involves restoring normal services after containment and eradication.'
    ],
    tip: 'Isolating a compromised host is incident containment under NIST CSF Respond.'
  },
  // Q29 (Ans: A)
  {
    reasons: [
      'COBIT is specifically designed for the governance and management of enterprise information and technology.',
      'ISO/IEC 27001 focuses specifically on information security management systems (ISMS).',
      'ITIL focuses on IT service management lifecycle practices.',
      'CIS Controls focus on prioritized technical cybersecurity safeguards.'
    ],
    tip: 'Enterprise IT governance and management maps directly to COBIT.'
  },
  // Q30 (Ans: B)
  {
    reasons: [
      'A warm site already has partial hardware and connectivity in place, requiring less setup than a cold site.',
      'A cold site provides basic facility infrastructure (space, power, cooling) but requires installing and configuring IT systems before operations resume.',
      'A hot site is pre-equipped with hardware, software, and near-current data for rapid failover.',
      'A mirrored site maintains continuously synchronized infrastructure for minimal recovery time.'
    ],
    tip: 'Cold sites generally require the longest setup time because IT equipment must be installed.'
  },
  // Q31 (Ans: A)
  {
    reasons: [
      'Verifying through an independently trusted contact channel prevents fraudsters from hijacking the confirmation path.',
      'Calling a phone number provided inside the suspicious email may connect directly to the attacker.',
      'Paying solely due to urgency bypasses verification and plays into social engineering pressure.',
      'Replying to the same email keeps communication on a potentially compromised or spoofed channel.'
    ],
    tip: 'Always verify sensitive payment changes out-of-band through an independently trusted contact.'
  },
  // Q32 (Ans: D)
  {
    reasons: [
      'A password and PIN are both knowledge factors and can both be captured on a phishing page.',
      'Security questions are weak knowledge-based checks that can be guessed or phished.',
      'SMS OTP codes can be intercepted or relayed by real-time phishing proxies when users enter them on fake sites.',
      'FIDO2/WebAuthn cryptographically binds authentication to the legitimate website origin, resisting credential phishing.'
    ],
    tip: 'Origin-bound FIDO2/WebAuthn is the gold standard for phishing-resistant MFA.'
  },
  // Q33 (Ans: C)
  {
    reasons: [
      'An external auditor independently assesses controls but is not responsible for operating or maintaining them.',
      'Customers are not assigned internal responsibility for maintaining organizational security controls.',
      'A control owner is directly accountable for implementing, operating, and maintaining an assigned security control.',
      'A regulator sets or enforces external rules rather than maintaining internal controls.'
    ],
    tip: 'The control owner is directly responsible for maintaining an assigned control.'
  },
  // Q34 (Ans: D)
  {
    reasons: [
      'Smishing uses SMS text messages rather than phone calls.',
      'Whaling identifies the target group (senior executives), not the communication channel.',
      'Pretexting describes the fabricated storyline used to deceive the victim, not the delivery channel.',
      'Vishing (voice phishing) specifically identifies telephone or voice communication as the attack channel.'
    ],
    tip: 'Voice or phone-based social engineering is vishing.'
  },
  // Q35 (Ans: C)
  {
    reasons: [
      'Physical evacuation training addresses life safety emergencies, not financial invoice fraud.',
      'Network engineering training is technical infrastructure training unrelated to finance invoice workflows.',
      'Role-based training tailors security education to the specific threats and duties faced by finance staff.',
      'Generic orientation covers broad basics and does not adequately address specialized invoice fraud risks.'
    ],
    tip: 'Match specialized job-function threats with role-based security training.'
  },
  // Q36 (Ans: A)
  {
    reasons: [
      'Map focuses on establishing context and identifying potential AI risks and impacts.',
      'Govern establishes overarching AI risk management culture, policies, and accountability.',
      'Measure evaluates, analyzes, and tracks identified AI risks using quantitative or qualitative methods.',
      'Manage prioritizes and acts on identified AI risks to mitigate or respond to them.'
    ],
    tip: 'Remember the four NIST AI RMF functions: Govern, Map (context/ID), Measure, and Manage.'
  },
  // Q37 (Ans: C)
  {
    reasons: [
      'Lowering the threshold without review hides the performance failure without reducing risk.',
      'Retraining immediately on unverified data can introduce poisoning, bias, or further degradation.',
      'Activating an approved fallback preserves safe operations while the team investigates the root cause.',
      'Ignoring accuracy decline until an annual review leaves material security risk unmitigated.'
    ],
    tip: 'When AI reliability drops below safe limits, activate the approved fallback first, then investigate.'
  },
  // Q38 (Ans: C)
  {
    reasons: [
      'Past incident recovery cost measures damage from an event that already happened (lagging).',
      'Last year\'s breach losses reflect historical outcomes (lagging).',
      'A growing backlog of critical patches warns of rising vulnerability exposure before a compromise occurs (leading).',
      'Confirmed breaches from last quarter measure past incidents (lagging).'
    ],
    tip: 'Leading indicators warn of increasing exposure before an incident or loss occurs.'
  },
  // Q39 (Ans: A)
  {
    reasons: [
      'Avoidance eliminates exposure by discontinuing or choosing not to engage in the risky activity.',
      'Acceptance retains the risk while continuing the activity.',
      'Mitigation continues the activity while applying controls to lower likelihood or impact.',
      'Transfer shifts part of the financial impact to another party while the activity continues.'
    ],
    tip: 'Stopping a risky service or activity entirely is risk avoidance.'
  },
  // Q40 (Ans: A)
  {
    reasons: [
      'A Business Impact Analysis (BIA) identifies critical processes and recovery objectives (MTD, RTO, RPO) before selecting recovery infrastructure.',
      'Installing backup hardware before knowing recovery requirements risks wasting money or missing targets.',
      'Canceling recovery testing weakens resilience and does not inform site selection.',
      'Buying the cheapest site without a BIA may fail to meet required recovery times.'
    ],
    tip: 'Always perform a BIA first so recovery objectives guide site selection.'
  },
  // Q41 (Ans: A)
  {
    reasons: [
      'Detection time is measured from attack start (09:00) to detection (09:45), which equals 45 minutes.',
      '90 minutes overstates the elapsed time between 09:00 and 09:45.',
      '60 minutes does not match the 45-minute difference between 09:00 and 09:45.',
      '15 minutes miscalculates the interval from 09:00 to 09:45.'
    ],
    tip: 'Detection time runs from incident start to the moment of detection.'
  },
  // Q42 (Ans: D)
  {
    reasons: [
      'Reusing one password across services still exposes other accounts whenever any service is breached, even if rotated monthly.',
      'Using the same complex password everywhere allows attackers with one leaked credential pair to access other accounts.',
      'Longer usernames do not stop leaked password reuse across sites.',
      'Using unique passwords for each service ensures credentials stolen from one site cannot unlock others.'
    ],
    tip: 'Unique passwords per service directly counter credential stuffing.'
  },
  // Q43 (Ans: D)
  {
    reasons: [
      '10 minutes does not equal the difference between 10:00 and 10:12.',
      '60 minutes overstates the elapsed time between 10:00 and 10:12.',
      '22 minutes does not match 10:12 minus 10:00.',
      'Acknowledgment time from 10:00 to 10:12 is exactly 12 minutes.'
    ],
    tip: 'Measure acknowledgment time strictly from alert detection to analyst acknowledgment.'
  },
  // Q44 (Ans: A)
  {
    reasons: [
      'From 08:20 to 10:00 is 1 hour and 40 minutes, which equals 100 minutes.',
      '120 minutes equals 2 full hours, exceeding the 08:20-to-10:00 interval.',
      '20 minutes is only a small fraction of the elapsed interval.',
      '80 minutes undercounts the interval between 08:20 and 10:00.'
    ],
    tip: 'Follow the exact start and end events defined for MTTR in the question.'
  },
  // Q45 (Ans: C)
  {
    reasons: [
      'Automatic punishment increases fear and drives employees to hide security mistakes.',
      'Removing reporting channels prevents the organization from learning about incidents quickly.',
      'Promoting a good-faith reporting culture encourages prompt escalation without fear of unfair blame.',
      'Waiting until damage is confirmed delays containment and worsens incident impact.'
    ],
    tip: 'A non-punitive, good-faith reporting culture speeds up incident discovery.'
  },
  // Q46 (Ans: D)
  {
    reasons: [
      'An annual audit report provides periodic historical findings, not live SOC alert visibility.',
      'A monthly scorecard tracks target performance over time rather than real-time alerts.',
      'A risk acceptance form documents governance approval of residual risk, not active alerts.',
      'An operational dashboard displays near-real-time SOC alerts and current operational status.'
    ],
    tip: 'Live, current operational status belongs on an operational dashboard.'
  },
  // Q47 (Ans: B)
  {
    reasons: [
      'Raw firewall events are overly technical and obscure strategic decision-making for directors.',
      'Board reports should focus on business impact, risk reduction, and clear recommended actions to guide investment decisions.',
      'Unfiltered packet captures are low-level diagnostic data unsuitable for executive governance.',
      'Device serial numbers are inventory details that do not justify strategic investment.'
    ],
    tip: 'Executive and board reports translate technical risk into business impact and actionable options.'
  },
  // Q48 (Ans: A)
  {
    reasons: [
      'A high percentage of critical systems with overdue patches directly signals heightened ransomware exposure (KRI).',
      'The number of published reports measures administrative output, not ransomware risk exposure.',
      'The number of analysts hired measures staffing resources rather than system vulnerability exposure.',
      'The number of training sessions measures activity volume rather than direct exposure.'
    ],
    tip: 'Key Risk Indicators (KRIs) highlight rising exposure before an incident strikes.'
  },
  // Q49 (Ans: D)
  {
    reasons: [
      'Lowering targets does not resolve inconsistent measurement definitions between teams.',
      'Ranking teams using mismatched definitions produces unfair and invalid comparisons.',
      'Averaging values defined differently mixes incompatible metrics.',
      'Agreeing on a common measurement definition first ensures valid, comparable MTTR reporting.'
    ],
    tip: 'Standardize metric definitions before comparing teams or setting shared targets.'
  },
  // Q50 (Ans: C)
  {
    reasons: [
      'Sunday\'s full backup alone lacks all data changes made from Monday through Thursday.',
      'Thursday\'s differential backup only contains changes since Sunday and cannot restore without the full baseline.',
      'Because each differential backup captures all changes since the last full backup, restoring Thursday requires only Sunday\'s full backup plus Thursday\'s differential.',
      'Restoring only differential backups without the full base backup leaves out unchanged files.'
    ],
    tip: 'Differential restore = last full backup + latest differential backup.'
  }
];
