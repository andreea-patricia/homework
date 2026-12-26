#!/usr/bin/env python3
"""Builds search-index.js from the sheet pages.

Run this after you add or change a sheet:   python3 build-search.py
Then commit search-index.js along with the rest.
"""
import json
import os
from html.parser import HTMLParser

HERE = os.path.dirname(os.path.abspath(__file__))
PAGES = [('physics.html', 'Physics'), ('biology.html', 'Biology'), ('chemistry.html', 'Chemistry')]
TEXT_TAGS = {'p', 'li', 'td', 'th', 'pre', 'summary', 'figcaption'}


class Sheet(HTMLParser):
    def __init__(self):
        super().__init__()
        self.sections = []      # dicts
        self.cur = None
        self.mode = None        # 'h2', 'h3', 'text'
        self.buf = []
        self.in_svg = 0
        self.h2_id = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'svg':
            self.in_svg += 1
        if self.in_svg:
            return
        if tag == 'h2':
            self.mode = 'h2'; self.buf = []; self.h2_id = a.get('id')
        elif tag == 'h3':
            self.mode = 'h3'; self.buf = []
        elif tag in TEXT_TAGS and self.cur is not None and self.mode is None:
            self.mode = 'text'; self.buf = []

    def handle_endtag(self, tag):
        if tag == 'svg':
            self.in_svg -= 1
            return
        if self.in_svg:
            return
        if tag == 'h2' and self.mode == 'h2':
            title = ' '.join(''.join(self.buf).split())
            self.cur = {'id': self.h2_id, 'heading': title, 'subs': [], 'text': []}
            self.sections.append(self.cur)
            self.mode = None
        elif tag == 'h3' and self.mode == 'h3':
            if self.cur is not None:
                self.cur['subs'].append(' '.join(''.join(self.buf).split()))
            self.mode = None
        elif tag in TEXT_TAGS and self.mode == 'text':
            t = ' '.join(''.join(self.buf).split())
            if t and self.cur is not None:
                self.cur['text'].append(t)
            self.mode = None

    def handle_data(self, data):
        if self.in_svg:
            return
        if self.mode in ('h2', 'h3', 'text'):
            self.buf.append(data)


def build():
    entries = []
    for page, title in PAGES:
        p = Sheet()
        with open(os.path.join(HERE, page), encoding='utf-8') as fh:
            p.feed(fh.read())
        for s in p.sections:
            if not s['id'] or s['id'] == 'sources':
                continue
            entries.append({'page': page, 'pageTitle': title + ' sheet', 'id': s['id'], 'heading': s['heading'],
                            'subs': ' · '.join(s['subs']), 'text': ' '.join(s['text'])})
    with open(os.path.join(HERE, 'search-index.js'), 'w', encoding='utf-8') as fh:
        fh.write('/* Made by build-search.py. Do not edit by hand. */\nwindow.SEARCH_INDEX = ')
        json.dump(entries, fh, ensure_ascii=False)
        fh.write(';\n')
    print('Indexed %d sections.' % len(entries))


if __name__ == '__main__':
    build()
