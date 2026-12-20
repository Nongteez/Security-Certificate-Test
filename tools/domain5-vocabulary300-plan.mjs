import fs from 'node:fs';

export const sourcePath = 'ISC2 Update 2026/Domain 5/ISC2_CC_Domain5_Vocabulary_300.md';
export const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

// Explicit human-reviewed reuse mapping for all 85 terms already represented across Domains 1–5.
// Format: source number -> [targetId, matchRule]
export const REUSE_MAP = {
  1: ['VOC-CC26-D5-001', 'exact existing term (Domain 5)'],
  2: ['VOC-CC26-D5-002', 'exact existing term (Domain 5)'],
  10: ['VOC-CC26-D1-034', 'exact existing term (Domain 1)'],
  15: ['VOC-CC26-D1-017', 'exact existing term (Domain 1)'],
  22: ['VOC-CC26-D5-003', 'equivalent to Media Sanitization (Domain 5)'],
  26: ['VOC-CC26-D5-004', 'exact existing term (Domain 5)'],
  27: ['VOC-CC26-D1-016', 'exact existing term (Domain 1)'],
  32: ['VOC-CC26-D5-005', 'exact existing term (Domain 5)'],
  33: ['VOC-CC26-D5-006', 'exact existing term (Domain 5)'],
  40: ['VOC-CC26-D1-020', 'exact existing term (Domain 1)'],
  47: ['VOC-CC26-D1-022', 'exact existing term (Domain 1)'],
  49: ['VOC-CC26-D5-008', 'exact existing term (Domain 5)'],
  51: ['VOC-CC26-D1-109', 'equivalent to Audit Trail / Logging (Domain 1)'],
  54: ['VOC-CC26-D4-201', 'exact existing term (Domain 4)'],
  60: ['VOC-CC26-D5-009', 'exact existing term (Domain 5)'],
  63: ['VOC-CC26-D4-155', 'exact existing term (Domain 4)'],
  64: ['VOC-CC26-D4-156', 'exact existing term (Domain 4)'],
  65: ['VOC-CC26-D5-010', 'exact existing acronym (Domain 5)'],
  67: ['VOC-CC26-D5-011', 'equivalent to Security Event Triage (Domain 5)'],
  70: ['VOC-CC26-D5-012', 'equivalent to Event Correlation (Domain 5)'],
  75: ['VOC-CC26-D4-035', 'exact existing term (Domain 4)'],
  76: ['VOC-CC26-D4-036', 'exact existing term (Domain 4)'],
  79: ['VOC-CC26-D1-124', 'exact existing term (Domain 1)'],
  84: ['VOC-CC26-D5-034', 'equivalent to Insider Risk (Domain 5; alias added)'],
  91: ['VOC-CC26-D4-265', 'exact existing term (Domain 4)'],
  92: ['VOC-CC26-D5-013', 'exact existing term (Domain 5)'],
  93: ['VOC-CC26-D5-014', 'exact existing acronym (Domain 5)'],
  101: ['VOC-CC26-D5-015', 'exact existing term (Domain 5)'],
  106: ['VOC-CC26-D1-110', 'exact existing term (Domain 1)'],
  107: ['VOC-CC26-D5-016', 'exact existing acronym (Domain 5)'],
  111: ['VOC-CC26-D5-018', 'exact existing term (Domain 5)'],
  112: ['VOC-CC26-D5-019', 'exact existing term (Domain 5)'],
  123: ['VOC-CC26-D3-205', 'exact existing term (Domain 3)'],
  129: ['VOC-CC26-D5-017', 'equivalent to Preservation Hold (Domain 5; alias added)'],
  132: ['VOC-CC26-D4-177', 'exact existing term (Domain 4)'],
  137: ['VOC-CC26-D2-046', 'exact existing term (Domain 2)'],
  138: ['VOC-CC26-D5-020', 'exact existing term (Domain 5)'],
  139: ['VOC-CC26-D2-047', 'equivalent to Simulation Exercise (Domain 2)'],
  141: ['VOC-CC26-D1-037', 'exact existing term (Domain 1)'],
  142: ['VOC-CC26-D5-021', 'equivalent to Asset Lifecycle Management (Domain 5)'],
  152: ['VOC-CC26-D5-022', 'acronym for End of Support (Domain 5; alias added)'],
  155: ['VOC-CC26-D1-082', 'exact existing term (Domain 1)'],
  158: ['VOC-CC26-D5-023', 'equivalent to Configuration Baseline (Domain 5)'],
  159: ['VOC-CC26-D5-024', 'exact existing term (Domain 5)'],
  164: ['VOC-CC26-D1-108', 'equivalent to Patch Management / Patching (Domain 1)'],
  166: ['VOC-CC26-D5-025', 'equivalent to Change Control (Domain 5; alias added)'],
  173: ['VOC-CC26-D5-026', 'exact existing term (Domain 5)'],
  174: ['VOC-CC26-D4-246', 'exact existing term (Domain 4)'],
  178: ['VOC-CC26-D5-027', 'exact existing term (Domain 5)'],
  179: ['VOC-CC26-D5-028', 'exact existing term (Domain 5)'],
  180: ['VOC-CC26-D5-029', 'exact existing term (Domain 5)'],
  189: ['VOC-CC26-D1-039', 'exact existing term (Domain 1)'],
  190: ['VOC-CC26-D5-030', 'exact existing term (Domain 5)'],
  195: ['VOC-CC26-D1-125', 'exact existing term (Domain 1)'],
  196: ['VOC-CC26-D5-031', 'exact existing acronym (Domain 5)'],
  197: ['VOC-CC26-D5-032', 'exact existing acronym (Domain 5)'],
  201: ['VOC-CC26-D5-033', 'exact existing term (Domain 5)'],
  204: ['VOC-CC26-D4-062', 'exact existing term (Domain 4)'],
  206: ['VOC-CC26-D4-208', 'exact existing term (Domain 4)'],
  207: ['VOC-CC26-D1-019', 'exact existing term (Domain 1)'],
  210: ['VOC-CC26-D4-205', 'exact existing term (Domain 4)'],
  215: ['VOC-CC26-D2-055', 'exact existing term (Domain 2)'],
  216: ['VOC-CC26-D2-056', 'exact existing term (Domain 2)'],
  217: ['VOC-CC26-D2-057', 'exact existing term (Domain 2)'],
  218: ['VOC-CC26-D2-058', 'exact existing term (Domain 2)'],
  221: ['VOC-CC26-D2-060', 'exact existing acronym (Domain 2)'],
  222: ['VOC-CC26-D2-061', 'exact existing acronym (Domain 2)'],
  225: ['VOC-CC26-D2-062', 'exact existing term (Domain 2)'],
  228: ['VOC-CC26-D5-035', 'exact existing term (Domain 5)'],
  241: ['VOC-CC26-D1-102', 'exact existing term (Domain 1)'],
  242: ['VOC-CC26-D1-105', 'exact existing term (Domain 1)'],
  243: ['VOC-CC26-D1-105', 'existing alias on Assess (Domain 1)'],
  246: ['VOC-CC26-D1-104', 'exact existing term (Domain 1)'],
  247: ['VOC-CC26-D1-103', 'exact existing term (Domain 1)'],
  248: ['VOC-CC26-D3-132', 'equivalent to REQUIRED (Domain 3)'],
  252: ['VOC-CC26-D3-165', 'exact existing term (Domain 3)'],
  255: ['VOC-CC26-D3-162', 'exact existing term (Domain 3)'],
  258: ['VOC-CC26-D3-113', 'existing alias on Access Revocation (Domain 3)'],
  276: ['VOC-CC26-D4-257', 'exact existing term (Domain 4)'],
  283: ['VOC-CC26-D1-096', 'exact existing term (Domain 1)'],
  285: ['VOC-CC26-D1-093', 'exact existing term (Domain 1)'],
  286: ['VOC-CC26-D1-094', 'exact existing term (Domain 1)'],
  287: ['VOC-CC26-D3-130', 'exact existing term (Domain 3)'],
  297: ['VOC-CC26-D4-266', 'exact existing term (Domain 4)'],
  299: ['VOC-CC26-D1-098', 'exact existing term (Domain 1)'],
};

function sectionToObjective(section) {
  const m = section.match(/^(5\.[1-5])\b/);
  return m ? m[1] : 'exam_strategy';
}

export function parseSource() {
  const text = fs.readFileSync(sourcePath, 'utf8');
  const lines = text.split(/\r?\n/);
  let section = '';
  const records = [];
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (trimmed.startsWith('## ')) {
      section = trimmed.slice(3).trim();
      continue;
    }
    const m = trimmed.match(/^\|\s*(\d+)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|$/);
    if (!m) continue;
    const no = Number(m[1]);
    records.push({
      no,
      source_id: `V${String(no).padStart(3, '0')}`,
      section,
      objective: sectionToObjective(section),
      term: m[2].trim(),
      pronunciation_th: m[3].trim(),
      thai_meaning: m[4].trim(),
      line: i + 1,
    });
  }
  return { text, records };
}

export function createPlan() {
  const { text, records } = parseSource();
  let nextNum = 36;
  const plan = records.map(r => {
    const reuse = REUSE_MAP[r.no];
    if (reuse) {
      return {
        ...r,
        action: 'reuse',
        target: reuse[0],
        match_rule: reuse[1],
      };
    }
    const target = `VOC-CC26-D5-${String(nextNum++).padStart(3, '0')}`;
    return {
      ...r,
      action: 'add',
      target,
      match_rule: 'new term',
    };
  });
  return { text, records, plan };
}
