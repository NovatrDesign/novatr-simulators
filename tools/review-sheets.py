#!/usr/bin/env python3
"""Turn docs/review-pack.csv into one Excel file per simulation for mentors.
Run `npm run review-pack` first, then `python3 tools/review-sheets.py`. Needs the free openpyxl library."""
import csv, os, re
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rows = list(csv.reader(open(os.path.join(ROOT, 'docs', 'review-pack.csv'), encoding='utf-8-sig')))[1:]
SITE = 'https://novatrdesign.github.io/novatr-simulators'
FILES = {'Construction project manager': 'review-construction-pm.xlsx', 'BIM coordination: clash review': 'review-bim-coordination.xlsx'}
PLAY = {'Construction project manager': SITE + '/sims/construction-pm/index.html', 'BIM coordination: clash review': SITE + '/sims/bim-coordination/index.html'}
HEAD = ['Ref', 'Section', 'Item', 'What the simulation says', 'Your verdict', 'Your comment or correction']
WIDTHS = [10, 28, 34, 80, 16, 50]
wrap = Alignment(wrap_text=True, vertical='top')
bold = Font(bold=True, color='FFFFFF'); fill = PatternFill('solid', fgColor='344054')
NOTE = [
    'How to review this simulation',
    '',
    'This is a DRAFT learning simulation. Every number, rule and consequence in it was written as a placeholder by a non-expert.',
    'Nothing reaches learners until a subject expert has approved it. That is what this sheet is for.',
    '',
    '0. Play the simulation first (10 to 15 minutes, on a laptop or desktop): {play}',
    '   The link is for reviewers only. Please do not share it with learners.',
    '1. Open the "Review" sheet. Each row is one thing the simulation tells or shows the learner.',
    '2. In "Your verdict", choose OK or Needs change.',
    '3. If it needs a change, write the correct wording, number or rule in "Your comment or correction".',
    '4. Figures are made up for teaching. Please judge whether they are believable and whether the consequences follow, and say so where they are not.',
    '5. Save the file and send it back to Vignesh Pillai.',
]
for sim, name in FILES.items():
    wb = Workbook(); info = wb.active; info.title = 'Read me first'
    info.column_dimensions['A'].width = 120
    for i, line in enumerate([sim] + [n.format(play=PLAY[sim]) for n in NOTE], 1):
        c = info.cell(row=i, column=1, value=line); c.alignment = wrap
        if i <= 2: c.font = Font(bold=True, size=14 if i == 1 else 12)
    ws = wb.create_sheet('Review'); ws.append(HEAD)
    for c in ws[1]: c.font = bold; c.fill = fill; c.alignment = wrap
    for r in rows:
        if r[0] == sim: ws.append([r[2], r[1], r[3], r[4], '', ''])
    for i, w in enumerate(WIDTHS): ws.column_dimensions['ABCDEF'[i]].width = w
    for row in ws.iter_rows(min_row=2):
        for c in row: c.alignment = wrap
    dv = DataValidation(type='list', formula1='"OK,Needs change"', allow_blank=True); ws.add_data_validation(dv)
    dv.add(f'E2:E{ws.max_row}'); ws.freeze_panes = 'A2'; ws.auto_filter.ref = f'A1:F{ws.max_row}'
    wb.active = 1
    wb.save(os.path.join(ROOT, 'docs', 'for-mentors', name)); print(name, ws.max_row - 1, 'lines')
