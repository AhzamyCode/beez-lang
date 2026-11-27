// Exports the Beez icons from their SVG masters in assets/brand/:
//   assets/brand/export/   PNGs, bz.ico (Windows), bz.icns (macOS)
//   editors/vscode/icon.png  extension icon for the VS Code Marketplace
// Small sizes (16, 24 px) use the simple hexagon glyph so they stay sharp;
// larger sizes use the document-shaped file icon.
// Run: node scripts/export-icons.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";

const brand = join("assets", "brand");
const out = join(brand, "export");
mkdirSync(out, { recursive: true });

const svg = (name) => readFileSync(join(brand, name), "utf8");
const glyph = svg("file-icon-small-light.svg");
const page = svg("file-icon.svg");
const logo = svg("logo.svg");

function png(source, size) {
  return new Resvg(source, { fitTo: { mode: "width", value: size }, background: "rgba(0,0,0,0)" })
    .render()
    .asPng();
}

const fileIcon = (size) => png(size <= 24 ? glyph : page, size);

// PNGs (also used by Linux icon themes)
const sizes = [16, 24, 32, 48, 64, 128, 256, 512, 1024];
const pngs = new Map(sizes.map((s) => [s, fileIcon(s)]));
for (const [s, data] of pngs) writeFileSync(join(out, `bz-${s}.png`), data);

// Windows .ico: a header plus PNG-encoded images.
function ico(entries) {
  const header = Buffer.alloc(6 + 16 * entries.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(entries.length, 4);
  let offset = header.length;
  entries.forEach(([size, data], i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(size >= 256 ? 0 : size, e);
    header.writeUInt8(size >= 256 ? 0 : size, e + 1);
    header.writeUInt8(0, e + 2); // palette
    header.writeUInt8(0, e + 3);
    header.writeUInt16LE(1, e + 4); // color planes
    header.writeUInt16LE(32, e + 6); // bits per pixel
    header.writeUInt32LE(data.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...entries.map(([, d]) => d)]);
}
writeFileSync(join(out, "bz.ico"), ico([16, 24, 32, 48, 64, 128, 256].map((s) => [s, pngs.get(s)])));

// macOS .icns: typed chunks, each holding a PNG.
function icns(chunks) {
  const parts = chunks.map(([type, data]) => {
    const head = Buffer.alloc(8);
    head.write(type, 0, "ascii");
    head.writeUInt32BE(data.length + 8, 4);
    return Buffer.concat([head, data]);
  });
  const head = Buffer.alloc(8);
  head.write("icns", 0, "ascii");
  head.writeUInt32BE(8 + parts.reduce((n, p) => n + p.length, 0), 4);
  return Buffer.concat([head, ...parts]);
}
writeFileSync(
  join(out, "bz.icns"),
  icns([
    ["icp4", pngs.get(16)],
    ["icp5", pngs.get(32)],
    ["icp6", pngs.get(64)],
    ["ic07", pngs.get(128)],
    ["ic08", pngs.get(256)],
    ["ic09", pngs.get(512)],
    ["ic10", pngs.get(1024)],
  ]),
);

writeFileSync(join(out, "logo-256.png"), png(logo, 256));
writeFileSync(join("editors", "vscode", "icon.png"), png(logo, 128));

console.log(`Exported ${sizes.length} PNGs, bz.ico and bz.icns to ${out}, and editors/vscode/icon.png`);
