// Render an OpenFormosa README banner (1280x320, PNG at 2x) from a preset.
// Usage: node make_banner.mjs <preset> <icons-dir> <fonts-dir> <out.png>
//   icons-dir: openformosa.com/assets/img
//   fonts-dir: Noto_Serif_TC_wght_700.ttf, Noto_Sans_TC_wght_400.ttf, Noto_Sans_TC_wght_700.ttf (SIL OFL)
// Requires: playwright (Chromium).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");

const INK = "#17120d", MUTED = "#64584c", PAPER_LIGHT = "#fff9ed";
const RED = "#c64332", GREEN = "#0b6b50", BLUE = "#154f83", OCHRE = "#c99022";

export const PRESETS = {
  barbet:     { name: "Barbet", zh: "五色鳥 · 記住台灣", en: "A 1B base language model with native 1M context", color: GREEN, icon: "model-base.png" },
  bluemagpie: { name: "BlueMagpie-TTS", zh: "藍鵲 · 讓 AI 說出台灣", en: "Text-to-speech for Taiwan Mandarin and code-switching", color: BLUE, icon: "model-tts.png" },
  blackbear:  { name: "BlackBear-ASR", zh: "黑熊 · 讓 AI 聽懂台灣", en: "Speech recognition for Taiwan Mandarin and Taigi", color: RED, icon: "model-asr.png" },
  sikadeer:   { name: "SikaDeer-OCR", zh: "梅花鹿 · 讓 AI 讀懂台灣", en: "Handwriting and document OCR for Traditional Chinese", color: OCHRE, icon: "model-ocr.png" },
  pangolin:   { name: "PangolinBench", zh: "穿山甲 · 斷詞器評測", en: "A tokenizer benchmark for Taiwan-centric language modeling", color: MUTED, icon: "model-tokenizer.png" },
  ubi:        { name: "ubi_tokenizer", zh: "穿山甲 · 到處都能跑的斷詞器", en: "Pure-Python runtime for byte-level BPE tokenizers", color: MUTED, icon: "model-tokenizer.png" },
  opentaigi:  { name: "OpenTaigi", zh: "咱來學台語", en: "Interactive Taigi lessons for phone and desktop", color: null, icon: "openformosa-logo-780.png" },
  harness:    { name: "barbet-harness-library", zh: "五色鳥 · 技能與推論工具", en: "Versioned skills and an inference harness for small models", color: GREEN, icon: "model-base.png" },
  website:    { name: "openformosa.com", zh: "讓 AI 說出台灣，聽懂台灣，也讀懂台灣", en: "Source for the OpenFormosa website", color: null, icon: "openformosa-logo-780.png" },
};

const WEAVE = `repeating-linear-gradient(90deg,${RED} 0 7%,${PAPER_LIGHT} 7% 9%,${GREEN} 9% 23%,${PAPER_LIGHT} 23% 25%,${BLUE} 25% 39%,${PAPER_LIGHT} 39% 41%,${OCHRE} 41% 48%,${PAPER_LIGHT} 48% 50%)`;
const b64 = (p) => readFileSync(p).toString("base64");

function html(p, iconB64, fonts) {
  const accent = p.color || INK;
  const bar = p.color ? `background:${p.color}` : `background:${WEAVE}`;
  const ff = [["OFSerif", 700, "Noto_Serif_TC_wght_700.ttf"], ["OFSans", 400, "Noto_Sans_TC_wght_400.ttf"], ["OFSans", 700, "Noto_Sans_TC_wght_700.ttf"]]
    .map(([fam, w, f]) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/ttf;base64,${b64(join(fonts, f))})}`).join("");
  return `<!doctype html><html><head><meta charset=utf-8><style>${ff}
*{margin:0;box-sizing:border-box}
body{width:1280px;height:320px;background:${PAPER_LIGHT}}
.b{width:1280px;height:320px;border:2px solid ${INK};position:relative;overflow:hidden}
.bar{${bar};height:10px;position:absolute;top:0;left:0;right:0}
.weave{background:${WEAVE};height:4px;position:absolute;top:10px;left:0;right:0;display:${p.color ? "block" : "none"}}
.icon{position:absolute;left:60px;top:52px;width:216px;height:216px;object-fit:cover;border:2px solid ${INK};border-radius:4px;box-shadow:4px 4px 0 ${INK}}
.icon.logo{border:0;box-shadow:none;object-fit:contain;left:48px;top:40px;width:240px;height:240px}
.t{position:absolute;left:336px;right:40px;top:8px;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:12px}
h1{font-family:OFSerif;font-weight:700;font-size:72px;color:${INK};line-height:1.05}
.zh{font-family:OFSans;font-weight:700;font-size:32px;color:${accent}}
.dot{font-family:Arial,sans-serif;margin:0 .35em}
.en{font-family:OFSans;font-weight:400;font-size:24px;color:${MUTED}}
.org{position:absolute;right:40px;bottom:24px;font-family:OFSerif;font-weight:700;font-size:22px;color:${INK}}
.org i{display:inline-block;width:30px;height:5px;background:${WEAVE};vertical-align:middle;margin:0 10px 4px 0}
</style></head><body><div class=b><div class=bar></div><div class=weave></div>
<img class="icon${p.icon.startsWith('openformosa') ? ' logo' : ''}" src="data:image/png;base64,${iconB64}">
<div class=t><h1>${p.name}</h1><div class=zh>${p.zh.replace(' · ', '<span class=dot>·</span>')}</div><div class=en>${p.en}</div></div>
${p.icon.startsWith('openformosa') ? '' : '<div class=org><i></i>OpenFormosa</div>'}</div></body></html>`;
}

const [preset, icons, fonts, out] = process.argv.slice(2);
if (!PRESETS[preset]) { console.error("presets:", Object.keys(PRESETS).join(", ")); process.exit(1); }
const p = PRESETS[preset];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 320 }, deviceScaleFactor: 2 });
await page.setContent(html(p, b64(join(icons, p.icon)), fonts));
await page.waitForTimeout(300);
await page.screenshot({ path: out });
await browser.close();
console.log("wrote", out);
