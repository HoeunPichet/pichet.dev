#!/usr/bin/env node
/**
 * Renders the social preview (public/og.png, 1200×630) and the Apple touch icon
 * (public/apple-icon.png, 180×180) from HTML with the self-hosted fonts.
 * Run after changing branding: `node scripts/generate-brand-assets.mjs`.
 */
import { chromium } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const font = (await readFile(`${root}app/fonts/Fredoka-Variable.woff2`)).toString("base64");
const mono = (
  await readFile(`${root}node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2`)
).toString("base64");

const mark = (stroke, size) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 9v30"/><path d="M10 25h16"/><path d="M26 9v30"/><path d="M26 9h5.5a8 8 0 0 1 0 16H26"/><circle cx="37.5" cy="35.5" r="3.5" fill="#FFD166" stroke="none"/></svg>`;

const css = `@font-face{font-family:SG;src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:300 700}
@font-face{font-family:GM;src:url(data:font/woff2;base64,${mono}) format("woff2");font-weight:100 900}
*{margin:0;box-sizing:border-box}body{background:#0E1020;color:#FFF4E0;font-family:SG}`;

const cubes = Array.from({ length: 64 }, (_, i) => {
  const x = i % 8,
    y = Math.floor(i / 8);
  const d = Math.hypot(x - 3.5, y - 3.5);
  if (d > 4) return "";
  const fills = ["#FFD166", "#8FD8FF", "#FF9A8F", "#7BE7B4", "#C9B6FF"];
  const bg = i % 3 === 0 ? fills[i % 5] : "#323A7A";
  return `<div style="position:absolute;left:${x * 46}px;top:${y * 46}px;width:36px;height:36px;border-radius:10px;border:3px solid #05060F;box-shadow:3px 3px 0 #05060F;background:${bg};opacity:${(1 - d / 7).toFixed(2)}"></div>`;
}).join("");

const og = `<html><head><style>${css}</style></head><body style="width:1200px;height:630px;position:relative;overflow:hidden">
<div style="position:absolute;inset:0;background:radial-gradient(60% 70% at 72% 45%,rgba(92,200,255,.18),transparent 70%)"></div>
<div style="position:absolute;right:90px;top:120px;width:368px;height:368px;transform:perspective(900px) rotateY(-24deg) rotateX(12deg)">${cubes}</div>
<div style="position:absolute;left:72px;top:64px;display:flex;align-items:center;gap:14px">${mark("#FFF4E0", 44)}<span style="letter-spacing:.2em;font-size:24px;font-weight:600">PICHET</span></div>
<div style="position:absolute;left:72px;bottom:150px;font-size:124px;line-height:.92;letter-spacing:-.01em;font-weight:700">HOEUN<br/><span style="padding-left:110px;color:#5CC8FF;text-shadow:6px 6px 0 #B69CFF">PICHET</span></div>
<div style="position:absolute;left:72px;bottom:64px;font-family:GM;font-size:20px;letter-spacing:.16em;color:#1C1A33;background:#FFD166;border:3px solid #05060F;border-radius:999px;padding:8px 20px;box-shadow:4px 4px 0 #05060F">SOFTWARE ENGINEER · PHNOM PENH · BEYOND THE CODE</div>
</body></html>`;

const icon = `<html><head><style>${css}</style></head><body style="width:180px;height:180px;display:grid;place-items:center">${mark("#FFF4E0", 132)}</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(og);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: `${root}public/og.png` });
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(icon);
await page.screenshot({ path: `${root}public/apple-icon.png` });
await browser.close();
console.log("Wrote public/og.png and public/apple-icon.png");
