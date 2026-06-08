import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const htmlPath = path.join(root, "src/app/api/XS Banner3.6 - Fonts.html");
if (!fs.existsSync(htmlPath)) {
  console.error("Missing:", htmlPath);
  process.exit(1);
}
const html = fs.readFileSync(htmlPath, "utf8");
const start = html.indexOf('<section id="ai-banner-section">');
const end = html.indexOf("</section>", start) + "</section>".length;
let chunk = html.slice(start, end);

const needle = `                    <div class="skel-line w-2/3 bg-[#BA0036]/20"></div>
                    </div>`;
const inj = `                    <div class="skel-line w-2/3 bg-[#BA0036]/20"></div>

                    <div class="text-[#BA0036] text-[0.65rem] mt-2 whitespace-nowrap overflow-hidden w-0 border-r border-[#BA0036] font-medium" id="prompt-text-2">Scale multilingual brand content at unprecedented speed...</div>
                    </div>`;

if (!chunk.includes(needle)) {
  console.error("needle missing");
  process.exit(1);
}
chunk = chunk.replace(needle, inj);
chunk = chunk.replace(/\bclass=/g, "className=");
for (const [a, b] of [
  ["stroke-width", "strokeWidth"],
  ["stroke-linecap", "strokeLinecap"],
  ["stroke-linejoin", "strokeLinejoin"],
  ["stroke-dasharray", "strokeDasharray"],
  ["stroke-dashoffset", "strokeDashoffset"],
]) {
  chunk = chunk.replace(new RegExp(`\\b${a}=`, "g"), `${b}=`);
}
chunk = chunk.replace(/stop-color=/g, "stopColor=").replace(/stop-opacity=/g, "stopOpacity=");
chunk = chunk.replace(/pointer-events=/g, "pointerEvents=");
chunk = chunk.replace(/<br>/g, "<br />");
chunk = chunk.replace(/Empowered by XenelSoft's AI Strategy/g, "Empowered by XenelSoft\u2019s AI Strategy");
chunk = chunk.replace(/<!--[\s\S]*?-->/g, "\n");

function styleStringToJsx(styleAttrValue) {
  const rules = {};
  styleAttrValue.split(";").forEach((rule) => {
    const p = rule.indexOf(":");
    if (p === -1) return;
    const rawKey = rule.slice(0, p).trim();
    const camelKey = rawKey.replace(/-([a-z])/gi, (_, c) => c.toUpperCase());
    rules[camelKey] = rule.slice(p + 1).trim();
  });
  const parts = Object.entries(rules).map(
    ([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`,
  );
  return `style={{${parts.join(", ")}}}`;
}

chunk = chunk.replace(/style="([^"]*)"/g, (_, inner) => styleStringToJsx(inner));

const outPath = path.join(root, "src/sections/Homepages/XSBannerBannerMarkup.jsx");
const wrapped = `/* Generated from XS Banner3.6 - Fonts.html via: node scripts/extract-xs-banner-markup.mjs */
export default function XSBannerBannerMarkup() {
  return (
${chunk}
  );
}
`;
fs.writeFileSync(outPath, wrapped);
console.log("wrote", outPath);
