// The static catalogue is immutable. Index it once and never retain a search or photo.
const indexes = new WeakMap();
const normalize = value => String(value ?? '').normalize('NFKC').toLowerCase();
const compact = value => normalize(value).replace(/[^가-힣\u1100-\u11ffa-z0-9+×÷=<>%\-]/g, '');

function pairs(text) {
  const result = new Set();
  for (let i = 1; i < text.length; i++) result.add(text.slice(i - 1, i + 1));
  return result;
}

function indexFor(rows) {
  if (indexes.has(rows)) return indexes.get(rows);
  const weights = new Map();
  const entries = rows.map(row => {
    const fields = [
      ['교재명', compact(row.book)],
      ['단원명', compact(row.unit)],
      ...Array.from(row.types || row.typeNames || [], type => ['유형명', compact(type)]),
      ['문항 제목', compact(row.caption)],
      ['문제 문장', compact(row.prompt)]
    ];
    const grams = new Set();
    for (const [, field] of fields) {
      for (const pair of pairs(field)) grams.add(pair);
    }
    for (const pair of grams) weights.set(pair, (weights.get(pair) || 0) + 1);
    const number = normalize(row.number).match(/\d+/g)?.map(Number) || [];
    return {row, fields, grams, number, book: compact(row.book), section: compact(row.section)};
  });
  for (const [pair, count] of weights) weights.set(pair, 1 + Math.log((rows.length + 1) / (count + 1)));
  const index = {entries, weights};
  indexes.set(rows, index);
  return index;
}

// Only labelled locations constrain the search. A count in the problem can also end in 번.
function parse(query) {
  let text = normalize(String(query ?? '').slice(0, 2400));
  const books = [];
  text=text.replace(/필즈\s*(베이직|입문)(?:\s*[(（]?([상중하])[)）]?(?:권)?(?=\s|$|\d))?/g,(_,series,part)=>{
    books.push('필즈'+series+(part||''));
    return ' ';
  });
  text = text.replace(/(?<!\d)3\s*(?:%|퍼센트)(?=\s|올림|$)|올림\s*피아드|(?<!\d)\d+\s*과정/g, term => {
    books.push(compact(term).replace('퍼센트', '%'));
    return ' ';
  });
  let chapter, page, section;
  text = text.replace(/도입\s*활동|대표\s*문제|확인\s*문제|심화\s*문제|리뷰|경시(?:\s*기출\s*유형)?|예제|핵심(?:\s*문제)?|유제|(?:특강(?:\s*탐구)?|탐구)(?:\s*문제)?|나도\s*수학자/, label => {
    section = compact(label).replace('특강문제', '특강탐구문제').replace('경시기출유형','경시');
    return ' ';
  });
  text = text.replace(/(?<!\d)(?:제\s*)?(\d{1,3})\s*단원|^\s*제?\s*(\d{1,3})\s*장(?=\s|$)/, (_, unit, part) => {
    chapter = Number(unit || part);
    return ' ';
  });
  text = text.replace(/(?<!\d)(\d{1,4})\s*(?:쪽|페이지|p\b)(?![가-힣])|(?<![a-z])p(?:age)?\.?\s*(\d{1,4})(?!\d)/, (_, suffix, prefix) => {
    page = Number(suffix || prefix);
    return ' ';
  }).trim();
  const number = [];
  // Recognize 1번, 문제 1, 유제 1, 1-(2), 1-2번 and 1번 (2). Never match 1 against 10.
  const located = section || chapter != null || page != null;
  const labels = /(?<!\d)(?:(문제|문항)\s*(?:번호)?\s*)?(\d{1,3})(?:\s*(?:번\s*)?(?:-\s*\(?|\()\s*(\d{1,3})\)?)?(?:\s*(번))?(?=\s|$)/g;
  for (const match of text.matchAll(labels)) {
    if (!located && !(match[4] && text.endsWith(match[0])) && !(match[1] && match[0] === text)) continue;
    if (!match[4] && !match[1] && !section && match[0] !== text) continue;
    number.push(Number(match[2]));
    if (match[3]) number.push(Number(match[3]));
    text = text.slice(0, match.index) + ' ' + text.slice(match.index + match[0].length);
    break;
  }
  const words = text.split(/\s+/).map(compact).filter(Boolean);
  const reasons = [books.length && '교재명', chapter != null && '단원', page != null && '쪽수',
    section && '문항 구분', number.length && '문항 번호'].filter(Boolean);
  return {books, chapter, page, section, number, words, reasons};
}

export function search(query, rows, limit = 80) {
  const {books, chapter, page, section, number, words, reasons} = parse(query);
  if (!words.length && !reasons.length) return [];
  const {entries, weights} = indexFor(rows);
  const phrase = words.join('');
  const grams = pairs(phrase);
  let total = 0;
  for (const pair of grams) total += weights.get(pair) || 3;
  const matches = [];
  for (const entry of entries) {
    const {row, fields} = entry;
    if (books.some(term => !entry.book.includes(term)) ||
        (chapter != null && (!row.chapter || Number(row.chapter) !== chapter)) ||
        (page != null && Number(row.page) !== page) ||
        (section && !entry.section.includes(section)) ||
        number.some((n, i) => entry.number[i] !== n)) continue;
    let score = 1, reason = '';
    if (phrase) {
      const field = fields.find(([, value]) => value === phrase) ||
        fields.find(([, value]) => value.includes(phrase));
      if (field) {
        score = phrase === field[1] ? 1.2 : 1;
        reason = field[0] + '에 포함';
      } else if (words.every(word => fields.some(([, value]) => value.includes(word)))) {
        score = .9;
        reason = '검색어 모두 포함';
      } else {
        // Shared pairs of uncommon characters help match broken OCR and spacing.
        let count = 0, common = 0;
        for (const pair of grams) {
          if (!entry.grams.has(pair)) continue;
          count++;
          common += weights.get(pair);
        }
        if (count < 3 || common / total < .24) continue;
        score = .86 * common / total;
        reason = '비슷한 표현이 있는 후보';
      }
    }
    if (number.length && number.length < entry.number.length) score *= .96;
    matches.push({row, score, reason: [...reasons, reason].filter(Boolean).join(' · ')});
  }
  matches.sort((a, b) => b.score - a.score);
  const cutoff = (matches[0]?.score || 0) * .55;
  return matches.slice(0, limit).filter(hit => hit.score >= cutoff)
    .map(({row, reason}) => ({...row, reason}));
}

export async function recognize(blob) {
  if (!blob?.size) throw Error('글자가 보이는 문제 사진을 선택해 주세요.');
  if (blob.size > 8388608) throw Error('문제 부분을 잘라 8MB 이하의 사진을 선택해 주세요.');
  const manual = '사진 앱에서 문제 문장을 복사해 붙여 넣거나 단원과 번호를 입력해 주세요.';
  if (typeof TextDetector !== 'function' || typeof createImageBitmap !== 'function') {
    throw Error('이 브라우저는 사진 속 글자를 읽을 수 없어요. ' + manual);
  }
  let bitmap;
  try {
    bitmap = await createImageBitmap(blob);
  } catch {
    throw Error('사진을 열 수 없어요. JPG 또는 PNG 사진을 선택해 주세요.');
  }
  let text;
  try {
    const lines = await new TextDetector().detect(bitmap);
    text = lines.map(line => line.rawValue).join(' ').replace(/\s+/g, ' ').trim().slice(0, 2400);
  } catch {
    throw Error('이 기기에서 사진을 읽지 못했어요. ' + manual);
  } finally {
    bitmap.close();
  }
  if (!/[가-힣]/.test(text)) throw Error('사진에서 한글을 찾지 못했어요. ' + manual);
  return text;
}
