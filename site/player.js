import { linkedBookLabel } from './worksheet.js';
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
};

const button = (label, className = 'player-button') => {
  const node = el('button', className, label);
  node.type = 'button';
  return node;
};

export function mountPlayer(host, item, { back, switchQuestion, showMap, next, api, add }) {
  const row = item?.row || {};
  const similar = item?.similar === true;
  const example = item?.example === true;
  const canSwitch = row.similar && !example && typeof switchQuestion === 'function';
  const isFC = row.fc === true || example;
  const sourceTitle = linkedBookLabel(row);
  const playable = row.play === true && typeof item?.prompt === 'string';
  let disposed = false;

  host.replaceChildren();
  host.classList.add('player');
  host.setAttribute('aria-live', 'polite');
  const shell = el('div', 'player-shell');
  const top = el('header', 'player-top');
  const backButton = button(row.linkedBook ? '← 돌아가기' : '← 문제 목록', 'player-back');
  backButton.addEventListener('click', () => back?.());
  top.append(backButton, el('span', 'player-brand', '교재 선택 · 미리보기 · 인쇄'));
  shell.append(top);

  const hero = el('section', 'player-hero');
  const badges = el('div', 'player-badges');
  badges.append(el('span', `player-badge ${isFC ? 'is-blue' : similar ? 'is-orange' : 'is-green'}`,
    !playable ? (row.original ? '교재 원문 위치 확인됨 · 문항 검토 중' : '검토 중') : similar ? '검산 유사문항' : sourceTitle || (row.original ? '교재 문제' : isFC ? '유형 예시' : '문제은행 문항')));
  hero.append(badges);
  const locator = [row.book, row.chapter && `${row.chapter}단원`, row.unit, row.page && `${row.page}쪽`, row.number]
    .filter(Boolean).join(' · ');
  if (locator) hero.append(el('p', 'player-locator', locator));
  hero.append(el('h1', 'player-title', similar ? '유사문항 미리보기' : row.linkedBook ? row.unit : row.original ? '교재 문제' : isFC ? '유형 예시 미리보기' : row.unit || '문항 미리보기'));
  shell.append(hero);

  if (!playable) {
    const pending = el('section', 'player-card player-pending');
    pending.append(el('div', 'player-icon', '✦'), el('h2', '', '인쇄 전 문항과 답을 확인하고 있어요.'),
      el('p', '', '교재에서 검토가 끝난 문항을 골라 주세요.'));
    if (isFC && row.url) {
      const link = el('a', 'player-button player-primary', '필즈 더 클래식 문제은행 열기 ↗');
      link.href = row.url; link.target = '_blank'; link.rel = 'noopener noreferrer'; pending.append(link);
    }
    shell.append(pending, makeFooter());
    host.append(shell);
    return () => cleanup();
  }

  const question = el('section', 'player-card player-question');
  question.append(el('p', 'player-eyebrow', similar ? '검산 유사문항' : sourceTitle || (row.original ? '교재 문제' : '문제 미리보기')));
  question.append(el('p', 'player-prompt', item.prompt));
  if (item.visual) {
    const visual = el('div', 'player-visual');
    window.drawVisual?.(visual, item.visual);
    question.append(visual);
  }
  shell.append(question);

  const sourceArea = el('div', 'player-source-area');
  if (row.url) {
    const link = el('a', 'player-text-button', '필즈 더 클래식 문제은행 열기 ↗');
    link.href = row.url; link.target = '_blank'; link.rel = 'noopener noreferrer'; sourceArea.append(link);
  }
  if (row.example && typeof switchQuestion === 'function') {
    const ex = button(example ? '교재 문항으로 돌아가기' : '유형 예시 미리보기', 'player-text-button');
    ex.addEventListener('click', () => switchQuestion?.(example ? false : 'example'));
    sourceArea.append(ex);
  }
  if (canSwitch) {
    const toggle = el('div', 'player-variant-switch');
    const mainButton = button(row.original ? '교재 문제' : '문제은행 문항', `player-segment${similar ? '' : ' is-active'}`);
    const similarButton = button('검산 유사문항', `player-segment${similar ? ' is-active' : ''}`);
    mainButton.disabled = !similar;
    similarButton.disabled = similar;
    mainButton.addEventListener('click', () => switchQuestion?.(false));
    similarButton.addEventListener('click', () => switchQuestion?.(true));
    toggle.append(mainButton, similarButton);
    sourceArea.append(toggle);
  }
  if (sourceArea.childElementCount) shell.append(sourceArea);

  async function loadKey() {
    const key = await api(`/api/teacher-key?id=${encodeURIComponent(row.id)}${similar ? '&similar=1' : example ? '&example=1' : ''}`);
    if (key?.error || key?.answer == null) throw Error(key?.error || '정답과 풀이를 불러오지 못했어요.');
    return key;
  }

  if (row.linkedBook && item.review === true) {
    const details = el('details', 'player-card book-solution teacher-only');
    const content = el('div', 'book-solution-content');
    details.append(el('summary', '', '정답과 풀이'), content);
    details.addEventListener('toggle', async () => {
      if (!details.open || content.childElementCount || disposed) return;
      content.replaceChildren(el('p', '', '풀이를 불러오고 있어요.'));
      try {
        const key = await loadKey();
        if (disposed) return;
        content.replaceChildren(answerLineForKey('정답', key.answer));
        if (key.solution && key.solution !== key.answer) content.append(el('p', 'player-solution-copy', key.solution));
        if (key.visual) {
          const art = el('div', 'player-visual');
          content.append(art);
          window.drawVisual?.(art, key.visual);
        }
      } catch (error) {
        content.textContent = (error.message || '풀이를 불러오지 못했어요.') + ' 접었다가 다시 열어 보세요.';
      }
    });
    shell.append(details);
  }

  const printTools = el('section', 'player-card player-print-tools');
  printTools.append(el('h2', '', '종이 문제지로 풀어 보세요'),
    el('p', '', '화면에서는 문항을 고르고 미리 봅니다. 실제 풀이는 인쇄한 문제지에 합니다.'));
  const printActions = el('div', 'player-print-actions');
  const studentPrint = button('학생용 문제지 인쇄', 'player-button player-primary');
  studentPrint.addEventListener('click', () => printFor('student'));
  printActions.append(studentPrint);
  if (item.review === true) {
    const teacherPrint = button('교사용 정답·풀이 인쇄', 'player-button player-secondary');
    teacherPrint.addEventListener('click', async () => {
      teacherPrint.disabled = true;
      teacherPrint.textContent = '답안 자료를 준비하고 있어요…';
      try {
        const key = await loadKey();
        if (disposed) return;
        renderTeacherKey(key);
        printFor('teacher');
      } catch (error) {
        status.textContent = error.message || '교사용 답안을 불러오지 못했어요.';
        status.hidden = false;
      } finally {
        teacherPrint.disabled = false;
        teacherPrint.textContent = '교사용 정답·풀이 인쇄';
      }
    });
    printActions.append(teacherPrint);
  }
  printTools.append(printActions);
  const status = el('p', 'player-print-status');
  status.hidden = true;
  printTools.append(status);
  shell.append(printTools);

  const paper = el('article', 'player-paper');
  const paperHead = el('header', 'paper-head');
  paperHead.append(el('strong', '', 'GFIELD 사고력 문제은행'),
    el('span', '', similar ? '검산 유사문항' : isFC ? '유형 예시' : sourceTitle || (row.original ? '교재 문제' : '문제은행 문항')));
  paper.append(paperHead);
  paper.append(el('p', 'paper-locator', locator));
  const paperQuestion = el('section', 'paper-question');
  paperQuestion.append(el('p', 'paper-prompt', item.prompt));
  if (item.visual) {
    const art = el('div', 'paper-visual');
    drawPaperVisual(art, item.visual);
    paperQuestion.append(art);
  }
  paper.append(paperQuestion);
  const workspace = makeAnswerSpace(item.responseUI, item.draw);
  workspace.classList.add('student-only');
  paper.append(workspace);
  const teacherKey = el('section', 'paper-teacher-key teacher-only');
  teacherKey.hidden = true;
  paper.append(teacherKey);
  const paperFoot = el('footer', 'paper-footer', locator);
  paper.append(paperFoot);
  shell.append(paper);

  const actions = el('nav', 'player-actions');
  const mapButton = button('유형 계통도 보기', 'player-button player-secondary');
  mapButton.addEventListener('click', () => showMap?.(null));
  if(row.linkedBook){
    const pick = button('문제지에 담기', 'player-button player-primary');
    add?.(pick, row, similar ? 'similar' : example ? 'example' : 'main');
    actions.append(pick);
  } else actions.append(mapButton);
  const advisorLink = el('a', 'player-button player-secondary', '학습 어드바이저 열기');
  advisorLink.href = '#advisor'; if(!row.linkedBook) actions.append(advisorLink);
  if (canSwitch) {
    const switchButton = button(similar ? (row.original ? '교재 문제 보기' : '문제은행 문항 보기') : '검산 유사문항 보기', 'player-button player-secondary');
    switchButton.addEventListener('click', () => switchQuestion?.(!similar));
    actions.append(switchButton);
  }
  const nextButton = button('다음 문항', 'player-button player-primary');
  nextButton.addEventListener('click', () => next?.()); if(!row.linkedBook) actions.append(nextButton);
  shell.append(actions, makeFooter());
  host.append(shell);

  function makeAnswerSpace(ui, draw) {
    const space = el('section', draw ? 'paper-workspace is-drawing' : 'paper-workspace');
    const kind = ui?.kind || '';
    if (kind === 'ordered-symbol-matching-entry' && Number.isInteger(ui.slotCount)) {
      const names=['위쪽 왼쪽 입체','위쪽 오른쪽 입체','아래쪽 왼쪽 입체','아래쪽 오른쪽 입체'];
      for (let i=0;i<ui.slotCount;i++) space.append(answerLine(names[i]||`${i+1}번째 답`));
    } else if (kind === 'solid-name-face-shape-count' && Array.isArray(ui.fields)) {
      for (const field of ui.fields) space.append(answerLine(field));
    } else if (['numeric-response-slots','single-numeric-response','two-numeric-responses','short-text-response'].includes(kind) && Array.isArray(ui.slots)) {
      for (const slot of ui.slots) space.append(answerLine(slot));
    } else if (draw) {
      space.append(el('p','paper-answer-label','그림 또는 풀이'), el('div','paper-drawing-area'));
    } else if (kind === 'write-symbol' || kind === 'circle-choice') {
      space.append(answerLine('답'));
    } else if (kind === 'multi-select-symbol-entry') {
      space.append(answerLine('알맞은 기호'));
    } else {
      space.append(el('p','paper-answer-label','풀이와 답'), makeLines(4));
    }
    return space;
  }

  function answerLine(label) {
    const line=el('div','paper-answer-row');
    line.append(el('strong','',label),el('span','paper-blank'));
    return line;
  }

  function makeLines(count) {
    const lines=el('div','paper-lines');
    lines.style.setProperty('--line-count',String(count));
    return lines;
  }

  function renderTeacherKey(key) {
    teacherKey.replaceChildren();
    teacherKey.hidden=false;
    teacherKey.append(el('h2','','교사용 정답과 풀이'),el('p','paper-locator',locator),answerLineForKey('정답',key.answer));
    if(key.solution && key.solution !== key.answer) teacherKey.append(el('p','paper-solution',key.solution));
    if(key.visual){const art=el('div','paper-visual paper-solution-visual');drawPaperVisual(art,key.visual);teacherKey.append(art);}
  }

  function drawPaperVisual(host, markup) {
    if (row.linkedBook) return window.drawVisual?.(host, markup);
    const renderer=el('div');
    window.drawVisual?.(renderer,markup);
    const root=renderer.shadowRoot;
    if(!root)return;
    for(const style of root.querySelectorAll('style'))host.append(style.cloneNode(true));
    const content=root.querySelector('.visual-content');
    if(content)host.append(content.cloneNode(true));
  }

  function answerLineForKey(label,value) {
    const line=el('p','paper-answer-reveal');
    const text=Array.isArray(value)?value.join(' · '):value&&typeof value==='object'
      ?Object.entries(value).map(([key,part])=>`${key}: ${Array.isArray(part)?part.join(' · '):String(part)}`).join(' / ')
      :value==null?'':String(value);
    line.append(el('strong','',label+'　'),document.createTextNode(text));
    return line;
  }

  function printFor(audience) {
    document.body.dataset.gfieldPrintAudience=audience;
    const reset=()=>{delete document.body.dataset.gfieldPrintAudience;window.removeEventListener('afterprint',reset);};
    window.addEventListener('afterprint',reset);
    window.print();
    window.setTimeout(reset,1500);
  }

  function makeFooter() {
    const footer=el('footer','player-footer');
    footer.append(el('span','','문제는 인쇄해 종이에서 풉니다.'),el('span','','유형 연결과 다음 문항은 화면에서 확인합니다.'));
    return footer;
  }

  function cleanup() {
    if(disposed)return;
    disposed=true;
    delete document.body.dataset.gfieldPrintAudience;
  }
  return cleanup;
}
