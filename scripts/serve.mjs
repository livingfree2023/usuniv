// 本地预览服务器：与 Cloudflare Pages 一样支持无扩展名链接（/guide → guide.html）
// 用法：node scripts/serve.mjs [端口，默认 8765]
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(".");
const PORT = Number(process.argv[2]) || 8765;
const TYPES = {
    ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
    ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8",
};

function resolve(urlPath) {
    const p = path.join(ROOT, decodeURIComponent(urlPath));
    if (!p.startsWith(ROOT)) return null;
    for (const c of [p, `${p}.html`, path.join(p, "index.html")]) {
        if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
    }
    return null;
}

const server = http.createServer((req, res) => {
    const file = resolve(new URL(req.url, "http://x").pathname);
    if (!file) { res.writeHead(404); res.end("Not found"); return; }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
});

// 端口被占用时自动换下一个
let port = PORT;
server.on("error", err => {
    if (err.code !== "EADDRINUSE" || port >= PORT + 20) throw err;
    console.log(`端口 ${port} 已被占用，尝试 ${port + 1}`);
    server.listen(++port);
});
server.on("listening", () => console.log(`http://localhost:${port}`));
server.listen(port);
