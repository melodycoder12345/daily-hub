"""Collect public GitHub Trending counts for Daily Hub. No credentials or JS execution."""
from datetime import datetime, timedelta, timezone
from html import unescape
import json
from pathlib import Path
import re
import sys
import time
from urllib.request import Request, urlopen
from urllib.robotparser import RobotFileParser

ROOT = 'https://github.com'
AGENT = 'DailyHubBot/1.0 (+https://github.com/melodycoder12345/daily-hub)'
BOARDS = {'daily': ('', 'python'), 'weekly': ('', 'python', 'javascript', 'go')}
CST = timezone(timedelta(hours=8))


def get(url):
    with urlopen(Request(url, headers={'User-Agent': AGENT, 'Accept-Language': 'en'}), timeout=18) as r:
        if r.geturl() != url:
            raise ValueError('Unexpected redirect')
        return r.read(3_000_000).decode('utf-8')


def plain(text):
    return ' '.join(unescape(re.sub('<[^>]*>', ' ', text)).split())


def parse(html, period):
    marker = 'today' if period == 'daily' else 'this week'
    projects = []
    for card in re.findall(r'<article\b.*?</article>', html, re.S):
        link = re.search(r'href="/([\w.-]+/[\w.-]+)/stargazers"[^>]*>(.*?)</a>', card, re.S)
        gain = re.search(r'([\d,]+)\s+stars? ' + marker + r'\b', plain(card))
        if not link or not gain:
            continue
        stars = int(plain(link[2]).replace(',', ''))
        added = int(gain[1].replace(',', ''))
        if not 0 <= added <= stars:
            raise ValueError('Inconsistent star counts')
        lang = re.search(r'itemprop="programmingLanguage"[^>]*>([^<]+)', card)
        description = re.search(r'<p\b[^>]*>(.*?)</p>', card, re.S)
        projects.append(dict(repo=link[1], language=plain(lang[1]) if lang else None,
                             stars=stars, added=added,
                             description=plain(description[1])[:140] if description else ''))
    if len(projects) < 3:
        raise ValueError('Missing or incomplete ' + period + ' board')
    return projects


def collect(period, robots):
    sources, errors, projects = {}, [], {}
    for name in BOARDS[period]:
        url = ROOT + '/trending' + ('/' + name if name else '') + '?since=' + period
        key = name or 'all'
        try:
            if not robots.can_fetch(AGENT, url):
                raise ValueError('Source disallows collection')
            records = parse(get(url), period)
            sources[key] = {'url': url, 'count': len(records)}
            for record in records:
                row = projects.setdefault(record['repo'].lower(), dict(record, boards=[]))
                row['boards'].append(key)
        except (OSError, ValueError) as e:
            print(key, period, str(e)[:120])
            errors.append(key)
        time.sleep(2)
    rows = sorted(projects.values(), key=lambda p: (-p['added'], p['repo']))
    if len(rows) < 5:
        raise ValueError('No usable snapshot for ' + period)
    # Preserve counts from one card. Limit the file size for cloud readers.
    picks = rows[:10 if period == 'daily' else 24]
    for key in sources:
        for row in [r for r in rows if key in r['boards']][:5]:
            if row not in picks:
                picks.append(row)
    data = {'period': period, 'captured': datetime.now(CST).isoformat(timespec='seconds'),
            'sources': sources, 'unavailable': errors, 'unique_count': len(rows), 'projects': picks}
    dest = Path('data/trending') / (period + '.json')
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    print(period, sources, len(rows), 'unique,', len(picks), 'saved')


if __name__ == '__main__':
    policy = RobotFileParser()
    policy.parse(get(ROOT + '/robots.txt').splitlines())
    for arg in sys.argv[1:]:
        collect(arg, policy)
