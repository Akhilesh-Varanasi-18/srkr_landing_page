// Events shown in the "Life at SRKR with Torii" section (components/srkr/events.jsx).
//
// ORDERING
// --------
// The array below is written oldest-first because that is how the story reads
// while editing, but the export sorts it NEWEST FIRST — that is the order the
// carousel and the detail view use. Events are kept in one flat chronological
// list rather than grouped by program on purpose: the three programs ran
// *concurrently* (SkillUp through Sep–Oct, Bamboo from Oct, Moon Coder in
// late Oct), and a program-grouped list would hide that overlap. The program
// each moment belongs to is never lost — it is the `category` pill on every
// card and the kicker in the detail view. The Programs section above already
// owns the program-by-program story.
//
// HOW TO ADD OR EDIT AN EVENT
// ---------------------------
//   id                URL-safe slug, unique. Must match the image folder name.
//   title             Full event title.
//   category          The program this belongs to — shown as the card pill.
//                     One of: 'SkillUp Coder', 'Bamboo Coder', 'Moon Coder'.
//   format            How it ran ('On campus', 'Online session'…). Shown as a fact.
//   date              ISO date, YYYY-MM-DD. Formatted automatically; never
//                     parsed with Intl, so server and client always agree.
//   venue             Where it happened.
//   shortDescription  One or two sentences. Shown on the carousel card and as
//                     the lead paragraph of the detail view.
//   longDescription   Array of paragraphs: the full story.
//   highlights        Array of short bullets: what was done.
//   stats             Optional, up to 3 { value, label } tiles.
//   tags              Small keyword pills.
//   tile              Gallery tile ratio [w, h] — the NATURAL ratio of this
//                     event's photographs, so they are never cropped.
//   rows              How the gallery photos split across rows, e.g. [2, 2, 1].
//   photos            Count of gallery photos (1.webp … n.webp).
//
// IMAGES
// ------
// public/assets/images/srkr/events/<id>/
//   cover.webp       1600x900  — the carousel card and the detail hero
//   cover-760.webp    760x428  — the same cover for phones; the two are served
//                                as a srcset, which cuts the carousel (every
//                                card loads at once) from ~1.5MB to ~330KB.
//   1..n.webp                  — the gallery tiles, written at `tile`
//
// WHY `tile` AND `rows` ARE PER EVENT
// -----------------------------------
// The photographs arrive in families — 4:3 hall shots, 3:4 phone portraits,
// 16:9 lab shots, ~2:1 screen grabs. Forcing one tile ratio on all of them
// meant cropping, and cropping a 3:4 lab portrait to 16:9 keeps the ceiling
// and throws away the students. So each event declares the ratio its own
// photographs actually are and the build only ever resizes them. Anything
// marginally off-ratio is PADDED (blurred blow-up behind a photo, the
// artwork's own background behind a flat graphic) — never trimmed.
//
// `rows` then tunes the column height: the gallery sits beside a tall story
// column, and a short gallery leaves an obvious hole. In a 600px column a
// two-across tile is 220px tall at 4:3, 391px at 3:4, 165px at 16:9 and 147px
// at 2:1; a full-width row is 450 / 800 / 338 / 300. The row plans below are
// picked so each gallery lands near ~1000–1200px and the left half reads full.
//
// The cover is the one deliberate crop: the carousel card and the detail hero
// have to share a ratio or the FLIP flight between them distorts. Covers were
// chosen from frames that survive a 16:9 crop.
//
// The originals live OUTSIDE the web root, in event_photos_source/ at the repo
// root (git-ignored — ~300MB of 4K photos containing student faces).
// event_photos_source/UNUSED-PHOTOS.md lists every spare shot, per event.

const IMG = '/assets/images/srkr/events';

const gallery = (id, n) => ({
    cover: `${IMG}/${id}/cover.webp`,
    coverSmall: `${IMG}/${id}/cover-760.webp`,
    photos: Array.from({ length: n }, (_, i) => `${IMG}/${id}/${i + 1}.webp`),
});

const eventsData = [
    {
        id: 'skillup-orientation',
        title: 'SkillUp Coder Orientation',
        category: 'SkillUp Coder',
        format: 'On campus',
        date: '2026-09-10',
        venue: 'SRKR Engineering College, Bhimavaram',
        shortDescription:
            'A packed hall, a new beginning, and 1000+ registrations within a day — the session that opened the SkillUp Coder journey for the 2029 batch.',
        longDescription: [
            'The SkillUp Coder Orientation Session marked the start of a new learning journey for the 2029 batch at SRKR Engineering College — the first time the whole cohort sat together as SkillUp Coders.',
            'The session walked students through the journey ahead: how the program is structured, what the months of practice would ask of them, and how consistent coding early in a degree compounds into real technical depth by the time placements come around.',
            'The answer came within a day. SkillUp Coder 2029 passed 1000+ registrations — students were not waiting until their final year to think about being employable, they signed up at the very beginning, which is exactly when consistent practice pays the most.',
            'ToriiMinds ran the session in association with TECHNICAL HUB, and the milestone reframed the task ahead: turning a thousand sign-ups into a thousand students who actually learn, practise consistently, and come out of the program future-ready.',
        ],
        highlights: [
            'The 2029 batch introduced to the SkillUp Coder program',
            'A walkthrough of the learning roadmap and what the journey demands',
            '1000+ registrations reached within a day of the session',
            'Delivered by ToriiMinds in association with TECHNICAL HUB',
        ],
        stats: [
            { value: '1000+', label: 'Registrations' },
            { value: '2029', label: 'Batch' },
            { value: 'Day 1', label: 'Of the program' },
        ],
        tags: ['Orientation', 'SkillUp Coder', '2029 Batch', 'TECHNICAL HUB'],
        // Last gallery tile is the official "1000+ Registrations" artwork —
        // the milestone has no photograph of its own, so it is padded onto its
        // own cream background to 4:3 and closes the gallery.
        tile: [4, 3], rows: [2, 2, 2],
        ...gallery('skillup-orientation', 6),
    },
    {
        id: 'skillup-round2-assessment',
        title: 'SkillUp Coder Round 2 Assessment',
        category: 'SkillUp Coder',
        format: 'Assessment',
        date: '2026-09-21',
        venue: 'Computer labs, SRKR Engineering College',
        shortDescription:
            'The 2029 batch moved from sign-up to proof: a full round of coding, logic and problem-solving across the college computer labs.',
        longDescription: [
            'The Round 2 Assessment of SkillUp Coder 2029 took the 2029 batch into the college computer labs for a timed round of coding and problem solving.',
            'Students worked through problems that tested logical thinking and the ability to turn an idea into working code — the two things the program is built to strengthen. Lab after lab filled up, each row of machines running its own quiet contest.',
            'Assessments like this one are how the program stays honest. They turn a registration into a measurable starting point, and they give every student a concrete reading of where they stand before the real coursework begins.',
        ],
        highlights: [
            'Round 2 of the SkillUp Coder 2029 selection process',
            'Coding, logical thinking and problem solving under time',
            'Run across multiple college computer labs',
            'A measurable baseline for every student in the batch',
        ],
        stats: [
            { value: 'Round 2', label: 'Assessment' },
            { value: '2029', label: 'Batch' },
        ],
        tags: ['Assessment', 'Problem Solving', 'SkillUp Coder', '2029 Batch'],
        tile: [3, 4], rows: [2, 3],
        ...gallery('skillup-round2-assessment', 5),
    },
    {
        id: 'skillup-takeoff-ceo',
        title: 'SkillUp Coder Take-Off Session by the CEO',
        category: 'SkillUp Coder',
        format: 'Online session',
        date: '2026-10-01',
        venue: 'Online session',
        shortDescription:
            'Babji Neelam, Founder & CEO of ToriiMinds, opened the SkillUp Coder journey for the second-year students — the mindset talk before the first line of code.',
        longDescription: [
            'With the cohort selected, the SkillUp Coder 2029 journey formally began. ToriiMinds CEO Babji Neelam ran the Take-Off Session himself, welcoming the second-year students and setting the direction for everything ahead.',
            'The session was deliberately not a syllabus walkthrough. It was about the mindset the program asks for: showing up consistently, treating practice as non-negotiable, and making full use of the months of structured learning on offer.',
            'Students were then shown the machinery behind the program — the SkillUp Coder platform, the path-to-placement-ready roadmap, and the single most practical slide of the session: who their SPOC is. Each batch was given a named point of contact, escalating to Bobby Pamarthi as manager, so nobody would be stuck without knowing who to ask.',
        ],
        highlights: [
            'Take-Off Session led by Founder & CEO Babji Neelam',
            'Focus on mindset, consistency and making the most of the program',
            'Walkthrough of the SkillUp Coder platform and the placement-ready roadmap',
            'Batch-wise SPOCs introduced so every student has a named point of contact',
        ],
        stats: [
            { value: '4', label: 'Batches' },
            { value: '2nd yr', label: 'Cohort' },
            { value: 'CEO', label: 'Led the session' },
        ],
        tags: ['Take-Off', 'SkillUp Coder', 'Roadmap', 'SPOCs'],
        // Cover is the lab mid-session, not the CEO's video tile — that grab is
        // ~2:1 with a participant strip down one side and a 16:9 card crop of it
        // read as broken. He leads the gallery instead, at his own ratio.
        tile: [2, 1], rows: [2, 2, 2],
        ...gallery('skillup-takeoff-ceo', 6),
    },
    {
        id: 'skillup-cohort-takeoff',
        title: 'SkillUp Coder Cohort Take-Off',
        category: 'SkillUp Coder',
        format: 'On campus',
        date: '2026-10-06',
        venue: 'Computer labs, SRKR Engineering College',
        shortDescription:
            'Over two days all four cohorts took off — ID checks at the door, the roadmap on the projector, and the first hands-on session at the machines.',
        longDescription: [
            'A new chapter of learning, practice and growth officially began for the students of SkillUp Coder at SRKR Engineering College, in association with ToriiMinds and TECHNICAL HUB. Cohorts 3 & 4 started on 6 October and Cohorts 1 & 2 followed the next day.',
            'Each day started at the door: students were verified against their college ID cards and checked into their batch on the app before taking a seat. It is a small ritual, but it is what makes a cohort a cohort rather than a mailing list.',
            'Inside the labs, the Take-Off session covered the learning roadmap and set the expectations that carry the program — build strong technical foundations, sharpen problem solving, and above all stay consistent once the novelty wears off. Then it moved straight into hands-on coding.',
            'By the end of the second day every cohort of SkillUp Coder 2029 was in class. Four batches, one roadmap, and the whole 2029 batch finally moving at the same time.',
        ],
        highlights: [
            'Classes begin for all four SkillUp Coder cohorts, 6–7 October',
            'ID-card verification and in-app batch check-in at the door',
            'The learning roadmap walked through on the projector',
            'Straight into hands-on coding and structured practice',
        ],
        stats: [
            { value: '4', label: 'Cohorts' },
            { value: '2 days', label: '6–7 October' },
            { value: 'Day 1', label: 'Of classes' },
        ],
        tags: ['Take-Off', 'SkillUp Coder', 'All Cohorts', 'Hands-on'],
        tile: [16, 9], rows: [2, 2, 1],
        ...gallery('skillup-cohort-takeoff', 5),
    },
    {
        id: 'bamboo-orientation-campus',
        title: 'Bamboo Coder Orientation',
        category: 'Bamboo Coder',
        format: 'On campus',
        date: '2026-10-16',
        venue: 'SRKR Engineering College, Bhimavaram',
        shortDescription:
            'An auditorium packed end to end with first-year students, for the session that opened the Bamboo Coder initiative to the 2030 batch.',
        longDescription: [
            'Building a strong foundation starts with the right guidance and opportunities. ToriiMinds and TECHNICAL HUB ran the Bamboo Coder orientation at SRKR Engineering College, Bhimavaram, for the incoming 2030 batch.',
            'The hall filled end to end. The session introduced students to the Bamboo Coder initiative and its focus on technical learning and skill development, and gave them a concrete picture of what starting early actually looks like week to week.',
            'Bamboo Coder is deliberately aimed this early. The initiative is about nurturing technical skill and curiosity while there is still the most runway left, so the foundation is already in place by the time the harder coursework arrives.',
            'The belief behind it is a plain one: empowering students with the right skills today is what lets them walk into their first job as confident professionals tomorrow.',
        ],
        highlights: [
            'The Bamboo Coder initiative introduced to the 2030 batch',
            'A packed auditorium of first-year students',
            'Focus on technical learning and skill development from year one',
            'Delivered by ToriiMinds in association with TECHNICAL HUB',
        ],
        stats: [
            { value: '2030', label: 'Batch' },
            { value: '1st yr', label: 'Cohort' },
            { value: 'Full', label: 'Auditorium' },
        ],
        tags: ['Orientation', 'Bamboo Coder', '2030 Batch', 'Campus'],
        tile: [4, 3], rows: [2, 2, 2],
        ...gallery('bamboo-orientation-campus', 6),
    },
    {
        id: 'skillup-online-sessions',
        title: 'Online Sessions: LinkedIn & GitHub',
        category: 'SkillUp Coder',
        format: 'Online sessions',
        date: '2026-10-23',
        venue: 'Online sessions',
        shortDescription:
            'Two live, screen-shared workshops in one week — building a LinkedIn profile recruiters actually find, then GitHub and how Git really works underneath.',
        longDescription: [
            'As part of the SkillUp Coder program, ToriiMinds — in association with SRKR Engineering College and TECHNICAL HUB — ran two online workshops for SkillUp Coder students in the same week.',
            'The LinkedIn session on 23 October was a working session rather than a talk. Screens were shared and students followed along live: creating the account, filling out and optimising the profile, working through the profile settings, setting job preferences, and switching on the options that let recruiters find them.',
            'The GitHub session followed on 25 October. It started where every student actually starts — creating the account and adding a college email — then moved through repository management and under the hood: the working directory, the staging area, the local repository and the remote, and what each Git command really does to them.',
            'At ToriiMinds we treat career readiness as more than technical skill. A student who can solve the problem but is invisible to the people hiring has only done half the work — and a student who cannot collaborate on code has only done the other half.',
        ],
        highlights: [
            'Live, screen-shared LinkedIn profile building from account creation onwards',
            'Profile optimisation, settings and job preferences walked through',
            'GitHub account setup, repository management and how Git works internally',
            'Both sessions exclusive to SkillUp Coder students',
        ],
        stats: [
            { value: '2', label: 'Sessions' },
            { value: 'Live', label: 'Walkthroughs' },
            { value: '23–25', label: 'October' },
        ],
        tags: ['LinkedIn', 'GitHub', 'Career Readiness', 'SkillUp Coder'],
        tile: [2, 1], rows: [2, 2, 2, 1],
        ...gallery('skillup-online-sessions', 7),
    },
    {
        id: 'mooncoder-takeoff',
        title: 'Moon Coder Take-Off Session by the CEO',
        category: 'Moon Coder',
        format: 'Online session',
        date: '2026-10-26',
        venue: 'Online session',
        shortDescription:
            'Competitive coding arrives: the CEO opens Moon Coder and shows the contests, the profile tracking and the leaderboard the cohort would be climbing.',
        longDescription: [
            'The journey towards stronger problem solving took a significant step forward with the Moon Coder Take-Off Session, led by Babji Neelam, Founder & CEO of ToriiMinds.',
            'Conducted online for students of SRKR Engineering College, the session introduced the Moon Coder platform itself — the monthly coding contests, the registration flow with its contest slots, the coding-profile tracking pulled from the platforms students already use, and the leaderboard that ranks the cohort.',
            'Moon Coder is built around consistency rather than one-off brilliance. Regular challenges, visible progress and a ranking that updates as the cohort improves — this session was the beginning of a run at competitive coding for the SkillUp shortlist.',
        ],
        highlights: [
            'Take-Off Session led by Founder & CEO Babji Neelam',
            'The Moon Coder platform, contests and registration flow walked through',
            'Coding-profile tracking and performance history demonstrated',
            'The cohort leaderboard and top performers revealed live',
        ],
        stats: [
            { value: '317', label: 'On the roster' },
            { value: 'Monthly', label: 'Contests' },
            { value: 'CEO', label: 'Led the session' },
        ],
        tags: ['Moon Coder', 'Competitive Coding', 'Leaderboard', 'Contests'],
        // Only four screen grabs exist for this one, so the last two run full
        // width — the leaderboard and contest views are worth seeing large.
        tile: [2, 1], rows: [2, 1, 1],
        ...gallery('mooncoder-takeoff', 4),
    },
    {
        id: 'bamboo-onboarding',
        title: 'Bamboo Coder On-boarding Session',
        category: 'Bamboo Coder',
        format: 'On campus',
        date: '2026-10-28',
        venue: 'Computer labs, SRKR Engineering College',
        shortDescription:
            'The 2030 passouts moved from orientation into the labs — accounts created, platform walked through, and structured practice properly begun.',
        longDescription: [
            'Bamboo Coder — an initiative by ToriiMinds in association with SRKR Engineering College and TECHNICAL HUB — moved from orientation into the labs with an on-boarding session for the 2030 passouts.',
            'Designed for students graduating in 2030, the initiative gives first-years a place to develop problem-solving ability, practise coding, track their own progress and build a real foundation in programming. The on-boarding session is where that becomes concrete: students get on the platform, find their way around it, and run their first structured practice.',
            'The approach is deliberately unglamorous — structured learning and continuous improvement over a long horizon. At ToriiMinds we think that is what actually produces the skills and the confidence students need in a technology landscape that keeps moving.',
        ],
        highlights: [
            'On-boarding for the Bamboo Coder 2030 passouts',
            'Students set up on the platform and shown how to track progress',
            'Full labs across the session',
            'Structured practice begins for the first-year cohort',
        ],
        stats: [
            { value: '2030', label: 'Passouts' },
            { value: '1st yr', label: 'Cohort' },
        ],
        tags: ['On-boarding', 'Bamboo Coder', '2030 Batch', 'Hands-on'],
        tile: [16, 9], rows: [2, 2, 1],
        ...gallery('bamboo-onboarding', 5),
    },
    {
        id: 'bamboo-coding-assessment',
        title: 'Bamboo Coder Coding Assessment',
        category: 'Bamboo Coder',
        format: 'Assessment',
        date: '2026-11-24',
        venue: 'SRKR CITI labs, SRKR Engineering College',
        shortDescription:
            'Weeks of practice met their first real test: the 2030 batch sat a full coding assessment across the SRKR CITI labs.',
        longDescription: [
            'As part of the Bamboo Coder program at SRKR Engineering College, students sat a coding assessment that put their programming knowledge into practice and tested their problem-solving ability under exam conditions.',
            'The SRKR CITI labs ran full, row after row of first-years working through problems on their own. For a cohort that had only started a few weeks earlier, it was the first honest measure of how far consistent practice had actually taken them.',
            'Every assessment is an opportunity to learn, improve and grow in confidence. At ToriiMinds we encourage students to treat them that way — as the point where consistent practice turns into demonstrated technical skill.',
        ],
        highlights: [
            'Coding assessment for the Bamboo Coder cohort',
            'Programming knowledge and problem solving tested under exam conditions',
            'Held across the SRKR CITI computer labs',
            'The first full measure of the 2030 batch\'s progress',
        ],
        stats: [
            { value: '2030', label: 'Batch' },
            { value: 'Labs', label: 'SRKR CITI' },
        ],
        tags: ['Assessment', 'Bamboo Coder', 'Problem Solving', '2030 Batch'],
        tile: [16, 9], rows: [2, 2, 1],
        ...gallery('bamboo-coding-assessment', 5),
    },
];

// Always newest first, whatever order the entries above are written in.
export default [...eventsData].sort((a, b) => b.date.localeCompare(a.date));
