// College Scorecard（美国教育部公开数据）→ data/school-facts.js
//
// 用法：
//   node scripts/scorecard.mjs fetch   # 拉取原始数据到 .cache/scorecard（可断点续传）
//   node scripts/scorecard.mjs build   # 把缓存数据匹配到 UNI_MASTER，生成 data/school-facts.js
//
// API key：环境变量 SCORECARD_API_KEY（免费申请：https://api.data.gov/signup/），
// 未设置时使用 DEMO_KEY（每小时仅 10 次请求，脚本会在额度用尽时停下，稍后重跑即可续传）。
import fs from "node:fs";
import path from "node:path";

const CACHE = ".cache/scorecard";
const API = "https://api.data.gov/ed/collegescorecard/v1/schools";
const KEY = process.env.SCORECARD_API_KEY || "DEMO_KEY";

const FIELDS = [
    "id", "school.name", "school.alias", "school.state", "school.city", "school.locale", "school.ownership",
    "latest.admissions.admission_rate.overall",
    "latest.admissions.sat_scores.25th_percentile.critical_reading",
    "latest.admissions.sat_scores.75th_percentile.critical_reading",
    "latest.admissions.sat_scores.25th_percentile.math",
    "latest.admissions.sat_scores.75th_percentile.math",
    "latest.admissions.act_scores.25th_percentile.cumulative",
    "latest.admissions.act_scores.75th_percentile.cumulative",
    "latest.admissions.test_requirements",
    "latest.student.size",
    "latest.student.demographics.race_ethnicity.non_resident_alien",
    "latest.cost.attendance.academic_year",
    "latest.cost.tuition.in_state",
    "latest.cost.tuition.out_of_state",
    "latest.earnings.10_yrs_after_entry.median",
    "latest.completion.consumer_rate",
    "latest.student.retention_rate.four_year.full_time",
];

// 与美国主要院校名单匹配所用的筛选条件（授予研究生学位、公立/私立非营利、在校生 ≥ 900）
const STATES = "MA,NJ,CT,CA,PA,NC,IL,MD,NY,NH,RI,TX,TN,MO,IN,GA,DC,MI,VA,FL,WI,OH,WA,LA,MN,SC,CO,DE,NE,IA,AL,AZ,UT";
const LIST_QUERY = `school.degrees_awarded.highest=4&school.ownership=1,2&latest.student.size__range=900..&school.state=${STATES}&per_page=100&sort=id`;

// Scorecard 官方名称与本站英文名不一致的院校
const NAME_OVERRIDES = {
    tamu: "Texas A & M University-College Station",
    uw: "University of Washington-Seattle Campus",
    wm: "William & Mary",
    psu: "Pennsylvania State University-Main Campus",
    purdue: "Purdue University-Main Campus",
    pitt: "University of Pittsburgh-Pittsburgh Campus",
    utaustin: "The University of Texas at Austin",
    uthscsa: "The University of Texas Health Science Center at San Antonio",
    rutgers: "Rutgers University-New Brunswick",
    umich: "University of Michigan-Ann Arbor",
    uiuc: "University of Illinois Urbana-Champaign",
    umn: "University of Minnesota-Twin Cities",
    stonybrook: "Stony Brook University",
    buffalo: "University at Buffalo",
    binghamton: "Binghamton University",
    iu: "Indiana University-Bloomington",
    colorado: "University of Colorado Boulder",
    mizzou: "University of Missouri-Columbia",
    uic: "University of Illinois Chicago",
};

// 对国际学生"录取不考虑经济需求"（need-blind）的院校。人工整理自各校官网公开政策，政策可能调整，页面会提示以官网为准。
const NEED_BLIND_INTL = ["harvard", "yale", "princeton", "mit", "dartmouth", "brown"];

async function getJson(url) {
    const res = await fetch(url);
    const remaining = Number(res.headers.get("x-ratelimit-remaining"));
    if (res.status === 429) return { rateLimited: true };
    if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
    return { json: await res.json(), remaining };
}

async function fetchAll() {
    fs.mkdirSync(CACHE, { recursive: true });
    const fields = FIELDS.join(",");
    let page = 0, total = Infinity;
    while (page * 100 < total) {
        const file = path.join(CACHE, `p${page}.json`);
        if (fs.existsSync(file)) {
            const cached = JSON.parse(fs.readFileSync(file, "utf8"));
            total = cached.metadata.total;
            page++;
            continue;
        }
        const r = await getJson(`${API}?api_key=${KEY}&${LIST_QUERY}&fields=${fields}&page=${page}`);
        if (r.rateLimited) {
            console.log(`API 额度已用尽，已缓存到第 ${page - 1} 页。稍后重新运行即可续传。`);
            return;
        }
        fs.writeFileSync(file, JSON.stringify(r.json));
        total = r.json.metadata.total;
        console.log(`page ${page} / ${Math.ceil(total / 100) - 1}（剩余额度 ${r.remaining}）`);
        page++;
    }
    console.log("全部页面已缓存。");
}

function loadUniMaster() {
    const src = fs.readFileSync("data/rankings.js", "utf8");
    const s = src.indexOf("const UNI_MASTER");
    const e = src.indexOf("};", s) + 2;
    return new Function(`${src.slice(s, e)}; return UNI_MASTER;`)();
}

const norm = x => (x || "").toLowerCase().replace(/^the /, "").replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
const round = (x, d = 0) => (x == null ? null : Math.round(x * 10 ** d) / 10 ** d);

function build() {
    const rows = [];
    for (const f of fs.readdirSync(CACHE).filter(f => f.endsWith(".json"))) {
        rows.push(...JSON.parse(fs.readFileSync(path.join(CACHE, f), "utf8")).results);
    }
    const U = loadUniMaster();
    const facts = {};
    const missing = [];

    for (const [uid, u] of Object.entries(U)) {
        const st = u.state === "D.C." ? "DC" : u.state;
        const inState = rows.filter(r => r["school.state"] === st);
        const wanted = norm(NAME_OVERRIDES[uid] || u.fullEn);
        const m = inState.find(r => norm(r["school.name"]) === wanted)
            // 官方全称更长时（如 "Columbia University in the City of New York"），取以本站名称开头的最短名称
            || inState.filter(r => norm(r["school.name"]).startsWith(wanted))
                .sort((a, b) => a["school.name"].length - b["school.name"].length)[0]
            || inState.find(r => (r["school.alias"] || "").split(",").map(a => a.trim().toLowerCase()).includes((u.shortEn || "").toLowerCase()) && norm(r["school.name"]).includes(norm(u.fullEn).slice(0, 12)));
        if (!m) { missing.push(uid); continue; }

        const g = k => m[k];
        const satLo = g("latest.admissions.sat_scores.25th_percentile.critical_reading") != null && g("latest.admissions.sat_scores.25th_percentile.math") != null
            ? g("latest.admissions.sat_scores.25th_percentile.critical_reading") + g("latest.admissions.sat_scores.25th_percentile.math") : null;
        const satHi = g("latest.admissions.sat_scores.75th_percentile.critical_reading") != null && g("latest.admissions.sat_scores.75th_percentile.math") != null
            ? g("latest.admissions.sat_scores.75th_percentile.critical_reading") + g("latest.admissions.sat_scores.75th_percentile.math") : null;

        // 公立大学公布的总费用按州内学费计算；国际学生需支付州外学费，这里换算成国际生口径
        const coa = g("latest.cost.attendance.academic_year");
        const tIn = g("latest.cost.tuition.in_state");
        const tOut = g("latest.cost.tuition.out_of_state");
        const isPublic = g("school.ownership") === 1;
        let intlCost = coa;
        if (coa != null && isPublic && tIn != null && tOut != null) intlCost = coa - tIn + tOut;

        facts[uid] = {
            unitid: g("id"),
            cost: round(intlCost),
            costEstimated: Boolean(isPublic && tIn != null && tOut != null),
            tuition: tOut,
            admit: round(g("latest.admissions.admission_rate.overall"), 4),
            sat: satLo && satHi ? [satLo, satHi] : null,
            act: g("latest.admissions.act_scores.25th_percentile.cumulative") != null
                ? [g("latest.admissions.act_scores.25th_percentile.cumulative"), g("latest.admissions.act_scores.75th_percentile.cumulative")] : null,
            test: g("latest.admissions.test_requirements"),
            size: g("latest.student.size"),
            intl: round(g("latest.student.demographics.race_ethnicity.non_resident_alien"), 4),
            earn: g("latest.earnings.10_yrs_after_entry.median"),
            grad: round(g("latest.completion.consumer_rate"), 4),
            retain: round(g("latest.student.retention_rate.four_year.full_time"), 4),
            locale: g("school.locale"),
            needBlind: NEED_BLIND_INTL.includes(uid),
        };
    }
    for (const uid of NEED_BLIND_INTL) if (!facts[uid]) facts[uid] = { needBlind: true };

    fs.mkdirSync("data", { recursive: true });
    const meta = { source: "U.S. Department of Education · College Scorecard", generated: new Date().toISOString().slice(0, 10) };
    fs.writeFileSync("data/school-facts.js",
        `// 由 scripts/scorecard.mjs 生成，请勿手动编辑\n` +
        `window.SCHOOL_FACTS_META = ${JSON.stringify(meta)};\n` +
        `window.SCHOOL_FACTS = ${JSON.stringify(facts)};\n`);
    console.log(`matched ${Object.keys(facts).length} / ${Object.keys(U).length}`);
    if (missing.length) console.log(`unmatched: ${missing.join(", ")}`);
}

const cmd = process.argv[2];
if (cmd === "fetch") await fetchAll();
else if (cmd === "build") build();
else console.log("usage: node scripts/scorecard.mjs fetch|build");
