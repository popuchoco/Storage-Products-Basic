import { byId } from '../core/dom.js';

export function initBackupChecklist() {
  const checklist = byId('backup-checklist');
  const boxes = [...checklist.querySelectorAll('input[type="checkbox"]')];
  const count = byId('check-count');
  const label = byId('check-label');

  function updateProgress() {
    const checkedCount = boxes.filter((input) => input.checked).length;
    count.textContent = `${checkedCount} / ${boxes.length} 已確認`;
    label.textContent = checkedCount === boxes.length ? '檢查完成' : '完成度';
  }

  checklist.addEventListener('change', updateProgress);
  updateProgress();
}

