import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname } from 'node:path';
import { isIP } from 'node:net';
import { strict as assert } from 'node:assert';

const topics = ['tech', 'github-weekly', 'news', 'business', 'government', 'books'];
const fields = ['title', 'summary', 'source', 'url', 'minutes', 'sample'];
const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date());

function checkLink(raw) {
  assert(/^https:\/\/[^\s\\]+$/.test(raw), 'Expected HTTPS link');
  const u = new URL(raw);
  assert(
    !u.username &&
      !u.password &&
      u.hostname.includes('.') &&
      !isIP(u.hostname) &&
      !/\.(local|internal|localhost)$/.test(u.hostname),
    'Expected public hostname',
  );
  for (const key of u.searchParams.keys())
    assert(
      !/^(access_token|token|api_key|key|signature|auth|password)$/i.test(key),
      'Private link parameter',
    );
}

function parse(path, category, filename) {
  const match = /^(\d{4}-\d\d-\d\d)-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/.exec(filename);
  assert(match, 'Expected YYYY-MM-DD-slug.md');
  const [, date, slug] = match;
  assert(new Date(date).toISOString().slice(0, 10) === date && date <= today, 'Invalid or future date');
  const doc = readFileSync(path, 'utf8').replaceAll('\r\n', '\n');
  const header = /^---\n([\s\S]+?)\n---\n/.exec(doc);
  assert(header, 'Missing metadata block');
  const meta = {};
  for (const line of header[1].split('\n')) {
    const field = /^([a-z]+): (.+)$/.exec(line);
    assert(
      field && fields.includes(field[1]) && !Object.hasOwn(meta, field[1]),
      'Invalid or repeated field',
    );
    meta[field[1]] = field[2].trim();
  }
  for (const key of fields) assert(meta[key], 'Missing ' + key);
  assert(
    /^[1-9]\d?$/.test(meta.minutes) && /^(true|false)$/.test(meta.sample),
    'Invalid minutes or sample',
  );
  const sample = meta.sample === 'true';
  checkLink(meta.url);
  const body = doc.slice(header[0].length).trim();
  assert(
    body && !/<!--|!\[|<\/?(?:script|iframe|style)\b/i.test(body),
    'Empty body or unsupported markup',
  );
  const links = [...body.matchAll(/\[([^\]\n]+)\]\(([^)\n]+)\)/g)];
  assert(links.length === (body.match(/\]\(/g) || []).length, 'Broken Markdown link');
  for (const [, , url] of links) checkLink(url);
  if (!sample) {
    assert(
      !['daily', 'weekly'].includes(slug) ||
        slug === (['books', 'github-weekly'].includes(category) ? 'weekly' : 'daily'),
      'Wrong cadence',
    );
    assert(
      links.some(([, , url]) => url === meta.url),
      'Include primary source in body',
    );
  }
  return { row: { date, category, slug, ...meta, minutes: Number(meta.minutes), sample }, body };
}

const articles = [];
const issues = new Set();
for (const dir of readdirSync('content', { withFileTypes: true })) {
  if (dir.name === '_checks') continue;
  assert(dir.isDirectory() && topics.includes(dir.name), 'Unknown category: ' + dir.name);
  for (const file of readdirSync('content/' + dir.name, { withFileTypes: true })) {
    const path = 'content/' + dir.name + '/' + file.name;
    try {
      assert(file.isFile(), 'Expected regular file');
      const { row, body } = parse(path, dir.name, file.name);
      const issue = dir.name + '/' + row.date;
      if (!row.sample) {
        assert(!issues.has(issue), 'Duplicate issue');
        issues.add(issue);
      }
      articles.push({ row, body, path });
    } catch (error) {
      throw new Error(path + ': ' + error.message, { cause: error });
    }
  }
}
assert(articles.length, 'No posts');
articles.sort(
  ({ row: a }, { row: b }) =>
    b.date.localeCompare(a.date) ||
    Number(a.sample) - Number(b.sample) ||
    topics.indexOf(a.category) - topics.indexOf(b.category) ||
    a.slug.localeCompare(b.slug),
);

// Use a fresh output directory. Only reader assets and validated articles are published.
assert(!existsSync('_site'), 'Build requires a fresh _site directory');
mkdirSync('_site/assets', { recursive: true });
for (const path of ['index.html', 'assets/app.js', 'assets/style.css'])
  copyFileSync(path, '_site/' + path);
const search = {};
for (const { path, body } of articles) {
  mkdirSync('_site/' + dirname(path), { recursive: true });
  writeFileSync('_site/' + path, body + '\n');
  search[path.slice('content/'.length, -3)] = body
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .toLowerCase();
}
writeFileSync('_site/index.json', JSON.stringify(articles.map((a) => a.row)) + '\n');
writeFileSync('_site/search.json', JSON.stringify(search) + '\n');
console.log(
  'Published files prepared:',
  articles.length,
  'articles,',
  issues.size,
  'non-sample issues',
);
