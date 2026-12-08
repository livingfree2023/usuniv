# usuniv — 2027 U.S. News 美国大学排名 · 中国留学生选校工具

线上地址：<https://usa.leohou.org>（Cloudflare Pages，推送到 `main` 后自动部署，无构建命令，直接发布仓库根目录）

## 功能

- 综合大学 Top 100、法学院 Top 50+、6 大本科专业排名，交互式美国地图
- 每所学校的费用（国际生口径）、录取率、SAT/ACT 区间、国际生占比、毕业率、毕业收入等（College Scorecard）
- 按预算 / 录取率筛选；填写 SAT 后粗估冲刺 / 匹配 / 保底
- 「我的清单」：本机保存、分组、导出 CSV、生成分享链接（`#list=...`）
- 筛选条件写入 URL，可直接分享
- 每所学校的独立页面 `school/<uid>.html`（SEO / 微信分享），`sitemap.xml`
- 申请指南 `guide.html`
- 深色模式（默认），移动端适配；无任何第三方 CDN 请求（国内可访问）

## 目录

| 路径 | 说明 |
| --- | --- |
| `index.html` | 主页面 |
| `app.js` | 主页面交互逻辑 |
| `data/rankings.js` | 院校主库与 8 个榜单数据（手动维护） |
| `data/school-facts.js` | College Scorecard 数据（脚本生成，勿手改） |
| `school/*.html`, `sitemap.xml`, `robots.txt` | 脚本生成 |
| `guide.html` | 申请指南 |
| `src/site.css` → `assets/site.css` | Tailwind 源文件 → 预编译产物 |
| `assets/vendor/` | 自托管的 d3、topojson、美国州界数据 |
| `scripts/` | 构建脚本 |

## 修改后如何重新生成

```bash
npm install
npm run build          # 复制 vendor → 生成学校页面 → 编译 CSS
```

修改了 `index.html` / `app.js` / `guide.html` 里的 Tailwind 类名后，必须执行 `npm run build:css`，否则新类名不会生效。

更新排名数据：编辑 `data/rankings.js`，然后 `npm run build`。

更新 College Scorecard 数据（推荐用官方批量文件，无频率限制）：

```bash
# 从 https://collegescorecard.ed.gov/data/ 下载 "Most Recent Institution-Level Data" 并解压
node scripts/scorecard.mjs bulk Most-Recent-Cohorts-Institution.csv
node scripts/scorecard.mjs build
npm run build
```

或者通过 API 抓取：

```bash
SCORECARD_API_KEY=你的key node scripts/scorecard.mjs fetch   # 免费申请 https://api.data.gov/signup/
node scripts/scorecard.mjs build
npm run build
```

不设置 key 时使用 `DEMO_KEY`（每小时仅 10 次请求，脚本会自动断点续传）。

## 本地预览

```bash
npm run serve          # http://localhost:8765，与 Cloudflare Pages 一样支持无扩展名链接（/guide、/school/mit）
```
