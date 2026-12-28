import { NextResponse } from 'next/server';
import { getRegistrationsCollection } from '../../../../../lib/mongodb';
import { isAuthenticated } from '../../../../../lib/dashboard-auth';
import { eligibleRoster } from '../../../../../lib/registration-eligibility';
import { PROGRAM_BY_KEY, REGISTRATION_PROGRAMS } from '../../../../../lib/registration-schema';
import {
    resolveRange,
    rangeMatch,
    fillDailySeries,
    startOfISTDay,
    IST_TZ
} from '../../../../../lib/analytics-range';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const RECENT_LIMIT = 100;

// Moon Coder is the roster-gated intake whose uptake (registered vs eligible, per
// SkillUp batch) and academics (CGPA, backlogs) the dashboard tracks.
const MOON = PROGRAM_BY_KEY.mooncoder;

// Drive Ready is the technology-choice intake: every row carries exactly one of
// the five technologies, which is the figure the whole program is planned around
// (how many seats each track needs).
const DRIVE = PROGRAM_BY_KEY.driveready;

// Programs that have run more than one intake. Only their rows carry
// `intakeLabel`, and only they get an intake breakdown / filter.
const INTAKE_CODES = REGISTRATION_PROGRAMS.filter((p) => p.intakeLabel).map((p) => p.code);
// The first intake predates the field, so "no label" means the first batch.
const FIRST_INTAKE = 'Batch 1';
const intakeExpr = { $ifNull: ['$intakeLabel', FIRST_INTAKE] };
/** ?intake=Batch%202 → the match clause that scopes every figure to it. */
const intakeMatch = (intake) =>
    !intake ? {} : intake === FIRST_INTAKE ? { intakeLabel: { $exists: false } } : { intakeLabel: intake };

// CGPA bands: [0,6) [6,7) [7,8) [8,9) [9,10]. The last boundary is nudged past 10
// so a perfect 10.00 lands in the top band instead of the overflow bucket.
const CGPA_BOUNDARIES = [0, 6, 7, 8, 9, 10.01];
const CGPA_BAND_LABELS = ['< 6', '6 – 7', '7 – 8', '8 – 9', '9 – 10'];

export async function GET(request) {
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const range = resolveRange(request.nextUrl.searchParams.get('range'));
    // ?program=<key> scopes every figure to one intake; anything else is all programs.
    const program = PROGRAM_BY_KEY[request.nextUrl.searchParams.get('program')] || null;

    // Passout years to hide from the dashboard (charts + KPIs). Empty = show all.
    // (3rd years / 2028 are registering again, so nothing is hidden currently.)
    const HIDDEN_PASSOUT_YEARS = [];
    // ?intake=<label> narrows further, for a program that has run more than one.
    const intake = (request.nextUrl.searchParams.get('intake') || '').trim();
    const excludeHidden = {
        passoutYear: { $nin: HIDDEN_PASSOUT_YEARS },
        ...(program ? { programCode: program.code } : {}),
        ...intakeMatch(intake)
    };
    const match = { ...rangeMatch(range), ...excludeHidden };
    // Same scope minus the intake clause — what the intake tab counts are built on.
    const matchNoIntake = {
        ...rangeMatch(range),
        passoutYear: { $nin: HIDDEN_PASSOUT_YEARS },
        ...(program ? { programCode: program.code } : {})
    };
    const now = new Date();

    let collection;
    try {
        collection = await getRegistrationsCollection();
    } catch (error) {
        console.error('[stats] database connection failed:', error);
        return NextResponse.json({ success: false, message: 'Database unreachable.' }, { status: 503 });
    }

    try {
        // Everything inside the selected range in one aggregation, issued together
        // with the absolute counts below so the whole payload costs a single
        // wall-clock round trip to the database.
        const facetQuery = collection
            .aggregate([
                { $match: match },
                {
                    $facet: {
                        total: [{ $count: 'n' }],
                        byGender: [{ $group: { _id: '$gender', n: { $sum: 1 } } }],
                        byBranch: [{ $group: { _id: '$branch', n: { $sum: 1 } } }, { $sort: { n: -1 } }],
                        byResidence: [{ $group: { _id: '$residenceType', n: { $sum: 1 } } }],
                        byLaptop: [{ $group: { _id: '$hasLaptop', n: { $sum: 1 } } }],
                        // CRT enrolment split retired — replaced by admission-basis below.
                        // byCrtFee: [{ $group: { _id: '$paidCrtFee', n: { $sum: 1 } } }],
                        // Admission basis (1st-year intake, historical): "Rank-based" if
                        // either entrance rank was provided, else "Management". The form no
                        // longer collects ranks, so this only ever counts the 2030 rows.
                        byAdmission: [
                            { $match: { eapcetRank: { $exists: true } } },
                            {
                                $group: {
                                    _id: {
                                        $cond: [
                                            {
                                                $and: [
                                                    { $eq: [{ $ifNull: ['$eapcetRank', ''] }, ''] },
                                                    { $eq: [{ $ifNull: ['$jeeRank', ''] }, ''] }
                                                ]
                                            },
                                            'Management',
                                            'Rank-based'
                                        ]
                                    },
                                    n: { $sum: 1 }
                                }
                            }
                        ],
                        // Moon Coder academics — only rows that carry the numeric fields.
                        byCgpaBand: [
                            { $match: { cgpa: { $type: 'number' } } },
                            {
                                $bucket: {
                                    groupBy: '$cgpa',
                                    boundaries: CGPA_BOUNDARIES,
                                    default: 'other',
                                    output: { n: { $sum: 1 } }
                                }
                            }
                        ],
                        byBacklogs: [
                            { $match: { activeBacklogs: { $type: 'number' } } },
                            { $group: { _id: { $min: ['$activeBacklogs', 3] }, n: { $sum: 1 } } }
                        ],
                        academics: [
                            { $match: { cgpa: { $type: 'number' }, activeBacklogs: { $type: 'number' } } },
                            {
                                $group: {
                                    _id: null,
                                    n: { $sum: 1 },
                                    avgCgpa: { $avg: '$cgpa' },
                                    clear: { $sum: { $cond: [{ $eq: ['$activeBacklogs', 0] }, 1, 0] } },
                                    edited: { $sum: { $cond: [{ $gt: [{ $size: { $ifNull: ['$prefill.editedFields', []] } }, 0] }, 1, 0] } }
                                }
                            }
                        ],
                        // Moon Coder uptake per SkillUp batch (the batch is copied from the
                        // roster at registration time).
                        moonByBatch: [
                            { $match: { programCode: MOON.code } },
                            { $group: { _id: { $ifNull: ['$batch', 'Unknown'] }, n: { $sum: 1 } } }
                        ],
                        // Class time slot choices, overall and per SkillUp batch.
                        byTimeSlot: [
                            { $match: { timeSlot: { $type: 'string' } } },
                            { $group: { _id: '$timeSlot', n: { $sum: 1 } } }
                        ],
                        slotByBatch: [
                            { $match: { programCode: MOON.code, timeSlot: { $type: 'string' } } },
                            { $group: { _id: { batch: { $ifNull: ['$batch', 'Unknown'] }, slot: '$timeSlot' }, n: { $sum: 1 } } }
                        ],
                        // Drive Ready technology choice. Matched on the field EXISTING
                        // rather than on the program code so the figures stay right if a
                        // second intake ever offers the same choice.
                        byTechnology: [
                            { $match: { technology: { $type: 'string' } } },
                            { $group: { _id: '$technology', n: { $sum: 1 } } }
                        ],
                        technologyByBranch: [
                            { $match: { technology: { $type: 'string' } } },
                            { $group: { _id: { branch: '$branch', technology: '$technology' }, n: { $sum: 1 } } }
                        ],
                        technologyByGender: [
                            { $match: { technology: { $type: 'string' } } },
                            { $group: { _id: { technology: '$technology', gender: '$gender' }, n: { $sum: 1 } } }
                        ],
                        // How many Drive Ready rows actually carry the optional academic
                        // numbers. Counted separately from `academics` above because for
                        // this intake a missing CGPA is normal, not a data fault — the
                        // panel reports coverage so nobody reads an average off 3 rows.
                        driveAcademics: [
                            { $match: { programCode: DRIVE.code } },
                            {
                                $group: {
                                    _id: null,
                                    n: { $sum: 1 },
                                    withCgpa: { $sum: { $cond: [{ $isNumber: '$cgpa' }, 1, 0] } },
                                    withBacklogs: { $sum: { $cond: [{ $isNumber: '$activeBacklogs' }, 1, 0] } }
                                }
                            }
                        ],
                        laptopByProgram: [
                            { $group: { _id: { program: '$programName', laptop: '$hasLaptop' }, n: { $sum: 1 } } }
                        ],
                        byProgram: [
                            {
                                $group: {
                                    _id: { name: '$programName', year: '$passoutYear', label: '$yearLabel' },
                                    n: { $sum: 1 }
                                }
                            }
                        ],
                        branchByYear: [
                            { $group: { _id: { branch: '$branch', year: '$passoutYear' }, n: { $sum: 1 } } }
                        ],
                        byDay: [
                            {
                                $group: {
                                    _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt', timezone: IST_TZ } },
                                    n: { $sum: 1 }
                                }
                            },
                            { $sort: { _id: 1 } }
                        ],
                        recent: [
                            { $sort: { createdAt: -1 } },
                            { $limit: RECENT_LIMIT },
                            {
                                $project: {
                                    _id: 0,
                                    registrationId: 1,
                                    fullName: 1,
                                    rollNumber: 1,
                                    collegeEmail: 1,
                                    mobileNumber: 1,
                                    branch: 1,
                                    gender: 1,
                                    residenceType: 1,
                                    hasLaptop: 1,
                                    passoutYear: 1,
                                    cgpa: 1,
                                    activeBacklogs: 1,
                                    batch: 1,
                                    timeSlot: 1,
                                    technology: 1,
                                    programName: 1,
                                    createdAt: 1
                                }
                            }
                        ]
                    }
                }
            ])
            .toArray();

        // Absolute KPIs — always the true totals, independent of the filter, so the
        // momentum numbers don't shift when you change the chart range. The Moon
        // Coder eligible count comes from the roster, which is the eligibility list.
        const todayStart = startOfISTDay(now);
        const weekStart = new Date(todayStart.getTime() - 6 * 24 * 60 * 60 * 1000);
        const [[facet], allTotal, todayCount, weekCount, moonTotal, driveTotal, roster, perProgram, byIntake] = await Promise.all([
            facetQuery,
            collection.countDocuments({ ...excludeHidden }),
            collection.countDocuments({ createdAt: { $gte: todayStart }, ...excludeHidden }),
            collection.countDocuments({ createdAt: { $gte: weekStart }, ...excludeHidden }),
            collection.countDocuments({ programCode: MOON.code }),
            collection.countDocuments({ programCode: DRIVE.code }),
            eligibleRoster().catch((error) => {
                console.error('[stats] roster unavailable:', error);
                return [];
            }),
            // All-time count per program, unfiltered — the program selector's badges.
            collection.aggregate([{ $group: { _id: '$programCode', n: { $sum: 1 } } }]).toArray(),
            // Batch 1 vs Batch 2 for programs that have run more than one intake.
            // Deliberately NOT scoped by the intake filter — these counts label the
            // intake tabs, so they must keep their totals once a tab is selected.
            collection
                .aggregate([
                    { $match: { ...matchNoIntake, programCode: { $in: INTAKE_CODES } } },
                    { $group: { _id: { program: '$programName', intake: intakeExpr }, n: { $sum: 1 } } },
                    { $sort: { '_id.intake': 1 } }
                ])
                .toArray()
        ]);
        const perProgramCount = new Map(perProgram.map((r) => [r._id, r.n]));
        const programs = REGISTRATION_PROGRAMS.map((p) => ({
            key: p.key,
            name: p.programName,
            code: p.code,
            open: p.open,
            passoutYear: p.passoutYear,
            yearLabel: p.yearLabel,
            badge: p.badge,
            total: perProgramCount.get(p.code) || 0
        }));

        const total = facet.total[0]?.n || 0;

        // Build a gap-free daily series. For "all", anchor the start on the first
        // registration so the curve doesn't begin at an arbitrary date.
        const dayCounts = new Map(facet.byDay.map((d) => [d._id, d.n]));
        const seriesStart = range.start
            ? range.start
            : facet.byDay.length
              ? new Date(`${facet.byDay[0]._id}T00:00:00.000Z`)
              : todayStart;
        const timeSeries = fillDailySeries(dayCounts, seriesStart, now);

        const clean = (rows) => rows.filter((r) => r._id != null);

        // Reshape laptop×program into one row per program: { program, short, Yes, No }
        // for the grouped-bar chart, ordered foundation → core → industry → Moon.
        const PROGRAM_ORDER = ['Bamboo Coder', 'SkillUp Coder', 'AI Ready Engineers', 'Drive Ready Program', 'Moon Coder'];
        const PROGRAM_SHORT = {
            'Bamboo Coder': 'Bamboo',
            'SkillUp Coder': 'SkillUp',
            'AI Ready Engineers': 'AI Ready',
            'Drive Ready Program': 'Drive Ready',
            'Moon Coder': 'Moon'
        };
        const lbpMap = new Map();
        facet.laptopByProgram.forEach((r) => {
            const prog = r._id?.program;
            const lap = r._id?.laptop;
            if (!prog) return;
            if (!lbpMap.has(prog)) lbpMap.set(prog, { program: prog, short: PROGRAM_SHORT[prog] || prog, Yes: 0, No: 0 });
            if (lap === 'Yes' || lap === 'No') lbpMap.get(prog)[lap] += r.n;
        });
        const laptopByProgram = [
            ...PROGRAM_ORDER.filter((p) => lbpMap.has(p)).map((p) => lbpMap.get(p)),
            ...[...lbpMap.keys()].filter((p) => !PROGRAM_ORDER.includes(p)).map((p) => lbpMap.get(p))
        ];

        // CGPA bands in fixed order (the $bucket _id is the band's lower bound).
        const bandCounts = new Map(facet.byCgpaBand.map((r) => [r._id, r.n]));
        const byCgpaBand = CGPA_BAND_LABELS.map((name, i) => ({ name, value: bandCounts.get(CGPA_BOUNDARIES[i]) || 0 }));

        const BACKLOG_LABELS = { 0: 'None', 1: '1', 2: '2', 3: '3+' };
        const backlogCounts = new Map(facet.byBacklogs.map((r) => [r._id, r.n]));
        const byBacklogs = [0, 1, 2, 3].map((k) => ({ name: BACKLOG_LABELS[k], value: backlogCounts.get(k) || 0 }));

        const academicsRow = facet.academics[0] || null;
        const academics = {
            count: academicsRow?.n || 0,
            avgCgpa: academicsRow?.avgCgpa != null ? Math.round(academicsRow.avgCgpa * 100) / 100 : null,
            clearCount: academicsRow?.clear || 0,
            editedCount: academicsRow?.edited || 0
        };

        // Uptake per batch: eligible from the roster, registered from the range facet
        // (so the range filter shows "how many signed up this week" per batch), plus
        // the all-time registered count for the headline.
        const eligibleByBatch = new Map();
        roster.forEach((row) => {
            const key = row.batch || 'Unknown';
            eligibleByBatch.set(key, (eligibleByBatch.get(key) || 0) + 1);
        });
        const registeredByBatch = new Map(facet.moonByBatch.map((r) => [r._id, r.n]));
        const batchKeys = [...new Set([...eligibleByBatch.keys(), ...registeredByBatch.keys()])].sort((a, b) =>
            a.localeCompare(b, undefined, { numeric: true })
        );
        // Class time slots: catalogue order first, then any label no longer offered
        // (so older rows still count), overall and per batch.
        const slotLabels = (MOON.timeSlots || []).map((s) => s.label);
        const slotCounts = new Map(clean(facet.byTimeSlot).map((r) => [r._id, r.n]));
        const allSlotLabels = [...slotLabels, ...[...slotCounts.keys()].filter((l) => !slotLabels.includes(l))];
        const byTimeSlot = allSlotLabels.map((name) => ({ name, value: slotCounts.get(name) || 0 }));
        const slotByBatch = batchKeys.map((batch) => {
            const row = { batch };
            allSlotLabels.forEach((label) => { row[label] = 0; });
            return row;
        });
        const slotRowByBatch = new Map(slotByBatch.map((row) => [row.batch, row]));
        facet.slotByBatch.forEach((r) => {
            const row = slotRowByBatch.get(r._id?.batch || 'Unknown');
            if (row && r._id?.slot) row[r._id.slot] = (row[r._id.slot] || 0) + r.n;
        });

        // Drive Ready: the technology split in CATALOGUE order (so an untaken
        // technology still shows as a real zero rather than vanishing), plus any
        // label no longer on offer so historical rows keep counting.
        const techLabels = (DRIVE.technologies || []).map((t) => t.label);
        const techCounts = new Map(clean(facet.byTechnology).map((r) => [r._id, r.n]));
        const allTechLabels = [...techLabels, ...[...techCounts.keys()].filter((l) => !techLabels.includes(l))];
        const byTechnology = allTechLabels.map((name) => ({ name, value: techCounts.get(name) || 0 }));

        // Technology x branch, one row per branch, every technology a key — the
        // shape the stacked bar wants. Branches ordered by total size.
        const techBranchRows = new Map();
        facet.technologyByBranch.forEach((r) => {
            const branch = r._id?.branch;
            const techName = r._id?.technology;
            if (!branch || !techName) return;
            if (!techBranchRows.has(branch)) {
                techBranchRows.set(branch, { name: branch, ...Object.fromEntries(allTechLabels.map((l) => [l, 0])) });
            }
            techBranchRows.get(branch)[techName] = (techBranchRows.get(branch)[techName] || 0) + r.n;
        });
        const technologyByBranch = [...techBranchRows.values()].sort(
            (a, b) => allTechLabels.reduce((s, l) => s + (b[l] || 0), 0) - allTechLabels.reduce((s, l) => s + (a[l] || 0), 0)
        );

        // Technology x gender, same shape, one row per technology.
        const techGenderRows = allTechLabels.map((name) => ({ name, Male: 0, Female: 0 }));
        const techGenderByName = new Map(techGenderRows.map((r) => [r.name, r]));
        facet.technologyByGender.forEach((r) => {
            const row = techGenderByName.get(r._id?.technology);
            if (row && (r._id?.gender === 'Male' || r._id?.gender === 'Female')) row[r._id.gender] += r.n;
        });

        const driveRow = facet.driveAcademics[0] || null;
        const driveReady = {
            programName: DRIVE.programName,
            open: DRIVE.open,
            registered: driveTotal,
            registeredInRange: byTechnology.reduce((s, t) => s + t.value, 0),
            technologies: allTechLabels,
            byTechnology,
            technologyByBranch,
            technologyByGender: techGenderRows,
            // CGPA and backlogs are OPTIONAL on this intake, so the panel states
            // how many rows actually answered. Without this an average computed
            // from a handful of replies would read as the cohort's average.
            inRange: driveRow?.n || 0,
            withCgpa: driveRow?.withCgpa || 0,
            withBacklogs: driveRow?.withBacklogs || 0
        };

        const moonCoder = {
            programName: MOON.programName,
            open: MOON.open,
            eligible: roster.length,
            registered: moonTotal,
            registeredInRange: facet.moonByBatch.reduce((s, r) => s + r.n, 0),
            timeSlots: allSlotLabels,
            byBatch: batchKeys.map((batch) => ({
                batch,
                eligible: eligibleByBatch.get(batch) || 0,
                registered: registeredByBatch.get(batch) || 0
            }))
        };

        return NextResponse.json({
            success: true,
            range: range.key,
            program: program ? program.key : 'all',
            intake: intake || 'all',
            // Which intakes exist at all, so the UI can show the filter only for a
            // program that has run more than one.
            intakes: byIntake
                .filter((r) => r._id?.intake)
                .map((r) => ({ program: r._id.program, intake: r._id.intake, value: r.n })),
            programs,
            grandTotal: perProgram.reduce((n, r) => n + r.n, 0),
            generatedAt: now.toISOString(),
            kpis: { total, allTotal, todayCount, weekCount },
            byGender: clean(facet.byGender).map((r) => ({ name: r._id, value: r.n })),
            byBranch: clean(facet.byBranch).map((r) => ({ name: r._id, value: r.n })),
            byResidence: clean(facet.byResidence).map((r) => ({ name: r._id, value: r.n })),
            byLaptop: clean(facet.byLaptop).map((r) => ({ name: r._id, value: r.n })),
            byAdmission: clean(facet.byAdmission).map((r) => ({ name: r._id, value: r.n })),
            byIntake: byIntake
                .filter((r) => r._id?.intake)
                .map((r) => ({ name: r._id.intake, value: r.n })),
            byCgpaBand,
            byBacklogs,
            academics,
            byTimeSlot,
            slotByBatch,
            moonCoder,
            byTechnology,
            driveReady,
            byProgram: facet.byProgram
                .filter((r) => r._id?.name)
                .map((r) => ({ name: r._id.name, year: r._id.year, label: r._id.label, value: r.n })),
            laptopByProgram,
            branchByYear: facet.branchByYear
                .filter((r) => r._id?.branch)
                .map((r) => ({ branch: r._id.branch, year: r._id.year, value: r.n })),
            timeSeries,
            recent: facet.recent
        });
    } catch (error) {
        console.error('[stats] aggregation failed:', error);
        return NextResponse.json({ success: false, message: 'Failed to compute analytics.' }, { status: 500 });
    }
}
