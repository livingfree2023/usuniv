// =========================================================================
// 3. 全局状态管理与 URL Hash 路由
// =========================================================================
const appState = {
    activeBoard: "national",
    selectedState: "ALL",
    selectedType: "ALL",
    selectedRange: "ALL",
    selectedTrend: "ALL",
    selectedCost: "ALL",
    selectedAdmit: "ALL",
    searchQuery: "",
    sortBy: "rank",
    sortOrder: "asc",
    compareList: [],
    currentRows: []
};

// =========================================================================
// 3a. 院校客观数据（College Scorecard）与格式化工具
// =========================================================================
const FACTS = window.SCHOOL_FACTS || {};
const getFacts = uid => FACTS[uid] || {};

const fmtMoney = n => (n == null ? "—" : `$${Math.round(n / 1000)}k`);
const fmtMoneyFull = n => (n == null ? "—" : `$${Math.round(n).toLocaleString("en-US")}`);
const fmtPct = (x, digits = 0) => (x == null ? "—" : `${(x * 100).toFixed(x < 0.1 && digits === 0 ? 1 : digits)}%`);
const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Scorecard 标化政策代码 → 中文
const TEST_POLICY = { 1: "要求提交", 2: "建议提交", 3: "不看标化", 4: "未知", 5: "可选提交（Test-optional）" };
// Scorecard 地区类型代码（11–43）→ 中文
function localeLabel(code) {
    if (!code) return "—";
    const major = Math.floor(code / 10);
    return { 1: "大城市", 2: "郊区", 3: "小镇", 4: "乡村" }[major] || "—";
}

// 预算 / 录取率筛选选项（值 → 判断函数）
const COST_FILTERS = {
    ALL: () => true,
    "40": c => c != null && c <= 40000,
    "60": c => c != null && c <= 60000,
    "75": c => c != null && c <= 75000,
    "90": c => c != null && c <= 90000
};
const ADMIT_FILTERS = {
    ALL: () => true,
    lt10: a => a != null && a < 0.10,
    "10_25": a => a != null && a >= 0.10 && a < 0.25,
    "25_50": a => a != null && a >= 0.25 && a < 0.50,
    gt50: a => a != null && a >= 0.50
};

// =========================================================================
// 3b. 冲刺 / 匹配 / 保底 粗估（只看 SAT 与录取率；国际生实际录取通常更难）
// =========================================================================
const TIERS = {
    reach: { label: "冲刺", cls: "bg-rose-50 text-rose-700 border-rose-200/80" },
    match: { label: "匹配", cls: "bg-amber-50 text-amber-800 border-amber-200/80" },
    safety: { label: "保底", cls: "bg-emerald-50 text-emerald-700 border-emerald-200/80" }
};

function readMySat() {
    try {
        const v = Number(localStorage.getItem("usuniv-my-sat"));
        return v >= 400 && v <= 1600 ? v : null;
    } catch (e) { return null; }
}
let mySat = readMySat();

function estimateTier(uid, sat = mySat) {
    const f = getFacts(uid);
    if (!sat || !f.sat) return null;
    const [lo, hi] = f.sat;
    // 录取率低于 15% 的学校，对任何申请者都应视为冲刺
    if (f.admit != null && f.admit < 0.15) return "reach";
    if (sat < lo) return "reach";
    if (sat >= hi) return f.admit != null && f.admit >= 0.35 ? "safety" : "match";
    return f.admit != null && f.admit < 0.3 ? "reach" : "match";
}

function tierBadgeHtml(tier, extraTitle = "") {
    if (!tier || !TIERS[tier]) return "";
    const t = TIERS[tier];
    return `<span class="inline-flex items-center px-1.5 py-px rounded text-[10px] font-bold border ${t.cls}" title="${extraTitle}">${t.label}</span>`;
}

// =========================================================================
// 3c. 我的选校清单（保存在浏览器本地，无需注册）
// =========================================================================
const LIST_KEY = "usuniv-list";
function loadMyList() {
    try {
        const raw = JSON.parse(localStorage.getItem(LIST_KEY) || "[]");
        return Array.isArray(raw) ? raw.filter(x => x && UNI_MASTER[x.uid]) : [];
    } catch (e) { return []; }
}
let myList = loadMyList();
function saveMyList() {
    try { localStorage.setItem(LIST_KEY, JSON.stringify(myList)); } catch (e) {}
    updateListBadge();
}
const isInList = uid => myList.some(x => x.uid === uid);

function toggleMyList(uid) {
    if (isInList(uid)) {
        myList = myList.filter(x => x.uid !== uid);
        showToast(`已从清单移除 ${UNI_MASTER[uid].nameCn}`);
    } else {
        myList.push({ uid, tier: estimateTier(uid) || "" });
        showToast(`已加入清单：${UNI_MASTER[uid].nameCn}（共 ${myList.length} 所）`);
    }
    saveMyList();
    document.querySelectorAll(`[data-star="${uid}"]`).forEach(el => applyStarState(el, isInList(uid)));
    if (typeof syncDrawerStar === "function") syncDrawerStar();
    if (!document.getElementById("list-drawer-root").classList.contains("hidden")) renderListDrawer();
}

function applyStarState(el, on) {
    el.textContent = on ? "★" : "☆";
    el.classList.toggle("text-amber-500", on);
    el.classList.toggle("text-slate-400", !on);
    el.setAttribute("aria-pressed", on ? "true" : "false");
    el.title = on ? "已在我的清单（点击移除）" : "加入我的选校清单";
}

function updateListBadge() {
    const el = document.getElementById("list-count-badge");
    if (el) {
        el.textContent = myList.length;
        el.classList.toggle("hidden", myList.length === 0);
    }
}

function starButtonHtml(uid, extraCls = "") {
    const on = isInList(uid);
    return `<button type="button" data-star="${uid}" onclick="event.stopPropagation(); toggleMyList('${uid}')" aria-pressed="${on}" title="${on ? "已在我的清单（点击移除）" : "加入我的选校清单"}" class="star-btn text-lg leading-none ${on ? "text-amber-500" : "text-slate-400"} hover:text-amber-500 transition ${extraCls}">${on ? "★" : "☆"}</button>`;
}

// =========================================================================
// 3d. URL 状态（榜单 + 全部筛选条件写入 #hash，可直接分享）
// =========================================================================
function stateToHash() {
    const params = new URLSearchParams();
    if (appState.selectedState !== "ALL") params.set("state", appState.selectedState);
    if (appState.selectedType !== "ALL") params.set("type", appState.selectedType === "私立" ? "private" : "public");
    if (appState.selectedRange !== "ALL") params.set("range", appState.selectedRange);
    if (appState.selectedTrend !== "ALL") params.set("trend", appState.selectedTrend);
    if (appState.selectedCost !== "ALL") params.set("cost", appState.selectedCost);
    if (appState.selectedAdmit !== "ALL") params.set("admit", appState.selectedAdmit);
    if (appState.searchQuery.trim()) params.set("q", appState.searchQuery.trim());
    if (appState.sortBy !== "rank" || appState.sortOrder !== "asc") params.set("sort", `${appState.sortBy}-${appState.sortOrder}`);
    const qs = params.toString();
    return `#${appState.activeBoard}${qs ? "?" + qs : ""}`;
}

function parseHash(hash = window.location.hash) {
    const raw = hash.replace(/^#/, "");
    const [boardPart, qs = ""] = raw.split("?");
    return { board: decodeURIComponent(boardPart || "").trim().toLowerCase(), params: new URLSearchParams(qs) };
}

let hashWriteTimer = null;
function writeHashSoon() {
    clearTimeout(hashWriteTimer);
    hashWriteTimer = setTimeout(() => {
        const next = stateToHash();
        if (window.location.hash !== next) history.replaceState(null, "", next);
    }, 250);
}

const tbody = document.getElementById("ranking-tbody");
const emptyState = document.getElementById("empty-state");
const stateSelect = document.getElementById("state-select");
const searchInput = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search-btn");
const resetFiltersBtn = document.getElementById("reset-filters-btn");
const emptyResetBtn = document.getElementById("empty-reset-btn");
const typeButtons = document.querySelectorAll(".type-btn");
const rangeButtons = document.querySelectorAll(".range-btn");
const trendButtons = document.querySelectorAll(".trend-btn");
const sortHeaders = document.querySelectorAll(".sort-header");
const primaryTabs = document.querySelectorAll(".primary-tab");
const subTabs = document.querySelectorAll(".sub-tab");
const undergradSubnav = document.getElementById("undergrad-subnav");

const statTotal = document.getElementById("stat-total");
const statPrivate = document.getElementById("stat-private");
const statPublic = document.getElementById("stat-public");
const statAvgDiff = document.getElementById("stat-avg-diff");

function getEnrichedBoardItems(boardKey) {
    const board = RANKING_BOARDS[boardKey] || RANKING_BOARDS.national;
    return board.items.map(item => {
        const base = UNI_MASTER[item.uid];
        return {
            uid: item.uid,
            rowId: `${boardKey}-${item.uid}`,
            rankCurrent: item.rank,
            rankPrev: item.prev,
            nameCn: item.nameCn || base.nameCn,
            shortEn: item.shortEn || base.shortEn,
            fullEn: item.fullEn || base.fullEn,
            city: base.city,
            state: base.state,
            type: base.type,
            lat: base.lat,
            lng: base.lng,
            url: item.url || base.url
        };
    });
}

function getUniversityCrossProfile(uid) {
    const base = UNI_MASTER[uid];
    if (!base) return null;

    const records = [];
    Object.values(RANKING_BOARDS).forEach(board => {
        const found = board.items.find(it => it.uid === uid);
        records.push({
            boardKey: board.key,
            icon: board.icon,
            label: board.label,
            labelEn: board.labelEn,
            shortLabel: board.shortLabel,
            rank: found ? found.rank : null,
            prev: found ? found.prev : null,
            subName: found && found.nameCn ? found.nameCn : null
        });
    });

    return { uid, base, records };
}

let toastTimer = null;
function showToast(msg) {
    const toastEl = document.getElementById("toast-notification");
    const msgEl = document.getElementById("toast-message");
    msgEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toastEl.classList.add("hidden");
    }, 2600);
}

function switchBoard(boardKey, updateHash = true) {
    if (!RANKING_BOARDS[boardKey]) boardKey = "national";
    appState.activeBoard = boardKey;

    const board = RANKING_BOARDS[boardKey];
    if (appState.selectedRange === "T14" && !board.hasT14) {
        setRangeSelection("ALL", false);
    }
    if (appState.selectedRange === "51_100" && !board.has51to100) {
        setRangeSelection("ALL", false);
    }

    // 更新自动换行的 Pill 导航样式
    const isUndergrad = UNDERGRAD_KEYS.includes(boardKey);
    primaryTabs.forEach(tab => {
        const p = tab.dataset.primary;
        const isActive = (p === boardKey) || (p === "undergrad" && isUndergrad);
        if (isActive) {
            tab.className = "primary-tab inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition bg-white text-slate-900 shadow-md";
        } else {
            tab.className = "primary-tab inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition bg-white/10 text-slate-200 hover:bg-white/15 hover:text-white border border-white/10";
        }
    });

    if (isUndergrad) {
        undergradSubnav.classList.remove("hidden");
        subTabs.forEach(st => {
            if (st.dataset.sub === boardKey) {
                st.className = "sub-tab inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition bg-blue-600 text-white shadow-xs";
            } else {
                st.className = "sub-tab inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white";
            }
        });
    } else {
        undergradSubnav.classList.add("hidden");
    }

    document.getElementById("current-board-icon").textContent = board.icon;
    document.getElementById("current-board-title").textContent = board.title;
    document.getElementById("map-section-title").textContent = `${board.label} · 地理分布`;

    document.getElementById("btn-range-t14").classList.toggle("hidden", !board.hasT14);
    document.getElementById("btn-range-51-100").classList.toggle("hidden", !board.has51to100);
    document.getElementById("btn-range-top50").classList.toggle("hidden", boardKey !== "national" && boardKey !== "law");

    rebuildStateDropdown(boardKey);

    if (updateHash) {
        writeHashSoon();
    }

    renderTable();
}

function rebuildStateDropdown(boardKey) {
    const items = getEnrichedBoardItems(boardKey);
    const stateCounts = {};
    items.forEach(u => {
        stateCounts[u.state] = (stateCounts[u.state] || 0) + 1;
    });

    const prevSelected = appState.selectedState;
    stateSelect.innerHTML = `<option value="ALL">全部州 / 地区 (All States · ${items.length}所)</option>`;

    const sortedStates = Object.keys(stateCounts).sort((a, b) => a.localeCompare(b));
    sortedStates.forEach(st => {
        const option = document.createElement("option");
        option.value = st;
        const cnName = STATE_NAMES[st] ? ` - ${STATE_NAMES[st]}` : "";
        option.textContent = `${st}${cnName} (${stateCounts[st]}所)`;
        stateSelect.appendChild(option);
    });

    if (prevSelected !== "ALL" && stateCounts[prevSelected]) {
        stateSelect.value = prevSelected;
    } else {
        appState.selectedState = "ALL";
        stateSelect.value = "ALL";
    }
}

function updateSortIcons() {
    const fields = ["rank", "name", "cost", "admit", "location", "type"];
    fields.forEach(f => {
        const iconEl = document.getElementById(`sort-icon-${f}`);
        if (!iconEl) return;
        if (appState.sortBy === f) {
            iconEl.textContent = appState.sortOrder === "asc" ? "▲" : "▼";
            iconEl.classList.remove("text-slate-300");
            iconEl.classList.add("text-blue-600");
        } else {
            iconEl.textContent = "⇅";
            iconEl.classList.remove("text-blue-600");
            iconEl.classList.add("text-slate-300");
        }
    });
}

function renderRankCell(rankCurrent, rankPrev) {
    const diff = rankPrev - rankCurrent;
    let indicatorHtml = "";

    if (diff > 0) {
        indicatorHtml = `<span class="inline-flex items-center gap-0.5 text-green-700 font-semibold text-xs bg-green-50 border border-green-200/70 px-1.5 py-0.5 rounded" title="较上一年上升 ${diff} 位">▲ ${diff}</span>`;
    } else if (diff < 0) {
        indicatorHtml = `<span class="inline-flex items-center gap-0.5 text-red-700 font-semibold text-xs bg-red-50 border border-red-200/70 px-1.5 py-0.5 rounded" title="较上一年下降 ${Math.abs(diff)} 位">▼ ${Math.abs(diff)}</span>`;
    } else {
        indicatorHtml = `<span class="inline-flex items-center justify-center text-slate-400 font-bold text-xs bg-slate-100 border border-slate-200/70 px-2 py-0.5 rounded" title="与上一年持平">-</span>`;
    }

    const rankNumClass = rankCurrent <= 3 
        ? "inline-flex items-center justify-center w-7 h-7 rounded-lg bg-slate-900 text-slate-50 font-bold text-sm shadow-sm" 
        : (rankCurrent <= 10 
            ? "inline-flex items-center justify-center w-7 h-7 rounded-lg bg-amber-50 text-amber-900 border border-amber-300/80 font-bold text-sm"
            : "inline-block min-w-[2rem] text-center font-bold text-slate-900 text-base");

    return `
        <div class="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-2 tabular-nums">
            <span class="${rankNumClass}">${rankCurrent}</span>
            ${indicatorHtml}
            <span class="hidden sm:inline text-xs text-slate-400 font-medium">（上年 ${rankPrev}）</span>
        </div>
    `;
}

function renderCrossBadgesHtml(uid, currentBoardKey) {
    const profile = getUniversityCrossProfile(uid);
    if (!profile) return "";
    const otherRanked = profile.records.filter(r => r.rank !== null && r.boardKey !== currentBoardKey);
    if (otherRanked.length === 0) return "";

    const sortedOthers = [...otherRanked].sort((a, b) => a.rank - b.rank);
    const topBadges = sortedOthers.slice(0, 4).map(r => {
        const highlight = r.rank <= 10 ? "bg-amber-50 text-amber-800 border-amber-200/80" : "bg-slate-100 text-slate-600 border-slate-200/70";
        return `<button type="button" onclick="openProfileDrawer('${uid}')" class="inline-flex items-center gap-0.5 px-1.5 py-px rounded text-[10px] font-medium border ${highlight} hover:border-blue-400 hover:text-blue-700 transition tabular-nums" title="点击查看跨榜全景档案">${r.shortLabel} #${r.rank}</button>`;
    }).join("");

    const moreTag = sortedOthers.length > 4
        ? `<button type="button" onclick="openProfileDrawer('${uid}')" class="inline-flex items-center px-1.5 py-px rounded text-[10px] font-medium bg-blue-50 text-blue-600 hover:bg-blue-100 transition">+${sortedOthers.length - 4}项</button>`
        : "";

    return `<div class="flex flex-wrap items-center gap-1 mt-1.5">${topBadges}${moreTag}</div>`;
}

function buildGoogleMapsUrl(item) {
    const query = encodeURIComponent(`${item.fullEn}, ${item.city}, ${item.state}`);
    return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

function renderTable() {
    const boardItems = getEnrichedBoardItems(appState.activeBoard);
    const query = appState.searchQuery.trim().toLowerCase();

    const filtered = boardItems.filter(item => {
        if (appState.selectedState !== "ALL" && item.state !== appState.selectedState) return false;
        if (appState.selectedType !== "ALL" && item.type !== appState.selectedType) return false;

        if (appState.selectedRange === "TOP10" && item.rankCurrent > 10) return false;
        if (appState.selectedRange === "T14" && item.rankCurrent > 14) return false;
        if (appState.selectedRange === "TOP30" && item.rankCurrent > 30) return false;
        if (appState.selectedRange === "TOP50" && item.rankCurrent > 50) return false;
        if (appState.selectedRange === "51_100" && item.rankCurrent <= 50) return false;

        const diff = item.rankPrev - item.rankCurrent;
        if (appState.selectedTrend === "UP" && diff <= 0) return false;
        if (appState.selectedTrend === "DOWN" && diff >= 0) return false;
        if (appState.selectedTrend === "SAME" && diff !== 0) return false;

        const f = getFacts(item.uid);
        if (!(COST_FILTERS[appState.selectedCost] || COST_FILTERS.ALL)(f.cost)) return false;
        if (!(ADMIT_FILTERS[appState.selectedAdmit] || ADMIT_FILTERS.ALL)(f.admit)) return false;

        if (query) {
            const base = UNI_MASTER[item.uid];
            const matchCn = item.nameCn.toLowerCase().includes(query) || base.nameCn.toLowerCase().includes(query);
            const matchShort = item.shortEn.toLowerCase().includes(query) || base.shortEn.toLowerCase().includes(query);
            const matchFull = item.fullEn.toLowerCase().includes(query) || base.fullEn.toLowerCase().includes(query);
            const matchCity = item.city.toLowerCase().includes(query);
            const matchState = item.state.toLowerCase().includes(query);
            const stateCn = (STATE_NAMES[item.state] || "").toLowerCase();
            if (!matchCn && !matchShort && !matchFull && !matchCity && !matchState && !stateCn.includes(query)) {
                return false;
            }
        }
        return true;
    });

    const sorted = [...filtered].sort((a, b) => {
        let cmp = 0;
        if (appState.sortBy === "rank") {
            cmp = a.rankCurrent - b.rankCurrent || a.shortEn.localeCompare(b.shortEn);
        } else if (appState.sortBy === "name") {
            cmp = a.shortEn.localeCompare(b.shortEn);
        } else if (appState.sortBy === "location") {
            cmp = a.state.localeCompare(b.state) || a.city.localeCompare(b.city);
        } else if (appState.sortBy === "type") {
            cmp = a.type.localeCompare(b.type, "zh-CN") || a.rankCurrent - b.rankCurrent;
        } else if (appState.sortBy === "cost" || appState.sortBy === "admit") {
            // 缺失数据始终排在最后
            const va = getFacts(a.uid)[appState.sortBy], vb = getFacts(b.uid)[appState.sortBy];
            if (va == null && vb == null) return a.rankCurrent - b.rankCurrent;
            if (va == null) return 1;
            if (vb == null) return -1;
            cmp = va - vb || a.rankCurrent - b.rankCurrent;
        }
        return appState.sortOrder === "asc" ? cmp : -cmp;
    });

    appState.currentRows = sorted;
    writeHashSoon();

    const privateCount = sorted.filter(u => u.type === "私立").length;
    const publicCount = sorted.filter(u => u.type === "公立").length;
    statTotal.textContent = sorted.length;
    statPrivate.textContent = privateCount;
    statPublic.textContent = publicCount;

    if (sorted.length > 0) {
        const totalDiff = sorted.reduce((sum, u) => sum + (u.rankPrev - u.rankCurrent), 0);
        const avg = totalDiff / sorted.length;
        const formattedAvg = (avg > 0 ? "+" : "") + avg.toFixed(1);
        statAvgDiff.textContent = formattedAvg;
        statAvgDiff.className = "text-base sm:text-lg font-bold tabular-nums " + (
            avg > 0 ? "text-emerald-700" : avg < 0 ? "text-rose-700" : "text-slate-700"
        );
    } else {
        statAvgDiff.textContent = "-";
        statAvgDiff.className = "text-base sm:text-lg font-bold tabular-nums text-slate-400";
    }

    if (sorted.length === 0) {
        tbody.innerHTML = "";
        emptyState.classList.remove("hidden");
        updateMapPins([]);
        return;
    } else {
        emptyState.classList.add("hidden");
    }

    const rowsHtml = sorted.map(item => {
        const facts = getFacts(item.uid);
        const tier = estimateTier(item.uid);
        const mapsUrl = buildGoogleMapsUrl(item);
        const locationText = `${item.city}, ${item.state}`;
        const isChecked = appState.compareList.includes(item.uid);

        const t14Badge = (appState.activeBoard === "law" && item.rankCurrent <= 14)
            ? `<span class="ml-1.5 inline-flex items-center px-1.5 py-px rounded text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300/80 align-middle">T14</span>`
            : "";

        const badgeHtml = item.type === "私立"
            ? `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/80">私立</span>`
            : `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">公立</span>`;

        return `
            <tr id="row-${item.rowId}" class="hover:bg-blue-50/40 transition-colors group ${isChecked ? 'bg-blue-50/60' : ''}">
                <!-- 对比复选框 -->
                <td class="py-3 sm:py-3.5 pl-3 sm:pl-4 pr-1 sm:pr-2 text-center align-top sm:align-middle">
                    <input 
                        type="checkbox" 
                        data-uid="${item.uid}" 
                        ${isChecked ? "checked" : ""}
                        onchange="toggleCompareUniversity('${item.uid}', this)"
                        title="勾选加入横向对比（最多4所）"
                        class="w-5 h-5 sm:w-4 sm:h-4 mt-0.5 sm:mt-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    >
                </td>

                <!-- 排名 -->
                <td class="py-3 sm:py-3.5 px-2 sm:px-3 whitespace-nowrap align-top sm:align-middle">
                    ${renderRankCell(item.rankCurrent, item.rankPrev)}
                </td>

                <!-- 名称（简称）与跨榜微章 -->
                <td class="py-3 sm:py-3.5 pl-2 pr-3 sm:px-4">
                    <div class="flex items-start gap-2">
                    ${starButtonHtml(item.uid, "mt-0.5 shrink-0")}
                    <div class="min-w-0">
                        <a 
                            href="${item.url}" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            title="访问 ${item.nameCn}（${item.shortEn}）官方网站"
                            class="inline-flex items-start gap-1.5 font-semibold text-slate-900 hover:text-blue-600 transition-colors"
                        >
                            <div>
                                <div class="leading-snug">${item.nameCn}（${item.shortEn}）${t14Badge}</div>
                                <div class="text-xs font-normal text-slate-400 group-hover:text-blue-500/80 transition-colors mt-0.5">${item.fullEn}</div>
                            </div>
                            <svg class="w-3.5 h-3.5 mt-0.5 text-slate-400 group-hover:text-blue-500 opacity-70 group-hover:opacity-100 transition shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                            </svg>
                        </a>
                        <div class="flex flex-wrap items-center gap-1 mt-1 empty:hidden">${tierBadgeHtml(tier, "按你填写的 SAT 与该校录取率粗估，仅供参考")}${facts.needBlind ? `<span class="inline-flex items-center px-1.5 py-px rounded text-[10px] font-bold border bg-sky-50 text-sky-700 border-sky-200/80" title="对国际生 need-blind：录取时不考虑家庭经济需求（以学校官网为准）">国际生 Need-blind</span>` : ""}</div>
                        <div class="xl:hidden mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                            <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="hover:text-blue-600">📍 ${locationText}</a>
                            <span class="lg:hidden ${item.type === "私立" ? "text-indigo-600" : "text-emerald-600"} font-semibold">${item.type}</span>
                            <span class="md:hidden tabular-nums">录取 ${fmtPct(facts.admit)} · ${fmtMoney(facts.cost)}/年</span>
                            <button type="button" onclick="openProfileDrawer('${item.uid}')" class="sm:hidden text-blue-600 font-semibold">档案 ›</button>
                        </div>
                        ${renderCrossBadgesHtml(item.uid, appState.activeBoard)}
                    </div>
                    </div>
                </td>

                <!-- 年总费用（国际生口径） -->
                <td class="hidden md:table-cell py-3.5 px-3 text-right whitespace-nowrap tabular-nums" title="${facts.cost != null ? `${fmtMoneyFull(facts.cost)} / 年${facts.costEstimated ? "（公立校：按州外学费换算的国际生估算）" : ""}` : "暂无数据"}">
                    <div class="font-semibold text-slate-800">${fmtMoney(facts.cost)}</div>
                    <div class="text-[11px] text-slate-400">${facts.cost != null ? (facts.costEstimated ? "州外·估算" : "每年") : ""}</div>
                </td>

                <!-- 录取率 + SAT -->
                <td class="hidden md:table-cell py-3.5 px-3 text-right whitespace-nowrap tabular-nums">
                    <div class="font-semibold ${facts.admit != null && facts.admit < 0.1 ? "text-rose-600" : "text-slate-800"}">${fmtPct(facts.admit)}</div>
                    <div class="text-[11px] text-slate-400">${facts.sat ? `SAT ${facts.sat[0]}–${facts.sat[1]}` : (facts.test === 3 ? "不看标化" : "")}</div>
                </td>

                <!-- 城市/州 -> Google Maps -->
                <td class="hidden xl:table-cell py-3.5 px-4 whitespace-nowrap">
                    <a 
                        href="${mapsUrl}" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        title="在 Google Maps 中查看 ${item.fullEn} 的位置"
                        class="inline-flex items-center gap-1.5 text-slate-600 hover:text-blue-600 hover:underline underline-offset-4 transition-colors"
                    >
                        <svg class="w-3.5 h-3.5 text-rose-500 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                            <path fill-rule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clip-rule="evenodd" />
                        </svg>
                        <span>${locationText}</span>
                    </a>
                </td>

                <!-- 私立/公立 -->
                <td class="hidden lg:table-cell py-3.5 px-3 text-center whitespace-nowrap">
                    ${badgeHtml}
                </td>

                <!-- 全景档案操作按钮 -->
                <td class="hidden sm:table-cell py-3.5 pl-2 pr-4 text-right whitespace-nowrap">
                    <button 
                        type="button" 
                        onclick="openProfileDrawer('${item.uid}')"
                        class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-blue-600 text-slate-700 hover:text-white transition"
                        title="查看该校在全部 8 大榜单中的跨榜成绩单"
                    >
                        <span>档案</span>
                    </button>
                </td>
            </tr>
        `;
    }).join("");

    tbody.innerHTML = rowsHtml;
    updateMapPins(sorted);
}

// =========================================================================
// 4. 交互式美国地图渲染：点击色块地图保持不动，下方表格自动滚动并高亮
// =========================================================================
const FIPS_TO_STATE = {
    "01": "AL", "02": "AK", "04": "AZ", "05": "AR", "06": "CA", "08": "CO", "09": "CT",
    "10": "DE", "11": "D.C.", "12": "FL", "13": "GA", "15": "HI", "16": "ID", "17": "IL",
    "18": "IN", "19": "IA", "20": "KS", "21": "KY", "22": "LA", "23": "ME", "24": "MD",
    "25": "MA", "26": "MI", "27": "MN", "28": "MS", "29": "MO", "30": "MT", "31": "NE",
    "32": "NV", "33": "NH", "34": "NJ", "35": "NM", "36": "NY", "37": "NC", "38": "ND",
    "39": "OH", "40": "OK", "41": "OR", "42": "PA", "44": "RI", "45": "SC", "46": "SD",
    "47": "TN", "48": "TX", "49": "UT", "50": "VT", "51": "VA", "53": "WA", "54": "WV",
    "55": "WI", "56": "WY"
};

const SKIP_LABEL_STATES = new Set(["D.C.", "RI", "DE", "CT", "NJ", "MD", "MA"]);

const mapState = {
    svg: null,
    zoomLayer: null,
    statesLayer: null,
    labelsLayer: null,
    linksLayer: null,
    pinsLayer: null,
    projection: null,
    zoomBehavior: null,
    currentFiltered: [],
    currentK: 1,
    width: 960,
    height: 540
};

const mapLoading = document.getElementById("map-loading");
const mapPinCountBadge = document.getElementById("map-pin-count-badge");
const mapTooltip = document.getElementById("map-tooltip");
const ttRankBadge = document.getElementById("tt-rank-badge");
const ttTypeBadge = document.getElementById("tt-type-badge");
const ttNameCn = document.getElementById("tt-name-cn");
const ttNameEn = document.getElementById("tt-name-en");
const ttCrossSummary = document.getElementById("tt-cross-summary");
const ttLocation = document.getElementById("tt-location");

async function initUSMap() {
    const width = 960;
    const height = 540;
    mapState.width = width;
    mapState.height = height;

    const svg = d3.select("#us-map-wrapper")
        .append("svg")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .attr("preserveAspectRatio", "xMidYMid meet")
        .attr("class", "w-full h-full block cursor-grab active:cursor-grabbing");

    const zoomLayer = svg.append("g").attr("class", "map-zoom-layer");
    const statesLayer = zoomLayer.append("g").attr("class", "states-layer");
    const labelsLayer = zoomLayer.append("g").attr("class", "labels-layer pointer-events-none");
    const linksLayer = zoomLayer.append("g").attr("class", "links-layer pointer-events-none");
    const pinsLayer = zoomLayer.append("g").attr("class", "pins-layer");

    const projection = d3.geoAlbersUsa()
        .scale(1160)
        .translate([width * 0.48, height * 0.50]);

    const pathGenerator = d3.geoPath().projection(projection);

    mapState.svg = svg;
    mapState.zoomLayer = zoomLayer;
    mapState.statesLayer = statesLayer;
    mapState.labelsLayer = labelsLayer;
    mapState.linksLayer = linksLayer;
    mapState.pinsLayer = pinsLayer;
    mapState.projection = projection;

    const zoomBehavior = d3.zoom()
        // 允许点击时有少量抖动，不会被当成拖拽而吞掉 click
        .clickDistance(6)
        // 触屏：单指留给页面滚动，双指缩放/平移地图
        .filter(event => {
            if (event.type.startsWith("touch")) return event.touches && event.touches.length >= 2;
            return (!event.ctrlKey || event.type === "wheel") && !event.button;
        })
        .scaleExtent([1, 7.5])
        .translateExtent([[-120, -80], [width + 120, height + 80]])
        .on("start", () => hideMapTooltip())
        .on("zoom", (event) => {
            const { transform } = event;
            zoomLayer.attr("transform", transform);
            mapState.currentK = transform.k;
            const invScale = Math.pow(transform.k, -0.62);
            pinsLayer.selectAll("g.uni-pin")
                .attr("transform", d => `translate(${d.x.toFixed(1)}, ${d.y.toFixed(1)}) scale(${invScale.toFixed(3)})`);
            linksLayer.selectAll("line.pin-leader")
                .attr("stroke-width", (0.85 / transform.k).toFixed(2));
        });

    svg.call(zoomBehavior);
    mapState.zoomBehavior = zoomBehavior;

    // 鼠标离开地图区域 / 页面滚动时，隐藏悬浮卡片并清除行高亮
    const mapWrapper = document.getElementById("us-map-wrapper");
    mapWrapper.addEventListener("mouseleave", hideMapTooltip);
    window.addEventListener("scroll", hideMapTooltip, { passive: true });

    document.getElementById("map-zoom-in").addEventListener("click", () => {
        svg.transition().duration(320).call(zoomBehavior.scaleBy, 1.65);
    });
    document.getElementById("map-zoom-out").addEventListener("click", () => {
        svg.transition().duration(320).call(zoomBehavior.scaleBy, 0.6);
    });
    document.getElementById("map-zoom-reset").addEventListener("click", () => {
        focusMapRegion("ALL");
    });

    document.querySelectorAll(".map-focus-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            focusMapRegion(btn.dataset.focus);
        });
    });

    const topoSources = [
        "assets/vendor/us-states-10m.json",
        "https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json",
        "https://unpkg.com/us-atlas@3/states-10m.json"
    ];

    let usTopo = null;
    for (const url of topoSources) {
        try {
            const resp = await fetch(url);
            if (resp.ok) {
                usTopo = await resp.json();
                break;
            }
        } catch (err) {}
    }

    if (mapLoading) mapLoading.classList.add("hidden");

    if (usTopo) {
        const statesFeatures = topojson.feature(usTopo, usTopo.objects.states).features;

        statesLayer.selectAll("path.us-state")
            .data(statesFeatures)
            .enter()
            .append("path")
            .attr("class", "us-state")
            .attr("d", pathGenerator)
            .attr("data-state", d => FIPS_TO_STATE[String(d.id).padStart(2, "0")] || "");

        labelsLayer.selectAll("text.state-label")
            .data(statesFeatures.filter(d => {
                const code = FIPS_TO_STATE[String(d.id).padStart(2, "0")];
                return code && !SKIP_LABEL_STATES.has(code);
            }))
            .enter()
            .append("text")
            .attr("class", "state-label fill-slate-400/90 font-semibold text-[9px] tracking-wider")
            .attr("text-anchor", "middle")
            .attr("dy", "0.35em")
            .attr("x", d => {
                const c = pathGenerator.centroid(d);
                return isNaN(c[0]) ? -999 : c[0];
            })
            .attr("y", d => {
                const c = pathGenerator.centroid(d);
                return isNaN(c[1]) ? -999 : c[1];
            })
            .text(d => FIPS_TO_STATE[String(d.id).padStart(2, "0")]);
    }

    updateMapPins(appState.currentRows);
}

function focusMapRegion(region) {
    if (!mapState.svg || !mapState.zoomBehavior) return;
    const { width, height } = mapState;
    let transform = d3.zoomIdentity;

    if (region === "NE") {
        transform = d3.zoomIdentity.translate(-width * 2.15, -height * 0.65).scale(3.4);
    } else if (region === "CA") {
        transform = d3.zoomIdentity.translate(width * 0.12, -height * 0.72).scale(2.7);
    } else if (region === "GL") {
        transform = d3.zoomIdentity.translate(-width * 1.15, -height * 0.52).scale(2.5);
    } else if (region === "TX") {
        transform = d3.zoomIdentity.translate(-width * 0.78, -height * 1.15).scale(2.4);
    }

    mapState.svg.transition()
        .duration(520)
        .ease(d3.easeCubicOut)
        .call(mapState.zoomBehavior.transform, transform);
}

function computeNonOverlappingPositions(nodes) {
    nodes.sort((a, b) => a.item.rankCurrent - b.item.rankCurrent);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    nodes.forEach((node, idx) => {
        const angle = idx * goldenAngle;
        node.x = node.tx + Math.cos(angle) * 1.2;
        node.y = node.ty + Math.sin(angle) * 1.2;
    });

    const iterations = 65;
    const minW = 20;
    const minH = 14.5;

    for (let iter = 0; iter < iterations; iter++) {
        for (let i = 0; i < nodes.length; i++) {
            nodes[i].x += (nodes[i].tx - nodes[i].x) * 0.08;
            nodes[i].y += (nodes[i].ty - nodes[i].y) * 0.08;
        }

        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const a = nodes[i];
                const b = nodes[j];
                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const overlapX = minW - Math.abs(dx);
                const overlapY = minH - Math.abs(dy);

                if (overlapX > 0 && overlapY > 0) {
                    if (overlapX < overlapY) {
                        const push = overlapX * 0.52 * (dx >= 0 ? 1 : -1);
                        a.x -= push;
                        b.x += push;
                    } else {
                        const push = overlapY * 0.52 * (dy >= 0 ? 1 : -1);
                        a.y -= push;
                        b.y += push;
                    }
                }
            }
        }
    }
    return nodes;
}

function updateMapPins(filteredItems) {
    mapState.currentFiltered = filteredItems;
    if (mapPinCountBadge) {
        mapPinCountBadge.textContent = `${filteredItems.length} 所`;
    }

    if (!mapState.projection || !mapState.pinsLayer) return;

    const activeStates = new Set(filteredItems.map(u => u.state));
    const totalBoardCount = RANKING_BOARDS[appState.activeBoard].items.length;
    const isFiltered = filteredItems.length < totalBoardCount;

    // 颜色由 CSS 类控制（随深/浅色主题切换）
    mapState.statesLayer.selectAll("path.us-state")
        .classed("is-selected", function () {
            return appState.selectedState !== "ALL" && this.getAttribute("data-state") === appState.selectedState;
        })
        .classed("is-active", function () {
            return isFiltered && activeStates.has(this.getAttribute("data-state"));
        });

    const rawNodes = [];
    filteredItems.forEach(item => {
        const coords = mapState.projection([item.lng, item.lat]);
        if (coords && !isNaN(coords[0]) && !isNaN(coords[1])) {
            rawNodes.push({
                item,
                tx: coords[0],
                ty: coords[1],
                x: coords[0],
                y: coords[1]
            });
        }
    });

    const nodes = computeNonOverlappingPositions(rawNodes);
    const invScale = Math.pow(mapState.currentK || 1, -0.62);

    const leaderLines = nodes.filter(d => Math.hypot(d.x - d.tx, d.y - d.ty) > 10);
    mapState.linksLayer.selectAll("line.pin-leader")
        .data(leaderLines, d => d.item.rowId)
        .join("line")
        .attr("class", "pin-leader")
        .attr("x1", d => d.tx.toFixed(1))
        .attr("y1", d => d.ty.toFixed(1))
        .attr("x2", d => d.x.toFixed(1))
        .attr("y2", d => d.y.toFixed(1))
        .attr("stroke-width", (0.85 / (mapState.currentK || 1)).toFixed(2));

    const pinGroups = mapState.pinsLayer.selectAll("g.uni-pin")
        .data(nodes, d => d.item.rowId)
        .join(
            enter => {
                const g = enter.append("g").attr("class", "uni-pin");
                g.append("rect").attr("rx", 4).attr("ry", 4);
                g.append("text")
                    .attr("text-anchor", "middle")
                    .attr("dy", "0.35em")
                    .attr("fill", "#ffffff")
                    .attr("font-weight", "700")
                    .attr("font-size", "9px")
                    .style("font-variant-numeric", "tabular-nums")
                    .style("pointer-events", "none");
                return g;
            },
            update => update,
            exit => exit.remove()
        );

    pinGroups
        .attr("transform", d => `translate(${d.x.toFixed(1)}, ${d.y.toFixed(1)}) scale(${invScale.toFixed(3)})`)
        .each(function (d) {
            const rankStr = String(d.item.rankCurrent);
            const boxW = rankStr.length >= 3 ? 23 : (rankStr.length === 2 ? 19 : 16);
            const boxH = 14;
            const fillCol = d.item.type === "私立" ? "#4f46e5" : "#059669";
            const isTop10 = d.item.rankCurrent <= 10;

            const g = d3.select(this).classed("is-top10", isTop10);
            g.select("rect")
                .attr("x", -boxW / 2)
                .attr("y", -boxH / 2)
                .attr("width", boxW)
                .attr("height", boxH)
                .attr("fill", fillCol);

            g.select("text").text(rankStr);
        })
        .on("mouseenter", function (event, d) {
            // 置顶当前色块。注意：只在不是最后一个子节点时移动，
            // 否则每次移动 DOM 都会重新触发 mouseenter，形成死循环并吞掉 click / mouseleave
            if (this.parentNode.lastChild !== this) this.parentNode.appendChild(this);
            if (IS_TOUCH_ONLY) return;
            showMapTooltip(event, d.item);
            setHoveredRow(d.item.rowId);
        })
        .on("mousemove", function (event) {
            if (!IS_TOUCH_ONLY) positionMapTooltip(event);
        })
        .on("mouseleave", function () {
            hideMapTooltip();
        })
        .on("click", function (event, d) {
            // 阻止事件冒泡到地图缩放/拖拽监听器，保持地图当前位置和缩放倍率完全不动
            event.stopPropagation();
            hideMapTooltip();
            jumpToRow(d.item.rowId, d.item);
        });
}

function showMapTooltip(event, item) {
    const diff = item.rankPrev - item.rankCurrent;
    let trendText = "较上年持平";
    if (diff > 0) trendText = `▲ 上升 ${diff} 位`;
    else if (diff < 0) trendText = `▼ 下降 ${Math.abs(diff)} 位`;

    const boardLabel = RANKING_BOARDS[appState.activeBoard].shortLabel;
    ttRankBadge.textContent = `${boardLabel} #${item.rankCurrent}（${trendText}）`;
    ttTypeBadge.textContent = item.type;
    ttTypeBadge.className = item.type === "私立"
        ? "px-1.5 py-0.5 rounded text-[10px] font-semibold bg-indigo-500/35 text-indigo-200 border border-indigo-400/40"
        : "px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/35 text-emerald-200 border border-emerald-400/40";

    ttNameCn.textContent = `${item.nameCn}（${item.shortEn}）`;
    ttNameEn.textContent = item.fullEn;

    const profile = getUniversityCrossProfile(item.uid);
    const others = profile ? profile.records.filter(r => r.rank !== null && r.boardKey !== appState.activeBoard) : [];
    if (others.length > 0) {
        ttCrossSummary.textContent = "其他上榜：" + others.slice(0, 4).map(r => `${r.shortLabel}#${r.rank}`).join(" · ");
        ttCrossSummary.classList.remove("hidden");
    } else {
        ttCrossSummary.classList.add("hidden");
    }

    const tf = getFacts(item.uid);
    ttLocation.textContent = `📍 ${item.city}, ${item.state}` + (tf.cost != null ? ` · ${fmtMoney(tf.cost)}/年` : "") + (tf.admit != null ? ` · 录取 ${fmtPct(tf.admit)}` : "");

    mapTooltip.classList.remove("hidden");
    requestAnimationFrame(() => {
        mapTooltip.classList.remove("opacity-0");
    });
    positionMapTooltip(event);
}

function positionMapTooltip(event) {
    const offset = 14;
    const rect = mapTooltip.getBoundingClientRect();
    let left = event.clientX + offset;
    let top = event.clientY + offset;

    if (left + rect.width > window.innerWidth - 12) {
        left = event.clientX - rect.width - offset;
    }
    if (top + rect.height > window.innerHeight - 12) {
        top = event.clientY - rect.height - offset;
    }

    mapTooltip.style.left = `${Math.max(8, left)}px`;
    mapTooltip.style.top = `${Math.max(8, top)}px`;
}

const IS_TOUCH_ONLY = window.matchMedia("(hover: none)").matches;
let hoveredRowId = null;

function setHoveredRow(rowId) {
    if (hoveredRowId === rowId) return;
    clearHoveredRow();
    const row = document.getElementById(`row-${rowId}`);
    if (row) row.classList.add("bg-amber-50/90");
    hoveredRowId = rowId;
}

function clearHoveredRow() {
    if (!hoveredRowId) return;
    const row = document.getElementById(`row-${hoveredRowId}`);
    if (row) row.classList.remove("bg-amber-50/90");
    hoveredRowId = null;
}

function hideMapTooltip() {
    mapTooltip.classList.add("opacity-0");
    mapTooltip.classList.add("hidden");
    clearHoveredRow();
}

/**
 * 点击地图色块后平滑滚动跳转到下方表格对应高校行并脉冲高亮（地图视口保持静止）
 */
function jumpToRow(rowId, itemObj = null) {
    const row = document.getElementById(`row-${rowId}`);
    if (!row) return;

    // 平滑滚动：同时处理表格内部滚动容器与页面，使该行位于可视区中央
    row.scrollIntoView({ behavior: "smooth", block: "center" });

    // 触发醒目黄色脉冲高亮动画
    row.classList.remove("row-highlight-pulse");
    void row.offsetWidth;
    row.classList.add("row-highlight-pulse");

    if (itemObj) {
        showToast(`已定位至 #${itemObj.rankCurrent} ${itemObj.nameCn}（${itemObj.shortEn}）`);
    }
}

// =========================================================================
// 5. 跨榜单高校全景档案抽屉 (Cross-Ranking University Profile Drawer)
// =========================================================================
const drawerRoot = document.getElementById("profile-drawer-root");
const drawerBackdrop = document.getElementById("profile-drawer-backdrop");
const drawerPanel = document.getElementById("profile-drawer-panel");

function openProfileDrawer(uid) {
    const profile = getUniversityCrossProfile(uid);
    if (!profile) return;

    const { base, records } = profile;
    document.getElementById("drawer-type-badge").textContent = base.type;
    document.getElementById("drawer-type-badge").className = base.type === "私立"
        ? "px-2 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-500/35 text-indigo-200 border border-indigo-400/40"
        : "px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/35 text-emerald-200 border border-emerald-400/40";
    document.getElementById("drawer-location-text").textContent = `📍 ${base.city}, ${base.state}${STATE_NAMES[base.state] ? `（${STATE_NAMES[base.state]}）` : ""}`;
    document.getElementById("drawer-title-cn").textContent = `${base.nameCn}（${base.shortEn}）`;
    document.getElementById("drawer-title-en").textContent = base.fullEn;
    document.getElementById("drawer-official-link").href = base.url;
    document.getElementById("drawer-maps-link").href = buildGoogleMapsUrl(base);
    document.getElementById("drawer-page-link").href = `school/${uid}.html`;
    drawerRoot.dataset.uid = uid;
    syncDrawerStar();
    document.getElementById("drawer-facts").innerHTML = renderFactsHtml(uid);

    const rankedCount = records.filter(r => r.rank !== null).length;
    document.getElementById("drawer-ranked-count").textContent = `全览上榜 ${rankedCount} / 8 项`;

    const cardsHtml = records.map(rec => {
        const isCurrent = rec.boardKey === appState.activeBoard;
        if (rec.rank === null) {
            return `
                <div class="p-3 rounded-xl border border-slate-100 bg-slate-50/70 flex items-center justify-between opacity-65">
                    <div class="flex items-center gap-2.5">
                        <span class="text-base">${rec.icon}</span>
                        <div>
                            <div class="text-xs font-semibold text-slate-600">${rec.label}</div>
                            <div class="text-[10px] text-slate-400">${rec.labelEn || ""}</div>
                        </div>
                    </div>
                    <span class="text-xs text-slate-400">未进入本榜单收录区间</span>
                </div>
            `;
        }

        const diff = rec.prev - rec.rank;
        let diffBadge = `<span class="text-[11px] text-slate-400 font-semibold">- 持平</span>`;
        if (diff > 0) diffBadge = `<span class="text-[11px] text-emerald-600 font-bold">▲ ${diff}</span>`;
        else if (diff < 0) diffBadge = `<span class="text-[11px] text-rose-600 font-bold">▼ ${Math.abs(diff)}</span>`;

        return `
            <button 
                type="button" 
                onclick="jumpFromDrawerToBoard('${rec.boardKey}', '${uid}')"
                class="w-full text-left p-3.5 rounded-xl border ${isCurrent ? 'border-blue-500 bg-blue-50/50 ring-1 ring-blue-500/30' : 'border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/20'} transition flex items-center justify-between gap-3 group"
            >
                <div class="flex items-center gap-3">
                    <span class="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-blue-100 flex items-center justify-center text-base transition">${rec.icon}</span>
                    <div>
                        <div class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                            <span>${rec.label}</span>
                            ${isCurrent ? '<span class="text-[10px] px-1.5 py-px rounded bg-blue-600 text-white font-semibold">当前视图</span>' : ''}
                        </div>
                        <div class="text-[11px] text-slate-400 mt-0.5">${rec.labelEn || ""}${rec.subName ? ` · ${rec.subName}` : ""}</div>
                    </div>
                </div>
                <div class="text-right tabular-nums shrink-0">
                    <div class="text-base sm:text-lg font-extrabold text-slate-900">#${rec.rank}</div>
                    <div class="flex items-center justify-end gap-1.5">
                        ${diffBadge}
                        <span class="text-[11px] text-slate-400">(上年${rec.prev})</span>
                    </div>
                </div>
            </button>
        `;
    }).join("");

    document.getElementById("drawer-rankings-grid").innerHTML = cardsHtml;

    drawerRoot.classList.remove("hidden");
    requestAnimationFrame(() => {
        drawerBackdrop.classList.remove("opacity-0");
        drawerPanel.classList.remove("translate-x-full");
    });
}

function syncDrawerStar() {
    const uid = drawerRoot.dataset.uid;
    if (!uid) return;
    const on = isInList(uid);
    const icon = document.getElementById("drawer-star-icon");
    icon.textContent = on ? "★" : "☆";
    icon.classList.toggle("text-amber-500", on);
    icon.classList.toggle("text-slate-400", !on);
    document.getElementById("drawer-star-text").textContent = on ? "已在清单" : "加入清单";
}
document.getElementById("drawer-star-btn").addEventListener("click", () => {
    if (drawerRoot.dataset.uid) toggleMyList(drawerRoot.dataset.uid);
    syncDrawerStar();
});

// 学校客观数据卡片（抽屉与独立页面共用同一套字段含义）
function renderFactsHtml(uid) {
    const f = getFacts(uid);
    if (!f.unitid && !f.needBlind) {
        return `<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500">暂无该校的公开统计数据（如纯法学院 / 医学院）。</div>`;
    }
    const tier = estimateTier(uid);
    const cell = (label, value, sub = "") => `
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <div class="text-[11px] text-slate-500">${label}</div>
            <div class="text-sm sm:text-base font-bold text-slate-900 tabular-nums mt-0.5">${value}</div>
            ${sub ? `<div class="text-[10px] text-slate-400 mt-0.5 leading-snug">${sub}</div>` : ""}
        </div>`;
    return `
        <div class="flex items-center justify-between mb-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500">留学生关心的数据</h4>
            ${tier ? `<span class="flex items-center gap-1 text-[11px] text-slate-500">按你的 SAT ${mySat}：${tierBadgeHtml(tier)}</span>` : ""}
        </div>
        ${f.needBlind ? `<div class="mb-2 p-2.5 rounded-xl bg-sky-50 border border-sky-200/80 text-xs text-sky-800 leading-relaxed"><strong>对国际生 Need-blind：</strong>录取时不考虑家庭经济状况，并承诺满足录取学生的全部经济需求。政策可能调整，请以学校官网为准。</div>` : ""}
        <div class="grid grid-cols-2 gap-2">
            ${cell("每年总费用", f.cost != null ? fmtMoneyFull(f.cost) : "—", f.costEstimated ? "公立校按州外学费换算（估算）" : "学费 + 食宿 + 书本杂费")}
            ${cell("录取率", fmtPct(f.admit, 1), "全体申请者；国际生通常更低")}
            ${cell("SAT（中间 50%）", f.sat ? `${f.sat[0]}–${f.sat[1]}` : "—", TEST_POLICY[f.test] ? `标化：${TEST_POLICY[f.test]}` : "")}
            ${cell("ACT（中间 50%）", f.act ? `${f.act[0]}–${f.act[1]}` : "—")}
            ${cell("国际生占比", fmtPct(f.intl, 1), f.size ? `本科在校 ${f.size.toLocaleString("en-US")} 人` : "")}
            ${cell("毕业率", fmtPct(f.grad), f.retain != null ? `大一留存率 ${fmtPct(f.retain)}` : "")}
            ${cell("毕业 10 年收入中位数", f.earn != null ? fmtMoneyFull(f.earn) : "—", "入学 10 年后，受联邦资助学生")}
            ${cell("校园环境", localeLabel(f.locale))}
        </div>
        <p class="mt-2 text-[10px] text-slate-400 leading-relaxed">数据来源：美国教育部 College Scorecard（最新公布学年）。仅供参考，以学校官网为准。</p>`;
}

function closeProfileDrawer() {
    drawerBackdrop.classList.add("opacity-0");
    drawerPanel.classList.add("translate-x-full");
    setTimeout(() => {
        drawerRoot.classList.add("hidden");
    }, 260);
}

function jumpFromDrawerToBoard(boardKey, uid) {
    closeProfileDrawer();
    resetAllFilters(false);
    switchBoard(boardKey, true);
    setTimeout(() => {
        jumpToRow(`${boardKey}-${uid}`);
    }, 120);
}

document.getElementById("close-drawer-btn").addEventListener("click", closeProfileDrawer);
drawerBackdrop.addEventListener("click", closeProfileDrawer);

// =========================================================================
// 5b. 我的选校清单抽屉（分组：冲刺 / 匹配 / 保底 / 未分组）
// =========================================================================
const listRoot = document.getElementById("list-drawer-root");
const listBackdrop = document.getElementById("list-drawer-backdrop");
const listPanel = document.getElementById("list-drawer-panel");
let sharedListView = null; // 打开别人分享的清单时，暂存在这里而不覆盖自己的清单

const TIER_ORDER = ["reach", "match", "safety", ""];
const TIER_CODE = { reach: "r", match: "m", safety: "s", "": "" };
const CODE_TIER = { r: "reach", m: "match", s: "safety" };

function encodeList(list) {
    return list.map(x => x.uid + (TIER_CODE[x.tier] ? "." + TIER_CODE[x.tier] : "")).join(",");
}
function decodeList(str) {
    return str.split(",").map(part => {
        const [uid, code] = part.trim().split(".");
        return UNI_MASTER[uid] ? { uid, tier: CODE_TIER[code] || "" } : null;
    }).filter(Boolean);
}

function nationalRankOf(uid) {
    const it = RANKING_BOARDS.national.items.find(i => i.uid === uid);
    return it ? it.rank : null;
}

function setListTier(uid, tier) {
    const entry = myList.find(x => x.uid === uid);
    if (!entry) return;
    entry.tier = tier;
    saveMyList();
    renderListDrawer();
}

function moveListItem(uid, delta) {
    const i = myList.findIndex(x => x.uid === uid);
    const j = i + delta;
    if (i < 0 || j < 0 || j >= myList.length) return;
    [myList[i], myList[j]] = [myList[j], myList[i]];
    saveMyList();
    renderListDrawer();
}

function renderListDrawer() {
    const viewing = sharedListView || myList;
    const isShared = Boolean(sharedListView);
    const actions = document.getElementById("list-drawer-actions");
    const body = document.getElementById("list-drawer-body");
    const btn = "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border transition";

    document.getElementById("list-drawer-title").textContent = isShared ? "★ 朋友分享的选校清单" : "★ 我的选校清单";
    document.getElementById("list-drawer-subtitle").textContent = isShared
        ? `共 ${viewing.length} 所，可一键保存到你的清单`
        : `共 ${viewing.length} 所 · 保存在本机浏览器，无需注册`;

    actions.innerHTML = isShared
        ? `<button type="button" onclick="saveSharedList()" class="${btn} bg-blue-600 hover:bg-blue-500 text-white border-blue-600">保存到我的清单</button>
           <button type="button" onclick="closeSharedList()" class="${btn} bg-white text-slate-700 border-slate-200 hover:bg-slate-100">查看我自己的清单</button>`
        : `<button type="button" onclick="shareMyList()" class="${btn} bg-blue-600 hover:bg-blue-500 text-white border-blue-600" ${viewing.length ? "" : "disabled"}>🔗 复制分享链接</button>
           <button type="button" onclick="exportMyList()" class="${btn} bg-white text-slate-700 border-slate-200 hover:bg-slate-100" ${viewing.length ? "" : "disabled"}>导出 CSV</button>
           <button type="button" onclick="compareMyList()" class="${btn} bg-white text-slate-700 border-slate-200 hover:bg-slate-100" ${viewing.length >= 2 ? "" : "disabled"}>对比前 4 所</button>
           <button type="button" onclick="clearMyList()" class="${btn} bg-white text-rose-600 border-slate-200 hover:bg-rose-50 ml-auto" ${viewing.length ? "" : "disabled"}>清空</button>`;

    if (viewing.length === 0) {
        body.innerHTML = `
            <div class="py-12 text-center">
                <div class="text-4xl mb-3">☆</div>
                <p class="text-sm font-semibold text-slate-800">清单还是空的</p>
                <p class="text-xs text-slate-500 mt-1.5 leading-relaxed">在表格里点学校名称左边的 ☆ 收藏。<br>填写你的 SAT 后，系统会自动建议冲刺 / 匹配 / 保底分组。</p>
                <p class="text-xs text-slate-400 mt-4 leading-relaxed">常见建议：冲刺 3–5 所，匹配 4–6 所，保底 2–3 所。</p>
            </div>`;
        return;
    }

    const counts = { reach: 0, match: 0, safety: 0, "": 0 };
    viewing.forEach(x => { counts[x.tier || ""]++; });
    const summary = `
        <div class="grid grid-cols-4 gap-2 text-center">
            ${["reach", "match", "safety"].map(t => `<div class="p-2 rounded-xl border ${TIERS[t].cls}"><div class="text-[11px] font-semibold">${TIERS[t].label}</div><div class="text-lg font-extrabold tabular-nums">${counts[t]}</div></div>`).join("")}
            <div class="p-2 rounded-xl border bg-slate-50 text-slate-600 border-slate-200"><div class="text-[11px] font-semibold">未分组</div><div class="text-lg font-extrabold tabular-nums">${counts[""]}</div></div>
        </div>
        ${!isShared && counts.reach + counts.match + counts.safety > 0 && (counts.safety === 0 || counts.match === 0)
            ? `<p class="text-xs text-amber-700 bg-amber-50 border border-amber-200/80 rounded-xl p-2.5 leading-relaxed">💡 建议清单里同时有匹配和保底学校，避免"全冲刺"带来的风险。</p>` : ""}`;

    const groups = TIER_ORDER.map(tier => {
        const items = viewing.filter(x => (x.tier || "") === tier);
        if (!items.length) return "";
        const title = tier ? TIERS[tier].label : "未分组";
        return `
            <section>
                <h4 class="text-xs font-bold text-slate-500 mb-2">${title}（${items.length}）</h4>
                <div class="space-y-2">${items.map(x => listItemHtml(x, isShared)).join("")}</div>
            </section>`;
    }).join("");

    body.innerHTML = summary + groups;
}

function listItemHtml(entry, readOnly) {
    const u = UNI_MASTER[entry.uid];
    const f = getFacts(entry.uid);
    const rank = nationalRankOf(entry.uid);
    const est = estimateTier(entry.uid);
    const tierSelect = readOnly ? (entry.tier ? tierBadgeHtml(entry.tier) : "") : `
        <select onchange="setListTier('${entry.uid}', this.value)" class="text-xs py-1 pl-2 pr-6 rounded-lg bg-white border border-slate-200 text-slate-700" aria-label="分组">
            ${TIER_ORDER.map(t => `<option value="${t}" ${(entry.tier || "") === t ? "selected" : ""}>${t ? TIERS[t].label : "未分组"}</option>`).join("")}
        </select>`;
    return `
        <div class="p-3 rounded-xl border border-slate-200 bg-white">
            <div class="flex items-start justify-between gap-2">
                <button type="button" onclick="openProfileDrawer('${entry.uid}')" class="text-left min-w-0">
                    <div class="text-sm font-bold text-slate-900 leading-snug">${u.nameCn}（${u.shortEn}）</div>
                    <div class="text-[11px] text-slate-400 truncate">${u.fullEn}</div>
                </button>
                <div class="flex items-center gap-1 shrink-0">
                    ${tierSelect}
                    ${readOnly ? "" : `
                    <button type="button" onclick="moveListItem('${entry.uid}', -1)" class="w-6 h-6 rounded-md text-slate-400 hover:bg-slate-100" title="上移">↑</button>
                    <button type="button" onclick="moveListItem('${entry.uid}', 1)" class="w-6 h-6 rounded-md text-slate-400 hover:bg-slate-100" title="下移">↓</button>
                    <button type="button" onclick="toggleMyList('${entry.uid}')" class="w-6 h-6 rounded-md text-slate-400 hover:bg-rose-50 hover:text-rose-600" title="移除">×</button>`}
                </div>
            </div>
            <div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500 tabular-nums">
                ${rank ? `<span>综排 #${rank}</span>` : ""}
                <span>📍 ${u.city}, ${u.state}</span>
                <span>${fmtMoney(f.cost)}/年</span>
                <span>录取 ${fmtPct(f.admit)}</span>
                ${f.sat ? `<span>SAT ${f.sat[0]}–${f.sat[1]}</span>` : ""}
                ${est && !readOnly && est !== entry.tier ? `<span class="text-slate-400">建议：${TIERS[est].label}</span>` : ""}
            </div>
        </div>`;
}

function openListDrawer() {
    renderListDrawer();
    listRoot.classList.remove("hidden");
    requestAnimationFrame(() => {
        listBackdrop.classList.remove("opacity-0");
        listPanel.classList.remove("translate-x-full");
    });
}

function closeListDrawer() {
    if (listRoot.classList.contains("hidden")) return;
    listBackdrop.classList.add("opacity-0");
    listPanel.classList.add("translate-x-full");
    setTimeout(() => listRoot.classList.add("hidden"), 260);
    if (sharedListView) {
        sharedListView = null;
        history.replaceState(null, "", stateToHash());
    }
}

async function shareMyList() {
    const url = `${window.location.origin}${window.location.pathname}#list=${encodeList(myList)}`;
    const ok = await copyText(url);
    showToast(ok ? "已复制清单链接，发给同学、家长或升学顾问即可查看" : "复制失败，请稍后重试");
}

function exportMyList() {
    const headers = ["分组", "中文名称", "英文简称", "英文全称", "综排", "城市", "州/地区", "私立/公立", ...FACT_HEADERS, "官方网站"];
    const rows = myList.map(x => {
        const u = UNI_MASTER[x.uid];
        return [x.tier ? TIERS[x.tier].label : "未分组", u.nameCn, u.shortEn, u.fullEn, nationalRankOf(x.uid) || "", u.city, u.state, u.type, ...factCells(x.uid), u.url];
    });
    downloadCsv("我的选校清单.csv", headers, rows);
    showToast(`已导出 ${rows.length} 所学校`);
}

function compareMyList() {
    appState.compareList = myList.slice(0, 4).map(x => x.uid);
    updateCompareFloatingBar();
    renderTable();
    closeListDrawer();
    openCompareModal();
}

function clearMyList() {
    if (!confirm(`确定清空清单中的 ${myList.length} 所学校吗？`)) return;
    myList = [];
    saveMyList();
    renderTable();
    renderListDrawer();
}

function openSharedListFromHash() {
    const list = decodeList(decodeURIComponent(window.location.hash.slice("#list=".length)));
    if (!list.length) return;
    sharedListView = list;
    openListDrawer();
}

function saveSharedList() {
    let added = 0;
    sharedListView.forEach(x => {
        if (!isInList(x.uid)) { myList.push({ ...x }); added++; }
    });
    saveMyList();
    sharedListView = null;
    history.replaceState(null, "", stateToHash());
    renderTable();
    renderListDrawer();
    showToast(added ? `已保存 ${added} 所学校到你的清单` : "这些学校都已在你的清单里");
}

function closeSharedList() {
    sharedListView = null;
    history.replaceState(null, "", stateToHash());
    renderListDrawer();
}

document.getElementById("open-list-btn").addEventListener("click", openListDrawer);
document.getElementById("close-list-btn").addEventListener("click", closeListDrawer);
listBackdrop.addEventListener("click", closeListDrawer);

// =========================================================================
// 6. 多校横向对比功能 (最多勾选 4 所院校)
// =========================================================================
function toggleCompareUniversity(uid, checkboxEl) {
    const idx = appState.compareList.indexOf(uid);
    if (idx > -1) {
        appState.compareList.splice(idx, 1);
    } else {
        if (appState.compareList.length >= 4) {
            if (checkboxEl) checkboxEl.checked = false;
            showToast("最多支持同时横向对比 4 所院校");
            return;
        }
        appState.compareList.push(uid);
    }
    updateCompareFloatingBar();
    renderTable();
}

function updateCompareFloatingBar() {
    const bar = document.getElementById("compare-floating-bar");
    const countEl = document.getElementById("compare-count");
    const pillsEl = document.getElementById("compare-selected-pills");
    const openBtn = document.getElementById("open-compare-modal-btn");

    countEl.textContent = appState.compareList.length;

    if (appState.compareList.length === 0) {
        bar.classList.add("hidden");
        return;
    }

    bar.classList.remove("hidden");
    openBtn.disabled = appState.compareList.length < 2;

    pillsEl.innerHTML = appState.compareList.map(uid => {
        const base = UNI_MASTER[uid];
        return `
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/15 text-white text-xs font-medium">
                <span>${base.shortEn}</span>
                <button type="button" onclick="toggleCompareUniversity('${uid}', null)" class="text-slate-300 hover:text-rose-300 ml-0.5 font-bold" title="移除">×</button>
            </span>
        `;
    }).join("");
}

function openCompareModal() {
    if (appState.compareList.length < 2) {
        showToast("请至少勾选 2 所院校进行横向对比");
        return;
    }

    const profiles = appState.compareList.map(uid => getUniversityCrossProfile(uid));
    const headerCols = profiles.map(p => `
        <th class="p-3.5 bg-slate-50 border-b border-l border-slate-200 min-w-[175px] align-top">
            <div class="text-sm font-bold text-slate-900">${p.base.nameCn}</div>
            <div class="text-xs text-slate-500 mt-0.5">${p.base.shortEn}</div>
            <div class="mt-2 flex items-center gap-1.5">
                <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${p.base.type === '私立' ? 'bg-indigo-50 text-indigo-700' : 'bg-emerald-50 text-emerald-700'}">${p.base.type}</span>
                <span class="text-[11px] text-slate-500">${p.base.city}, ${p.base.state}</span>
            </div>
        </th>
    `).join("");

    const boardRows = Object.values(RANKING_BOARDS).map(board => {
        const cells = profiles.map(p => {
            const rec = p.records.find(r => r.boardKey === board.key);
            if (!rec || rec.rank === null) {
                return `<td class="p-3 border-b border-l border-slate-100 text-center text-xs text-slate-400">—</td>`;
            }
            const diff = rec.prev - rec.rank;
            let diffHtml = `<span class="text-[11px] text-slate-400">-</span>`;
            if (diff > 0) diffHtml = `<span class="text-[11px] text-emerald-600 font-bold">▲${diff}</span>`;
            else if (diff < 0) diffHtml = `<span class="text-[11px] text-rose-600 font-bold">▼${Math.abs(diff)}</span>`;

            const isTop10 = rec.rank <= 10;
            return `
                <td class="p-3 border-b border-l border-slate-100 text-center tabular-nums ${isTop10 ? 'bg-amber-50/40' : ''}">
                    <span class="text-base font-extrabold ${isTop10 ? 'text-amber-900' : 'text-slate-900'}">#${rec.rank}</span>
                    <span class="ml-1">${diffHtml}</span>
                    <div class="text-[10px] text-slate-400">上年 #${rec.prev}</div>
                </td>
            `;
        }).join("");

        return `
            <tr>
                <td class="p-3 border-b border-slate-100 font-semibold text-xs text-slate-700 bg-slate-50/60 whitespace-nowrap">
                    <div>${board.icon} ${board.label}</div>
                    <div class="text-[10px] font-normal text-slate-400 mt-0.5">${board.labelEn}</div>
                </td>
                ${cells}
            </tr>
        `;
    }).join("");

    const factRow = (label, fn) => `
        <tr>
            <td class="p-3 border-b border-slate-100 font-semibold text-xs text-slate-700 bg-slate-50/60 whitespace-nowrap">${label}</td>
            ${profiles.map(p => `<td class="p-3 border-b border-l border-slate-100 text-center text-sm font-semibold text-slate-800 tabular-nums">${fn(getFacts(p.uid))}</td>`).join("")}
        </tr>`;
    const factRows = [
        factRow("💰 每年总费用", f => (f.cost != null ? fmtMoneyFull(f.cost) + (f.costEstimated ? '<div class="text-[10px] font-normal text-slate-400">州外·估算</div>' : "") : "—")),
        factRow("🎯 录取率", f => fmtPct(f.admit, 1)),
        factRow("📝 SAT 中间 50%", f => (f.sat ? `${f.sat[0]}–${f.sat[1]}` : (TEST_POLICY[f.test] || "—"))),
        factRow("🌏 国际生占比", f => fmtPct(f.intl, 1)),
        factRow("👥 本科在校生", f => (f.size ? f.size.toLocaleString("en-US") : "—")),
        factRow("🎓 毕业率", f => fmtPct(f.grad)),
        factRow("💼 毕业 10 年收入中位数", f => (f.earn != null ? fmtMoneyFull(f.earn) : "—")),
        factRow("🏙️ 校园环境", f => localeLabel(f.locale)),
        factRow("🤝 国际生 Need-blind", f => (f.needBlind ? "✓" : "—"))
    ].join("");

    document.getElementById("compare-modal-body").innerHTML = `
        <div class="overflow-x-auto rounded-xl border border-slate-200">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr>
                        <th class="p-3.5 bg-slate-100 border-b border-slate-200 text-xs font-bold text-slate-600 w-44">评估榜单维度</th>
                        ${headerCols}
                    </tr>
                </thead>
                <tbody>
                    ${factRows}
                    <tr><td colspan="${profiles.length + 1}" class="px-3 pt-4 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-white">U.S. News 各榜单排名</td></tr>
                    ${boardRows}
                </tbody>
            </table>
        </div>
    `;

    document.getElementById("compare-modal-root").classList.remove("hidden");
}

function closeCompareModal() {
    document.getElementById("compare-modal-root").classList.add("hidden");
}

document.getElementById("clear-compare-btn").addEventListener("click", () => {
    appState.compareList = [];
    updateCompareFloatingBar();
    renderTable();
});
document.getElementById("open-compare-modal-btn").addEventListener("click", openCompareModal);
document.getElementById("close-compare-modal-btn").addEventListener("click", closeCompareModal);
document.getElementById("compare-modal-backdrop").addEventListener("click", closeCompareModal);

// =========================================================================
// 7. 导出 CSV 与复制直达链接功能
// =========================================================================
// CSV 工具：带 BOM，Excel 可直接打开中文
const csvCell = v => (v == null ? "" : `"${String(v).replace(/"/g, '""')}"`);
function downloadCsv(filename, headers, rows) {
    const lines = [headers.map(csvCell).join(","), ...rows.map(r => r.map(csvCell).join(","))];
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

// 学校客观数据列（表格导出与清单导出共用）
const FACT_HEADERS = ["年总费用(USD,国际生口径)", "州外学费(USD)", "录取率", "SAT 25-75", "ACT 25-75", "标化政策", "国际生占比", "本科在校生", "毕业率", "毕业10年收入中位数(USD)", "国际生 need-blind"];
function factCells(uid) {
    const f = getFacts(uid);
    return [
        f.cost, f.tuition,
        f.admit != null ? fmtPct(f.admit, 1) : "",
        f.sat ? `${f.sat[0]}-${f.sat[1]}` : "",
        f.act ? `${f.act[0]}-${f.act[1]}` : "",
        TEST_POLICY[f.test] || "",
        f.intl != null ? fmtPct(f.intl, 1) : "",
        f.size, f.grad != null ? fmtPct(f.grad, 0) : "", f.earn,
        f.needBlind ? "是" : ""
    ];
}

document.getElementById("export-csv-btn").addEventListener("click", () => {
    if (!appState.currentRows || appState.currentRows.length === 0) {
        showToast("当前表格为空，无法导出");
        return;
    }
    const board = RANKING_BOARDS[appState.activeBoard];
    const headers = ["当前排名", "上一年排名", "排名变化", "中文名称", "英文简称", "英文全称", "城市", "州/地区", "私立/公立", ...FACT_HEADERS, "官方网站"];
    const rows = appState.currentRows.map(r => {
        const diff = r.rankPrev - r.rankCurrent;
        return [r.rankCurrent, r.rankPrev, diff > 0 ? `+${diff}` : String(diff), r.nameCn, r.shortEn, r.fullEn, r.city, r.state, r.type, ...factCells(r.uid), r.url];
    });
    downloadCsv(`USNews_${board.key}_rankings.csv`, headers, rows);
    showToast(`已导出「${board.label}」共 ${rows.length} 条记录`);
});

async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (e) {
        const tempInput = document.createElement("textarea");
        tempInput.value = text;
        document.body.appendChild(tempInput);
        tempInput.select();
        let ok = false;
        try { ok = document.execCommand("copy"); } catch (err) {}
        document.body.removeChild(tempInput);
        return ok;
    }
}

document.getElementById("share-link-btn").addEventListener("click", async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}${stateToHash()}`;
    history.replaceState(null, "", stateToHash());
    const ok = await copyText(shareUrl);
    showToast(ok ? "已复制链接（包含当前榜单与全部筛选条件）" : "复制失败，请直接复制浏览器地址栏");
});

// =========================================================================
// 8. 筛选器与导航事件绑定
// =========================================================================
function setRangeSelection(rangeVal, shouldRender = true) {
    appState.selectedRange = rangeVal;
    rangeButtons.forEach(btn => {
        if (btn.dataset.range === rangeVal) {
            btn.classList.remove("bg-slate-100", "text-slate-600", "bg-amber-50", "text-amber-800", "font-medium");
            btn.classList.add("bg-blue-600", "text-white", "font-semibold");
        } else {
            btn.classList.remove("bg-blue-600", "text-white", "font-semibold");
            if (btn.dataset.range === "T14") {
                btn.classList.add("bg-amber-50", "text-amber-800", "font-medium");
            } else {
                btn.classList.add("bg-slate-100", "text-slate-600", "font-medium");
            }
        }
    });
    if (shouldRender) renderTable();
}

// 趋势按钮：每次整体重设 className，避免增删 class 时颜色类互相冲突
const TREND_BASE = "trend-btn shrink-0 whitespace-nowrap px-2.5 py-1.5 sm:py-1 rounded-lg text-xs transition";
const TREND_IDLE = {
    ALL: "font-medium bg-slate-100 text-slate-600 hover:bg-slate-200/70",
    UP: "font-medium bg-green-50 text-green-700 border border-green-200/70 hover:bg-green-100/70",
    DOWN: "font-medium bg-red-50 text-red-700 border border-red-200/70 hover:bg-red-100/70",
    SAME: "font-medium bg-slate-100 text-slate-600 hover:bg-slate-200/70"
};
function applyTrendButtonStyles() {
    trendButtons.forEach(btn => {
        const key = btn.dataset.trend;
        btn.className = `${TREND_BASE} ${key === appState.selectedTrend ? "active font-semibold bg-slate-800 text-slate-50" : TREND_IDLE[key]}`;
    });
}

const costSelect = document.getElementById("cost-select");
const admitSelect = document.getElementById("admit-select");
const mySatInput = document.getElementById("my-sat-input");

function applyTypeButtonStyles() {
    typeButtons.forEach(btn => {
        const on = btn.dataset.type === appState.selectedType;
        btn.classList.toggle("bg-white", on);
        btn.classList.toggle("text-slate-900", on);
        btn.classList.toggle("shadow-sm", on);
        btn.classList.toggle("font-semibold", on);
        btn.classList.toggle("text-slate-600", !on);
        btn.classList.toggle("font-medium", !on);
    });
}

// 把 appState 同步到所有筛选控件（重置、读取分享链接时使用）
function syncControlsFromState() {
    if ([...stateSelect.options].some(o => o.value === appState.selectedState)) stateSelect.value = appState.selectedState;
    searchInput.value = appState.searchQuery;
    clearSearchBtn.classList.toggle("hidden", appState.searchQuery.length === 0);
    costSelect.value = appState.selectedCost;
    admitSelect.value = appState.selectedAdmit;
    applyTypeButtonStyles();
    setRangeSelection(appState.selectedRange, false);
    applyTrendButtonStyles();
    updateSortIcons();
}

function resetAllFilters(shouldRender = true) {
    appState.selectedState = "ALL";
    appState.selectedType = "ALL";
    appState.selectedRange = "ALL";
    appState.selectedTrend = "ALL";
    appState.selectedCost = "ALL";
    appState.selectedAdmit = "ALL";
    appState.searchQuery = "";
    appState.sortBy = "rank";
    appState.sortOrder = "asc";
    syncControlsFromState();
    if (shouldRender) renderTable();
}

// 读取 #board?state=..&type=.. 中的筛选条件
function applyHashParams(params) {
    const pick = (key, allowed) => {
        const v = params.get(key);
        return v && (!allowed || allowed.includes(v)) ? v : "ALL";
    };
    appState.selectedState = params.get("state") || "ALL";
    const t = params.get("type");
    appState.selectedType = t === "private" ? "私立" : t === "public" ? "公立" : "ALL";
    appState.selectedRange = pick("range", ["TOP10", "T14", "TOP30", "TOP50", "51_100"]);
    appState.selectedTrend = pick("trend", ["UP", "DOWN", "SAME"]);
    appState.selectedCost = pick("cost", Object.keys(COST_FILTERS));
    appState.selectedAdmit = pick("admit", Object.keys(ADMIT_FILTERS));
    appState.searchQuery = params.get("q") || "";
    const [sortBy, sortOrder] = (params.get("sort") || "rank-asc").split("-");
    appState.sortBy = ["rank", "name", "cost", "admit", "location", "type"].includes(sortBy) ? sortBy : "rank";
    appState.sortOrder = sortOrder === "desc" ? "desc" : "asc";
}

costSelect.addEventListener("change", () => { appState.selectedCost = costSelect.value; renderTable(); });
admitSelect.addEventListener("change", () => { appState.selectedAdmit = admitSelect.value; renderTable(); });
if (mySat) mySatInput.value = mySat;
mySatInput.addEventListener("input", () => {
    const v = Number(mySatInput.value);
    mySat = v >= 400 && v <= 1600 ? v : null;
    try {
        if (mySat) localStorage.setItem("usuniv-my-sat", String(mySat));
        else localStorage.removeItem("usuniv-my-sat");
    } catch (e) {}
    renderTable();
});

primaryTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        const target = tab.dataset.primary;
        if (target === "undergrad") {
            const nextKey = UNDERGRAD_KEYS.includes(appState.activeBoard) ? appState.activeBoard : "cs";
            switchBoard(nextKey, true);
        } else {
            switchBoard(target, true);
        }
    });
});

subTabs.forEach(st => {
    st.addEventListener("click", () => {
        switchBoard(st.dataset.sub, true);
    });
});

stateSelect.addEventListener("change", (e) => {
    appState.selectedState = e.target.value;
    renderTable();
});

typeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        appState.selectedType = btn.dataset.type;
        applyTypeButtonStyles();
        renderTable();
    });
});

rangeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        setRangeSelection(btn.dataset.range, true);
    });
});

trendButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        appState.selectedTrend = btn.dataset.trend;
        applyTrendButtonStyles();
        renderTable();
    });
});

sortHeaders.forEach(th => {
    th.addEventListener("click", () => {
        const field = th.dataset.sort;
        if (appState.sortBy === field) {
            appState.sortOrder = appState.sortOrder === "asc" ? "desc" : "asc";
        } else {
            appState.sortBy = field;
            appState.sortOrder = "asc";
        }
        updateSortIcons();
        renderTable();
    });
});

searchInput.addEventListener("input", (e) => {
    appState.searchQuery = e.target.value;
    clearSearchBtn.classList.toggle("hidden", appState.searchQuery.length === 0);
    renderTable();
});

clearSearchBtn.addEventListener("click", () => {
    appState.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    searchInput.focus();
    renderTable();
});

resetFiltersBtn.addEventListener("click", () => resetAllFilters(true));
emptyResetBtn.addEventListener("click", () => resetAllFilters(true));

// 用户手动修改地址栏 / 前进后退时，按 hash 恢复榜单与筛选条件
window.addEventListener("hashchange", () => {
    if (window.location.hash === stateToHash()) return;
    if (window.location.hash.startsWith("#list=")) { openSharedListFromHash(); return; }
    const { board, params } = parseHash();
    if (!RANKING_BOARDS[board]) return;
    applyHashParams(params);
    switchBoard(board, false);
    syncControlsFromState();
    renderTable();
});

// 深色 / 浅色主题切换（默认深色，记忆用户选择）
function syncThemeMeta() {
    const isDark = document.documentElement.classList.contains("dark");
    document.getElementById("meta-theme-color").setAttribute("content", isDark ? "#0b1120" : "#0f172a");
}
document.getElementById("theme-toggle-btn").addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("usuniv-theme", isDark ? "dark" : "light"); } catch (e) {}
    syncThemeMeta();
});
syncThemeMeta();

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeProfileDrawer();
        closeCompareModal();
        closeListDrawer();
    }
});

// =========================================================================
// 9. 应用启动初始化
// =========================================================================
function bootstrapApp() {
    UNDERGRAD_KEYS.forEach(k => {
        const countEl = document.getElementById(`sub-count-${k}`);
        if (countEl && RANKING_BOARDS[k]) {
            countEl.textContent = RANKING_BOARDS[k].items.length;
        }
    });

    const { board, params } = parseHash();
    const startBoard = RANKING_BOARDS[board] ? board : "national";
    if (RANKING_BOARDS[board]) applyHashParams(params);

    updateListBadge();
    switchBoard(startBoard, false);
    syncControlsFromState();
    renderTable();
    initUSMap();
    if (window.location.hash.startsWith("#list=")) openSharedListFromHash();
}

bootstrapApp();
