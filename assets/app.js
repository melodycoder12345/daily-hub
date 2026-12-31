/* Tabler Icons
MIT License

Copyright (c) 2020-2026 Paweł Kuna

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
 */

const icons = {
  'arrow-left':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" class="icon-tabler icons-tabler-outline icon-tabler-arrow-left" > <path stroke="none" d="M0 0h24v24H0z" fill="none" /> <path d="M5 12l14 0" /> <path d="M5 12l6 6" /> <path d="M5 12l6 -6" /> </svg>',
  bookmark:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" class="icon-tabler icons-tabler-outline icon-tabler-bookmark" > <path stroke="none" d="M0 0h24v24H0z" fill="none" /> <path d="M18 7v14l-6 -4l-6 4v-14a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4" /> </svg>',
  calendar:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" class="icon-tabler icons-tabler-outline icon-tabler-calendar" > <path stroke="none" d="M0 0h24v24H0z" fill="none" /> <path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12" /> <path d="M16 3v4" /> <path d="M8 3v4" /> <path d="M4 11h16" /> </svg>',
  check:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" class="icon-tabler icons-tabler-outline icon-tabler-check" > <path stroke="none" d="M0 0h24v24H0z" fill="none" /> <path d="M5 12l5 5l10 -10" /> </svg>',
  'chevron-right':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" class="icon-tabler icons-tabler-outline icon-tabler-chevron-right" > <path stroke="none" d="M0 0h24v24H0z" fill="none" /> <path d="M9 6l6 6l-6 6" /> </svg>',
  'external-link':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" class="icon-tabler icons-tabler-outline icon-tabler-external-link" > <path stroke="none" d="M0 0h24v24H0z" fill="none" /> <path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6" /> <path d="M11 13l9 -9" /> <path d="M15 4h5v5" /> </svg>',
  minus:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" class="icon-tabler icons-tabler-outline icon-tabler-minus" > <path stroke="none" d="M0 0h24v24H0z" fill="none" /> <path d="M5 12l14 0" /> </svg>',
  moon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" class="icon-tabler icons-tabler-outline icon-tabler-moon" > <path stroke="none" d="M0 0h24v24H0z" fill="none" /> <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008" /> </svg>',
  news: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" class="icon-tabler icons-tabler-outline icon-tabler-news" > <path stroke="none" d="M0 0h24v24H0z" fill="none" /> <path d="M16 6h3a1 1 0 0 1 1 1v11a2 2 0 0 1 -4 0v-13a1 1 0 0 0 -1 -1h-10a1 1 0 0 0 -1 1v12a3 3 0 0 0 3 3h11" /> <path d="M8 8l4 0" /> <path d="M8 12l4 0" /> <path d="M8 16l4 0" /> </svg>',
  plus: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" class="icon-tabler icons-tabler-outline icon-tabler-plus" > <path stroke="none" d="M0 0h24v24H0z" fill="none" /> <path d="M12 5l0 14" /> <path d="M5 12l14 0" /> </svg>',
  search:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" class="icon-tabler icons-tabler-outline icon-tabler-search" > <path stroke="none" d="M0 0h24v24H0z" fill="none" /> <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /> <path d="M21 21l-6 -6" /> </svg>',
  sun: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" class="icon-tabler icons-tabler-outline icon-tabler-sun" > <path stroke="none" d="M0 0h24v24H0z" fill="none" /> <path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" /> <path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7" /> </svg>',
  x: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" class="icon-tabler icons-tabler-outline icon-tabler-x" > <path stroke="none" d="M0 0h24v24H0z" fill="none" /> <path d="M18 6l-12 12" /> <path d="M6 6l12 12" /> </svg>',
};
const icon = (name) => icons[name],
  $ = (s) => document.querySelector(s);
const cat = ['精选', '技术', '开源', '新闻', '商业', '政策', '好书'];
const topics = ['', 'tech', 'github-weekly', 'news', 'business', 'government', 'books'];
const textEscape = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
function publicURL(raw) {
  try {
    const u = new URL(raw);
    return u.protocol === 'https:' && !u.username && !u.password ? textEscape(u.href) : '';
  } catch {
    return '';
  }
}
function inline(s) {
  const re = /\[([^\]\n]+)\]\((https:\/\/[^\s)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  let html = '',
    start = 0;
  for (const m of s.matchAll(re)) {
    html += textEscape(s.slice(start, m.index));
    const link = m[2] && publicURL(m[2]);
    html += link
      ? '<a rel="noopener noreferrer" target="_blank" href="' + link + '">' + textEscape(m[1]) + '</a>'
      : m[3]
        ? '<strong>' + textEscape(m[3]) + '</strong>'
        : m[4]
          ? '<code>' + textEscape(m[4]) + '</code>'
          : textEscape(m[0]);
    start = m.index + m[0].length;
  }
  return html + textEscape(s.slice(start));
}
function markdown(s) {
  let out = '',
    list = '',
    para = [];
  function flush() {
    if (para.length) out += '<p>' + inline(para.join(' ')) + '</p>';
    para = [];
    if (list) out += '</' + list + '>';
    list = '';
  }
  const lines = s.split(/\r?\n/);
  const cells = (row) =>
    row
      .trim()
      .slice(1, -1)
      .split('|')
      .map((cell) => cell.trim());
  const tableRow = (line) => /^\s*\|.+\|\s*$/.test(line);
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    if (
      tableRow(line) &&
      tableRow(lines[i + 1]) &&
      cells(lines[i + 1]).every((c) => /^:?-{3,}:?$/.test(c))
    ) {
      flush();
      const row = (text, tag) =>
        '<tr>' +
        cells(text)
          .map((c) => '<' + tag + '>' + inline(c) + '</' + tag + '>')
          .join('') +
        '</tr>';
      out +=
        '<div class="table-scroll" tabindex="0"><table><thead>' + row(line, 'th') + '</thead><tbody>';
      i++;
      while (tableRow(lines[i + 1])) out += row(lines[++i], 'td');
      out += '</tbody></table></div>';
      continue;
    }
    line = line.trim();
    const item = line.match(/^([-*]|\d+\.)\s+(.+)/);
    if (item) {
      const kind = item[1].endsWith('.') ? 'ol' : 'ul';
      if (kind !== list) {
        flush();
        out += '<' + kind + '>';
        list = kind;
      }
      out += '<li>' + inline(item[2]) + '</li>';
      continue;
    }
    if (list) flush();
    if (!line) {
      flush();
      continue;
    }
    let heading = line.match(/^(#{1,3})\s+(.+)/);
    if (heading) {
      flush();
      const tag = heading[1].length === 3 ? 'h3' : 'h2';
      out += '<' + tag + '>' + inline(heading[2]) + '</' + tag + '>';
      continue;
    }
    if (line.startsWith('> ')) {
      flush();
      out += '<blockquote>' + inline(line.slice(2)) + '</blockquote>';
      continue;
    }
    para.push(line);
  }
  flush();
  return out;
}
const byId = new Map(),
  requests = new Map();
let posts = [],
  latest = '',
  days = [],
  searchPending = 0,
  searchFailed = 0,
  searchTimeout,
  searchIndex;
function parseIndex(items) {
  if (!Array.isArray(items) || !items.length) throw Error('empty');
  const seen = new Set();
  return items
    .map((row) => {
      const { date, category, slug, title, summary, source, url } = row,
        c = topics.indexOf(category);
      if (
        !/^\d{4}-\d\d-\d\d$/.test(date) ||
        new Date(date).toISOString().slice(0, 10) !== date ||
        c < 1 ||
        typeof slug !== 'string' ||
        !/^([a-z0-9]+-)*[a-z0-9]+$/.test(slug)
      )
        throw Error('route');
      const id = category + '/' + date + '-' + slug;
      if (
        seen.has(id) ||
        ![title, summary, source, url].every((s) => typeof s === 'string' && s.trim()) ||
        !publicURL(url)
      )
        throw Error('metadata');
      seen.add(id);
      return {
        id,
        c,
        day: date,
        title: textEscape(title),
        summary: textEscape(summary),
        source: textEscape(source),
        url: publicURL(url),
        search: [title, summary, source, cat[c]].join(' ').toLowerCase(),
        sample: row.sample === true,
        minutes: Number.isInteger(row.minutes) && row.minutes > 0 ? row.minutes : 1,
      };
    })
    .sort((a, b) => b.day.localeCompare(a.day));
}
async function get(path) {
  const controller = new AbortController(),
    timer = setTimeout(() => controller.abort(), 15000);
  try {
    const r = await fetch(path, { cache: 'no-cache', signal: controller.signal });
    if (!r.ok) throw Error('HTTP ' + r.status);
    return await r.text();
  } finally {
    clearTimeout(timer);
  }
}
async function bodyFor(post) {
  if (post.body) return post.body;
  if (!requests.has(post.id)) {
    const promise = get('content/' + post.id + '.md')
      .then((s) => {
        if (!s.trim()) throw Error('empty');
        post.body = s;
        return s;
      })
      .finally(() => requests.delete(post.id));
    requests.set(post.id, promise);
  }
  return requests.get(post.id);
}
async function displayArticle(p) {
  let section = $('.story section');
  if (!section) return;
  try {
    const body = await bodyFor(p);
    if (!section.isConnected) return;
    section.innerHTML = markdown(body);
    section.removeAttribute('aria-busy');
    if (!prefs.read.includes(p.id)) {
      prefs.read.push(p.id);
      apply();
    }
    progress();
  } catch {
    section.innerHTML =
      '<p>正文暂时无法加载，请检查网络或查看下方原文。</p><button class="out" data-cmd="retry">重新加载</button>';
    section.removeAttribute('aria-busy');
  }
}
let searchRound = 0;
function searchText() {
  const round = ++searchRound;
  clearTimeout(searchTimeout);
  searchPending = searchFailed = 0;
  if (!state.q.trim() || state.tab !== 'search' || state.id) return;
  if (searchIndex) return;
  searchPending = posts.length;
  searchTimeout = setTimeout(async () => {
    try {
      const index = JSON.parse(await get('search.json'));
      if (round !== searchRound) return;
      if (posts.some((p) => typeof index[p.id] !== 'string')) throw Error('Incomplete index');
      searchIndex = index;
    } catch {
      if (round !== searchRound) return;
      searchFailed = posts.length;
    }
    searchPending = 0;
    if (state.tab === 'search' && !state.id && $('#feed')) $('#feed').innerHTML = feed();
  }, 280);
}
function stamp(date) {
  const [, m, d] = date.split('-');
  return Number(m) + ' 月 ' + Number(d) + ' 日';
}
function weekday(date) {
  return '星期' + '日一二三四五六'[new Date(date).getUTCDay()];
}
function masthead() {
  let list = posts.filter((p) => p.day === latest);
  let note = list.every((p) => p.sample)
    ? '样刊'
    : latest === new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date())
      ? '今日'
      : '最新一期';
  return (
    '<div class="date">' +
    stamp(latest) +
    '<i></i>' +
    weekday(latest) +
    '<span>' +
    note +
    '　/　' +
    String(list.length).padStart(2, '0') +
    ' 篇</span></div>'
  );
}
function archive() {
  let s = '<h1 class="title">往期归档</h1>',
    month = '';
  for (const day of days) {
    if (month !== day.slice(0, 7)) {
      month = day.slice(0, 7);
      s +=
        '<h2 class="muted month">' + month.slice(0, 4) + ' 年 ' + Number(month.slice(5)) + ' 月</h2>';
    }
    let count = posts.filter((p) => p.day === day).length;
    s +=
      '<button class="link" data-day="' +
      day +
      '">' +
      stamp(day) +
      '　' +
      weekday(day) +
      '<span>' +
      count +
      ' 篇</span>' +
      icon('chevron-right') +
      '</button>';
  }
  return s;
}
function filtered() {
  const { q, tab, cat: c, day } = state;
  if (tab === 'search') {
    const v = q.toLowerCase().trim();
    return posts.filter(
      (p) => p.search.includes(v) || (searchIndex?.[p.id] ?? p.body?.toLowerCase())?.includes(v),
    );
  }
  if (tab === 'saved') return prefs.book.map((i) => byId.get(i)).filter(Boolean);
  if (tab === 'today' && c) return posts.filter((p) => p.c === c);
  return posts.filter((p) => p.day === day);
}
function feed() {
  const list = filtered(),
    search = state.tab === 'search';
  let notice = searchPending
    ? '正在加载全文索引…'
    : searchFailed
      ? '全文索引暂时不可用，搜索结果可能不全'
      : '';
  if (!list.length && searchPending) return '<p class="muted" role="status">' + notice + '</p>';
  if (!list.length)
    return (
      '<div class="empty">' +
      icon(search ? 'search' : 'bookmark') +
      '<p>' +
      (search
        ? notice || '没有找到相关内容'
        : state.tab === 'saved'
          ? '点文章旁的书签，留到稍后再读'
          : '这个栏目暂时没有文章') +
      '</p><button data-cmd="' +
      (search ? 'reset' : 'today') +
      '">' +
      (search ? '清空搜索' : '浏览今日精选') +
      '</button></div>'
    );
  let items = list.slice(0, state.limit || 30);
  return (
    (search
      ? '<p class="muted" role="status">' +
        (state.q ? '找到 ' + list.length + ' 篇' : '全部 ' + list.length + ' 篇') +
        (notice ? ' · ' + notice : '') +
        '</p>'
      : '') +
    items.map((p, i) => entry(p, state.tab === 'today' && !i && !state.cat)).join('') +
    (items.length < list.length
      ? '<button class="link" data-cmd="more">查看更多文章' + icon('chevron-right') + '</button>'
      : '<div class="finish flex">' + icon('check') + '本页共 ' + list.length + ' 篇</div>')
  );
}
const cache = {};
function illustration(id) {
  if (cache[id]) return cache[id];
  const cv = document.createElement('canvas'),
    g = cv.getContext('2d', { willReadFrequently: true });
  cv.width = 1440;
  cv.height = 660;
  g.scale(2, 2);
  let seed = 2719 + id,
    rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function box(x, y, w, h, c) {
    g.fillStyle = c;
    g.fillRect(x, y, w, h);
  }
  function dot(x, y, r, c) {
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fillStyle = c;
    g.fill();
  }
  function poly(c, ...pts) {
    g.beginPath();
    for (const [x, y] of pts) g.lineTo(x, y);
    g.closePath();
    g.fillStyle = c;
    g.fill();
  }
  function line(c, w, ...pts) {
    g.beginPath();
    for (const [x, y] of pts) g.lineTo(x, y);
    g.strokeStyle = c;
    g.lineWidth = w;
    g.stroke();
  }
  const ink = '#122f42',
    paper = '#ffedcb',
    orange = '#f25628';
  box(0, 0, 720, 330, paper);
  if (id === 2) {
    box(0, 0, 720, 330, '#84a392');
    for (let i = 0; i < 380; i++) {
      let x = rand() * 720,
        y = rand() * 330;
      g.save();
      g.translate(x, y);
      g.rotate(-0.38);
      box(
        0,
        0,
        rand() * 92 + 8,
        rand() * 52 + 6,
        ['#6f9682', '#d0bb76', '#a3ad6c', '#dabe85', '#457c72'][i % 5],
      );
      g.restore();
    }
    function river(w, c) {
      g.beginPath();
      g.moveTo(260, -20);
      g.bezierCurveTo(500, 40, 154, 100, 374, 146);
      g.bezierCurveTo(591, 187, 294, 230, 344, 282);
      g.bezierCurveTo(381, 329, 454, 314, 433, 365);
      g.lineWidth = w;
      g.strokeStyle = c;
      g.stroke();
    }
    river(80, '#91b28e');
    river(58, paper);
    river(49, '#24768b');
    river(29, '#18546b');
    for (let i = 0; i < 80; i++) {
      let x = rand() * 80 + 201,
        y = rand() * 57 + 166;
      box(x, y, rand() * 8, rand() * 6, i % 3 ? paper : orange);
    }
  } else if (id === 5) {
    box(0, 0, 720, 330, '#668294');
    dot(348, 171, 133, '#415e75');
    g.translate(360, 165);
    g.rotate(-0.25);
    box(-85, -108, 177, 235, ink);
    box(-81, -114, 168, 228, paper);
    box(-85, -120, 168, 220, orange);
    box(-75, -120, 4, 220, '#a43722');
    dot(5, -14, 59, paper);
    for (let i = -2; i <= 2; i++) box(-33 + i * 15, 34 - i * 21, 76, 16, ink);
  } else if (id === 0) {
    const sky = g.createLinearGradient(0, 0, 0, 230);
    sky.addColorStop(0, '#f9dba5');
    sky.addColorStop(1, '#ffefcb');
    box(0, 0, 720, 260, sky);
    dot(462, 115, 68, orange);
    for (let k = 0; k < 19; k++) {
      let x = rand() * 770 - 60,
        y = rand() * 105 + 24;
      for (let i = 0; i < 7; i++)
        box(x + rand() * 70, y + rand() * 6, rand() * 80, rand() * 2, '#fff5d571');
    }
    function ridge(y, a, col, phase, trees) {
      let pts = [[0, 340]];
      for (let x = 0; x <= 720; x += 2) {
        let top =
          y +
          a *
            (Math.sin(x / 77 + phase) * 0.6 +
              Math.sin(x / 31 + phase) * 0.22 +
              Math.sin(x / 13) * 0.09) +
          rand() * 4;
        pts.push([x, top]);
        if (trees) {
          let h = rand() * 10 + 3;
          poly(col, [x - 3, top + 4], [x, top - h], [x + 3, top + 4]);
        }
      }
      poly(col, ...pts, [720, 340]);
    }
    ridge(153, 41, '#d99972', -2.5);
    ridge(175, 47, '#887e81', 2.6);
    ridge(200, 35, '#4e7480', -1.4, 1);
    box(0, 216, 720, 120, '#f9d59c');
    for (let i = 0; i < 600; i++) {
      let x = rand() * 720,
        y = rand() * 120 + 216;
      box(
        x,
        y,
        4 + rand() * 60,
        rand() * 2.7,
        Math.abs(x - 454) < rand() * 75 ? (rand() < 0.45 ? '#fff3c0' : orange) : '#5d828b55',
      );
    }
    poly('#2b5361', [0, 157], [114, 193], [216, 212], [250, 232], [353, 243], [87, 242], [0, 230]);
    poly('#244f63', [720, 165], [627, 206], [606, 216], [555, 221], [507, 227], [720, 231]);
    poly(
      '#204459',
      [720, 225],
      [676, 235],
      [625, 260],
      [500, 269],
      [613, 277],
      [517, 302],
      [441, 331],
      [720, 330],
    );
    function pine(x, y, h, c) {
      box(x - h * 0.009, y - h, h * 0.018, h, c);
      for (let j = 0; j < 38; j++) {
        let t = j / 40,
          w = (0.08 + 0.18 * t) * h * (0.3 + rand() * 0.65),
          v = y - h * (1 - t * 0.89);
        for (let s of [-1, 1])
          poly(
            c,
            [x, v - h * 0.09],
            [x + s * w * 0.6, v + h * 0.004],
            [x + s * w, v + h * (rand() * 0.1 + 0.01)],
            [x, v + h * 0.02],
          );
      }
    }
    for (let i = 0; i < 116; i++) {
      let x = rand() * 215;
      pine(x, 228 + x * 0.073, (213 - x) * rand() * 0.37 + 6, '#284d60');
      let a = rand() * 183;
      pine(720 - a, 263 - a * 0.18, rand() * (182 - a) * 0.38 + 5, '#254c60');
    }
    poly(
      ink,
      [0, 207],
      [100, 233],
      [178, 244],
      [229, 248],
      [270, 241],
      [312, 249],
      [339, 252],
      [344, 262],
      [325, 268],
      [304, 272],
      [291, 291],
      [246, 301],
      [223, 330],
      [0, 330],
    );
    poly(
      '#385368',
      [70, 234],
      [204, 254],
      [263, 245],
      [324, 254],
      [289, 256],
      [242, 256],
      [221, 263],
      [200, 265],
      [156, 257],
    );
    for (let i = 0; i < 110; i++) {
      let x = rand() * 227;
      pine(x, 293 - x * 0.13, rand() * Math.max(10, 185 - x), ink);
      let a = rand() * 174;
      pine(720 - a, 340 - a * 0.11, rand() * (200 - a) * 0.59 + 18, ink);
    }
    pine(60, 267, 239, ink);
    pine(128, 274, 173, ink);
    pine(12, 245, 195, ink);
    pine(697, 330, 197, ink);
    for (let x of [260, 289, 309, 558, 594]) {
      let y = 65 + rand() * 42;
      line(ink, 1.6, [x - 8, y - 4], [x - 3, y - 3], [x, y], [x + 5, y - 5], [x + 10, y - 6]);
    }
    if (id === 0) {
      g.save();
      g.translate(278, 247);
      line(ink, 5, [-5, -24], [-6, -13], [-11, 0]);
      line(ink, 5, [2, -24], [1, -13], [5, 1]);
      dot(1, -48, 5.5, ink);
      box(-11, -40, 9, 19, ink);
      poly(orange, [-5, -45], [5, -44], [10, -32], [6, -31], [6, -19], [-9, -20], [-6, -35]);
      line(ink, 1.6, [16, -32], [13, 1]);
      line('#e64723', 4, [4, -41], [8, -30], [16, -33]);
      dot(16, -33, 2, ink);
      g.restore();
    }
  } else if (id === 1 || id === 7) {
    box(0, 0, 720, 330, '#bbd7dd');
    for (let i = -480; i < 900; i += 40) {
      line('#91bac5', 1, [i, 0], [i + 520, 330]);
      line('#91bac5', 1, [i, 0], [i - 520, 330]);
    }
    g.translate(360, 163);
    for (let j = 2; j >= 0; j--) {
      let y = j * 53 - 64;
      let col = [paper, '#5694a9', ink][j];
      poly(ink, [-119, y], [0, y - 60], [119, y], [119, y + 26], [0, y + 87], [-119, y + 26]);
      poly(col, [-119, y], [0, y - 60], [119, y], [0, y + 60]);
      line('#bbd7dd', 2, [-119, y + 26], [0, y + 87], [119, y + 26]);
      dot(84, y + 32, 4, orange);
      dot(97, y + 25, 4, paper);
    }
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++) {
        let x = (i - j) * 28,
          y = (i + j) * 14 - 92;
        poly(i === j ? orange : '#447685', [x - 23, y], [x, y - 11], [x + 23, y], [x, y + 11]);
      }
  } else if (id === 3 || id === 6) {
    box(0, 0, 720, 330, '#edaf77');
    dot(359, 159, 131, paper);
    for (let j = 0; j < 6; j++) {
      let x = 230 + j * 42,
        y = 225 - j * 27;
      box(x, y, 42, 230, j % 2 ? '#25485b' : '#427686');
      poly(ink, [x + 42, y], [x + 66, y + 13], [x + 66, 340], [x + 42, 340]);
      poly('#80a7a4', [x, y], [x + 22, y - 13], [x + 66, y + 12], [x + 42, y + 12]);
    }
    dot(345, 109, 33, orange);
  } else {
    box(0, 0, 720, 330, '#cad2ba');
    box(245, 133, 224, 132, paper);
    for (let i = 0; i < 6; i++) box(257 + i * 36, 131, 19, 122, ink);
    box(227, 248, 260, 17, ink);
    box(215, 268, 285, 22, ink);
    poly('#ba5238', [210, 123], [358, 43], [506, 123]);
    box(229, 125, 255, 6, ink);
    dot(358, 91, 15, paper);
  }
  const pixels = g.getImageData(0, 0, 1440, 660);
  for (let i = 0; i < pixels.data.length; i += 4) {
    let k = (rand() - 0.5) * 24;
    for (let j = 0; j < 3; j++) pixels.data[i + j] += k;
  }
  g.putImageData(pixels, 0, 0);
  return (cache[id] = cv.toDataURL('image/jpeg', 0.87));
}
const sys = matchMedia('(prefers-color-scheme:dark)'),
  html = document.documentElement;
let prefs = { mode: 'auto', size: 18, relax: false, book: [], read: [] };
try {
  Object.assign(prefs, JSON.parse(localStorage.getItem('daily-hub-v1') || '{}'));
} catch {}
const dlg = $('dialog'),
  main = $('main'),
  header = $('header'),
  foot = $('footer');
let state = { tab: 'today', cat: 0, day: latest, q: '', id: null },
  timer;
function apply() {
  html.classList.toggle('dark', prefs.mode === 'dark' || (prefs.mode === 'auto' && sys.matches));
  html.style.setProperty('--body', prefs.size + 'px');
  html.style.setProperty('--line', prefs.relax ? 2.12 : 1.85);
  try {
    localStorage.setItem('daily-hub-v1', JSON.stringify(prefs));
  } catch {}
}
sys.addEventListener('change', apply);
function toast(s) {
  clearTimeout(timer);
  $('#toast').hidden = false;
  $('#toast').textContent = s;
  timer = setTimeout(() => ($('#toast').hidden = true), 1600);
}
function mark(id) {
  let yes = prefs.book.includes(id);
  return (
    '<button class="icon mark ' +
    (yes ? 'saved' : '') +
    '" data-save="' +
    id +
    '" aria-pressed="' +
    yes +
    '" aria-label="' +
    (yes ? '取消收藏' : '收藏文章') +
    '">' +
    icon('bookmark') +
    '</button>'
  );
}
const img = (id) => '<img class="art" alt="" src="' + illustration(byId.get(id).c - 1) + '">';
function entry(p, lead = false) {
  let { id, c, day, title, summary, source } = p,
    read = prefs.read.includes(id);
  let meta =
    '<div class="meta"><strong>' +
    cat[c] +
    '</strong><i></i>' +
    ((state.tab === 'today' && !state.cat) || state.tab === 'day' ? '' : stamp(day) + '<i></i>') +
    (lead ? source : p.minutes + ' 分钟读完') +
    (p.sample ? '<i></i>样刊' : '') +
    (read ? '<i></i>已读' : '') +
    '</div>';
  let heading =
    title.includes('，') && title.split('，').length === 2 && title.split('，')[1].length <= 10
      ? title.replace('，', '，<wbr><span class="phrase">') + '</span>'
      : title;
  let headline = '<h2 class="' + (read ? 'read' : '') + '">' + heading + '</h2>';
  return (
    '<article class="' +
    (lead ? 'lead' : 'row') +
    '"><a href="#read-' +
    id +
    '" data-open="' +
    id +
    '">' +
    (lead
      ? img(id) + meta + headline + '<p>' + summary + '</p>'
      : '<div class="copy">' +
        meta +
        headline +
        '<span class="source">' +
        source +
        '</span></div>' +
        img(id)) +
    '</a>' +
    mark(id) +
    '</article>'
  );
}
const tabs = [
  ['today', 'news', '今日'],
  ['archive', 'calendar', '归档'],
  ['saved', 'bookmark', '收藏'],
  ['search', 'search', '搜索'],
];
const aa = '<button class="icon aa" data-cmd="settings" aria-label="阅读设置">Aa</button>';
const back =
  '<button data-cmd="back" class="icon" aria-label="返回">' + icon('arrow-left') + '</button>';
function render() {
  const { tab, day, id } = state,
    story = byId.get(id),
    daily = tab === 'today';
  header.className = story ? 'reader' : '';
  header.innerHTML =
    '<div class="wrap"><div class="bar">' +
    (story
      ? back + '<b>' + cat[story.c] + '</b><div class="flex end">' + aa + mark(id) + '</div>'
      : '<button class="brand flex" data-cmd="today"><span class="logo"></span>Daily Hub</button><div class="flex end">' +
        aa +
        '<button class="icon" data-cmd="night" aria-label="切换日夜模式">' +
        icon(html.classList.contains('dark') ? 'sun' : 'moon') +
        '</button></div>') +
    '</div>' +
    (daily && !story ? masthead() : '') +
    '</div>' +
    (story ? '<div id="progress"></div>' : '');
  foot.hidden = !!story;
  foot.innerHTML =
    '<nav aria-label="主导航">' +
    tabs
      .map(
        ([key, ic, txt]) =>
          '<button data-cmd="' +
          key +
          '" ' +
          (key === (tab === 'day' ? 'archive' : tab) ? 'class="on" aria-current="page"' : '') +
          '>' +
          icon(ic) +
          txt +
          '</button>',
      )
      .join('') +
    '</nav>';
  if (story) {
    let p = story,
      ls = filtered(),
      next = ls[ls.findIndex((a) => a.id === id) + 1];
    main.innerHTML =
      '<article class="story"><div class="meta">' +
      p.source +
      '<i></i>' +
      stamp(p.day) +
      (p.sample ? '<i></i>样刊' : '') +
      '</div><h1>' +
      p.title +
      '</h1><p class="intro">' +
      p.summary +
      '</p>' +
      img(id) +
      '<section aria-busy="true"><p>正在读取正文…</p></section><a class="out" href="' +
      p.url +
      '" target="_blank" rel="noreferrer">查看原文 · ' +
      p.source +
      icon('external-link') +
      '</a>' +
      (next
        ? '<a class="link" href="#read-' +
          next.id +
          '" data-open="' +
          next.id +
          '"><div><small>下一篇</small>' +
          next.title +
          '</div>' +
          icon('chevron-right') +
          '</a>'
        : '<button class="link" data-cmd="back">返回列表' + icon('arrow-left') + '</button>') +
      '</article>';
    displayArticle(p);
    return;
  }
  if (tab === 'archive') {
    main.innerHTML = archive();
    return;
  }
  main.innerHTML =
    (daily
      ? '<nav class="cats" aria-label="栏目">' +
        cat
          .map(
            (c, i) =>
              '<button data-cat="' +
              i +
              '" class="' +
              (i === state.cat ? 'on' : '') +
              '" aria-pressed="' +
              (i === state.cat) +
              '">' +
              c +
              '</button>',
          )
          .join('') +
        '</nav>'
      : tab === 'saved'
        ? '<h1 class="title">我的收藏</h1><p class="muted">保存在当前浏览器</p>'
        : tab === 'search'
          ? '<h1 class="title">搜索</h1><label class="search">' +
            icon('search') +
            '<input aria-label="搜索文章" placeholder="搜索标题、正文或来源" type="search"></label>'
          : '<div class="flex">' + back + '<h1 class="title">' + stamp(day) + '</h1></div>') +
    '<div id="feed">' +
    feed() +
    '</div>';
  if (tab === 'search') $('input').value = state.q;
}
function options() {
  dlg.innerHTML =
    '<div class="tail"><strong>阅读设置</strong><button autofocus class="icon end" data-cmd="close" aria-label="关闭">' +
    icon('x') +
    '</button></div><div class="ctrl">正文字号<div class="size"><button aria-label="减小字号" data-size="-1" ' +
    (prefs.size <= 16 ? 'disabled' : '') +
    '>' +
    icon('minus') +
    '</button><output>' +
    prefs.size +
    '</output><button data-size="1" aria-label="增大字号" ' +
    (prefs.size >= 23 ? 'disabled' : '') +
    '>' +
    icon('plus') +
    '</button></div></div>' +
    [
      [
        'relax',
        '行间距',
        [
          [false, '标准'],
          [true, '宽松'],
        ],
      ],
      [
        'mode',
        '主题',
        [
          ['auto', '跟随系统'],
          ['light', '日间'],
          ['dark', '夜间'],
        ],
      ],
    ]
      .map(
        ([k, title, vals]) =>
          '<div class="ctrl">' +
          title +
          '<div>' +
          vals
            .map(
              ([v, t]) =>
                '<button class="' +
                (prefs[k] === v ? 'sel' : '') +
                '" data-' +
                k +
                '="' +
                v +
                '">' +
                t +
                '</button>',
            )
            .join('') +
          '</div></div>',
      )
      .join('') +
    '<div style="font-size:var(--body);line-height:var(--line);border-top:1px solid var(--rule);padding-top:15px">在山里记下一段话，回到城里再打开电脑。信号消失后，笔记去了哪里？</div>';
}
function route(s) {
  if (s.id) return '#read-' + s.id;
  if (s.tab === 'day') return '#day-' + s.day;
  if (s.tab === 'today') return s.cat ? '#category-' + topics[s.cat] : '#today';
  return '#' + s.tab;
}
function startRoute() {
  let hash = location.hash.slice(1),
    s = { tab: 'today', cat: 0, day: latest, q: '', id: null };
  if (hash.startsWith('read-') && byId.has(hash.slice(5))) {
    s.id = hash.slice(5);
    s.day = byId.get(s.id).day;
    if (s.day !== latest) s.tab = 'day';
  } else if (hash.startsWith('day-') && days.includes(hash.slice(4))) {
    s.tab = 'day';
    s.day = hash.slice(4);
  } else if (hash.startsWith('category-')) s.cat = Math.max(0, topics.indexOf(hash.slice(9)));
  else if (tabs.some((t) => t[0] === hash)) s.tab = hash;
  return s;
}
function show(s, y = 0) {
  state = s;
  apply();
  searchText();
  render();
  document.title = (s.id ? byId.get(s.id).title.replaceAll('&amp;', '&') : '每日选读') + ' · Daily Hub';
  scrollTo(0, y);
  progress();
}
function go(s, replace = false) {
  history.replaceState({ ...state, y: scrollY }, '', route(state));
  history[replace ? 'replaceState' : 'pushState']({ ...s, y: 0 }, '', route(s));
  show(s);
}
function goBack() {
  if (state.hasParent) {
    history.back();
    return;
  }
  if (state.id) {
    go({ ...state, id: null }, true);
    return;
  }
  go({ ...state, tab: 'archive' }, true);
}
window.onpopstate = (e) => {
  if (posts.length) show(e.state || startRoute(), e.state?.y || 0);
};
function progress() {
  let el = $('#progress');
  if (el)
    el.style.transform =
      'scaleX(' + Math.min(1, (scrollY + 1) / Math.max(1, html.scrollHeight - innerHeight)) + ')';
}
addEventListener('scroll', progress, { passive: true });
addEventListener('resize', progress);
document.addEventListener('input', (e) => {
  if (e.target.tagName === 'INPUT') {
    state.q = e.target.value;
    state.limit = 30;
    searchText();
    $('#feed').innerHTML = feed();
  }
});
document.addEventListener('click', (e) => {
  const el = e.target.closest('button,[data-open]');
  if (!el) return;
  e.preventDefault();
  let d = el.dataset,
    c = d.cmd;
  if (d.open != null) {
    if (e.ctrlKey || e.metaKey) {
      window.open(el.href, '_blank', 'noopener');
      return;
    }
    go({ ...state, id: d.open, hasParent: state.id ? state.hasParent : true }, !!state.id);
    return;
  }
  if (c === 'retry') {
    displayArticle(byId.get(state.id));
    return;
  }
  if (c === 'more') {
    state.limit = (state.limit || 30) + 30;
    $('#feed').innerHTML = feed();
    return;
  }
  if (c === 'reload') {
    location.reload();
    return;
  }
  if (d.save != null) {
    let id = d.save,
      saved = prefs.book.includes(id);
    prefs.book = saved ? prefs.book.filter((i) => i !== id) : [id, ...prefs.book];
    apply();
    if (state.tab === 'saved' && state.id == null) render();
    else el.outerHTML = mark(id);
    toast(saved ? '已取消收藏' : '已加入收藏');
    return;
  }
  if (d.cat != null) {
    go({ ...state, cat: Number(d.cat), limit: 30 }, true);
    return;
  }
  if (d.day) {
    go({ ...state, tab: 'day', day: d.day, hasParent: true });
    return;
  }
  if (c === 'back') {
    goBack();
    return;
  }
  if (c === 'settings') {
    options();
    dlg.showModal();
    return;
  }
  if (c === 'close') {
    dlg.close();
    return;
  }
  if (d.size || d.mode || d.relax) {
    if (d.size) prefs.size = Math.min(23, Math.max(16, prefs.size + Number(d.size)));
    if (d.mode) prefs.mode = d.mode;
    if (d.relax) prefs.relax = d.relax === 'true';
    apply();
    options();
    progress();
    return;
  }
  if (c === 'night') {
    prefs.mode = html.classList.contains('dark') ? 'light' : 'dark';
    apply();
    el.innerHTML = icon(prefs.mode === 'dark' ? 'sun' : 'moon');
    return;
  }
  if (c === 'reset') c = 'search';
  if (tabs.some((t) => t[0] === c)) {
    go({ tab: c, id: null, day: latest, cat: 0, q: '' });
    if (c === 'search') $('input').focus();
  }
});
dlg.addEventListener('close', () => {
  const m = $('[data-cmd="night"]');
  if (m) m.innerHTML = icon(html.classList.contains('dark') ? 'sun' : 'moon');
});

async function init() {
  apply();
  history.scrollRestoration = 'manual';
  try {
    posts = parseIndex(JSON.parse(await get('index.json')));
    posts.forEach((p) => byId.set(p.id, p));
    days = [...new Set(posts.map((p) => p.day))];
    latest = days[0];
    state = startRoute();
    history.replaceState(state, '');
    show(state);
    if (location.hash.startsWith('#read-') && !state.id) toast('未找到文章，已打开最新一期');
  } catch (error) {
    main.innerHTML =
      '<div class="empty">暂时无法加载本期内容。<br><button data-cmd="reload">重试</button></div>';
    console.error(error);
  }
}
init();
