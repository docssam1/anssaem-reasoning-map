import { linkedBookLabel } from './worksheet.js';
import { drawVisual } from './visual.js';

const make = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = String(text);
  return node;
};

const locator = row => [row?.book, row?.chapter && `${row.chapter}단원`, row?.unit,
  row?.page && `${row.page}쪽`, row?.number].filter(Boolean).join(' · ');

const tidy = value => typeof value === 'string' ? value.trim() : '';

export function mountConnections(host, item, { api, add, showMap, openQuestion, bookTrail } = {}) {
  const row = item?.row || {};
  const root = make('section', 'connections');
  let dead = false;
  let graph = null;
  let graphPromise = null;
  let practicePromise = null;
  let practiceItems = [];
  let area = 'thinking';
  let similarArea = 'books';
  let difficulty = 'same';
  const previewTimers = new WeakMap();

  host.append(root);
  const diagram = section('이 문제의 계통도', 'connections-map');
  const similar = section('비슷한 유형의 문제', 'connections-similar');

  function section(title, kind) {
    const box = make('section', `connections-section ${kind}`);
    const toggle = make('button', 'connections-toggle');
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.append(make('span', 'connections-chevron', '⌄'), make('span', 'connections-heading', title), make('span', 'connections-summary', '살펴보기'));
    const body = make('div', 'connections-body');
    body.hidden = true;
    toggle.addEventListener('click', async () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.querySelector('.connections-summary').textContent = open ? '접기' : '살펴보기';
      body.hidden = !open;
      if (!open) return;
      await loadGraph();
      if (kind === 'connections-similar') await loadPractice();
      if (!dead) renderBody(kind, body);
    });
    box.append(toggle, body);
    root.append(box);
    return { box, toggle, body };
  }

  const renderBody = (kind, body) => kind === 'connections-map' ? renderMap(body) : renderSimilar(body);

  async function loadGraph() {
    if (graph) return;
    if (!graphPromise) graphPromise = Promise.resolve(api?.('/api/map?id=' + encodeURIComponent(row.id)))
      .then(value => { graph = value || {}; return graph; })
      .catch(() => { graph = {}; return graph; });
    await graphPromise;
  }

  async function loadPractice() {
    if (!practicePromise) practicePromise = Promise.all(['easy', 'same', 'hard'].map(level =>
      Promise.resolve(api?.('/api/practice?' + new URLSearchParams({ id: row.id, level })))
        .then(value => (Array.isArray(value?.items) ? value.items : []).map((entry, index) => ({ ...entry, level, index: Number.isInteger(entry.index) ? entry.index : index })))
        .catch(() => [])
    )).then(groups => { practiceItems = groups.flat(); return practiceItems; });
    await practicePromise;
  }

  function renderMap(body) {
    body.replaceChildren();
    const tabs = make('div', 'connections-tabs');
    tabs.setAttribute('role', 'tablist');
    [['thinking', '사고력'], ['curriculum', '교과']].forEach(([key, title]) => {
      const tab = make('button', `connections-tab${area === key ? ' is-active' : ''}`, title);
      tab.type = 'button'; tab.setAttribute('role', 'tab'); tab.setAttribute('aria-selected', String(area === key));
      tab.addEventListener('click', () => { area = key; renderMap(body); });
      tabs.append(tab);
    });
    body.append(tabs);
    const content = make('div', 'connections-map-content');
    if (!hasConnections()) content.append(make('p', 'connections-empty', '이 문항과 연결된 계통 자료가 아직 없어요.'));
    else if (area === 'thinking') renderThinking(content);
    else renderCurriculum(content);
    body.append(content);
    const full = make('button', 'connections-full-map', '전체 계통도 보기 ↗');
    full.type = 'button'; full.addEventListener('click', () => showMap?.());
    body.append(full);
  }

  function hasConnections() { return Boolean(graph?.center || graph?.left?.length || graph?.right?.length || graph?.compare?.length || graph?.curricula?.length || graph?.peers?.length || graph?.siblings?.length); }

  function renderThinking(content) {
    const trail = bookTrail?.(graph?.bookRoutes,graph?.peers);
    if (trail) content.append(trail);
    const before = tidy(item?.before) || tidy(graph?.before?.prompt) || tidy(graph?.before?.name) || '';
    const left = listOf(graph?.left || graph?.before?.items || graph?.before?.examples);
    const right = listOf(graph?.right || graph?.after?.items || graph?.after?.examples);
    const linkedApplication = tidy(graph?.after?.application) || tidy(graph?.after?.skill) || tidy(right.find(point => point.skill)?.skill) || tidy(right.find(point => point.why)?.why);
    const guidedAfter = tidy(item?.after);
    const nextAfter = row.id === '5d27f45b4d3b681e4b'
      ? '점수를 얻거나 잃는 퀴즈에서 맞힌 문제 수를 거꾸로 구할 때도 이 생각을 써요.'
      : /확인|맞는지/.test(guidedAfter) ? linkedApplication : guidedAfter || linkedApplication;
    const track = make('div', 'connections-track');
    const prior = make('div', 'connections-stage is-before');
    prior.append(make('p', 'connections-stage-label', '어디에서 막혔을까요?')); if (before) prior.append(make('p', 'connections-guidance', before));
    left.forEach(point => {
      if (point.name) prior.append(make('p', 'connections-type-name', point.name));
      const card = pointCard(point.example || point.row, point.why || point.relation || '관련 기초 유형', point);
      if (card) prior.append(card);
    });
    const current = make('div', 'connections-current');
    current.append(make('span', 'connections-current-kicker', '지금 보고 있는 문제'), make('strong', '', locator(row) || row.caption || '현재 문항'));
    const next = make('div', 'connections-stage is-after');
    next.append(make('p', 'connections-stage-label', '다음에는 어디에 쓰일까요?')); if (nextAfter) next.append(make('p', 'connections-guidance', nextAfter));
    right.forEach(point => {
      if (point.name) next.append(make('p', 'connections-type-name', point.name));
      const card = pointCard(point.example || point.row, point.why || point.relation || '다음에 만나는 유형', point);
      if (card) next.append(card);
    });
    track.append(prior, make('span', 'connections-flow-arrow'), current, make('span', 'connections-flow-arrow'), next);
    content.append(track);
    const compare = listOf(graph?.compare);
    if (compare.length) {
      const group = make('div', 'connections-compare');
      group.append(make('h3', '', '함께 살펴볼 유형'));
      compare.forEach(point => {
        if (point.name) group.append(make('p', 'connections-type-name', point.name));
        const card = pointCard(point.example || point.row, point.why || point.relation || '비교할 유형', point);
        if (card) group.append(card);
      });
      content.append(group);
    }
  }

  function renderCurriculum(content) {
    const courses = listOf(graph?.curricula);
    if (!courses.length) {
      content.append(make('p', 'connections-empty', '이 문항에서 확인된 교과 연결이 아직 없어요.'));
      return;
    }
    const groups = new Map();
    courses.forEach((course, index) => {
      const sample = course.example || course.row || null;
      const key = course.role || sample?.id || `course-${index}`;
      if (!groups.has(key)) groups.set(key, { sample, courses: [] });
      groups.get(key).courses.push(course);
    });
    const needs = Array.isArray(row.need) ? row.need.filter(value => typeof value === 'string' && value.trim()) : [];
    if (row.coursePath) content.append(make('p','connections-course-need','먼저 해 볼 일 · '+row.coursePath.skill));
    else if (needs.length) content.append(make('p', 'connections-course-need', `필요한 생각 · ${needs.map(value => value.replaceAll('양의 단위량', '한 묶음의 양')).join(' · ')}`));
    const group = make('div', 'connections-curriculum-list');
    const shown = new Set();
    [...groups.values()].forEach(({ sample, courses: linked }) => {
      linked.sort((a, b) => schoolOrder(a.when).localeCompare(schoolOrder(b.when)));
      const card = make('article', 'connections-course');
      card.append(make('span', 'connections-course-term', ({base:'이 문제에 필요한 교과 개념',later:'다음에 이어지는 교과 개념'})[linked[0].role] || '관련 교과 단원'));
      const units = make('ul', 'connections-course-units');
      linked.forEach(course => units.append(make('li', '', [course.when, course.name].filter(Boolean).join(' · ') || '교과 단원 확인 중')));
      card.append(units);
      const basis = [...new Set(linked.map(course => course.basis).filter(Boolean))];
      if (basis.length) card.append(make('small', 'connections-course-basis', basis.join(' · ')));

      if (sample?.id && !shown.has(sample.id)) {
        shown.add(sample.id);
        const sampleCard = pointCard(sample, '실제 문항 미리보기', { candidate: true });
        if (sampleCard) card.append(sampleCard);
      }
      group.append(card);
    });
    content.append(group);
  }

  function schoolOrder(value) {
    const text = String(value || '');
    const stage = text.includes('초') ? 0 : text.includes('중') ? 1 : text.includes('고') ? 2 : 3;
    const nums = text.match(/\d+/g) || [];
    return `${stage}${String(Number(nums[0] || 0)).padStart(2, '0')}${String(Number(nums[1] || 0)).padStart(2, '0')}${text}`;
  }

  function renderSimilar(body) {
    body.replaceChildren();
    const rows = [...new Map([...listOf(graph?.peers), ...listOf(graph?.siblings)].filter(candidate => candidate?.id).map(candidate => [candidate.id, candidate])).values()];
    const hasPractice = practiceItems.length > 0;
    const tabs = make('div', 'connections-tabs');
    const choices = hasPractice ? [['books', '교재 문제'], ['practice', '난이도별 연습']] : [['books', '교재 문제']];
    if (!hasPractice) similarArea = 'books';
    choices.forEach(([key, label]) => {
      const tab = make('button', `connections-tab${similarArea === key ? ' is-active' : ''}`, label);
      tab.type = 'button'; tab.setAttribute('aria-pressed', String(similarArea === key));
      tab.addEventListener('click', () => { similarArea = key; renderSimilar(body); });
      tabs.append(tab);
    });
    body.append(tabs);
    if (similarArea === 'books') {
      const textbook = make('div', 'connections-related');
      const trail = graph?.peers?.some(p => p.bookRef) ? null : bookTrail?.(graph?.bookRoutes);
      if (trail) {
        body.append(trail);
        if (rows.length) textbook.append(make('h3', '', '바로 볼 수 있는 문제'));
      }
      if (!rows.length && !trail) textbook.append(make('p', 'connections-empty', '연결된 교재 문항이 아직 없어요.'));
      const appendCard = (parent, candidate) => {
        const card = pointCard(candidate, candidate.bookRef || candidate.relatedSkill ? candidate.linkLabel || '연결 연습' : candidate.fc ? '유형 예시' : bookTrail ? '관련 문제' : '같은 유형', candidate);
        if (card) parent.append(card);
      };
      rows.slice(0, 8).forEach(candidate => appendCard(textbook, candidate));
      if (textbook.childElementCount) body.append(textbook);
      if (bookTrail && rows.length > 8) {
        const more = make('details', 'connections-more');
        more.append(make('summary', '', '관련 문제 ' + (rows.length - 8) + '개 더 보기'));
        const rest = make('div', 'connections-related');
        rows.slice(8).forEach(candidate => appendCard(rest, candidate));
        more.append(rest);
        body.append(more);
      }
      if (row.similar) {
        const variant = make('article', 'connections-card connections-variant');
        variant.append(make('span', 'connections-relation', item.similar ? '기본 문항' : '같은 출처의 변형 문항'));
        variant.append(make('strong', 'connections-card-title', [row.book, row.chapter && `${row.chapter}단원`, row.unit, row.page && `${row.page}쪽`, row.number].filter(Boolean).join(' · ') || '유사문항'));
        const actions = make('div', 'connections-card-actions');
        const alternateMode = item.similar ? 'main' : 'similar';
        const openVariant = make('button', 'connections-open-button', item.similar ? '기본 문항 열기' : '유사문항 열기'); openVariant.type = 'button';
        openVariant.addEventListener('click', () => openQuestion?.(row, alternateMode));
        const addVariant = make('button', 'connections-add-button', item.similar ? '기본 문항 담기' : '유사문항 담기'); addVariant.type = 'button'; add?.(addVariant, row, alternateMode);
        actions.append(openVariant, addVariant); variant.append(actions); body.append(variant);
      }
      return;
    }
    const practice = make('div', 'connections-practice');
    const levels = [['easy', '더 쉽게'], ['same', '같은 난이도'], ['hard', '더 어렵게']];
    const levelTabs = make('div', 'connections-tabs');
    levels.forEach(([level, label]) => {
      const tab = make('button', `connections-tab${difficulty === level ? ' is-active' : ''}`, label);
      tab.type = 'button'; tab.setAttribute('aria-pressed', String(difficulty === level));
      tab.addEventListener('click', () => { difficulty = level; renderSimilar(body); });
      levelTabs.append(tab);
    });
    practice.append(levelTabs);
    const matches = practiceItems.filter(entry => (entry.level || entry.difficulty) === difficulty || entry.mode === difficulty);
    if (!practiceItems.length) practice.append(make('p', 'connections-empty', '확인된 난이도별 연습 문항이 아직 없어요.'));
    else if (!matches.length) practice.append(make('p', 'connections-empty', '이 난이도에서 확인된 연습 문항이 없어요.'));
    matches.slice(0, 3).forEach((entry, index) => practice.append(practiceCard(entry, difficulty, index)));
    body.append(practice);
  }

  function pointCard(candidate, relation, point = {}) {
    if (!candidate || typeof candidate !== 'object' || !candidate.id) return null;
    const card = make('article', 'connections-card');
    const loc = locator(candidate);
    card.dataset.questionId = candidate.id;
    const kind = linkedBookLabel(candidate, '문제은행 문항') || (candidate.fc ? '유형 예시' : candidate.original ? '편집 문항 · 교재 위치 연결' : '은행 문항');
    card.append(make('span', 'connections-relation', [relation || '연결 문항', relation === kind ? '' : kind, point.candidate ? '연결 후보' : ''].filter(Boolean).join(' · ')));
    card.append(make('strong', 'connections-card-title', loc || candidate.caption || '교재 문항'));
    if (candidate.linkReason) card.append(make('p', 'book-reason', candidate.linkReason));
    const actions = make('div', 'connections-card-actions');
    const preview = make('button', 'connections-preview-button', '미리보기');
    preview.type = 'button'; preview.setAttribute('aria-expanded', 'false');
    const open = make('button', 'connections-open-button', '문항 열기');
    open.type = 'button'; open.addEventListener('click', () => openQuestion?.(candidate, 'main'));
    actions.append(preview, open);
    const basket = make('button', 'connections-add-button', '담기');
    basket.type = 'button'; add?.(basket, candidate, 'main');
    actions.append(basket);
    const detail = make('div', 'connections-preview'); detail.hidden = true;
    preview.addEventListener('click', () => togglePreview(candidate, card, detail, preview));
    card.addEventListener('mouseenter', () => schedulePreview(candidate, card, detail, preview));
    card.addEventListener('mouseleave', () => clearTimeout(previewTimers.get(card)));
    card.addEventListener('focusin', event => { if (event.target === preview) schedulePreview(candidate, card, detail, preview); });
    card.append(actions, detail);
    return card;
  }

  function schedulePreview(candidate, card, detail, button) {
    const timer = setTimeout(() => togglePreview(candidate, card, detail, button, true), 320);
    previewTimers.set(card, timer);
  }

  async function togglePreview(candidate, card, detail, button, expand = false) {
    clearTimeout(previewTimers.get(card));
    const opening = expand || button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(opening));
    button.textContent = opening ? '미리보기 접기' : '미리보기';
    detail.hidden = !opening;
    if (!opening || detail.dataset.loaded === 'true') return;
    detail.textContent = '문항을 불러오고 있어요…';
    try {
      const data = await api?.('/api/item?id=' + encodeURIComponent(candidate.id));
      if (dead || !card.isConnected) return;
      detail.replaceChildren();
      if (data?.prompt) {
        detail.append(make('p', 'connections-preview-prompt', data.prompt));
        if (data.visual) { const visual = make('div', 'connections-preview-visual'); drawVisual(visual, data.visual); detail.append(visual); }
      } else detail.append(make('p', 'connections-empty', data?.row?.original ? '교재 위치는 확인됐어요. 문항 미리보기는 준비 중이에요.' : '문항 미리보기를 불러오지 못했어요.'));
      detail.dataset.loaded = 'true';
    } catch { detail.textContent = '문항 미리보기를 불러오지 못했어요.'; }
  }

  function practiceCard(entry, level, index) {
    const card = make('article', 'connections-practice-card');
    const prompt = tidy(entry.prompt);
    if (prompt) card.append(make('p', 'connections-practice-prompt', prompt));
    if (entry.reason) card.append(make('small', 'connections-practice-reason', entry.reason));
    if (entry.visual) { const art = make('div', 'connections-preview-visual'); drawVisual(art, entry.visual); card.append(art); }
    const rowData = entry.row || row;
    const mode = `${level}-${Number.isInteger(entry.index) ? entry.index : index}`;
    const actions = make('div', 'connections-card-actions');
    const open = make('button', 'connections-open-button', '문항 열기'); open.type = 'button';
    open.addEventListener('click', () => openQuestion?.(rowData, mode));
    const basket = make('button', 'connections-add-button', '담기'); basket.type = 'button'; add?.(basket, rowData, mode);
    actions.append(open, basket); card.append(actions);
    return card;
  }

  function listOf(value) { return Array.isArray(value) ? value : []; }

  return () => {
    dead = true;
    root.remove();
  };
}
