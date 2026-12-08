// 把第三方库与地图数据复制到站内（国内访问 cdnjs / jsDelivr / unpkg 不稳定）
import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("assets/vendor", { recursive: true });
const files = [
    ["node_modules/d3/dist/d3.min.js", "assets/vendor/d3.min.js"],
    ["node_modules/topojson-client/dist/topojson-client.min.js", "assets/vendor/topojson-client.min.js"],
    ["node_modules/us-atlas/states-10m.json", "assets/vendor/us-states-10m.json"],
];
for (const [from, to] of files) {
    copyFileSync(from, to);
    console.log(`vendor: ${to}`);
}
