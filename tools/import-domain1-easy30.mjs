// Append user-supplied Easy questions; preserve all existing records and their order.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

const sourcePath = 'ISC2 Update 2026/Domain 1/ISC2_CC_Domain1_Easy_30_Bilingual.md';
const bankPath = 'data/certs/isc2/cc/versions/next-bank/questions/domain-1.js';
const metadataPath = 'data/certs/isc2/cc/versions/next-bank/question-metadata.json';
const source = fs.readFileSync(sourcePath, 'utf8');
const hash = createHash('sha256').update(source).digest('hex');
const blocks = [...source.matchAll(/^## Question (\d+)\r?\n([\s\S]*?)(?=^## Question |$(?![\s\S]))/gm)];
assert.equal(blocks.length, 30);
const letters = 'ABCD';
// English counterparts for the option-specific Thai explanations in the source.
const definitions = {
  'Availability': 'Availability keeps systems and information accessible when needed.',
  'Confidentiality': 'Confidentiality protects information against unauthorized disclosure.',
  'Integrity': 'Integrity protects information against unauthorized modification.',
  'Accounting': 'Accounting records user activity so it can be reviewed and attributed later.',
  'Asset': 'An asset is something valuable that needs protection.',
  'Threat': 'A threat is a potential cause of harm that may exploit a weakness.',
  'Security control': 'A security control is a safeguard used to manage risk.',
  'Vulnerability': 'A vulnerability is a weakness that a threat may exploit.',
  'Something you have': 'A possession factor uses an object held by the user, such as a smart card.',
  'Something you know': 'A knowledge factor uses a secret the user knows, such as a password or PIN.',
  'Something you are': 'An inherence factor uses a biometric characteristic, such as a fingerprint.',
  'Somewhere you are': 'Location is contextual information, rather than one of the three traditional authentication factor types.',
  'Procedure': 'A procedure specifies the detailed steps for carrying out a task.',
  'Regulation': 'A regulation is a legally enforceable requirement issued by an authority.',
  'Policy': 'A policy states management direction and organizational rules.',
  'Audit log': 'An audit log is a record of activities that have already occurred.',
  'Technical control': 'A technical control uses hardware or software to enforce security.',
  'Physical control': 'A physical control protects facilities or controls physical access.',
  'Administrative control': 'An administrative control uses management measures such as policies, procedures, and training.',
  'Logical control': 'A logical control operates through systems or software to restrict access.',
  'Risk avoidance': 'Risk avoidance stops or does not start the activity that creates the risk.',
  'Risk transfer': 'Risk transfer shifts some financial consequences or responsibility to a third party; it does not eliminate all accountability.',
  'Risk acceptance': 'Risk acceptance is an informed decision to retain a risk.',
  'Risk mitigation': 'Risk mitigation uses controls to reduce the likelihood or impact of a risk.',
  'Authentication': 'Authentication verifies a claimed identity.',
  'Identification': 'Identification is claiming an identity, for example by supplying a username.',
  'Authorization': 'Authorization determines the actions and resources a user is permitted to access.',
  'Canon 1': 'Canon 1 concerns protecting society, the common good, public trust, and infrastructure.',
  'Canon 2': 'Canon 2 concerns acting honorably, honestly, justly, responsibly, and legally.',
  'Canon 3': 'Canon 3 concerns providing diligent and competent service to principals.',
  'Canon 4': 'Canon 4 concerns advancing and protecting the profession.',
  'Non-repudiation': 'Non-repudiation provides evidence supporting attribution of an action, such as signing a document.',
  'ISO': 'ISO develops international standards and is not a U.S. government agency.',
  'NIST': 'NIST is a U.S. government agency that publishes standards and cybersecurity guidance.',
  'IEEE': 'IEEE develops engineering and technology standards, including networking standards.',
  'IETF': 'The IETF develops standards for Internet communication protocols.',
  'Due care': 'Due care means taking reasonable protective action appropriate to the circumstances.',
  'Due diligence': 'Due diligence involves investigating and evaluating relevant information to make and maintain informed security decisions.',
  'GDPR': 'The GDPR is an EU personal data protection regulation, rather than the U.S. health information law named in this question.',
  'PCI DSS': 'PCI DSS is a payment card data security standard, rather than a U.S. health information law.',
  'ISO 27001': 'ISO/IEC 27001 is an information security management system standard, rather than a U.S. health information law.',
  'HIPAA': 'HIPAA is a U.S. law whose rules protect health information held by covered entities and their business associates.',
  'Two': 'Two different secrets do not create two factor types: a password and PIN both use knowledge.',
  'Three': 'This scenario does not combine knowledge, possession, and inherence; both credentials are knowledge factors.',
  'One': 'A password and a PIN both use the same knowledge factor type: something you know.',
  'Four': 'The number of factor types is not the number of credentials or login steps; this scenario uses knowledge only.',
  'Privacy': 'Privacy includes appropriate handling of personal information, including collecting only what is necessary.',
  'Framework': 'A framework organizes activities and objectives at a high level rather than listing exact operational steps.',
  'ISC2': 'ISC2 is a cybersecurity professional certification organization, rather than the body developing Internet protocol standards.',
  'Risk treatment': 'Risk treatment is the selection and application of a response to risk.',
  'Personnel control': 'A personnel control concerns people and personnel security measures rather than automated network filtering.',
  'Law': 'A law is legally binding, rather than an optional organizational recommendation.',
  'Mandatory standard': 'A mandatory standard specifies required practices rather than optional recommendations.',
  'Guideline': 'A guideline provides recommended practices and allows flexibility.',
  'Inherent risk': 'Inherent risk is the risk before considering the effect of controls.',
  'Avoided risk': 'Avoided risk concerns an activity that has been stopped or not undertaken, rather than risk remaining after controls.',
  'Residual risk': 'Residual risk is the risk remaining after controls have been applied.',
  'Transferred risk': 'Transferred risk concerns consequences or responsibilities shifted to a third party, rather than all remaining risk after controls.'
};
const context = [
  'Encrypting customer records protects their confidentiality by preventing unauthorized disclosure.',
  'The known software weakness is a vulnerability; being unpatched leaves that weakness exposed.',
  'The smart card is an object the employee possesses, so it is something you have.',
  'Management is defining acceptable behavior and organizational rules, which is the purpose of a policy.',
  'The guard checks entry into a building, making this a physical access control.',
  'Stopping use of the risky application removes the activity creating the risk, which is avoidance.',
  'The user has already logged in; restrictions on administrator settings are determined by authorization.',
  'Protecting society and public trust is the focus of Canon 1.',
  'Backup servers support availability by keeping services running through hardware failures.',
  'NIST matches both clues: it is a U.S. government agency and publishes cybersecurity standards and guidance.',
  'Investigating a vendor before approving a contract demonstrates due diligence.',
  'Among these options, HIPAA is the U.S. law protecting health information within its scope.',
  'A firewall reduces unauthorized access risk while the network remains in use, which is mitigation.',
  'Both the password and PIN are knowledge factors, so only one different factor type is used.',
  'A digital signature supports non-repudiation by providing evidence linking a signer to a signed document.',
  'Requiring security awareness training is a management and personnel measure, so it is an administrative control.',
  'Exact incident reporting steps belong in a procedure.',
  'Management has explicitly decided to retain the low-level risk and recorded that decision, which is acceptance.',
  'Refusing to misuse privileged access reflects the honest and responsible conduct required by Canon 2.',
  'Recording logins and file access is the accounting component of AAA.',
  'Changing a transaction amount without permission violates the integrity of the information.',
  'The IETF is the organization associated with developing Internet communication protocol standards.',
  'Applying the patch is reasonable protective action, demonstrating due care.',
  'The valuable customer database is the asset that requires protection.',
  'Collecting only necessary personal information applies data minimization and directly supports privacy.',
  'The firewall enforces security through technology, so it is a technical control.',
  'The recommendation permits other approved methods, which is characteristic of a guideline.',
  'A fingerprint is a biometric characteristic, so it is something you are.',
  'The risk left after applying security controls is residual risk.',
  'Mentoring junior analysts helps advance the profession, matching Canon 4.'
];
const objectives = {
  'CIA Triad': '1.1', 'Risk Management': '1.2', 'Authentication & AAA': '1.1',
  'Governance Elements': '1.3', 'Security Controls': '1.4', 'Code of Ethics': '1.5',
  'Standards & Frameworks': '1.3', 'Due Care & Due Diligence': '1.5', 'Non-repudiation & Privacy': '1.1'
};
const metadata = [];
const added = blocks.map((block, index) => {
  const body = block[2];
  const field = name => {
    const line = body.split(/\r?\n/).find(line => line.startsWith(`**${name}:** `));
    assert.ok(line, name);
    return line.slice(`**${name}:** `.length).trim();
  };
  const section = (from, to) => body.split(from)[1].split(to)[0];
  const options = [...section('### Options', '**Correct Answer').matchAll(/^- ([A-D])\. (.+?) — (.+)\r?$/gm)];
  const reasons = [...section('### Explanation (TH)', '### Vocabulary').matchAll(/^- ([A-D])\. (.+?) — (ถูก|ผิด): (.+)\r?$/gm)];
  assert.equal(options.length, 4); assert.equal(reasons.length, 4);
  assert.equal(field('Difficulty'), 'Easy');
  const correct = letters.indexOf(field('Correct Answer (EN)')[0]);
  assert.ok(correct >= 0); assert.equal(field('Correct Answer (TH)')[0], letters[correct]);
  assert.equal(field('Correct Answer (EN)'), `${letters[correct]}. ${options[correct][2]}`);
  assert.equal(field('Correct Answer (TH)'), `${letters[correct]}. ${options[correct][3]}`);
  const perOption = options.map((o, i) => {
    assert.equal(o[1], letters[i]); assert.equal(reasons[i][1], o[1]);
    assert.equal(reasons[i][2], o[2]); assert.equal(reasons[i][3], i === correct ? 'ถูก' : 'ผิด');
    assert.ok(definitions[o[2]], o[2]);
    return {en: i === correct ? context[index] : `${definitions[o[2]]} This does not match the concept asked about in this scenario.`, th: reasons[i][4]};
  });
  const q = {
    id: 1286 + index, dom: 1, difficulty: 'easy',
    question: field('Question (EN)'), options: options.map(o => o[2]), correct_idx: correct,
    explanation: perOption.map((r, i) => `${letters[i]}. ${i === correct ? 'Correct' : 'Incorrect'}: ${r.en}`).join('\n'),
    short_explanation_en: perOption[correct].en,
    question_th: field('Question (TH)'), options_th: options.map(o => o[3]),
    explanation_th: perOption.map((r, i) => `${letters[i]}. ${i === correct ? 'ถูก' : 'ผิด'}: ${r.th}`).join('\n'),
    explanation_detail: {
      correct: perOption[correct],
      incorrect: perOption.flatMap((r, i) => i === correct ? [] : [{letter: letters[i], text_en: r.en, text_th: r.th}]),
      exam_tip: {en: definitions[options[correct][2]], th: field('Memory Tip')}
    },
    vocabulary: [...section('### Vocabulary', '**Memory Tip').matchAll(/^- (.+?) — (.+)\r?$/gm)].map(v => ({en: v[1], th: v[2]}))
  };
  const line = source.slice(0, block.index).split('\n').length;
  const topic = field('Topic'); assert.ok(objectives[topic]); assert.equal(q.vocabulary.length, 3);
  metadata.push({id: q.id, domain: 1, objective: objectives[topic], target: q.question,
    source: {path: sourcePath, line, heading: `Question ${block[1]}`, question: `D1-EASY-${block[1]}`},
    source_start: line, source_end: line + block[0].trimEnd().split('\n').length - 1,
    source_sha256: hash, topic, difficulty_estimate: 'easy', supporting_claim: q.short_explanation_en,
    provenance: 'User-supplied bilingual practice question. Original stems, options, answer keys and Thai per-option reasons retained. English per-option explanations added; raw source unchanged.',
    review_status: 'Model-assisted source/key consistency and bilingual desk review; independent qualified human acceptance not claimed.'});
  return q;
});
const text = fs.readFileSync(bankPath, 'utf8');
const start = text.indexOf('['), end = text.lastIndexOf(']');
const previous = JSON.parse(text.slice(start, end + 1));
// This importer deliberately refuses to rewrite an already-imported or changed bank.
assert.equal(previous.length, 120);
for (const domain of [1, 2, 3, 4, 5]) {
  const path = `data/certs/isc2/cc/versions/next-bank/questions/domain-${domain}.js`;
  const raw = fs.readFileSync(path, 'utf8');
  const bank = JSON.parse(raw.slice(raw.indexOf('['), raw.lastIndexOf(']') + 1));
  assert.ok(bank.every(q => !added.some(a => a.id === q.id)), 'ID collision');
  const stems = new Set(bank.map(q => q.question.trim().toLowerCase()));
  assert.ok(added.every(q => !stems.has(q.question.trim().toLowerCase())), 'Duplicate stem');
}
assert.equal(new Set(added.map(q => q.question)).size, 30);
const metadataText = fs.readFileSync(metadataPath, 'utf8');
const existingMetadata = JSON.parse(metadataText);
assert.ok(existingMetadata.every(m => !added.some(q => q.id === m.id)));
// Splice at the array ends: old question/metadata blocks remain verbatim and in order.
const output = text.slice(0, end).trimEnd() + ',\n' + JSON.stringify(added, null, 2).slice(2, -2) + '\n' + text.slice(end);
const headerUpdated = output.replace('Question Count: 120', 'Question Count: 150');
assert.deepEqual(JSON.parse(headerUpdated.slice(headerUpdated.indexOf('['), headerUpdated.lastIndexOf(']') + 1)).slice(0, 120), previous);
const metadataEnd = metadataText.lastIndexOf(']');
const metadataOutput = metadataText.slice(0, metadataEnd).trimEnd() + ',\n' + JSON.stringify(metadata, null, 2).slice(2, -2) + '\n' + metadataText.slice(metadataEnd);
assert.deepEqual(JSON.parse(metadataOutput).slice(0, existingMetadata.length), existingMetadata);
fs.writeFileSync(bankPath, headerUpdated);
fs.writeFileSync(metadataPath, metadataOutput);
console.log('Appended Easy 30 (IDs 1286–1315). Domain 1: 150; Current bank: 432. Existing order/content unchanged.');
