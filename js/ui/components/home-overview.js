import updatedExam from '../../../data/certs/isc2/cc/versions/next-bank/exam.config.js';
import { vocabularyCount } from '../../../data/vocabulary-count.js';

// Used by the visible home screen and the initial HTML snapshot; no bot-only copy.
export const homeOverviewHtml = `
<section class="home-overview cert-section" aria-labelledby="study-overview-title">
  <h2 id="study-overview-title">ฝึกสอบ ISC2 CC 2026 ฟรี · EN / TH</h2>
  <p lang="th">ฝึกข้อสอบจำลอง ${updatedExam.totalQuestions} ข้อตามโครงสร้างใหม่ปี 2026 พร้อมเหตุผลของทุกตัวเลือก อ่าน Reading Notes ทบทวนสไลด์ และเรียนคำศัพท์ ${vocabularyCount} คำ เลือกภาษาอังกฤษ ไทย หรือ EN+TH ได้โดยไม่ต้องสมัครสมาชิก</p>
  <p lang="en">Free ISC2 Certified in Cybersecurity practice with ${updatedExam.totalQuestions} updated-outline questions, bilingual explanations, reading notes and ${vocabularyCount} vocabulary flashcards. Open ISC2 above to choose a study mode or the previous outline.</p>
  <details><summary lang="th">เนื้อหาทั้ง 5 โดเมนและข้อมูลแบบฝึกหัด</summary>
    <p lang="en">Security Principles; Security Governance; Identity and Access Management (IAM); Networking and Cloud Security; Security Operations and Incident Response.</p>
    <p class="home-overview-note" lang="en">Independent study resource, not affiliated with or endorsed by ISC2. Original practice questions, not actual exam items. Roadmap certifications are not yet available.</p>
  </details>
</section>`;
