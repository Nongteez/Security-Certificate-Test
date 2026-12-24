// Handcrafted English per-option explanations and exam tips for ISC2_CC_Domain2_Keyword_Scenario_V4_50.md (IDs 1834-1883)
export const v4Explanations = [
  // Q1 (Ans: D)
  {
    reasons: [
      'Risk appetite is the level of risk an organization is willing to accept, not the risk left after a control.',
      'Risk capacity is the maximum risk an organization can absorb before failure.',
      'Inherent risk is the level of risk before controls such as a firewall are applied.',
      'Residual risk is the risk that remains after controls are implemented.'
    ],
    tip: 'Keyword "remains after" points directly to residual risk.'
  },
  // Q2 (Ans: B)
  {
    reasons: [
      'IP address lists are technical inventory details that do not show business value to the board.',
      'Emphasizing business impact and risk reduction gives directors the context needed to make funding decisions.',
      'Software build numbers are low-level technical details that do not justify investment.',
      'Raw firewall logs provide excessive technical noise for a board funding decision.'
    ],
    tip: 'When reporting to the board for funding, emphasize business impact and risk reduction.'
  },
  // Q3 (Ans: A)
  {
    reasons: [
      'A Business Impact Analysis (BIA) estimates operational and financial losses caused by service disruption over time.',
      'A restore test verifies that backups can be recovered rather than quantifying hourly outage loss.',
      'Failover is the technical act of switching operations to a standby system.',
      'Patch management applies software updates to fix vulnerabilities.'
    ],
    tip: 'Estimating financial loss per hour of downtime is a core Business Impact Analysis (BIA) activity.'
  },
  // Q4 (Ans: C)
  {
    reasons: [
      'An asset serial number identifies hardware but does not document a risk acceptance decision.',
      'A firewall configuration shows technical settings, not formal governance acceptance.',
      'A documented acceptance decision provides auditable evidence that the authorized owner approved the risk.',
      'Training attendance records education participation rather than risk approval.'
    ],
    tip: 'Risk acceptance must be formally documented and retained as audit evidence.'
  },
  // Q5 (Ans: D)
  {
    reasons: [
      'Ranking teams using different MTTR definitions creates an unfair and invalid comparison.',
      'Setting identical targets does not resolve mismatched metric definitions.',
      'Averaging values based on different endpoints merges incompatible metrics.',
      'Agreeing on a common measurement definition first ensures fair, comparable MTTR data.'
    ],
    tip: 'Standardize metric definitions before comparing performance across teams.'
  },
  // Q6 (Ans: C)
  {
    reasons: [
      'An audit charter defines the purpose and authority of internal audit, not live SOC alerts.',
      'A risk acceptance form documents formal risk approval rather than real-time monitoring.',
      'A dashboard provides a live operational view of current SOC alerts on a single screen.',
      'A scorecard compares periodic performance against targets rather than showing live alert feeds.'
    ],
    tip: 'Viewing current live alerts on one screen calls for a dashboard.'
  },
  // Q7 (Ans: A)
  {
    reasons: [
      'Activating manual review for affected decisions immediately reduces fraud risk while the team investigates.',
      'Accepting all degraded model decisions allows fraudulent transactions to pass unchecked.',
      'Disabling monitoring blinds the team to ongoing failures.',
      'Retraining immediately on unverified data can introduce new errors or data poisoning.'
    ],
    tip: 'When an AI control degrades, fall back to human review to control risk while investigating.'
  },
  // Q8 (Ans: B)
  {
    reasons: [
      'An OTP is a temporary authentication code, not a random value stored with a password hash.',
      'A salt is a unique random value combined with a password before hashing so identical passwords yield different hashes.',
      'Ciphertext is encrypted data that can be reversed with a key, unlike a password hash salt.',
      'A username identifies an account rather than serving as a cryptographic random salt.'
    ],
    tip: 'A unique random value added before hashing each password is a salt.'
  },
  // Q9 (Ans: D)
  {
    reasons: [
      'Counting invitations measures outreach activity, not whether staff apply training.',
      'Training budget measures resource input, not behavioral results.',
      'Slide count measures content length rather than real-world learning transfer.',
      'The percentage of simulated phishing emails reported directly measures whether employees apply their training.'
    ],
    tip: 'Measure applied behavior—such as reporting simulated phishing—to assess training effectiveness.'
  },
  // Q10 (Ans: A)
  {
    reasons: [
      'A Business Continuity Plan (BCP) defines workaround procedures, such as paper forms, to keep essential operations running during an outage.',
      'A DRP focuses on restoring IT systems rather than running manual business workarounds.',
      'An access policy governs permissions rather than outage continuity workarounds.',
      'An IRP addresses cybersecurity incident handling rather than manual clinical continuity.'
    ],
    tip: 'Keeping operations moving while IT is unavailable (e.g., paper forms) is covered by BCP.'
  },
  // Q11 (Ans: B)
  {
    reasons: [
      'MTTD measures average time to detect an incident, not data loss tolerance.',
      'Recovery Point Objective (RPO) defines the maximum acceptable amount of data loss measured in time.',
      'MTD defines the maximum total downtime a business can tolerate.',
      'RTO defines the target time to restore a system or service.'
    ],
    tip: 'Acceptable data loss measured in time is RPO (Recovery Point Objective).'
  },
  // Q12 (Ans: C)
  {
    reasons: [
      'Avoidance would eliminate the accounts or service entirely rather than adding MFA.',
      'Transfer shifts financial impact to another party rather than lowering compromise likelihood.',
      'Mitigation adds controls such as MFA to reduce the likelihood of account compromise.',
      'Acceptance leaves the risk untreated without implementing a new control.'
    ],
    tip: 'Adding a security control like MFA to lower risk is risk mitigation.'
  },
  // Q13 (Ans: A)
  {
    reasons: [
      'Actual recovery (90 minutes) met the 120-minute RTO, and data loss (10 minutes) met the 15-minute RPO, so both objectives were met.',
      'Neither statement is false because both recovery time and data loss stayed within limits.',
      'RTO was also met because 90 minutes is under 2 hours (120 minutes).',
      'RPO was also met because 10 minutes is under 15 minutes.'
    ],
    tip: 'Convert units consistently (2 hours = 120 minutes) and verify RTO and RPO separately.'
  },
  // Q14 (Ans: D)
  {
    reasons: [
      'Identify focuses on understanding assets and risks rather than applying encryption safeguards.',
      'Recover restores systems and data after an incident.',
      'Detect identifies anomalies and active threats.',
      'Protect implements safeguards—such as laptop encryption—to secure stored information.'
    ],
    tip: 'Applying preventive safeguards like encryption maps to NIST CSF Protect.'
  },
  // Q15 (Ans: D)
  {
    reasons: [
      'License counts track procurement resources, not blocking effectiveness.',
      'Training sessions do not test whether endpoint protection blocks malware.',
      'Percentage of agents installed measures deployment coverage, not whether threats are actually blocked.',
      'Percentage of test threats blocked directly verifies that the control works effectively.'
    ],
    tip: 'Coverage (agents installed) is not effectiveness—test whether threats are actually blocked.'
  },
  // Q16 (Ans: A)
  {
    reasons: [
      'Secondary risk is a new risk introduced directly as a result of implementing a risk treatment or control.',
      'Inherent disclosure risk is the original pre-control risk, not the new key-loss risk.',
      'Risk transfer is a treatment option, not a type of newly introduced risk.',
      'Risk appetite is organizational willingness to take risk, not a new risk event.'
    ],
    tip: 'A new risk created by a security control is called secondary risk.'
  },
  // Q17 (Ans: C)
  {
    reasons: [
      'ISO/IEC 27002 provides information security control guidance rather than overall enterprise IT governance.',
      'CIS Benchmarks provide technical hardening settings for specific platforms.',
      'COBIT is a framework for governing and managing enterprise IT so it aligns with business goals and delivers value.',
      'ISO 22301 governs business continuity management systems.'
    ],
    tip: 'Aligning enterprise IT with business value and governance points to COBIT.'
  },
  // Q18 (Ans: B)
  {
    reasons: [
      'An asset inventory lists assets rather than comparing patching results to a target.',
      'A scorecard tracks periodic performance metrics against an explicit target such as 95%.',
      'A live alert dashboard focuses on real-time operational events rather than monthly target scoring.',
      'An incident ticket tracks a single security incident.'
    ],
    tip: 'Comparing periodic results against a target maps to a scorecard.'
  },
  // Q19 (Ans: B)
  {
    reasons: [
      'A recovery objective (RTO/RPO) sets restoration targets rather than warning of future compromise.',
      'A leading indicator warns of growing exposure before an incident or breach occurs.',
      'A loss estimate quantifies potential financial damage rather than categorizing an early-warning indicator.',
      'A lagging indicator measures events or losses after they have already happened.'
    ],
    tip: 'Early warnings of future compromise are leading indicators.'
  },
  // Q20 (Ans: C)
  {
    reasons: [
      '60 minutes does not match the elapsed time between 09:00 and 09:20.',
      '40 minutes overstates the time from 09:00 to 09:20.',
      'Detection time from 09:00 to 09:20 is 20 minutes.',
      '9 minutes does not equal 09:20 minus 09:00.'
    ],
    tip: 'Detection time = detection timestamp minus attack start timestamp.'
  },
  // Q21 (Ans: B)
  {
    reasons: [
      'Data drift refers to changes in input data distributions over time rather than inventing citations.',
      'Hallucination occurs when an AI system generates confident yet fabricated outputs such as nonexistent citations.',
      'Shadow AI refers to unapproved AI tool usage, which is not stated here.',
      'Model theft involves unauthorized extraction of a model.'
    ],
    tip: 'Confident but fabricated AI content (such as fake citations) is hallucination.'
  },
  // Q22 (Ans: D)
  {
    reasons: [
      'Both numerator and denominator are given for each office, so infection rates are easily calculated.',
      'The second office has more infected devices (20), but its rate is only 2% (20/1,000).',
      'The infection rates differ (10% versus 2%), so they are not equal.',
      'The first office has a 10% infection rate (10/100), which is five times higher than the second office\'s 2% (20/1,000).'
    ],
    tip: 'Always calculate percentages (infected / total) when comparing rates across different sizes.'
  },
  // Q23 (Ans: A)
  {
    reasons: [
      'A standard specifies mandatory, measurable requirements such as minimum password length and approved authentication methods.',
      'A risk register tracks identified risks and owners rather than mandatory technical rules.',
      'A guideline offers optional recommendations rather than mandatory minimums.',
      'A procedure explains step-by-step execution rather than defining baseline mandatory rules.'
    ],
    tip: 'Mandatory minimum requirements belong in a standard.'
  },
  // Q24 (Ans: A)
  {
    reasons: [
      'A Key Control Indicator (KCI) measures whether a specific control, such as badge access enforcement, operates effectively.',
      'A KRI tracks broad risk exposure trends rather than testing a specific control\'s blocking behavior.',
      'MTTD measures average incident detection time.',
      'A KPI tracks general performance targets rather than specifically verifying control effectiveness.'
    ],
    tip: 'Testing whether a control blocks unauthorized actions measures a KCI.'
  },
  // Q25 (Ans: A)
  {
    reasons: [
      'Verifying through an independently known trusted channel protects against voice spoofing and impersonation.',
      'Approving based on a familiar voice is dangerous because attackers can mimic or clone voices.',
      'Updating the account first exposes funds to fraud before verification occurs.',
      'Replying to the same message uses a potentially attacker-controlled channel.'
    ],
    tip: 'Verify urgent financial requests out-of-band through an independently known contact.'
  },
  // Q26 (Ans: A)
  {
    reasons: [
      'Shadow AI describes the unauthorized use of unapproved AI tools or services outside organizational governance.',
      'Data poisoning involves manipulating training data to corrupt model behavior.',
      'Model drift refers to performance degradation over time as real-world data shifts.',
      'Model theft involves stealing a model\'s parameters or architecture.'
    ],
    tip: 'Using unapproved AI tools for work data is Shadow AI.'
  },
  // Q27 (Ans: A)
  {
    reasons: [
      'NIST CSF Current and Target Profiles document present and desired cybersecurity outcomes to identify and prioritize gaps.',
      'Implementation Tiers describe organizational risk management rigor and maturity, not outcome profiles.',
      'Incident playbooks guide response actions during active security incidents.',
      'Recovery sites provide backup facilities for business continuity and disaster recovery.'
    ],
    tip: 'Comparing current outcomes with desired future outcomes uses NIST CSF Current and Target Profiles.'
  },
  // Q28 (Ans: D)
  {
    reasons: [
      'ITIL focuses on IT service management practices, not ISMS certification.',
      'COBIT focuses on enterprise IT governance rather than ISMS certification.',
      'ISO/IEC 27002 provides control guidance and cannot be used for ISMS certification.',
      'ISO/IEC 27001 defines the certifiable requirements for an ISMS.'
    ],
    tip: 'Certification of an ISMS uses ISO/IEC 27001.'
  },
  // Q29 (Ans: C)
  {
    reasons: [
      'An access list specifies who can access a resource, not risk owners or treatment status.',
      'An asset inventory tracks hardware and software assets rather than risk treatment progress.',
      'A risk register consolidates identified risks, assigned owners, and treatment status in one governance record.',
      'An incident log records past or active security incidents rather than enterprise risk tracking.'
    ],
    tip: 'Risks, owners, and treatment status live in the risk register.'
  },
  // Q30 (Ans: C)
  {
    reasons: [
      'Disaster recovery restores IT systems after major disruptions, not orientation phishing training.',
      'Access provisioning grants system accounts and permissions.',
      'Teaching new hires how to recognize and report suspicious emails builds security awareness and safer habits.',
      'Risk transfer shifts financial impact to another party such as an insurer.'
    ],
    tip: 'Teaching employees how to spot and report threats during orientation is security awareness.'
  },
  // Q31 (Ans: B)
  {
    reasons: [
      'Sunday\'s full backup alone omits changes made on Monday and Tuesday.',
      'Restoring Tuesday\'s state requires Sunday\'s full backup plus Tuesday\'s differential backup, which includes all changes since Sunday.',
      'Differential backups alone cannot restore files that did not change after the full backup.',
      'Tuesday\'s differential backup alone lacks the base data from Sunday\'s full backup.'
    ],
    tip: 'To restore with differentials, use the last full backup plus the single latest differential.'
  },
  // Q32 (Ans: B)
  {
    reasons: [
      'Vishing is conducted through voice calls rather than SMS messages.',
      'Smishing is phishing delivered via fraudulent SMS text messages.',
      'Tailgating is unauthorized physical entry behind someone through a door.',
      'Baiting lures victims with an enticing offer or physical device rather than denoting the SMS channel.'
    ],
    tip: 'Fraudulent SMS messages are smishing.'
  },
  // Q33 (Ans: C)
  {
    reasons: [
      'Recover restores operations and assets after an incident.',
      'Respond takes action to contain and manage detected incidents.',
      'Identify covers inventorying assets such as servers and understanding their business criticality.',
      'Detect monitors for anomalies and security events.'
    ],
    tip: 'Asset inventory and business criticality belong to NIST CSF Identify.'
  },
  // Q34 (Ans: D)
  {
    reasons: [
      'A draft policy shows planned rules, not that a review was executed.',
      'A blank form contains no record of completed review work.',
      'A list of planned meetings proves scheduling only, not execution.',
      'Dated review results and approval records provide concrete audit proof that the quarterly review occurred.'
    ],
    tip: 'Auditors look for dated execution records and approvals as proof of compliance.'
  },
  // Q35 (Ans: B)
  {
    reasons: [
      'Standardizing alert ownership does not fix comparing a 7-day count against a 30-day count.',
      'Standardizing the reporting period ensures both totals cover comparable time windows.',
      'Chart color affects presentation only and does not fix mismatched time periods.',
      'Changing the report title does not make weekly and monthly raw totals comparable.'
    ],
    tip: 'Standardize the reporting period before comparing raw totals across time.'
  },
  // Q36 (Ans: A)
  {
    reasons: [
      'Mean Time to Detect (MTTD) measures the average time from when an incident starts until it is discovered.',
      'MTTR measures average time to respond, remediate, or recover after detection.',
      'MTBF measures average operating time between system failures.',
      'MTTC measures average time to contain an incident.'
    ],
    tip: 'Average time from incident start to discovery is MTTD.'
  },
  // Q37 (Ans: C)
  {
    reasons: [
      'KRI monitors risk exposure signals rather than task completion performance.',
      'RPO defines acceptable data loss in disaster recovery.',
      'KPI measures operational performance against targets such as completing security tasks on time.',
      'KCI measures whether a specific security control functions effectively.'
    ],
    tip: 'Tracking percentage of tasks completed on time is a KPI.'
  },
  // Q38 (Ans: C)
  {
    reasons: [
      'SMS codes can be phished when a user types them into a spoofed login page.',
      'Email verification codes can likewise be tricked from users on fake login sites.',
      'A FIDO2 security key binds authentication cryptographically to the legitimate site origin, resisting fake login pages.',
      'Passwords and security questions are both knowledge factors easily captured by phishing.'
    ],
    tip: 'Phishing resistance against fake login websites requires origin-bound FIDO2.'
  },
  // Q39 (Ans: C)
  {
    reasons: [
      'Whaling targets senior executives rather than specifying a favor-for-information exchange.',
      'Shoulder surfing relies on physically watching someone enter sensitive data.',
      'Quid pro quo offers a benefit or service (such as free tech support) in exchange for credentials or access.',
      'Tailgating involves following someone physically through a restricted door.'
    ],
    tip: 'Offering a favor or service "in exchange for" credentials is quid pro quo.'
  },
  // Q40 (Ans: B)
  {
    reasons: [
      'More bandwidth speeds up replication—including replicating accidental deletions faster.',
      'Versioned backups with tested restoration preserve prior point-in-time states so deleted data can be recovered.',
      'Automatic failover switches to the standby site, which already received the replicated deletion.',
      'Faster replication propagates the deletion even more quickly without preserving earlier versions.'
    ],
    tip: 'Replication mirrors deletions too—you need tested, versioned backups to roll back.'
  },
  // Q41 (Ans: B)
  {
    reasons: [
      'KCI measures control operating effectiveness rather than risks exceeding tolerance.',
      'KRI (Key Risk Indicator) tracks risk exposure levels such as critical risks exceeding organizational tolerance.',
      'KPI measures operational task performance rather than risk threshold breaches.',
      'RTO is a recovery time target unrelated to enterprise risk tolerance tracking.'
    ],
    tip: 'Tracking risks above organizational tolerance is a Key Risk Indicator (KRI).'
  },
  // Q42 (Ans: D)
  {
    reasons: [
      'Identify focuses on understanding assets and risks rather than establishing leadership accountability.',
      'Recover restores operations following an incident.',
      'Detect identifies anomalies and potential compromises.',
      'Govern (NIST CSF 2.0) covers assigning cybersecurity responsibilities and approving organizational policy.'
    ],
    tip: 'Leadership policy approval and role assignment belong to NIST CSF 2.0 Govern.'
  },
  // Q43 (Ans: C)
  {
    reasons: [
      'Stopping simulations removes visibility into whether finance staff improve.',
      'Measuring attendance only does not fix repeated simulation failures.',
      'Targeted role-based training directly addresses the specific payment fraud gap observed in finance.',
      'Repeating generic company-wide training fails to address finance\'s specific high-risk workflow.'
    ],
    tip: 'When one department repeatedly fails domain-specific tests, deliver targeted role-based training.'
  },
  // Q44 (Ans: D)
  {
    reasons: [
      'ISO 31000 provides general risk management guidance rather than Linux hardening instructions.',
      'COBIT covers enterprise IT governance rather than OS configuration settings.',
      'ISO 22301 addresses business continuity management rather than Linux security baselines.',
      'CIS Benchmarks provide detailed, platform-specific secure configuration guidance for systems like Linux servers.'
    ],
    tip: 'Detailed OS-specific secure configuration guidance points to CIS Benchmarks.'
  },
  // Q45 (Ans: D)
  {
    reasons: [
      'Permanently excluding newly discovered devices hides real vulnerabilities.',
      'Reporting only the old percentage misrepresents the current environment.',
      'Concluding patching failed everywhere ignores the sudden addition of 500 previously unscanned devices.',
      'Checking the expanded device population first distinguishes a scope change from genuine patching deterioration.'
    ],
    tip: 'Always check whether the measured population/scope changed before concluding performance dropped.'
  },
  // Q46 (Ans: A)
  {
    reasons: [
      'Measuring from detection (10:00) to host isolation (10:15) gives a containment time of 15 minutes.',
      '25 minutes does not match 10:15 minus 10:00.',
      '10 minutes understates the 15-minute elapsed interval.',
      '60 minutes overstates the elapsed time from 10:00 to 10:15.'
    ],
    tip: 'Compute containment time strictly from the defined start event (detection) to isolation.'
  },
  // Q47 (Ans: A)
  {
    reasons: [
      'Tailgating is unauthorized physical entry achieved by following an authorized person through a secured door.',
      'Whaling is phishing targeted at senior executives.',
      'Shoulder surfing is visually observing sensitive information over someone\'s shoulder.',
      'Vishing is voice-based phishing over the telephone.'
    ],
    tip: 'Following someone through a secured door without authorization is tailgating.'
  },
  // Q48 (Ans: B)
  {
    reasons: [
      'Shoulder surfing involves observing credentials directly from a user\'s screen or keyboard.',
      'Credential stuffing reuses username/password pairs leaked from one breach to attempt logins on other services.',
      'A dictionary attack guesses passwords from a wordlist rather than testing stolen credential pairs.',
      'Password spraying tries a few common passwords across many accounts rather than replaying breached user credentials.'
    ],
    tip: 'Replaying credentials stolen from another site breach is credential stuffing.'
  },
  // Q49 (Ans: D)
  {
    reasons: [
      'Automatically accepting an unassessed threat violates risk governance and approval requirements.',
      'Ignoring the threat until the next audit leaves the organization exposed.',
      'Removing the threat from the register conceals known risk.',
      'Passing a compliance audit does not guarantee security; out-of-scope threats must still be assessed and treated via risk management.'
    ],
    tip: 'Compliance is not complete security—always assess and treat threats found outside audit scope.'
  },
  // Q50 (Ans: B)
  {
    reasons: [
      'Mitigation lowers risk while continuing to operate the service with added controls.',
      'Avoidance eliminates the risk by discontinuing the unsafe service altogether.',
      'Transfer shifts financial consequences to another party rather than stopping the service.',
      'Acceptance continues operating while absorbing the risk.'
    ],
    tip: 'Stopping an unsafe service to eliminate its risk is risk avoidance.'
  }
];
