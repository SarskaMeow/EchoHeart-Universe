"""Offline preservation guard. Never execute page JavaScript or fetch streams."""
import argparse
from copy import deepcopy
import hashlib
import json
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]


def snapshot(source):
    def literal(name):
        matches = re.findall(r'const\s+' + name + r'\s*=\s*(.*?)\s*;', source, re.S)
        if len(matches) != 1:
            raise ValueError('Review catalogue adapter for ' + name)
        return json.loads(re.sub(r'([{,]\s*)([A-Za-z_]\w*)\s*:', r'\1"\2":', matches[0]))

    def protect(row):
        return {**row, 'url': hashlib.sha256(row['url'].encode()).hexdigest()}

    return {
        'tiers': {key: [protect(row) for row in rows]
                  for key, rows in literal('RADIO_STATIONS').items()},
        'presets': [protect(row) for row in literal('synthPresets')]
    }


def verify(expected, actual):
    if expected != actual:
        raise ValueError('Protected radio content changed. Review tiers, order, metadata and URL hashes.')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--history', action='store_true')
    args = parser.parse_args()
    policy = json.loads((ROOT / 'PROTECTED_SYSTEMS.json').read_text(encoding='utf8'))
    if (ROOT / 'CNAME').read_text().strip() != policy['domain']:
        raise ValueError('Domain changed')
    expected = policy['nekoFM']
    verify(expected, snapshot((ROOT / 'neko-fm.html').read_text(encoding='utf8')))
    if args.history:
        original = subprocess.check_output(
            ['git', 'show', policy['baseline'] + ':neko-fm.html'], cwd=ROOT)
        verify(expected, snapshot(original.decode('utf8')))
    for change in ('remove', 'url', 'tier', 'preset', 'order'):
        sample = deepcopy(expected)
        rows = sample['tiers']['twilight']
        if change == 'remove':
            rows.pop()
        elif change == 'url':
            rows[0]['url'] = 'changed'
        elif change == 'tier':
            sample['tiers']['basement'].append(rows.pop())
        elif change == 'preset':
            sample['presets'].pop()
        else:
            rows.reverse()
        try:
            verify(expected, sample)
        except ValueError:
            continue
        raise AssertionError('Missed mutation ' + change)
    print('Domain and radio baseline match. Five drift checks passed.')


if __name__ == '__main__':
    main()
