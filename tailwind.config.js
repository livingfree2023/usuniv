// Tailwind 预编译配置（替代浏览器端 cdn.tailwindcss.com）
// 所有色阶都映射到 CSS 变量；深色模式翻转明暗，JS 动态生成的标记也自动适配。
const plugin = require("tailwindcss/plugin");

const P = {
    slate:   ["f8fafc","f1f5f9","e2e8f0","cbd5e1","94a3b8","64748b","475569","334155","1e293b","0f172a","020617"],
    blue:    ["eff6ff","dbeafe","bfdbfe","93c5fd","60a5fa","3b82f6","2563eb","1d4ed8","1e40af","1e3a8a","172554"],
    indigo:  ["eef2ff","e0e7ff","c7d2fe","a5b4fc","818cf8","6366f1","4f46e5","4338ca","3730a3","312e81","1e1b4b"],
    emerald: ["ecfdf5","d1fae5","a7f3d0","6ee7b7","34d399","10b981","059669","047857","065f46","064e3b","022c22"],
    amber:   ["fffbeb","fef3c7","fde68a","fcd34d","fbbf24","f59e0b","d97706","b45309","92400e","78350f","451a03"],
    green:   ["f0fdf4","dcfce7","bbf7d0","86efac","4ade80","22c55e","16a34a","15803d","166534","14532d","052e16"],
    red:     ["fef2f2","fee2e2","fecaca","fca5a5","f87171","ef4444","dc2626","b91c1c","991b1b","7f1d1d","450a0a"],
    rose:    ["fff1f2","ffe4e6","fecdd3","fda4af","fb7185","f43f5e","e11d48","be123c","9f1239","881337","4c0519"],
    violet:  ["f5f3ff","ede9fe","ddd6fe","c4b5fd","a78bfa","8b5cf6","7c3aed","6d28d9","5b21b6","4c1d95","2e1065"],
    sky:     ["f0f9ff","e0f2fe","bae6fd","7dd3fc","38bdf8","0ea5e9","0284c7","0369a1","075985","0c4a6e","082f49"],
};
// 深色模式中性色阶（50 = 最暗底色，900 = 最亮正文）
const SLATE_DARK = ["0d1424","182134","253047","364260","7a879e","94a1b6","aab5c7","c6cfdc","dde3ec","eef2f7","f8fafc"];
const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const rgb = h => [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)).join(" ");
// 彩色：浅 tint 与深色文字互换（50↔950 … 300↔700），400–600 不变以保持按钮对比度
const flip = arr => arr.map((_, i) => (i >= 4 && i <= 6 ? arr[i] : arr[10 - i]));

const varsFor = dark => {
    const out = {};
    for (const [name, arr] of Object.entries(P)) {
        const src = !dark ? arr : name === "slate" ? SLATE_DARK : flip(arr);
        src.forEach((h, i) => { out[`--${name}-${STEPS[i]}`] = rgb(h); });
    }
    out["--surface"] = dark ? "18 26 44" : "255 255 255";
    return out;
};

const colors = {};
for (const name of Object.keys(P)) {
    colors[name] = {};
    for (const s of STEPS) colors[name][s] = `rgb(var(--${name}-${s}) / <alpha-value>)`;
}

module.exports = {
    darkMode: "class",
    content: ["./index.html", "./app.js", "./guide.html", "./scripts/**/*.mjs", "./school/**/*.html"],
    theme: {
        extend: {
            // 宽屏并排布局断点：地图与排名表格左右并排
            screens: { split: "1400px" },
            colors,
            fontFamily: {
                sans: ["-apple-system", "BlinkMacSystemFont", '"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', '"Noto Sans SC"', '"Segoe UI"', "Roboto", "sans-serif"],
            },
        },
    },
    plugins: [
        plugin(({ addBase }) => {
            addBase({
                ":root": varsFor(false),
                "html.dark": varsFor(true),
                "html.dark .theme-fixed": varsFor(false),
            });
        }),
    ],
};
