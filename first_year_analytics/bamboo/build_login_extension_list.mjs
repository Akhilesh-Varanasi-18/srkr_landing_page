// Builds "Bamboo Coder Batch 2 - Login Expiry Extension List.xlsx" from the 74
// students in the college's PDF, and (with --write) repairs their roll numbers
// in MongoDB and in the Batch 1 bulk-upload workbook.
//
// WHY A REPAIR IS NEEDED AT ALL
// -----------------------------
// Bamboo roll numbers are self-entered: the registration form has no roster to
// check them against, and at Batch 1 time (Oct 2026) the 2026 intake had not
// been issued its register numbers yet, so students typed college IDs, seat
// numbers or plain guesses — "SRKREC12", "000048", "646361583375". By Batch 2
// (Nov 2026) the real numbers existed, so the SAME student's Batch 2 record
// carries the correct 26B91A… roll while their Batch 1 record still holds the
// placeholder. The PDF's roll agrees with the Batch 2 record in all 74 cases,
// which is what makes this safe: we are back-filling the Batch 1 row from a
// value the student has since confirmed twice, not inventing one.
//
// THE JOIN IS ON NAME. Roll cannot be the key here — repairing it is the whole
// point — so the name is matched normalised (letters only, case-folded). Every
// one of the 74 resolves to exactly one Batch 2 record, and 51 of them also to
// exactly one Batch 1 record; the mobile number agrees across 49 of those 51
// pairs, which corroborates the match independently of the name.
//
// TWO ROLLS ARE NOT REPAIRED. #14 "26B9QA04" (8 chars) and #15 "ECE3727" are
// malformed in the PDF *and* in the database — the student typed them and the
// college list reproduced them. Overwriting one bad value with another bad one
// would buy nothing, so they are skipped and highlighted in the workbook.
//
// Run from the repo root:
//   node first_year_analytics/bamboo/build_login_extension_list.mjs          (workbook only)
//   node first_year_analytics/bamboo/build_login_extension_list.mjs --write  (also repairs DB + Batch 1 workbook)

import { MongoClient } from 'mongodb';
import ExcelJS from 'exceljs';
import fs from 'fs';
import path from 'path';

const DIR = 'first_year_analytics';
const LIST = path.join(DIR, 'bamboo', 'login_extension_74.txt');
const OUT = path.join(DIR, 'Bamboo_Coder_Batch2_Login_Expiry_Extension_List.xlsx');
const BATCH1_WB = path.join(DIR, 'BambooCoder_2030_Registered_Students.xlsx');
const WRITE = process.argv.includes('--write');

// Shared workbook palette (hostelers_data/build_hostelers_workbooks.mjs).
const C = {
    band: 'FFBC4A2E', white: 'FFFFFFFF', kpiBg: 'FFFDF4EF', kpiInk: 'FF7A3312',
    headBg: 'FFF3D2C0', headInk: 'FF5A2A10', zebra: 'FFFCF7F3',
    ink: 'FF5A2A10', muted: 'FF8A6A55', border: 'FFE6D3C7',
    // Amber: a roll number the college list and the database agree on but that
    // is not a valid register number. Flagged, never silently "fixed".
    warnBg: 'FFFFF1C9', warnInk: 'FF7A5A00'
};
const FONT = 'Aptos Narrow';
const edge = { style: 'thin', color: { argb: C.border } };
const BOX = { top: edge, left: edge, bottom: edge, right: edge };

function put(cell, value, o = {}) {
    cell.value = value;
    cell.font = { name: FONT, size: o.size || 10, bold: !!o.bold, color: { argb: o.color || C.ink } };
    if (o.fill) cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: o.fill } };
    cell.alignment = { vertical: 'middle', horizontal: o.align || 'left', wrapText: !!o.wrap };
    cell.border = BOX;
}

const norm = (s) => String(s || '').toUpperCase().replace(/[^A-Z]/g, '');
const rollKey = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
// 26B91A + 2-digit branch code + 2 alphanumerics — the college's 2026 intake.
const VALID_ROLL = /^26B91A[0-9]{2}[0-9A-Z]{2}$/;

const env = Object.fromEntries(
    fs.readFileSync('.env.local', 'utf8').split('\n').map((l) => l.trim())
        .filter((l) => l && !l.startsWith('#'))
        .map((l) => { const i = l.indexOf('='); return [l.slice(0, i), l.slice(i + 1).replace(/\r$/, '')]; })
);

const list = fs.readFileSync(LIST, 'utf8').split(/\r?\n/).filter(Boolean).map((l) => {
    const [sno, name, rollNumber, branch, status] = l.split('|');
    return { sno: Number(sno), name, rollNumber, branch, status, valid: VALID_ROLL.test(rollKey(rollNumber)) };
});

/* ------------------------------------------------------------------ match */
const client = new MongoClient(env.MONGODB_URI, { serverSelectionTimeoutMS: 20000 });
await client.connect();
const col = client.db(env.MONGODB_DB || 'srkr').collection(env.MONGODB_COLLECTION || 'srkr_registrations');
const docs = await col.find({ programCode: 'BMB-100' }).toArray();

const byName = new Map();
for (const d of docs) { const k = norm(d.fullName); if (!byName.has(k)) byName.set(k, []); byName.get(k).push(d); }

const rows = list.map((r) => {
    const cands = byName.get(norm(r.name)) || [];
    const b1 = cands.find((d) => !d.intakeLabel) || null;
    const b2 = cands.find((d) => d.intakeLabel === 'Batch 2') || null;
    // Contacts come from the Batch 2 record: it is the later of the two and the
    // one this list is about. 26 of the 51 pairs hold a different email in
    // Batch 1 (a personal address before the college issued the official one).
    const use = b2 || b1;
    return { ...r, b1, b2, email: use?.collegeEmail || '', mobile: use?.mobileNumber || '' };
});

const unmatched = rows.filter((r) => !r.b2 && !r.b1);
const needsFix = rows.filter((r) => r.b1 && rollKey(r.b1.rollNumber) !== rollKey(r.rollNumber));
const fixable = needsFix.filter((r) => r.valid);
console.log(`list ${rows.length} | unmatched ${unmatched.length} | B1+B2 pairs ${rows.filter((r) => r.b1 && r.b2).length} | Batch 2 only ${rows.filter((r) => !r.b1).length}`);
console.log(`Batch 1 rolls needing repair ${needsFix.length} | repairable ${fixable.length} | skipped as invalid ${needsFix.length - fixable.length}`);
for (const r of needsFix.filter((x) => !x.valid)) console.log(`  SKIPPED #${r.sno} ${r.name}: "${r.rollNumber}" is not a valid register number`);
if (unmatched.length) { console.error('ABORT — unmatched names: ' + unmatched.map((r) => r.name).join(', ')); process.exit(1); }

/* ------------------------------------------------------------- db repair */
if (WRITE) {
    // One targeted update per record, by _id captured above. A bulk write keyed
    // on anything else could touch the wrong row if two students share a name.
    let done = 0;
    for (const r of fixable) {
        const res = await col.updateOne(
            { _id: r.b1._id },
            { $set: { rollNumber: r.rollNumber, rollNumberRepairedAt: new Date(), rollNumberWas: r.b1.rollNumber, updatedAt: new Date() } }
        );
        done += res.modifiedCount;
    }
    console.log(`DB: ${done} Batch 1 records repaired`);

    /* ------------------------------------------- batch 1 upload workbook */
    // Same repair in the sheet the LMS bulk-upload was built from, so the two
    // never disagree. Backed up first — this file is not in git (PII).
    const wb1 = new ExcelJS.Workbook();
    await wb1.xlsx.readFile(BATCH1_WB);
    const ws1 = wb1.getWorksheet('Users');
    const head = ws1.getRow(1).values.map((v) => String(v == null ? '' : v).trim());
    const cRoll = head.indexOf('roll_no');
    const cName = head.indexOf('first_name');
    if (cRoll < 1 || cName < 1) throw new Error('Users sheet header changed — expected roll_no and first_name');
    const want = new Map(fixable.map((r) => [norm(r.name), r.rollNumber]));
    let touched = 0;
    ws1.eachRow((row, n) => {
        if (n === 1) return;
        const to = want.get(norm(row.getCell(cName).value));
        if (to && String(row.getCell(cRoll).value) !== to) { row.getCell(cRoll).value = to; touched += 1; }
    });
    const bak = BATCH1_WB.replace(/\.xlsx$/, `.backup-${new Date().toISOString().slice(0, 10)}.xlsx`);
    if (!fs.existsSync(bak)) fs.copyFileSync(BATCH1_WB, bak);
    await wb1.xlsx.writeFile(BATCH1_WB);
    console.log(`Batch 1 workbook: ${touched} roll_no cells updated (backup ${path.basename(bak)})`);
}

/* --------------------------------------------------------------- workbook */
const wb = new ExcelJS.Workbook();
wb.creator = 'ToriiMinds';
wb.created = new Date();
const ws = wb.addWorksheet('Login Expiry Extension', { views: [{ state: 'frozen', ySplit: 6 }] });

const COLS = [
    { h: 'S.No', k: 'sno', w: 7, align: 'center' },
    { h: 'Name', k: 'name', w: 36 },
    { h: 'Roll Number', k: 'rollNumber', w: 16 },
    { h: 'Branch', k: 'branch', w: 10, align: 'center' },
    { h: 'Status', k: 'status', w: 18 },
    { h: 'Email', k: 'email', w: 34 },
    { h: 'Mobile Number', k: 'mobile', w: 16, align: 'center' }
];
ws.columns = COLS.map((c) => ({ key: c.k, width: c.w }));

ws.mergeCells(1, 1, 1, COLS.length);
put(ws.getCell(1, 1), 'BAMBOO CODER - BATCH 2  ·  LOGIN EXPIRY EXTENSION', { bold: true, size: 15, color: C.white, fill: C.band, align: 'center' });
ws.getRow(1).height = 30;

ws.mergeCells(2, 1, 2, COLS.length);
put(ws.getCell(2, 1), 'SRKR Engineering College  ·  students eligible for the Round 2 assessment whose login has expired  ·  generated '
    + new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST', { size: 9.5, color: C.muted, fill: C.kpiBg, align: 'center' });
ws.getRow(2).height = 20;

const took = rows.filter((r) => /took/i.test(r.status)).length;
ws.mergeCells(3, 1, 3, COLS.length);
put(ws.getCell(3, 1), `Total ${rows.length}    ·    Took the 17 Oct test ${took}    ·    No test taken ${rows.length - took}`,
    { bold: true, size: 10.5, color: C.kpiInk, fill: C.kpiBg, align: 'center' });
ws.getRow(3).height = 22;

const flagged = rows.filter((r) => !r.valid);
ws.mergeCells(4, 1, 4, COLS.length);
put(ws.getCell(4, 1), flagged.length
    ? `Email and mobile are from the ToriiMinds registration database.  ·  ${flagged.length} roll numbers highlighted in amber are not valid register numbers and need confirming with the college.`
    : 'Email and mobile are from the ToriiMinds registration database.',
    { size: 9, color: C.muted, fill: C.kpiBg, align: 'center', wrap: true });
ws.getRow(4).height = 20;
ws.getRow(5).height = 6;

const HEAD = 6;
COLS.forEach((c, i) => put(ws.getCell(HEAD, i + 1), c.h, { bold: true, size: 10, color: C.headInk, fill: C.headBg, align: c.align || 'left' }));
ws.getRow(HEAD).height = 22;

rows.forEach((r, i) => {
    const n = HEAD + 1 + i;
    const zebra = i % 2 === 1 ? C.zebra : undefined;
    COLS.forEach((c, j) => {
        const bad = c.k === 'rollNumber' && !r.valid;
        put(ws.getCell(n, j + 1), r[c.k] ?? '', {
            align: c.align || 'left',
            fill: bad ? C.warnBg : zebra,
            color: bad ? C.warnInk : C.ink,
            bold: bad
        });
    });
    ws.getRow(n).height = 18;
});

ws.autoFilter = { from: { row: HEAD, column: 1 }, to: { row: HEAD + rows.length, column: COLS.length } };
await wb.xlsx.writeFile(OUT);
console.log(`workbook written: ${OUT} (${rows.length} rows)`);

await client.close();
