/** Selector entries. Exam paths are relative to this module; learning content has no exam loader. */
import updatedExamConfig from './certs/isc2/cc/versions/next-bank/exam.config.js';
import {vocabularyCount} from './vocabulary-count.js';
const versions = [
  {
    id: 'isc2-cc-matching', certificationId: 'isc2-cc', type: 'matching',
    title: 'ISC2 CC 2026 — Matching Questions',
    description: 'Practice drag-and-drop matching questions covering cybersecurity concepts across multiple domains, aligned with the 2026 exam outline.',
    descriptionTh: 'ฝึกทำข้อสอบจับคู่แบบลากและวาง ครอบคลุมแนวคิดด้านความมั่นคงปลอดภัยไซเบอร์จากหลาย Domain ตามขอบเขตการสอบปี 2026',
    status: 'under-development'
  },
  {
    id: '2026',
    certificationId: 'isc2-cc',
    title: 'ISC2 CC — Legacy Practice Exam',
    titleKey: 'legacyExamTitle',
    description: 'Practice questions based on the previous ISC2 CC exam outline.',
    descriptionKey: 'legacyExamDescription',
    versionStyle: 'legacy',
    badge: '2026 Exam Outline',
    status: 'available',
    questionCount: 620,
    examConfigReference: './certs/isc2/cc/versions/2026/exam.config.js',
    domainMetadataReference: './certs/isc2/cc/versions/2026/exam.config.js',
    questionBankReference: './certs/isc2/cc/versions/2026/questions/'
  },
  {
    id: 'next-bank', // Provisional stable bank ID, not an official outline/date.
    certificationId: 'isc2-cc',
    title: 'ISC2 CC 2026 — Practice Exam',
    titleKey: 'currentExamTitle',
    description: 'Practice questions aligned with the updated ISC2 CC exam outline across all five domains, including AI security concepts.',
    descriptionKey: 'currentExamDescription',
    versionStyle: 'current',
    badge: '2026 Exam Outline',
    status: 'available',
    questionCount: updatedExamConfig.totalQuestions,
    examConfigReference: './certs/isc2/cc/versions/next-bank/exam.config.js',
    domainMetadataReference: './certs/isc2/cc/versions/next-bank/exam.config.js',
    questionBankReference: './certs/isc2/cc/versions/next-bank/questions/'
  },
  {
    id: 'isc2-cc-vocabulary',
    certificationId: 'isc2-cc',
    type: 'vocabulary',
    title: 'ISC2 CC — Exam Vocabulary',
    description: 'Learn and practice essential cybersecurity terminology for the ISC2 Certified in Cybersecurity (CC) exam.',
    descriptionTh: 'เรียนรู้และฝึกคำศัพท์สำคัญสำหรับเตรียมสอบ ISC2 Certified in Cybersecurity (CC)',
    status: 'available',
    vocabularyCount
  },
  {
    id: 'isc2-cc-learning-slides',
    certificationId: 'isc2-cc',
    type: 'learning',
    title: 'ISC2 CC 2026 — Learning Slides',
    titleKey: 'learningSlidesTitle',
    description: 'Explore cybersecurity concepts through interactive presentations, visual explanations, and structured lessons aligned with the 2026 exam outline.',
    status: 'coming-soon'
  },
  {
    id: 'isc2-cc-reading-notes',
    certificationId: 'isc2-cc',
    type: 'reading',
    hiddenFromSelection: true, // Remove to restore the preserved legacy reader card.
    title: 'ISC2 CC 2026 — Reading Notes',
    description: 'Read cybersecurity study notes with clear explanations, examples, and essential exam concepts.',
    status: 'available'
  },
  {
    id: 'isc2-cc-reading-notes-edit',
    certificationId: 'isc2-cc',
    type: 'reading',
    title: 'ISC2 CC 2026 — Reading Notes',
    description: 'Study cybersecurity concepts through structured notes, visual explanations, interactive simulations, and review scenarios aligned with the 2026 exam outline.',
    status: 'available'
  }
];

export default versions;

export function getExamVersions(certificationId) {
  return versions.filter(v => v.certificationId === certificationId);
}

/** Unknown, ambiguous, unavailable or incomplete entries never resolve to another bank. */
export function resolveExamVersion(certificationId, versionId, registry = versions) {
  const matches = registry.filter(v => v.certificationId === certificationId && v.id === versionId);
  if (matches.length !== 1) return null;
  const version = matches[0];
  // Missing type retains the existing exam-entry contract. Learning content never resolves as an exam.
  if ((version.type && version.type !== 'exam') || version.status !== 'available' || !version.title) return null;
  for (const key of ['examConfigReference', 'domainMetadataReference', 'questionBankReference']) {
    if (typeof version[key] !== 'string' || !version[key].startsWith('./certs/') || version[key].includes('..')) return null;
  }
  return version;
}

export function versionReferenceURL(reference) {
  return new URL(reference, import.meta.url);
}
