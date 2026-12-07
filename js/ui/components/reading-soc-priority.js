const levels = ['High', 'Medium', 'Low'];
const labels = ['Critical', 'Major', 'Moderate', 'Minor', 'Informational'];
const examples = [
  ['เหตุที่กระทบเซิร์ฟเวอร์หลัก', 'ระบบสาขาหยุดให้บริการ', 'เครื่องพนักงานหนึ่งเครื่องต้องตรวจทันที'],
  ['ช่องโหว่สำคัญบนระบบหลังบ้าน', 'การตั้งค่าผิดที่มีผลต่อการทำงาน', 'โปรแกรมแจ้งข้อผิดพลาดเล็กน้อย'],
  ['ช่องโหว่ร้ายแรงบนระบบหลักที่ยังไม่พบการโจมตี รอรอบแพตช์ได้', 'Log ค้างส่งแต่ยังค้นจากต้นทางได้', 'บันทึกสถิติไว้ทบทวน'],
];

export function mountSocPriority(content, listen) {
  const host = content.querySelector('[data-re-interactive="soc-priority-matrix"]');
  if (!host || host.dataset.simMounted) return;
  host.dataset.simMounted = 'true';

  const options = levels.map((level, index) => `<option value="${index}">${level}</option>`).join('');
  host.innerHTML = `
    <div class="re-sim-toolbar">
      <label>Urgency <select data-soc-urgency>${options}</select></label>
      <label>Business Impact <select data-soc-impact>${options}</select></label>
      <button class="re-sim-btn" type="button" data-soc-reset>เริ่มใหม่</button>
    </div>
    <table>
      <thead><tr><th scope="col" aria-label="Urgency down, impact across">↓ / →</th>${levels.map(level => `<th scope="col">${level}</th>`).join('')}</tr></thead>
      <tbody>${levels.map((urgency, row) => `<tr><th scope="row">${urgency}</th>${levels.map((impact, column) => {
        const priority = row + column + 1;
        return `<td><button type="button" class="re-sim-btn" data-soc-row="${row}" data-soc-column="${column}" aria-label="P${priority}, urgency ${urgency}, impact ${impact}" aria-pressed="false">P${priority}</button></td>`;
      }).join('')}</tr>`).join('')}</tbody>
    </table>
    <p data-soc-result role="status"></p>`;

  const urgency = host.querySelector('[data-soc-urgency]');
  const impact = host.querySelector('[data-soc-impact]');
  const result = host.querySelector('[data-soc-result]');
  const cells = [...host.querySelectorAll('[data-soc-row]')];

  function select(row, column) {
    urgency.value = String(row);
    impact.value = String(column);
    const rank = row + column;
    for (const cell of cells) {
      cell.setAttribute('aria-pressed', String(cell.dataset.socRow === urgency.value && cell.dataset.socColumn === impact.value));
    }
    result.textContent = `P${rank + 1} · ${labels[rank]} — Urgency ${levels[row]} / Impact ${levels[column]}. ตัวอย่าง ${examples[row][column]}`;
  }

  const selectInputs = () => select(Number(urgency.value), Number(impact.value));
  listen(urgency, 'change', selectInputs);
  listen(impact, 'change', selectInputs);
  listen(host.querySelector('[data-soc-reset]'), 'click', () => select(1, 1));
  for (const cell of cells) {
    listen(cell, 'click', () => select(Number(cell.dataset.socRow), Number(cell.dataset.socColumn)));
  }
  select(1, 1);
}
