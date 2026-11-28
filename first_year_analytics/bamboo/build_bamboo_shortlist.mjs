// Builds BambooCoder_2030_Batch1_Shortlisted_Students.xlsx and (with --write)
// stamps the same 101 students in MongoDB so the registration form can refuse
// them a second time with "you are already enrolled in Batch 1".
//
// The 101 are the students SHORTLISTED into BAMBOOCODER_2030_C out of the 492
// who registered for Batch 1. ONLY these are blocked from Batch 2 — the other
// ~391 registered but were not selected, and Batch 2 is exactly for them.
//
// Join key is the NAME. Bamboo roll numbers in the registrations are
// self-entered college IDs rather than register numbers, so they cannot be
// trusted; hostelers_data/bamboo_shortlist.csv carries the real roll numbers
// and is used both to disambiguate a duplicated name and to fill that column.
//
// Run from the repo root:
//   node first_year_analytics/bamboo/build_bamboo_shortlist.mjs          (workbook only)
//   node first_year_analytics/bamboo/build_bamboo_shortlist.mjs --write  (also stamps the DB)

import { MongoClient } from 'mongodb';
import ExcelJS from 'exceljs';
import fs from 'fs';
import path from 'path';

const OUT_DIR = 'first_year_analytics/bamboo';
const OUT_FILE = path.join(OUT_DIR, 'BambooCoder_2030_Batch1_Shortlisted_Students.xlsx');
const SHORTLIST_TXT = path.join(OUT_DIR, 'shortlist_101.txt');
const CSV = 'hostelers_data/bamboo_shortlist.csv';
const WRITE_DB = process.argv.includes('--write');

// Shared workbook palette (hostelers_data/build_hostelers_workbooks.mjs).
const C = {
    band: 'FFBC4A2E', white: 'FFFFFFFF', kpiBg: 'FFFDF4EF', kpiInk: 'FF7A3312',
    headBg: 'FFF3D2C0', headInk: 'FF5A2A10', primary: 'FFFAE3D6', zebra: 'FFFCF7F3',
    ink: 'FF5A2A10', muted: 'FF8A6A55', border: 'FFE6D3C7'
};
const FONT = 'Aptos Narrow';
const edge = { style: 'thin', color: { argb: C.border } };
const BOX = { top: edge, left: edge, bottom: edge, right: edge };

function put(cell, value, opts) {
    const o = opts || {};
    cell.value = value;
    cell.font = { name: FONT, size: o.size || 10, bold: !!o.bold, color: { argb: o.color || C.ink } };
    if (o.fill) cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: o.fill } };
    cell.alignment = { vertical: 'middle', horizontal: o.align || 'left', wrapText: !!o.wrap };
    cell.border = BOX;
}

const norm = (s) => String(s || '').toUpperCase().replace(/[^A-Z]/g, '');

const env = Object.fromEntries(
    fs.readFileSync('.env.local', 'utf8').split('\n').map((l) => l.trim())
        .filter((l) => l && !l.startsWith('#'))
        .map((l) => { const i = l.indexOf('='); return [l.slice(0, i), l.slice(i + 1).replace(/\r$/, '')]; })
);

const shortlist = fs.readFileSync(SHORTLIST_TXT, 'utf8').split(/\r?\n/).filter(Boolean).map((l) => {
    const parts = l.split('|');
    return { traineeId: parts[0], name: parts[1], gender: parts[2], branch: parts[3] || '' };
});

const csvRows = fs.readFileSync(CSV, 'utf8').split(/\r?\n/).filter(Boolean).slice(1).map((l) => {
    const p = l.split(',');
    return { sno: p[0], rollNumber: p[1], name: p[2], branch: p[3], residenceType: p[4], gender: p[5] };
});
const csvByName = new Map(csvRows.map((r) => [norm(r.name), r]));

const client = new MongoClient(env.MONGODB_URI, { serverSelectionTimeoutMS: 20000 });
await client.connect();
const col = client.db(env.MONGODB_DB || 'srkr').collection(env.MONGODB_COLLECTION || 'srkr_registrations');
const docs = await col.find({ programCode: 'BMB-100' }).toArray();

const byName = new Map();
for (const d of docs) {
    const k = norm(d.fullName);
    if (!byName.has(k)) byName.set(k, []);
    byName.get(k).push(d);
}

const rows = shortlist.map((s) => {
    const csv = csvByName.get(norm(s.name)) || null;
    const candidates = byName.get(norm(s.name)) || [];
    let doc = candidates[0] || null;
    // Duplicated name: prefer the record whose self-entered roll matches the real
    // one from the CSV, then the one whose branch agrees.
    if (candidates.length > 1) {
        doc = candidates.find((d) => csv && norm(d.rollNumber) === norm(csv.rollNumber))
            || candidates.find((d) => csv && norm(d.branch).indexOf(norm(csv.branch)) >= 0)
            || candidates[0];
    }
    return { traineeId: s.traineeId, name: s.name, gender: s.gender, branch: s.branch, csv, doc, ambiguous: candidates.length > 1 };
});

const missing = rows.filter((r) => !r.doc);
console.log('shortlist ' + rows.length + ' | matched ' + (rows.length - missing.length) + ' | unmatched ' + missing.length);
if (missing.length) console.log('UNMATCHED: ' + missing.map((r) => r.traineeId + ' ' + r.name).join(', '));
console.log('ambiguous names: ' + (rows.filter((r) => r.ambiguous).map((r) => r.traineeId).join(', ') || 'none'));

/* ------------------------------------------------------------------ workbook */
const wb = new ExcelJS.Workbook();
wb.creator = 'ToriiMinds';
wb.created = new Date();
const ws = wb.addWorksheet('Shortlisted Students', { views: [{ state: 'frozen', ySplit: 5 }] });

const COLS = [
    { h: 'S.No', k: 'sno', w: 7 },
    { h: 'Trainee ID', k: 'traineeId', w: 15 },
    { h: 'Full Name', k: 'fullName', w: 34 },
    { h: 'Roll Number', k: 'rollNumber', w: 15 },
    { h: 'College Email', k: 'collegeEmail', w: 32 },
    { h: 'Mobile Number', k: 'mobileNumber', w: 15 },
    { h: 'Gender', k: 'gender', w: 10 },
    { h: 'Branch', k: 'branch', w: 42 },
    { h: 'Residence', k: 'residenceType', w: 13 },
    { h: 'Has Laptop', k: 'hasLaptop', w: 12 },
    { h: 'EAPCET Rank', k: 'eapcetRank', w: 13 },
    { h: 'JEE Mains Rank', k: 'jeeRank', w: 14 },
    { h: 'Registration ID', k: 'registrationId', w: 17 },
    { h: 'Registered At (IST)', k: 'registeredAt', w: 20 },
    { h: 'LMS Batch', k: 'lmsBatch', w: 24 }
];
ws.columns = COLS.map((c) => ({ key: c.k, width: c.w }));

ws.mergeCells(1, 1, 1, COLS.length);
put(ws.getCell(1, 1), 'BAMBOO CODER 2030 - BATCH 1 SHORTLISTED STUDENTS',
    { bold: true, size: 15, color: C.white, fill: C.band, align: 'center' });
ws.getRow(1).height = 30;

ws.mergeCells(2, 1, 2, COLS.length);
put(ws.getCell(2, 1),
    rows.length + ' students shortlisted into BAMBOOCODER_2030_C out of ' + docs.length +
    ' Batch 1 registrations  ·  generated ' + new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
    { size: 9.5, color: C.muted, fill: C.kpiBg, align: 'center' });
ws.getRow(2).height = 20;

const male = rows.filter((r) => String(r.gender).toLowerCase() === 'male').length;
ws.mergeCells(3, 1, 3, COLS.length);
put(ws.getCell(3, 1), 'Boys ' + male + '    ·    Girls ' + (rows.length - male) + '    ·    Total ' + rows.length,
    { bold: true, size: 10.5, color: C.kpiInk, fill: C.kpiBg, align: 'center' });
ws.getRow(3).height = 22;
ws.getRow(4).height = 6;

const head = ws.getRow(5);
COLS.forEach((c, i) => put(head.getCell(i + 1), c.h,
    { bold: true, size: 10, color: C.headInk, fill: C.headBg, align: 'center', wrap: true }));
head.height = 26;

const CENTER = ['sno', 'gender', 'hasLaptop', 'eapcetRank', 'jeeRank', 'residenceType'];
rows.forEach((r, i) => {
    const d = r.doc || {};
    const row = ws.getRow(6 + i);
    const zebra = i % 2 === 1 ? C.zebra : undefined;
    const v = {
        sno: i + 1,
        traineeId: r.traineeId,
        fullName: d.fullName || r.name,
        rollNumber: (r.csv && r.csv.rollNumber) || d.rollNumber || '',
        collegeEmail: d.collegeEmail || '',
        mobileNumber: d.mobileNumber || '',
        gender: d.gender || (r.gender ? r.gender[0].toUpperCase() + r.gender.slice(1) : ''),
        branch: d.branch || r.branch || '',
        residenceType: d.residenceType || (r.csv && r.csv.residenceType) || '',
        hasLaptop: d.hasLaptop || '',
        eapcetRank: d.eapcetRank || '',
        jeeRank: d.jeeRank || '',
        registrationId: d.registrationId || '',
        registeredAt: d.createdAt ? new Date(d.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) : '',
        lmsBatch: 'BAMBOOCODER_2030_C'
    };
    COLS.forEach((c, j) => {
        const isKey = c.k === 'traineeId' || c.k === 'fullName';
        put(row.getCell(j + 1), v[c.k], {
            size: 9.5,
            bold: isKey,
            fill: isKey ? C.primary : zebra,
            align: CENTER.indexOf(c.k) >= 0 ? 'center' : 'left'
        });
    });
    row.height = 18;
});
ws.autoFilter = { from: { row: 5, column: 1 }, to: { row: 5 + rows.length, column: COLS.length } };

fs.mkdirSync(OUT_DIR, { recursive: true });
await wb.xlsx.writeFile(OUT_FILE);
console.log('wrote ' + OUT_FILE);

/* --------------------------------------------------------------- stamp the DB */
if (WRITE_DB) {
    const ops = rows.filter((r) => r.doc).map((r) => ({
        updateOne: {
            filter: { _id: r.doc._id },
            update: { $set: { batch1Shortlisted: true, traineeId: r.traineeId, lmsBatch: 'BAMBOOCODER_2030_C' } }
        }
    }));
    const res = await col.bulkWrite(ops);
    const total = await col.countDocuments({ programCode: 'BMB-100', batch1Shortlisted: true });
    console.log('stamped ' + res.modifiedCount + ' modified / ' + res.matchedCount + ' matched - now ' + total + ' flagged shortlisted');
} else {
    console.log('(dry run - pass --write to stamp batch1Shortlisted in MongoDB)');
}
await client.close();
