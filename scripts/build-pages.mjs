// 生成每所学校的独立静态页面（school/<uid>.html）以及 sitemap.xml / robots.txt
// 目的：可被搜索引擎收录、可单独分享（微信 / 升学顾问），无需运行 JS 即可阅读核心信息。
//
// 用法：node scripts/build-pages.mjs
import fs from "node:fs";

const SITE = "https://usa.leohou.org";

function loadData() {
    const src = fs.readFileSync("data/rankings.js", "utf8");
    const data = new Function(`${src}; return { UNI_MASTER, RANKING_BOARDS, STATE_NAMES };`)();
    const factsSrc = fs.readFileSync("data/school-facts.js", "utf8");
    const window = {};
    new Function("window", factsSrc)(window);
    return { ...data, FACTS: window.SCHOOL_FACTS || {}, META: window.SCHOOL_FACTS_META || {} };
}

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => (n == null ? "—" : `$${Math.round(n).toLocaleString("en-US")}`);
const pct = (x, d = 1) => (x == null ? "—" : `${(x * 100).toFixed(d)}%`);
const TEST_POLICY = { 1: "要求提交", 2: "建议提交", 3: "不看标化", 4: "未知", 5: "可选提交（Test-optional）" };
const localeLabel = c => (c ? { 1: "大城市", 2: "郊区", 3: "小镇", 4: "乡村" }[Math.floor(c / 10)] || "—" : "—");

function rankingsFor(uid, boards) {
    return Object.values(boards).map(b => {
        const it = b.items.find(i => i.uid === uid);
        return it ? { board: b, rank: it.rank, prev: it.prev } : null;
    }).filter(Boolean);
}

function pageHtml(uid, d) {
    const u = d.UNI_MASTER[uid];
    const f = d.FACTS[uid] || {};
    const ranks = rankingsFor(uid, d.RANKING_BOARDS);
    const national = ranks.find(r => r.board.key === "national");
    const stateCn = d.STATE_NAMES[u.state] || u.state;
    const url = `${SITE}/school/${uid}.html`;

    const descParts = [
        national ? `2027 U.S. News 综合大学排名第 ${national.rank}` : null,
        f.admit != null ? `录取率 ${pct(f.admit)}` : null,
        f.cost != null ? `每年总费用约 ${money(f.cost)}` : null,
        f.intl != null ? `国际生占比 ${pct(f.intl)}` : null,
    ].filter(Boolean);
    const description = `${u.nameCn}（${u.fullEn}）位于${stateCn} ${u.city}，${u.type}。${descParts.join("，")}。查看各专业排名、SAT 区间与留学生数据。`;

    const rankRows = ranks.map(r => {
        const diff = r.prev - r.rank;
        const trend = diff > 0 ? `<span class="text-emerald-600 font-semibold">▲ ${diff}</span>` : diff < 0 ? `<span class="text-rose-600 font-semibold">▼ ${-diff}</span>` : `<span class="text-slate-400">持平</span>`;
        return `
            <a href="../#${r.board.key}?q=${encodeURIComponent(u.shortEn)}" class="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 bg-white hover:border-blue-400 transition">
                <div class="flex items-center gap-3 min-w-0">
                    <span class="text-lg">${r.board.icon}</span>
                    <div class="min-w-0">
                        <div class="text-sm font-bold text-slate-900">${esc(r.board.label)}</div>
                        <div class="text-[11px] text-slate-400 truncate">${esc(r.board.labelEn)}</div>
                    </div>
                </div>
                <div class="text-right shrink-0 tabular-nums">
                    <div class="text-lg font-extrabold text-slate-900">#${r.rank}</div>
                    <div class="text-[11px]">${trend} <span class="text-slate-400">（上年 ${r.prev}）</span></div>
                </div>
            </a>`;
    }).join("");

    const cell = (label, value, sub = "") => `
            <div class="p-3.5 rounded-xl bg-white border border-slate-200">
                <div class="text-xs text-slate-500">${label}</div>
                <div class="text-lg font-bold text-slate-900 tabular-nums mt-0.5">${value}</div>
                ${sub ? `<div class="text-[11px] text-slate-400 mt-0.5">${sub}</div>` : ""}
            </div>`;

    const factsHtml = f.unitid ? `
        <section class="space-y-3">
            <h2 class="text-base font-bold text-slate-900">留学生关心的数据</h2>
            ${f.needBlind ? `<div class="p-3 rounded-xl bg-sky-50 border border-sky-200 text-sm text-sky-800 leading-relaxed"><strong>对国际生 Need-blind：</strong>录取时不考虑家庭经济状况，并满足录取学生的全部经济需求（政策可能调整，以学校官网为准）。</div>` : ""}
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                ${cell("每年总费用", money(f.cost), f.costEstimated ? "公立校按州外学费换算（估算）" : "学费 + 食宿 + 杂费")}
                ${cell("录取率", pct(f.admit), "全体申请者")}
                ${cell("SAT 中间 50%", f.sat ? `${f.sat[0]}–${f.sat[1]}` : "—", TEST_POLICY[f.test] ? `标化：${TEST_POLICY[f.test]}` : "")}
                ${cell("ACT 中间 50%", f.act ? `${f.act[0]}–${f.act[1]}` : "—")}
                ${cell("国际生占比", pct(f.intl), f.size ? `本科在校 ${f.size.toLocaleString("en-US")} 人` : "")}
                ${cell("毕业率", pct(f.grad, 0), f.retain != null ? `大一留存率 ${pct(f.retain, 0)}` : "")}
                ${cell("毕业 10 年收入中位数", money(f.earn))}
                ${cell("校园环境", localeLabel(f.locale))}
            </div>
            <p class="text-[11px] text-slate-400">数据来源：美国教育部 College Scorecard（最新公布学年），仅供参考，以学校官网为准。</p>
        </section>` : "";

    // 同州其他上榜学校，方便横向浏览
    const sameState = Object.entries(d.UNI_MASTER)
        .filter(([k, v]) => k !== uid && v.state === u.state)
        .map(([k, v]) => ({ k, v, r: rankingsFor(k, d.RANKING_BOARDS).find(x => x.board.key === "national") }))
        .sort((a, b) => (a.r ? a.r.rank : 999) - (b.r ? b.r.rank : 999))
        .slice(0, 8);
    const sameStateHtml = sameState.length ? `
        <section class="space-y-3">
            <h2 class="text-base font-bold text-slate-900">${esc(stateCn)}的其他院校</h2>
            <div class="flex flex-wrap gap-2">
                ${sameState.map(s => `<a href="${s.k}.html" class="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-sm text-slate-700 hover:border-blue-400 hover:text-blue-700 transition">${esc(s.v.nameCn)}<span class="text-slate-400 text-xs ml-1">${esc(s.v.shortEn)}${s.r ? ` · #${s.r.rank}` : ""}</span></a>`).join("")}
            </div>
        </section>` : "";

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "CollegeOrUniversity",
        name: u.fullEn,
        alternateName: [u.nameCn, u.shortEn],
        url: u.url,
        address: { "@type": "PostalAddress", addressLocality: u.city, addressRegion: u.state === "D.C." ? "DC" : u.state, addressCountry: "US" },
        geo: { "@type": "GeoCoordinates", latitude: u.lat, longitude: u.lng },
    };

    return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="color-scheme" content="dark light">
    <script>
        (function () {
            let theme = "dark";
            try { theme = localStorage.getItem("usuniv-theme") || "dark"; } catch (e) {}
            if (theme === "dark") document.documentElement.classList.add("dark");
        })();
    </script>
    <title>${esc(u.nameCn)}（${esc(u.fullEn)}）· 2027 U.S. News 排名、费用与录取率</title>
    <meta name="description" content="${esc(description)}">
    <link rel="canonical" href="${url}">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${esc(u.nameCn)}（${esc(u.shortEn)}）· 排名、费用与录取率">
    <meta property="og:description" content="${esc(description)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${SITE}/assets/icon-300.png">
    <link rel="icon" type="image/svg+xml" href="../favicon.svg">
    <link rel="apple-touch-icon" href="../apple-touch-icon.png">
    <link rel="stylesheet" href="../assets/site.css">
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body class="bg-slate-50 text-slate-800 antialiased min-h-screen">
    <header class="theme-fixed bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 text-white">
        <div class="max-w-3xl mx-auto px-4 sm:px-6 py-5 sm:py-8">
            <nav class="text-xs text-slate-400 mb-3"><a href="../" class="hover:text-white">← 返回排名总览</a></nav>
            <div class="flex items-center gap-2 mb-2 text-xs">
                <span class="px-2 py-0.5 rounded-full font-semibold ${u.type === "私立" ? "bg-indigo-500/35 text-indigo-200" : "bg-emerald-500/35 text-emerald-200"}">${u.type}</span>
                <span class="text-slate-300">📍 ${esc(u.city)}, ${esc(u.state)}（${esc(stateCn)}）</span>
            </div>
            <h1 class="text-2xl sm:text-3xl font-extrabold leading-tight">${esc(u.nameCn)}<span class="text-slate-400 font-bold">（${esc(u.shortEn)}）</span></h1>
            <p class="text-sm text-slate-300 mt-1">${esc(u.fullEn)}</p>
            <div class="flex flex-wrap gap-2 mt-4">
                <button type="button" id="star-btn" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-amber-400 hover:bg-amber-300 text-slate-900 transition">☆ 加入我的清单</button>
                <a href="${esc(u.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white transition">🌐 学校官网</a>
                <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${u.fullEn}, ${u.city}, ${u.state}`)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/15 transition">📍 地图</a>
            </div>
        </div>
    </header>

    <main class="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-8">
        <section class="space-y-3">
            <h2 class="text-base font-bold text-slate-900">U.S. News 排名（共上榜 ${ranks.length} 项）</h2>
            <div class="grid gap-2.5">${rankRows || `<p class="text-sm text-slate-500">暂无排名数据。</p>`}</div>
        </section>
        ${factsHtml}
        ${sameStateHtml}
        <section class="p-4 rounded-2xl bg-white border border-slate-200 text-sm leading-relaxed">
            <p class="font-semibold text-slate-900">正在准备申请？</p>
            <p class="text-slate-600 mt-1">阅读 <a href="../guide.html" class="text-blue-600 underline underline-offset-4">中国学生留学美国申请指南</a>，了解时间线、标化与语言考试、ED/EA 以及奖学金政策。</p>
        </section>
    </main>

    <footer class="max-w-3xl mx-auto px-4 sm:px-6 py-6 text-xs text-slate-400">
        排名：2027 U.S. News & World Report · 数据：美国教育部 College Scorecard · <a href="../" class="hover:text-blue-600">usa.leohou.org</a>
    </footer>

    <script>
        (function () {
            var uid = ${JSON.stringify(uid)};
            var btn = document.getElementById("star-btn");
            function read() { try { return JSON.parse(localStorage.getItem("usuniv-list") || "[]"); } catch (e) { return []; } }
            function has(list) { return list.some(function (x) { return x && x.uid === uid; }); }
            function sync() { btn.textContent = has(read()) ? "★ 已在我的清单" : "☆ 加入我的清单"; }
            btn.addEventListener("click", function () {
                var list = read();
                list = has(list) ? list.filter(function (x) { return x.uid !== uid; }) : list.concat([{ uid: uid, tier: "" }]);
                try { localStorage.setItem("usuniv-list", JSON.stringify(list)); } catch (e) {}
                sync();
            });
            sync();
        })();
    </script>
</body>
</html>
`;
}

const d = loadData();
fs.mkdirSync("school", { recursive: true });
const uids = Object.keys(d.UNI_MASTER);
for (const uid of uids) fs.writeFileSync(`school/${uid}.html`, pageHtml(uid, d));

const today = new Date().toISOString().slice(0, 10);
const urls = [`${SITE}/`, `${SITE}/guide.html`, ...uids.map(u => `${SITE}/school/${u}.html`)];
fs.writeFileSync("sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map(u => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n") +
    `\n</urlset>\n`);
fs.writeFileSync("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`generated ${uids.length} school pages + sitemap.xml + robots.txt`);
