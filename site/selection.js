import { drawVisual } from './visual.js';
import { mountWorksheet } from './worksheet.js';

const el = (tag, cls = '', text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = String(text);
  return node;
};
const position = row => [row?.book, row?.chapter && `${row.chapter}단원`, row?.unit,
  row?.page && `${row.page}쪽`, row?.number].filter(Boolean).join(' · ');
const queryFor = (id, mode) => '/api/item?' + new URLSearchParams({ id, ...(mode === 'similar' ? { similar: '1' } : mode === 'example' ? { example: '1' } : mode !== 'main' ? { practice: mode } : {}) });
const itemKey = (id, mode) => `${id}::${mode}`;

export function mountSelection({ api, review = false } = {}) {
  const items = [];
  const pending = new Set();
  const bound = new WeakSet();
  const dock = el('aside', 'selection-dock');
  dock.hidden = true;
  document.body.append(dock);

  function refresh() {
    const selected = new Set(items.map(item => item.key));
    document.querySelectorAll('[data-selection-key]').forEach(button => {
      const isSelected = selected.has(button.dataset.selectionKey);
      button.setAttribute('aria-pressed', String(isSelected));
      if (!button.dataset.selectionLabel) button.dataset.selectionLabel = button.textContent.trim() || '담기';
      button.textContent = isSelected ? '담김 · 빼기' : button.dataset.selectionLabel;
      button.disabled = pending.has(button.dataset.selectionKey) || (!isSelected && items.length >= 20);
      button.classList.toggle('is-selected', isSelected);
    });
    dock.hidden = items.length === 0 || location.hash.split('/')[0] === '#paper';
    dock.replaceChildren();
    dock.append(el('span', 'selection-dock-count', `${items.length}문항 선택`));
    const link = el('a', 'selection-dock-link', '선택한 문항 보기');
    link.href = '#paper'; dock.append(link);
  }

  function add(button, row, mode = 'main') {
    if (!button || !row?.id) return;
    const key = itemKey(row.id, mode);
    button.dataset.selectionKey = key;
    button.dataset.selectionLabel ||= button.textContent.trim() || '담기';
    if (bound.has(button)) { refresh(); return; }
    bound.add(button);
    button.addEventListener('click', async () => {
      const existing = items.findIndex(item => item.key === key);
      if (existing >= 0) { items.splice(existing, 1); refresh(); return; }
      if (items.length >= 20 || pending.has(key)) return;
      pending.add(key); refresh();
      try {
        const data = await api(queryFor(row.id, mode));
        if (!data?.prompt || !data.row) throw Error(data?.error || '문항을 열 수 없어요.');
        const fingerprint = data.fingerprint || `${data.prompt}\u0000${data.visual || ''}`;
        const same = items.findIndex(item => item.fingerprint === fingerprint);
        if (same >= 0) {
          if (items[same].key === key) items.splice(same, 1);
          else button.setAttribute('aria-label', '같은 내용의 문항이 이미 담겨 있어요');
        } else if (items.length < 20) items.push({ key, row: data.row, mode, fingerprint, prompt: data.prompt, visual: data.visual || '' });
      } catch (error) { button.setAttribute('title', error.message || '문항을 담지 못했어요.'); }
      finally { pending.delete(key); refresh(); }
    });
    refresh();
  }

  function show(host) {
    dock.hidden = true;
    const page = el('section', 'page selection-page');
    const header = el('header', 'selection-header');
    const back = el('button', 'selection-back', '← 돌아가기'); back.type = 'button'; back.addEventListener('click', () => history.back());
    header.append(back, el('p', 'selection-eyebrow', '3% 올림피아드 1과정'), el('h1', '', '선택한 문항'));
    header.append(el('p', 'selection-description', '교재 문항과 유형 연습을 골라 한 장의 문제지로 구성해 보세요.'));
    page.append(header);
    const list = el('ol', 'selection-list');
    const output = el('div', 'worksheet-output selection-sheet-output'); output.id = 'worksheet-output';
    if (!items.length) page.append(el('p', 'selection-empty', '아직 담은 문항이 없어요. 문제 아래에서 ‘담기’를 눌러 주세요.'));
    items.forEach((item, index) => {
      const li = el('li', 'selection-item');
      const info = el('div', 'selection-item-info');
      info.append(el('span', 'selection-item-number', `${index + 1}.`), el('strong', 'selection-item-title', position(item.row) || item.row.caption || '선택 문항'));
      info.append(el('span', 'selection-item-source', sourceLabel(item)));
      const prompt = el('p', 'selection-item-prompt', item.prompt);
      if (item.visual) { const visual = el('div', 'selection-item-visual'); drawVisual(visual, item.visual); info.append(prompt, visual); }
      else info.append(prompt);
      const controls = el('div', 'selection-item-controls');
      const up = el('button', '', '위로'); up.type = 'button'; up.disabled = index === 0;
      up.addEventListener('click', () => { [items[index - 1], items[index]] = [items[index], items[index - 1]]; show(host); });
      const down = el('button', '', '아래로'); down.type = 'button'; down.disabled = index === items.length - 1;
      down.addEventListener('click', () => { [items[index + 1], items[index]] = [items[index], items[index + 1]]; show(host); });
      const remove = el('button', 'is-remove', '빼기'); remove.type = 'button'; remove.addEventListener('click', () => { items.splice(index, 1); refresh(); show(host); });
      controls.append(up, down, remove); li.append(info, controls); list.append(li);
    });
    if (items.length) {
      page.append(list);
      const actions = el('div', 'selection-actions');
      const student = el('button', 'selection-primary', '학생용 문제지 미리보기'); student.type = 'button';
      student.addEventListener('click', () => mountWorksheet(output, { rows: items.map(({ row, mode }) => ({ ...row, _mode: mode })), book: '선택한 문항', unit: `${items.length}문항`, api, audience: 'student', status: statusLine }));
      actions.append(student);
      if (review) {
        const teacher = el('button', 'selection-secondary', '교사용 답지 미리보기'); teacher.type = 'button';
        teacher.addEventListener('click', () => mountWorksheet(output, { rows: items.map(({ row, mode }) => ({ ...row, _mode: mode })), book: '선택한 문항', unit: `${items.length}문항`, api, audience: 'teacher', status: statusLine }));
        actions.append(teacher);
      }
      const statusLine = el('p', 'selection-status'); statusLine.setAttribute('aria-live', 'polite');
      page.append(actions, statusLine, output);
    }
    host.replaceChildren(page);
  }

  function sourceLabel(item) {
    if (item.mode === 'similar') return '같은 출처 · 유사문항';
    if (item.mode?.startsWith('easy-')) return '난이도 연습 · 더 쉽게';
    if (item.mode?.startsWith('same-')) return '난이도 연습 · 같은 난이도';
    if (item.mode?.startsWith('hard-')) return '난이도 연습 · 더 어렵게';
    if (item.row.fc) return '유형 예시';
    if (item.row.original) return '편집 문항 · 교재 위치 연결';
    return '문제은행 문항';
  }

  refresh();
  return { add, show, refresh };
}
